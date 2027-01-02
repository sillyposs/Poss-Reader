// Lets Poss Reader open with no signal. Change VERSION whenever any file changes,
// or phones will keep showing the old one.
const VERSION = '1.4.2';
const CACHE = `poss-reader-${VERSION}`;
// The app itself: small, and fetched afresh for each version.
const APP = ['./', 'style.css', 'app.js', 'reader.js', 'book.js', 'look.js', 'store.js', 'install.js', 'paste.js', 'files.js', 'manifest.webmanifest'];
// Large files that hardly ever change. They're kept between versions, so updates stay quick.
// If one of these does change, raise the number here as well.
const BIG_CACHE = 'poss-reader-big-1';
const BIG = ['fonts/literata.woff2', 'fonts/literata-italic.woff2',
  ...['walnut', 'oak', 'painted'].flatMap((w) => ['tier', 'crown', 'post', 'tier-wide', 'crown-wide'].map((p) => `wood/${w}-${p}.webp`)),
  'icons/poss-180.png', 'icons/poss-192.png', 'icons/poss-512.png',
  'fonts/atkinson-400-normal.woff2', 'fonts/atkinson-400-italic.woff2', 'fonts/atkinson-700-normal.woff2', 'fonts/atkinson-700-italic.woff2',
  'pdf/pdf.min.mjs', 'pdf/pdf.worker.min.mjs'];
const full = (f) => new URL(f, self.registration.scope).href;
const bigSet = new Set(BIG.map(full));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(APP.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Only this app's own old files are cleared.
    const old = (await caches.keys()).filter((k) => k.startsWith('poss-reader-') && k !== CACHE && k !== BIG_CACHE);
    const before141 = old.length > 0 && !(await caches.has(BIG_CACHE));
    const big = await caches.open(BIG_CACHE);
    for (const k of old) {
      const c = await caches.open(k);
      for (const f of BIG) {
        if (await big.match(full(f))) continue;
        const kept = await c.match(full(f));
        if (kept) await big.put(full(f), kept);
      }
      await caches.delete(k);
    }
    await self.clients.claim();
    // Versions before 1.4.1 can't refresh themselves, so this does it for them, once.
    if (before141) for (const w of await self.clients.matchAll({ type: 'window' })) w.navigate?.(w.url).catch(() => {});
  })());
});

// Once the app is open, it asks for the large files to be saved too, so it works with no signal.
self.addEventListener('message', (e) => {
  if (e.data !== 'save-big') return;
  e.waitUntil((async () => {
    const big = await caches.open(BIG_CACHE);
    for (const f of BIG) if (!(await big.match(full(f)))) await big.add(full(f)).catch(() => {});
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const hit = await (await caches.open(CACHE)).match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
    if (hit) return hit;
    const plain = url.origin + url.pathname;
    if (!bigSet.has(plain)) return fetch(request);
    const big = await caches.open(BIG_CACHE);
    const kept = await big.match(plain);
    if (kept) return kept;
    const res = await fetch(request);
    if (res.status === 200) e.waitUntil(big.put(plain, res.clone()).catch(() => {}));
    return res;
  })());
});
