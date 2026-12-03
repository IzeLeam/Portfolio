"use client";

import { useState } from "react";

const expertiseList = [
  {
    name: "Développement web full-stack",
    description: "Je conçois et développe des applications web complètes, du code à la mise en production.",
  },
  {
    name: "DevSecOps",
    description:
      "Je monte et sécurise des serveurs et des chaînes de déploiement, aussi bien pour des applications métier que pour des serveurs de jeu.",
  },
  {
    name: "Automatisation et bots",
    description:
      "J’écris des scripts et des bots sur mesure pour automatiser les tâches répétitives, souvent pour des créateurs de contenu.",
  },
];

export default function Expertise() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="panel">
      <h2 className="panel-title">Expertise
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
                <span className={`flex-1 transition-colors duration-300 ${isOpen ? "text-amber" : "text-parchment"}`}>{item.name}</span>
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
                  <span className="block pb-4 text-base">{item.description}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
