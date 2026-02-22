import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us - WHO-GMP Certified Pharmaceutical Company",
  description:
    "Learn about Petricor Wellness, a WHO-GMP certified pharmaceutical company pioneering healthcare innovation with 10+ years of experience, 30+ products, and trusted by 5M+ patients across India.",
  keywords: [
    "Petricor Wellness",
    "about Petricor Wellness",
    "pharmaceutical company India",
    "WHO-GMP certified pharma",
    "healthcare company Maharashtra",
    "pharma manufacturer Ahmednagar",
  ],
  openGraph: {
    title: "About Petricor Wellness | WHO-GMP Certified Pharma",
    description:
      "Pioneering healthcare innovation with quality pharmaceutical solutions. 10+ years, 30+ products, trusted by healthcare professionals.",
    url: "https://petricorwellness.com/about",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "About Petricor Wellness",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Petricor Wellness",
    description:
      "WHO-GMP certified pharmaceutical company with 10+ years of healthcare innovation.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://petricorwellness.com/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
