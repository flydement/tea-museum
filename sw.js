/* 清茗志 · Service Worker：预缓存核心文件，页面与脚本优先走网络（保证更新），失败回退缓存。 */
const CACHE = 'tea-museum-v10';
const CORE = [
  './', './index.html', './styles.css', './manifest.webmanifest',
  './assets/favicon.svg', './assets/hero-tea.webp', './assets/exhibitions.webp',
  './js/utils.js', './js/tea-data.js', './js/tea-data-extra.js', './js/tea-data-v4.js',
  './js/tea-data-v5.js', './js/tea-data-v6.js', './js/tea-data-v7.js', './js/tea-data-v8.js', './js/storage.js', './js/charts.js',
  './js/brew-timer.js', './js/tea-table.js', './js/tea-logic.js', './js/a11y.js', './js/app.js', './js/pwa.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => hit || caches.match('./index.html')))
  );
});
