const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const window = {};
for (const file of ['utils', 'tea-data', 'tea-data-extra', 'tea-data-v4', 'tea-data-v5', 'tea-data-v6', 'tea-data-v7', 'tea-data-v8']) {
  const filename = require.resolve('../js/' + file + '.js');
  runInNewContext(readFileSync(filename, 'utf8'), { window }, { filename });
}
const teas = window.TEA_LIBRARY;
const categories = new Set(window.TEA_CATEGORIES.map((c) => c.id));
const TASTES = new Set(['清鲜', '甘甜', '花香', '果蜜', '醇厚', '焙火/烟熏', '辛香/薄荷']);
const CAFFEINE = new Set(['无', '低', '中', '高']);
const SWEETNESS = new Set(['低甜', '微甜', '中甜', '浓甜']);
const TEMP = new Set(['常温', '冰凉', '热食']);
const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0;

test('每款茶的必填文本字段非空，ID 为小写连字符格式', () => {
  const fields = ['id', 'name', 'enName', 'category', 'region', 'origin', 'appearance', 'aroma', 'tasteDesc',
    'waterTemp', 'teaware', 'steepTime', 'brewMethod', 'brewRatio', 'drinkingAdvice', 'liquorName'];
  const problems = [];
  for (const t of teas) {
    for (const f of fields) if (!nonEmpty(t[f])) problems.push(`${t.id}.${f}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id)) problems.push(`${t.id} 非法 ID`);
    if (!categories.has(t.category)) problems.push(`${t.id} 未知分类 ${t.category}`);
  }
  assert.equal(problems.join('\n'), '');
});

test('数值、颜色、枚举字段合法', () => {
  const problems = [];
  for (const t of teas) {
    if (!(t.tempValue >= 50 && t.tempValue <= 100)) problems.push(`${t.id} tempValue ${t.tempValue}`);
    if (!/^#[0-9A-Fa-f]{6}$/.test(t.liquorColor)) problems.push(`${t.id} liquorColor ${t.liquorColor}`);
    if (!CAFFEINE.has(t.caffeine)) problems.push(`${t.id} caffeine ${t.caffeine}`);
    if (!Array.isArray(t.tasteProfile) || t.tasteProfile.length === 0) problems.push(`${t.id} tasteProfile 为空`);
    else for (const tag of t.tasteProfile) if (!TASTES.has(tag)) problems.push(`${t.id} 未知口味 ${tag}`);
    for (const axis of ['aroma', 'sweetness', 'body', 'astringency', 'freshness']) {
      const v = t.flavorRadar && t.flavorRadar[axis];
      if (!(v >= 1 && v <= 5)) problems.push(`${t.id} flavorRadar.${axis}=${v}`);
    }
    if (!Array.isArray(t.bestTime) || t.bestTime.length === 0) problems.push(`${t.id} bestTime`);
  }
  assert.equal(problems.join('\n'), '');
});

test('每款茶至少有 2 道茶点搭配，字段完整，名称不重复', () => {
  const problems = [];
  for (const t of teas) {
    if (!Array.isArray(t.pairings) || t.pairings.length < 2) problems.push(`${t.id} 搭配不足`);
    const names = new Set();
    for (const p of t.pairings) {
      for (const f of ['name', 'type', 'flavorTag', 'principle', 'reason']) if (!nonEmpty(p[f])) problems.push(`${t.id}/${p.name}.${f}`);
      if (p.sweetness && !SWEETNESS.has(p.sweetness)) problems.push(`${t.id}/${p.name} sweetness ${p.sweetness}`);
      if (p.temp && !TEMP.has(p.temp)) problems.push(`${t.id}/${p.name} temp ${p.temp}`);
      if (names.has(p.name)) problems.push(`${t.id} 重复茶点 ${p.name}`);
      names.add(p.name);
    }
  }
  assert.equal(problems.join('\n'), '');
});

test('冲泡参数：分泡表不超过可冲泡次数，且时间均为正整数', () => {
  const problems = [];
  for (const t of teas) {
    if (!Array.isArray(t.steepSchedule) || t.steepSchedule.length === 0) { problems.push(`${t.id} 缺少分泡表`); continue; }
    if (t.steepSchedule.length > t.infusions) problems.push(`${t.id} 分泡表比可冲泡次数多`);
    if (!t.steepSchedule.every((n) => Number.isInteger(n) && n > 0)) problems.push(`${t.id} 时间表含非法值`);
  }
  assert.equal(problems.join('\n'), '');
});

test('特展、预设引用的茶品都存在，每款特展茶只属于一场特展', () => {
  const ids = new Set(teas.map((t) => t.id));
  const seen = new Map();
  for (const e of window.TEA_EXHIBITIONS) {
    assert.equal(e.teaIds.length, 8, e.id);
    for (const id of e.teaIds) {
      assert.ok(ids.has(id), `${e.id} 引用了不存在的 ${id}`);
      assert.ok(!seen.has(id), `${id} 同时属于 ${seen.get(id)} 和 ${e.id}`);
      seen.set(id, e.id);
    }
  }
  for (const p of window.COMPARISON_PRESETS) for (const id of p.teaIds) assert.ok(ids.has(id), `${p.id} 引用了不存在的 ${id}`);
  const presetIds = window.COMPARISON_PRESETS.map((p) => p.id);
  assert.equal(new Set(presetIds).size, presetIds.length, '预设 ID 重复');
});

test('A3-08：enName 全库唯一（不分大小写）', () => {
  const seen = new Map();
  const dup = [];
  for (const t of teas) {
    const k = t.enName.trim().toLowerCase();
    if (seen.has(k)) dup.push(`${seen.get(k)} / ${t.id}`);
    seen.set(k, t.id);
  }
  assert.equal(dup.join('\n'), '');
  assert.ok(teas.some((t) => t.id === 'liubao-dark') && teas.some((t) => t.id === 'guangxi-liubao'));
});

test('A3-09：数据文件里的茶点类型已是规范值，不含旧别名', () => {
  const aliases = ['中式茶点', '西式甜点', '和菓子', '咸口点心', '乳酪轻食', '坚果蜜饯', '香料与地域茶点'];
  const raw = new Set(teas.flatMap((t) => t.pairings.map((p) => p.type)));
  assert.deepEqual(aliases.filter((a) => raw.has(a)), []);
  assert.equal(raw.size, 12);
});
