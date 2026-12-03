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
      <h2 className="panel-title">Projets</h2>

      {projects === null && <p className="text-smoke">Chargement des projets…</p>}
      {projects?.length === 0 && <p className="text-smoke">Les projets sont momentanément indisponibles.</p>}

      <ul className="border-t border-line">
        {projects?.map((p) => (
          <li key={p.name} className="border-b border-line">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,14rem)_1fr_auto]"
            >
              <h3 className="font-serif text-2xl font-semibold leading-snug transition-colors duration-300 group-hover:text-amber">{p.name}</h3>
              <p className="leading-relaxed text-smoke">
                {p.description || "Pas de description."}
                {p.languages.length > 0 && <span className="mt-1 block text-sm text-parchment/80">{p.languages.slice(0, 3).join(", ")}</span>}
              </p>
              <p className="text-sm text-smoke sm:text-right">
                {dateFmt.format(new Date(p.updatedAt))}
                {p.stars > 0 && <span className="block">{p.stars} étoile{p.stars > 1 ? "s" : ""}</span>}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
