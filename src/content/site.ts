export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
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
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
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
  intro: "I’m Julie Vaughn. I work across AI and biology, with a focus on how we can use what we learn about living systems to help people live longer, healthier lives.",
  sections: [
    {
      title: "What I’m building",
      paragraphs: [
        "I’m the founder of Vyona, where I’m exploring how AI and biology can help us better understand menstrual health. I’m interested in what the biology of tissue repair can teach us about regeneration.",
        "I direct Longevity Global’s New York City chapter and co-organize the AI × Longevity Summit. I previously co-directed the Boston chapter.",
      ],
    },
    {
      title: "How I got here",
      paragraphs: [
        "At MIT I earned a B.S. and an M.Eng. in electrical engineering and computer science, with an undergraduate minor in biomedical engineering. In the Szolovits Lab at CSAIL, I studied clinical language, pain and prescribing patterns, and fairness in medical AI.",
        "At Loyal I helped simulate clinical trials for canine longevity therapeutics. At Geneial I built language model tools to structure patient-reported data and worked on an AI co-scientist framework for rare disease registries.",
      ],
    },
    {
      title: "What draws me to this work",
      paragraphs: [
        "I’m interested in making healthcare AI useful in practice, improving health outcomes for underrepresented groups, and making preventive medicine more personal.",
      ],
    },
    {
      title: "Away from work",
      paragraphs: [
        "Outside work, I like writing, making things, dancing, and making music with other people, from jam sessions to singing with Gaia Music Collective. I also enjoy teaching and meeting people who are curious about different things.",
      ],
    },
  ],
  // Set portrait to { src: "/images/julie.jpg", alt: "Julie Vaughn" } when supplied.
};
