import assert from "node:assert/strict";
import test from "node:test";
import { canonicalPostUrl, parseSubstackRss } from "../.build/lib/substack.js";
import worker from "../.build/worker.js";

const item = `
  <title>Science &amp; health</title>
  <link>https://example.substack.com/p/science/?utm_source=rss&amp;ref=archive</link>
  <pubDate>Wed, 14 Jan 2026 03:00:00 GMT</pubDate>
  <description><![CDATA[<p>Research &amp; care.</p>
    <script>ignored()</script>
    <p>See what’s new.</p><!-- <item><title>Not a post</title></item> -->
  ]]></description>
  <enclosure url="https://example.com/cover.jpg?width=300&amp;height=200" type="image/jpeg"/>
`;
const rss = (items = `<item>${item}</item>`) => `<?xml version="1.0"?>
  <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel>
    <title>Publication</title>${items}
  </channel></rss>
`;

test("RSS extracts clean excerpts and deduplicates tracked and untracked posts", () => {
  const posts = parseSubstackRss(rss(`
    <item>${item}</item>
    <item>
      <title>Duplicate</title>
      <link>https://example.substack.com/p/science</link>
    </item>
    <item>
      <title><![CDATA[A new essay &#x1F4DA;]]></title>
      <guid isPermaLink="true">https://example.substack.com/p/books#part-one</guid>
      <pubDate>Thu, 15 Jan 2026 10:05:00 GMT</pubDate>
      <description>&lt;p&gt;A question &amp;amp; an answer.&lt;/p&gt;</description>
      <media:thumbnail url='https://example.com/books.jpg'/>
    </item>
    <item><title>Ignore</title><link>javascript:alert(0)</link></item>
    <item><title>Ignore</title><guid isPermaLink="false">https://example.com/opaque</guid></item>
  `));

  assert.deepEqual(posts, [
    {
      title: "A new essay 📚",
      url: "https://example.substack.com/p/books",
      publishedAt: "2026-01-15T10:05:00.000Z",
      excerpt: "A question & an answer.",
      image: "https://example.com/books.jpg",
    },
    {
      title: "Science & health",
      url: "https://example.substack.com/p/science",
      publishedAt: "2026-01-14T03:00:00.000Z",
      excerpt: "Research & care. See what’s new.",
      image: "https://example.com/cover.jpg?width=300&height=200",
    },
  ]);
  assert.equal(canonicalPostUrl("https://someone:secret@example.com/post"), undefined);
  assert.throws(() => parseSubstackRss(rss().replace("</channel>", "")), /Mismatched/);
  assert.throws(() => parseSubstackRss("<html><body>Network error</body></html>"), /RSS/);
  assert.deepEqual(parseSubstackRss(rss("")), []);
});

test("the writing endpoint caches posts and keeps stale posts during a feed outage", async (context) => {
  let now = Date.parse("2026-01-16T00:00:00Z");
  let upstream = rss(`<item>${item}</item><item>
    <title>Coming soon</title>
    <link>https://ahealthyfuture.substack.com/p/coming-soon</link>
  </item>`);
  let upstreamCalls = 0;
  const cache = new Map();
  const originalCaches = Object.getOwnPropertyDescriptor(globalThis, "caches");
  Object.defineProperty(globalThis, "caches", {
    configurable: true,
    value: {
      default: {
        match: async (request) => cache.get(request.url)?.clone(),
        put: async (request, response) => cache.set(request.url, response.clone()),
      },
    },
  });
  context.after(() => {
    if (originalCaches) Object.defineProperty(globalThis, "caches", originalCaches);
    else delete globalThis.caches;
  });
  context.mock.method(Date, "now", () => now);
  context.mock.method(globalThis, "fetch", async () => {
    upstreamCalls++;
    return upstream ? new Response(upstream) : new Response(null, { status: 503 });
  });

  const pending = [];
  const request = new Request("https://juliev.xyz/api/writing");
  const environment = { ASSETS: { fetch: async () => new Response("asset") } };
  const workerContext = { waitUntil: (work) => pending.push(work) };
  const getArchive = (instance = worker) => instance.fetch(request, environment, workerContext);
  assert.deepEqual((await (await getArchive()).json()).posts.map((post) => post.title), ["Science & health"]);
  assert.equal(upstreamCalls, 1);
  assert.equal(cache.size, 1);

  const { default: coldWorker } = await import("../.build/worker.js?new-isolate");
  assert.equal((await (await getArchive(coldWorker)).json()).posts.length, 1);
  assert.equal(upstreamCalls, 1);

  now += 31 * 60 * 1_000;
  upstream = "";
  const stale = await getArchive();
  assert.equal((await stale.json()).posts.length, 1);
  assert.equal(stale.headers.get("Cache-Control"), "private, max-age=60");
  await Promise.all(pending.splice(0));
  assert.equal(upstreamCalls, 2);
  assert.equal((await (await getArchive()).json()).posts.length, 1);
  assert.equal(upstreamCalls, 2);

  now += 7 * 24 * 60 * 60 * 1_000;
  assert.deepEqual(await (await getArchive()).json(), { posts: [] });
  assert.equal(upstreamCalls, 3);

  now += 61 * 1_000;
  upstream = rss(`<item>${item.replace("Science &amp; health", "Recovered")}</item>`);
  assert.equal((await (await getArchive()).json()).posts[0].title, "Recovered");
  const assets = await worker.fetch(new Request("https://juliev.xyz/work/"), environment);
  assert.equal(await assets.text(), "asset");
});
