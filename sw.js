// Daily Lesson — offline cache (no request ever leaves the app's own site)
const C = 'learn-v5';
const FONTS = ['AMS-Regular','Caligraphic-Bold','Caligraphic-Regular','Fraktur-Bold','Fraktur-Regular','Main-Bold','Main-BoldItalic','Main-Italic','Main-Regular','Math-BoldItalic','Math-Italic','SansSerif-Bold','SansSerif-Italic','SansSerif-Regular','Script-Regular','Size1-Regular','Size2-Regular','Size3-Regular','Size4-Regular','Typewriter-Regular'].map(f => `./katex/fonts/KaTeX_${f}.woff2`);
const CORE = ['./', './index.html', './app.js', './curriculum.js', './content-maths-1.js', './content-maths-2.js', './content-physics-1.js', './content-physics-2.js', './content-electronics-1.js', './content-electronics-2.js', './content-electronics-3.js', './content-medicine-1-fr.js', './figs-medicine-1.js', './content-medicine-1.js',
  './katex/katex.min.js', './katex/katex.min.css', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', ...FONTS];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit =>
    hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('./index.html'))));
});
