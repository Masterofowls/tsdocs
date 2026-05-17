/* eslint-disable no-undef */
importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.1.0/workbox-sw.js');

if (self.workbox) {
  self.workbox.core.setCacheNameDetails({
    prefix: 'tsdocs',
  });

  self.workbox.core.skipWaiting();
  self.workbox.core.clientsClaim();

  self.workbox.precaching.precacheAndRoute([
    { url: '/offline.html', revision: '1' },
    { url: '/docs', revision: '1' },
    { url: '/manifest.webmanifest', revision: '1' },
    { url: '/icons/ts-72x72.svg', revision: '1' },
    { url: '/icons/ts-96x96.svg', revision: '1' },
    { url: '/icons/ts-128x128.svg', revision: '1' },
    { url: '/icons/ts-144x144.svg', revision: '1' },
    { url: '/icons/ts-152x152.svg', revision: '1' },
    { url: '/icons/ts-180x180.svg', revision: '1' },
    { url: '/icons/ts-192x192.svg', revision: '1' },
    { url: '/icons/ts-384x384.svg', revision: '1' },
    { url: '/icons/ts-512x512.svg', revision: '1' },
  ]);

  self.workbox.routing.registerRoute(
    ({ request }) => request.mode === 'navigate',
    new self.workbox.strategies.NetworkFirst({
      cacheName: 'pages',
      networkTimeoutSeconds: 3,
      plugins: [
        new self.workbox.expiration.ExpirationPlugin({
          maxEntries: 100,
          maxAgeSeconds: 7 * 24 * 60 * 60,
        }),
      ],
    }),
  );

  self.workbox.routing.registerRoute(
    ({ request }) =>
      request.destination === 'style' ||
      request.destination === 'script' ||
      request.destination === 'worker',
    new self.workbox.strategies.StaleWhileRevalidate({
      cacheName: 'assets',
      plugins: [
        new self.workbox.expiration.ExpirationPlugin({
          maxEntries: 120,
          maxAgeSeconds: 30 * 24 * 60 * 60,
        }),
      ],
    }),
  );

  self.workbox.routing.registerRoute(
    ({ request }) => request.destination === 'image',
    new self.workbox.strategies.CacheFirst({
      cacheName: 'images',
      plugins: [
        new self.workbox.expiration.ExpirationPlugin({
          maxEntries: 120,
          maxAgeSeconds: 30 * 24 * 60 * 60,
        }),
      ],
    }),
  );

  const offlineFallback = self.workbox.precaching.createHandlerBoundToURL('/offline.html');

  self.workbox.routing.setCatchHandler(async ({ event }) => {
    if (event.request.destination === 'document') {
      return offlineFallback({ event });
    }

    return Response.error();
  });
}
