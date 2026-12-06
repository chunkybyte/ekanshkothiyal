import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://ekanshkothiyal.com";
const SITE_TITLE = "Ekansh Kothiyal — Conversion & UX Consultant";
const SITE_DESCRIPTION =
  "I don't optimise pages. I rewrite the story your site tells — so the right visitor feels understood, and the right decision feels obvious.";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spline-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Ekansh Kothiyal",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Conversion Consultant",
    "UX Consultant",
    "Conversion Rate Optimisation",
    "Website Strategy",
    "Generative Engine Optimisation",
    "GEO",
    "Ekansh Kothiyal",
    "Dehradun",
  ],
  authors: [{ name: "Ekansh Kothiyal", url: SITE_URL }],
  creator: "Ekansh Kothiyal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Ekansh Kothiyal",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ekansh Kothiyal",
      url: SITE_URL,
      image: `${SITE_URL}/assets/ek-portrait.jpg`,
      email: "mailto:ekothiyal+hello@gmail.com",
      jobTitle: "Conversion & UX Consultant",
      description: SITE_DESCRIPTION,
      sameAs: ["https://ekanshkothiyal.medium.com"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Conversion Rate Optimisation",
        "UX Design",
        "Website Strategy",
        "Generative Engine Optimisation",
        "Web Architecture",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Ekansh Kothiyal — Conversion & UX Consultancy",
      url: SITE_URL,
      email: "mailto:ekothiyal+hello@gmail.com",
      description: SITE_DESCRIPTION,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ekansh Kothiyal",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

const splashPrePaintScript = `(function(){try{if(sessionStorage.getItem('ek_splash_seen')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.splashSeen='1';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hankenGrotesk.variable} ${splineSansMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashPrePaintScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
