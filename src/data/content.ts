export const profile = {
  firstName: "Mohamed",
  middleName: "Alamine",
  lastName: "Zmzm",
  role: "Étudiant en informatique · Développeur · Monteur vidéo & motion designer",
  subtitle: "Entre technologie, créativité et innovation.",
  tagline:
    "Je transforme les idées en expériences numériques, en solutions concrètes et en projets créatifs.",
  location: "Sousse, Tunisie",
  email: "mhmdzmzm451@gmail.com",
  phone: "+216 29 253 725",
  phoneHref: "+21629253725",
};

export type SectionKey =
  | "accueil"
  | "a-propos"
  | "competences"
  | "experiences"
  | "projets"
  | "contact";

export const navItems: { id: SectionKey; label: string; index: string }[] = [
  { id: "accueil", label: "Accueil", index: "01" },
  { id: "a-propos", label: "À propos", index: "02" },
  { id: "competences", label: "Compétences", index: "04" },
  { id: "experiences", label: "Expériences", index: "05" },
  { id: "projets", label: "Projets", index: "06" },
  { id: "contact", label: "Contact", index: "12" },
];

export const links = {
  github: "https://github.com/ZMZMjpg",
  linkedin: "https://linkedin.com/in/mohamedzm",
  upwork: "https://www.upwork.com/freelancers/~010d97",
  vyral: "https://pulse-black-six.vercel.app",
  pioneerTrack: "https://github.com/ZMZMjpg/PioneerTrack",
  budgify: "https://github.com/ZMZMjpg/budgify",
  editopia: "https://github.com/ZMZMjpg/Editopia",
  pfa: "https://github.com/ZMZMjpg/Projet-PFA",
  stock: "https://github.com/ZMZMjpg/Projet-Java-gestion-de-stock",
  kutt: "https://github.com/ZMZMjpg/kutt-devops",
};

/* ---------------------------------------------------------------- 02 — À propos */

export const dimensions = [
  {
    index: "01",
    title: "Technologie",
    short: "Construire des systèmes propres, utiles et durables.",
    body: "Du front-end aux bases de données, j'aime comprendre ce qui se passe sous la surface : architecture, logique, performance. Chaque projet est l'occasion de transformer un besoin réel en outil fonctionnel.",
    tags: ["React", "Python", "Java", "SQL"],
  },
  {
    index: "02",
    title: "Créativité",
    short: "Donner une forme, un rythme et une intention.",
    body: "Le montage, le motion design et l'étalonnage m'ont appris à raconter une histoire en quelques secondes. Cette exigence visuelle nourrit directement la manière dont je conçois les interfaces.",
    tags: ["Montage", "Motion Design", "Étalonnage"],
  },
  {
    index: "03",
    title: "Entrepreneuriat",
    short: "Passer de l'idée au projet, puis du projet à l'usage.",
    body: "Créer une agence, imaginer une plateforme, dessiner un produit : j'aborde chaque idée comme un problème concret à résoudre — avec un positionnement, une identité et une exécution.",
    tags: ["VYRAL", "Djerba Stays", "FLIPr"],
  },
];

/* ------------------------------------------------------------- 03 — Chiffres clés */

export const metrics = [
  {
    value: 170,
    suffix: "+",
    label: "vidéos livrées",
    detail: "Projets clients livrés en freelance",
  },
  { value: 100, suffix: "%", label: "Job Success Score", detail: "Sur Upwork" },
  {
    value: 2,
    prefix: "$",
    suffix: "K+",
    label: "de revenus freelance",
    detail: "Générés en indépendant",
  },
  { value: 6, suffix: "+", label: "projets de développement", detail: "Présentés dans ce portfolio" },
];

/* ---------------------------------------------------------------- 04 — Compétences */

export type SkillLevel = "Intermédiaire" | "Débutant" | null;

export type SkillCategory = {
  key: string;
  index: string;
  title: string;
  subtitle: string;
  skills: { name: string; level: SkillLevel }[];
};

