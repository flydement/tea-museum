const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const window = {};
for (const file of ['utils', 'tea-data', 'tea-data-extra', 'tea-data-v4', 'tea-data-v5', 'tea-data-v6', 'tea-logic']) {
  const filename = require.resolve('../js/' + file + '.js');
  runInNewContext(readFileSync(filename, 'utf8'), { window, setTimeout, clearTimeout }, { filename });
}
const L = window.TeaLogic;
const teas = window.TEA_LIBRARY;
L.normalizePairingTypes(teas);
const index = L.buildSearchIndex(teas);
const base = () => ({
  category: 'all', region: 'all', taste: 'all', brewMethod: 'all', caffeine: 'all',
  pastryType: 'all', search: '', sort: 'default', quickFilters: new Set()
});
const run = (over, isFavorite = null) => L.filterTeas(teas, { ...base(), ...over }, { searchIndex: index, isFavorite });

test('无筛选条件时返回全部茶品，且不修改原数组顺序', () => {
  const before = teas.map((t) => t.id).join();
  assert.equal(run({}).length, 136);
  run({ sort: 'name' });
  assert.equal(teas.map((t) => t.id).join(), before);
});

test('关键词为空格分隔的 AND 查询，大小写不敏感', () => {
  assert.equal(run({ search: '乌龙' }).length, 25);
  assert.equal(run({ search: '无咖啡因 清鲜' }).length, 9);
  assert.equal(run({ search: 'xyz不存在' }).length, 0);
  assert.equal(run({ search: '  ' }).length, 136);
  assert.equal(run({ search: 'GREEN' }).length, run({ search: 'green' }).length);
});

test('分类、地区、咖啡因等条件相交', () => {
  const cat = teas[0].category;
  const r = run({ category: cat, caffeine: '无' });
  assert.ok(r.every((t) => t.category === cat && t.caffeine === '无'));
  assert.equal(run({ category: '不存在' }).length, 0);
});

test('快捷筛选：无咖啡因、收藏', () => {
  const r = run({ quickFilters: new Set(['caffeine-free']) });
  assert.ok(r.length > 0 && r.every((t) => t.caffeine === '无'));
  const fav = new Set([teas[3].id, teas[5].id]);
  const f = run({ quickFilters: new Set(['favorites']) }, (id) => fav.has(id));
  assert.equal(JSON.stringify(f.map((t) => t.id).sort()), JSON.stringify([...fav].sort()));
});

test('排序：水温升降序、中文名', () => {
  const asc = run({ sort: 'temp-asc' }).map((t) => t.tempValue);
  assert.equal(JSON.stringify(asc), JSON.stringify([...asc].sort((a, b) => a - b)));
  const desc = run({ sort: 'temp-desc' }).map((t) => t.tempValue);
  assert.equal(JSON.stringify(desc), JSON.stringify([...desc].sort((a, b) => b - a)));
});

test('茶点类型别名归一后，不再残留旧名称', () => {
  const old = Object.keys(L.PASTRY_TYPE_MAP);
  assert.ok(teas.flatMap((t) => t.pairings).every((p) => !old.includes(p.type)));
});

test('荐茶：选择无咖啡因时只返回无咖啡因茶，结果按分数降序', () => {
  const prefs = { time: '午后小憩', caffeine: '无咖啡因', flavor: '清鲜花果', method: '不限' };
  const top = L.recommendTeas(teas, prefs);
  assert.equal(top.length, 3);
  assert.ok(top.every((r) => r.tea.caffeine === '无'));
  assert.ok(top[0].score >= top[1].score && top[1].score >= top[2].score);
});

test('荐茶评分：无偏好时为基础分 50', () => {
  const prefs = { time: '', caffeine: '不限', flavor: '', method: '不限' };
  const tea = { bestTime: [], tasteProfile: [], flavorRadar: { astringency: 3 }, caffeine: '中', brewMethod: 'x' };
  assert.equal(L.scoreTeaForSommelier(tea, prefs), 50);
  assert.equal(L.scoreTeaForSommelier(tea, { ...prefs, caffeine: '提神浓郁' }), 62);
});

test('茶点目录按名称去重，共 283 款，按搭配茶数降序', () => {
  const cat = L.buildPastryCatalog(teas);
  assert.equal(cat.length, 283);
  for (let i = 1; i < cat.length; i++) assert.ok(cat[i - 1].teas.length >= cat[i].teas.length);
  assert.ok(cat.every((p) => p.searchText === p.searchText.toLowerCase()));
});

test('hexToLuminance 支持三位与六位色值，非法值不抛错', () => {
  assert.equal(L.hexToLuminance('#fff'), L.hexToLuminance('#ffffff'));
  assert.ok(L.hexToLuminance('#ffffff') > L.hexToLuminance('#000000'));
  assert.doesNotThrow(() => L.hexToLuminance(undefined));
});

test('debounce 只执行最后一次调用', async () => {
  const calls = [];
  const fn = L.debounce((v) => calls.push(v), 10);
  fn(1); fn(2); fn(3);
  await new Promise((r) => setTimeout(r, 40));
  assert.deepEqual([...calls], [3]);
});
