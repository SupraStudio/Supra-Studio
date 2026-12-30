import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suprastudio.fr"),
  title: "Architecte d'intérieur à Paris & paysagiste | Supra Studio",
  description:
    "Architecte d'intérieur et paysagiste à Paris : conception, plans et suivi de chantier pour votre appartement ou votre maison. Duo franco-italien.",
  keywords: [
    "architecte d'intérieur Paris",
    "paysagiste Paris",
    "rénovation appartement Paris",
    "architecture paysagère",
    "aménagement intérieur sur-mesure",
  ],
  openGraph: {
    title: "Architecte d'intérieur à Paris & paysagiste | Supra Studio",
    description:
      "Architecte d'intérieur et paysagiste à Paris : conception, plans et suivi de chantier pour votre appartement ou votre maison. Duo franco-italien.",
    url: "https://www.suprastudio.fr",
    siteName: "Supra Studio",
    locale: "fr_FR",
    type: "website",
    images: ["/assets/images/maison-kleber-bordeaux-salon-escalier.jpg"],
  },
  alternates: {
    canonical: "https://www.suprastudio.fr",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Supra Studio",
  image: "https://www.suprastudio.fr/assets/images/maison-kleber-bordeaux-salon-escalier.jpg",
  "@id": "https://www.suprastudio.fr",
  url: "https://www.suprastudio.fr",
  email: "contact@suprastudio.fr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14 rue des Fonds Verts",
    postalCode: "75012",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  areaServed: ["Paris", "Bordeaux", "Rome"],
  founder: [
    {
      "@type": "Person",
      "@id": "https://www.suprastudio.fr/#beatrice-congiu",
      name: "Beatrice Congiu",
      jobTitle: "Architecte HMONP",
      alumniOf: { "@type": "CollegeOrUniversity", name: "Sapienza Università di Roma" },
      url: "https://www.suprastudio.fr/studio",
      sameAs: ["https://www.linkedin.com/in/beatrice-congiu-550757172/"],
      worksFor: { "@id": "https://www.suprastudio.fr" },
    },
    {
      "@type": "Person",
      "@id": "https://www.suprastudio.fr/#paul-cohen",
      name: "Paul Cohen",
      jobTitle: "Architecte d'intérieur et paysagiste",
      url: "https://www.suprastudio.fr/studio",
      sameAs: ["https://www.linkedin.com/in/paul-cohen-supra/"],
      worksFor: { "@id": "https://www.suprastudio.fr" },
    },
  ],
  sameAs: [
    "https://www.instagram.com/suprastudio__/",
    "https://www.linkedin.com/company/suprastudio0/",
    "https://fr.pinterest.com/suprastudio_/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="fr">
      <head>
        {/* Consent Mode v2 : tout est refusé par défaut, avant toute balise Google.
            Le bandeau cookies passe ces signaux à « accordé » si le visiteur accepte. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});",
          }}
        />
        {/* Polices auto-hébergées : on précharge celles du premier écran (texte courant et titres). */}
        <link rel="preload" href="/assets/fonts/Roboto-300.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/PPRadioGrotesk-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <CookieConsent gaId={gaId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
