// Zapisuje całą stronę w telefonie, żeby działała bez internetu.
// VERSION zmienia się przy każdej zmianie plików: wgrywajcie zawsze komplet razem z sri-lanka-sw.js.
// Musi leżeć obok sri-lanka.html, bo z folderu sri-lanka-html nie mógłby jej obsłużyć.
// OLD to nazwy z wcześniejszej wersji. Pamięci innych stron pod tym adresem zostają nietknięte.
const PREFIX = 'sri-lanka-html-', OLD = 'sri-lanka-2027-', VERSION = PREFIX + '363d440780';
const FILES = [
  "sri-lanka.html",
  "sri-lanka-html/maps.js",
  "sri-lanka-html/manifest.webmanifest",
  "sri-lanka-html/icon-180.png",
  "sri-lanka-html/icon-192.png",
  "sri-lanka-html/icon-512.png",
  "sri-lanka-html/fonts/baloo-2-latin.woff2",
  "sri-lanka-html/fonts/baloo-2-latin-ext.woff2",
  "sri-lanka-html/fonts/figtree-latin.woff2",
  "sri-lanka-html/fonts/figtree-latin-ext.woff2"
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => (k.startsWith(PREFIX) || k.startsWith(OLD)) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
// Tylko pliki tej strony. Pogoda (inny adres) i inne strony w tym samym folderze idą zawsze prosto z internetu.
const url = f => new URL(f, self.registration.scope).pathname, PAGE = 'sri-lanka.html';
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const f = u.pathname === url('sri-lanka') ? PAGE : FILES.find(f => url(f) === u.pathname);
  if (f) e.respondWith(caches.open(VERSION).then(async c => (await c.match(f)) || fetch(r)));
});
