const groups = [
  {
    name: "Langages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C", "C++", "Rust", "Bash", "Ruby", "Scala", "Haskell", "Perl", "Assembleur"],
  },
  {
    name: "Web & données",
    items: ["Next.js", "Node.js", "Express", "HTMX", "Tailwind CSS", "HTML", "CSS", "PostgreSQL", "MySQL"],
  },
  {
    name: "Sécurité",
    items: ["Burp Suite", "Metasploit", "Wireshark", "Snort", "Kali Linux"],
  },
  {
    name: "DevOps & outils",
    items: ["Docker", "Linux", "Nginx", "Git", "GitHub", "Jenkins", "Gradle", "IntelliJ IDEA"],
  },
];

export default function Skills() {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <path d="M11 18H8a2 2 0 0 1-2-2V9" />
        </svg>
        Compétences
      </h2>
      <dl className="flex flex-col gap-5">
        {groups.map((g) => (
          <div key={g.name}>
            <dt className="label mb-2">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-relaxed text-ivory">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
