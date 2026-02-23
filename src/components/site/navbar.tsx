"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brandAssets, type Locale, type NavLink } from "@/lib/content";

type NavbarProps = {
  locale: Locale;
  links: NavLink[];
  activeSection: string;
  onLocaleChange: (locale: Locale) => void;
};

export function Navbar({
  locale,
  links,
  activeSection,
  onLocaleChange,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[1.2rem] border border-white/10 bg-[linear-gradient(120deg,rgba(12,10,17,0.9)_0%,rgba(10,8,14,0.75)_46%,rgba(26,18,34,0.82)_100%)] px-4 py-3 backdrop-blur-xl shadow-[0_15px_45px_rgba(0,0,0,0.35)] md:px-6">
        <a href="#hero" className="group flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-[var(--gold-soft)]/60 bg-black/40 md:h-10 md:w-10">
            <Image src={brandAssets.logo} alt="Negro Cafe logo" fill className="object-cover" />
          </span>
          <span>
            <p className="font-display text-lg leading-none text-[var(--soft-white)] md:text-xl">Negro</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.34em] text-[var(--gold)]/90 md:text-[10px]">
              Cafe & Lounge
            </p>
          </span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-2 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="group relative rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[var(--soft-white)]/85 transition-colors hover:text-[var(--soft-white)]"
            >
              {link.label}
              <AnimatePresence>
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-x-2 -bottom-0.5 h-px bg-[var(--gold)]"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-black/40 p-1">
            <button
              type="button"
              onClick={() => onLocaleChange("ro")}
              className={`rounded-full px-3 py-1 text-xs tracking-[0.14em] transition-colors ${
                locale === "ro"
                  ? "border border-[var(--gold-soft)]/55 bg-[linear-gradient(135deg,var(--gold-highlight)_0%,var(--gold)_45%,var(--gold-deep)_100%)] text-[#16120d]"
                  : "text-[var(--soft-white)]/75 hover:text-[var(--soft-white)]"
              }`}
              aria-label="Switch to Romanian"
            >
              RO
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              className={`rounded-full px-3 py-1 text-xs tracking-[0.14em] transition-colors ${
                locale === "en"
                  ? "border border-[var(--gold-soft)]/55 bg-[linear-gradient(135deg,var(--gold-highlight)_0%,var(--gold)_45%,var(--gold-deep)_100%)] text-[#16120d]"
                  : "text-[var(--soft-white)]/75 hover:text-[var(--soft-white)]"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-px w-4 bg-[var(--soft-white)]"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute h-px w-4 bg-[var(--soft-white)]"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-px w-4 bg-[var(--soft-white)]"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-40 bg-black/55 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-4 right-4 top-[4.75rem] z-50 rounded-[1.2rem] border border-white/15 bg-[linear-gradient(160deg,rgba(19,14,27,0.95)_0%,rgba(7,6,10,0.95)_100%)] p-4 shadow-[0_22px_45px_rgba(0,0,0,0.45)] md:hidden"
            >
              <div className="space-y-1">
                {links.map((link, index) => (
                  <motion.a
                    key={`mobile-${link.id}`}
                    href={`#${link.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: index * 0.03 }}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 text-xs uppercase tracking-[0.17em] text-[var(--soft-white)]/88 transition-colors hover:bg-white/5 hover:text-[var(--soft-white)]"
                  >
                    <span>{link.label}</span>
                    <span
                      className={`h-px w-8 transition-colors ${
                        activeSection === link.id ? "bg-[var(--gold)]" : "bg-[var(--soft-white)]/25"
                      }`}
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
