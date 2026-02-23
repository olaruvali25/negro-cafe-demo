"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  aboutCopy,
  brandAssets,
  cocktailCategories,
  contactCopy,
  events,
  experiences,
  footerCopy,
  galleryItems,
  heroCopy,
  reservationCopy,
  type Locale,
} from "@/lib/content";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { SectionReveal } from "@/components/ui/section-reveal";

type LocaleProp = {
  locale: Locale;
};

export function HeroSection({ locale }: LocaleProp) {
  const copy = heroCopy[locale];

  return (
    <section id="hero" className="relative flex min-h-screen items-end overflow-hidden pt-28">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={brandAssets.heroPoster}
      >
        <source src={brandAssets.heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(183,146,90,0.26),transparent_38%),linear-gradient(180deg,rgba(7,6,10,0.18)_0%,rgba(7,6,10,0.88)_68%,#07060a_100%)]" />
      <div className="gold-dust absolute inset-0 opacity-45" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 md:px-8 md:pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <LuxuryButton href="#reservation" label={copy.ctaPrimary} />
            <LuxuryButton href="#events" label={copy.ctaSecondary} variant="outline" />
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}

export function AboutSection({ locale }: LocaleProp) {
  const copy = aboutCopy[locale];

  return (
    <section id="about" className="section-shell">
      <SectionReveal>
        <p className="section-eyebrow">{copy.eyebrow}</p>
        <h2 className="font-display text-3xl leading-tight text-[var(--soft-white)] md:text-5xl">
          {copy.heading}
        </h2>
      </SectionReveal>
      <SectionReveal delay={0.15} className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <p className="text-sm leading-relaxed text-[var(--soft-white)]/82 md:text-base">{copy.body}</p>
        <div className="rounded-3xl border border-[var(--gold-soft)]/30 bg-[linear-gradient(145deg,rgba(26,19,39,0.95)_0%,rgba(11,9,16,0.95)_100%)] p-6">
          <p className="font-display text-xl text-[var(--gold)]">{copy.callout}</p>
        </div>
      </SectionReveal>
    </section>
  );
}

export function CocktailsSection({ locale }: LocaleProp) {
  return (
    <section id="cocktails" className="section-shell">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "Meniu Signature" : "Signature Menu"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">
          {locale === "ro"
            ? "Cocktail bar Târgu Mureș cu selecție construită pe identitate"
            : "A cocktail selection crafted with identity"}
        </h2>
      </SectionReveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cocktailCategories.map((category, index) => (
          <SectionReveal
            key={category.key}
            delay={index * 0.07}
            className="group relative overflow-hidden rounded-[1.5rem] border border-white/10"
          >
            <Image
              src={category.image}
              alt={`${category.title[locale]} selection`}
              width={900}
              height={900}
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-80"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,13,0.18)_20%,rgba(10,8,13,0.9)_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-display text-2xl text-[var(--gold)]">{category.title[locale]}</h3>
              <p className="mt-1 text-xs text-[var(--soft-white)]/78 md:text-sm">{category.description[locale]}</p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

export function GallerySection({ locale }: LocaleProp) {
  return (
    <section id="gallery" className="section-shell overflow-hidden">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "Galerie" : "Gallery"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">
          {locale === "ro" ? "Momente care definesc serile la Negro Cafe & Lounge" : "Moments that define the nights at Negro Cafe & Lounge"}
        </h2>
      </SectionReveal>

      <motion.div
        className="mt-10 grid auto-rows-[80px] grid-cols-2 gap-3 md:auto-rows-[90px] md:grid-cols-6 md:gap-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.09 },
          },
        }}
      >
        {galleryItems.map((item) => (
          <motion.article
            key={`${item.title.ro}-${item.image}`}
            variants={{
              hidden: { opacity: 0, scale: 0.96, y: 30 },
              show: { opacity: 1, scale: 1, y: 0 },
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`${item.layout} ${item.depth} group relative overflow-hidden rounded-[1.4rem] shadow-[0_16px_30px_rgba(0,0,0,0.35)] md:rounded-[1.8rem]`}
          >
            {item.mediaType === "video" ? (
              <video
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster={item.poster}
              >
                <source src={item.image} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={item.image}
                alt={item.alt[locale]}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,13,0.1)_35%,rgba(8,6,13,0.88)_100%)] transition duration-500 group-hover:bg-[linear-gradient(180deg,rgba(8,6,13,0.3)_15%,rgba(8,6,13,0.9)_100%)]" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="mb-2 inline-block h-px w-10 bg-[var(--gold)]/80" />
              <p className="font-display text-xl text-[var(--soft-white)] md:text-2xl">{item.title[locale]}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export function EventsSection({ locale }: LocaleProp) {
  return (
    <section id="events" className="section-shell">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "Upcoming Events" : "Upcoming Events"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">
          {locale === "ro" ? "Evenimente Târgu Mureș, prezentate ca luxury posters" : "Events revealed like luxury posters"}
        </h2>
      </SectionReveal>

      <div className="mt-10 space-y-6">
        {events.map((event, index) => (
          <SectionReveal
            key={`${event.title.ro}-${event.date}`}
            delay={index * 0.1}
            className="group relative isolate overflow-hidden rounded-[2rem] border border-white/10"
          >
            <Image
              src={event.image}
              alt={`${event.title[locale]} event poster`}
              width={1800}
              height={800}
              className="h-[21rem] w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-[25rem]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,6,13,0.95)_8%,rgba(8,6,13,0.72)_42%,rgba(8,6,13,0.83)_100%)]" />
            <div className="absolute inset-0 backdrop-blur-[1.5px]" />

            <div className="absolute inset-0 flex flex-col justify-between p-6 md:flex-row md:items-end md:p-10">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.23em] text-[var(--gold)]">{event.date}</p>
                <h3 className="mt-3 font-display text-3xl text-[var(--soft-white)] md:text-5xl">{event.title[locale]}</h3>
                <p className="mt-3 max-w-xl text-sm text-[var(--soft-white)]/80 md:text-base">{event.note[locale]}</p>
              </div>
              <motion.a
                href="#reservation"
                whileHover={{ y: -2, boxShadow: "0 0 26px rgba(183, 146, 90, 0.3)" }}
                transition={{ duration: 0.35 }}
                className="mt-6 inline-flex w-fit items-center rounded-full border border-[var(--gold-soft)]/60 bg-black/50 px-5 py-2 text-xs uppercase tracking-[0.17em] text-[var(--soft-white)] md:mt-0"
              >
                {event.cta[locale]}
              </motion.a>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection({ locale }: LocaleProp) {
  return (
    <section className="section-shell">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "The Experience" : "The Experience"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">
          {locale === "ro" ? "Straturi de atmosferă, servicii și energie premium" : "Layered atmosphere, service, and premium energy"}
        </h2>
      </SectionReveal>

      <div className="mt-10 space-y-6">
        {experiences.map((experience, index) => (
          <SectionReveal key={experience.id} delay={index * 0.08}>
            <article className="grid overflow-hidden rounded-[1.8rem] border border-white/10 bg-[rgba(10,8,14,0.78)] md:grid-cols-2">
              <div className={`relative min-h-72 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                {experience.mediaType === "video" ? (
                  <video
                    className="h-full w-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster={experience.poster}
                  >
                    <source src={experience.image} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={experience.image}
                    alt={`${experience.title[locale]} at Negro`}
                    fill
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.44)_100%)]" />
              </div>
              <div className={`flex items-center p-7 md:p-10 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div>
                  <h3 className="font-display text-3xl text-[var(--gold)]">{experience.title[locale]}</h3>
                  <p className="mt-3 max-w-md text-sm text-[var(--soft-white)]/82 md:text-base">
                    {experience.description[locale]}
                  </p>
                  <span className="mt-6 inline-block h-px w-16 bg-[var(--gold)]/80" />
                </div>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

export function ReservationSection({ locale }: LocaleProp) {
  const copy = reservationCopy[locale];

  return (
    <section id="reservation" className="section-shell">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "Rezervări" : "Reservations"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">{copy.heading}</h2>
        <p className="mt-4 max-w-2xl text-sm text-[var(--soft-white)]/80 md:text-base">{copy.subtitle}</p>
      </SectionReveal>

      <SectionReveal delay={0.1} className="mt-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(150deg,rgba(23,16,34,0.84)_0%,rgba(9,7,12,0.94)_100%)] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.42)] md:p-8">
        <form className="grid gap-4 md:grid-cols-2">
          <Field label={copy.fields.name} type="text" />
          <Field label={copy.fields.phone} type="tel" />
          <Field label={copy.fields.email} type="email" />
          <Field label={copy.fields.date} type="date" />
          <Field label={copy.fields.guests} type="number" />
          <label className="text-xs uppercase tracking-[0.17em] text-[var(--soft-white)]/75 md:col-span-2">
            {copy.fields.message}
            <textarea
              className="mt-2 h-36 w-full rounded-2xl border border-white/15 bg-black/45 px-4 py-3 text-sm text-[var(--soft-white)] outline-none transition focus:border-[var(--gold)] focus:shadow-[0_0_0_1px_rgba(183,146,90,0.42)]"
            />
          </label>
          <div className="md:col-span-2">
            <motion.button
              type="button"
              whileHover={{
                y: -2,
                boxShadow: "0 0 32px rgba(183, 146, 90, 0.34)",
              }}
              transition={{ duration: 0.4 }}
              className="rounded-full border border-[var(--gold-soft)]/55 bg-[linear-gradient(135deg,var(--gold-highlight)_0%,var(--gold)_42%,var(--gold-deep)_100%)] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#16120d]"
            >
              {copy.cta}
            </motion.button>
          </div>
        </form>
      </SectionReveal>
    </section>
  );
}

export function ContactSection({ locale }: LocaleProp) {
  const copy = contactCopy[locale];

  return (
    <section id="contact" className="section-shell pb-24">
      <SectionReveal>
        <p className="section-eyebrow">{locale === "ro" ? "Contact" : "Contact"}</p>
        <h2 className="font-display text-3xl text-[var(--soft-white)] md:text-5xl">{copy.heading}</h2>
      </SectionReveal>

      <SectionReveal delay={0.12} className="mt-8 grid overflow-hidden rounded-[2rem] border border-white/10 bg-black/35 md:grid-cols-2">
        <div className="relative min-h-[20rem] border-b border-white/10 md:border-b-0 md:border-r">
          <Image
            src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=80"
            alt="Târgu Mureș city center map area"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,12,0.36)_0%,rgba(8,6,12,0.84)_100%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full border border-[var(--gold-soft)]/60 bg-black/45 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
              {copy.mapLabel}
            </span>
          </div>
        </div>
        <div className="space-y-4 p-6 md:p-8">
          <ContactRow label={copy.addressLabel} value={copy.address} />
          <ContactRow label={copy.phoneLabel} value={copy.phone} />
          <ContactRow label={copy.emailLabel} value={copy.email} />
          <ContactRow label={copy.hoursLabel} value={copy.hours} />
          <ContactRow label="Instagram" value={copy.instagram} />
        </div>
      </SectionReveal>
    </section>
  );
}

export function FooterSection({ locale }: LocaleProp) {
  return (
    <footer className="border-t border-white/10 bg-black/50 px-4 py-8 text-center text-xs uppercase tracking-[0.14em] text-[var(--soft-white)]/62 md:px-8">
      {footerCopy[locale]}
    </footer>
  );
}

function Field({ label, type }: { label: string; type: string }) {
  return (
    <label className="text-xs uppercase tracking-[0.17em] text-[var(--soft-white)]/75">
      {label}
      <input
        type={type}
        className="mt-2 h-12 w-full rounded-full border border-white/15 bg-black/45 px-4 text-sm text-[var(--soft-white)] outline-none transition focus:border-[var(--gold)] focus:shadow-[0_0_0_1px_rgba(183,146,90,0.42)]"
      />
    </label>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]">{label}</p>
      <p className="mt-1 whitespace-pre-line text-sm text-[var(--soft-white)]/82 md:text-base">{value}</p>
    </div>
  );
}
