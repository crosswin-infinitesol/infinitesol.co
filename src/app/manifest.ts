import type { MetadataRoute } from 'next';
import { assetPath, BASE_PATH } from '@/lib/utils';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'InfiniteSol Software House',
    short_name: 'InfiniteSol',
    description:
      'Custom enterprise software, web applications, mobile platforms, and AI engineering from Dubai Internet City and Coimbatore, India.',
    start_url: BASE_PATH ? `${BASE_PATH}/` : '/',
    display: 'standalone',
    background_color: '#0a0c10',
    theme_color: '#0097d9',
    icons: [
      {
        src: assetPath('/assets/favicon.png'),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: assetPath('/assets/favicon.ico'),
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
