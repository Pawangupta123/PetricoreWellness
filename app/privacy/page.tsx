import type { Metadata } from 'next';
import PrivacyContent from './PrivacyContent';

export const metadata: Metadata = {
  title: 'Privacy Policy - How We Protect Your Data',
  description:
    'Learn how Petricor Wellness collects, uses, and protects your personal information. Read our complete privacy policy and data protection practices.',
  openGraph: {
    title: 'Privacy Policy | Petricor Wellness',
    description: 'How Petricor Wellness collects, uses, and protects your personal information.',
    url: '/privacy',
    type: 'website',
  },
  alternates: {
    canonical: 'https://petricorwellness.com/privacy',
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
