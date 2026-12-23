export type Locale = "fr" | "en";

export type LocalizedString = Record<Locale, string>;

export type CaseStudy = {
  context: LocalizedString;
  problem: LocalizedString;
  solution: LocalizedString[];
  result: LocalizedString;
};

export type Project = {
  id: string;
  title: string;
  year: string;
  tagline: LocalizedString;
  objective: LocalizedString;
  description: LocalizedString;
  role: LocalizedString;
  impact: LocalizedString;
  caseStudy: CaseStudy;
  url?: string;
  logo: string;
  logoMode?: "cover" | "contain-dark" | "contain-light";
  cover?: string;
  metric?: LocalizedString;
  tools: string[];
  features: LocalizedString[];
  status: "shipped" | "ongoing";
};

export type Cap = {
  id: string;
  kind: "education" | "work";
  year: LocalizedString;
  title: LocalizedString;
  company?: LocalizedString;
  detail: LocalizedString;
  url?: string;
  status: "shipped" | "ongoing" | "next";
};

export type SkillGroup = {
  id: string;
  label: LocalizedString;
  items: string[];
};

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-ilias-jet.vercel.app").replace(/\/$/, ""),
  name: "Ilias Kharbouch",
  monogram: "IK",
  firstName: "ILIAS",
  lastName: "KHARBOUCH",
  email: "iliaskharbouch17@gmail.com",
  phone: "+212 6 69 20 05 60",
  phoneHref: "tel:+212669200560",
  location: {
    fr: "Mohammedia, Maroc",
    en: "Mohammedia, Morocco",
  } satisfies LocalizedString,
  github: "https://github.com/iliaskh05",
  linkedin: "https://www.linkedin.com/in/ilias-kharbouch-8a3a4629a/",
  role: {
    fr: "IA & transformation digitale · Full-Stack · Produits",
    en: "AI & digital transformation · Full-Stack · Products",
  } satisfies LocalizedString,
  /** Set to "/cv-ilias-kharbouch.pdf" once the file is in /public — until then the CV button requests it by email. */
  cv: "/cv-ilias-kharbouch.pdf" as string | null,
  sponsoringDossier: "/dossier-sponsoring-ilias-kharbouch.pdf",
  portrait: "/images/ilias-portrait.jpg",
  avatarHero: "/images/ilias-hero-photo.jpg",
  avatarAthlete: "/images/sailing/ilca7-bouee-regate.jpg",
  avatarAbout: "/images/ilias-avatar-about.jpg",
  avatarWork: "/images/ilias-avatar-work.jpg",
};

export type Mode = "engineer" | "athlete";

/** Hero copy for each side of the profile — switched by the Ingénieur / Athlète toggle. */
export const heroModes: Record<
  Mode,
  {
    toggle: LocalizedString;
    badge: LocalizedString;
    headline: LocalizedString;
    pitch: LocalizedString;
    tags: LocalizedString[];
    primary: { label: LocalizedString; href: string };
    secondary: { label: LocalizedString; href: string };
  }
> = {
  engineer: {
    toggle: { fr: "Ingénieur", en: "Engineer" },
    badge: { fr: "Ouvert aux missions IA & transformation digitale", en: "Open to AI & digital transformation missions" },
    headline: {
      fr: "J’aide les organisations à passer à l’échelle grâce à l’IA et au digital.",
      en: "I help organizations scale through AI and digital transformation.",
    },
    pitch: {
      fr: "Profil orienté IA et transformation digitale : produits web, data/Python, automatisation et systèmes métier — du diagnostic du besoin jusqu’à la mise en production.",
      en: "AI and digital transformation profile: web products, data/Python, automation and business systems — from need diagnosis through to production.",
    },
    tags: [
      { fr: "IA appliquée", en: "Applied AI" },
      { fr: "Transformation digitale", en: "Digital transformation" },
      { fr: "Full-Stack", en: "Full-Stack" },
    ],
    primary: { label: { fr: "Voir les projets", en: "View projects" }, href: "#work" },
    secondary: { label: { fr: "Me contacter", en: "Contact me" }, href: "#contact" },
  },
  athlete: {
    toggle: { fr: "Athlète", en: "Athlete" },
    badge: { fr: "Campagne Olympique LA28 · Partenariats", en: "LA28 Olympic Campaign · Partnerships" },
    headline: {
      fr: "Champion du Maroc ILCA 7, cap sur la campagne olympique LA28.",
      en: "Morocco ILCA 7 champion, heading for the LA28 Olympic campaign.",
    },
    pitch: {
      fr: "Onze ans de voile en compétition, représentant voile auprès du CNOM. Préparation internationale et projet Los Angeles 2028 ouverts aux partenaires stratégiques.",
      en: "Eleven years of competitive sailing, sailing representative with the CNOM. International preparation and Los Angeles 2028 project open to strategic partners.",
    },
    tags: [
      { fr: "ILCA 7 · LA28", en: "ILCA 7 · LA28" },
      { fr: "Champion du Maroc", en: "Morocco champion" },
      { fr: "Représentant CNOM", en: "CNOM representative" },
    ],
    primary: { label: { fr: "Devenir partenaire", en: "Become a partner" }, href: "#contact" },
    secondary: {
      label: { fr: "Télécharger le dossier sponsoring", en: "Download sponsoring deck" },
      href: "/dossier-sponsoring-ilias-kharbouch.pdf",
    },
  },
};

