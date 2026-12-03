"use client";

import { useEffect, useState } from "react";
import { fetchJSONOnce } from "@/lib/fetchOnce";

type ContributionDay = { date: string; count: number };

const palette = ["#2a2522", "#4a1a24", "#6e1b2b", "#9a3445", "#cd6e7c"];
const CELL = 15;
const TOP = 20;
const monthFmt = new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Contributions() {
  const [data, setData] = useState<ContributionDay[] | null>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchJSONOnce<ContributionDay[]>("/api/github/contributions")
      .catch(() => [])
      .then((json) => {
        if (cancelled) return;
        setData(json);
        requestAnimationFrame(() => !cancelled && setLit(true));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const days = data?.length ? data : null;
  const max = days ? Math.max(1, ...days.map((d) => d.count)) : 1;
  const level = (c: number) => (c <= 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)));

  // GitHub peut commencer en milieu de semaine : on cale chaque jour sur son jour réel
  const offset = days ? new Date(days[0].date + "T00:00:00Z").getUTCDay() : 0;
  const count = days ? days.length : 53 * 7;
  const weeks = Math.ceil((count + offset) / 7);

  const months: { x: number; label: string }[] = [];
  if (days) {
    let prev = -1;
    days.forEach((d, i) => {
      const pos = i + offset;
      if (pos % 7 !== 0 && i !== 0) return;
      const m = new Date(d.date + "T00:00:00Z").getUTCMonth();
      if (m !== prev) {
        const col = Math.floor(pos / 7);
        const x = col * CELL;
        // Un mois tronqué en première colonne cède sa place au suivant
        if (months.length === 1 && x - months[0].x < 30) months.pop();
        if (col < weeks - 2 && (months.length === 0 || x - months[months.length - 1].x >= 30)) months.push({ x, label: monthFmt.format(new Date(d.date + "T00:00:00Z")).replace(".", "") });
        prev = m;
      }
    });
  }

  const total = days ? days.reduce((s, d) => s + d.count, 0) : 0;

  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M8 2v4M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
        Contributions
      </h2>
      <div className="w-full overflow-x-auto" dir="rtl">
        <svg style={{ direction: "ltr" }} width={weeks * CELL} height={TOP + 7 * CELL} className="block text-smoke" role="img" aria-label={`${total} contributions sur GitHub cette année`}>
          {months.map((m) => (
            <text key={m.x} x={m.x} y={0} dominantBaseline="hanging" fill="currentColor" fontSize="11">
              {m.label}
            </text>
          ))}
          {Array.from({ length: count }, (_, i) => {
            const d = days?.[i];
            const pos = i + offset;
            const l = d ? level(d.count) : 0;
            return (
              <rect
                key={d?.date ?? i}
                x={Math.floor(pos / 7) * CELL}
                y={(pos % 7) * CELL + TOP}
                width="11"
                height="11"
                rx="1"
                fill={lit ? palette[l] : palette[0]}
                style={{ transition: "fill 0.8s ease", transitionDelay: `${Math.min(Math.floor(pos / 7) * 12, 600)}ms` }}
              >
                {d && <title>{`${d.count} contribution${d.count > 1 ? "s" : ""} le ${dayFmt.format(new Date(d.date + "T00:00:00Z"))}`}</title>}
              </rect>
            );
          })}
        </svg>
      </div>
      <div className="mt-4 flex items-center text-sm text-smoke">
        <span>
          <span className="font-serif text-lg text-ivory">{days ? total : "—"}</span> contributions sur l’année
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          Moins
          {palette.map((c) => (
            <span key={c} className="inline-block h-3 w-3 rounded-[1px]" style={{ background: c }} />
          ))}
          Plus
        </span>
      </div>
    </section>
  );
}
