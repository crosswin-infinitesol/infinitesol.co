import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'InfiniteSol Software House',
    short_name: 'InfiniteSol',
    description:
      'Custom enterprise software, web applications, mobile platforms, and AI engineering from Dubai Internet City and Coimbatore, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0c10',
    theme_color: '#0097d9',
    icons: [
      {
        src: '/assets/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/assets/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