export const stats: { value: number; suffix?: string; label: LocalizedString }[] = [
  { value: 5, label: { fr: "produits web & IA construits", en: "web & AI products built" } },
  { value: 2, label: { fr: "stages Full-Stack & IA", en: "Full-Stack & AI internships" } },
  { value: 11, label: { fr: "technos & outils maîtrisés", en: "technologies & tools" } },
  { value: 100, suffix: "%", label: { fr: "orienté mise en production", en: "production-focused delivery" } },
];

export const athleteStats: { value: number; suffix?: string; label: LocalizedString }[] = [
  { value: 11, label: { fr: "ans de voile en compétition", en: "years of competitive sailing" } },
  { value: 1, label: { fr: "titre de champion du Maroc ILCA 7", en: "Morocco ILCA 7 title" } },
  { value: 2028, label: { fr: "cap olympique Los Angeles", en: "Los Angeles Olympic target" } },
  { value: 4, suffix: "+", label: { fr: "circuits internationaux disputés", en: "international circuits raced" } },
];

export const services = [
  {
    id: "develop",
    title: { fr: "DÉVELOPPER", en: "DEVELOP" },
    subtitle: { fr: "Full-Stack & APIs", en: "Full-Stack & APIs" },
    body: {
      fr: "Applications web et APIs — de la compréhension du besoin jusqu'à la mise en production.",
      en: "Web apps and APIs — from understanding the need through to production.",
    },
  },
  {
    id: "ai",
    title: { fr: "DATA & PYTHON", en: "DATA & PYTHON" },
    subtitle: { fr: "NumPy · pandas · scikit-learn", en: "NumPy · pandas · scikit-learn" },
    body: {
      fr: "Analyse de données, prototypes ML et automatisation n8n — avec Python et ses bibliothèques, du besoin à l’intégration produit.",
      en: "Data analysis, ML prototypes and n8n automation — with Python and its libraries, from need to product integration.",
    },
  },
  {
    id: "partner",
    title: { fr: "PARTENARIATS", en: "PARTNERSHIPS" },
    subtitle: { fr: "Athlète ILCA 7 · Image de marque", en: "ILCA 7 athlete · Brand image" },
    body: {
      fr: "Visibilité en régate, contenus et prises de parole : une association avec un athlète-ingénieur qui incarne performance et innovation.",
      en: "Race-course visibility, content and talks: a partnership with an athlete-engineer who embodies performance and innovation.",
    },
  },
] as const;

export const techStack = [
  "TypeScript",
  "Next.js",
  "Python",
  "SQL",
  "Oracle",
  "HTML",
  "CSS",
  "PHP",
  "Node.js",
  "n8n",
] as const;

export type SkillKeyCategory = "code" | "data" | "web" | "product";

export const skillKeyCategories: Record<
  SkillKeyCategory,
  { label: LocalizedString; color: string; glow: string }
> = {
  code: {
    label: { fr: "Ingénierie", en: "Engineering" },
    color: "#67e8f9",
    glow: "rgba(103,232,249,0.5)",
  },
  data: {
    label: { fr: "Data & Python", en: "Data & Python" },
    color: "#c084fc",
    glow: "rgba(192,132,252,0.55)",
  },
  web: {
    label: { fr: "Web", en: "Web" },
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.5)",
  },
  product: {
    label: { fr: "Produit & outils", en: "Product & tools" },
    color: "#f0abfc",
    glow: "rgba(240,171,252,0.45)",
  },
};

/** Compétences ciblées — outils réellement utilisés */
export type Competency = {
  id: string;
  label: LocalizedString;
  card: LocalizedString;
  description: LocalizedString;
  usedIn: LocalizedString;
  category: SkillKeyCategory;
  logo: string;
  brand: string;
  invertOnDark?: boolean;
  links: string[];
};

