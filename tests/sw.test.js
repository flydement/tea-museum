'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const core = [...sw.match(/const CORE = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const norm = (p) => p.replace(/^\.\//, '');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => norm(m[1]));

test('CORE 每一项都存在于磁盘（缺一个会让整个 install 失败）', () => {
  assert.ok(core.length > 0);
  for (const entry of core) {
    const rel = norm(entry);
    assert.ok(fs.existsSync(path.join(root, rel === '' ? 'index.html' : rel)), `CORE 缺文件：${entry}`);
  }
});

test('index.html 加载的每个脚本都在 CORE 里', () => {
  const set = new Set(core.map(norm));
  for (const s of scripts) assert.ok(set.has(s), `CORE 漏了：${s}`);
});

test('js/ 下没有 index.html 未加载的孤儿文件', () => {
  const set = new Set(scripts);
  for (const f of fs.readdirSync(path.join(root, 'js')).filter((n) => n.endsWith('.js'))) {
    assert.ok(set.has('js/' + f), `孤儿文件：js/${f}`);
  }
});

test('CACHE 形如 tea-museum-vN 且 install 使用 cache:reload', () => {
  assert.match(sw.match(/const CACHE = '([^']+)'/)[1], /^tea-museum-v\d+$/);
  assert.match(sw, /cache:\s*'reload'/);
});

test('activate 只清理 tea-museum- 前缀的旧缓存（同源还有别的项目页）', () => {
  assert.match(sw, /k\.startsWith\('tea-museum-'\) && k !== CACHE/);
});
