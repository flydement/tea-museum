const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

// 可复位的伪随机数：同一种子下两次开测验得到同一套题，便于先探出答案再答对
let seed = 1;
const SeededMath = Object.create(Math);
SeededMath.random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const window = {};
for (const file of ['utils', 'tea-data', 'tea-data-extra', 'tea-data-v4', 'tea-data-v5', 'tea-data-v6', 'tea-data-v7', 'tea-data-v8', 'tea-table']) {
  const filename = require.resolve('../js/' + file + '.js');
  runInNewContext(readFileSync(filename, 'utf8'), { window, Math: SeededMath }, { filename });
}
const T = window.TeaTable;
const teas = window.TEA_LIBRARY;

test('茶席：场景与人数按钮带 aria-pressed，选中项为 true 且唯一', () => {
  T.setGuests(3);
  const html = T.renderBuilderHtml(teas);
  const scenes = [...html.matchAll(/<button[^>]*data-table-scene="([^"]+)"[^>]*>/g)];
  const guests = [...html.matchAll(/<button[^>]*data-table-guests="(\d)"[^>]*>/g)];
  assert.ok(scenes.length >= 2);
  assert.equal(guests.length, 6);
  for (const m of [...scenes, ...guests]) assert.match(m[0], /aria-pressed="(true|false)"/);
  assert.equal(guests.filter((m) => m[0].includes('aria-pressed="true"')).length, 1);
  assert.match(guests[2][0], /aria-pressed="true"/);
  assert.equal(scenes.filter((m) => m[0].includes('aria-pressed="true"')).length, 1);
});

test('茶席：生成清单含主副茶与 2–3 份/人的提示，纯文本含各段', () => {
  T.setGuests(4);
  const html = T.renderBuilderHtml(teas);
  assert.match(html, /建议准备 8–12 份小点/);
  const text = T.getPlanText(teas);
  for (const key of ['【清茗志 · 定制茶席单】', '主茶：', '副茶：', '品饮顺序：', '茶点清单：', '氛围建议：']) assert.ok(text.includes(key), key);
  assert.match(text, /（4人份）/);
});

test('测验：5 题，答对加分、答错不加分，重复作答无效，满 5 题后结算并回调', () => {
  T.startQuiz(teas);
  let finished = null;
  let expected = 0;
  for (let i = 0; i < 5; i++) {
    const html = T.renderQuizHtml();
    assert.match(html, new RegExp(`第 ${i + 1} / 5 题`));
    const opts = [...html.matchAll(/data-quiz-opt="([^"]*)"/g)].map((m) => m[1]);
    assert.ok(opts.length >= 2);
    // 答对的选项会在作答后带 is-correct
    T.answerQuiz('__no_such_option__', (s) => { finished = s; });
    const after = T.renderQuizHtml();
    const correct = /quiz-opt-btn is-correct[^>]*data-quiz-opt="([^"]*)"/.exec(after);
    assert.ok(correct, '作答后应标出正确项');
    T.answerQuiz(correct[1], () => assert.fail('同题重复作答不应再计分'));
    T.nextQuizQuestion();
  }
  assert.equal(finished, 0);
  assert.match(T.renderQuizHtml(), /本次得分：0 \/ 5 题/);
  assert.match(T.renderQuizHtml(), /初探茶道/);
});

test('测验：同一套题全部答对得 5 分，回调收到 5，称号为满分', () => {
  const answers = [];
  seed = 42;
  T.startQuiz(teas);
  for (let i = 0; i < 5; i++) {
    T.answerQuiz('__no_such_option__');
    answers.push(/quiz-opt-btn is-correct[^>]*data-quiz-opt="([^"]*)"/.exec(T.renderQuizHtml())[1]);
    T.nextQuizQuestion();
  }
  seed = 42;
  T.startQuiz(teas);
  let finished = null;
  for (const a of answers) {
    T.answerQuiz(a, (score) => { finished = score; });
    T.nextQuizQuestion();
  }
  assert.equal(finished, 5);
  assert.match(T.renderQuizHtml(), /本次得分：5 \/ 5 题/);
  assert.match(T.renderQuizHtml(), /满分博物茶师/);
});

test('测验：选项里的恶意文本被转义', () => {
  T.startQuiz([{ ...teas[0], aroma: '<img src=x onerror=alert(1)>' }, ...teas.slice(1)]);
  assert.doesNotMatch(T.renderQuizHtml(), /<img src=x/);
});
