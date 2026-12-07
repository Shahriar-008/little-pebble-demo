import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/MotionPrimitives";
import { LOCATIONS, SITE } from "@/lib/data";

const display = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const sans = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Little Pebbles | Japanese-French Patisserie & Cafe in Toronto", template: "%s | Little Pebbles Toronto" },
  description:
    "Japanese-French patisserie, Montreal bagels and a board games cafe across three Toronto locations. Order direct for same-day pickup, delivery or 24-hour custom cakes.",
  icons: { icon: "/images/real/favicon.ico" },
  openGraph: { type: "website", siteName: "Little Pebbles", images: ["https://little-pebbles.com/images/real/gallery-croissant-box.jpg"] },
};

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: "Little Pebbles",
      url: SITE.url,
      logo: `${SITE.url}/images/real/logo.jpg`,
      email: SITE.email,
      sameAs: [SITE.instagram, SITE.facebook, SITE.tiktok],
      contactPoint: LOCATIONS.map((l) => ({ "@type": "ContactPoint", telephone: l.tel, contactType: "customer service", areaServed: "CA", name: l.short })),
    },
    ...LOCATIONS.map((l) => ({
      "@type": l.schemaType,
      "@id": `${SITE.url}/locations/${l.slug}#place`,
      name: l.name,
      parentOrganization: { "@id": `${SITE.url}/#org` },
      url: `${SITE.url}/locations/${l.slug}`,
      image: `${SITE.url}${l.image}`,
      telephone: l.tel,
      servesCuisine: ["Japanese", "French", "Bakery"],
      priceRange: "$$",
      address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: "Toronto", addressRegion: "ON", postalCode: l.postal, addressCountry: "CA" },
      geo: { "@type": "GeoCoordinates", latitude: l.geo[0], longitude: l.geo[1] },
      openingHoursSpecification: l.hours.map(([opens, closes], i) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${DAYS[i]}`, opens, closes })),
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-full bg-matcha px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionRoot>
          <CartProvider>
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </MotionRoot>
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30 opacity-[0.025]" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
