import { external, type ContentImage, type SiteLink } from "./site.js";
import { ashgPosters } from "./research.js";

export interface Project {
  slug: string;
  title: string;
  role: string;
  period?: string;
  summary: string;
  problem?: string;
  contribution?: string;
  outcomes?: string;
  media?: ContentImage[];
  links?: SiteLink[];
  publications?: string[];
}

export const projects: Project[] = [
  {
    slug: "vyona",
    title: "Vyona",
    role: "Founder & CEO",
    period: "2026–present",
    summary: "Building an AI and biology company focused on menstrual health, tissue repair, and regenerative biology.",
    problem: "Symptoms, cycle history, lab results, and visit notes often live in different places. That makes it hard to bring a clear history to a clinical visit.",
    contribution: "I founded Vyona to bring that information together and explore how biological research can deepen our understanding of menstrual health.",
    links: [{ label: "Vyona Health", href: "https://www.vyonahealth.com/" }],
  },
  {
    slug: "loyal",
    title: "Loyal",
    role: "Data Scientist",
    period: "2021–2023",
    summary: "Developed clinical trial simulations for canine longevity therapeutics, contributing to a study design that received FDA protocol concurrence.",
    problem: "Testing whether a therapeutic extends healthy lifespan in dogs requires a trial that can measure changes in both lifespan and health over time.",
    contribution: "I helped develop statistical simulations for the companion dog longevity study and contributed exploratory analyses to research on measuring canine healthspan.",
    outcomes: "In March 2023, Loyal announced FDA protocol concurrence on its companion dog longevity study design.",
    links: [
      { label: "Loyal’s trial design announcement", href: "https://loyal.com/posts/loyals-latest-milestone-the-first-longevity-clinical-study-design-supported-by-the-fda" },
      { label: "The STAY study", href: "https://loyal.com/clinical-trials" },
    ],
    publications: ["canine-healthspan"],
  },
  {
    slug: "geneial",
    title: "Geneial",
    role: "Data Scientist",
    period: "2024–2025",
    summary: "Built language model tools for rare disease research, including an AI co-scientist for registries. Presented at ASHG, and GenOMA won Best Applied Paper at ML4H.",
    problem: "Rare disease surveys often capture useful information in free text. Comparing those answers across datasets requires a consistent vocabulary for the reported traits and symptoms.",
    contribution: "I worked on GenOMA, which maps terms from unstructured surveys to the Human Phenotype Ontology, and on an AI co-scientist framework to accelerate reproducible research using rare disease registries. I managed data science intern Jipeng Di, and we shared first authorship on the GenOMA paper.",
    outcomes: "Our team presented the registry framework and clinical phenotype extraction at ASHG 2025. We released GenOMA as open source and received the Best Applied Paper award at the 2025 Machine Learning for Health Symposium.",
    links: [
      { label: "GenOMA source code", href: "https://github.com/geneialco/GenOMA-Geneial-Ontology-Mapping-Agent" },
      { label: "Geneial’s award announcement", href: "https://www.geneial.com/blog/genoma-wins-best-paper-ml4h-2025" },
      { label: "AI co-scientist poster abstract (ASHG)", href: ashgPosters.coScientist },
      { label: "Phenotype extraction poster abstract (ASHG)", href: ashgPosters.phenotypeExtraction },
    ],
    publications: ["genoma"],
  },
  {
    slug: "mit",
    title: "MIT (CSAIL)",
    role: "B.S. & M.Eng. in EECS",
    period: "2016–2021",
    summary: "Researched clinical NLP and fairness in medical AI, including an M.Eng. thesis on patient pain and opioid prescribing in electronic health records.",
    problem: "Reported pain and opioid prescribing vary across patients and settings. Clinical records offer a way to study those patterns and ask where disparities may arise.",
    contribution: "At CSAIL in 2020–2021, I studied self-reported pain and prescribing in hospital records in the Szolovits Lab. I also co-authored a workshop paper on dataset bias in diagnostic AI.",
    outcomes: "I completed my B.S. in Electrical Engineering and Computer Science in 2020, with a minor in Biomedical Engineering, and my M.Eng. in 2021. MIT Libraries hosts the thesis.",
    links: [{ label: "Academic website", href: external.academic }],
    publications: ["clinical-pain", "dataset-bias"],
  },
  {
    slug: "longevity-global",
    title: "Longevity Global",
    role: "NYC Chapter Director",
    period: "2023–present",
    summary: "Previously co-directed the Boston chapter. Now directs the New York City chapter and co-organizes the AI × Longevity Summit.",
    contribution: "I started as Boston chapter co-director. As New York City chapter director, I bring researchers, founders, and others working on healthy lifespan together for talks and events. I also co-organize the AI × Longevity Summit.",
    links: [
      { label: "Longevity NYC", href: "https://longevitygl.org/longevity-nyc/" },
      { label: "2026 NYC AI × Longevity Summit", href: "https://longevitygl.org/nyc-ai-x-longevity-summit-2/" },
    ],
  },
];
