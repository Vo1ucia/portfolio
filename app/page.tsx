import Link from "next/link";
import { competences, profil, projets } from "@/data/profil";
import { chemin } from "./chemin";
import { Icone, Logo } from "./icones";
import { Reseaux } from "./liens";

export default function Accueil() {
  return (
    <>
      <section id="accueil" className="hero">
        <div>
          <p className="badge">{profil.titre}</p>
          <h1>Salut, moi c&apos;est <span>{profil.prenom}.</span></h1>
          <p className="accroche">{profil.accroche}</p>
          <a className="bouton" href="#projets">Découvrir mes projets <Icone nom="fleche" /></a>
        </div>
        <div className="collage" aria-hidden="true">
          <div className="ciel" />
          <img src={chemin("/ombres.jpg")} alt="" />
        </div>
      </section>

      <section id="projets">
        <h2 className="titre-section">Mes projets</h2>
        <div className="grille">
          {projets.map((p) => (
            <article key={p.slug} className="carte">
              <img src={chemin(p.image)} alt="" />
              <div className="corps">
                <h3>{p.nom}</h3>
                <p>{p.resume}</p>
                <div className="pied">
                  <ul className="puces">
                    {p.technos.map((t) => <li key={t}><Logo nom={t} />{t}</li>)}
                  </ul>
                  <Link className="rond" href={`/projets/${p.slug}/`} aria-label={`Voir ${p.nom}`}>
                    <Icone nom="fleche" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="apropos">
        <h2 className="titre-section">À propos</h2>
        <p className="texte">{profil.apropos}</p>
        {profil.cv && <a className="bouton" href={chemin(profil.cv)}>Voir mon CV</a>}
      </section>

      <section id="competences">
        <h2 className="titre-section">Compétences</h2>
        <div className="grille">
          {competences.map((c) => (
            <div key={c.groupe} className="carte corps">
              <h3>{c.groupe}</h3>
              <ul className="puces">
                {c.elements.map((e) => <li key={e}>{e}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2 className="titre-section">Contact</h2>
        <p className="texte">Un poste à pourvoir ou une question sur un projet ? Écrivez-moi.</p>
        <Reseaux />
      </section>
    </>
  );
}
