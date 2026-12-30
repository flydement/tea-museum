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
  const { api } = load(JSON.stringify({ favorites: 'x', theme: 'neon', viewMode: 'list', recentIds: Array(20).fill('a'), quizBestScore: 'abc' }));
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
