const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const read = (f) => readFileSync(join(root, f), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script\b([^>]*)><\/script>/g)].map((m) => ({
  defer: /\bdefer\b/.test(m[1]),
  src: (m[1].match(/src="\.\/([^"]+)"/) || [])[1]
}));

test('页面脚本全部存在且使用 defer', () => {
  assert.ok(scripts.length > 0);
  for (const s of scripts) {
    assert.ok(s.src && existsSync(join(root, s.src)), s.src);
    assert.ok(s.defer, s.src + ' 缺少 defer');
  }
});

test('页面引用的本地资源都存在', () => {
  const refs = [...html.matchAll(/(?:href|src|srcset)="\.\/([^"#?]+)"/g)].map((m) => m[1]);
  for (const ref of refs) assert.ok(existsSync(join(root, ref)), ref);
});

test('app.js 用 getElementById 引用的元素在 index.html 中存在', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const app = read('js/app.js');
  const templates = ['app', 'tea-table', 'brew-timer', 'charts'].map((f) => read(`js/${f}.js`)).join('\n');
  const dynamic = new Set([...templates.matchAll(/\bid="([^"$]+)"/g)].map((m) => m[1]));
  const used = [...app.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]).filter((id) => !dynamic.has(id));
  assert.ok(used.length > 100);
  const missing = [...new Set(used)].filter((id) => !ids.has(id));
  assert.deepEqual(missing, []);
});

test('HTML 中 id 不重复', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  assert.deepEqual(dup, []);
});

test('Service Worker 预缓存清单覆盖页面脚本且文件存在', () => {
  const sw = read('sw.js');
  const core = [...sw.match(/const CORE = \[([\s\S]*?)\];/)[1].matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]);
  for (const f of core.filter(Boolean)) assert.ok(existsSync(join(root, f)), f);
  for (const s of scripts) assert.ok(core.includes(s.src), s.src + ' 未预缓存');
  assert.ok(core.includes('styles.css'));
});

test('manifest 可解析且图标存在', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  assert.ok(m.name && m.start_url);
  for (const icon of m.icons) assert.ok(existsSync(join(root, icon.src)), icon.src);
});

test('README 与 meta 描述中的馆藏数字与数据一致', () => {
  const vm = require('node:vm');
  const window = {};
  for (const f of ['utils', 'tea-data', 'tea-data-extra', 'tea-data-v4', 'tea-data-v5', 'tea-data-v6', 'tea-data-v7', 'tea-data-v8']) {
    vm.runInNewContext(read(`js/${f}.js`), { window }, { filename: f });
  }
  const teas = window.TEA_LIBRARY;
  const pairings = teas.flatMap((t) => t.pairings);
  const counts = {
    teas: teas.length,
    pastries: new Set(pairings.map((p) => p.name)).size,
    pairings: pairings.length
  };
  const desc = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(desc.includes(`${counts.teas} 款茶饮`), 'meta description 茶数');
  assert.ok(desc.includes(`${counts.pastries} 款茶点`), 'meta description 茶点数');
  assert.ok(desc.includes(`${counts.pairings} 组精选搭配`), 'meta description 搭配数');
  const readme = read('README.md');
  assert.match(readme, new RegExp(`茶品档案[\\d |]*\\| ${counts.teas} \\|`));
  assert.match(readme, new RegExp(`茶点名称[\\d |]*\\| ${counts.pastries} \\|`));
  assert.match(readme, new RegExp(`茶与茶点搭配[\\d |]*\\| ${counts.pairings} \\|`));
});
