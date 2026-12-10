/* ============================================================
   Service Worker - iPad-Führerschein (Methodentraining Jg. 7)

   Zweck: Die App muss im Klassenraum ohne WLAN laufen. Nach dem
   ersten Öffnen liegt alles im Cache; danach kommt die App aus
   dem Cache und braucht kein Netz mehr.

   WICHTIG BEI ÄNDERUNGEN AN DER APP:
   VERSION unten hochzählen (z. B. 'v4.1'). Nur dann holen sich
   die iPads der Schülerinnen und Schüler die neue Fassung.
   ============================================================ */
const VERSION = 'v5.4';
const CACHE = 'ipadfs-' + VERSION;

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './bg-panorama.jpg'
];

/* Installieren: alles einmal in den Cache legen */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* Aktivieren: alte Caches wegräumen und sofort übernehmen */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('ipadfs-') && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* Abrufen: erst Cache, dann Netz. Seitenaufrufe fallen immer
   auf index.html zurück, damit die App auch offline startet. */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate'){
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true })
          .then(r => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic'){
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});

/* Erlaubt der App, ein Update sofort zu übernehmen */
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
