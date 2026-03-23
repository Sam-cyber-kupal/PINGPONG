// Service Worker for offline PWA
const CACHE_NAME = 'spinforge-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/game.js',
  '/js/ai.js',
  '/js/multiplayer.js',
  '/js/career.js',
  '/js/utils.js',
  '/assets/levels.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
