// Lets Poss Reader open with no signal. Change VERSION whenever any file changes,
// or phones will keep showing the old one.
const VERSION = '1.4.0';
const CACHE = `poss-reader-${VERSION}`;
const FILES = ['./', 'style.css', 'app.js', 'reader.js', 'book.js', 'look.js', 'store.js', 'install.js', 'paste.js', 'files.js', 'pdf/pdf.min.mjs', 'pdf/pdf.worker.min.mjs', 'manifest.webmanifest',
  'icons/poss-180.png', 'icons/poss-192.png', 'icons/poss-512.png',
  ...['walnut', 'oak', 'painted'].flatMap((w) => ['tier', 'tier-wide', 'crown', 'crown-wide', 'post'].map((p) => `wood/${w}-${p}.webp`)),
  'fonts/literata.woff2', 'fonts/literata-italic.woff2',
  'fonts/atkinson-400-normal.woff2', 'fonts/atkinson-400-italic.woff2', 'fonts/atkinson-700-normal.woff2', 'fonts/atkinson-700-italic.woff2'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Other apps share this web address, so only this app's own old files are cleared.
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('poss-reader-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
