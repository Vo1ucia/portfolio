import Link from "next/link";
import { notFound } from "next/navigation";
import { projets } from "@/data/profil";
import { Liens } from "../../liens";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projets.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: projets.find((p) => p.slug === slug)?.nom };
}

export default async function PageProjet({ params }: Props) {
  const { slug } = await params;
  const projet = projets.find((p) => p.slug === slug);
  if (!projet) notFound();

  return (
    <article className="detail">
      <Link href="/#projets">← Tous les projets</Link>
      <h1>{projet.nom}</h1>
      <p className="accroche">{projet.resume}</p>
      <ul className="puces">
        {projet.technos.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="liens"><Liens projet={projet} /></div>

      <h2>Contexte</h2>
      <p>{projet.contexte}</p>
      <h2>Choix techniques</h2>
      <dl>
        {projet.choix.map((c) => (
          <div key={c.techno}>
            <dt>{c.techno}</dt>
            <dd>{c.raison}</dd>
          </div>
        ))}
      </dl>
      <h2>Ce que j&apos;ai appris</h2>
      <p>{projet.appris}</p>
    </article>
  );
}
