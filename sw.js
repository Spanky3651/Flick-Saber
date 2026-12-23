// Flick Saber offline helper. The game opens without internet, and a new version is used as soon as there is a connection.
// Songs and scores are not kept here: the game stores those itself. Nothing from other sites is touched.
const CACHE = 'flick-saber-1';
const HOME = new URL('./', self.location).href;
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('flick-saber-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// newest copy first; the saved copy when offline, when the site has a problem, or when the connection takes over 4 seconds
async function newest(url, event) {
  const cache = await caches.open(CACHE), saved = await cache.match(url);
  const net = fetch(url, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected) { await cache.put(url, r.clone()); return r; }
    return saved ? saved.clone() : r;
  });
  if (!saved) return net;
  event.waitUntil(net.catch(() => {}));
  const slow = new Promise(res => setTimeout(() => res(saved.clone()), 4000));
  return Promise.race([net.catch(() => saved.clone()), slow]);
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;
  u.search = ''; u.hash = '';
  const page = u.href === HOME || u.href === HOME + 'index.html';
  if (r.mode === 'navigate' ? page : FILES.slice(1).some(f => u.href === new URL(f, HOME).href))
    e.respondWith(newest(page ? HOME : u.href, e));
});
