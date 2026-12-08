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

interface AboutContent {
  paragraphs: [string, ...string[]];
  portrait?: ContentImage;
}

const academicSite = "https://juliev42.github.io";
const newsletter = "https://ahealthyfuture.substack.com";

export const site = {
  name: "Julie Vaughn",
  wordmark: "Julie Vaughn",
  url: "https://www.juliev.xyz",
  description: "Julie Vaughn is the founder of Vyona, an AI-native discovery platform for uterine biology. Her work spans AI for medicine, tissue repair, and longevity.",
  workIntro: "Projects and research across AI, biology, and healthcare.",
  writingIntro: "Field notes on AI, biology, and what it takes to help people live healthier lives.",
  contactIntro: "I’m always glad to hear from people working at the intersection of health and AI.",
  hero: {
    titleLead: "Hi, I'm",
    titleEmphasis: "Julie.",
    intro: "What becomes possible for human health when intelligence is abundant?",
    current: {
      before: "My background is in AI for medicine, from clinical NLP to longevity drug development. Now I'm building",
      link: { label: "Vyona", href: "https://vyona.bio" },
      after: ", an AI-native discovery platform for uterine biology that starts with menstrual effluent.",
    },
  },
};

export const longevityGlobal = {
  role: "NYC Chapter Co-Director",
  nycSince: 2025,
  bostonYear: 2024,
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

export const featuredEssays: Essay[] = [
  {
    title: "Work in the era of abundant intelligence",
    href: newsletter + "/p/work-in-the-era-of-abundant-intelligence",
    date: "2026-11-30",
    summary: "On the experience of automating one's own profession.",
  },
  {
    title: "What to build when intelligence is abundant",
    href: newsletter + "/p/what-to-build-when-intelligence-is",
    date: "2026-11-28",
    summary: "On scientific discovery, historical neglect, and building for intelligence that doesn't exist yet.",
  },
  {
    title: "My 2025 AI x Longevity Conferences Wrapped",
    href: newsletter + "/p/my-2025-ai-x-longevity-conferences",
    date: "2026-01-15",
    summary: "Eight conferences, two scientific worlds, and reflections on the distance between AI breakthroughs and everyday healthcare.",
  },
];

export const about: AboutContent = {
  paragraphs: [
    "I believe the highest purpose of technology is to improve human health and happiness.",
    "Growing up, I saw in my own family both what medicine could make possible and how hard it could be to find answers and get the right care. Those experiences are a big part of why I want to improve healthcare for people whose needs are often overlooked.",
    "At MIT, I studied computer science and biomedical engineering and earned a B.S. and M.Eng. in EECS. I used natural language processing to study pain and opioid prescribing in electronic health records, and I explored how bias in the data can shape the medical AI tools we build from it.",
    "Over time, I got more interested in what medicine can do before someone gets sick. At Loyal, I simulated clinical trials for canine longevity therapeutics and got to see what it takes to test whether an intervention improves health over time. For me, the point of longevity is having more years in good health to do the things we love with the people we love. That same interest drew me to reproductive aging, and in 2023 I received an Emergent Ventures grant to investigate delaying menopause.",
    "Today I’m building Vyona, where we use AI to study neglected problems in women’s health, starting with menstrual biology and tissue repair. I’m also interested in what this research might teach us about regeneration and healthy aging.",
    "I co-direct Longevity Global’s New York City chapter and co-organize the AI × Longevity Summit. I’m a member of Norn’s Longevity Nexus, where I learn from others working on aging and healthspan.",
    "Outside work, I love writing, making music and singing with other people, dancing, hiking, and cooking for friends. A long dinner is one of my favorite ways to bring people together.",
  ],
  portrait: {
    src: "/assets/BioPunk%202nd%20Headshot-105.JPG",
    alt: "Julie Vaughn",
    width: 720,
    height: 900,
  },
};
