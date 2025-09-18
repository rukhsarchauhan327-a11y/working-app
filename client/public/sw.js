// Minimal service worker for web app
const CACHE_NAME = 'retro-calculator-web';
const urlsToCache = [
  '/',
  '/index.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Handle offline calculations
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CALCULATE_OFFLINE') {
    const { quantity, rate, category } = event.data.payload;

    // Perform calculation offline
    const result = quantity * rate;
    const formattedResult = category === 'weight' ? 
      result.toFixed(3) : 
      result.toFixed(2);

    // Send result back to main thread
    event.ports[0].postMessage({
      type: 'CALCULATION_RESULT',
      result: `₹${formattedResult}`
    });
  }
});