import { competences, profil } from "@/data/profil";

export const metadata = { title: `À propos | ${profil.nom}` };

export default function APropos() {
  return (
    <>
      <section className="apropos">
        <div>
          <h1>Je suis {profil.nom}, développeuse full stack.</h1>
          <p>
            Développeuse junior, je travaille aussi bien sur l&apos;interface que sur l&apos;API,
            avec TypeScript, JavaScript, Python et Java.
          </p>
          <p>
            Je recherche un poste de développeuse full stack, et je reste ouverte
            aux postes front-end ou back-end.
          </p>
        </div>
        <div className="portrait">
          {profil.photo && <img src={profil.photo} alt={profil.nom} />}
        </div>
      </section>

      <dl className="competences">
        {competences.map((c) => (
          <div key={c.groupe}>
            <dt>{c.groupe}</dt>
            <dd>{c.elements.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <section id="contact" className="contact">
        <h2>Je serais ravie d&apos;échanger sur le poste que vous proposez →</h2>
        <div>
          {profil.email ? (
            <a className="email" href={`mailto:${profil.email}`}>{profil.email}</a>
          ) : (
            <p className="email">votre.email@exemple.fr</p>
          )}
          {profil.cv && <a href={profil.cv}>Voir mon CV</a>}
        </div>
      </section>
    </>
  );
}
