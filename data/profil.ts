// Tout le contenu du site se modifie dans ce fichier.

export const profil = {
  nom: "Sandra Ly",
  prenom: "Sandra",
  titre: "Développeuse Full Stack",
  accroche: "Je développe des applications web avec Vue, Angular, FastAPI et Spring Boot.",
  apropos:
    "Diplômée d'un Master MIAGE à l'Université de Bordeaux, j'ai développé chez ThinkDeep AI une plateforme Vue 3 et FastAPI utilisée par environ 3 000 utilisateurs, avec intégration de modèles d'IA. Auparavant, j'ai automatisé des traitements en Python chez ArianeGroup et TreeFrog Therapeutics. Je recherche un poste de développeuse full stack et je suis ouverte à la mobilité géographique.",
  // Laissez une valeur vide ("") tant que le lien n'existe pas.
  email: "sandra.ly.pro@gmail.com",
  github: "https://github.com/Vo1ucia",
  linkedin: "https://www.linkedin.com/in/sandra-ly",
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
    slug: "gestionnaire-abonnements",
    nom: "Gestionnaire d'abonnements",
    resume: "Un site de gestion d'abonnements avec authentification sécurisée.",
    technos: ["Angular", "Java", "Spring Boot", "PostgreSQL"],
    image: "/dreamscape.jpg", // image provisoire
    contexte: "Développement d'un site de gestion d'abonnements, de l'interface utilisateur à la base de données.",
    choix: [
      { techno: "Front-end", raison: "Angular 17." },
      { techno: "Back-end", raison: "API REST en Java 17 avec Spring Boot." },
      { techno: "Authentification", raison: "JWT et gestion des tokens." },
      { techno: "Données", raison: "PostgreSQL." },
    ],
  },
  {
    ...aCompleter,
    slug: "simulation-parcoursup",
    nom: "Simulation Parcoursup",
    resume: "Une plateforme web qui simule l'orientation post-bac.",
    technos: ["Nuxt 3", "Python"],
    image: "/valorant-stats.jpg", // image provisoire
    contexte: "Développement d'un site simulant une plateforme d'orientation post-bac.",
    choix: [
      { techno: "Front-end", raison: "Nuxt 3, avec des filtres dynamiques." },
      { techno: "Back-end", raison: "Python." },
      { techno: "Fonctionnalités", raison: "Authentification et communication entre le front et le back." },
    ],
  },
];
