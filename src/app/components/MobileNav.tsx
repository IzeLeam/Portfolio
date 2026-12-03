"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, downloadIcon, CV_URL } from "./navLinks";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      <header className="wood fixed inset-x-0 top-0 z-50 border-b border-line px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/pfp.png"
              alt="Luca Pourceau"
              width={80}
              height={80}
              className="h-10 w-10 rounded-full border border-line object-cover grayscale-[15%]"
            />
            <div>
              <p className="font-serif text-lg leading-tight">Luca Pourceau</p>
              <p className="text-xs text-smoke">Cybersécurité & Développement</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center text-ivory"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <span className="flex w-6 flex-col justify-center">
              <span className={`block h-px w-6 bg-current transition-transform duration-300 ${isOpen ? "translate-y-[3.5px] rotate-45" : "mb-1.5"}`} />
              <span className={`block h-px w-6 bg-current transition-transform duration-300 ${isOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/70 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease }}
              className="wood fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line pt-20 lg:hidden"
              aria-label="Navigation principale"
            >
              <ul className="flex-1 py-4">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-4 border-l-2 px-6 py-3.5 transition-colors duration-300 ${
                          active ? "border-claret bg-black/15 text-ivory" : "border-transparent text-smoke hover:text-ivory"
                        }`}
                      >
                        {link.icon}
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-line p-5">
                <a
                  href={CV_URL}
                  download
                  className="flex w-full items-center justify-center gap-2 bg-wine px-4 py-3 text-sm text-ivory transition-colors duration-300 hover:bg-[#7f2234]"
                >
                  {downloadIcon}
                  Télécharger le CV
                </a>
                <p className="mt-4 text-xs text-smoke">© {new Date().getFullYear()} Luca Pourceau</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <div className="h-[68px] lg:hidden" />
    </>
  );
}
