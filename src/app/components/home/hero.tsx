"use client";

import { useEffect, useState } from "react";

const formatDate = () =>
  new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Hero() {
  // Date rendue côté client pour éviter un écart d'hydratation autour de minuit
  const [date, setDate] = useState("");
  useEffect(() => setDate(formatDate()), []);

  return (
    <section className="panel relative flex min-h-[280px] flex-col justify-between gap-10 overflow-hidden sm:min-h-[340px] sm:p-8 lg:p-10">
      {/* Façade d'immeuble, clin d'œil aux génériques des années 60 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 sm:block opacity-60 [mask-image:linear-gradient(to_left,black_30%,transparent)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, var(--color-line) 0 1px, transparent 1px 28px), repeating-linear-gradient(0deg, var(--color-line) 0 1px, transparent 1px 18px)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute right-[13%] hidden sm:block top-[38%] h-[17px] w-[27px] bg-wine/70" />
      <div aria-hidden className="pointer-events-none absolute right-[27%] hidden sm:block top-[62%] h-[17px] w-[27px] bg-wine/40" />

      <p className="label relative min-h-[1em] first-letter:uppercase">{date}</p>

      <div className="relative max-w-xl">
        <h1 className="font-serif text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
          Cybersécurité &amp; développement <span className="whitespace-nowrap italic text-claret">full-stack</span>.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-smoke sm:text-base">
          Master en cybersécurité, quatre ans d’expérience comme développeur et chef de projet, principalement en indépendant.
        </p>
      </div>
    </section>
  );
}
