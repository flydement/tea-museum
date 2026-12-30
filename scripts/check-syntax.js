// 零依赖语法检查：对 js/、sw.js、scripts/ 下所有脚本执行 node --check
const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');

const root = join(__dirname, '..');
const files = [
  ...readdirSync(join(root, 'js')).filter((f) => f.endsWith('.js')).map((f) => join(root, 'js', f)),
  join(root, 'sw.js'),
  ...readdirSync(__dirname).filter((f) => f.endsWith('.js')).map((f) => join(__dirname, f))
];
let failed = 0;
for (const file of files) {
  const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (r.status !== 0) { failed++; console.error(r.stderr); }
}
console.log(`${files.length - failed}/${files.length} 个文件语法通过`);
process.exit(failed ? 1 : 0);
