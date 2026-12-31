const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = readFileSync(require.resolve('../js/storage.js'), 'utf8');

function load(initial, { failWrites = false } = {}) {
  const store = new Map(initial === undefined ? [] : [['tea_museum_user_state_v2', initial]]);
  const window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => { if (failWrites) throw new Error('quota'); store.set(k, v); }
    }
  };
  runInNewContext(source, { window, Date });
  return { api: window.TeaStorage, store };
}

test('损坏或缺失的存档回退到默认值', () => {
  for (const raw of [undefined, '{bad json', 'null']) {
    const { api } = load(raw);
    assert.equal(api.getCompareIds().length, 0);
    assert.equal(api.getTheme(), 'celadon');
    assert.equal(api.getViewMode(), 'grid');
  }
});

test('存档字段按类型清洗', () => {
  const { api } = load(JSON.stringify({ favorites: 'x', theme: 'neon', viewMode: 'list', recentIds: Array.from({ length: 20 }, (_, i) => 'id' + i), quizBestScore: 'abc' }));
  assert.equal(api.getAll().favorites.length, 0);
  assert.equal(api.getTheme(), 'celadon');
  assert.equal(api.getViewMode(), 'list');
  assert.equal(api.getRecentIds().length, 8);
  assert.equal(api.getAll().quizBestScore, 0);
});

test('收藏与已品鉴可切换并写入存储', () => {
  const { api, store } = load();
  assert.equal(api.toggleFavorite('a'), true);
  assert.equal(api.isFavorite('a'), true);
  assert.equal(api.toggleFavorite('a'), false);
  api.toggleTasted('b');
  assert.deepEqual(JSON.parse(store.get('tea_museum_user_state_v2')).tasted, ['b']);
});

test('笔记为空时删除，最近浏览去重并限长 6', () => {
  const { api } = load();
  api.saveNote('a', 4, ' 好茶 ');
  assert.equal(api.getNote('a').text, '好茶');
  api.saveNote('a', 0, '');
  assert.equal(api.getNote('a').rating, 0);
  for (const id of 'abcdefgh') api.pushRecent(id);
  api.pushRecent('c');
  const recent = api.getRecentIds();
  assert.equal(recent.length, 6);
  assert.equal(recent[0], 'c');
  assert.equal(new Set(recent).size, 6);
});

test('写入失败时不抛错，内存状态仍可用', () => {
  const { api } = load(undefined, { failWrites: true });
  assert.doesNotThrow(() => api.toggleFavorite('a'));
  assert.equal(api.isFavorite('a'), true);
});

test('测验记录累计次数并保留最高分', () => {
  const { api } = load();
  api.recordQuiz(5);
  api.recordQuiz(3);
  assert.equal(api.getAll().quizCompleted, 2);
  assert.equal(api.getAll().quizBestScore, 5);
});

test('存档中的异常评分、文本和 ID 被限定在安全范围', () => {
  const { api } = load(JSON.stringify({
    favorites: ['a', 'a', 1, null, {}, 'b'],
    notes: {
      ok: { rating: 4, text: 'x' },
      huge: { rating: 1e9, text: 'y' },
      negative: { rating: -3, text: 'z' },
      text: { rating: 'abc', text: 5 },
      empty: { rating: 0, text: '' },
      long: { rating: 1, text: 'a'.repeat(5000) },
      str: 'oops'
    }
  }));
  assert.equal(api.getAll().favorites.join(), 'a,b');
  const notes = api.getAll().notes;
  assert.equal(notes.ok.rating, 4);
  assert.equal(notes.huge.rating, 5);
  assert.equal(notes.negative.rating, 0);
  assert.equal(notes.text, undefined);
  assert.equal(notes.empty, undefined);
  assert.equal(notes.long.text.length, 2000);
  assert.equal(notes.str, undefined);
});

test('导入备份时同样清洗，并与现有数据合并', () => {
  const { api } = load();
  api.toggleFavorite('mine');
  api.importBackupJson(JSON.stringify({
    data: { favorites: ['theirs', 5], notes: { t: { rating: 99, text: 'hi' }, __proto__: { rating: 1, text: 'p' } } }
  }));
  assert.equal(api.getAll().favorites.join(), 'theirs,mine');
  assert.equal(api.getNote('t').rating, 5);
  assert.equal(Object.keys(api.getAll().notes).join(), 't');
  assert.throws(() => api.importBackupJson('123'));
});

// ---- 第二轮：备份导入、存档版本、写入失败提示 ----
const backup = (data, extra = {}) => JSON.stringify({ app: 'tea-museum', version: 3, data, ...extra });

test('导入：形状不对直接报错，不写入', () => {
  const { api, store } = load();
  const bad = ['', '{bad', '[]', '"x"', '{}', '{"data":[]}', '{"data":{"favorites":"a"}}', '{"data":{"notes":[]}}',
    '{"app":"other","data":{"favorites":["a"]}}', '{"schemaVersion":99,"data":{"favorites":["a"]}}', '{"foo":1}'];
  for (const raw of bad) assert.throws(() => api.importBackupJson(raw), raw);
  assert.equal(store.has('tea_museum_user_state_v2'), false);
  assert.equal(api.getAll().favorites.length, 0);
});

test('导入：超过 1MB 的文件被拒绝', () => {
  const { api } = load();
  assert.throws(() => api.previewBackupJson(backup({ favorites: ['a'] }, { pad: 'x'.repeat(1024 * 1024) })), /过大/);
});

