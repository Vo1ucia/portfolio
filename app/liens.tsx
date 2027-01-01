import type { Projet } from "@/data/profil";

export function Liens({ projet }: { projet: Projet }) {
  return (
    <>
      {projet.demo && <a href={projet.demo} target="_blank" rel="noreferrer">Démo</a>}
      {projet.git && <a href={projet.git} target="_blank" rel="noreferrer">Code source</a>}
    </>
  );
}
