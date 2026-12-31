const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const app = readFileSync(require.resolve('../js/app.js'), 'utf8');
const storage = readFileSync(require.resolve('../js/storage.js'), 'utf8');

test('app.js / storage.js 不含 eval、new Function 与内联事件属性（CSP script-src self）', () => {
  for (const src of [app, storage]) {
    assert.doesNotMatch(src, /\beval\s*\(|new\s+Function\b/);
    assert.doesNotMatch(src, /\son(click|change|input|load|error|keydown)\s*=\s*["']/i);
  }
});

test('子标签、切换按钮与主题按钮的 aria 状态随状态更新', () => {
  assert.match(app, /setAttribute\('aria-selected', String\(on\)\)/);
  assert.match(app, /setAttribute\('aria-pressed', String\(on\)\)/);
  assert.match(app, /setAttribute\('aria-current', view === id/);
  assert.match(app, /\$\{t\.label\}主题，点按切换/);
  assert.match(app, /function initToggleStates/);
  assert.match(app, /initToggleStates\(\);/);
});

test('视图切换后聚焦标题；笔记关闭时自动保存并带标签', () => {
  assert.match(app, /function focusViewHeading/);
  assert.match(app, /setAttribute\('tabindex', '-1'\)/);
  assert.match(app, /commitNote\(false\);\n\s+state\.activeDetailId = null;/);
  assert.match(app, /id="personalNoteInput"\n\s+aria-label=/);
});

test('保留对外接口：TeaMuseumToast 与计时器静音接口', () => {
  assert.match(app, /window\.TeaMuseumToast = showToast/);
  assert.match(storage, /isTimerMuted\(\)/);
  assert.match(storage, /setTimerMuted\(muted\)/);
  assert.match(storage, /tea_museum_user_state_v2/);
});

test('导入流程先预览、再确认、才写入', () => {
  const i = app.indexOf('previewBackupJson');
  const j = app.indexOf('window.confirm', i);
  const k = app.indexOf('importBackupJson(raw)', j);
  assert.ok(i > 0 && j > i && k > j);
});
