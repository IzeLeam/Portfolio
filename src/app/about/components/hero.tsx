import Image from "next/image";

export default function Hero() {
  return (
    <section className="panel flex items-center gap-5 sm:gap-6">
      <Image
        src="/pfp.png"
        alt="Luca Pourceau"
        width={256}
        height={256}
        priority
        className="h-20 w-20 shrink-0 rounded-full border border-line object-cover grayscale-[15%] sm:h-28 sm:w-28"
      />
      <div>
        <h1 className="font-serif text-2xl leading-tight sm:text-3xl">Luca Pourceau</h1>
        <p className="mt-1 text-smoke">Expert en Cybersécurité, Lead Développeur Indépendant</p>
      </div>
    </section>
  );
}
