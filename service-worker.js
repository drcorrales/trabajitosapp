// service-worker.js — Trabajitos (rutas corregidas para /trabajitos/)
const CACHE_NAME = 'trabajitos-v3.0';
const BASE = '/trabajitos';

const URLS_TO_CACHE = [
  BASE + '/index.html',
  BASE + '/css/styles.css',
  BASE + '/js/app.js',
  BASE + '/data/workers.js',
  BASE + '/data/categories.js',
  BASE + '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(URLS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Recursos externos (imágenes, fuentes): cache first
  if (event.request.url.includes('randomuser.me') ||
      event.request.url.includes('ui-avatars.com') ||
      event.request.url.includes('fonts.gstatic.com') ||
      event.request.url.includes('fonts.googleapis.com')) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          if (res && res.status === 200) {
            caches.open(CACHE_NAME).then(c => c.put(event.request, res.clone()));
          }
          return res;
        }).catch(() => new Response('', { status: 404 }));
      })
    );
    return;
  }

  // Recursos locales: network first, fallback a cache
  event.respondWith(
    fetch(event.request).then(res => {
      if (res && res.status === 200) {
        caches.open(CACHE_NAME).then(c => c.put(event.request, res.clone()));
      }
      return res;
    }).catch(() =>
      caches.match(event.request)
        .then(cached => cached || caches.match(BASE + '/index.html'))
    )
  );
});
