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

test('页面引用的本地资源都存在（srcset / imagesrcset 逐个候选检查）', () => {
  const refs = [];
  for (const m of html.matchAll(/\b(href|src|srcset|imagesrcset)="([^"]+)"/g)) {
    const candidates = /srcset$/.test(m[1]) ? m[2].split(',') : [m[2]];
    for (const c of candidates) {
      const url = c.trim().split(/\s+/)[0];
      if (url.startsWith('./')) refs.push(url.slice(2).replace(/[#?].*$/, ''));
    }
  }
  assert.ok(refs.includes('assets/hero-tea-640.webp') && refs.includes('assets/hero-tea-960.webp') && refs.includes('assets/hero-tea.webp'));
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
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(manifest.description.includes(`${counts.teas} 款茶饮`), 'manifest 茶数');
  assert.ok(manifest.description.includes(`${counts.pastries} 款茶点`), 'manifest 茶点数');
  assert.ok(manifest.description.includes(`${counts.pairings} 组搭配`), 'manifest 搭配数');
  assert.match(readme, new RegExp(`茶品档案[\\d |]*\\| ${counts.teas} \\|`));
  assert.match(readme, new RegExp(`茶点名称[\\d |]*\\| ${counts.pastries} \\|`));
  assert.match(readme, new RegExp(`茶与茶点搭配[\\d |]*\\| ${counts.pairings} \\|`));
});

const pngSize = (f) => {
  const b = readFileSync(join(root, f));
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

test('manifest 图标：192/512 PNG、maskable、apple-touch-icon 尺寸正确', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  const pick = (size, purpose) => m.icons.find((i) => i.sizes === size && i.purpose === purpose && i.type === 'image/png');
  for (const [size, purpose] of [['192x192', 'any'], ['512x512', 'any'], ['512x512', 'maskable']]) {
    const icon = pick(size, purpose);
    assert.ok(icon, `${size} ${purpose}`);
    assert.deepEqual(pngSize(icon.src), size.split('x').map(Number), icon.src);
  }
  assert.match(html, /<link rel="apple-touch-icon" href="\.\/assets\/apple-touch-icon\.png"/);
  assert.deepEqual(pngSize('assets/apple-touch-icon.png'), [180, 180]);
  // manifest 由 js/pwa.js 在 http(s) 下注入；静态 link 会让 file:// 打开时报 CORS 错
  assert.doesNotMatch(html, /<link rel="manifest"/);
  assert.match(read('js/pwa.js'), /link\.rel = 'manifest'[\s\S]*\.\/manifest\.webmanifest/);
});

test('社交分享：og-cover 为 1200x630 并带 og/twitter 标签', () => {
  const b = readFileSync(join(root, 'assets/og-cover.jpg'));
  let i = 2, w, h;
  while (i < b.length) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc2) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
    i += 2 + b.readUInt16BE(i + 2);
  }
  assert.deepEqual([w, h], [1200, 630]);
  for (const re of [/og:image:width" content="1200"/, /og:image:height" content="630"/, /og:image:alt" content="[^"]+"/,
    /twitter:card" content="summary_large_image"/, /twitter:image" content="[^"]*og-cover\.jpg"/, /og:image" content="[^"]*og-cover\.jpg"/]) {
    assert.match(html, re);
  }
});

test('hero 图：srcset 候选与 preload 的 imagesrcset 一致', () => {
  const srcset = html.match(/<source srcset="([^"]+)"/)[1];
  const preload = html.match(/<link rel="preload"[^>]*imagesrcset="([^"]+)"/)[1];
  assert.equal(srcset, preload);
  assert.match(html, /<link rel="preload"[^>]*imagesizes="[^"]+"/);
});

test('CSP meta：script-src 仅 self，页面无内联脚本与 on* 处理器', () => {
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /(^|; )script-src 'self'(;|$)/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'none'/);
  assert.doesNotMatch(csp, /unsafe-eval|script-src[^;]*unsafe-inline/);
  assert.doesNotMatch(html, /\son[a-z]+\s*=\s*"/i);
  // 只有 JSON-LD 数据块可以带内容；type 非 JS 的数据块不执行，所以不违反 script-src 'self'。
  for (const m of html.matchAll(/<script\b([^>]*)>([^<]+)<\/script>/g)) {
    assert.match(m[1], /type="application\/ld\+json"/);
  }
});

test('JSON-LD：恰好一个 WebSite 块且可解析', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const data = JSON.parse(blocks[0][1]);
  assert.equal(data['@type'], 'WebSite');
});

test('无障碍标记：手账 tab、初始 aria-pressed/aria-current、h1 标题、可见文字入名称', () => {
  const tabs = [...html.matchAll(/<button[^>]*data-journal-tab="[^"]+"[^>]*>/g)].map((m) => m[0]);
  assert.equal(tabs.length, 3);
  for (const t of tabs) assert.match(t, /role="tab"[^>]*aria-selected="(true|false)"[^>]*aria-controls="myListGrid"/);
  assert.match(html, /id="myListGrid"[^>]*role="tabpanel"/);
  assert.match(html, /id="journalSubtabs" role="tablist"/);
  for (const m of html.matchAll(/<button[^>]*class="quick-pill"[^>]*>/g)) assert.match(m[0], /aria-pressed="false"/);
  assert.match(html, /id="navGallery"[^>]*aria-current="page"/);
  assert.match(html, /class="mobile-tab is-active" data-mobile-view="gallery" aria-current="page"/);
  for (const id of ['pastryViewTitle', 'compareViewTitle', 'myListViewTitle']) {
    assert.match(html, new RegExp(`<h1 [^>]*id="${id}" tabindex="-1"`));
  }
  assert.match(html, /id="brandLink" aria-label="清茗志[^"]*"/);
  assert.match(html, /id="openCmdBtn"[^>]*aria-label="⌘K[^"]*"/);
  assert.match(html, /id="themeToggleBtn"[^>]*aria-label="青瓷主题，点按切换"/);
});
