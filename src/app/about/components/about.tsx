export default function About() {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="8" r="5" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
        À propos
      </h2>
      <div className="space-y-4 text-sm leading-relaxed text-ivory/85 sm:text-base">
        <p>
          Diplômé d’un Master en cybersécurité, j’ai quatre ans d’expérience en informatique, comme développeur et comme
          chef de projet.
        </p>
        <p>
          J’ai surtout travaillé en indépendant, directement avec les clients : comprendre le besoin, cadrer le projet,
          livrer, puis assurer le suivi. J’aime travailler en équipe, et je sais la monter et la coordonner quand le
          projet l’exige.
        </p>
      </div>
    </section>
  );
}
