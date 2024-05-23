const CACHE_NAME = "my-site-cache-v1";
const urlsToCache = [
    '/',
    '/website/index.css',
    '/website/index.js',
    '/website/index.html',
    '/website/header/header.html',
    '/website/header/header.css',
    '/website/js/pagination.js',
    '/website/js/service-worker.js'
];

self.addEventListener("install", function (event) {
  // Встановлення кешу
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      console.log("Opened cache");
      return cache.addAll(urlsToCache);
    })
  );
});

// Використовуємо кеш для відповідей на запити
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      // Повертаємо кеш, якщо він знайдений, або робимо запит в мережу
      return response || fetch(event.request);
    })
  );
});
