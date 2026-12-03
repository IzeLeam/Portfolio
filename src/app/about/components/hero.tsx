import Image from "next/image";

export default function Hero() {
  return (
    <section className="panel overflow-hidden !p-0">
      <div
        aria-hidden
        className="wood h-28 border-b border-line sm:h-36"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 1px, transparent 1px 28px), repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 1px, transparent 1px 18px)",
        }}
      />
      <div className="flex items-end gap-4 px-4 pb-5 sm:gap-6 sm:px-6 sm:pb-6">
        <Image
          src="/pfp.png"
          alt="Luca Pourceau"
          width={256}
          height={256}
          priority
          className="-mt-12 h-24 w-24 shrink-0 rounded-full border-4 border-panel object-cover grayscale-[15%] sm:-mt-16 sm:h-32 sm:w-32"
        />
        <div className="pb-1">
          <h1 className="font-serif text-2xl leading-tight sm:text-3xl">Luca Pourceau</h1>
          <p className="mt-1 text-sm text-smoke">Expert en Cybersécurité · Lead Développeur Indépendant</p>
        </div>
      </div>
    </section>
  );
}