export const competencies: Competency[] = [
  {
    id: "typescript",
    label: { fr: "TypeScript", en: "TypeScript" },
    card: { fr: "TypeScript", en: "TypeScript" },
    description: {
      fr: "Typage strict pour des apps web robustes et maintenables.",
      en: "Strict typing for robust, maintainable web apps.",
    },
    usedIn: {
      fr: "Apps Next.js, APIs et produits métier",
      en: "Next.js apps, APIs and business products",
    },
    category: "code",
    logo: "/images/skills/typescript.svg",
    brand: "#3178C6",
    links: ["nextjs", "node", "html", "css"],
  },
  {
    id: "nextjs",
    label: { fr: "Next.js · React", en: "Next.js · React" },
    card: { fr: "Next.js", en: "Next.js" },
    description: {
      fr: "Interfaces produit, SSR et parcours utilisateur — plateformes et sites métier.",
      en: "Product UIs, SSR and user flows — platforms and business sites.",
    },
    usedIn: {
      fr: "German Academy, VetoCRM, Salis, CommoHedge",
      en: "German Academy, VetoCRM, Salis, CommoHedge",
    },
    category: "web",
    logo: "/images/skills/nextdotjs.svg",
    brand: "#A3A3A3",
    invertOnDark: true,
    links: ["typescript", "node", "html", "css", "canva"],
  },
  {
    id: "python",
    label: { fr: "Python", en: "Python" },
    card: { fr: "Python", en: "Python" },
    description: {
      fr: "Data et machine learning avec NumPy, pandas et scikit-learn — scripts, modèles et analyses.",
      en: "Data and machine learning with NumPy, pandas and scikit-learn — scripts, models and analysis.",
    },
    usedIn: {
      fr: "Détection d'anomalies, data prep, prototypes ML",
      en: "Anomaly detection, data prep, ML prototypes",
    },
    category: "data",
    logo: "/images/skills/python.svg",
    brand: "#3776AB",
    links: ["sql", "oracle"],
  },
  {
    id: "sql",
    label: { fr: "SQL · PostgreSQL", en: "SQL · PostgreSQL" },
    card: { fr: "SQL", en: "SQL" },
    description: {
      fr: "Modélisation, requêtes et procédures pour dashboards et produits métier.",
      en: "Modeling, queries and procedures for dashboards and business products.",
    },
    usedIn: {
      fr: "Requêtes, procédures et bases produit",
      en: "Queries, procedures and product databases",
    },
    category: "data",
    logo: "/images/skills/sql.svg",
    brand: "#4169E1",
    links: ["python", "oracle", "node", "php"],
  },
  {
    id: "oracle",
    label: { fr: "Oracle", en: "Oracle" },
    card: { fr: "Oracle", en: "Oracle" },
    description: {
      fr: "Bases Oracle, SQL et PL/SQL pour la conception de schémas et la logique métier.",
      en: "Oracle databases, SQL and PL/SQL for schema design and business logic.",
    },
    usedIn: {
      fr: "Schémas, requêtes et programmation PL/SQL",
      en: "Schemas, queries and PL/SQL programming",
    },
    category: "data",
    logo: "/images/skills/oracle.svg",
    brand: "#F80000",
    links: ["sql", "python"],
  },
  {
    id: "html",
    label: { fr: "HTML", en: "HTML" },
    card: { fr: "HTML", en: "HTML" },
    description: {
      fr: "Structure sémantique des interfaces et fondations accessibles du web.",
      en: "Semantic structure for interfaces and accessible web foundations.",
    },
    usedIn: {
      fr: "Pages, formulaires et composants UI",
      en: "Pages, forms and UI components",
    },
    category: "web",
    logo: "/images/skills/html5.svg",
    brand: "#E44D26",
    links: ["css", "php", "nextjs", "typescript"],
  },
  {
    id: "css",
    label: { fr: "CSS", en: "CSS" },
    card: { fr: "CSS", en: "CSS" },
    description: {
      fr: "Mise en page, responsive et identité visuelle — du prototype au pixel final.",
      en: "Layout, responsive design and visual identity — from prototype to final pixel.",
    },
    usedIn: {
      fr: "Interfaces portfolio, sites et dashboards",
      en: "Portfolio UIs, sites and dashboards",
    },
    category: "web",
    logo: "/images/skills/css3.svg",
    brand: "#1572B6",
    links: ["html", "nextjs", "canva"],
  },
  {
    id: "php",
    label: { fr: "PHP", en: "PHP" },
    card: { fr: "PHP", en: "PHP" },
    description: {
      fr: "Backends web et scripts serveur pour pages dynamiques et intégrations simples.",
      en: "Web backends and server scripts for dynamic pages and simple integrations.",
    },
    usedIn: {
      fr: "Pages dynamiques et APIs légères",
      en: "Dynamic pages and lightweight APIs",
    },
    category: "code",
    logo: "/images/skills/php.svg",
    brand: "#777BB4",
    links: ["html", "css", "sql"],
  },
  {
    id: "node",
    label: { fr: "Node.js · APIs", en: "Node.js · APIs" },
    card: { fr: "Node.js", en: "Node.js" },
    description: {
      fr: "APIs REST, intégrations Zoom/Jitsi et backends pour produits live.",
      en: "REST APIs, Zoom/Jitsi integrations and backends for live products.",
    },
    usedIn: {
      fr: "Backends, webhooks et services temps réel",
      en: "Backends, webhooks and real-time services",
    },
    category: "code",
    logo: "/images/skills/nodedotjs.svg",
    brand: "#339933",
    links: ["typescript", "nextjs", "automation", "sql"],
  },
  {
    id: "automation",
    label: { fr: "Automation · n8n", en: "Automation · n8n" },
    card: { fr: "n8n", en: "n8n" },
    description: {
      fr: "Workflows n8n et automatisation ops (LinkedIn, webhooks) pour scaler sans friction.",
      en: "n8n workflows and ops automation (LinkedIn, webhooks) to scale without friction.",
    },
    usedIn: {
      fr: "Automation LinkedIn, pipelines et intégrations",
      en: "LinkedIn automation, pipelines and integrations",
    },
    category: "product",
    logo: "/images/skills/n8n.svg",
    brand: "#EA4B71",
    links: ["node", "python"],
  },
  {
    id: "canva",
    label: { fr: "Canva", en: "Canva" },
    card: { fr: "Canva", en: "Canva" },
    description: {
      fr: "Visuels produit, supports GTM et contenus sponsors / portfolio — rapide et propre.",
      en: "Product visuals, GTM assets and sponsor/portfolio content — fast and clean.",
    },
    usedIn: {
      fr: "Présentations, branding et contenus réseaux",
      en: "Decks, branding and social content",
    },
    category: "product",
    logo: "/images/skills/canva.svg",
    brand: "#00C4CC",
    links: ["nextjs", "css"],
  },
];

/** @deprecated — prefer competencies */
export const skillKeys = competencies.map((c) => ({
  id: c.id,
  label: c.card.en,
  category: c.category,
}));

export const bio: LocalizedString = {
  fr: "Profil orienté IA et transformation digitale. Je conçois des produits web, j’automatise les opérations et j’intègre l’IA là où elle crée un vrai levier métier — pour accélérer les processus, fiabiliser les décisions et digitaliser les parcours.",
  en: "AI and digital transformation profile. I design web products, automate operations and integrate AI where it creates real business leverage — to accelerate processes, strengthen decisions and digitize journeys.",
};

