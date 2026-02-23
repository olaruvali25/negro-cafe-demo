export type Locale = "ro" | "en";

export type MediaType = "image" | "video";

export type NavLink = {
  id: string;
  label: string;
};

export type GalleryItem = {
  title: Record<Locale, string>;
  alt: Record<Locale, string>;
  image: string;
  mediaType: MediaType;
  poster?: string;
  layout: string;
  depth: string;
};

export type EventItem = {
  title: Record<Locale, string>;
  date: string;
  note: Record<Locale, string>;
  cta: Record<Locale, string>;
  image: string;
};

export type ExperienceItem = {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
  mediaType: MediaType;
  poster?: string;
};

export const brandAssets = {
  logo: "/media/logo.jpg",
  heroVideo: "/media/hero-video.mp4",
  heroPoster: "/media/gallery-bar-details.jpg",
};

export const navLinks: Record<Locale, NavLink[]> = {
  ro: [
    { id: "about", label: "Despre" },
    { id: "cocktails", label: "Meniu Signature" },
    { id: "gallery", label: "Galerie" },
    { id: "events", label: "Evenimente" },
    { id: "reservation", label: "Rezervari" },
    { id: "contact", label: "Contact" },
  ],
  en: [
    { id: "about", label: "About" },
    { id: "cocktails", label: "Signature Menu" },
    { id: "gallery", label: "Gallery" },
    { id: "events", label: "Events" },
    { id: "reservation", label: "Reservations" },
    { id: "contact", label: "Contact" },
  ],
};

export const heroCopy = {
  ro: {
    title: "Luxury Nights. Signature Cocktails. Pure Vibe.",
    subtitle:
      "Cafe & Lounge premium in Targu Mures. Cocktailuri signature, evenimente exclusiviste si o atmosfera care defineste orasul.",
    ctaPrimary: "Rezerva masa",
    ctaSecondary: "Vezi evenimentele",
    videoLabel: "Hero Video",
    scrollHint: "Scroll pentru experienta",
  },
  en: {
    title: "Luxury Nights. Signature Cocktails. Pure Vibe.",
    subtitle:
      "Premium cafe & lounge in Targu Mures. Signature cocktails, exclusive events, and an atmosphere that defines the city.",
    ctaPrimary: "Book a table",
    ctaSecondary: "View events",
    videoLabel: "Hero Video",
    scrollHint: "Scroll for the experience",
  },
};

export const aboutCopy = {
  ro: {
    eyebrow: "DESPRE NEGRO CAFE & LOUNGE",
    heading: "Cafe & Lounge premium în Târgu Mureș cu energie urbană și identitate rafinată",
    body:
      "Negro Cafe & Lounge redefinește experiența de bar în Târgu Mureș printr-un concept lounge premium, cocktailuri signature și un ambient sofisticat. Situat în inima orașului, este locul ideal pentru seri elegante, evenimente private și întâlniri memorabile.",
    callout: "Rezerva o masa pentru momente memorabile.",
  },
  en: {
    eyebrow: "About Negro Cafe & Lounge",
    heading: "A refined cafe lounge in Targu Mures with urban identity",
    body:
      "Negro Cafe & Lounge raises the standard for nightlife in Targu Mures with signature mixology, polished service, and an atmosphere built for elevated social nights.",
    callout: "Reserve your table for a memorable evening.",
  },
};

