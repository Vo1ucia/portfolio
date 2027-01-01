import Link from "next/link";
import { competences, profil, projets } from "@/data/profil";
import { Liens } from "./liens";

export default function Accueil() {
  const contacts = [
    { nom: "E-mail", url: profil.email && `mailto:${profil.email}` },
    { nom: "GitHub", url: profil.github },
    { nom: "LinkedIn", url: profil.linkedin },
  ].filter((c) => c.url);

  return (
    <>
      <section className="intro">
        <p className="surtitre">{profil.titre}</p>
        <h1>{profil.nom}</h1>
        <p className="accroche">{profil.accroche}</p>
        <div className="actions">
          <a className="bouton" href="#projets">Voir mes projets</a>
          <a className="bouton secondaire" href="#contact">Me contacter</a>
        </div>
      </section>

      <section id="projets">
        <h2>Projets</h2>
        <div className="grille">
          {projets.map((p) => (
            <article key={p.slug} className="carte">
              <h3>{p.nom}</h3>
              <p>{p.resume}</p>
              <ul className="puces">
                {p.technos.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="liens">
                <Link href={`/projets/${p.slug}`}>Détails et choix techniques</Link>
                <Liens projet={p} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="competences">
        <h2>Compétences</h2>
        <dl className="competences">
          {competences.map((c) => (
            <div key={c.groupe}>
              <dt>{c.groupe}</dt>
              <dd>
                <ul className="puces">
                  {c.elements.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Un poste à pourvoir ou une question sur un projet ? Écrivez-moi.</p>
        <div className="actions">
          {contacts.length ? (
            contacts.map((c) => <a key={c.nom} className="bouton secondaire" href={c.url}>{c.nom}</a>)
          ) : (
            <p className="vide">Coordonnées à ajouter dans data/profil.ts</p>
          )}
        </div>
      </section>
    </>
  );
}