/** Projets — ordre : en cours / récents d'abord */
export const projects: Project[] = [
  {
    id: "langplatform",
    title: "German Academy",
    year: "2026",
    tagline: {
      fr: "Plateforme d'apprentissage de l'allemand",
      en: "German language-learning platform",
    },
    objective: {
      fr: "Construire une plateforme scalable d'apprentissage de langues — focus allemand — avec sessions live Zoom & Jitsi.",
      en: "Build a scalable language-learning platform — German-first — with live Zoom & Jitsi sessions.",
    },
    description: {
      fr: "Plateforme multi-langues en cours de développement : parcours d'apprentissage, intégration Zoom API et webhooks Jitsi pour les cours en direct.",
      en: "Multi-language platform in progress: learning paths, Zoom API integration and Jitsi webhooks for live classes.",
    },
    role: {
      fr: "Full-Stack — architecture & développement produit",
      en: "Full-Stack — architecture & product development",
    },
    impact: {
      fr: "Cours live Zoom & Jitsi intégrés à un parcours d'apprentissage unique",
      en: "Live Zoom & Jitsi classes built into a single learning path",
    },
    caseStudy: {
      context: {
        fr: "Les écoles de langues jonglent entre outils de visio, supports de cours et suivi des élèves — rarement au même endroit.",
        en: "Language schools juggle video tools, course material and student tracking — rarely in one place.",
      },
      problem: {
        fr: "Proposer une plateforme d'apprentissage de l'allemand capable d'accueillir d'autres langues, avec des cours en direct sans friction pour l'élève.",
        en: "Deliver a German-learning platform that can scale to other languages, with frictionless live classes for students.",
      },
      solution: [
        { fr: "Architecture multi-langues pensée pour scaler (allemand en premier)", en: "Multi-language architecture designed to scale (German first)" },
        { fr: "Création et lancement des sessions live via l'API Zoom", en: "Live sessions created and launched through the Zoom API" },
        { fr: "Webhooks Jitsi pour suivre présence et fin de cours", en: "Jitsi webhooks to track attendance and class completion" },
      ],
      result: {
        fr: "Produit en cours de développement : socle technique et intégrations visio en place, ouverture progressive aux premiers élèves.",
        en: "Product in development: technical foundation and video integrations in place, gradually opening to first students.",
      },
    },
    logo: "/images/projects/langlearn.svg",
    logoMode: "contain-dark",
    cover: "/images/projects/langlearn-cover.jpg",
    metric: {
      fr: "En cours · DE first",
      en: "Ongoing · DE first",
    },
    tools: ["Next.js", "TypeScript", "Zoom API", "Jitsi", "Webhooks", "Node.js"],
    features: [
      { fr: "Parcours multi-langues scalable", en: "Scalable multi-language paths" },
      { fr: "Sessions live Zoom API", en: "Live sessions via Zoom API" },
      { fr: "Webhooks Jitsi intégrés", en: "Integrated Jitsi webhooks" },
    ],
    status: "ongoing",
  },
  {
    id: "vetocrm",
    title: "VetoCRM",
    year: "2025 —",
    tagline: {
      fr: "CRM vétérinaire + commercialisation Maroc",
      en: "Veterinary CRM + Morocco GTM",
    },
    objective: {
      fr: "Développer la solution CRM française et la commercialiser auprès des cliniques vétérinaires au Maroc.",
      en: "Build the French CRM solution and commercialize it with veterinary clinics in Morocco.",
    },
    description: {
      fr: "Développement produit sur vetocrm.com et charge de commercialisation au Maroc — du produit jusqu'au terrain.",
      en: "Product development on vetocrm.com plus Morocco commercialization — from product to market.",
    },
    role: {
      fr: "Full-Stack · Commercialisation Maroc",
      en: "Full-Stack · Morocco GTM",
    },
    impact: {
      fr: "Du code au terrain : produit et lancement commercial au Maroc",
      en: "From code to field: product and commercial launch in Morocco",
    },
    caseStudy: {
      context: {
        fr: "VetoCRM est une solution CRM française dédiée aux cliniques vétérinaires : rendez-vous, dossiers patients, relation client.",
        en: "VetoCRM is a French CRM built for veterinary clinics: appointments, patient records, client relationships.",
      },
      problem: {
        fr: "Faire évoluer le produit tout en l'adaptant à un nouveau marché — le Maroc — où il faut convaincre les cliniques une par une.",
        en: "Keep evolving the product while adapting it to a new market — Morocco — where clinics must be won one by one.",
      },
      solution: [
        { fr: "Développement continu de modules CRM vétérinaires", en: "Continuous development of veterinary CRM modules" },
        { fr: "Automatisations n8n pour fluidifier les opérations", en: "n8n automations to streamline operations" },
        { fr: "Stratégie go-to-market et démarchage des cliniques marocaines", en: "Go-to-market strategy and outreach to Moroccan clinics" },
      ],
      result: {
        fr: "Double casquette rare pour un profil junior : je construis le produit et je le vends — une boucle de feedback directe entre terrain et code.",
        en: "A rare dual role for a junior profile: I build the product and sell it — a direct feedback loop between the field and the code.",
      },
    },
    url: "https://www.vetocrm.com",
    logo: "/images/projects/vetocrm-real.png",
    logoMode: "contain-light",
    cover: "/images/projects/vetocrm-shot.jpeg",
    metric: {
      fr: "Dev + GTM Maroc",
      en: "Dev + Morocco GTM",
    },
    tools: ["CRM", "Next.js", "n8n", "Sales", "GTM"],
    features: [
      { fr: "Modules CRM vétérinaire", en: "Veterinary CRM modules" },
      { fr: "Développement produit continu", en: "Ongoing product development" },
      { fr: "Go-to-market Maroc", en: "Morocco go-to-market" },
    ],
    status: "ongoing",
  },
  {
    id: "medicarepro",
    title: "MedicarePro",
    year: "2026",
    tagline: {
      fr: "CRM radiologie · fraude · imagerie IA",
      en: "Radiology CRM · fraud · imaging AI",
    },
    objective: {
      fr: "Équiper un centre de radiologie d'un CRM métier, d'un modèle ML anti-fraude et d'une IA d'imagerie médicale.",
      en: "Equip a radiology center with a business CRM, fraud-detection ML and medical imaging AI.",
    },
    description: {
      fr: "Stage 3 mois chez TisaConsulting — CRM MedicarePro, détection de fraude/anomalies (ML) et module d'IA d'imagerie médicale.",
      en: "3-month internship at TisaConsulting — MedicarePro CRM, fraud/anomaly ML and medical imaging AI module.",
    },
    role: {
      fr: "Full-Stack · ML · IA santé — TisaConsulting",
      en: "Full-Stack · ML · Health AI — TisaConsulting",
    },
    impact: {
      fr: "CRM, modèle anti-fraude et IA d'imagerie livrés en 3 mois",
      en: "CRM, fraud model and imaging AI delivered in 3 months",
    },
    caseStudy: {
      context: {
        fr: "Un centre de radiologie gérait patients, examens et facturation avec des outils dispersés, sans détection des anomalies.",
        en: "A radiology center managed patients, exams and billing with scattered tools and no anomaly detection.",
      },
      problem: {
        fr: "Centraliser l'activité dans un CRM métier, repérer automatiquement les dossiers suspects et assister la lecture des images.",
        en: "Centralize operations in a business CRM, automatically flag suspicious records and assist image reading.",
      },
      solution: [
        { fr: "CRM radiologie : patients, examens, suivi et facturation", en: "Radiology CRM: patients, exams, tracking and billing" },
        { fr: "Modèle ML (clustering) de détection de fraude et d'anomalies", en: "ML model (clustering) for fraud and anomaly detection" },
        { fr: "Module d'IA d'imagerie médicale intégré au parcours", en: "Medical imaging AI module built into the workflow" },
      ],
      result: {
        fr: "Stage de 3 mois chez TisaConsulting conclu par la livraison des trois briques — gestion, data et IA — dans un même produit.",
        en: "3-month internship at TisaConsulting concluded with all three building blocks — operations, data and AI — shipped in one product.",
      },
    },
    logo: "/images/projects/radiology.jpg",
    logoMode: "cover",
    cover: "/images/projects/radiology.jpg",
    metric: {
      fr: "Stage 3 mois · 2026",
      en: "3-mo internship · 2026",
    },
    tools: ["Python", "ML", "Clustering", "CRM", "Medical imaging AI"],
    features: [
      { fr: "CRM centre de radiologie", en: "Radiology center CRM" },
      { fr: "Détection fraude & anomalies", en: "Fraud & anomaly detection" },
      { fr: "IA d'imagerie médicale", en: "Medical imaging AI" },
    ],
    status: "shipped",
  },
  {
    id: "salis",
    title: "Salis 3 Hottes",
    year: "2026",
    tagline: {
      fr: "Site vitrine + CRM métier",
      en: "Marketing site + business CRM",
    },
    objective: {
      fr: "Donner à une PME française une présence web crédible et un CRM interne pour piloter l'activité.",
      en: "Give a French SME a credible web presence and an internal CRM to run operations.",
    },
    description: {
      fr: "Conception et développement de salis3hottes.fr et du CRM associé : parcours commercial, suivi et back-office.",
      en: "Designed and built salis3hottes.fr and its CRM: sales flows, tracking and back-office.",
    },
    role: {
      fr: "Full-Stack — conception, développement, livraison",
      en: "Full-Stack — design, build, ship",
    },
    impact: {
      fr: "Site + CRM livrés et en production pour une PME française",
      en: "Site + CRM shipped and live for a French SME",
    },
    caseStudy: {
      context: {
        fr: "Salis 3 Hottes est une PME française qui avait besoin d'exister en ligne et de structurer son suivi commercial.",
        en: "Salis 3 Hottes is a French SME that needed an online presence and a structured sales process.",
      },
      problem: {
        fr: "Sans site crédible ni outil de suivi, les demandes se perdaient et l'activité était difficile à piloter.",
        en: "Without a credible site or tracking tool, leads got lost and operations were hard to steer.",
      },
      solution: [
        { fr: "Site vitrine responsive orienté conversion", en: "Conversion-focused responsive marketing site" },
        { fr: "CRM interne : leads, clients, suivi commercial", en: "Internal CRM: leads, clients, sales follow-up" },
        { fr: "Parcours complet lead → client et back-office", en: "Full lead → client pipeline and back-office" },
      ],
      result: {
        fr: "Projet mené de bout en bout — conception, développement, mise en ligne — et utilisé au quotidien par l'entreprise.",
        en: "Delivered end to end — design, build, launch — and used daily by the company.",
      },
    },
    url: "https://salis3hottes.fr",
    logo: "/images/projects/salis-logo.png",
    logoMode: "contain-dark",
    cover: "/images/projects/salis-shot.jpeg",
    metric: {
      fr: "Site + CRM livrés",
      en: "Site + CRM shipped",
    },
    tools: ["Next.js", "TypeScript", "Node.js", "CRM", "UI/UX"],
    features: [
      { fr: "Site vitrine responsive", en: "Responsive marketing site" },
      { fr: "CRM de suivi commercial", en: "Sales tracking CRM" },
      { fr: "Parcours lead → client", en: "Lead → client pipeline" },
    ],
    status: "shipped",
  },
  {
    id: "commohedge",
    title: "CommoHedge",
    year: "2025",
    tagline: {
      fr: "Aide à la décision · data & dashboards",
      en: "Decision support · data & dashboards",
    },
    objective: {
      fr: "Développer une application web d'aide à la décision basée sur l'analyse de données en temps réel.",
      en: "Build a decision-support web app driven by real-time data analysis.",
    },
    description: {
      fr: "Stage 2 mois chez TisaConsulting — APIs temps réel, dashboards interactifs et workflows n8n pour automatiser la publication LinkedIn liée à l'app.",
      en: "2-month internship at TisaConsulting — real-time APIs, interactive dashboards and n8n workflows to automate LinkedIn posts about the app.",
    },
    role: {
      fr: "Développement Full-Stack — TisaConsulting",
      en: "Full-Stack development — TisaConsulting",
    },
    impact: {
      fr: "Données temps réel, dashboards et publication LinkedIn automatisée",
      en: "Real-time data, dashboards and automated LinkedIn publishing",
    },
    caseStudy: {
      context: {
        fr: "CommoHedge aide à la décision sur les marchés des matières premières et des devises, où chaque minute compte.",
        en: "CommoHedge supports decisions on commodity and FX markets, where every minute counts.",
      },
      problem: {
        fr: "Rendre lisibles des données de marché en temps réel et faire connaître l'application sans y passer des heures.",
        en: "Make real-time market data readable and promote the app without spending hours on it.",
      },
      solution: [
        { fr: "Intégration d'APIs de données en temps réel", en: "Real-time data API integration" },
        { fr: "Dashboards interactifs pour l'aide à la décision", en: "Interactive decision-support dashboards" },
        { fr: "Workflows n8n qui publient automatiquement sur LinkedIn", en: "n8n workflows that publish to LinkedIn automatically" },
      ],
      result: {
        fr: "Stage de 2 mois chez TisaConsulting : application en ligne et communication produit automatisée.",
        en: "2-month internship at TisaConsulting: app live and product communication automated.",
      },
    },
    url: "https://www.commohedge.com",
    logo: "/images/projects/commohedge-logo.png",
    logoMode: "contain-light",
    cover: "/images/projects/commohedge-shot.png",
    metric: {
      fr: "Stage 2 mois · 2025",
      en: "2-mo internship · 2025",
    },
    tools: ["Next.js", "React", "APIs", "Dashboards", "n8n", "LinkedIn"],
    features: [
      { fr: "Données temps réel via APIs", en: "Real-time data via APIs" },
      { fr: "Dashboards interactifs", en: "Interactive dashboards" },
      { fr: "Automation LinkedIn (n8n)", en: "LinkedIn automation (n8n)" },
    ],
    status: "shipped",
  },
];

