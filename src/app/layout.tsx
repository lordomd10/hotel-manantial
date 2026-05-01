import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const HOTEL_PROFILE = {
  // Confirmar dominio final antes del deploy a producción.
  siteUrl: "https://hotelmanantial.com",
  name: "Hotel Manantial",
  phone: "+573117039801",
  address: {
    streetAddress: "Vía Cachipay Km 6, Peña Negra",
    locality: "Cachipay",
    region: "Cundinamarca",
    country: "CO",
  },
  // Confirmar coordenadas exactas del perfil de Google Maps antes del deploy.
  geo: {
    latitude: "4.7167",
    longitude: "-74.4833",
  },
  socialLinks: [
    "https://www.instagram.com/hotelmanantial",
    "https://www.facebook.com/share/1GChKTQuAt/",
  ],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Hotel%20Manantial%20V%C3%ADa%20Cachipay%20Km%206%20Pe%C3%B1a%20Negra%20Cachipay%20Cundinamarca",
} as const;

const SITE_URL = HOTEL_PROFILE.siteUrl;

// C2 — Google Fonts self-hosted vía next/font (sin peticiones externas al navegador)
// Inter: sans-serif moderna, variable → un solo archivo, todas las pesanteces
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // se expone como CSS variable en <html>
  display: "swap",
});

// Cormorant Garamond: serif elegante de lujo, ideal para hotel boutique
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant", // se expone como CSS variable en <html>
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hotel Manantial | Hotel Campestre en Cachipay",
  description:
    "Hotel Manantial en Vía Cachipay Km 6, Peña Negra. Hotel campestre en Cachipay con glamping, habitaciones, apartamento, piscina, río y salón de eventos.",
  keywords: [
    "hotel en Cachipay",
    "hotel campestre en Cachipay",
    "glamping en Cundinamarca",
    "hotel con piscina en Cachipay",
    "hotel manantial",
    "hotel cachipay",
    "glamping cundinamarca",
    "hospedaje cachipay",
    "piscina cachipay",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Hotel Manantial | Hotel Campestre en Cachipay",
    description:
      "Glamping en Cundinamarca, habitaciones, piscina y naturaleza en Vía Cachipay Km 6, Peña Negra. Reserva por WhatsApp.",
    url: SITE_URL,
    siteName: "Hotel Manantial",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hotel Manantial – Vista principal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Manantial | Hotel Campestre en Cachipay",
    description:
      "Glamping en Cundinamarca, habitaciones, piscina y naturaleza en Vía Cachipay Km 6, Peña Negra.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Schema.org Hotel — Google Rich Results
const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: HOTEL_PROFILE.name,
  description:
    "Hotel campestre en Cachipay, Cundinamarca. Glamping, habitaciones, apartamento, piscina, río y salón de eventos.",
  url: SITE_URL,
  telephone: HOTEL_PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: HOTEL_PROFILE.address.streetAddress,
    addressLocality: HOTEL_PROFILE.address.locality,
    addressRegion: HOTEL_PROFILE.address.region,
    addressCountry: HOTEL_PROFILE.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: HOTEL_PROFILE.geo.latitude,
    longitude: HOTEL_PROFILE.geo.longitude,
  },
  hasMap: HOTEL_PROFILE.hasMap,
  sameAs: HOTEL_PROFILE.socialLinks,
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Piscina", value: true },
    { "@type": "LocationFeatureSpecification", name: "Glamping", value: true },
    { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parqueadero", value: true },
    { "@type": "LocationFeatureSpecification", name: "Salón de eventos", value: true },
    { "@type": "LocationFeatureSpecification", name: "Río natural", value: true },
  ],
  image: `${SITE_URL}/og-image.jpg`,
  priceRange: "$90.000 - $250.000 COP",
};

const hotelSchemaJson = JSON.stringify(hotelSchema).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // C2 — Aplica ambas variables CSS al elemento raíz
    // globals.css las referencia vía var(--font-inter) y var(--font-cormorant)
    <html
      lang="es"
      className={`${inter.variable} ${cormorant.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: hotelSchemaJson }}
        />
      </body>
    </html>
  );
}
