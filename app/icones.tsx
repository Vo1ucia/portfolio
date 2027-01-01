import {
  siAngular, siGithub, siNextdotjs, siOpenjdk, siPostgresql, siReact, siSpringboot, siTailwindcss,
} from "simple-icons";

const traits = {
  accueil: "M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5",
  projets: "M5 5h14v11H5zM2 20h20",
  apropos: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  competences: "M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16",
  contact: "M3 5h18v14H3zM3 6l9 7 9-7",
  soleil: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5",
  fleche: "M4 12h16M14 6l6 6-6 6",
};

export function Icone({ nom }: { nom: keyof typeof traits }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={traits[nom]} />
    </svg>
  );
}

const marques: Record<string, { path: string; hex?: string }> = {
  Angular: { path: siAngular.path, hex: "C3002F" },
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  React: { path: siReact.path, hex: "149ECA" },
  "Tailwind CSS": siTailwindcss,
  "Next.js": { path: siNextdotjs.path },
  PostgreSQL: siPostgresql,
  GitHub: { path: siGithub.path },
};

export function Logo({ nom }: { nom: string }) {
  const marque = marques[nom];
  if (!marque) return null;
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill={marque.hex ? `#${marque.hex}` : "currentColor"} aria-hidden="true">
      <path d={marque.path} />
    </svg>
  );
}