export const education: Cap[] = [
  {
    id: "bac",
    kind: "education",
    year: { fr: "2022 — 2023", en: "2022 — 2023" },
    title: {
      fr: "Baccalauréat Sciences Mathématiques A",
      en: "Baccalaureate — Mathematical Sciences A",
    },
    company: { fr: "Parcours académique", en: "Academic path" },
    detail: {
      fr: "Obtention du Bac Sciences Mathématiques A — socle scientifique avant la prépa.",
      en: "Earned the Mathematical Sciences A baccalaureate — scientific foundation before prep school.",
    },
    status: "shipped",
  },
  {
    id: "prepa",
    kind: "education",
    year: { fr: "2023 — 2025", en: "2023 — 2025" },
    title: {
      fr: "Prépa intégrée — Suptech Santé",
      en: "Integrated prep — Suptech Santé",
    },
    company: { fr: "Suptech Santé", en: "Suptech Santé" },
    detail: {
      fr: "Deux années de prépa intégrée à Suptech Santé — sciences, méthode et préparation au cycle ingénieur.",
      en: "Two years of integrated prep at Suptech Santé — science, rigor and prep for the engineering cycle.",
    },
    url: "https://www.suptech-sante.ma/",
    status: "shipped",
  },
  {
    id: "ingenieur",
    kind: "education",
    year: { fr: "2025 — 2028", en: "2025 — 2028" },
    title: {
      fr: "Cycle ingénieur · Génie Digital & IA en Santé",
      en: "Engineering cycle · Digital Eng. & Health AI",
    },
    company: { fr: "Suptech Santé", en: "Suptech Santé" },
    detail: {
      fr: "Cycle ingénieur en cours — software engineering, data et intelligence artificielle appliquée à la santé.",
      en: "Engineering cycle in progress — software engineering, data and AI applied to health.",
    },
    url: "https://www.suptech-sante.ma/",
    status: "ongoing",
  },
];

