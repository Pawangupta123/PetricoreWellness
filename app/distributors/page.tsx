import type { Metadata } from 'next';
import DistributorsContent from './DistributorsContent';

export const metadata: Metadata = {
  title: 'Find Distributors - Authorized Pharma Distributors Near You',
  description:
    'Find authorized Petricor Wellness pharmaceutical distributors in Maharashtra. Locate pharmacies and stockists in Mumbai, Pune, Nashik, Ahmednagar, and more.',
  keywords: [
    'Petricor Wellness distributors',
    'pharma distributor Maharashtra',
    'medicine distributor near me',
    'pharmaceutical stockist Mumbai',
    'pharma distributor Pune',
    'medicine distributor Ahmednagar',
    'become pharma distributor',
  ],
  openGraph: {
    title: 'Find Distributors | Petricor Wellness',
    description:
      'Locate authorized Petricor Wellness distributors near you. Find pharmacies and stockists across Maharashtra.',
    url: '/distributors',
    type: 'website',
    images: [{ url: '/logo.png', width: 1200, height: 630, alt: 'Petricor Wellness Distributors' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Find Distributors | Petricor Wellness',
    description: 'Locate authorized pharma distributors near you.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://petricorwellness.com/distributors',
  },
};

export default function DistributorsPage() {
  return <DistributorsContent />;
}
