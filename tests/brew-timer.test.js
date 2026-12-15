const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = readFileSync(require.resolve('../js/brew-timer.js'), 'utf8');

// 手动推进时钟，不执行定时回调，模拟后台标签页被限频。
function setup() {
  let now = 0;
  let onVisible;
  let pending;
  const notifications = [];
  const window = { TeaMuseumToast: (message) => notifications.push(message) };
  runInNewContext(source, {
    window,
    document: {
      getElementById: () => null,
      querySelectorAll: () => [],
      addEventListener(event, callback) {
        if (event === 'visibilitychange') onVisible = callback;
      }
    },
    Date: { now: () => now },
    setTimeout(callback, delay) {
      pending = { callback, delay };
      return 1;
    },
    clearTimeout() { pending = null; }
  });
  const timer = window.BrewTimer;
  timer.bindTea({ id: 'sample', name: '示例茶', steepSchedule: [10, 15] });
  timer.toggleStartPause();
  return {
    timer, notifications, onVisible,
    advance(ms) { now += ms; },
    fire() {
      now += pending.delay;
      pending.callback();
    }
  };
}

test('恢复可见时按实际时间校准，到期只提醒一次', () => {
  const { timer, advance, onVisible, notifications } = setup();
  advance(7300);
  onVisible();
  assert.equal(timer.getState().remaining, 3);
  advance(5000);
  onVisible();
  onVisible();
  assert.equal(timer.getState().remaining, 0);
  assert.equal(timer.getState().running, false);
  assert.equal(notifications.length, 1);
  timer.toggleStartPause();
  assert.equal(timer.getState().remaining, 15);
});

test('暂停续计保留不足一秒的时间，调整时长和重置后仍正确', () => {
  const { timer, advance, onVisible, fire } = setup();
  advance(1600);
  timer.toggleStartPause();
  advance(20000);
  onVisible();
  assert.equal(timer.getState().remaining, 9);
  timer.adjust(5);
  timer.toggleStartPause();
  assert.equal(timer.getState().remaining, 14);
  advance(400);
  onVisible();
  assert.equal(timer.getState().remaining, 13);
  timer.adjust(-5);
  fire();
  assert.equal(timer.getState().remaining, 7);
  timer.reset();
  advance(30000);
  onVisible();
  assert.equal(timer.getState().remaining, 10);
  assert.equal(timer.getState().finished, false);
});
