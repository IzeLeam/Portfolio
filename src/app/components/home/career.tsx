const stats = [
  { label: "Années d’expérience", value: 4 },
  { label: "Projets", value: 21 },
  { label: "CTF et programmes de bug bounty", value: 3 },
  { label: "Technologies", value: 35 },
];

export default function Career() {
  return (
    <section className="panel">
      <h2 className="panel-title">Carrière</h2>
      <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="text-smoke">{s.label}</dt>
            <dd className="font-serif text-[1.75rem] font-semibold leading-none lining-nums text-amber">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
