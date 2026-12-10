/* FONTE Playlists — service worker
   Garde l'appli dans le téléphone pour l'ouvrir sans connexion.
   Pour publier une mise à jour : modifie index.html, puis augmente VERSION ci-dessous.
   Le préfixe « playlists- » ne touche jamais aux caches de FONTE (préfixe « fonte- »),
   même si les deux applis sont publiées à la même adresse github.io. */
const VERSION = "1.0.0";
const CACHE = "playlists-" + VERSION;
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable.png",
  "./apple-touch-icon.png",
  "./favicon-32.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(u => new Request(u, {cache: "reload"})))));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("playlists-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La nouvelle version attend que l'utilisateur touche « Recharger »
self.addEventListener("message", event => {
  if (event.data === "skipWaiting") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE)
        .then(cache => cache.match("./index.html"))
        .then(hit => hit || fetch(req))
        .catch(() => fetch(req))
    );
    return;
  }
  event.respondWith(
    caches.open(CACHE).then(cache => cache.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && res.type === "basic") cache.put(req, res.clone());
      return res;
    })))
  );
});
