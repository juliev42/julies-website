import { type Page, escape, icon, textLink } from "./html.js";
import { about, type ContentImage, elsewhere, external, featuredEssay, site } from "../content/site.js";
import { type Project, projects } from "../content/projects.js";
import { academic, awards, communities, earlierProjects, presentations, publications } from "../content/research.js";

function projectIndex() {
  return `<ul class="project-index" role="list">
    ${projects.map((project) => `<li class="project-row">
      <a class="project-name" href="/work/${escape(project.slug)}">${escape(project.title)}</a>
      <span class="project-period">${project.period ? escape(project.period).replace(/\s*–\s*/, " –<wbr> ") : ""}</span>
      <div class="project-description"><span class="eyebrow">${escape(project.role)}</span><p>${escape(project.summary)}</p></div>
      <span class="project-arrow">${icon("arrow")}</span>
    </li>`).join("")}
  </ul>`;
}

function formatMonth(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(date));
}

function featured() {
  const { date, href, summary, title } = featuredEssay;
  return `<article class="featured">
    <p class="eyebrow">Featured essay${date ? ` <span aria-hidden="true">·</span> <time datetime="${escape(date)}">${formatMonth(date)}</time>` : ""}</p>
    <h3><a href="${escape(href)}" data-writing-url="${escape(href)}">${escape(title)}</a></h3>
    <p class="featured-summary">${escape(summary)}</p>
    ${textLink("Read on Substack", href)}
  </article>`;
}

function categoryPath(category: (typeof elsewhere.categories)[number]) {
  const section = category.intro || category.notes?.length ? `#${category.slug}` : "";
  return `/elsewhere${section}`;
}

export function homePage(): Page {
  const { titleLead, titleEmphasis, intro, current } = site.hero;
  return {
    pathname: "/", title: site.name, description: site.description, scripts: ["hero"],
    body: `<section class="hero" aria-labelledby="hero-title" data-resilience-hero>
      <div class="hero-art">
        <canvas id="resilience-field" role="img" aria-label="Blue and gold filaments illustrating a disturbance spreading through a system and settling back into balance."></canvas>
      </div>
      <div class="hero-inner wrap">
        <div class="hero-copy">
          <h1 id="hero-title">${escape(titleLead)} <em>${escape(titleEmphasis)}</em></h1>
          <p class="hero-intro">${escape(intro)}</p>
          <p class="hero-current">${escape(current)}</p>
          ${textLink("More about me", "/about")}
        </div>
      </div>
    </section>
    <div class="wrap">
      <section class="home-work ruled-section" aria-labelledby="selected-heading">
        <h2 id="selected-heading"><a class="heading-link" href="/work">Selected work</a></h2>
        ${projectIndex()}
      </section>
      <section class="writing-feature ruled-section editorial-split" aria-labelledby="writing-heading">
        <h2 id="writing-heading"><a class="heading-link" href="/writing">Writing <span class="slash" aria-hidden="true">/</span><br> <em>Field notes</em></a></h2>
        ${featured()}
      </section>
      <section class="elsewhere-feature ruled-section editorial-split" aria-labelledby="elsewhere-heading">
        <h2 id="elsewhere-heading"><a class="heading-link" href="/elsewhere">Elsewhere</a></h2>
        <div class="elsewhere-copy">
          <p>${escape(elsewhere.intro)}</p>
          <ul class="chips" role="list">${elsewhere.categories.filter((category) => category.intro || category.notes?.length).map((category) => `
            <li><a class="eyebrow" href="${escape(categoryPath(category))}">${escape(category.label)}</a></li>`).join("")}</ul>
        </div>
      </section>
    </div>`,
  };
}

function mast(title: string, text?: string, kicker?: string, actions = "", emphasis?: string) {
  return `<header class="page-mast">
    ${kicker ? `<p class="eyebrow">${escape(kicker)}</p>` : ""}
    <h1>${escape(title)}${emphasis ? ` <span class="slash" aria-hidden="true">/</span> <em>${escape(emphasis)}</em>` : ""}</h1>
    ${text ? `<p class="page-deck">${escape(text)}</p>` : ""}
    ${actions}
  </header>`;
}

type ListedItem = { title: string; detail?: string; href?: string };

function listed(items: readonly ListedItem[]) {
  return `<ul class="detail-list" role="list">${items.map(({ title, detail, href }) => `
    <li>
      <h3>${href ? `<a href="${escape(href)}">${escape(title)}</a>` : escape(title)}</h3>
      ${detail ? `<p>${escape(detail)}</p>` : ""}
    </li>`).join("")}</ul>`;
}

export function workPage(): Page {
  const description = "Selected projects, research, talks, and community work by Julie Vaughn.";
  return {
    pathname: "/work", title: "Work", description,
    body: `<div class="wrap">
      ${mast("Work", site.workIntro)}
      <section class="ruled-section content-section"><h2>Selected projects</h2>${projectIndex()}</section>
      <section class="ruled-section content-section editorial-split"><h2>Research &amp;<br> publications</h2>${listed(publications)}</section>
      <section class="ruled-section content-section editorial-split"><h2>Talks &amp; posters</h2>${listed(presentations)}</section>
      <section class="ruled-section content-section editorial-split" id="communities"><h2>Communities</h2>${listed(communities)}</section>
      <section class="ruled-section content-section editorial-split"><h2>Academic work</h2>${listed(academic)}</section>
      <section class="ruled-section content-section editorial-split"><h2>Earlier projects</h2>${listed(earlierProjects)}</section>
      <section class="ruled-section content-section editorial-split" id="awards"><h2>Honors &amp; awards</h2>${listed(awards)}</section>
      <section class="ruled-section content-section editorial-split"><h2>CV</h2>${textLink("View CV (PDF)", external.cv)}</section>
    </div>`,
  };
}

