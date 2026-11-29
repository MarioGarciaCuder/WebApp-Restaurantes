self.addEventListener('install', (e) => {
  console.log('Service Worker instalado');
});

self.addEventListener('fetch', (e) => {
  // Petición estándar para mantener la conectividad en tiempo real con Google Sheets
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});