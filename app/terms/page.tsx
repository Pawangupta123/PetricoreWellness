import type { Metadata } from 'next';
import TermsContent from './TermsContent';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Usage Terms',
  description:
    'Read the terms and conditions for using Petricor Wellness website and services. Includes product information disclaimers, distributor terms, and legal guidelines.',
  openGraph: {
    title: 'Terms & Conditions | Petricor Wellness',
    description: 'Terms and conditions for using Petricor Wellness website and services.',
    url: '/terms',
    type: 'website',
  },
  alternates: {
    canonical: 'https://petricorwellness.com/terms',
  },
};

export default function TermsPage() {
  return <TermsContent />;
}
