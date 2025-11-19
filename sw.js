const CACHE_NAME = 'multimagico-v1';
const urlsToCache = [
  './',
  'Multimágico.html',
  'musica.mp3',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Devolver caché o hacer petición
        return response || fetch(event.request);
      })
  );
});