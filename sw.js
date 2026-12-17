<<<<<<< HEAD
/* Service Worker — Edwar.dev
   - HTML: network-first con fallback a cache
   - Assets: cache-first + revalidación en background
   - Instalación resiliente: si falta una imagen no rompe el SW
*/
const CACHE_NAME = "edwar-dev-v5";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/demo.js",
  "./js/palette.js",
  "./js/effects.js",
  "./js/narrative.js",
  "./js/theme.js",
  "./js/typewriter.js",
  "./manifest.json",
  "./favicon.svg",
  "./assets/img/vortex-contable.jpg",
  "./assets/img/sgi-dashboard.png",
  "./assets/img/sgi-login.png",
  "./assets/img/clasico-comex.jpg",
  "./assets/img/cafe-garritas-1.jpg",
  "./assets/img/cafe-garritas-2.png",
  "./assets/img/cafe-garritas-3.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_ASSETS.map((asset) =>
            cache.add(new Request(asset, { cache: "reload" })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Cross-origin (Google Fonts, Prism CDN, GitHub API): cache-first con revalidación
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          fetch(req)
            .then((res) => {
              if (res && (res.status === 200 || res.type === "opaque")) {
                const clone = res.clone();
                caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
              }
            })
            .catch(() => {});
          return cached;
        }
        return fetch(req)
          .then((res) => {
            if (res && (res.status === 200 || res.type === "opaque")) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // HTML / navegación: network-first
  const isHTML =
    req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html");

  if (isHTML) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Assets same-origin: cache-first + SWR
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
    })
  );
=======
/* Service Worker — Edwar.dev
   - HTML: network-first con fallback a cache
   - Assets: cache-first + revalidación en background
   - Instalación resiliente: si falta una imagen no rompe el SW
*/
const CACHE_NAME = "edwar-dev-v5";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/demo.js",
  "./js/palette.js",
  "./js/effects.js",
  "./js/narrative.js",
  "./js/theme.js",
  "./js/typewriter.js",
  "./manifest.json",
  "./favicon.svg",
  "./assets/img/vortex-contable.jpg",
  "./assets/img/sgi-dashboard.png",
  "./assets/img/sgi-login.png",
  "./assets/img/clasico-comex.jpg",
  "./assets/img/cafe-garritas-1.jpg",
  "./assets/img/cafe-garritas-2.png",
  "./assets/img/cafe-garritas-3.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_ASSETS.map((asset) =>
            cache.add(new Request(asset, { cache: "reload" })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Cross-origin (Google Fonts, Prism CDN, GitHub API): cache-first con revalidación
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          fetch(req)
            .then((res) => {
              if (res && (res.status === 200 || res.type === "opaque")) {
                const clone = res.clone();
                caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
              }
            })
            .catch(() => {});
          return cached;
        }
        return fetch(req)
          .then((res) => {
            if (res && (res.status === 200 || res.type === "opaque")) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // HTML / navegación: network-first
  const isHTML =
    req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html");

  if (isHTML) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Assets same-origin: cache-first + SWR
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
    })
  );
>>>>>>> a0c8ab18f07b58394ac348a7dec4dbddc53dd01e
});