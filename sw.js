/* 清茗志 · Service Worker：预缓存核心文件，图片缓存优先；页面、脚本、样式、数据网络优先，失败回退缓存，避免新旧脚本混用。 */
const CACHE = 'tea-museum-v12';
const CORE = [
  './', './index.html', './styles.css', './manifest.webmanifest',
  './assets/favicon.svg', './assets/hero-tea.webp', './assets/exhibitions.webp', './assets/exhibitions-2.webp',
  './assets/hero-tea-640.webp', './assets/hero-tea-960.webp', './assets/icon-192.png', './assets/icon-512.png',
  './assets/icon-maskable-512.png', './assets/apple-touch-icon.png',
  './js/utils.js', './js/tea-data.js', './js/tea-data-extra.js', './js/tea-data-v4.js',
  './js/tea-data-v5.js', './js/tea-data-v6.js', './js/tea-data-v7.js', './js/tea-data-v8.js', './js/storage.js', './js/charts.js',
  './js/brew-timer.js', './js/tea-table.js', './js/tea-logic.js', './js/a11y.js', './js/app.js', './js/pwa.js'
];

self.addEventListener('install', (event) => {
  // cache:'reload' 绕过浏览器 HTTP 缓存，保证预缓存的是最新文件
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tea-museum-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function store(request, response) {
  // 带查询串的变体不入缓存；写入失败（配额等）静默忽略
  if (!response.ok || new URL(request.url).search) return;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;

  if (request.destination === 'image') {
    event.respondWith(
      caches.match(request).then((hit) => hit || fetch(request).then((res) => { store(request, res); return res; }))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => { store(request, response); return response; })
      .catch(() => caches.match(request).then((hit) => {
        if (hit) return hit;
        return request.mode === 'navigate' ? caches.match('./index.html') : Response.error();
      }))
  );
});
