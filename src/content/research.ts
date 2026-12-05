import { longevityGlobal } from "./site.js";

export interface ResearchItem {
  title: string;
  detail: string;
  href: string;
}

export interface Publication extends ResearchItem {
  slug: string;
}

const ashgAbstracts = "https://www.ashg.org/wp-content/uploads/2025/10/2025-Poster-Abstracts.pdf";
export const ashgPosters = {
  coScientist: ashgAbstracts + "#page=1975",
  phenotypeExtraction: ashgAbstracts + "#page=1976",
};

export const amiaPainPoster: ResearchItem = {
  title: "Assessment of Natural Language Processing Methods to Predict Functional Pain Scores from Inpatient Clinical Notes",
  detail: "AMIA Annual Symposium, 2022 · Collaborative poster presented by Agustina Saenz",
  href: "https://juliev42.github.io/talks/#:~:text=Assessment%20of%20Natural%20Language",
};

export const publications: Publication[] = [
  {
    slug: "genoma",
    title: "An Agentic Approach to Phenotype Mapping from Rare Disease Surveys",
    detail: "Co-first author with Jipeng Di · Proceedings of Machine Learning Research, 2026",
    href: "https://proceedings.mlr.press/v297/di26a.html",
  },
  {
    slug: "canine-healthspan",
    title: "Evaluating instruments for assessing healthspan: a multi-center cross-sectional study on health-related quality of life (HRQL) and frailty in the companion dog",
    detail: "GeroScience, 2023",
    href: "https://doi.org/10.1007/s11357-023-00744-2",
  },
  {
    slug: "clinical-pain",
    title: "Understanding Clinical Pain Management and Patient Experiences of Pain from Electronic Health Records",
    detail: "MIT M.Eng. thesis, 2021",
    href: "https://dspace.mit.edu/entities/publication/87a2ba0e-678a-4da8-a2d8-2c2835b10b3a",
  },
  {
    slug: "dataset-bias",
    title: "Dataset Bias in Diagnostic AI Systems: Guidelines for Dataset Collection and Usage",
    detail: "ACM Conference on Health, Inference, and Learning · Workshop Spotlight, 2020",
    href: "https://juliev42.github.io/files/CHIL_paper_bias.pdf",
  },
  {
    slug: "blanket-coverage",
    title: "Monitoring of Patient Blanket Coverage using 3D Camera Data",
    detail: "IEEE Engineering in Medicine and Biology Conference, 2019",
    href: "https://doi.org/10.1109/EMBC.2019.8856522",
  },
];

export const presentations: ResearchItem[] = [
  {
    title: "An Agentic Approach to Phenotype Mapping from Rare Disease Surveys",
    detail: "Machine Learning for Health Symposium, 2025 · Spotlight talk with Jipeng Di",
    href: "https://ahli.cc/ml4h/2025/schedule/",
  },
  {
    title: "An AI-co-scientist framework for reproducible discovery in rare disease registries",
    detail: "American Society of Human Genetics Annual Meeting, 2025 · Co-authored poster",
    href: ashgPosters.coScientist,
  },
  {
    title: "Automating HPO Term Extraction from Clinical Text Using an LLM Pipeline",
    detail: "American Society of Human Genetics Annual Meeting, 2025 · Poster presentation",
    href: ashgPosters.phenotypeExtraction,
  },
  amiaPainPoster,
  {
    title: "Deconstructing Bias in Medical AI",
    detail: "RE•WORK Healthcare in AI Summit, 2021",
    href: "https://juliev42.github.io/talks/#:~:text=Deconstructing%20Bias%20in%20Medical%20AI",
  },
  {
    title: "Dataset Bias in Diagnostic AI Systems: Guidelines for Dataset Collection and Usage",
    detail: "ACM CHIL Policy Workshop, 2020",
    href: "https://juliev42.github.io/talks/#:~:text=Dataset%20Bias%20in%20Diagnostic",
  },
];

export const communities: ResearchItem[] = [
  {
    title: "Norn Group",
    detail: "Member of Longevity Nexus, a community of researchers, founders, and builders working to advance longevity science.",
    href: "https://norn.group/people",
  },
  {
    title: "Longevity Global",
    detail: `${longevityGlobal.role} since ${longevityGlobal.nycSince} and AI × Longevity Summit co-organizer. Co-directed the Boston chapter in ${longevityGlobal.bostonYear}.`,
    href: "/work/longevity-global",
  },
];

export const academic: ResearchItem[] = [
  {
    title: "Introduction to Machine Learning",
    detail: "Teaching assistant and course staff for MIT 6.036",
    href: "https://juliev42.github.io/teaching/#:~:text=6.036%3A%20Intro%20to%20ML",
  },
  {
    title: "Healthcare Design Thinking Workshop",
    detail: "Co-designed and co-taught a workshop on healthcare problem-solving in Mumbai, 2020",
    href: "https://juliev42.github.io/teaching/misti-india",
  },
  {
    title: "Teaching archive",
    detail: "Workshops and courses in computing, machine learning, and design",
    href: "https://juliev42.github.io/teaching/",
  },
];

export const earlierProjects: ResearchItem[] = [
  {
    title: "Patient blanket coverage monitoring",
    detail: "Prototyped monitoring software using 3D camera data at Philips Research",
    href: "https://doi.org/10.1109/EMBC.2019.8856522",
  },
  {
    title: "SELLA posture-sensing chair and ESC coding toy",
    detail: "Hardware and interaction prototypes from MIT design projects",
    href: "https://juliesprojects.weebly.com/hardware-projects.html",
  },
];

export const awards: Omit<ResearchItem, "href">[] = [
  { title: "Machine Learning for Health Best Applied Paper", detail: "2025" },
  { title: "Emergent Ventures Grantee", detail: "2023" },
  { title: "MIT Priscilla King Gray Public Service Fellow", detail: "2021" },
  { title: "MIT Entrepreneurship and Maker Skills Integrator Winner", detail: "2017" },
  { title: "MIT Sandbox Innovation Fellow/Grantee", detail: "2017–2018" },
  { title: "Athena Pinnacle Scholarship", detail: "2016–2020" },
];