export const skillCategories: SkillCategory[] = [
  {
    key: "dev",
    index: "01",
    title: "Développement informatique",
    subtitle: "Applications web, mobile et logique back-end.",
    skills: [
      { name: "HTML / CSS", level: "Intermédiaire" },
      { name: "JavaScript", level: "Intermédiaire" },
      { name: "React", level: "Intermédiaire" },
      { name: "Python", level: "Intermédiaire" },
      { name: "Java", level: "Intermédiaire" },
      { name: "PHP", level: "Intermédiaire" },
      { name: "SQL", level: "Intermédiaire" },
      { name: "Firebase", level: "Intermédiaire" },
      { name: "Supabase", level: "Intermédiaire" },
      { name: "Git / GitHub", level: "Intermédiaire" },
      { name: "Android Development", level: "Intermédiaire" },
    ],
  },
  {
    key: "infra",
    index: "02",
    title: "Technologies et infrastructure",
    subtitle: "Environnements, déploiement et informatique scientifique.",
    skills: [
      { name: "Docker", level: "Débutant" },
      { name: "Linux", level: "Débutant" },
      { name: "Machine Learning", level: "Débutant" },
      { name: "Deep Learning", level: "Débutant" },
      { name: "Computer Vision", level: "Débutant" },
      { name: "UML", level: "Débutant" },
    ],
  },
  {
    key: "video",
    index: "03",
    title: "Création audiovisuelle",
    subtitle: "Du tournage à la diffusion, avec une exigence de rythme.",
    skills: [
      { name: "Montage vidéo", level: null },
      { name: "Motion Design", level: null },
      { name: "Étalonnage colorimétrique", level: null },
      { name: "Montage de podcasts", level: null },
      { name: "Production de Reels et Shorts", level: null },
      { name: "Photographie", level: null },
      { name: "Vidéographie", level: null },
      { name: "Création de contenus publicitaires", level: null },
    ],
  },
  {
    key: "design",
    index: "04",
    title: "Design et communication",
    subtitle: "Identité, interface et message.",
    skills: [
      { name: "UI/UX Design", level: "Intermédiaire" },
      { name: "Branding", level: null },
      { name: "Design graphique", level: null },
      { name: "Gestion des réseaux sociaux", level: null },
      { name: "Création de contenu", level: null },
      { name: "Présentation de projets", level: null },
    ],
  },
];

/* -------------------------------------------------------------- 05 — Expériences */

export type Experience = {
  index: string;
  company: string;
  roles: string[];
  place: string;
  period: string;
  summary: string;
  description: string;
  highlights: string[];
  link?: { label: string; href: string };
};

export const experiences: Experience[] = [
  {
    index: "01",
    company: "PioneerTech",
    roles: ["Développeur Full Stack", "Monteur vidéo"],
    place: "Djerba, Tunisie",
    period: "Juin 2026 · 1 mois",
    summary: "Stage professionnel",
    description:
      "Participation aux activités de développement informatique et de création audiovisuelle de l'entreprise. Conception et développement de PioneerTrack, une plateforme permettant de faciliter la communication entre les clients et PioneerTech, ainsi que la gestion et le suivi des projets à travers des jalons de progression.",
    highlights: [
      "Développement full stack de la plateforme PioneerTrack",
      "Gestion des projets par jalons de progression",
      "Espace de communication entre les clients et l'entreprise",
      "Production de contenus vidéo pour l'entreprise",
    ],
    link: { label: "Voir le dépôt PioneerTrack", href: links.pioneerTrack },
  },
  {
    index: "02",
    company: "Freelance / Upwork",
    roles: ["Freelance Video Editor & Motion Designer"],
    place: "Clients internationaux · À distance",
    period: "Activité indépendante",
    summary: "Indépendant",
    description:
      "Activité indépendante de création audiovisuelle auprès de clients internationaux. Réalisation de contenus destinés aux réseaux sociaux, publicités, podcasts et formats vidéo longs. Gestion autonome des missions, communication avec les clients, négociation et respect des délais.",
    highlights: [
      "170+ vidéos livrées",
      "100% Job Success Score",
      "$2K+ de revenus",
      "Statut Top Rated sur Upwork",
    ],
    link: { label: "Profil Upwork", href: links.upwork },
  },
  {
    index: "03",
    company: "VYRAL Agency",
    roles: ["Fondateur et directeur créatif"],
    place: "Agence créative · À distance",
    period: "Initiative entrepreneuriale",
    summary: "Fondateur",
    description:
      "Création d'une agence créative spécialisée dans le montage vidéo et le motion design. Conception de l'identité numérique, développement du site web et réflexion autour de la gestion des projets et des collaborateurs.",
    highlights: [
      "Positionnement et identité numérique de l'agence",
      "Conception et développement du site web",
      "Réflexion sur la gestion des projets et des collaborateurs",
    ],
    link: { label: "Voir le site VYRAL", href: links.vyral },
  },
];

