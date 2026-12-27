// 아르델 대륙 연대기 PWA 오프라인 Service Worker (v1.0.6)
const CORE_CACHE  = 'ardel-chronicle-core-v106';
const MEDIA_CACHE = 'ardel-chronicle-media-v106';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/favicon.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CORE_CACHE && k !== MEDIA_CACHE).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // BGM MP3 & 인물카드 WebP: 캐시 우선, 없으면 네트워크에서 받아 자동 보관 (오프라인 지원)
  if ((url.pathname.includes('/bgm/') && url.pathname.endsWith('.mp3')) ||
      (url.pathname.includes('/cards/') && url.pathname.endsWith('.webp'))) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const resp = await fetch(req);
          if (resp.ok && resp.status === 200) cache.put(req, resp.clone());
          return resp;
        } catch (e) {
          return new Response('', { status: 404 });
        }
      })
    );
    return;
  }

  // HTML/코어 자산: 네트워크 우선(새 버전 즉시 반영) + 오프라인 시 캐시 폴백
  event.respondWith(
    fetch(req).then((resp) => {
      if (resp.ok && resp.status === 200) {
        const clone = resp.clone();
        caches.open(CORE_CACHE).then(cache => cache.put(req, clone));
      }
      return resp;
    }).catch(() => caches.match(req).then(c => c || caches.match('./index.html')))
  );
});
