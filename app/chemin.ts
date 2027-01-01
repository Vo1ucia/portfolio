// Ajoute le sous-dossier du site devant l'adresse d'un fichier de public/.
export const chemin = (fichier: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${fichier}`;
