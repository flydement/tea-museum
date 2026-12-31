const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const app = readFileSync(require.resolve('../js/app.js'), 'utf8');

// 已人工审阅的未转义插值（数字、状态类名、文本模板、受信任的子模板）。
// 新增的插值若不在此表，也没有用 escapeHtml(...) / safeColor(...) 包裹，测试失败：
// 用户数据与数据文件字段进 HTML 前必须转义，颜色必须过 safeColor。
const ALLOWED = new Set([
  "'★'.repeat(note.rating)",
  "Charts.renderSingleRadar(tea)",
  "MAX_COMPARE",
  "Math.min(dy, 260)",
  "Math.min(p.teas.length, MAX_COMPARE)",
  "Math.round(score / 150 * 100)",
  "Object.keys(user.notes).length",
  "String(i + 1).padStart(2, '0')",
  "TEAS.length",
  "TeaTable.renderBrewCalcWidget(tea, 150)",
  "Timer.renderWidget(tea)",
  "a.sub",
  "a.title",
  "active",
  "added ? 'btn-primary' : 'btn-outline'",
  "adviceCells",
  "allUser.tasted.length",
  "brewParamCells",
  "catPills",
  "coldBrewCells",
  "count",
  "currentCat.desc",
  "currentCat.en",
  "currentCat.label",
  "done",
  "emptyTips[state.journalTab]",
  "encodeURIComponent(teaId)",
  "err && err.message ? err.message : '备份文件格式无效'",
  "extraCount",
  "headCols",
  "i % 3 * 50",
  "i < 3 ? 0 : 100",
  "ids.length",
  "idx",
  "idx + 1",
  "idx === 0 ? '主推 · ' : '备选 · '",
  "idx === state.cmdActiveIdx ? 'is-active' : ''",
  "isActive ? 'is-active' : ''",
  "isCompared",
  "isCompared ? 'btn-primary' : 'btn-secondary'",
  "isCompared ? 'is-selected' : ''",
  "isCompared ? '✓ 已加入对比' : '+ 加入对比'",
  "isCompared ? '✓ 已对比' : '+ 对比'",
  "isFav ? 'btn-primary' : 'btn-outline'",
  "isFav ? 'is-active' : ''",
  "isFav ? '♥ 已收藏' : '♡ 收藏'",
  "isFav ? '♥' : '♡'",
  "isFav ? '取消收藏' : '加入收藏'",
  "isFav ? '取消收藏' : '收藏'",
  "isTasted ? '<span class=\"tasted-pill\">✓ 已品鉴</span>' : ''",
  "isTasted ? 'btn-primary' : 'btn-outline'",
  "isTasted ? '✓ 已品鉴' : '○ 标记已品鉴'",
  "item.label",
  "item.region",
  "lines.join('\\n')",
  "name",
  "name === state.compareSnack",
  "name === state.compareSnack ? 'is-active' : ''",
  "new Date().toISOString().slice(0, 10)",
  "note.rating || 0",
  "opt",
  "p.name",
  "p.principle",
  "p.reason",
  "p.teas.length",
  "p.type",
  "page",
  "page + 1",
  "page - 1",
  "page === 1 ? 'disabled' : ''",
  "page === total ? 'disabled' : ''",
  "pairingCells",
  "pct",
  "pick.name",
  "preset.title",
  "q.key",
  "q.title",
  "qk",
  "reasonCells",
  "reg === 'all' ? '全部产区' : escapeHtml(reg)",
  "renderLiquorCup(tea)",
  "renderLiquorCup(tea, 'lg')",
  "renderLiquorCup(tea, 'sm')",
  "rowDiffClass(isSame((t) => currentPairing(t).name))",
  "rowDiffClass(isSame((t) => isColdBrewGood(t)))",
  "rowDiffClass(isSame((t) => t.caffeine))",
  "rowDiffClass(isSame((t) => t.tasteProfile.join(',')))",
  "selected",
  "selected ? 'btn-primary' : 'btn-secondary'",
  "selected ? 'is-selected' : ''",
  "selected.length",
  "sensoryCells",
  "star",
  "star <= (note.rating || 0) ? 'is-filled' : ''",
  "state.brewMethod",
  "state.caffeine",
  "state.category",
  "state.category === cat.id",
  "state.compareDiffOnly ? 'is-diff-mode' : ''",
  "state.compareIds.length",
  "state.pastryCategory === type",
  "state.pastryType",
  "state.region",
  "state.region === reg",
  "state.search.trim()",
  "state.sommelier[q.key] === opt ? 'is-selected' : ''",
  "state.taste",
  "state.view",
  "sum.favoritesAdded",
  "sum.notesAdded",
  "sum.notesKept",
  "sum.notesUpdated",
  "sum.tastedAdded",
  "t",
  "t.aroma",
  "t.brewMethod",
  "t.category",
  "t.enName",
  "t.icon",
  "t.label",
  "t.name",
  "t.origin",
  "t.region",
  "t.tasteProfile.join(' ')",
  "t.waterTemp",
  "targetView",
  "tastedCount",
  "tea.brewMethod",
  "tea.brewRatio || '1:50'",
  "tea.caffeine === '无' ? '<span class=\"taste-tag\">无咖啡因</span>' : ''",
  "tea.category",
  "tea.coldBrew && tea.coldBrew.startsWith('极佳') ? '<span class=\"taste-ta",
  "tea.exhibition ? '对饮笔记' : '风土小记'",
  "tea.infusions",
  "tea.infusions || 3",
  "tea.name",
  "tea.origin",
  "tea.pairings.length",
  "tea.pairings.map((p) => p.name).join(' / ')",
  "tea.steepTime",
  "tea.teaware",
  "tea.waterTemp",
  "total",
  "totalPairings",
  "totalRegions",
  "type === 'all' ? '全部茶点' : escapeHtml(type)",
  "user.favorites.length",
  "user.quizBestScore || 0",
  "visible",
  "what"
]);

