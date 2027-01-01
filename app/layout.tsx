import type { Metadata } from "next";
import Link from "next/link";
import { profil } from "@/data/profil";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profil.nom} | ${profil.titre}`,
  description: profil.accroche,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="entete">
          <Link href="/" className="marque">{profil.nom}</Link>
          <nav aria-label="Navigation principale">
            <Link href="/#projets">Projets</Link>
            <Link href="/#competences">Compétences</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© {new Date().getFullYear()} {profil.nom}</footer>
      </body>
    </html>
  );
}
