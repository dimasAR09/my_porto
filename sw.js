/* ============================================================
   Service Worker — Portofolio Dimas Arif Rahmansyah
   Strategy: Cache-first for static assets, Network-first for API
   ============================================================ */

const CACHE_NAME = "dimas-portfolio-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/js/main.js",
  "/manifest.json",
  "/assets/dimas-profile.jpg",
];

/* Install: pre-cache static shell */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: "reload" })))
        .catch(() => cache.addAll(["/", "/index.html", "/css/styles.css", "/js/main.js"]))
    ).then(() => self.skipWaiting())
  );
});

/* Activate: clean up old caches */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

/* Fetch strategy */
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  /* Skip non-GET and cross-origin Chrome extension requests */
  if (request.method !== "GET") return;
  if (url.protocol === "chrome-extension:") return;

  /* GitHub API — Network first, fall back to cache */
  if (url.hostname === "api.github.com") {
    event.respondWith(
      fetch(request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  /* Google Fonts & external CDN — Cache first */
  if (url.hostname.includes("fonts.g") || url.hostname.includes("fonts.google")) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return response;
      }))
    );
    return;
  }

  /* Own assets — Cache first, network fallback */
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          if (!response || response.status !== 200 || response.type === "opaque") return response;
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        }).catch(() => {
          /* Offline fallback — return cached index for navigation */
          if (request.destination === "document") return caches.match("/index.html");
        });
      })
    );
    return;
  }
});
