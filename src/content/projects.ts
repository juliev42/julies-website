import { external, type ContentImage, type SiteLink } from "./site.js";
import { ashgPosters } from "./research.js";

export interface Project {
  slug: string;
  title: string;
  role: string;
  period?: string;
  summary: string;
  sections?: { title: string; paragraphs: string[] }[];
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
    summary: "Studying how the uterine lining repairs itself, starting with heavy menstrual bleeding and what menstrual samples can reveal about repair.",
    sections: [
      {
        title: "Why study the endometrium?",
        paragraphs: [
          "I founded Vyona around a question about the endometrium, the tissue that lines the uterus. During a period, its outer layer sheds and begins to repair even before shedding is finished. The lining then grows back, typically without leaving a scar. That makes it a useful place to study how a human tissue repairs and renews itself.",
          "Our first clinical focus is heavy menstrual bleeding. It has several possible causes, and we’re interested in when differences in repair contribute to bleeding, how to measure those differences, and what they might tell us about treatment response.",
        ],
      },
      {
        title: "What we’re building",
        paragraphs: [
          "Menstrual effluent contains cells shed from the endometrium and molecular signals that can be measured across cycles. It offers an indirect view of what is happening in the lining that remains. A central question for us is which signals track with repair and how those signals vary between people and between cycles.",
          "We’re building computational models that connect molecular measurements to tissue function and bleeding patterns, then comparing model predictions with biological observations. The goal is to develop patient-specific models, often called digital twins, that can predict how the endometrium changes over time and how it might respond to an intervention.",
        ],
      },
      {
        title: "A tool for the clinic visit",
        paragraphs: [
          "Alongside the research, we’re building Vyona Cycle. The app puts cycle histories, symptoms, lab results, and medical records in one place so people can see patterns over time and bring a clearer history to an appointment.",
        ],
      },
      {
        title: "The longer view",
        paragraphs: [
          "I’m interested in whether a tissue that renews itself repeatedly can teach us something about preserving repair as we age. Applying what we learn to other tissues, or to healthy aging more broadly, would take separate evidence. For now, the work starts with understanding how the endometrium repairs itself and what changes when that process goes awry.",
        ],
      },
    ],
    links: [
      { label: "Vyona.bio · Research and scientific approach", href: "https://vyona.bio/" },
      { label: "Vyona Health · Vyona Cycle app", href: "https://www.vyonahealth.com/" },
      { label: "Research background · Endometrial repair and heavy menstrual bleeding", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5780386/" },
    ],
  },
  {
    slug: "loyal",
    title: "Loyal",
    role: "Data Scientist",
    period: "2021–2023",
    summary: "Modeled secondary endpoints for a companion dog longevity trial and contributed to research on measuring canine healthspan.",
    sections: [
      {
        title: "Measuring healthy years",
        paragraphs: [
          "How do you tell whether a drug gives dogs more healthy years? A trial has to measure survival alongside how dogs feel and function as they age. I ran statistical simulations of secondary endpoints to help evaluate the design of Loyal’s companion dog longevity trial. I also contributed exploratory analyses to a study comparing measures of quality of life and frailty in dogs.",
        ],
      },
      {
        title: "From design to evidence",
        paragraphs: [
          "In March 2023, Loyal announced that the FDA concurred with its proposed study design. This meant the agency agreed with the plan for conducting and analyzing the trial. The study itself still needed to produce evidence of effectiveness.",
          "In 2025, Loyal announced that LOY-002 met the FDA’s reasonable expectation of effectiveness (RXE) requirement. RXE is one requirement for conditional approval. Full approval requires substantial evidence of effectiveness, which the STAY study is designed to help provide.",
        ],
      },
    ],
    links: [
      { label: "FDA protocol concurrence announcement", href: "https://loyal.com/posts/loyals-latest-milestone-the-first-longevity-clinical-study-design-supported-by-the-fda" },
      { label: "LOY-002 RXE announcement", href: "https://loyal.com/posts/loy-002-receives-rxe-from-the-fda" },
      { label: "The STAY study", href: "https://loyal.com/clinical-trials" },
      { label: "FDA guide to conditional approval", href: "https://www.fda.gov/animal-veterinary/resources-you/conditional-approval-explained-resource-veterinarians" },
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
    summary: "Builds community around healthy aging through the New York City chapter and the AI × Longevity Summit.",
    sections: [
      {
        title: "From Boston to New York",
        paragraphs: [
          "I first co-directed the Boston chapter and now lead the New York City chapter. We organize research talks and gatherings for people who approach aging from different angles, including researchers, clinicians, founders, and investors. These are places to compare what people are seeing in the lab, in clinics, and in the organizations trying to connect the two.",
        ],
      },
      {
        title: "The AI × Longevity Summit",
        paragraphs: [
          "I co-organize the summit, which brings people working in AI and longevity science together. At the 2026 summit, I moderated a discussion on individualizing clinical care. The program put those clinical questions alongside research on aging biology and sessions on using biomarkers for prevention.",
        ],
      },
    ],
    links: [
      { label: "Longevity NYC", href: "https://longevitygl.org/longevity-nyc/" },
      { label: "2026 NYC AI × Longevity Summit agenda", href: "https://longevitygl.org/ai-x-longevity-summit-agenda-2026/" },
    ],
  },
];
