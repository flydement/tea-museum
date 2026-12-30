const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const window = {};
for (const file of ['utils', 'tea-data', 'tea-data-extra', 'tea-data-v4', 'tea-data-v5', 'tea-data-v6', 'tea-data-v7', 'tea-data-v8', 'tea-table']) {
  const filename = require.resolve('../js/' + file + '.js');
  runInNewContext(readFileSync(filename, 'utf8'), { window }, { filename });
}
const { TEA_LIBRARY: teas, TEA_CATEGORIES: categories, TEA_EXHIBITIONS: exhibits,
  COMPARISON_PRESETS: presets, TeaTable: table } = window;
const byId = new Map(teas.map(t => [t.id, t]));
const pairings = teas.flatMap(t => t.pairings);

test('图鉴统计分别计算茶品、茶点名称与搭配关系', () => {
  assert.equal(teas.length, 168);
  assert.equal(byId.size, teas.length);
  assert.equal(new Set(teas.map(t => t.name)).size, teas.length);
  assert.equal(new Set(teas.map(t => t.region)).size, 11);
  assert.equal(categories.length - 1, 11);
  assert.equal(pairings.length, 508);
  assert.equal(new Set(pairings.map(p => p.name)).size, 347);
  for (const tea of teas) {
    assert.ok(categories.some(c => c.id === tea.category), tea.id);
    assert.equal(new Set(tea.pairings.map(p => p.name)).size, tea.pairings.length);
  }
});

test('十场特展覆盖 80 款不同茶品，160 道新点心各有两条独立配茶理由', () => {
  assert.equal(exhibits.length, 10);
  const ids = exhibits.flatMap(e => e.teaIds);
  assert.equal(new Set(ids).size, 80);
  const reasons = new Map();
  for (const id of ids) {
    const tea = byId.get(id);
    assert.equal(tea.pairings.length, 4);
    assert.equal(tea.infusions, tea.steepSchedule.length);
    assert.ok(tea.steepSchedule.every(n => Number.isInteger(n) && n > 0));
    assert.match(tea.liquorColor, /^#[A-F0-9]{6}$/);
    for (const axis of ['aroma','sweetness','body','astringency','freshness']) {
      assert.ok(tea.flavorRadar[axis] >= 1 && tea.flavorRadar[axis] <= 5, id);
    }
    for (const p of tea.pairings) {
      assert.ok(p.reason && p.principle && p.type && p.temp && p.texture && p.sweetness);
      if (!reasons.has(p.name)) reasons.set(p.name, new Set());
      reasons.get(p.name).add(p.reason);
    }
  }
  assert.equal(reasons.size, 160);
  for (const [name, values] of reasons) assert.equal(values.size, 2, name);
});

test('对比预设与特展茶席引用有效，按五人份换算', () => {
  assert.equal(presets.length, 22);
  for (const p of presets) {
    assert.ok(p.teaIds.length >= 2 && p.teaIds.length <= 4);
    assert.ok(p.teaIds.every(id => byId.has(id)), p.id);
  }
  table.setGuests(5);
  for (const e of exhibits) {
    assert.equal(e.teaIds.length, 8);
    table.setScene(e.id);
    const text = table.getPlanText(teas);
    assert.ok(text.includes(e.scene));
    for (const id of e.teaIds.slice(0, 2)) {
      const tea = byId.get(id);
      const ratio = Number(tea.brewRatio.match(/1:(\d+)/)[1]);
      assert.ok(text.includes(tea.name + '（' + (Math.round(11000 / ratio) / 10) + 'g / 1100ml'));
    }
  }
});

test('以点寻茶测验排除同一茶点的其他正确答案', () => {
  for (let i = 0; i < 100; i++) {
    table.startQuiz(teas);
    table.nextQuizQuestion();
    const html = table.renderQuizHtml();
    const snack = html.match(/「([^」]+)」/)[1];
    const answers = [...html.matchAll(/data-quiz-opt="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(answers).size, 4);
    const paired = teas.filter(t => answers.includes(t.name) && t.pairings.some(p => p.name === snack));
    assert.equal(paired.length, 1, snack);
  }
});