function figure(media: ContentImage, loading: "eager" | "lazy" = "lazy") {
  const dimensions = media.width && media.height ? ` width="${media.width}" height="${media.height}"` : "";
  return `<figure>
    <img src="${escape(media.src)}" alt="${escape(media.alt)}"${dimensions} loading="${loading}" decoding="async">
    ${media.caption ? `<figcaption>${escape(media.caption)}</figcaption>` : ""}
  </figure>`;
}

export function projectPage(project: Project): Page {
  const metadata = [project.role, project.period].filter(Boolean).join(" · ");
  const related = publications.filter(({ slug }) => project.publications?.includes(slug));
  const sections = [
    ["The problem", project.problem],
    ["My contribution", project.contribution],
    ["Outcomes and learnings", project.outcomes],
  ];
  return {
    pathname: `/work/${project.slug}`, title: project.title, description: project.summary,
    body: `<article class="wrap">
      ${mast(project.title, project.summary, metadata, `<div class="page-action">${textLink("All work", "/work")}</div>`)}
      <div class="ruled-section project-body content-section">
        ${sections.map(([title, copy]) => copy ? `<section class="editorial-split project-detail"><h2>${title}</h2><p>${escape(copy)}</p></section>` : "").join("")}
        ${project.media?.length ? `<section class="project-detail"><h2>Supporting material</h2><div class="media-grid">${project.media.map((media) => figure(media)).join("")}</div></section>` : ""}
        ${related.length ? `<section class="editorial-split project-detail"><h2>Related publications</h2>${listed(related)}</section>` : ""}
        ${project.links?.length ? `<section class="editorial-split project-detail"><h2>More about the project</h2>${listed(project.links.map(({ label, href }) => ({ title: label, href })))}</section>` : ""}
      </div>
    </article>`,
  };
}

export type NativePost = { slug: string; title: string; date: string; summary: string; html: string };

export function writingPage(native: NativePost[] = []): Page {
  return {
    pathname: "/writing", title: "Writing", description: site.writingIntro, scripts: ["writing"],
    body: `<div class="wrap">
      ${mast("Writing", site.writingIntro, undefined, `<div class="page-action">${textLink("Subscribe on Substack", external.subscribe)}</div>`, "Field notes")}
      <section class="ruled-section content-section editorial-split"><h2>Featured</h2>${featured()}</section>
      ${native.length ? `<section class="ruled-section content-section editorial-split"><h2>Essays</h2>${listed(native.map((post) => ({
        title: post.title, detail: post.summary, href: `/writing/${post.slug}`,
      })))}</section>` : ""}
      <section id="substack-archive" class="ruled-section content-section editorial-split" hidden aria-labelledby="substack-archive-heading">
        <h2 id="substack-archive-heading">From the newsletter</h2>
        <ul id="substack-posts" class="writing-list" role="list"></ul>
      </section>
      <div class="content-section writing-archive-link">${textLink("Browse the Substack archive", external.newsletter + "/archive")}</div>
    </div>`,
  };
}

export function nativePage(post: NativePost): Page {
  return {
    pathname: `/writing/${post.slug}`, title: post.title, description: post.summary, type: "article",
    body: `<article class="wrap">
      ${mast(post.title, post.summary, formatMonth(post.date), `<div class="page-action">${textLink("All writing", "/writing")}</div>`)}
      <div class="ruled-section content-section prose native-post">${post.html}</div>
    </article>`,
  };
}

export function elsewherePage(): Page {
  return {
    pathname: "/elsewhere", title: "Elsewhere", description: elsewhere.intro,
    body: `<div class="wrap">
      ${mast("Elsewhere", elsewhere.intro)}
      ${elsewhere.categories.map(({ slug, label, intro, notes }) => intro || notes?.length ? `
        <section class="ruled-section content-section editorial-split" id="${escape(slug)}">
          <h2>${escape(label)}</h2>
          <div class="prose">
            ${intro ? `<p>${escape(intro)}</p>` : ""}
            ${notes?.map((note) => `<article class="elsewhere-note">
              <h3>${note.href ? `<a href="${escape(note.href)}">${escape(note.title)}</a>` : escape(note.title)}</h3>
              ${note.body ? `<p>${escape(note.body)}</p>` : ""}
              ${note.image ? figure(note.image) : ""}
            </article>`).join("") ?? ""}
          </div>
        </section>` : "").join("")}
    </div>`,
  };
}

export function aboutPage(): Page {
  const [lead, ...paragraphs] = about.paragraphs;
  return {
    pathname: "/about", title: "About", description: lead,
    body: `<article class="about-page wrap">
      ${mast("About me", lead)}
      <div class="about-content${about.portrait ? " with-portrait" : ""}">
        ${about.portrait ? figure(about.portrait, "eager") : ""}
        <div class="prose">${paragraphs.map((copy) => `<p>${escape(copy)}</p>`).join("\n          ")}</div>
      </div>
    </article>`,
  };
}

export const notFound: Page = {
  pathname: "/404", title: "Page not found", description: "This page could not be found.", noindex: true,
  body: `<div class="wrap">${mast("Page not found", "The page you’re looking for may have moved.", "404", `<div class="page-action">${textLink("Back to the homepage", "/")}</div>`)}</div>`,
};
