// Keeps Gold Star working offline. App files are checked for updates whenever it opens online.
const CACHE = 'goldstar-v28';
const SHELL = ['./', './index.html', './syllabus_fill.js', './polish.js', './app.js', './features.js', './common.js', './misspell.js', './maths.js', './english.js', './english_more.js', './english_banks.js', './stories_more.js', './life.js', './words.js', './scenarios.js', './puzzles.js', './basics_more.js', './elevendata.js', './eleven.js', './eleven_english.js', './eleven_maths.js', './book.js', './book2.js', './wordbank.js', './words_more.js', './puzzles_more.js', './eleven_types.js', './nvr_grids.js', './english_extra.js', './life_more.js', './creatures.js', './manifest.webmanifest', './icon-192.png', './andika-400.woff2', './andika-700.woff2', './fredoka-600.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('goldstar-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.woff2$/.test(u.pathname)) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }   // fonts never change
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
