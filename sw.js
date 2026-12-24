/* Service worker. Satu versi disimpan utuh dan disajikan dari cache, supaya mesin
 * hitung dan data obat selalu berasal dari versi yang sama. Versi baru terpasang
 * begitu version.js berubah, jadi setiap rilis wajib menaikkan APP_VERSION. */
importScripts('version.js');
const { CACHE_NAME } = self.KIDOSE;
const FILES = [
  './', 'index.html', 'version.js', 'manifest.webmanifest', 'css/app.css',
  'fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'js/engine.js', 'js/sources.js', 'js/drugs/base.js', 'js/drugs/nyeri-saraf.js', 'js/drugs/infeksi.js',
  'js/drugs/cairan-darurat.js', 'js/drugs/napas-cerna.js', 'js/drugs/lain.js', 'js/app.js',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kidose-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE_NAME).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    if (e.request.mode === 'navigate') return (await c.match('index.html')) || fetch(e.request);
    return fetch(e.request);
  }));
});
