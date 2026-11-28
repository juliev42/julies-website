export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface SiteLink {
  label: string;
  href: string;
  icon?: "email" | "linkedin" | "scholar" | "substack" | "github" | "cv";
}

type Contact = Omit<SiteLink, "href"> & { href?: string };

export interface Essay {
  title: string;
  href: string;
  date?: string;
  summary: string;
  image?: ContentImage;
}

interface ElsewhereNote {
  title: string;
  body?: string;
  href?: string;
  image?: ContentImage;
}

interface ElsewhereCategory {
  slug: string;
  label: string;
  intro?: string;
  notes?: ElsewhereNote[];
}

interface AboutContent {
  paragraphs: [string, ...string[]];
  portrait?: ContentImage;
}

const academicSite = "https://juliev42.github.io";
const newsletter = "https://ahealthyfuture.substack.com";

export const site = {
  name: "Julie Vaughn",
  wordmark: "julie vaughn",
  url: "https://juliev.xyz",
  description: "Julie Vaughn works at the intersection of AI and biology, with interests in menstrual health, regenerative biology, and longevity.",
  workIntro: "Projects and research across AI, biology, and healthcare.",
  writingIntro: "Field notes on AI, biology, and what it takes to help people live healthier lives.",
  hero: {
    titleLead: "Hi, I’m",
    titleEmphasis: "Julie.",
    intro: "I work at the intersection of AI and biology, trying to understand living systems and help people live longer, healthier lives.",
    current: "Currently building Vyona, an AI and biology company focused on menstrual health and regenerative biology.",
  },
};

export const external = {
  academic: academicSite + "/",
  newsletter,
  subscribe: newsletter + "/subscribe",
  cv: "/assets/julie-vaughn-cv.pdf",
};

export const links: Contact[] = [
  { label: "juliev [at] alum.mit.edu", icon: "email" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/julie-vaughn", icon: "linkedin" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=5hITqgUAAAAJ&hl=en", icon: "scholar" },
  { label: "Substack", href: external.newsletter, icon: "substack" },
  { label: "GitHub", href: "https://github.com/juliev42", icon: "github" },
  { label: "CV", href: external.cv, icon: "cv" },
];

export const featuredEssay: Essay = {
  title: "My 2025 AI x Longevity Conferences Wrapped",
  href: newsletter + "/p/my-2025-ai-x-longevity-conferences",
  date: "2026-01-15",
  summary: "Eight conferences, two scientific worlds, and reflections on the distance between AI breakthroughs and everyday healthcare.",
};

export const elsewhere: { intro: string; categories: ElsewhereCategory[] } = {
  intro: "A few things I’m into outside of work: dance, food, travel, and miscellaneous links from around the internet.",
  categories: [
    { slug: "dance", label: "Dance", intro: "I love dancing and singing." },
    { slug: "food", label: "Food", intro: "Food, dinners, and bringing people together around a table." },
    { slug: "travel", label: "Travel", intro: "I enjoy getting out to explore and learn something new." },
    {
      slug: "arts",
      label: "Arts",
      intro: "I like writing, making things, and playing music. I love a good jam session, especially when everyone gets to join in.",
      notes: [
        {
          title: "Gaia Music Collective",
          href: "https://gaiamusiccollective.com/",
          body: "A community for making music together, with circle singing and one-day choirs.",
        },
        {
          title: "An archive of things I’ve made",
          href: "https://juliesprojects.weebly.com/hardware-projects.html",
          body: "A collection of earlier hardware projects and prototypes.",
        },
      ],
    },
  ],
};

export const about: AboutContent = {
  paragraphs: [
    "I believe the highest purpose of technology is to improve human health and happiness.",
    "I'm particularly interested in how artificial intelligence can expand our understanding of living systems and transform our ability to prevent, treat, and ultimately reverse disease. I hope to contribute to a future in which we have considerably more healthy years to spend doing the things we love with the people we love.",
    "I'm currently building Vyona, where we're exploring menstrual biology as a window into human health, tissue repair, and regeneration.",
    "I studied computer science and biomedical engineering at MIT and have since worked across medical AI, longevity therapeutics, and rare disease research. I also lead Longevity Global's New York City chapter and co-organize the AI × Longevity Summit.",
    "Beyond science, I love writing, dancing, making music with other people, and learning about things far outside my field. I'm drawn to curious people, ambitious ideas, and the possibility that the future could be much better than we imagine.",
  ],
  portrait: {
    src: "/assets/BioPunk%202nd%20Headshot-105.JPG",
    alt: "Julie Vaughn",
    width: 720,
    height: 900,
  },
};
