import type { Content } from "./types";
import { links } from "./links";

export const es: Content = {
  nav: {
    about: "Sobre mí",
    work: "Proyectos",
    background: "Trayectoria",
    contact: "Contacto",
  },
  hero: {
    eyebrow: "Cartagena, Colombia 🇨🇴",
    headlinePre: "Construyo ",
    headlineEm: "startups de IA",
    headlinePost: " sobre ingeniería de datos sólida.",
    sub: "Convierto datos desordenados del mundo real en productos que la gente realmente usa — llevando la IA de punta a punta, del pipeline de datos a la app desplegada.",
    bequoNote: "Ahora mismo, casi toda mi energía está en Bequo.",
    ctaWork: "Ver mi trabajo",
    ctaContact: "Hablemos",
  },
  whatIDo: {
    eyebrow: "Qué hago",
    title: "De datos crudos a producto en producción",
    items: [
      {
        title: "Startups",
        body: "Diseño y construyo productos desde cero: idea → datos → modelo → software en producción. Bequo es la primera de las empresas que quiero construir.",
      },
      {
        title: "IA/ML aplicado",
        body: "Forecasting, visión por computador, NLP y flujos agénticos con LLMs. Los modelos solo importan si llegan a producción.",
      },
      {
        title: "Ingeniería de datos",
        body: "Pipelines ETL/ELT, ingestión batch, datos listos para analítica. Python, SQL, DuckDB, Docker, AWS.",
      },
    ],
  },
  work: {
    eyebrow: "Proyectos destacados",
    title: "Lo que estoy construyendo",
    projects: [
      {
        name: "bequo.ai",
        badge: "Startup de IA en construcción",
        description:
          "La primera empresa que estoy construyendo: productos de IA donde la infraestructura de datos es la ventaja competitiva, no algo secundario. Pronto, building in public 👀",
        href: links.bequo,
        linkLabel: "github.com/pxtroniwnl/bequo-ai",
        tags: ["IA", "Startup", "Building in public"],
      },
      {
        name: "Crypto Pipeline",
        description:
          "Pipeline ELT de datos del mercado de criptomonedas, construido por fases como proyecto de aprendizaje de ingeniería de datos — ingestión, transformación y salida lista para analítica.",
        href: links.cryptoPipeline,
        linkLabel: "github.com/pxtroniwnl/crypto-pipeline",
        tags: ["Python", "DuckDB", "Docker", "ELT"],
      },
      {
        name: "Huya Weather",
        badge: "NASA Space Apps 2025 · Nominado internacional",
        description:
          "Dashboard de inteligencia meteorológica: pipeline de datos completo — ingestión, preprocesamiento, feature engineering — más un modelo predictivo con 91% de precisión y una GUI web funcional.",
        href: links.github,
        linkLabel: "github.com/pxtroniwnl",
        tags: ["Python", "Scikit-learn", "Pipeline de datos"],
      },
    ],
  },
  background: {
    eyebrow: "Trayectoria",
    title: "Dónde he estado construyendo",
    entries: [
      {
        period: "Dic 2025 — Mar 2026",
        org: "iHungo (wuala)",
        role: "Practicante de Data Science e Ingeniería de Datos",
        points: [
          "Construí flujos ETL de punta a punta — extracción, limpieza, normalización y validación — manteniendo un año completo de registros de la empresa confiables y listos para analítica.",
          "Diseñé y desplegué dashboards de BI en Looker Studio usados por el CEO para decisiones estratégicas reales, destacando KPIs críticos.",
          "Reduje el tiempo de preparación de reportes convirtiendo análisis puntuales en flujos de datos eficientes y repetibles.",
        ],
      },
      {
        period: "Dic 2024 — May 2025",
        org: "Proyectos de ingeniería y datos",
        role: "Desarrollador y analista",
        points: [
          "Implementé un modelo de detección de objetos (YOLOv10 + SAHI) para gestión de riesgo ambiental, automatizando la identificación de residuos en cuerpos de agua.",
          "Construí el pipeline de datos completo y un modelo Random Forest (91% de precisión) para el proyecto Huya Weather — Nominado internacional en NASA Space Apps 2025.",
          "Lideré el ETL y la transformación de datos bajo CRISP-DM en la SAS Curiosity Cup, integrando fuentes heterogéneas para análisis de competitividad económica.",
        ],
      },
      {
        period: "2023 — 2027 (esperado)",
        org: "Universidad Tecnológica de Bolívar",
        role: "Pregrado en Ciencia de Datos · Monitor de Cálculo",
        points: [
          "GPA 4.63/5.0 · Miembro del grupo de investigación astroutb · Representante del comité curricular de Ciencia de Datos · Vicepresidente IEEE TEMS UTB.",
          "Profundizando en ingeniería de datos: DataTalksClub DE Zoomcamp y el certificado de Data Engineering de DeepLearning.AI × AWS.",
        ],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Herramientas con las que construyo",
  },
  contact: {
    eyebrow: "Conectemos",
    title: "¿Construyendo algo con datos o IA?",
    body: "Quiero construir empresas que le den a la gente una ventaja a la que antes no podía acceder. Si estás trabajando en algo interesante — o quieres hablar de datos, IA o startups — mi bandeja está abierta.",
    emailCta: "Escríbeme",
    footer: "Construyendo desde Cartagena, enviando al mundo 🌎",
  },
};
