import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TypeScript Docs',
    short_name: 'TS Docs',
    description:
      'Progressive web app documentation for TypeScript and Jest with offline support.',
    start_url: '/docs',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#ffffff',
    theme_color: '#3178c6',
    categories: ['education', 'developer', 'documentation'],
    lang: 'en',
    icons: [
      { src: '/icons/ts-72x72.svg', sizes: '72x72', type: 'image/svg+xml' },
      { src: '/icons/ts-96x96.svg', sizes: '96x96', type: 'image/svg+xml' },
      { src: '/icons/ts-128x128.svg', sizes: '128x128', type: 'image/svg+xml' },
      { src: '/icons/ts-144x144.svg', sizes: '144x144', type: 'image/svg+xml' },
      { src: '/icons/ts-152x152.svg', sizes: '152x152', type: 'image/svg+xml' },
      { src: '/icons/ts-180x180.svg', sizes: '180x180', type: 'image/svg+xml' },
      { src: '/icons/ts-192x192.svg', sizes: '192x192', type: 'image/svg+xml' },
      { src: '/icons/ts-384x384.svg', sizes: '384x384', type: 'image/svg+xml' },
      {
        src: '/icons/ts-512x512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
      },
      {
        src: '/icons/ts-512x512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
      {
        src: '/icons/ts-512x512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
