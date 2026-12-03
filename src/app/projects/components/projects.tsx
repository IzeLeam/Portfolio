"use client";

import { useEffect, useState } from "react";
import { fetchJSONOnce } from "@/lib/fetchOnce";

type Project = {
  name: string;
  description: string | null;
  stars: number;
  languages: string[];
  updatedAt: string;
  url: string;
};

const dateFmt = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });

export default function Projects() {
  const [projects, setProjects] = useState<Project[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchJSONOnce<Project[]>("/api/github/projects")
      .catch(() => [])
      .then((json) => !cancelled && setProjects(json));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
          <path d="M16 5V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2" />
        </svg>
        Projets
      </h2>

      {projects?.length === 0 && <p className="text-sm text-smoke">Les projets sont momentanément indisponibles.</p>}

      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
        {projects === null &&
          Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-44 bg-panel p-5">
              <div className="mb-3 h-5 w-1/2 animate-pulse bg-line/60" />
              <div className="h-3 w-3/4 animate-pulse bg-line/40" />
            </div>
          ))}

        {projects?.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-44 flex-col bg-panel p-5 transition-colors duration-300 hover:bg-[#25211e]"
          >
            <div className="flex items-start gap-3">
              <h3 className="flex-1 break-words font-serif text-xl leading-snug transition-colors duration-300 group-hover:text-claret">
                {p.name}
              </h3>
              <svg className="mt-1 h-4 w-4 shrink-0 text-smoke transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-claret" stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-smoke">{p.description || "Pas de description."}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-smoke">
              {p.languages.slice(0, 3).map((l) => (
                <span key={l} className="text-ivory/80">{l}</span>
              ))}
              {p.stars > 0 && (
                <span className="flex items-center gap-1 text-brass">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                  {p.stars}
                </span>
              )}
              <span className="ml-auto">{dateFmt.format(new Date(p.updatedAt))}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
