const CACHE_NAME = 'mentorme-v2';
const STATIC_ASSETS = [
  '/',
  '/login',
  '/register',
  '/career-assessment.html',
  '/career-library',
  '/new-home-page-logo/logo%20(1).png',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', () => {
  return;
});