export const experience: Cap[] = [
  {
    id: "commo-stage",
    kind: "work",
    year: { fr: "Été 2025", en: "Summer 2025" },
    title: {
      fr: "Stage Full-Stack — CommoHedge",
      en: "Full-Stack internship — CommoHedge",
    },
    company: { fr: "TisaConsulting · 2 mois", en: "TisaConsulting · 2 months" },
    detail: {
      fr: "App d'aide à la décision : APIs temps réel, dashboards interactifs et workflows n8n pour l'automation LinkedIn.",
      en: "Decision-support app: real-time APIs, interactive dashboards and n8n workflows for LinkedIn automation.",
    },
    url: "https://www.commohedge.com",
    status: "shipped",
  },
  {
    id: "veto-work",
    kind: "work",
    year: { fr: "2025 —", en: "2025 —" },
    title: {
      fr: "Développement & GTM Maroc — VetoCRM",
      en: "Development & Morocco GTM — VetoCRM",
    },
    company: { fr: "VetoCRM", en: "VetoCRM" },
    detail: {
      fr: "Développement de la solution CRM vétérinaire française et commercialisation auprès des cliniques au Maroc — en cours.",
      en: "Building the French veterinary CRM and commercializing it with clinics in Morocco — ongoing.",
    },
    url: "https://www.vetocrm.com",
    status: "ongoing",
  },
  {
    id: "medicare-stage",
    kind: "work",
    year: { fr: "Été 2026", en: "Summer 2026" },
    title: {
      fr: "Stage — MedicarePro CRM & IA",
      en: "Internship — MedicarePro CRM & AI",
    },
    company: { fr: "TisaConsulting · 3 mois", en: "TisaConsulting · 3 months" },
    detail: {
      fr: "CRM radiologie, modèle ML de détection fraude/anomalies et IA d'imagerie médicale.",
      en: "Radiology CRM, fraud/anomaly ML detection and medical imaging AI.",
    },
    status: "shipped",
  },
];

