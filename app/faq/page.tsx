import type { Metadata } from 'next';
import FAQContent, { faqData } from './FAQContent';

export const metadata: Metadata = {
  title: 'FAQs - Frequently Asked Questions About Our Products',
  description:
    'Find answers to common questions about Petricor Wellness pharmaceutical products, ordering, distribution, quality certifications, and safety information.',
  keywords: [
    'Petricor Wellness FAQ',
    'pharmaceutical FAQ',
    'medicine storage',
    'WHO-GMP certification',
    'pharma distributor FAQ',
    'medication safety questions',
    'supplement interactions',
  ],
  openGraph: {
    title: 'FAQs | Petricor Wellness',
    description:
      'Answers to common questions about our pharmaceutical products, quality, distribution, and safety.',
    url: '/faq',
    type: 'website',
    images: [{ url: '/logo.png', width: 1200, height: 630, alt: 'Petricor Wellness FAQs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQs | Petricor Wellness',
    description: 'Frequently asked questions about Petricor Wellness products and services.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://petricorwellness.com/faq',
  },
};

// FAQPage JSON-LD schema for Google rich results
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: Object.values(faqData)
    .flat()
    .map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FAQContent />
    </>
  );
}
