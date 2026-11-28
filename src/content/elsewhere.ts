type Collection = "table" | "stage" | "trails";

export type PersonalPhoto = {
  src: string;
  sourceName: string;
  alt: string;
  caption?: string;
  year?: number;
  collection: Collection;
  published: boolean;
  featured?: boolean;
  order: number;
  width?: number;
  height?: number;
  smaller?: { src: string; width: number };
};

type PersonalLink = { title: string; href: string; comment?: string };

export const journalImageRoot = "/images/elsewhere/";
export const privateImageRoot = "/private-elsewhere-images/";

export const journal = {
  intro: "Outside of work, I love dancing, making music with other people, exploring new places, and bringing friends together over a long dinner. This is a collection of things I enjoy and places I’ve been.",
  teaser: "Dinner with friends, music and movement, and photographs from the trail.",
  chapters: [
    {
      collection: "table",
      id: "around-the-table",
      title: "Around the table",
      intro: "Cooking for friends is one of my favorite ways to bring people together.",
    },
    {
      collection: "stage",
      id: "on-stage",
      title: "On stage & in motion",
      intro: "I love dancing, singing, and a good jam session.",
      link: {
        title: "Gaia Music Collective",
        href: "https://gaiamusiccollective.com/",
      },
    },
    {
      collection: "trails",
      id: "on-foot",
      title: "On foot, somewhere new",
      intro: "I like exploring places on foot, whether that means backpacking through a landscape or looking up at the buildings along the way.",
    },
  ],
} satisfies {
  intro: string;
  teaser: string;
  chapters: { collection: Collection; id: string; title: string; intro: string; link?: PersonalLink }[];
};

export const personalPhotos: PersonalPhoto[] = [
  {
    src: "kamayan.webp",
    sourceName: "IMG_2285",
    alt: "A Kamayan spread laid out across a table on banana leaves",
    caption: "A Kamayan feast I prepared and hosted for friends.",
    collection: "table",
    published: true,
    featured: true,
    order: 10,
    width: 1440,
    height: 1920,
    smaller: { src: "kamayan-640.webp", width: 640 },
  },
  {
    src: "mit-diwali.webp",
    sourceName: "IMG_9670",
    alt: "Julie sings into a microphone with other performers onstage",
    caption: "Singing at MIT Diwali Night.",
    collection: "stage",
    published: true,
    featured: true,
    order: 10,
    width: 1320,
    height: 879,
    smaller: { src: "mit-diwali-640.webp", width: 640 },
  },
  {
    src: "pso-stage.webp",
    sourceName: "IMG_5777",
    alt: "Julie performs on a pole against an orange backdrop",
    caption: "A PSO pole competition performance.",
    collection: "stage",
    published: false,
    order: 20,
    width: 1160,
    height: 774,
  },
  {
    src: "pole-purple.webp",
    sourceName: "IMG_0692",
    alt: "A pole performance under purple stage lights",
    caption: "A pole performance.",
    collection: "stage",
    published: false,
    order: 30,
  },
  {
    src: "beach-splits.webp",
    sourceName: "IMG_6459",
    alt: "Julie in a splits pose on the beach",
    caption: "Movement on the beach.",
    collection: "stage",
    published: false,
    order: 40,
  },
  {
    src: "band-performance.webp",
    sourceName: "IMG_2257",
    alt: "A band performs under blue stage lights",
    caption: "Making music onstage.",
    collection: "stage",
    published: false,
    order: 50,
  },
  {
    src: "laugavegur.webp",
    sourceName: "PXL_20250626_121545945.MP_Original",
    alt: "Julie and two friends on a rocky Icelandic trail beneath a wide cloudy sky",
    caption: "On the Laugavegur Trail with two friends, Iceland.",
    year: 2025,
    collection: "trails",
    published: true,
    featured: true,
    order: 10,
    width: 1440,
    height: 1085,
    smaller: { src: "laugavegur-640.webp", width: 640 },
  },
  {
    src: "tour-du-mont-blanc.webp",
    sourceName: "IMG_6403_Original",
    alt: "A group of hikers with backpacks under the Tour du Mont Blanc sign in Les Houches",
    caption: "At Les Houches on the Tour du Mont Blanc.",
    year: 2023,
    collection: "trails",
    published: true,
    order: 20,
    width: 880,
    height: 1174,
    smaller: { src: "tour-du-mont-blanc-640.webp", width: 640 },
  },
  {
    src: "camino-de-santiago.webp",
    sourceName: "IMG_9925",
    alt: "Architecture photographed along the Camino de Santiago",
    caption: "Looking up along the Camino de Santiago.",
    year: 2024,
    collection: "trails",
    published: true,
    order: 30,
    width: 1120,
    height: 1493,
    smaller: { src: "camino-de-santiago-640.webp", width: 640 },
  },
  {
    src: "utah.webp",
    sourceName: "IMG_7766",
    alt: "Julie sits on a red rock ledge overlooking a canyon in Utah",
    caption: "Hiking in Utah.",
    year: 2024,
    collection: "trails",
    published: true,
    order: 40,
    width: 1200,
    height: 900,
    smaller: { src: "utah-640.webp", width: 640 },
  },
];

export const personalLinks: PersonalLink[] = [];
