"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { navLinks, downloadIcon, CV_URL } from "./navLinks";

export default function SideBar() {
  const pathname = usePathname();

  return (
    <aside className="bg-green-900 fixed hidden h-screen w-[18%] flex-col border-r border-line lg:flex">
      <div className="flex flex-col items-start px-6 pt-8 pb-6">
        <Image
          src="/pfp.png"
          alt="Luca Pourceau"
          width={160}
          height={160}
          priority
          className="mb-5 h-32 w-24 rounded-t-full object-cover object-top"
        />
        <p className="font-serif text-[1.75rem] font-semibold leading-tight">Luca Pourceau</p>
        <p className="mt-2 text-sm text-smoke">Expert en Cybersécurité</p>
        <p className="text-sm text-smoke">Lead Développeur Indépendant</p>
        <a
          href={CV_URL}
          download
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[2px] bg-amber px-4 py-2.5 text-sm font-semibold text-walnut-900 transition-colors duration-300 hover:bg-[#f0b456]"
        >
          {downloadIcon}
          Télécharger le CV
        </a>
      </div>

      <hr className="mx-6 border-brass/40" />

      <nav className="flex flex-col py-4" aria-label="Navigation principale">
        {navLinks.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-4 px-6 py-3 text-sm transition-colors duration-300 ${
                active
                  ? "bg-green-700 text-parchment"
                  : "text-smoke hover:bg-green-700/50 hover:text-parchment"
              }`}
            >
              {l.icon}
              {l.label}
            </Link>
          );
        })}
      </nav>

      <footer className="mt-auto px-6 py-5 text-sm text-smoke">
        © {new Date().getFullYear()} Luca Pourceau
      </footer>
    </aside>
  );
}
