import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Petricor Wellness",
  description:
    "Contact Petricor Wellness for product inquiries, partnerships, and distributor opportunities. Located in Ahmednagar, Maharashtra. Phone: +91 8769565487.",
  keywords: [
    "contact Petricor Wellness",
    "pharma company contact",
    "pharmaceutical distributor inquiry",
    "Petricor Wellness phone number",
    "pharma partnership Maharashtra",
  ],
  openGraph: {
    title: "Contact Us | Petricor Wellness",
    description:
      "Get in touch with Petricor Wellness for product inquiries, partnerships, and support.",
    url: "https://petricorwellness.com/contact",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Contact Petricor Wellness",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Petricor Wellness",
    description:
      "Reach out for product inquiries, partnerships, and distributor opportunities.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://petricorwellness.com/contact",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
