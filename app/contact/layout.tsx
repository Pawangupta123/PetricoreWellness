import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch with Petricor Wellness',
  description:
    'Contact Petricor Wellness for product inquiries, partnerships, distribution opportunities, or customer support. We respond within 24 hours.',
  openGraph: {
    title: 'Contact Petricor Wellness',
    description: 'Get in touch for product inquiries, partnerships, and support.',
  },
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