// 取出所有「叶子」插值（自身不再含 \${ 的表达式）；嵌套模板按花括号配对递归展开。
function interpolations(src) {
  const out = [];
  const scan = (text) => {
    let i = 0;
    for (;;) {
      i = text.indexOf('${', i);
      if (i < 0) return;
      let depth = 1;
      let j = i + 2;
      while (j < text.length && depth) {
        if (text[j] === '{') depth++;
        else if (text[j] === '}') depth--;
        j++;
      }
      const expr = text.slice(i + 2, j - 1);
      if (expr.includes('${')) scan(expr);
      else out.push(expr.trim().replace(/\s+/g, ' '));
      i = j;
    }
  };
  scan(src);
  return out;
}

test('app.js 模板里的 ${...} 要么转义，要么在审阅白名单内', () => {
  const unknown = interpolations(app)
    .filter((e) => !/^(escapeHtml|safeColor)\(/.test(e))
    .filter((e) => !ALLOWED.has(e.slice(0, 70)));
  assert.deepEqual(unknown, [], '新增未转义插值：请用 escapeHtml()/safeColor()，或人工审阅后加入白名单');
});

test('liquorColor 进模板必须经过 safeColor', () => {
  const raw = interpolations(app).filter((e) => /liquorColor|[Cc]olor\b/.test(e) && !e.startsWith('safeColor('));
  assert.deepEqual(raw, []);
});

test('safeColor 只放行十六进制颜色', () => {
  const m = app.match(/function safeColor\([\s\S]*?\n  }\n/);
  assert.ok(m);
  const safeColor = runInNewContext(`${m[0]}; safeColor`);
  assert.equal(safeColor('#a1b2c3'), '#a1b2c3');
  assert.equal(safeColor('#abc'), '#abc');
  for (const bad of ['red', 'url(x)', '#12', '#ggg', '#fff;}</style><script>', undefined, null, '']) {
    assert.equal(safeColor(bad), '#999999');
  }
});
