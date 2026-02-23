"use client";

import { useEffect, useMemo, useState } from "react";
import { navLinks, type Locale } from "@/lib/content";
import { Navbar } from "@/components/site/navbar";
import {
  AboutSection,
  CocktailsSection,
  ContactSection,
  EventsSection,
  ExperienceSection,
  FooterSection,
  GallerySection,
  HeroSection,
  ReservationSection,
} from "@/components/site/sections";

export function Homepage() {
  const [locale, setLocale] = useState<Locale>("ro");
  const [activeSection, setActiveSection] = useState<string>("about");

  const links = useMemo(() => navLinks[locale], [locale]);

  useEffect(() => {
    const ids = ["about", "cocktails", "gallery", "events", "reservation", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.2,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden bg-[var(--night-black)] text-[var(--soft-white)]">
      <Navbar locale={locale} links={links} activeSection={activeSection} onLocaleChange={setLocale} />
      <main>
        <HeroSection locale={locale} />
        <AboutSection locale={locale} />
        <CocktailsSection locale={locale} />
        <GallerySection locale={locale} />
        <EventsSection locale={locale} />
        <ExperienceSection locale={locale} />
        <ReservationSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <FooterSection locale={locale} />
    </div>
  );
}
