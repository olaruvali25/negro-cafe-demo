import { HomepageHydrationSafe } from "@/components/site/homepage-hydration-safe";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Negro Cafe & Lounge",
  image: "https://negrocafe.ro/media/gallery-bar-details.jpg",
  description:
    "Negro Cafe & Lounge este un cafe lounge premium si cocktail bar in Targu Mures, cu evenimente exclusiviste si rezervari private.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Piața Teatrului 7, 540046",
    addressLocality: "Târgu Mureș",
    addressCountry: "RO",
  },
  telephone: "0756122020",
  email: "rezervari@negrocafe.ro",
  servesCuisine: "Cocktails, Specialty Coffee, Wine",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "00:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Sunday"],
      opens: "08:00",
      closes: "01:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "01:00",
    },
  ],
  sameAs: ["https://instagram.com/negrocafelounge"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <HomepageHydrationSafe />
    </>
  );
}