/* ------------------------------------------------------------------- 06 — Projets */

export type Project = {
  index: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  status: string;
  pitch: string;
  description: string;
  contribution: string;
  tech: string[];
  link?: { label: string; href: string };
  art: number;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "pioneertrack",
    title: "PioneerTrack",
    category: "Développement Full Stack",
    year: "2026",
    status: "Livré · Stage",
    pitch:
      "Une plateforme de communication et de gestion de projets qui relie PioneerTech à ses clients.",
    description:
      "PioneerTrack centralise les échanges entre l'entreprise et ses clients et suit l'avancement des projets à travers des jalons de progression. L'objectif : remplacer les échanges dispersés par un espace unique, lisible et partagé.",
    contribution:
      "Conception et développement de la plateforme dans le cadre de mon stage chez PioneerTech : modélisation des projets et des jalons, interface client, suivi de progression.",
    tech: ["Full Stack", "Gestion de projet", "Jalons", "Espace client"],
    link: { label: "Dépôt GitHub", href: links.pioneerTrack },
    art: 0,
  },
  {
    index: "02",
    slug: "budgify",
    title: "Budgify",
    category: "Développement Web",
    year: "2025",
    status: "Projet personnel",
    pitch:
      "Une application de finances personnelles pour suivre et maîtriser un budget mensuel.",
    description:
      "Budgify permet d'enregistrer ses dépenses et de visualiser l'état de son budget mensuel. Les données sont gérées en temps réel avec Firebase, ce qui rend l'expérience fluide et persistante d'une session à l'autre.",
    contribution:
      "Développement de l'interface, de la logique de suivi budgétaire et de l'intégration Firebase en temps réel.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    link: { label: "Dépôt GitHub", href: links.budgify },
    art: 1,
  },
  {
    index: "03",
    slug: "pfa",
    title: "Plateforme PFA",
    category: "Projet Full Stack académique",
    year: "2025",
    status: "Projet universitaire · Équipe de 3",
    pitch:
      "Une plateforme pour faciliter la gestion des projets de fin d'année académiques.",
    description:
      "Développé en équipe de trois étudiants, le projet encadre le cycle de vie des PFA : authentification des utilisateurs, suivi des projets et centralisation des informations. La base de données et l'authentification reposent sur Supabase, la conception sur UML.",
    contribution:
      "Participation au développement full stack et à la modélisation UML au sein d'une équipe de trois étudiants.",
    tech: ["HTML", "CSS", "JavaScript", "Supabase", "UML"],
    link: { label: "Dépôt GitHub", href: links.pfa },
    art: 2,
  },
  {
    index: "04",
    slug: "editopia",
    title: "Editopia",
    category: "Développement Frontend",
    year: "2025",
    status: "Projet personnel",
    pitch:
      "Un portfolio pour un monteur vidéo, pensé pour mettre le travail en avant.",
    description:
      "Editopia présente les créations et les services d'un monteur vidéo à travers une interface moderne et épurée. Le projet explore la hiérarchie visuelle, la mise en scène des vidéos et la clarté de la navigation.",
    contribution:
      "Design et développement front-end complet du site, de la structure à l'intégration des contenus.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: { label: "Dépôt GitHub", href: links.editopia },
    art: 3,
  },
  {
    index: "05",
    slug: "vyral",
    title: "VYRAL Website",
    category: "Développement Frontend · Agence créative",
    year: "2026",
    status: "En ligne",
    pitch: "Le site de VYRAL, l'agence créative que j'ai fondée.",
    description:
      "Conçu, développé et déployé de manière indépendante, le site de VYRAL pose l'identité de l'agence : montage vidéo et motion design, avec une direction artistique sombre et typographique.",
    contribution:
      "Direction artistique, design, développement front-end et déploiement sur Vercel.",
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    link: { label: "Site en ligne", href: links.vyral },
    art: 4,
  },
  {
    index: "06",
    slug: "stock-manager",
    title: "Stock Manager",
    category: "Application Desktop",
    year: "2025",
    status: "Projet académique",
    pitch:
      "Une application Java pour gérer un inventaire, des produits et des niveaux de stock.",
    description:
      "Application de bureau connectée à une base de données, permettant de suivre les produits, les entrées et les sorties de stock. Le projet met l'accent sur la programmation orientée objet et la structuration des données.",
    contribution:
      "Conception du modèle objet, développement de l'interface desktop et liaison avec la base de données SQL.",
    tech: ["Java", "POO", "SQL", "Gestion de base de données"],
    link: { label: "Dépôt GitHub", href: links.stock },
    art: 5,
  },
  {
    index: "07",
    slug: "kutt-devops",
    title: "kutt DevOps",
    category: "DevOps · Conteneurisation",
    year: "2026",
    status: "Exercice pratique",
    pitch:
      "Cloner, conteneuriser et déployer un projet existant avec Docker.",
    description:
      "Un exercice DevOps concret : récupérer un projet open source, comprendre son fonctionnement, l'isoler dans un conteneur et le rendre exécutable de manière reproductible sur un environnement Linux.",
    contribution:
      "Clonage du projet, écriture de la configuration Docker et exécution du déploiement sur environnement Linux.",
    tech: ["Docker", "Linux"],
    link: { label: "Dépôt GitHub", href: links.kutt },
    art: 6,
  },
  {
    index: "08",
    slug: "djerba-stays",
    title: "Djerba Stays",
    category: "Entrepreneuriat · Développement Web",
    year: "2026",
    status: "En développement",
    pitch:
      "Une plateforme qui rapproche les voyageurs en quête de logement à Djerba et les propriétaires.",
    description:
      "Djerba Stays met en relation les personnes cherchant un hébergement sur l'île avec les propriétaires de biens. Le projet travaille la mise en valeur des logements par la photographie, la vidéo et une présentation numérique soignée.",
    contribution:
      "Concept, positionnement, direction artistique et développement de la plateforme.",
    tech: ["Concept produit", "Développement Web", "Photo & vidéo"],
    art: 7,
  },
  {
    index: "09",
    slug: "flipr",
    title: "FLIPr",
    category: "Design produit · Innovation",
    year: "2026",
    status: "Concept / exploration",
    pitch:
      "Un petit objet anti-stress magnétique inspiré du skateboard, à imprimer en 3D.",
    description:
      "FLIPr explore le design produit : une interaction mécanique simple, des composants magnétiques et une fabrication par impression 3D. Un terrain d'expérimentation entre objet physique, ergonomie et plaisir d'usage.",
    contribution:
      "Concept, recherche de mécanisme, modélisation et prototypage imprimé en 3D.",
    tech: ["Design produit", "Impression 3D", "Magnétisme"],
    art: 8,
  },
];

