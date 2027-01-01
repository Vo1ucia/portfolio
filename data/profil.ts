// Tout le contenu du site se modifie dans ce fichier.

export const profil = {
  nom: "Sandra Ly",
  prenom: "Sandra",
  titre: "Développeuse Full Stack",
  accroche: "Je développe des projets web modernes avec Angular, Java et bien d'autres technologies.",
  apropos:
    "Développeuse junior, je travaille aussi bien sur l'interface que sur l'API. Je recherche un poste de développeuse full stack, et je reste ouverte aux postes front-end ou back-end.",
  // Laissez une valeur vide ("") tant que le lien n'existe pas.
  email: "",
  github: "",
  linkedin: "",
  cv: "", // PDF placé dans public/, ex. "/cv.pdf"
};

export const competences = [
  { groupe: "Langages", elements: ["Python", "Java", "TypeScript", "JavaScript"] },
  { groupe: "Front-end", elements: ["Nuxt.js", "Vue 3", "Angular", "HTML5", "CSS3", "Tailwind", "Bootstrap"] },
  { groupe: "Back-end", elements: ["Node.js", "FastAPI", "Spring Boot", "API REST"] },
  { groupe: "Outils et méthodes", elements: ["Git", "GitHub / GitLab", "Agile / Scrum", "Jira"] },
];

export type Projet = {
  slug: string;
  nom: string;
  resume: string;
  technos: string[];
  image: string;
  demo: string;
  git: string;
  contexte: string;
  choix: { techno: string; raison: string }[];
  appris: string;
};

// À compléter pour chaque projet. Une section laissée vide n'est pas affichée.
const aCompleter = { demo: "", git: "", contexte: "", choix: [], appris: "" };

export const projets: Projet[] = [
  {
    ...aCompleter,
    slug: "dreamscape",
    nom: "Dreamscape",
    resume: "Une application pour organiser ses rêves et ses objectifs.",
    technos: ["Angular", "Java", "Spring Boot"],
    image: "/dreamscape.jpg",
  },
  {
    ...aCompleter,
    slug: "cafe-pixel",
    nom: "Café Pixel",
    resume: "Un site vitrine pour un café fictif au style minimaliste.",
    technos: ["React", "Tailwind CSS"],
    image: "/cafe-pixel.jpg",
  },
  {
    ...aCompleter,
    slug: "valorant-stats",
    nom: "Valorant Stats",
    resume: "Un tableau de bord pour suivre ses performances sur Valorant.",
    technos: ["Next.js", "PostgreSQL"],
    image: "/valorant-stats.jpg",
  },
];
