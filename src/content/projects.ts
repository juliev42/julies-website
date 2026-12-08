import { external, longevityGlobal, type ContentImage, type SiteLink } from "./site.js";
import { amiaPainPoster, ashgPosters } from "./research.js";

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
    summary: "Building an AI-native discovery platform for uterine biology, starting with an overlooked source of human biological data: menstrual effluent.",
    sections: [
      {
        title: "Why uterine biology?",
        paragraphs: [
          "The endometrium is one of the most remarkable tissues in the human body. It undergoes repeated cycles of growth, shedding and largely scarless repair throughout the reproductive years. Yet we still have a relatively limited understanding of its biology, particularly when these processes go awry.",
          "Conditions like endometriosis, adenomyosis and heavy menstrual bleeding affect hundreds of millions of people collectively, but their underlying mechanisms remain incompletely understood, and many existing treatments manage symptoms rather than address their causes.",
          "I became interested in whether recent advances in artificial intelligence could fundamentally change how we study this tissue and develop treatments for these conditions.",
        ],
      },
      {
        title: "An overlooked source of biological data",
        paragraphs: [
          "Every month, millions of people shed tissue containing potentially valuable information about their uterine biology. Most of it is discarded.",
          "Menstrual effluent contains endometrial cells, immune cells and molecular signals that can be studied noninvasively and repeatedly. Unlike a conventional tissue biopsy, it offers the possibility of collecting longitudinal molecular data from the same person across cycles, disease progression and therapeutic interventions.",
          "At Vyona, we're working toward building deeply characterized participant cohorts and generating datasets that connect these molecular signals to clinical phenotypes and treatment outcomes.",
        ],
      },
      {
        title: "Building an AI-native discovery platform",
        paragraphs: [
          "As intelligence becomes increasingly abundant, I believe one of the most important bottlenecks in biological discovery will be access to high-quality, experimentally grounded data.",
          "Our vision is to combine longitudinal human molecular data, computational models and patient-derived experimental systems to accelerate discovery in uterine biology.",
          "We're particularly interested in developing AI systems that can generate biological hypotheses, identify potential therapeutic targets, design experiments and learn from their results. Over time, we hope to build a continuously improving discovery system grounded in human biology.",
          "Our initial work focuses on establishing the experimental and computational foundations for this approach.",
        ],
      },
      {
        title: "The longer view",
        paragraphs: [
          "My broader interest is in how advances in AI can accelerate our understanding of human biology and ultimately extend healthy human lifespan.",
          "I'm particularly fascinated by the endometrium as a naturally occurring system of repeated tissue injury, repair and regeneration. Understanding how this process succeeds, and why it sometimes fails, may eventually yield insights that extend beyond reproductive health.",
          "I see Vyona as an opportunity to explore a bigger question: what becomes possible when increasingly capable AI systems are given access to previously inaccessible human biology?",
        ],
      },
    ],
    links: [
      { label: "Vyona.bio · Research and scientific approach", href: "https://vyona.bio/" },
      { label: "Vyona Health · Participant-facing technology", href: "https://www.vyonahealth.com/" },
    ],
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
    slug: "loyal",
    title: "Loyal",
    role: "Data Scientist",
    period: "2021–2023",
    summary: "Worked on modeling for LOY-001 and LOY-002, including clinical trial simulations. LOY-001 was the first longevity drug candidate to meet the FDA’s reasonable expectation of effectiveness requirement. Contributed to canine healthspan research.",
    sections: [
      {
        title: "Measuring healthy years",
        paragraphs: [
          "How do you tell whether a drug gives dogs more healthy years? A trial has to measure survival alongside how dogs feel and function as they age. I worked on modeling for both LOY-001 and LOY-002. For the LOY-002 trial, I ran statistical simulations of secondary endpoints to help evaluate the design. I also contributed exploratory analyses to a study comparing measures of quality of life and frailty in dogs.",
        ],
      },
      {
        title: "From design to evidence",
        paragraphs: [
          "In March 2023, Loyal announced that the FDA concurred with the proposed design for the LOY-002 study. This meant the agency agreed with the plan for conducting and analyzing the trial. The study itself still needed to produce evidence of effectiveness.",
          "Later in 2023, LOY-001 became the first longevity drug candidate to meet the FDA’s reasonable expectation of effectiveness (RXE) requirement. LOY-002 reached the same milestone in 2025. RXE is one requirement for conditional approval. Full approval requires substantial evidence of effectiveness, which the STAY study is designed to help provide for LOY-002.",
        ],
      },
      {
        title: "X-Thousand Dogs",
        paragraphs: [
          "I was a project manager for X-Thousand Dogs and co-led the delivery of personalized epigenetics reports to participating dog owners. The reports explained each dog’s age estimate based on DNA methylation. I coordinated with design and engineering and brought in feedback from user testing to refine how we presented the results.",
        ],
      },
    ],
    links: [
      { label: "FDA protocol concurrence announcement", href: "https://loyal.com/posts/loyals-latest-milestone-the-first-longevity-clinical-study-design-supported-by-the-fda" },
      { label: "LOY-001 product brief and RXE milestone", href: "https://loyal.com/downloads/Loyal-product-brief-for-vets-v6.pdf" },
      { label: "LOY-002 RXE announcement", href: "https://loyal.com/posts/loy-002-receives-rxe-from-the-fda" },
      { label: "The STAY study", href: "https://loyal.com/clinical-trials" },
      { label: "Axios coverage of X-Thousand Dogs", href: "https://www.axios.com/2022/11/30/aging-humans-dog-lifespan-methylation" },
      { label: "FDA guide to conditional approval", href: "https://www.fda.gov/animal-veterinary/resources-you/conditional-approval-explained-resource-veterinarians" },
    ],
    publications: ["canine-healthspan"],
  },
  {
    slug: "mit",
    title: "MIT (CSAIL)",
    role: "B.S. & M.Eng. in EECS",
    period: "2016–2021",
    summary: "Researched clinical NLP and fairness in medical AI, including an M.Eng. thesis on patient pain and opioid prescribing in electronic health records.",
    problem: "Reported pain and opioid prescribing vary across patients and settings. Clinical records offer a way to study those patterns and ask where disparities may arise.",
    contribution: "At CSAIL in 2020–2021, I studied self-reported pain and prescribing in hospital records in the Szolovits Lab. I also co-authored a workshop paper on dataset bias in diagnostic AI.",
    outcomes: "I completed my B.S. in Electrical Engineering and Computer Science in 2020, with a minor in Biomedical Engineering, and my M.Eng. in 2021. MIT Libraries hosts the thesis. I co-authored a follow-up poster on using NLP to predict functional pain scores from inpatient clinical notes. My collaborator Agustina Saenz presented it at the 2022 AMIA Annual Symposium.",
    links: [
      { label: "AMIA 2022 poster listing", href: amiaPainPoster.href },
      { label: "Academic website", href: external.academic },
    ],
    publications: ["clinical-pain", "dataset-bias"],
  },
  {
    slug: "longevity-global",
    title: "Longevity Global",
    role: longevityGlobal.role,
    period: `${longevityGlobal.nycSince}–present`,
    summary: `Co-directed the Boston chapter in ${longevityGlobal.bostonYear}. I now co-direct the New York City chapter and co-organize the AI × Longevity Summit.`,
    sections: [
      {
        title: "From Boston to New York",
        paragraphs: [
          `I co-directed the Boston chapter in ${longevityGlobal.bostonYear} and have co-directed the New York City chapter since ${longevityGlobal.nycSince}. We organize research talks and gatherings for people who approach aging from different angles, including researchers, clinicians, founders, and investors. These are places to compare what people are seeing in the lab, in clinics, and in the organizations trying to connect the two.`,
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
