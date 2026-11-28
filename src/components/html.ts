import { links, site } from "../content/site.js";
import { identityGraph, pageMetadata, socialImage } from "../content/seo.js";

export const escape = (value: string) => value.replace(/[&<>"']/g, (character) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character
);

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Elsewhere", href: "/elsewhere" },
  { label: "About", href: "/about" },
];

const drawings: Record<string, string> = {
  arrow: '<path d="M3 12h17m-6-5 6 5-6 5"/>',
  email: '<rect x="2.5" y="5" width="19" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
  linkedin: '<path fill="currentColor" stroke="none" d="M4 8.5h3.5V21H4zM5.7 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 8.5h3.4v1.7a4.3 4.3 0 0 1 3.7-2.1c3.1 0 4.1 1.8 4.1 5.2V21h-3.5v-7c0-1.9-.6-2.6-1.8-2.6-1.5 0-2.4 1-2.4 2.7V21H10z"/>',
  scholar: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
  substack: '<path d="M5 3h14M5 7h14M5 11h14v10l-7-5-7 5V11Z"/>',
  github: '<path d="M8 20c-4 .9-4-2-6-2m16 4v-3a2.6 2.6 0 0 0-.7-2.1c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.2c.3-1 .2-2.1-.2-3.1 0 0-1-.3-3.2 1.2a12 12 0 0 0-6 0C9.8 4.5 8.8 4.8 8.8 4.8c-.4 1-.5 2.1-.2 3.1a4.5 4.5 0 0 0-1.2 3.2c0 4.5 2.7 5.5 5.3 5.8-.5.5-.8 1.3-.7 2.1v3" transform="translate(-2 -1)"/>',
  cv: '<path d="M5 3h9l5 5v13H5V3Zm9 0v6h5M8 13h7m-7 4h5"/>',
};

export function icon(name: string) {
  return drawings[name] ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>` : "";
}

export function textLink(label: string, href: string) {
  return `<a class="text-link eyebrow" href="${escape(href)}">${escape(label)} ${icon("arrow")}</a>`;
}

export function contacts() {
  const items = links.map(({ href, label, icon: name }) => {
    const content = `${name ? icon(name) : ""}<span>${escape(label)}</span>`;
    return `<li>${href ? `<a href="${escape(href)}">${content}</a>` : `<span class="contact-text">${content}</span>`}</li>`;
  });
  return `<ul class="contacts" role="list">${items.join("\n")}</ul>`;
}

export type Page = {
  pathname: string;
  title: string;
  description: string;
  body: string;
  scripts?: string[];
  stylesheets?: string[];
  noindex?: boolean;
  type?: "article" | "website";
};

export function layout(page: Page) {
  const home = page.pathname === "/";
  const metadata = pageMetadata(page);
  const title = escape(metadata.title);
  const canonical = escape(metadata.canonical);
  const description = escape(metadata.description);
  const image = escape(socialImage.url);
  const imageAlt = escape(socialImage.alt);
  const graph = page.noindex ? undefined : identityGraph(page.pathname, metadata.description);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f5eb">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="${page.type ?? "website"}">
  <meta property="og:site_name" content="${escape(site.name)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="${socialImage.width}">
  <meta property="og:image:height" content="${socialImage.height}">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${imageAlt}">
  ${graph ? `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>` : ""}
  <link rel="icon" type="image/vnd.microsoft.icon" sizes="16x16 32x32 48x48" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/jv-32.png">
  <link rel="icon" type="image/svg+xml" sizes="any" href="/assets/jv-mark.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/baskervville.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  ${page.stylesheets?.map((href) => `<link rel="stylesheet" href="${escape(href)}">`).join("\n  ") ?? ""}
  ${page.scripts?.map((script) => `<script type="module" src="/assets/client/${escape(script)}.js"></script>`).join("\n  ") ?? ""}
</head>
<body${home ? ' class="home"' : ""}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead wrap">
    <a class="wordmark" href="/"${home ? ' aria-current="page"' : ""}>${escape(site.wordmark)}</a>
    <span class="masthead-rule" aria-hidden="true"></span>
    <nav class="main-nav" aria-label="Primary">
      ${nav.map(({ href, label }) => `<a class="eyebrow" href="${href}"${page.pathname === href ? ' aria-current="page"' : page.pathname.startsWith(href + "/") ? ' aria-current="location"' : ""}>${label}</a>`).join("\n      ")}
    </nav>
  </header>
  <main id="main" tabindex="-1">
    ${page.body}
  </main>
  <footer class="site-footer wrap">
    <span class="eyebrow footer-label">Get in touch</span>
    <div class="footer-details">
      <p class="contact-invitation">${escape(site.contactIntro)}</p>
      ${contacts()}
    </div>
  </footer>
</body>
</html>
`;
}
