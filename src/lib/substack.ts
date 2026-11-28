export interface SubstackPost {
  title: string;
  url: string;
  excerpt: string;
  publishedAt?: string;
  image?: string;
}

interface RssItem {
  title: string;
  link: string;
  guid: string;
  pubdate: string;
  description: string;
  image?: string;
}

type Field = Exclude<keyof RssItem, "image">;
const fields: ReadonlySet<string> = new Set(["title", "link", "guid", "pubdate", "description"]);
const xmlEntities: Record<string, string> = {
  amp: "&", apos: "'", gt: ">", lt: "<", quot: '"',
};
const htmlEntities: Record<string, string> = {
  ...xmlEntities, nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  mdash: "—", ndash: "–", hellip: "…", times: "×", middot: "·",
};
const maxFeedBytes = 2_000_000;
const maxFieldLength = 16_000;
const maxExcerptLength = 230;

function decodeEntities(text: string, entities: Record<string, string>): string {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity: string, name: string) => {
    if (!name.startsWith("#")) return Object.hasOwn(entities, name) ? entities[name] : entity;
    const hexadecimal = name[1].toLowerCase() === "x";
    const code = Number.parseInt(name.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
    return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
      ? String.fromCodePoint(code)
      : entity;
  });
}

function normalizeSpace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function excerpt(description: string): string {
  const text = normalizeSpace(decodeEntities(
    description
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<(script|style)\b[^<>]*>[\s\S]*?<\/\1\s*>/gi, " ")
      .replace(/<\/?(?:p|div|br|li|blockquote|h[1-6])\b[^<>]*>/gi, " ")
      .replace(/<\/?[a-z][^<>]*>/gi, ""),
    htmlEntities,
  ));
  if (text.length <= maxExcerptLength) return text;
  const end = text.lastIndexOf(" ", maxExcerptLength);
  return `${text.slice(0, end > maxExcerptLength / 2 ? end : maxExcerptLength)}…`;
}

function httpsUrl(value: string): URL | undefined {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url;
  } catch {
    // A malformed or missing link should not create a clickable row.
  }
}

/** RSS and curated Substack URLs may use different tracking parameters. */
export function canonicalPostUrl(value: string): string | undefined {
  const url = httpsUrl(value);
  if (!url) return undefined;
  url.search = "";
  url.hash = "";
  url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
}

const shortDate = new Intl.DateTimeFormat("en", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function displaySubstackPost(post: SubstackPost) {
  const url = canonicalPostUrl(post.url);
  if (!url) return;
  const time = Date.parse(post.publishedAt ?? "");
  const date = Number.isFinite(time) ? new Date(time) : undefined;
  const typography = (text: string) => text.replace(/\s*\u2014\s*/g, " – ");
  return {
    url,
    title: typography(post.title),
    excerpt: typography(post.excerpt),
    date: date?.toISOString(),
    dateLabel: date && shortDate.format(date),
    image: post.image && httpsUrl(post.image)?.href,
  };
}

function imageUrl(tag: string, rawAttributes: string): string | undefined {
  if (tag !== "enclosure" && tag !== "media:thumbnail" && tag !== "media:content") return;

  const attributes = new Map<string, string>();
  for (const match of rawAttributes.matchAll(/\s+([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attributes.set(match[1].toLowerCase(), decodeEntities(match[2] ?? match[3], xmlEntities));
  }
  const type = attributes.get("type");
  if (tag !== "media:thumbnail" && !type?.startsWith("image/") && attributes.get("medium") !== "image") {
    return;
  }
  return httpsUrl(attributes.get("url") ?? "")?.href;
}

function toPost(item: RssItem): SubstackPost | undefined {
  const title = normalizeSpace(decodeEntities(item.title, htmlEntities));
  const url = canonicalPostUrl(item.link.trim()) ?? canonicalPostUrl(item.guid.trim());
  if (!title || !url) return undefined;

  const date = Date.parse(item.pubdate);
  return {
    title,
    url,
    excerpt: excerpt(item.description),
    publishedAt: Number.isFinite(date) ? new Date(date).toISOString() : undefined,
    image: item.image,
  };
}

/**
 * Read only the RSS 2.0 fields we display. CDATA and comments are tokenized
 * before tags, so text inside a description cannot masquerade as an item.
 */
export function parseSubstackRss(xml: string, maxPosts = 18): SubstackPost[] {
  const tokens = /<!--[^]*?-->|<\?[^]*?\?>|<!\[CDATA\[([^]*?)\]\]>|<(\/?)([\w:.-]+)((?:[^<>"']|"[^"]*"|'[^']*')*)>|([^<]+)|</g;
  const stack: string[] = [];
  const posts = new Map<string, SubstackPost>();
  let foundRoot = false;
  let foundChannel = false;
  let item: RssItem | undefined;
  let field: Field | undefined;

  for (const token of xml.matchAll(tokens)) {
    const [, cdata, closing, rawTag, attributes, plainText] = token;
    const tag = rawTag?.toLowerCase();
    if (token[0] === "<") throw new Error("Unsupported RSS markup");
    if (!tag) {
      if (item && field && (cdata !== undefined || plainText !== undefined)) {
        const remaining = maxFieldLength - item[field].length;
        if (remaining > 0) {
          item[field] += cdata?.slice(0, remaining)
            ?? decodeEntities(plainText.slice(0, remaining), xmlEntities);
        }
      }
      continue;
    }

    if (closing) {
      if (stack.pop() !== tag) throw new Error("Mismatched RSS tags");
      if (stack.length === 3) field = undefined;
      if (item && stack.length === 2) {
        const post = toPost(item);
        if (post && !posts.has(post.url)) posts.set(post.url, post);
        item = undefined;
      }
      continue;
    }

    if (stack.length === 0) {
      if (foundRoot || tag !== "rss") throw new Error("Expected an RSS document");
      foundRoot = true;
    }
    if (stack.length === 1 && tag === "channel") foundChannel = true;
    if (stack.length === 2 && stack[1] === "channel" && tag === "item") {
      item = { title: "", link: "", guid: "", pubdate: "", description: "" };
    }
    if (item && stack.length === 3) {
      field = fields.has(tag) && !(tag === "guid" && /\bisPermaLink\s*=\s*["']false["']/i.test(attributes))
        ? tag as Field
        : undefined;
    }
    if (item && (stack.length === 3 || stack[3] === "media:group")) {
      item.image ??= imageUrl(tag, attributes);
    }
    if (attributes.trimEnd().endsWith("/")) {
      if (stack.length === 3) field = undefined;
      if (stack.length === 2 && tag === "item") item = undefined;
    } else {
      stack.push(tag);
    }
  }

  if (!foundChannel || stack.length) throw new Error("Incomplete RSS feed");
  return [...posts.values()]
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .slice(0, maxPosts);
}

export async function fetchSubstackPosts(feedUrl: string, maxPosts: number): Promise<SubstackPost[]> {
  const response = await fetch(feedUrl, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(3_500),
  });
  if (!response.ok || !response.body) throw new Error(`RSS request failed (${response.status})`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let xml = "";
  let size = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxFeedBytes) {
        await reader.cancel();
        throw new Error("RSS feed exceeds the size limit");
      }
      xml += decoder.decode(chunk.value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
  return parseSubstackRss(xml + decoder.decode(), maxPosts);
}
