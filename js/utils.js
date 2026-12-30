/** 清茗志 · 共用工具函数 */
(() => {
  'use strict';

  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
  }

  window.TeaUtils = { escapeHtml };
})();
