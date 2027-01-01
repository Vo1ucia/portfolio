// Sur GitHub Pages, le site est servi dans un sous-dossier portant le nom du dépôt.
const depot = process.env.GITHUB_ACTIONS ? process.env.GITHUB_REPOSITORY.split("/")[1] : "";
const sousDossier = depot && !depot.endsWith(".github.io") ? `/${depot}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // site statique, généré dans le dossier out/
  trailingSlash: true,
  basePath: sousDossier,
  env: { NEXT_PUBLIC_BASE_PATH: sousDossier },
};

export default nextConfig;
