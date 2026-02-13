import type { Metadata } from 'next';
import BlogContent from './BlogContent';

export const metadata: Metadata = {
  title: 'Health & Wellness Blog - Expert Health Tips & Articles',
  description:
    'Read expert health articles, wellness tips, and pharmaceutical insights from Petricor Wellness. Topics include nutrition, pain management, bone health, and mental wellness.',
  keywords: [
    'health blog',
    'wellness tips',
    'pharmaceutical articles',
    'vitamin B12 deficiency',
    'neuropathic pain management',
    'calcium bone health',
    'medication safety',
    'Petricor Wellness blog',
  ],
  openGraph: {
    title: 'Health & Wellness Blog | Petricor Wellness',
    description:
      'Expert health articles, wellness tips, and pharmaceutical insights. Stay informed about nutrition, pain management, and healthcare.',
    url: '/blog',
    type: 'website',
    images: [{ url: '/logo.png', width: 1200, height: 630, alt: 'Petricor Wellness Health Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Health & Wellness Blog | Petricor Wellness',
    description: 'Expert health articles and wellness tips from Petricor Wellness.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://petricorwellness.com/blog',
  },
};

export default function BlogPage() {
  return <BlogContent />;
}
