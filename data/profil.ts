// Tout le contenu du site se modifie dans ce fichier.

export const profil = {
  nom: "Sandra Ly",
  titre: "Développeuse full stack junior",
  accroche:
    "Je conçois des applications web, de l'interface à l'API. Je recherche un poste de développeuse full stack, et je reste ouverte aux postes front-end ou back-end.",
  // Laissez une valeur vide ("") pour masquer le lien correspondant.
  email: "",
  github: "",
  linkedin: "",
};

export const competences = [
  { groupe: "Langages", elements: ["Python", "Java", "TypeScript", "JavaScript"] },
  { groupe: "Front-end", elements: ["Nuxt.js", "Vue 3", "Angular", "HTML5", "CSS3", "Tailwind", "Bootstrap"] },
  { groupe: "Back-end", elements: ["Node.js", "FastAPI", "Spring Boot", "API REST"] },
  { groupe: "Outils et méthodes", elements: ["Git", "GitHub / GitLab", "Agile / Scrum", "Jira"] },
];

export type Projet = {
  slug: string; // utilisé dans l'adresse : /projets/mon-projet
  nom: string;
  resume: string;
  technos: string[];
  demo: string;
  git: string;
  contexte: string;
  choix: { techno: string; raison: string }[];
  appris: string;
};

// EXEMPLES À REMPLACER par vos vrais projets.
export const projets: Projet[] = [1, 2, 3].map((n) => ({
  slug: `projet-${n}`,
  nom: `Projet ${n} (à compléter)`,
  resume: "En une phrase : à quoi sert l'application et pour qui.",
  technos: ["Techno 1", "Techno 2", "Techno 3"],
  demo: "",
  git: "",
  contexte: "Le besoin de départ, votre rôle, seule ou en équipe, la durée.",
  choix: [
    { techno: "Front-end", raison: "Pourquoi ce framework plutôt qu'un autre." },
    { techno: "Back-end", raison: "Pourquoi cette technologie pour l'API." },
    { techno: "Base de données", raison: "Pourquoi ce modèle de données." },
  ],
  appris: "La principale difficulté, comment vous l'avez résolue et ce que vous feriez autrement.",
}));
