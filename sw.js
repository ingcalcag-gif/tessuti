// Generato da build.py: non modificare a mano.
const VERSIONE = 'cd0e0faa4ce1';
const CACHE = 'tessuti-' + VERSIONE;
const FILE = [
  "./",
  "apple-touch-icon.png",
  "fonts.css",
  "fonts/inter-latin-ext.woff2",
  "fonts/inter-latin.woff2",
  "fonts/sora-latin-ext.woff2",
  "fonts/sora-latin.woff2",
  "icon-192.png",
  "icon-512.png",
  "icon.svg",
  "manifest.webmanifest"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tessuti-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // pagina: dalla copia salvata (veloce e offline); la versione nuova arriva col nuovo sw.js
    e.respondWith(caches.match('./', {ignoreSearch: true}).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(r => r || fetch(req)));
});
