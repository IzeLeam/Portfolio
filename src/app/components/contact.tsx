const links = [
  { label: "Email", detail: "luca.pourceau@gmail.com", url: "mailto:luca.pourceau@gmail.com" },
  { label: "LinkedIn", detail: "lucaprc", url: "https://www.linkedin.com/in/lucaprc/" },
  { label: "GitHub", detail: "IzeLeam", url: "https://github.com/IzeLeam" },
  { label: "Hack The Box", url: "https://app.hackthebox.com/users/1981887" },
  { label: "Root-Me", detail: "izeleam", url: "https://www.root-me.org/izeleam" },
  { label: "Discord", url: "https://discord.com/users/560917688449368076" },
];

export default function Contact() {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        Contact
      </h2>
      <ul className="divide-y divide-line border-y border-line">
        {links.map((link) => {
          const external = !link.url.startsWith("mailto:");
          return (
            <li key={link.label}>
              <a
                href={link.url}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex items-center gap-3 py-3 text-sm transition-colors duration-300"
              >
                <span className="text-ivory group-hover:text-claret transition-colors duration-300">{link.label}</span>
                {link.detail && <span className="truncate text-smoke">{link.detail}</span>}
                <svg className="ml-auto h-4 w-4 shrink-0 text-smoke transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-claret" stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
