"use client";

import { useState } from "react";

const expertiseList = [
  {
    name: "Développement web full-stack",
    description: "Applications web de bout en bout : interface, API, base de données et mise en production.",
  },
  {
    name: "DevSecOps",
    description:
      "Conception et sécurisation d’infrastructures : serveurs, réseaux, conteneurs et chaînes CI/CD, de l’application métier au serveur de jeu.",
  },
  {
    name: "Automatisation & bots",
    description:
      "Scripts et bots sur mesure pour automatiser les tâches répétitives, notamment pour des clients du secteur de la création de contenu.",
  },
];

export default function Expertise() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <polyline points="16 11 18 13 22 9" />
        </svg>
        Expertise
      </h2>
      <ul className="border-t border-line">
        {expertiseList.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.name} className="border-b border-line">
              <button
                className="flex w-full cursor-pointer items-center gap-4 py-4 text-left"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`expertise-${i}`}
              >
                <span className={`flex-1 transition-colors duration-300 ${isOpen ? "text-claret" : "text-ivory"}`}>{item.name}</span>
                <svg
                  className={`h-4 w-4 text-smoke transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" aria-hidden
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <div
                id={`expertise-${i}`}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden text-sm leading-relaxed text-smoke">
                  <span className="block pb-4">{item.description}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
