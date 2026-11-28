import { canonicalPostUrl, displaySubstackPost, type SubstackPost } from "../lib/substack.js";

function makeRow(post: NonNullable<ReturnType<typeof displaySubstackPost>>): HTMLLIElement {
  const row = document.createElement("li");
  row.className = "writing-row";
  const copy = document.createElement("div");
  copy.className = "writing-row-copy";
  row.append(copy);

  if (post.date && post.dateLabel) {
    const metadata = document.createElement("p");
    metadata.className = "eyebrow";
    const time = document.createElement("time");
    time.dateTime = post.date;
    time.textContent = post.dateLabel;
    metadata.append(time);
    copy.append(metadata);
  }

  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = post.url;
  link.textContent = post.title;
  heading.append(link);
  copy.append(heading);

  if (post.excerpt) {
    const description = document.createElement("p");
    description.textContent = post.excerpt;
    copy.append(description);
  }

  if (post.image) {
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
      const display = displaySubstackPost(post);
      if (!display || seen.has(display.url)) continue;
      rows.append(makeRow(display));
      seen.add(display.url);
    }
    if (rows.childElementCount) {
      list.replaceChildren(rows);
      list.hidden = false;
    }
  } catch {
    // The statically rendered selection remains usable during an outage.
  }
}

void showNewsletterArchive();
