/** 清茗志 · PWA 支持：仅在 http(s) 环境（页面没有 manifest 时）注入 manifest 并注册离线缓存（file:// 直接打开时跳过） */
(() => {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;

  if (!document.querySelector('link[rel="manifest"]')) {
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = './manifest.webmanifest';
    document.head.appendChild(link);
  }

  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
})();
