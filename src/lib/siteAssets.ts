export type SiteAsset = { type: string; body: string; base64?: boolean; etag: string };
export type SiteAssets = Record<string, SiteAsset>;

export function assetBinding(assets: SiteAssets) {
  return {
    async fetch(request: Request) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
      }

      const path = new URL(request.url).pathname.replace(/\/$/, "") || "/";
      const entry = Object.hasOwn(assets, path) ? assets[path] : undefined;
      const asset = entry ?? assets["/404"];
      const headers = {
        "Content-Type": asset.type,
        "Cache-Control": entry ? "public, max-age=0, must-revalidate" : "no-cache",
        "X-Content-Type-Options": "nosniff",
        "ETag": asset.etag,
      };

      if (entry && request.headers.get("If-None-Match") === asset.etag) {
        return new Response(null, { headers, status: 304 });
      }

      const body = request.method === "HEAD" ? null : asset.base64
        ? Uint8Array.from(atob(asset.body), (character) => character.charCodeAt(0))
        : asset.body;
      return new Response(body, { headers, status: entry ? 200 : 404 });
    },
  };
}