test('导入：评分与测验最高分限定在 0-5', () => {
  const { api } = load();
  api.importBackupJson(backup({ quizBestScore: 999, notes: { a: { rating: 77, text: 't', updatedAt: 1 } } }));
  assert.equal(api.getAll().quizBestScore, 5);
  assert.equal(api.getNote('a').rating, 5);
  const { api: b } = load(JSON.stringify({ quizBestScore: 1e9 }));
  assert.equal(b.getAll().quizBestScore, 5);
});

test('导入：预览不写入，摘要与随后的导入一致', () => {
  const { api, store } = load();
  api.toggleFavorite('mine');
  api.saveNote('n1', 3, 'local');
  const before = store.get('tea_museum_user_state_v2');
  const raw = backup({ favorites: ['mine', 'new'], tasted: ['t'], notes: { n1: { rating: 1, text: 'old', updatedAt: 1 }, n2: { rating: 2, text: 'x', updatedAt: 5 } } });
  const s = api.previewBackupJson(raw);
  assert.equal(store.get('tea_museum_user_state_v2'), before);
  assert.deepEqual({ ...s }, { favoritesAdded: 1, tastedAdded: 1, notesAdded: 1, notesUpdated: 0, notesKept: 1, quizBestUpdated: false });
  assert.deepEqual({ ...api.importBackupJson(raw) }, { ...s });
  assert.equal(api.getNote('n1').text, 'local');
});

test('导入：同一笔记 id 上 updatedAt 较新的一方胜出', () => {
  const { api } = load(JSON.stringify({ notes: { a: { rating: 2, text: 'local', updatedAt: 100 } } }));
  api.importBackupJson(backup({ notes: { a: { rating: 4, text: 'newer', updatedAt: 200 } } }));
  assert.equal(api.getNote('a').text, 'newer');
  api.importBackupJson(backup({ notes: { a: { rating: 1, text: 'older', updatedAt: 50 } } }));
  assert.equal(api.getNote('a').text, 'newer');
});

test('存档带 schemaVersion，备份文件也带', () => {
  const { api, store } = load();
  api.toggleFavorite('a');
  assert.equal(JSON.parse(store.get('tea_museum_user_state_v2')).schemaVersion, 1);
  assert.equal(JSON.parse(api.exportBackupJson()).schemaVersion, 1);
});

test('写入失败：每个会话只弹一次提示', () => {
  const toasts = [];
  const store = new Map();
  const window = {
    TeaMuseumToast: (m) => toasts.push(m),
    localStorage: { getItem: () => null, setItem: () => { throw new Error('quota'); } }
  };
  runInNewContext(source, { window, Date });
  window.TeaStorage.toggleFavorite('a');
  window.TeaStorage.toggleFavorite('b');
  assert.equal(toasts.length, 1);
  assert.equal(store.size, 0);
});

test('未知 id 只在内存里不计入等级与统计，不写回存档', () => {
  const { api, store } = load(JSON.stringify({ tasted: ['a', 'gone1', 'gone2', 'gone3'], favorites: ['gone4'] }));
  const withGhosts = api.getRankInfo(10).nextHint;
  api.setKnownIds(['a']);
  assert.equal(api.getKnownView().tasted.join(), 'a');
  assert.equal(api.getKnownView().favorites.length, 0);
  assert.notEqual(api.getRankInfo(10).nextHint, withGhosts);
  assert.match(api.getRankInfo(10).nextHint, /1\/10/);
  api.toggleFavorite('a');
  const saved = JSON.parse(store.get('tea_museum_user_state_v2'));
  assert.equal(saved.tasted.length, 4);
  assert.ok(saved.favorites.includes('gone4'));
});

test('往返：9243e42 的旧 storage.js 能读新版写出的存档，导入新版备份', () => {
  const oldSrc = readFileSync(require.resolve('./fixtures/storage-9243e42.js'), 'utf8');
  const { api, store } = load();
  api.toggleFavorite('f1');
  api.toggleTasted('t1');
  api.saveNote('n1', 4, '好茶');
  api.setTheme('night');
  api.setViewMode('list');
  api.setCompareIds(['a', 'b']);
  api.pushRecent('r1');
  api.recordQuiz(4);
  const raw = store.get('tea_museum_user_state_v2');
  const mem = new Map([['tea_museum_user_state_v2', raw]]);
  const win = { localStorage: { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v) } };
  runInNewContext(oldSrc, { window: win, Date });
  const old = win.TeaStorage;
  assert.equal(old.isFavorite('f1'), true);
  assert.equal(old.isTasted('t1'), true);
  assert.equal(old.getNote('n1').text, '好茶');
  assert.equal(old.getNote('n1').rating, 4);
  assert.equal(old.getTheme(), 'night');
  assert.equal(old.getViewMode(), 'list');
  assert.deepEqual(old.getCompareIds(), ['a', 'b']);
  assert.deepEqual(old.getRecentIds(), ['r1']);
  assert.equal(old.getAll().quizBestScore, 4);
  // 旧版导入新版导出的备份
  const win2 = { localStorage: { getItem: () => null, setItem() {} } };
  runInNewContext(oldSrc, { window: win2, Date });
  win2.TeaStorage.importBackupJson(api.exportBackupJson());
  assert.equal(win2.TeaStorage.isFavorite('f1'), true);
  assert.equal(win2.TeaStorage.getNote('n1').text, '好茶');
  // 新版读旧版写出的存档
  old.toggleFavorite('f2');
  const { api: again } = load(mem.get('tea_museum_user_state_v2'));
  assert.equal(again.isFavorite('f2'), true);
  assert.equal(again.getNote('n1').rating, 4);
});
