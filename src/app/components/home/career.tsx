const stats = [
  { value: 4, unit: "ans", label: "D’expérience" },
  { value: 21, label: "Projets" },
  { value: 3, label: "CTF / Bug bounty" },
  { value: 35, label: "Technologies" },
];

export default function Career() {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 3v16a2 2 0 0 0 2 2h16" />
          <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" />
        </svg>
        Carrière
      </h2>
      <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end gap-2 border-line py-5 pr-4 ${i % 2 ? "pl-4 border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-4" : ""}`}
          >
            <dt className="label">{s.label}</dt>
            <dd className="font-serif text-4xl lining-nums text-ivory sm:text-5xl">
              {s.value}
              {s.unit && <span className="ml-2 font-sans text-base text-claret">{s.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
