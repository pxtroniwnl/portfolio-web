import type { Content } from "./types";
import { links } from "./links";

export const en: Content = {
  nav: {
    about: "About",
    work: "Work",
    background: "Background",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Cartagena, Colombia 🇨🇴",
    headlinePre: "I build ",
    headlineEm: "AI-powered startups",
    headlinePost: " on top of solid data engineering.",
    sub: "I turn messy, real-world data into products people actually use — shipping AI end-to-end, from the data pipeline to the deployed app.",
    bequoNote: "Right now, most of my energy goes into Bequo.",
    ctaWork: "See my work",
    ctaContact: "Get in touch",
  },
  whatIDo: {
    eyebrow: "What I do",
    title: "From raw data to shipped product",
    items: [
      {
        title: "Startups",
        body: "I design and build products from zero: idea → data → model → shipped software. Bequo is the first of the companies I want to build.",
      },
      {
        title: "Applied AI/ML",
        body: "Forecasting, computer vision, NLP and agentic workflows with LLMs. Models only matter if they ship.",
      },
      {
        title: "Data Engineering",
        body: "ETL/ELT pipelines, batch ingestion, analytics-ready data. Python, SQL, DuckDB, Docker, AWS.",
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Things I'm building",
    projects: [
      {
        name: "bequo.ai",
        badge: "AI startup in the making",
        description:
          "The first company I'm building: AI products where the data infrastructure is the moat, not an afterthought. Building in public soon 👀",
        href: links.bequo,
        linkLabel: "github.com/pxtroniwnl/bequo-ai",
        tags: ["AI", "Startup", "Building in public"],
      },
      {
        name: "Crypto Pipeline",
        description:
          "Cryptocurrency market data ELT pipeline, built in phases as a data engineering learning project — ingestion, transformation, analytics-ready output.",
        href: links.cryptoPipeline,
        linkLabel: "github.com/pxtroniwnl/crypto-pipeline",
        tags: ["Python", "DuckDB", "Docker", "ELT"],
      },
      {
        name: "Huya Weather",
        badge: "NASA Space Apps 2025 · International Nominee",
        description:
          "Weather intelligence dashboard: full data pipeline — ingestion, preprocessing, feature engineering — plus a predictive model with 91% accuracy and a working web GUI.",
        href: links.github,
        linkLabel: "github.com/pxtroniwnl",
        tags: ["Python", "Scikit-learn", "Data pipeline"],
      },
    ],
  },
  background: {
    eyebrow: "Background",
    title: "Where I've been building",
    entries: [
      {
        period: "Dec 2025 — Mar 2026",
        org: "iHungo (wuala)",
        role: "Data Science & Data Engineering Intern",
        points: [
          "Built end-to-end ETL workflows — extraction, cleaning, normalization and validation — keeping a full year of company records reliable and analytics-ready.",
          "Designed and deployed BI dashboards in Looker Studio used by the CEO for real strategic decisions, surfacing critical KPIs.",
          "Cut report preparation time by turning one-off analyses into efficient, repeatable data workflows.",
        ],
      },
      {
        period: "Dec 2024 — May 2025",
        org: "Engineering & Data Projects",
        role: "Developer & Analyst",
        points: [
          "Implemented an object detection model (YOLOv10 + SAHI) for environmental risk management, automating waste identification in water bodies.",
          "Built the full data pipeline and a Random Forest model (91% accuracy) for the Huya Weather Project — International Nominee at NASA Space Apps 2025.",
          "Led ETL and data transformation under CRISP-DM at the SAS Curiosity Cup, integrating heterogeneous sources for analysis on economic competitiveness.",
        ],
      },
      {
        period: "2023 — 2027 (expected)",
        org: "Universidad Tecnológica de Bolívar",
        role: "B.S. Data Science · Calculus TA",
        points: [
          "GPA 4.63/5.0 · Member of the astroutb research group · Data Science curricular committee representative · Vice-chair IEEE TEMS UTB.",
          "Currently going deep on data engineering: DataTalksClub DE Zoomcamp and the DeepLearning.AI × AWS Data Engineering Certificate.",
        ],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Tools I ship with",
  },
  contact: {
    eyebrow: "Let's connect",
    title: "Building something with data or AI?",
    body: "I want to build companies that give people leverage they couldn't access before. If you're working on something interesting — or want to talk data, AI or startups — my inbox is open.",
    emailCta: "Say hello",
    footer: "Building from Cartagena, shipping to the world 🌎",
  },
};
