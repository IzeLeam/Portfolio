"use client";

import { useEffect, useState } from "react";

const formatDate = () =>
  new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Hero() {
  // Date rendue côté client pour éviter un écart d'hydratation autour de minuit
  const [date, setDate] = useState("");
  useEffect(() => setDate(formatDate()), []);

  return (
    <section className="panel flex min-h-[260px] border-green-700 bg-green-700 flex-col justify-end gap-6 sm:min-h-[320px] sm:p-8 lg:p-10">
      <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.08] sm:text-5xl">
        Développeur full-stack spécialisé en cybersécurité, basé à Rennes.
      </h1>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-smoke">
        <p className="max-w-lg leading-relaxed">
          Titulaire d’un Master en cybersécurité, j’ai quatre ans d’expérience comme développeur et chef de projet, le plus souvent en indépendant.
        </p>
        <p className="text-sm first-letter:uppercase">{date}</p>
      </div>
    </section>
  );
}
