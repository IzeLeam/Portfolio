import Entry from "./entry";

const educationList = [
  {
    degree: "Master Cybersécurité",
    institution: "Université de Rennes",
    from: "Sept. 2024",
    to: "Août 2026",
    icon: "univ-rennes.jpg",
    description:
      "Sécurité des réseaux, cryptographie, audit et conformité, ainsi que les aspects juridiques et éthiques de la cybersécurité.",
    courses: [
      "Jeudis Cyber (conférences mensuelles)",
      "CTF et événements",
      "Auteur d’un livre blanc sur le droit de la cybersécurité",
    ],
  },
  {
    degree: "Licence Informatique",
    institution: "Université du Mans",
    from: "Sept. 2021",
    to: "Juin 2024",
    icon: "univ-lemans.jpg",
    description:
      "Développement logiciel et web, programmation système et orientée objet, algorithmique, réseaux, bases de données et gestion de projet, avec des projets concrets menés aux côtés de professionnels du secteur.",
    courses: [],
  },
];

export default function Education() {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 7v14" />
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </svg>
        Formations
      </h2>
      {educationList.map((e) => (
        <Entry key={e.degree} title={e.degree} org={e.institution} location="France" from={e.from} to={e.to} icon={e.icon}>
          <p>{e.description}</p>
          {e.courses.length > 0 && (
            <ul className="mt-3 space-y-1 text-smoke">
              {e.courses.map((c) => (
                <li key={c} className="flex items-baseline gap-3">
                  <span aria-hidden className="h-1 w-1 shrink-0 translate-y-[-2px] rounded-full bg-brass/60" />
                  {c}
                </li>
              ))}
            </ul>
          )}
        </Entry>
      ))}
    </section>
  );
}
