/** 清茗志 · 共用工具函数 */
(() => {
  'use strict';

  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
  }

  // 只放行 #RGB / #RRGGBB，其余一律回退，避免未转义的颜色值进入 style 属性
  function safeColor(value, fallback = '#8a6d3b') {
    return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value)) ? String(value) : fallback;
  }

  window.TeaUtils = { escapeHtml, safeColor };
})();