/* -------------------------------------------------------------- 07 — Initiatives */

export const ventures = [
  {
    index: "01",
    name: "VYRAL Agency",
    status: "Fondée",
    statusTone: "active" as const,
    category: "Agence créative",
    description:
      "Une agence dédiée au montage vidéo et au motion design : identité, site web, organisation des projets et des collaborateurs.",
    tags: ["Montage vidéo", "Motion design", "Identité"],
    href: links.vyral,
    hrefLabel: "Voir le site",
    glyph: "vyral",
  },
  {
    index: "02",
    name: "Djerba Stays",
    status: "En développement",
    statusTone: "progress" as const,
    category: "Plateforme numérique",
    description:
      "Une plateforme de mise en relation entre voyageurs et propriétaires de logements à Djerba, construite autour de l'image et du récit des lieux.",
    tags: ["Hébergement", "Web", "Contenu"],
    glyph: "stays",
  },
  {
    index: "03",
    name: "FLIPr",
    status: "Concept",
    statusTone: "concept" as const,
    category: "Design produit",
    description:
      "Un objet anti-stress magnétique inspiré du skateboard : mécanique simple, fabrication 3D, plaisir d'usage immédiat.",
    tags: ["Impression 3D", "Objet", "Magnétisme"],
    glyph: "flipr",
  },
  {
    index: "04",
    name: "Zed",
    status: "Concept",
    statusTone: "concept" as const,
    category: "Marque",
    description:
      "Une réflexion autour d'une marque de vêtements : positionnement, direction visuelle et cohérence de l'identité.",
    tags: ["Branding", "Mode", "Direction artistique"],
    glyph: "zed",
  },
];

