const SW_VERSION = 'v6';
const PRECACHE = `precache-${SW_VERSION}`;
const RUNTIME  = `runtime-${SW_VERSION}`;

const PRECACHE_URLS = [
  '/', 'index.html', 'game.html',
  'js/rpg_core.js','js/rpg_managers.js','js/rpg_objects.js',
  'js/rpg_scenes.js','js/rpg_sprites.js','js/rpg_windows.js',
  'js/plugins.js','js/warmup.js','js/main.js',
  'fonts/gamefont.css','icon/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(PRECACHE).then(c => c.addAll(PRECACHE_URLS)).then(self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => ![PRECACHE, RUNTIME].includes(k)).map(k => caches.delete(k))
    )).then(self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Cache-first for heavy static assets
  if (url.pathname.match(/\.(png|jpg|jpeg|webp|gif|mp3|m4a|ogg|m4v|mp4)$/i)) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(RUNTIME).then(c => c.put(e.request, copy));
        return res;
      }))
    );
    return;
  }

  // Stale-while-revalidate for JSON data
  if (url.pathname.startsWith('/data/') || url.pathname.endsWith('.json')) {
    e.respondWith((async () => {
      const cache = await caches.open(RUNTIME);
      const cached = await cache.match(e.request);
      const fetchPromise = fetch(e.request).then(res => {
        cache.put(e.request, res.clone());
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })());
    return;
  }

  // Default: network-first, fallback to cache
  e.respondWith(
    fetch(e.request).then(res => {
      caches.open(RUNTIME).then(c => c.put(e.request, res.clone()));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
