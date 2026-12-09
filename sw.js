// Keeps the planner working offline. Only this site's own files are cached;
// Google sign-in, Calendar and Drive requests always go straight to the network.
const CACHE = 'memo-timetable-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'char.png',
  'char/morning.png', 'char/work.png', 'char/eat.png', 'char/relax.png', 'char/sleep.png', 'char/done.png', 'char/hello.png',
  'font/ownglyph-pdh.ttf', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || u.pathname.endsWith('.html') || u.pathname.endsWith('/');
  if (page) {
    // newest page first, cached copy when offline
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
