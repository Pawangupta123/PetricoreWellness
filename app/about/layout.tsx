import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - WHO-GMP Certified Pharmaceutical Company",
  description:
    "Learn about Petricor Wellness - a WHO-GMP certified pharmaceutical company with 10+ years of experience, 30+ products, and trusted by healthcare professionals across India.",
  openGraph: {
    title: "About Petricor Wellness",
    description:
      "WHO-GMP certified pharmaceutical company committed to quality healthcare.",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
