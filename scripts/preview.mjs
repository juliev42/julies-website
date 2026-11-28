import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import worker from "../dist/server/index.js";
import { layout } from "../.build/components/html.js";
import { elsewherePage } from "../.build/components/pages.js";
import { personalPhotos, privateImageRoot } from "../.build/content/elsewhere.js";

const port = Number(process.env.PORT ?? 4173);
const host = "127.0.0.1";
const origin = `http://${host}:${port}`;
const privateDirectory = "private/elsewhere";
const showDrafts = process.argv.includes("--private-elsewhere");
const draftFiles = new Set(showDrafts ? (await readdir(privateDirectory, { withFileTypes: true }).catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return [];
})).filter((entry) => entry.isFile()).map((entry) => entry.name) : []);
const privatePhotos = new Set(personalPhotos.filter((photo) => !photo.published && draftFiles.has(photo.src)).map((photo) => photo.src));

async function privateElsewhere(request) {
  if (!showDrafts || (request.method !== "GET" && request.method !== "HEAD")) return;
  const path = new URL(request.url).pathname;
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" };
  if (path === "/elsewhere" || path === "/elsewhere/") {
    return new Response(request.method === "HEAD" ? null : layout(elsewherePage(privatePhotos)), {
      headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
    });
  }
  if (path.startsWith(privateImageRoot)) {
    const name = path.slice(privateImageRoot.length);
    if (!privatePhotos.has(name)) return;
    return new Response(request.method === "HEAD" ? null : await readFile(join(privateDirectory, name)), {
      headers: { ...headers, "Content-Type": "image/webp" },
    });
  }
}

createServer(async (incoming, outgoing) => {
  try {
    const request = new Request(new URL(incoming.url ?? "/", origin), {
      method: incoming.method,
      headers: new Headers(incoming.headers),
    });
    const context = {
      waitUntil(promise) {
        promise.catch((error) => console.error(error));
      },
    };
    const response = (await privateElsewhere(request)) ?? (await worker.fetch(request, {}, context));
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(response.body ? Buffer.from(await response.arrayBuffer()) : undefined);
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500, { "Content-Type": "text/plain" });
    outgoing.end("Unable to render this page.");
  }
}).listen(port, host, () => console.log(`Local: ${origin}`));