/** @deprecated use education + experience — kept for any legacy imports */
export const caps: Cap[] = [...education, ...experience];

export const skillGroups: SkillGroup[] = [
  {
    id: "fullstack",
    label: { fr: "Full-Stack", en: "Full-Stack" },
    items: ["TypeScript", "React", "Next.js", "Node.js", "APIs REST", "PostgreSQL", "CRM"],
  },
  {
    id: "ai",
    label: { fr: "IA & Data", en: "AI & Data" },
    items: ["Python", "Clustering", "ML", "Imagerie médicale", "Dashboards"],
  },
  {
    id: "automation",
    label: { fr: "Automation", en: "Automation" },
    items: ["n8n", "LinkedIn automation", "Zoom API", "Jitsi webhooks"],
  },
  {
    id: "craft",
    label: { fr: "Craft", en: "Craft" },
    items: ["UX produit", "Go-to-market", "Commercialisation", "Livraison"],
  },
];

export const languages = [
  { id: "fr", label: { fr: "Français", en: "French" }, level: { fr: "Natif", en: "Native" } },
  { id: "en", label: { fr: "Anglais", en: "English" }, level: { fr: "B1", en: "B1" } },
  { id: "de", label: { fr: "Allemand", en: "German" }, level: { fr: "En apprentissage", en: "Learning" } },
];

/**
 * Voile — angle carrière (pas dossier sponsoring).
 * Preuves fortes + transfert soft skills utiles pour recruteurs / partenaires tech.
 */
