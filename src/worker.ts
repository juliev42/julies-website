import { substackSettings } from "./content/writing.js";
import { canonicalPostUrl, fetchSubstackPosts, type SubstackPost } from "./lib/substack.js";

interface SiteEnvironment {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

interface WorkerContext {
  waitUntil(promise: Promise<unknown>): void;
}

interface ArchiveSnapshot {
  fetchedAt: number;
  posts: SubstackPost[];
}

const { feedUrl, maxPosts, refreshSeconds, retainSeconds } = substackSettings;
const excludedUrls = new Set(substackSettings.excludedPostUrls.map(canonicalPostUrl));
let localArchive: ArchiveSnapshot | undefined;
let pendingRefresh: Promise<ArchiveSnapshot | undefined> | undefined;
let retryAfter = 0;

function edgeCache(): Cache | undefined {
  return (globalThis.caches as (CacheStorage & { default?: Cache }) | undefined)?.default;
}

async function readArchive(cache: Cache | undefined, key: Request): Promise<ArchiveSnapshot | undefined> {
  const now = Date.now();
  if (localArchive && now - localArchive.fetchedAt < refreshSeconds * 1_000) return localArchive;

  try {
    const cached = await cache?.match(key);
    if (cached) {
      const snapshot: ArchiveSnapshot = await cached.json();
      if (!localArchive || snapshot.fetchedAt > localArchive.fetchedAt) localArchive = snapshot;
    }
  } catch {
    // A cache miss or storage failure should leave the feed available.
  }
  return localArchive && now - localArchive.fetchedAt < retainSeconds * 1_000 ? localArchive : undefined;
}

async function refreshArchive(cache: Cache | undefined, key: Request): Promise<ArchiveSnapshot | undefined> {
  if (Date.now() < retryAfter) return undefined;

  let posts: SubstackPost[];
  try {
    posts = await fetchSubstackPosts(feedUrl, maxPosts + excludedUrls.size);
    retryAfter = 0;
  } catch {
    retryAfter = Date.now() + 60_000;
    return undefined;
  }

  const snapshot = { fetchedAt: Date.now(), posts };
  localArchive = snapshot;
  try {
    await cache?.put(key, Response.json(snapshot, {
      headers: { "Cache-Control": `public, max-age=${retainSeconds}` },
    }));
  } catch {
    // Keep the snapshot in this isolate when the edge cache is unavailable.
  }
  return snapshot;
}

function requestRefresh(cache: Cache | undefined, key: Request) {
  pendingRefresh ??= refreshArchive(cache, key).finally(() => { pendingRefresh = undefined; });
  return pendingRefresh;
}

function archiveResponse(posts: SubstackPost[], maxAge: number, isHead: boolean): Response {
  const body = isHead ? null : JSON.stringify({
    posts: posts.filter((post) => !excludedUrls.has(post.url)).slice(0, maxPosts),
  });
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `private, max-age=${maxAge}`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function writingArchive(request: Request, context?: WorkerContext): Promise<Response> {
  const isHead = request.method === "HEAD";
  if (!isHead && request.method !== "GET") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const cacheUrl = new URL("/api/writing", request.url);
  cacheUrl.searchParams.set("feed", feedUrl);
  cacheUrl.searchParams.set("format", "1");
  const key = new Request(cacheUrl);
  const cache = edgeCache();
  const archive = await readArchive(cache, key);
  const fresh = archive && Date.now() - archive.fetchedAt < refreshSeconds * 1_000;
  if (fresh) return archiveResponse(archive.posts, 300, isHead);

  if (archive) {
    if (Date.now() >= retryAfter) {
      if (context) {
        if (!pendingRefresh) context.waitUntil(requestRefresh(cache, key));
      } else {
        // Hosts without a background context can stop execution as soon as the response returns.
        const updated = await requestRefresh(cache, key);
        if (updated) return archiveResponse(updated.posts, 300, isHead);
      }
    }
    return archiveResponse(archive.posts, 60, isHead);
  }

  const updated = await requestRefresh(cache, key);
  return archiveResponse(updated?.posts ?? [], updated ? 300 : 60, isHead);
}

export default {
  fetch(request: Request, env: SiteEnvironment, context?: WorkerContext): Promise<Response> {
    const pathname = new URL(request.url).pathname;
    if (pathname === "/api/writing" || pathname === "/api/writing/") {
      return writingArchive(request, context);
    }
    return env.ASSETS.fetch(request);
  },
};
