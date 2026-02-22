import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://petricorwellness.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Petricor Wellness | Quality Pharmaceutical Products - Committed to Health",
    template: "%s | Petricor Wellness",
  },
  description:
    "Petricor Wellness is a trusted pharmaceutical company offering high-quality tablets, capsules & healthcare products. WHO-GMP certified. Committed to Health.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icon-192.png",
    shortcut: "/favicon.ico",
  },
  keywords: [
    "Petricor Wellness",
    "pharmaceutical company",
    "pharma products",
    "healthcare tablets",
    "medicine manufacturer",
    "WHO-GMP certified pharma",
    "PetriCobal",
    "Petricalm",
    "PETRIGABA",
    "TELPET",
    "pharmaceutical distributor India",
    "quality healthcare products",
    "tablet manufacturer",
    "pharma PCD franchise",
  ],
  authors: [{ name: "Petricor Wellness" }],
  creator: "Petricor Wellness",
  publisher: "Petricor Wellness",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Petricor Wellness",
    title: "Petricor Wellness | Quality Pharmaceutical Products",
    description:
      "Trusted pharmaceutical company offering high-quality tablets & healthcare products. WHO-GMP certified. Committed to Health.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Petricor Wellness - Committed to Health",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petricor Wellness | Quality Pharmaceutical Products",
    description:
      "Trusted pharmaceutical company offering high-quality tablets & healthcare products. WHO-GMP certified.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // google: "your-google-verification-code",  // Add later
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Petricor Wellness",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
      description:
        "Trusted pharmaceutical company offering high-quality tablets & healthcare products. WHO-GMP certified.",
      contactPoint: {
        "@type": "ContactPoint",
        email: "petricorwellness@gmail.com",
        contactType: "customer service",
      },
      sameAs: ["https://wa.me/918769565487"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "A/P – Shingori, Tal – Shevgaon",
        addressLocality: "Ahmednagar",
        addressRegion: "Maharashtra",
        postalCode: "414502",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Petricor Wellness",
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/products?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${manrope.variable} font-[var(--font-display)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
