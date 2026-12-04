const CACHE_NAME = 'babycare-mm-v18.3.1-final-ready-signed';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './js/modules-v18.js',
  './js/modules-v18.2.js',
  './js/modules-v18.3.js',
  './vaccines.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/ic_launcher_foreground.png',
  './icons/splash.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match('./index.html')))
  );
});
