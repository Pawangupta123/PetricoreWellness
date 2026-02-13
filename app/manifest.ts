import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Petricor Wellness - Committed to Health',
    short_name: 'Petricor Wellness',
    description: 'Quality pharmaceutical products by Petricor Wellness. WHO-GMP certified.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f8f7',
    theme_color: '#1A8D42',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
