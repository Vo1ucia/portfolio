import type { Metadata } from "next";
import Link from "next/link";
import { profil } from "@/data/profil";
import { Reseaux } from "./liens";
import { Menu } from "./menu";
import { BoutonTheme } from "./theme";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profil.nom} | ${profil.titre}`,
  description: profil.accroche,
};

// Applique le thème mémorisé avant le premier affichage.
const themeInitial = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"clair"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitial }} />
        <aside className="lateral">
          <Link href="/" className="monogramme" aria-label="Accueil">S<small>L</small></Link>
          <Menu />
          <Reseaux />
          <p className="dispo">Disponible pour de nouveaux projets</p>
        </aside>
        <main>
          <BoutonTheme />
          {children}
        </main>
      </body>
    </html>
  );
}
