const groups = [
  {
    name: "Langages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C", "C++", "Rust", "Bash", "Ruby", "Scala", "Haskell", "Perl", "Assembleur"],
  },
  {
    name: "Web et données",
    items: ["Next.js", "Node.js", "Express", "HTMX", "Tailwind CSS", "HTML", "CSS", "PostgreSQL", "MySQL"],
  },
  {
    name: "Sécurité",
    items: ["Burp Suite", "Metasploit", "Wireshark", "Snort", "Kali Linux"],
  },
  {
    name: "DevOps et outils",
    items: ["Docker", "Linux", "Nginx", "Git", "GitHub", "Jenkins", "Gradle", "IntelliJ IDEA"],
  },
];

export default function Skills() {
  return (
    <section className="panel">
      <h2 className="panel-title">Compétences
      </h2>
      <dl className="flex flex-col gap-5">
        {groups.map((g) => (
          <div key={g.name}>
            <dt className="mb-1 text-smoke">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 leading-relaxed text-parchment">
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
