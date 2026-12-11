// Kelpwyrm service worker: lets the game open offline once it has been loaded.
// Bump VERSION when you publish changes so players get the new files.
const VERSION = "kelpwyrm-v4";
const CORE = [
  "./",
  "./index.html",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(CORE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Icons go straight to the network so browsers/OS always see the real files.
  if (/\/(favicon|icon-|apple-touch-icon)/.test(new URL(req.url).pathname)) return;

  // Pages: try the network first so updates show up, fall back to the cached copy offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(r => {
          if (r && r.ok) {
            const copy = r.clone();
            caches.open(VERSION).then(c => c.put("./index.html", copy));
          }
          return r;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Everything else (icons, the pixel font): serve from cache, refresh in the background.
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const hit = await cache.match(req);
      const net = fetch(req)
        .then(r => {
          if (r && (r.ok || r.type === "opaque")) {
            cache.put(req, r.clone());
          }
          return r;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
