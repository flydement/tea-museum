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