/* ------------------------------------------------------------- 08 — Disciplines */

export type Discipline = {
  index: string;
  name: string;
  verb: string;
  qualities: string[];
  note: string;
  image: string;
  alt: string;
};

export const disciplines: Discipline[] = [
  {
    index: "01",
    name: "Randonnée",
    verb: "Marcher pour décider",
    qualities: ["Leadership", "Prise de décision", "Adaptabilité", "Initiative"],
    note: "En montagne, la décision se prend avec les autres et se vérifie à chaque étape.",
    image: "/media/randonnee.jpg",
    alt: "Crête de montagne dans une lumière froide et rasante",
  },
  {
    index: "02",
    name: "Camping",
    verb: "Tout doit tenir dans un sac",
    qualities: ["Autonomie", "Débrouillardise", "Organisation"],
    note: "Préparer, anticiper, improviser quand la météo en décide autrement.",
    image: "/media/camping.jpg",
    alt: "Tente éclairée de nuit dans un paysage sombre",
  },
  {
    index: "03",
    name: "Course à pied",
    verb: "Tenir dans la durée",
    qualities: ["Discipline", "Persévérance", "Régularité", "Gestion de l'effort"],
    note: "La régularité compte davantage que l'intensité d'une seule séance.",
    image: "/media/course.jpg",
    alt: "Course sur une route côtière au lever du jour",
  },
  {
    index: "04",
    name: "Natation",
    verb: "Faire silence",
    qualities: ["Concentration", "Maîtrise de soi", "Persévérance"],
    note: "Le souffle impose son rythme, et le reste suit.",
    image: "/media/natation.jpg",
    alt: "Surface de l'eau en reflets sombres et bleutés",
  },
  {
    index: "05",
    name: "Musculation",
    verb: "Construire patiemment",
    qualities: ["Discipline", "Patience", "Régularité", "Responsabilité"],
    note: "Des semaines de constance pour quelques kilos de progrès.",
    image: "/media/musculation.jpg",
    alt: "Haltères et barre de musculation dans une salle sombre",
  },
  {
    index: "06",
    name: "Encadrement sportif",
    verb: "Accompagner le rythme des autres",
    qualities: ["Leadership", "Communication", "Patience", "Responsabilité"],
    note: "Encadrement de quatre personnes à la salle : préparation des programmes d'entraînement et suivi de leur progression.",
    image: "/media/encadrement.jpg",
    alt: "Salle d'entraînement dans une lumière latérale",
  },
  {
    index: "07",
    name: "Engagement associatif — SOS Run",
    verb: "Courir pour une cause",
    qualities: ["Solidarité", "Engagement citoyen", "Esprit d'équipe", "Responsabilité sociale"],
    note: "Participation en tant que coureur à une initiative de solidarité destinée à aider 1 000 enfants des Villages d'Enfants SOS.",
    image: "/media/sos-run.jpg",
    alt: "Groupe de coureurs en silhouette au petit matin",
  },
];

/* ----------------------------------------------------------------- 09 — Langues */

export const languages = [
  { name: "Arabe", level: "Langue maternelle", tone: "native", detail: "AR" },
  { name: "Français", level: "Courant", tone: "fluent", detail: "FR" },
  { name: "Anglais", level: "Bilingue", tone: "fluent", detail: "EN" },
  { name: "Allemand", level: "Conversationnel", tone: "learning", detail: "DE" },
];

/* --------------------------------------------------------------- 10 — Formation */

export const education = {
  school: "ISITCOM",
  fullSchool:
    "Institut Supérieur d'Informatique et des Technologies de Communication",
  degree: "Licence en Informatique",
  place: "Sousse, Tunisie",
  period: "2024 — 2027",
  expected: "Obtention prévue : juin 2027",
  status: "Actuellement en dernière année",
};

