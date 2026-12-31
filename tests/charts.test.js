const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const window = {};
for (const file of ['utils', 'charts']) {
  const filename = require.resolve('../js/' + file + '.js');
  runInNewContext(readFileSync(filename, 'utf8'), { window }, { filename });
}
const C = window.TeaCharts;
const EVIL = '"><script>alert(1)</script><img src=x onerror=alert(1)>';
const tea = (over = {}) => ({
  id: 't', name: '示例', liquorName: '琥珀', liquorColor: '#7C2014', liquorRim: '#B94D33',
  flavorRadar: { freshness: 3, aroma: 4, sweetness: 2, body: 5, astringency: 1 }, ...over
});
// 模板自己的标签之外，不应出现来自数据的标签
const injected = (html) => /<(script|img)\b/i.test(html);

test('茶汤杯：合法颜色原样输出，恶意颜色被回退', () => {
  assert.match(C.renderLiquorCup(tea()), /#B94D33 0%, #7C2014 78%/);
  const html = C.renderLiquorCup(tea({ liquorColor: EVIL, liquorRim: EVIL, liquorName: EVIL }));
  assert.equal(injected(html), false);
  assert.ok(!html.includes(EVIL));
});

test('单茶雷达图：恶意名称、颜色、数值都不产生标签', () => {
  const html = C.renderSingleRadar(tea({ name: EVIL, liquorColor: EVIL, flavorRadar: { aroma: EVIL } }));
  assert.equal(injected(html), false);
  assert.match(C.renderSingleRadar(tea()), /<svg[^>]*role="img"/);
  assert.equal((C.renderSingleRadar(tea()).match(/<circle/g) || []).length, 5);
});

test('对比雷达图：空列表给空串，恶意名称被转义，每款茶一个多边形', () => {
  assert.equal(C.renderCompareRadar([]), '');
  const html = C.renderCompareRadar([tea({ name: EVIL }), tea({ name: 'B' })]);
  assert.equal(injected(html), false);
  assert.equal((html.match(/stroke-width="2.2"/g) || []).length, 2);
});