export const sailing = {
  label: {
    fr: "Haute performance",
    en: "High performance",
  },
  title: {
    fr: "La discipline d’un champion, appliquée au produit.",
    en: "A champion’s discipline, applied to product.",
  },
  body: {
    fr: "Athlète ILCA 7 et représentant voile auprès du CNOM. Onze ans de voile m’ont appris à lire un contexte flou, trancher vite et tenir un cap long — exactement le mode d’emploi pour livrer des produits digitaux et de l’IA en santé sous contrainte.",
    en: "ILCA 7 athlete and sailing representative with the CNOM. Eleven years on the water taught me to read ambiguity, decide fast and hold a long heading — the same operating system I use to ship digital products and health AI under constraint.",
  },
  image: "/images/ilias-sailing-race.jpg",
  imageAlt: {
    fr: "Ilias Kharbouch en régate ILCA 7 — focus et vitesse près de la marque",
    en: "Ilias Kharbouch racing ILCA 7 — focus and speed near the mark",
  },
  imageCaption: {
    fr: "ILCA 7 · Régate",
    en: "ILCA 7 · Race day",
  },
  proofs: [
    {
      title: { fr: "Champion du Maroc", en: "Morocco Champion" },
      detail: { fr: "ILCA 7 — titre national", en: "ILCA 7 — national title" },
    },
    {
      title: { fr: "Représentant CNOM", en: "CNOM representative" },
      detail: { fr: "Voile olympique · crédibilité institutionnelle", en: "Olympic sailing · institutional trust" },
    },
    {
      title: { fr: "Champion d’Afrique U12", en: "Africa U12 Champion" },
      detail: { fr: "Optimist — première preuve internationale", en: "Optimist — first international proof" },
    },
    {
      title: { fr: "Circuit international", en: "International circuit" },
      detail: { fr: "Mondial U21 · SNIM · Libye · FNIR", en: "U21 Worlds · SNIM · Libya · FNIR" },
    },
  ],
  transfers: [
    {
      title: { fr: "Décision sous pression", en: "Decisions under pressure" },
      detail: {
        fr: "En régate comme en livraison produit : prioriser, arbitrer, exécuter.",
        en: "On the race course and in product delivery: prioritize, decide, execute.",
      },
    },
    {
      title: { fr: "Autonomie & endurance", en: "Autonomy & endurance" },
      detail: {
        fr: "Progression construite sans staff permanent — discipline et ownership.",
        en: "Progress built without permanent coaching staff — discipline and ownership.",
      },
    },
    {
      title: { fr: "Ambition longue", en: "Long-cycle ambition" },
      detail: {
        fr: "Projet olympique ILCA 7 : même culture de cycles longs que l’ingénierie.",
        en: "ILCA 7 Olympic project: the same long-cycle culture as engineering.",
      },
    },
  ],
  gallery: [
    {
      src: "/images/sailing/ilca7-maroc-sail.jpg",
      alt: {
        fr: "Ilias Kharbouch sous pavillon Maroc en ILCA 7 voile 224533",
        en: "Ilias Kharbouch sailing under the Moroccan flag on ILCA 7 sail 224533",
      },
      caption: { fr: "Pavillon Maroc · ILCA 7 #224533", en: "Moroccan Flag · ILCA 7 #224533" },
      position: "object-[50%_38%]",
    },
    {
      src: "/images/sailing/ilca7-bouee-regate.jpg",
      alt: {
        fr: "Ilias Kharbouch au passage de bouée en régate ILCA 7",
        en: "Ilias Kharbouch rounding the mark during an ILCA 7 race",
      },
      caption: { fr: "Passage de bouée · Régate", en: "Mark rounding · Race day" },
      position: "object-[48%_40%]",
    },
    {
      src: "/images/sailing/ilca7-rappel-action.jpg",
      alt: {
        fr: "Ilias Kharbouch en rappel plein régime sur son ILCA 7",
        en: "Ilias Kharbouch hiking hard upwind on his ILCA 7",
      },
      caption: { fr: "Près serré · Rappel plein régime", en: "Upwind · Full hiking" },
      position: "object-[46%_42%]",
    },
    {
      src: "/images/sailing/ilca7-cap-large.jpg",
      alt: {
        fr: "Ilias Kharbouch concentré au rappel face au large",
        en: "Ilias Kharbouch focused while hiking offshore",
      },
      caption: { fr: "Cap au large · Préparation ILCA 7", en: "Offshore heading · ILCA 7 training" },
      position: "object-[50%_40%]",
    },
  ],
  competitions: [
    {
      tag: { fr: "Titre national", en: "National title" },
      title: { fr: "Championnat du Maroc — ILCA 7", en: "Morocco Championship — ILCA 7" },
      result: { fr: "Champion du Maroc", en: "Morocco Champion" },
      detail: {
        fr: "Référence nationale en série olympique ILCA 7, fruit d’une progression continue sur 11 ans de compétition.",
        en: "National benchmark in the Olympic ILCA 7 class, built over 11 years of competitive sailing.",
      },
    },
    {
      tag: { fr: "Mondial", en: "World stage" },
      title: { fr: "Championnat du Monde U21", en: "ILCA U21 World Championship" },
      result: { fr: "Sélection internationale", en: "International selection" },
      detail: {
        fr: "Confrontation directe au meilleur niveau mondial junior sur plans d’eau exigeants.",
        en: "Direct racing against the world’s top U21 fleet on demanding race courses.",
      },
    },
    {
      tag: { fr: "Europe & Méditerranée", en: "Europe & Med" },
      title: { fr: "SNIM · Régates internationales & FNIR", en: "SNIM · International Regattas & FNIR" },
      result: { fr: "Circuit international", en: "International circuit" },
      detail: {
        fr: "Expérience en flotte internationale (SNIM, Libye, FNIR) pour élever le niveau tactique et la vitesse.",
        en: "International fleet racing (SNIM, Libya, FNIR) to sharpen tactics and boat speed.",
      },
    },
    {
      tag: { fr: "Continental & Institutionnel", en: "Continental & Institutional" },
      title: { fr: "Championnat d’Afrique U12 & CNOM", en: "Africa U12 Championship & CNOM" },
      result: { fr: "Champion d’Afrique U12 · Représentant CNOM", en: "Africa U12 Champion · CNOM Rep" },
      detail: {
        fr: "Titre continental en Optimist dès le jeune âge et rôle de représentant voile auprès du Comité National Olympique Marocain.",
        en: "Early continental Optimist title and sailing representative with the Moroccan National Olympic Committee.",
      },
    },
  ],
  la28Roadmap: [
    {
      period: "2026",
      phase: { fr: "Phase 01 · Structuration", en: "Phase 01 · Foundation" },
      title: { fr: "Volume physique, technique & partenaires", en: "Physical volume, technique & partners" },
      detail: {
        fr: "Blocs d’entraînement ILCA 7, préparation physique dédiée, saison nationale et structuration des partenariats pour financer le circuit.",
        en: "ILCA 7 training blocks, dedicated physical conditioning, national season and building strategic partnerships to fund the circuit.",
      },
    },
    {
      period: "2027",
      phase: { fr: "Phase 02 · Montée en puissance", en: "Phase 02 · Ramp-up" },
      title: { fr: "Circuit européen, stages & régates de référence", en: "European circuit, camps & benchmark regattas" },
      detail: {
        fr: "Stages intensifs en Méditerranée et en Europe, participation aux grandes régates internationales ILCA 7 et optimisation matériel.",
        en: "Intensive Mediterranean and European camps, major international ILCA 7 regattas and equipment optimization.",
      },
    },
    {
      period: "2028",
      phase: { fr: "Phase 03 · Cap LA28", en: "Phase 03 · Road to LA28" },
      title: { fr: "Qualifications olympiques & Los Angeles 2028", en: "Olympic qualifiers & Los Angeles 2028" },
      detail: {
        fr: "Régates qualificatives continentales et mondiales, pic de performance et visibilité maximale pour les marques partenaires de la campagne.",
        en: "Continental and world Olympic qualifiers, peak performance and maximum brand visibility for campaign partners.",
      },
    },
  ],
};
