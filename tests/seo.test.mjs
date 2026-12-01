import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import worker from "../dist/server/index.js";
import { layout } from "../.build/components/html.js";
import { elsewherePage, writingPage } from "../.build/components/pages.js";

const origin = "https://www.juliev.xyz";
const request = (path) => worker.fetch(new Request(origin + path), {});
const readPage = async (path) => (await request(path)).text();
const graphIn = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])["@graph"];

test("each sitemap URL is indexable and matches the page canonical and share metadata", async () => {
  const sitemap = await (await request("/sitemap.xml")).text();
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
  const titles = new Set();
  const descriptions = new Set();
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.length >= 10);
  assert.ok(urls.includes(origin + "/"));
  assert.ok(!urls.includes(origin + "/404"));

  for (const url of urls) {
    const canonical = new URL(url);
    assert.equal(canonical.origin, origin, url);
    assert.ok(canonical.pathname === "/" || !canonical.pathname.endsWith("/"), url);
    const response = await request(canonical.pathname);
    assert.equal(response.status, 200, url);
    assert.equal(response.headers.get("X-Robots-Tag"), null, url);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
    assert.ok(title?.includes("Julie Vaughn"), url);
    assert.ok(description, url);
    assert.ok(!titles.has(title), title);
    assert.ok(!descriptions.has(description), description);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes('<link rel="canonical" href="' + url + '">'), url);
    assert.ok(html.includes('<meta property="og:url" content="' + url + '">'), url);
    assert.ok(html.includes('<meta name="twitter:title" content="' + title + '">'), url);
    assert.ok(html.includes('<meta name="twitter:description" content="' + description + '">'), url);
    assert.ok(html.includes('<meta name="twitter:image" content="' + origin + '/assets/social.jpg">'), url);
    assert.doesNotMatch(html, /<meta[^>]+name="robots"[^>]+noindex/i, url);
    assert.match(html, /<main[\s\S]+<h1[^>]*>.+?<\/h1>[\s\S]*<\/main>/, url);
  }

  assert.equal(await (await request("/robots.txt")).text(), "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n");
  assert.equal((await request("/assets/social.jpg")).headers.get("Content-Type"), "image/jpeg");
  const missing = await request("/not-a-page");
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /<meta name="robots" content="noindex">/);
  assert.match(layout(elsewherePage(new Set())), /<meta name="robots" content="noindex">/);
});

test("homepage and About describe the same person and link verified profiles", async () => {
  const home = await readPage("/");
  assert.match(home, /<a class="wordmark"[^>]*>Julie Vaughn<\/a>/);
  const homeGraph = graphIn(home);
  const aboutGraph = graphIn(await readPage("/about"));
  const homePerson = homeGraph.find((node) => node["@type"] === "Person");
  const aboutPerson = aboutGraph.find((node) => node["@type"] === "Person");
  const profile = aboutGraph.find((node) => node["@type"] === "ProfilePage");
  assert.equal(homePerson.name, "Julie Vaughn");
  assert.deepEqual(aboutPerson, homePerson);
  assert.equal(profile.url, origin + "/about");
  assert.equal(profile.mainEntity["@id"], homePerson["@id"]);
  assert.equal(homePerson.mainEntityOfPage["@id"], profile["@id"]);
  assert.deepEqual(new Set(homePerson.sameAs), new Set([
    "https://juliev42.github.io/",
    "https://www.linkedin.com/in/julie-vaughn",
    "https://scholar.google.com/citations?user=5hITqgUAAAAJ&hl=en",
    "https://github.com/juliev42",
  ]));
  const portrait = await request(new URL(homePerson.image.url).pathname);
  assert.equal(portrait.status, 200);
  assert.equal(portrait.headers.get("Content-Type"), "image/jpeg");
});

test("Longevity Global’s role and dates agree across public pages", async () => {
  const [home, work, project] = await Promise.all(["/", "/work", "/work/longevity-global"].map(readPage));
  for (const page of [home, work]) {
    assert.match(page, /href="\/work\/longevity-global">Longevity Global<\/a>[\s\S]*?2025 –<wbr> present[\s\S]*?NYC Chapter Co-Director/);
    assert.match(page, /Boston chapter in 2024/);
  }
  assert.match(work, /NYC Chapter Co-Director since 2025/);
  assert.match(project, /NYC Chapter Co-Director · 2025–present/);
});

test("The homepage highlights two essays and Writing features all three without archive duplicates", async () => {
  const work = "https://ahealthyfuture.substack.com/p/work-in-the-era-of-abundant-intelligence";
  const building = "https://ahealthyfuture.substack.com/p/what-to-build-when-intelligence-is";
  const conferences = "https://ahealthyfuture.substack.com/p/my-2025-ai-x-longevity-conferences";
  const featuredUrls = (html) => Array.from(html.matchAll(/data-writing-url="([^"]+)"/g), ([, url]) => url);
  assert.deepEqual(featuredUrls(await readPage("/")), [work, building]);
  const page = layout(writingPage([], [
    { title: "Duplicate work essay", url: work, excerpt: "Already featured." },
    { title: "Duplicate building essay", url: building, excerpt: "Already featured." },
    { title: "Duplicate conferences essay", url: conferences + "?utm_source=rss", excerpt: "Already featured." },
    { title: "An archive post", url: "https://ahealthyfuture.substack.com/p/test", excerpt: "An excerpt." },
  ]));
  assert.deepEqual(featuredUrls(page), [work, building, conferences]);
  assert.match(page, /id="substack-posts"[^>]*><li/);
  assert.match(page, /href="https:\/\/ahealthyfuture\.substack\.com\/p\/test">An archive post<\/a>/);
  assert.doesNotMatch(page, /Duplicate (work|building|conferences) essay/);
});
