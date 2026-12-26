// Offline-Speicher. DATEIEN und FASSUNG schreibt tools/build-lagebild-sw.js, bitte nicht von Hand ändern.
/* <erzeugt> */
const FASSUNG = 'b74fed833a';
const DATEIEN = [
  "abbildungen.js",
  "anatomie.js",
  "app.js",
  "ekg.js",
  "geraete.js",
  "./",
  "inhalt/1-ankommen.js",
  "inhalt/2-fundament.js",
  "inhalt/3-notfaelle.js",
  "inhalt/4-einsatz.js",
  "inhalt/5-katastrophe.js",
  "inhalt/faelle.js",
  "inhalt/nachschlagen.js",
  "inhalt/pruefstand.js",
  "inhalt/rollen.js",
  "inhalt/typisch.js",
  "karte.js",
  "manifest.webmanifest",
  "schrift/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  "schrift/barlow-condensed-latin-500-normal.woff2",
  "schrift/barlow-condensed-latin-600-normal.woff2",
  "schrift/barlow-condensed-latin-700-normal.woff2",
  "speicher.js",
  "stil.css",
  "symbole/apple-touch-icon.png",
  "symbole/symbol-192.png",
  "symbole/symbol-512.png",
  "symbole/symbol-maskierbar-512.png",
  "symbole/symbol.svg",
  "text.js",
  "trainer.js"
];
/* </erzeugt> */
const SPEICHER = `lagebild-${FASSUNG}`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SPEICHER).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
// Unter derselben Adresse liegen weitere Apps: nur eigene alte Speicher löschen.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('lagebild-') && n !== SPEICHER).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'uebernehmen') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(SPEICHER).then(async (c) => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
