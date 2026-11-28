import { createHash } from "node:crypto";
import { cp, lstat, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { marked } from "marked";
import { layout, escape } from "../.build/components/html.js";
import {
  aboutPage, elsewherePage, homePage, nativePage, notFound, projectPage, workPage, writingPage,
} from "../.build/components/pages.js";
import { projects } from "../.build/content/projects.js";
import { journalImageRoot, personalPhotos } from "../.build/content/elsewhere.js";
import { absoluteUrl } from "../.build/content/seo.js";
import { writingArchive } from "../.build/worker.js";

const client = "dist/client";
const server = "dist/server";

async function copyPublicAssets() {
  const publicRoot = resolve("public");
  const journalDirectory = journalImageRoot.slice(1);
  const approved = new Set();
  const journalNames = new Set();
  for (const photo of personalPhotos) {
    journalNames.add(photo.sourceName.toLowerCase());
    for (const name of [photo.src, photo.smaller?.src].filter(Boolean)) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/.test(name)) throw new Error(`Invalid journal photo filename: ${name}`);
      journalNames.add(basename(name, ".webp"));
      if (!photo.published) continue;
      const path = journalDirectory + name;
      const metadata = await lstat(join(publicRoot, path)).catch(() => undefined);
      if (!metadata?.isFile()) throw new Error(`Published journal photo is missing: public/${path}`);
      approved.add(path);
    }
  }
  await cp(publicRoot, client, {
    recursive: true,
    filter(source) {
      const path = relative(publicRoot, resolve(source)).split(sep).join("/");
      if (path.startsWith(journalDirectory)) return approved.has(path);
      const stem = basename(path, extname(path)).toLowerCase();
      return !journalNames.has(stem);
    },
  });
}

async function readNativeWriting() {
  const directory = "src/content/writing";
  const entries = await readdir(directory, { withFileTypes: true });
  return Promise.all(entries.filter((file) => file.isFile() && file.name !== "README.md" && file.name.endsWith(".md")).map(async ({ name }) => {
    const slug = basename(name, ".md");
    const source = await readFile(`${directory}/${name}`, "utf8");
    const document = /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
    if (!document || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`A valid slug and front matter are required for ${name}.`);
    }

    const properties = Object.fromEntries([...document[1].matchAll(/^(title|date|summary):[ \t]*(.+)$/gm)]
      .map(([, key, value]) => [key, value.trim()]));
    const { title, date, summary } = properties;
    const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
    if (!title || !summary || !parsedDate || isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error(`Provide a title, ISO date, and summary in ${name}.`);
    }

    // Native posts are authored in this checkout. The remote newsletter never passes through this parser.
    return { slug, title, date, summary, html: await marked.parse(document[2]) };
  }));
}

const [native, archive] = await Promise.all([
  readNativeWriting(),
  writingArchive(new Request(absoluteUrl("/api/writing"))).then((response) => response.json()),
]);
const posts = native.sort((a, b) => b.date.localeCompare(a.date));
const pages = [
  homePage(), workPage(), ...projects.map(projectPage), writingPage(posts, archive.posts),
  ...posts.map(nativePage), elsewherePage(), aboutPage(),
];

await rm("dist", { recursive: true, force: true });
await mkdir(client, { recursive: true });
await copyPublicAssets();
for (const [source, destination] of [
  ["client", `${client}/assets/client`],
  ["lib/resilienceSimulation.js", `${client}/assets/lib/resilienceSimulation.js`],
  ["lib/resilienceRenderer.js", `${client}/assets/lib/resilienceRenderer.js`],
  ["lib/substack.js", `${client}/assets/lib/substack.js`],
  ["lib/substack.js", `${server}/lib/substack.js`],
  ["lib/siteAssets.js", `${server}/lib/siteAssets.js`],
  ["content/writing.js", `${server}/content/writing.js`],
  ["worker.js", `${server}/worker.js`],
]) {
  await cp(`.build/${source}`, destination, { recursive: true });
}

for (const page of pages) {
  const path = `${client}${page.pathname === "/" ? "" : page.pathname}/index.html`;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, layout(page));
}
await writeFile(`${client}/404.html`, layout(notFound));

await writeFile(`${client}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(({ noindex }) => !noindex).map(({ pathname }) => `  <url><loc>${escape(absoluteUrl(pathname))}</loc></url>`).join("\n")}
</urlset>
`);
await writeFile(`${client}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`);

// A Sites Worker can serve the build itself. Other Worker hosts can use their native ASSETS binding.
const types = {
  ".svg": "image/svg+xml", ".ico": "image/vnd.microsoft.icon", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif", ".pdf": "application/pdf",
  ".woff2": "font/woff2", ".html": "text/html", ".css": "text/css",
  ".js": "text/javascript", ".xml": "application/xml", ".txt": "text/plain",
};
const assets = {};
for (const file of await readdir(client, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const filename = `${file.parentPath}/${file.name}`;
  const resource = "/" + filename.slice(client.length + 1).split("/").map(encodeURIComponent).join("/");
  const extension = extname(filename).toLowerCase();
  const mime = types[extension] ?? "application/octet-stream";
  const isText = /^(?:text\/|application\/xml|image\/svg)/.test(mime);
  const buffer = await readFile(filename);
  const asset = {
    type: isText ? mime + "; charset=utf-8" : mime,
    body: isText ? buffer.toString("utf8") : buffer.toString("base64"),
    ...(isText ? {} : { base64: true }),
    etag: `"${createHash("sha256").update(buffer).digest("hex").slice(0, 24)}"`,
  };
  const pathname = resource.endsWith("/index.html") ? resource.slice(0, -11) || "/" : resource;
  assets[pathname] = asset;
  if (resource === "/404.html") assets["/404"] = asset;
}
await writeFile(`${server}/site-data.js`, `export default ${JSON.stringify(assets)};\n`);
await writeFile(`${server}/index.js`, `import worker from "./worker.js";
import assets from "./site-data.js";
import { assetBinding } from "./lib/siteAssets.js";

const embeddedAssets = assetBinding(assets);
export default {
  fetch(request, env, context) {
    return worker.fetch(request, { ASSETS: env?.ASSETS ?? embeddedAssets }, context);
  },
};
`);
console.log(`Built ${pages.length} pages and a Worker with a cached Substack feed.`);
