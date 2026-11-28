import { canonicalPostUrl, type SubstackPost } from "../lib/substack.js";

const shortDate = new Intl.DateTimeFormat("en", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

const editorialPunctuation = (text: string) => text.replace(/\s*\u2014\s*/g, " – ");

function makeRow(post: SubstackPost, url: string): HTMLLIElement {
  const row = document.createElement("li");
  row.className = "writing-row";
  const copy = document.createElement("div");
  copy.className = "writing-row-copy";
  row.append(copy);

  if (post.publishedAt) {
    const publishedAt = new Date(post.publishedAt);
    if (!Number.isNaN(publishedAt.getTime())) {
      const metadata = document.createElement("p");
      metadata.className = "eyebrow";
      const time = document.createElement("time");
      time.dateTime = publishedAt.toISOString();
      time.textContent = shortDate.format(publishedAt);
      metadata.append(time);
      copy.append(metadata);
    }
  }

  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = editorialPunctuation(post.title);
  heading.append(link);
  copy.append(heading);

  if (post.excerpt) {
    const description = document.createElement("p");
    description.textContent = editorialPunctuation(post.excerpt);
    copy.append(description);
  }

  if (post.image?.startsWith("https://")) {
    const image = document.createElement("img");
    image.className = "writing-row-image";
    image.src = post.image;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => image.remove(), { once: true });
    row.append(image);
  }

  return row;
}

async function showNewsletterArchive(): Promise<void> {
  const list = document.getElementById("substack-posts");
  if (!list) return;

  try {
    const response = await fetch("/api/writing", { signal: AbortSignal.timeout(6_000) });
    if (!response.ok) return;
    const { posts }: { posts?: SubstackPost[] } = await response.json();
    if (!Array.isArray(posts)) return;

    const seen = new Set<string | undefined>();
    for (const curated of document.querySelectorAll<HTMLElement>("[data-writing-url]")) {
      if (curated.dataset.writingUrl) seen.add(canonicalPostUrl(curated.dataset.writingUrl));
    }
    const rows = document.createDocumentFragment();
    for (const post of posts) {
      const url = canonicalPostUrl(post.url);
      if (!url || seen.has(url)) continue;
      rows.append(makeRow(post, url));
      seen.add(url);
    }
    if (rows.childElementCount) {
      list.append(rows);
      list.hidden = false;
    }
  } catch {
    // The featured essay and subscription link remain usable during an outage.
  }
}

void showNewsletterArchive();
