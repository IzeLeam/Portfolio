import Entry from "./entry";

const experienceList = [
  {
    position: "Développeur full-stack",
    company: "Orange Cyberdefense",
    location: "Rennes",
    from: "Mars 2026",
    to: "Août 2026",
    icon: "orange.png",
    description:
      "Étude, conception et déploiement d’une application web de monitoring synthétique avec notifications automatiques. Support OTP, éditeur no-code personnalisé, assistant IA intégré. Python, Angular, Robot Framework, FastAPI, MCP, PostgreSQL, Docker, GitLab CI/CD.",
  },
  {
    position: "Développeur full-stack",
    company: "Micro-entrepreneur",
    location: "Rennes",
    from: "Sept. 2024",
    to: "aujourd’hui",
    description:
      "Missions de développement et de cybersécurité pour des clients, pour la plupart des créateurs de contenu.",
  },
  {
    position: "Lead développeur Java",
    company: "Minelia et autres (freelance)",
    location: "à distance",
    from: "Mai 2023",
    to: "Juin 2025",
    icon: "spigot.png",
    description:
      "Développement de plugins Minecraft sur mesure en Java, pour des serveurs de toutes tailles. Gestion de projet, coordination de l’équipe et relation client jusqu’à la livraison.",
  },
  {
    position: "Consultant ERP",
    company: "Charcuterie du Moulin",
    location: "Cherré-Au",
    from: "Juin 2022",
    to: "Août 2022",
    icon: "cdm.png",
    description:
      "Intégration et amélioration d’un ERP en cours de déploiement dans la production. Adaptation de l’outil aux besoins de l’entreprise avec ses développeurs (PrismaSoft), formation des employés et support technique.",
  },
  {
    position: "Employé commercial",
    company: "E.Leclerc",
    location: "Cherré-Au",
    from: "Sept. 2021",
    to: "aujourd’hui (saisonnier)",
    icon: "leclerc.png",
    description:
      "Poste polyvalent en grande distribution, au contact des clients. Formation des nouveaux employés saisonniers sur différents postes.",
  },
];

export default function Experience() {
  return (
    <section className="panel">
      <h2 className="panel-title">Expérience
      </h2>
      {experienceList.map((e) => (
        <Entry key={e.company + e.from} title={e.position} org={e.company} location={e.location} from={e.from} to={e.to} icon={e.icon}>
          <p>{e.description}</p>
        </Entry>
      ))}
    </section>
  );
}
