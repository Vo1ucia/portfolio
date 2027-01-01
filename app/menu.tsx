"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icone } from "./icones";

const entrees = [
  { id: "accueil", nom: "Accueil" },
  { id: "projets", nom: "Projets" },
  { id: "apropos", nom: "À propos" },
  { id: "competences", nom: "Compétences" },
  { id: "contact", nom: "Contact" },
] as const;

export function Menu() {
  const chemin = usePathname();
  const [section, setSection] = useState("accueil");

  // Met en évidence la section visible à l'écran.
  useEffect(() => {
    if (chemin !== "/") return;
    const suivre = () => {
      const enBas = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let active = "accueil";
      for (const { id } of entrees) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) active = id;
      }
      setSection(enBas && window.scrollY > 0 ? "contact" : active);
    };
    suivre();
    window.addEventListener("scroll", suivre, { passive: true });
    return () => window.removeEventListener("scroll", suivre);
  }, [chemin]);

  const active = chemin.startsWith("/projets") ? "projets" : section;

  return (
    <nav className="menu" aria-label="Navigation principale">
      {entrees.map((e) => (
        <Link key={e.id} href={`/#${e.id}`} className={active === e.id ? "actif" : undefined} onClick={() => setSection(e.id)}>
          <Icone nom={e.id} />
          <span>{e.nom}</span>
        </Link>
      ))}
    </nav>
  );
}
