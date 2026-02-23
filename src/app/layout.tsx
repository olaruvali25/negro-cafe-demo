import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://negrocafe.ro"),
  title: "Negro Cafe & Lounge Targu Mures | Bar Premium & Cocktail Experience",
  description:
    "Negro Cafe & Lounge este un cocktail bar si cafe lounge premium in Targu Mures. Descopera evenimente exclusiviste, cocktailuri signature si rezervari private.",
  keywords: [
    "bar Targu Mures",
    "cocktail bar Targu Mures",
    "lounge Targu Mures",
    "cafe lounge premium",
    "evenimente Targu Mures",
    "rezervare bar Targu Mures",
  ],
  openGraph: {
    title: "Negro Cafe & Lounge Targu Mures",
    description:
      "Luxury nights, signature cocktails, and premium events in the refined nightlife destination of Targu Mures.",
    type: "website",
    locale: "ro_RO",
    url: "https://negrocafe.ro",
    siteName: "Negro Cafe & Lounge",
    images: [
      {
        url: "https://negrocafe.ro/media/gallery-bar-details.jpg",
        width: 1600,
        height: 900,
        alt: "Negro Cafe & Lounge premium interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Negro Cafe & Lounge Targu Mures",
    description:
      "Premium cocktail bar and cafe lounge in Targu Mures with signature nights and curated events.",
    images: ["https://negrocafe.ro/media/gallery-bar-details.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
