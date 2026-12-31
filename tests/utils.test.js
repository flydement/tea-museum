const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const window = {};
runInNewContext(readFileSync(require.resolve('../js/utils.js'), 'utf8'), { window });
const { escapeHtml, safeColor } = window.TeaUtils;

test('escapeHtml 转义五个特殊字符，空值给空串，数字转字符串', () => {
  assert.equal(escapeHtml(`<a href="x" onclick='y'>&</a>`), '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;');
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
  assert.equal(escapeHtml(0), '0');
  assert.equal(escapeHtml('a&amp;b'), 'a&amp;amp;b');
});

test('safeColor 只放行 #RGB / #RRGGBB，其余回退', () => {
  assert.equal(safeColor('#7C2014'), '#7C2014');
  assert.equal(safeColor('#abc'), '#abc');
  assert.equal(safeColor('red', '#000000'), '#000000');
  assert.equal(safeColor('#fff;" onload="x', '#111111'), '#111111');
  assert.equal(safeColor(undefined, '#222222'), '#222222');
  assert.match(safeColor('url(x)'), /^#[0-9a-f]{6}$/);
});
