import { profil, type Projet } from "@/data/profil";
import { Icone, Logo } from "./icones";

export function Liens({ projet }: { projet: Projet }) {
  return (
    <>
      {projet.demo && <a href={projet.demo} target="_blank" rel="noreferrer">Démo</a>}
      {projet.git && <a href={projet.git} target="_blank" rel="noreferrer">Code source</a>}
    </>
  );
}

export function Reseaux() {
  const reseaux = [
    { nom: "GitHub", url: profil.github, icone: <Logo nom="GitHub" /> },
    { nom: "LinkedIn", url: profil.linkedin, icone: <b aria-hidden="true">in</b> },
    { nom: "E-mail", url: profil.email && `mailto:${profil.email}`, icone: <Icone nom="contact" /> },
  ];
  return (
    <div className="reseaux">
      {reseaux.map((r) =>
        r.url ? (
          <a key={r.nom} href={r.url} aria-label={r.nom}>{r.icone}</a>
        ) : (
          <span key={r.nom} title={`${r.nom} : lien à ajouter`}>{r.icone}</span>
        )
      )}
    </div>
  );
}
