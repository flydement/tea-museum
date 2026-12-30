/**
 * 清茗志 · 弹窗无障碍增强
 * 监听 .modal-backdrop 的 hidden 属性：打开时聚焦并限制 Tab 循环，关闭时还原焦点，同时给背景加 inert。
 */
(() => {
  'use strict';

  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const modals = Array.from(document.querySelectorAll('.modal-backdrop'));
  const backgroundEls = Array.from(document.body.children).filter(
    (el) => !el.classList.contains('modal-backdrop') && el.id !== 'toast' && el.tagName !== 'SCRIPT'
  );
  const returnFocus = new Map();

  function visibleFocusables(root) {
    return Array.from(root.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function syncInert() {
    const anyOpen = modals.some((m) => !m.hidden);
    backgroundEls.forEach((el) => {
      if (anyOpen) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  function onOpen(modal, trigger) {
    returnFocus.set(modal, trigger);
    syncInert();
    if (modal.contains(document.activeElement)) return;
    const first = modal.querySelector('[autofocus]') || visibleFocusables(modal)[0];
    if (first) first.focus({ preventScroll: true });
  }

  function onClose(modal) {
    syncInert();
    const target = returnFocus.get(modal);
    returnFocus.delete(modal);
    if (modals.some((m) => !m.hidden)) return;
    if (target && target.isConnected && typeof target.focus === 'function') target.focus({ preventScroll: true });
  }

  modals.forEach((modal) => {
    let wasHidden = modal.hidden;
    new MutationObserver(() => {
      if (modal.hidden === wasHidden) return;
      wasHidden = modal.hidden;
      if (modal.hidden) onClose(modal);
      else onOpen(modal, document.activeElement);
    }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });

    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const items = visibleFocusables(modal);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  });
})();
