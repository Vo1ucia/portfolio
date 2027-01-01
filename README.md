# Portfolio de Sandra Ly

Next.js (App Router) et TypeScript, exporté en site statique.

## Lancer en local

Il faut Node.js (version 22 ou plus récente).

    npm install
    npm run dev

Puis ouvrir http://localhost:3000.

## Personnaliser

Tout le contenu est dans `data/profil.ts` : coordonnées, compétences, projets.

## Mettre en ligne

Le plus simple : pousser le dossier sur GitHub, puis importer le dépôt dans Vercel ou Netlify.
`npm run build` génère le site dans le dossier `out/`.

Pour GitHub Pages, un dépôt nommé `votre-pseudo.github.io` évite de configurer `basePath`.
