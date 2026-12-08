import { about, external, links, site } from "./site.js";

type Metadata = { title: string; description: string };

const titlesAndDescriptions: Record<string, Metadata | undefined> = {
  "/": {
    title: `${site.name} | AI, Biology & Longevity`,
    description: site.description,
  },
  "/about": {
    title: `About ${site.name} | Founder of Vyona`,
    description: "Learn how Julie Vaughn’s background in clinical NLP at MIT and canine longevity research at Loyal led to her work on menstrual biology at Vyona.",
  },
  "/work": {
    title: `Work & Research | ${site.name}`,
    description: "Julie Vaughn’s selected work at Vyona, Loyal, Geneial, MIT CSAIL, and Longevity Global, plus publications, talks, and honors.",
  },
  "/writing": {
    title: `Writing & Field Notes | ${site.name}`,
    description: "Essays and field notes by Julie Vaughn on AI, biology, and longevity, including her recap of the 2025 AI and longevity conferences.",
  },
  "/elsewhere": {
    title: `Elsewhere · A Photo Journal | ${site.name}`,
    description: "A personal photo journal by Julie Vaughn with a Kamayan dinner, a performance at MIT Diwali Night, and photos from the trail.",
  },
  "/work/vyona": {
    title: `Vyona & Uterine Biology | ${site.name}`,
    description: "Julie Vaughn is building Vyona, an AI-native discovery platform for uterine biology that starts with longitudinal molecular data from menstrual effluent.",
  },
  "/work/loyal": {
    title: `Canine Longevity Research at Loyal | ${site.name}`,
    description: "Julie Vaughn’s work at Loyal includes trial simulations for LOY-001 and LOY-002, canine healthspan research, and results delivery for X-Thousand Dogs.",
  },
  "/work/geneial": {
    title: `Geneial & Rare Disease Research | ${site.name}`,
    description: "Julie Vaughn developed language model tools for rare disease research at Geneial and shared first authorship on the award-winning GenOMA paper.",
  },
  "/work/mit": {
    title: `Clinical NLP Research at MIT CSAIL | ${site.name}`,
    description: "Julie Vaughn’s MIT CSAIL research used clinical language processing to study pain, opioid prescribing, and fairness in medical AI.",
  },
  "/work/longevity-global": {
    title: `Longevity Global Community Work | ${site.name}`,
    description: "Julie Vaughn’s chapter leadership in Boston and New York, and her work co-organizing the AI × Longevity Summit.",
  },
};

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

export const socialImage = {
  url: absoluteUrl("/assets/social.jpg"),
  width: 1200,
  height: 630,
  alt: "Julie Vaughn, with blue and gold filaments on a cream background",
};

export function pageMetadata(page: { pathname: string; title: string; description: string }) {
  const metadata = titlesAndDescriptions[page.pathname];
  return {
    title: metadata?.title ?? `${page.title} | ${site.name}`,
    description: metadata?.description ?? page.description,
    canonical: absoluteUrl(page.pathname),
  };
}

const personId = absoluteUrl("/#person");
const websiteId = absoluteUrl("/#website");
const profileId = absoluteUrl("/about#profile");
const profileIcons = new Set(["linkedin", "scholar", "github"]);

export function identityGraph(pathname: string, description: string) {
  if (pathname !== "/" && pathname !== "/about") return;
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name: site.name,
    alternateName: "juliev.xyz",
    publisher: { "@id": personId },
  };
  const person = {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    mainEntityOfPage: { "@id": profileId },
    sameAs: [
      external.academic,
      ...links.flatMap(({ icon, href }) => icon && profileIcons.has(icon) && href ? [href] : []),
    ],
    ...(about.portrait && {
      image: {
        "@type": "ImageObject",
        url: absoluteUrl(about.portrait.src),
        width: about.portrait.width,
        height: about.portrait.height,
      },
    }),
  };
  const profile = {
    "@type": "ProfilePage",
    "@id": profileId,
    url: absoluteUrl("/about"),
    name: `About ${site.name}`,
    description,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
  return {
    "@context": "https://schema.org",
    "@graph": pathname === "/about" ? [website, person, profile] : [website, person],
  };
}