export const cocktailCategories = [
  {
    key: "signature",
    title: { ro: "Signature Cocktails", en: "Signature Cocktails" },
    description: {
      ro: "Retete originale, note senzoriale si plating de scena.",
      en: "Original recipes, sensory notes, and theatrical plating.",
    },
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "classics",
    title: { ro: "Classics", en: "Classics" },
    description: {
      ro: "Negroni, Old Fashioned, Espresso Martini executate impecabil.",
      en: "Negroni, Old Fashioned, Espresso Martini, executed perfectly.",
    },
    image:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "wine",
    title: { ro: "Wine Selection", en: "Wine Selection" },
    description: {
      ro: "Etichete atent selectate pentru pairing elegant.",
      en: "Curated labels selected for elegant pairing.",
    },
    image:
      "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "coffee",
    title: { ro: "Specialty Coffee", en: "Specialty Coffee" },
    description: {
      ro: "Cafea de origine, extractii precise, aroma memorabila.",
      en: "Single-origin coffee, precise extraction, memorable aroma.",
    },
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export const galleryItems: GalleryItem[] = [
  {
    title: { ro: "Lounge exterior", en: "Exterior lounge" },
    alt: {
      ro: "Exterior elegant Negro Cafe & Lounge in format vertical",
      en: "Exterior lounge in vertical format",
    },
    image: "/media/gallery-first-card.mp4",
    mediaType: "video",
    poster: "/media/gallery-cocktail-artistry.jpg",
    layout: "col-span-1 row-span-5 md:col-span-2 md:row-span-6",
    depth: "md:-translate-y-4",
  },
  {
    title: { ro: "Cocktail artistry", en: "Cocktail artistry" },
    alt: {
      ro: "Cocktail premium servit cu accent de lumina aurie",
      en: "Premium cocktail with warm golden lighting",
    },
    image: "/media/gallery-cocktail-artistry.jpg",
    mediaType: "image",
    layout: "col-span-1 row-span-5 md:col-span-2 md:row-span-6",
    depth: "md:translate-y-8",
  },
  {
    title: { ro: "Detalii de bar", en: "Bar details" },
    alt: {
      ro: "Detalii de bar premium pentru lounge Targu Mures",
      en: "Premium bar details for a lounge experience",
    },
    image: "/media/gallery-bar-details.jpg",
    mediaType: "image",
    layout: "col-span-2 row-span-4 md:col-span-2 md:row-span-4",
    depth: "md:-translate-y-10",
  },
  {
    title: { ro: "Cafea si momente linistite", en: "Coffee & slow moments" },
    alt: {
      ro: "Cafea si momente linistite",
      en: "Coffee & slow moments",
    },
    image: "/media/gallery-glow-texture.jpg",
    mediaType: "image",
    layout: "col-span-1 row-span-5 md:col-span-1 md:row-span-6",
    depth: "md:translate-y-4",
  },
  {
    title: { ro: "Signature pour", en: "Signature pour" },
    alt: {
      ro: "Bartender pregatind cocktail signature la Negro",
      en: "Bartender crafting a signature cocktail at Negro",
    },
    image: "/media/gallery-signature-pour.mp4",
    mediaType: "video",
    poster: "/media/gallery-bar-details.jpg",
    layout: "col-span-1 row-span-5 md:col-span-3 md:row-span-6",
    depth: "md:translate-y-6",
  },
  {
    title: { ro: "Social nights", en: "Social nights" },
    alt: {
      ro: "Public elegant la evenimente Targu Mures",
      en: "Elegant crowd at Targu Mures events",
    },
    image: "/media/gallery-social-nights.jpg",
    mediaType: "image",
    layout: "col-span-2 row-span-4 md:col-span-3 md:row-span-4",
    depth: "md:-translate-y-2",
  },
];

export const events: EventItem[] = [
  {
    title: { ro: "Afro House Day Party", en: "Afro House Day Party" },
    date: "13 Martie",
    note: {
      ro: "Sunset rhythm, cocktail bar Targu Mures edition.",
      en: "Sunset rhythm, Targu Mures cocktail bar edition.",
    },
    cta: { ro: "Solicita invitatie", en: "Request invite" },
    image: "/media/event-1.jpg",
  },
  {
    title: { ro: "Valentines Dinner", en: "Valentine's Dinner" },
    date: "14 Februarie",
    note: {
      ro: "Fine dining lounge premium Targu Mures.",
      en: "Fine dining in a premium Targu Mures lounge.",
    },
    cta: { ro: "Vezi meniul", en: "View menu" },
    image: "/media/event-2.jpg",
  },
  {
    title: { ro: "Coffee Beats", en: "Coffee Beats" },
    date: "21 Februarie",
    note: {
      ro: "Specialty coffee, house grooves, social mornings.",
      en: "Specialty coffee, house grooves, social mornings.",
    },
    cta: { ro: "Rezerva loc", en: "Book spot" },
    image: "/media/event-3.jpg",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "atmosphere",
    title: { ro: "Food pairing", en: "Food pairing" },
    description: {
      ro: "Gustări și preparate perfecte pentru o seară lungă, de la share plates la comfort food.",
      en: "Perfect pairings for a long evening — from share plates to comfort food.",
    },
    image: "/media/experience-1-replacement.jpg",
    mediaType: "image",
  },
  {
    id: "private-events",
    title: { ro: "Diversitate asiatică, execuție premium", en: "Diverse Asian cuisine, premium execution" },
    description: {
      ro: "De la sushi proaspăt și reinterpretări moderne până la selecții de whiskey japonez, meniul nostru aduce diversitate internațională.",
      en: "From sushi chef's interpretation to whiskey selections, our menu offers international diversity.",
    },
    image: "/media/experience-2.jpg",
    mediaType: "image",
  },
  {
    id: "terrace",
    title: { ro: "Island Cocktails,vibe de vara tot anul", en: "Island Cocktails, Summer All Year Round" },
    description: {
      ro: "Fructe fresh, combinații exotice și acel „summer mood” care transformă orice seară într-o mini-evadare.",
      en: "Fresh fruits, exotic combinations and that „summer mood” that transforms any evening into a mini-retreat.",
    },
    image: "/media/experience-3.jpg",
    mediaType: "image",
  },
];

export const reservationCopy = {
  ro: {
    heading: "Rezervare privata",
    subtitle:
      "Rezervare bar Targu Mures pentru seri elegante, intalniri speciale si evenimente Targu Mures.",
    fields: {
      name: "Nume",
      phone: "Telefon",
      email: "Email",
      date: "Data",
      guests: "Numar persoane",
      message: "Mesaj",
    },
    cta: "Trimite cererea",
  },
  en: {
    heading: "Private reservation",
    subtitle:
      "Reserve your table for elegant evenings, special meetings, and premium events in Targu Mures.",
    fields: {
      name: "Name",
      phone: "Phone",
      email: "Email",
      date: "Date",
      guests: "Number of guests",
      message: "Message",
    },
    cta: "Send request",
  },
};

export const contactCopy = {
  ro: {
    heading: "Locatie & Contact",
    mapLabel: "Google Maps placeholder",
    addressLabel: "Adresa",
    address: "Piața Teatrului 7, 540046 Târgu Mureș",
    phoneLabel: "Telefon",
    phone: "0756122020",
    emailLabel: "Email",
    email: "rezervari@negrocafe.ro",
    hoursLabel: "Program",
    hours:
      "Luni - Joi: 08:00 - 00:00\nVineri: 08:00 - 01:00\nSâmbătă: 09:00 - 01:00\nDuminică: 08:00 - 01:00",
    instagram: "Instagram @negrocafelounge",
  },
  en: {
    heading: "Location & Contact",
    mapLabel: "Google Maps placeholder",
    addressLabel: "Address",
    address: "Piața Teatrului 7, 540046 Târgu Mureș",
    phoneLabel: "Phone",
    phone: "0756122020",
    emailLabel: "Email",
    email: "bookings@negrocafe.ro",
    hoursLabel: "Opening hours",
    hours:
      "Mon - Thu: 08:00 - 00:00\nFriday: 08:00 - 01:00\nSaturday: 09:00 - 01:00\nSunday: 08:00 - 01:00",
    instagram: "Instagram @negrocafelounge",
  },
};

export const footerCopy = {
  ro: "Negro Cafe & Lounge | bar Targu Mures, cocktail bar Targu Mures, evenimente exclusiviste",
  en: "Negro Cafe & Lounge | premium bar and cocktail lounge in Targu Mures",
};
