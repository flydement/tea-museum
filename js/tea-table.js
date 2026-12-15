/**
 * 清茗志 · 定制茶席生成器 + 茶道识香小测验 + 冲泡克重计算器 (V3)
 */
(() => {
  'use strict';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ===================== 1. 定制茶席生成器 ===================== */
  const TEA_TABLE_SCENES = [
    {
      id: 'solo-reading',
      label: '📖 一人静读',
      subtitle: '清雅提神、不打扰思绪的独享茶席',
      mainTeaId: 'west-lake-longjing',
      altTeaId: 'fuding-silver-needle',
      servingOrder: '先以 82°C 玻璃杯冲泡西湖龙井提神醒脑，读至倦意时换一盏清润白毫银针舒缓收尾。',
      atmosphere: '自然窗光 · 透明玻璃杯观茶舞 · 轻柔器乐'
    },
    {
      id: 'friends-afternoon',
      label: '🍰 闺蜜下午茶',
      subtitle: '花果高香配精致西点，拍照与口感兼得',
      mainTeaId: 'french-rose-lychee',
      altTeaId: 'darjeeling-first-flush',
      servingOrder: '先尝清雅大吉岭春摘配微酸柠檬挞，再以法式玫瑰荔枝红茶呼应莓果甜点，层次由轻入丰。',
      atmosphere: '骨瓷三层点心架 · 鲜花点缀 · 午后 2–4 点'
    },
    {
      id: 'winter-hearth',
      label: '🔥 围炉暖冬',
      subtitle: '沸煮老茶与坚果烤点，满室暖香',
      mainTeaId: 'aged-shoumei',
      altTeaId: 'masala-chai',
      servingOrder: '陶壶先慢煮一壶五年陈老寿眉暖胃，佐烤栗子与红枣核桃糕；尾声可煮一锅热气腾腾的印度玛萨拉香料奶茶。',
      atmosphere: '粗陶煮茶炉 · 橘红炭火暖光 · 烤坚果与蜜饯'
    },
    {
      id: 'business-guest',
      label: '🏮 雅集待客',
      subtitle: '功夫盖碗仪轨，岩骨花香尽显待客之道',
      mainTeaId: 'wuyi-laocong-shuixian',
      altTeaId: 'lishan-high-mountain',
      servingOrder: '遵循「先清后浓」：先奉台湾梨山高冷乌龙清冽开场，再转武夷正岩老枞水仙细品绵长枞韵与木质甜滑。',
      atmosphere: '白瓷盖碗与公道杯 · 干泡茶盘 · 素雅坚果与中式酥点'
    },
    {
      id: 'summer-iced',
      label: '🧊 夏日冰萃',
      subtitle: '零涩感冷泡与梦幻色彩茶饮，清爽消暑',
      mainTeaId: 'oriental-beauty',
      altTeaId: 'butterfly-pea-lemongrass',
      servingOrder: '提前 6–8 小时冷泡台湾东方美人呈现蜂蜜果香，迎宾时现场挤入青柠让蝶豆花香茅茶由蔚蓝幻化为紫罗兰。',
      atmosphere: '透亮冷泡玻璃瓶 · 冰块与鲜薄荷叶 · 冰凉果冻甜点'
    },
    {
      id: 'late-night',
      label: '🌙 夜间茶叙',
      subtitle: '纯谷物与草本的无咖啡因茶席',
      mainTeaId: 'south-african-honeybush',
      altTeaId: 'korean-barley-tea',
      servingOrder: '先饮南非蜂蜜灌木茶，尝过杏仁小点后，换一壶韩国大麦茶，留意甜香与谷香的变化。',
      atmosphere: '柔和暖黄台灯 · 陶瓷马克杯 · 低糖谷物饼干'
    },
    {
      id: 'morning-focus',
      label: '☀️ 晨光醒脑',
      subtitle: '高扬鲜爽与浓醇麦芽，开启高效清晨',
      mainTeaId: 'assam-second-flush',
      altTeaId: 'taiping-houkui',
      servingOrder: '早餐佐一壶阿萨姆二摘金毫配热可颂或司康迅速唤醒精神，上午工作间隙换一盏高玻璃杯太平猴魁清神不燥。',
      atmosphere: '清晨阳光窗台 · 骨瓷茶壶与高玻璃杯 · 新鲜烘焙面包'
    },
    {
      id: 'rainy-digestive',
      label: '🌧️ 雨天消食',
      subtitle: '陈年祛湿黑茶与雨林零因草本，大餐后通体舒畅',
      mainTeaId: 'guangxi-liubao',
      altTeaId: 'australian-lemon-myrtle',
      servingOrder: '丰盛聚餐后先煮一壶红浓陈醇的广西六堡茶祛湿消食，尾声换一盏冰镇或温热的澳洲柠檬香桃木茶清口收尾。',
      atmosphere: '紫砂陶壶与玻璃公道杯 · 听雨白噪音 · 陈皮果干与坚果'
    },
    {
      id: 'weekend-brunch',
      label: '🥐 周末早午餐',
      subtitle: '英式经典早餐茶配香槟果韵冬霜红茶，慵懒松弛',
      mainTeaId: 'english-breakfast-blend',
      altTeaId: 'nilgiri-frost-tea',
      servingOrder: '先冲一壶浓醇英式早餐茶配黄油吐司与咸味司康唤醒味蕾，餐后换一盏冰镇或热泡的尼尔吉里冬霜红茶搭配果香甜点。',
      atmosphere: '自然晨光餐桌 · 骨瓷茶壶与玻璃冰杯 · 烘焙面包与鲜果挞'
    },
    {
      id: 'global-tasting',
      label: '🌍 环球风土盲品',
      subtitle: '越南西湖莲花茶与肯尼亚高地紫茶，足不出户环游世界',
      mainTeaId: 'vietnamese-lotus-tea',
      altTeaId: 'kenyan-purple-tea',
      servingOrder: '先以白瓷小壶品饮清雅空灵的越南西湖莲花茶，再以透明玻璃壶冲泡肯尼亚高地紫茶，现场滴入柠檬汁见证粉红变色奇景。',
      atmosphere: '双套品茗杯 · 透明玻璃公道杯 · 异域茶点与鲜切柠檬'
    }
  ];

  for (const exhibit of window.TEA_EXHIBITIONS) {
    const [main, alt] = exhibit.teaIds.slice(0, 2).map(id => window.TEA_LIBRARY.find(t => t.id === id));
    TEA_TABLE_SCENES.push({
      id: exhibit.id, label: exhibit.scene, subtitle: exhibit.title + ' · ' + exhibit.note,
      mainTeaId: main.id, altTeaId: alt.id, atmosphere: exhibit.atmosphere,
      servingOrder: `先尝${main.name}，再换${alt.name}。两杯都配一口${main.pairings[0].name}，比较${main.aroma}和${alt.aroma}。`
    });
  }

  const tableState = {
    sceneId: 'friends-afternoon',
    guests: 2
  };

  function buildTablePlan(teas) {
    const scene = TEA_TABLE_SCENES.find((s) => s.id === tableState.sceneId) || TEA_TABLE_SCENES[0];
    const mainTea = teas.find((t) => t.id === scene.mainTeaId) || teas[0];
    const altTea = teas.find((t) => t.id === scene.altTeaId) || teas[1];
    const guests = tableState.guests;
    const waterMl = guests * 220;
    const mainGrams = Math.round(waterMl / parseBaseRatio(mainTea) * 10) / 10;
    const altGrams = Math.round(waterMl / parseBaseRatio(altTea) * 10) / 10;

    const snacks = [
      { ...mainTea.pairings[0], forTea: mainTea.name },
      { ...altTea.pairings[0], forTea: altTea.name }
    ];
    if (mainTea.pairings[1]) {
      snacks.push({ ...mainTea.pairings[1], forTea: mainTea.name });
    }

    return { scene, mainTea, altTea, guests, waterMl, mainGrams, altGrams, snacks };
  }

  /* ===================== 2. 茶道识香 5 题小测验 ===================== */
  const quizState = {
    questions: [],
    current: 0,
    score: 0,
    answered: null,
    finished: false
  };

  function pickRandom(arr, count) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  function generateQuiz(teas) {
    const qs = [];
    const pool = pickRandom(teas, 12);

    // 题 1：听香识茶
    const q1Tea = pool[0];
    const q1Opts = pickRandom([q1Tea, ...pickRandom(teas.filter((t) => t.id !== q1Tea.id), 3)], 4);
    qs.push({
      tag: '闻香识茶',
      prompt: `哪款茶以「${q1Tea.aroma}」为标志性香气？`,
      options: q1Opts.map((t) => t.name),
      answer: q1Tea.name,
      explain: `正确答案是「${q1Tea.name}」（${q1Tea.category} · ${q1Tea.origin}），汤色呈${q1Tea.liquorName}。`
    });

    // 题 2：以点寻茶
    const q2Tea = pool[1];
    const q2Pairing = q2Tea.pairings[0];
    const q2Opts = pickRandom([q2Tea, ...pickRandom(teas.filter((t) => !t.pairings.some((p) => p.name === q2Pairing.name)), 3)], 4);
    qs.push({
      tag: '茶点绝配',
      prompt: `馆内哪款茶推荐搭配「${q2Pairing.name}」（${q2Pairing.principle}）？`,
      options: q2Opts.map((t) => t.name),
      answer: q2Tea.name,
      explain: `${q2Pairing.reason}`
    });

    // 题 3：水温考究
    const lowTempTea = pickRandom(teas.filter(t => t.tempValue <= 80), 1)[0];
    const highTempTeas = pickRandom(teas.filter((t) => t.tempValue >= 95), 3);
    const q3Opts = pickRandom([lowTempTea, ...highTempTeas], 4);
    qs.push({
      tag: '水温掌控',
      prompt: `馆内建议哪款茶以 ${lowTempTea.waterTemp} 冲泡？`,
      options: q3Opts.map((t) => t.name),
      answer: lowTempTea.name,
      explain: `「${lowTempTea.name}」建议水温 ${lowTempTea.waterTemp}、${lowTempTea.teaware}冲泡。`
    });

    // 题 4：无咖啡因之选
    const cfTea = pickRandom(teas.filter((t) => t.caffeine === '无'), 1)[0] || pool[3];
    const caffeinated = pickRandom(teas.filter((t) => t.caffeine === '高'), 3);
    const q4Opts = pickRandom([cfTea, ...caffeinated], 4);
    qs.push({
      tag: '深夜安神',
      prompt: '深夜想喝一杯完全 0 咖啡因的舒缓茶饮，应选择以下哪一款？',
      options: q4Opts.map((t) => t.name),
      answer: cfTea.name,
      explain: `「${cfTea.name}」天然不含咖啡因（${cfTea.origin}），${cfTea.drinkingAdvice}`
    });

    // 题 5：产区风物
    const q5Tea = pool[4];
    const q5Opts = pickRandom(
      [q5Tea.origin, ...pickRandom([...new Set(teas.map(t => t.origin))].filter(origin => origin !== q5Tea.origin), 3)],
      4
    );
    qs.push({
      tag: '寻源风土',
      prompt: `馆内「${q5Tea.name}」对应的产地或拼配风格是哪一项？`,
      options: q5Opts,
      answer: q5Tea.origin,
      explain: `${q5Tea.name} · ${q5Tea.origin}。${q5Tea.story || ''}`
    });

    quizState.questions = qs;
    quizState.current = 0;
    quizState.score = 0;
    quizState.answered = null;
    quizState.finished = false;
  }

  /* ===================== 3. 冲泡克重计算器 ===================== */
  function parseBaseRatio(tea) {
    // 返回 1g 茶对应的标准水量 (ml)
    const str = String(tea.brewRatio || '');
    const m = str.match(/1:(\d+)/);
    if (m) return Math.max(10, Math.min(120, Number(m[1])));
    if (tea.brewMethod === '功夫冲泡') return 22;
    if (tea.brewMethod === '煮茶/煎煮') return 85;
    return 50;
  }

  window.TeaTable = {
    renderBuilderHtml(teas) {
      const plan = buildTablePlan(teas);
      const sceneButtons = TEA_TABLE_SCENES.map(
        (s) => `
          <button type="button" class="sommelier-opt ${s.id === tableState.sceneId ? 'is-selected' : ''}" data-table-scene="${s.id}">
            ${s.label}
          </button>
        `
      ).join('');

      const guestButtons = [1, 2, 3, 4, 5, 6]
        .map(
          (n) => `
          <button type="button" class="sommelier-opt ${n === tableState.guests ? 'is-selected' : ''}" data-table-guests="${n}">
            ${n} 人
          </button>
        `
        )
        .join('');

      return `
        <p class="sommelier-intro">选定饮茶场景与人数，自动生成包含主副茶单、克重水量、出汤顺序与茶点清单的完整茶席方案。</p>
        <div class="sommelier-q">
          <h3 class="sommelier-q-title">1. 选择茶席场景</h3>
          <div class="sommelier-options">${sceneButtons}</div>
        </div>
        <div class="sommelier-q">
          <h3 class="sommelier-q-title">2. 参与人数（自动换算克重与水量）</h3>
          <div class="sommelier-options">${guestButtons}</div>
        </div>

        <div class="tea-table-plan-card">
          <div class="tea-table-plan-head">
            <div>
              <span class="pastry-type-badge">${plan.scene.label} · ${plan.guests} 人份</span>
              <h3 style="margin:6px 0 2px;font-family:var(--font-serif);font-size:19px;">${escapeHtml(plan.scene.subtitle)}</h3>
              <p style="margin:0;font-size:12.5px;color:var(--ink-muted);">氛围建议：${escapeHtml(plan.scene.atmosphere)}</p>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" id="tableCompareBtn" data-ids="${plan.mainTea.id},${plan.altTea.id}">对比主副茶</button>
              <button type="button" class="btn btn-primary btn-sm" id="tableCopyBtn">📋 复制茶席单</button>
            </div>
          </div>

          <div class="tea-table-two-col">
            <div class="tea-table-tea-box">
              <span class="pairing-kicker">主推茶品 · 建议 ${plan.mainGrams}g / ${plan.waterMl}ml</span>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;">
                <div>
                  <strong style="font-family:var(--font-serif);font-size:16px;">${escapeHtml(plan.mainTea.name)}</strong>
                  <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(plan.mainTea.waterTemp)} · ${escapeHtml(plan.mainTea.teaware)}</div>
                </div>
                <button type="button" class="icon-btn" data-table-open="${escapeHtml(plan.mainTea.id)}">详情</button>
              </div>
            </div>
            <div class="tea-table-tea-box">
              <span class="pairing-kicker">接续副茶 · 建议 ${plan.altGrams}g / ${plan.waterMl}ml</span>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;">
                <div>
                  <strong style="font-family:var(--font-serif);font-size:16px;">${escapeHtml(plan.altTea.name)}</strong>
                  <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(plan.altTea.waterTemp)} · ${escapeHtml(plan.altTea.teaware)}</div>
                </div>
                <button type="button" class="icon-btn" data-table-open="${escapeHtml(plan.altTea.id)}">详情</button>
              </div>
            </div>
          </div>

          <div class="advice-box" style="margin:12px 0;">
            <strong>品饮顺序：</strong>${escapeHtml(plan.servingOrder)}
          </div>

          <div>
            <strong style="font-size:13px;color:var(--ink-secondary);display:block;margin-bottom:8px;">配套茶点采购清单（建议准备 ${plan.guests * 2}–${plan.guests * 3} 份小点）：</strong>
            <div class="tea-table-snack-list">
              ${plan.snacks
                .map(
                  (sn) => `
                  <div class="tea-table-snack-item">
                    <strong>${escapeHtml(sn.name)}</strong>
                    <span>${escapeHtml(sn.type)} · ${escapeHtml(sn.sweetness || '微甜')} · 配${escapeHtml(sn.forTea)}</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    },

    setScene(id) {
      tableState.sceneId = id;
    },
    setGuests(n) {
      tableState.guests = Number(n) || 2;
    },
    getPlanText(teas) {
      const p = buildTablePlan(teas);
      return [
        `【清茗志 · 定制茶席单】${p.scene.label}（${p.guests}人份）`,
        `主茶：${p.mainTea.name}（${p.mainGrams}g / ${p.waterMl}ml，${p.mainTea.waterTemp}）`,
        `副茶：${p.altTea.name}（${p.altGrams}g / ${p.waterMl}ml，${p.altTea.waterTemp}）`,
        `品饮顺序：${p.servingOrder}`,
        `茶点清单：${p.snacks.map((s) => `${s.name}(配${s.forTea})`).join('、')}`,
        `氛围建议：${p.scene.atmosphere}`
      ].join('\n');
    },

    startQuiz(teas) {
      generateQuiz(teas);
    },

    answerQuiz(optionText, onFinish) {
      if (quizState.finished || quizState.answered !== null) return;
      const q = quizState.questions[quizState.current];
      quizState.answered = optionText;
      if (optionText === q.answer) quizState.score += 1;
      if (quizState.current === quizState.questions.length - 1 && onFinish) {
        onFinish(quizState.score);
      }
    },

    nextQuizQuestion() {
      if (quizState.current < quizState.questions.length - 1) {
        quizState.current += 1;
        quizState.answered = null;
      } else {
        quizState.finished = true;
      }
    },

    renderQuizHtml() {
      if (quizState.finished) {
        const s = quizState.score;
        const badge = s === 5 ? '🏆 满分博物茶师' : s >= 4 ? '🌿 寻香雅士' : s >= 2 ? '🍵 清茗新秀' : '🌱 初探茶道';
        return `
          <div class="quiz-finish-box">
            <div style="font-size:44px;margin-bottom:8px;">${s >= 4 ? '🍵' : '🌿'}</div>
            <span class="sommelier-match" style="font-size:13px;">${badge}</span>
            <h3 style="margin:10px 0 6px;font-family:var(--font-serif);font-size:24px;">本次得分：${s} / 5 题</h3>
            <p style="margin:0 0 18px;color:var(--ink-secondary);font-size:14px;">测验成绩已计入「我的茶单」茶艺进阶值，再来一轮随机新题挑战吧！</p>
            <button type="button" class="btn btn-primary" id="quizRestartBtn">再来一局随机新题</button>
          </div>
        `;
      }

      const q = quizState.questions[quizState.current];
      if (!q) return '';
      const hasAnswered = quizState.answered !== null;

      return `
        <div class="quiz-progress-row">
          <span class="pastry-type-badge">${escapeHtml(q.tag)}</span>
          <span style="font-size:13px;color:var(--ink-muted);">第 ${quizState.current + 1} / ${quizState.questions.length} 题 · 当前得分 ${quizState.score}</span>
        </div>
        <h3 class="quiz-question">${escapeHtml(q.prompt)}</h3>
        <div class="quiz-options">
          ${q.options
            .map((opt) => {
              let cls = '';
              if (hasAnswered) {
                if (opt === q.answer) cls = 'is-correct';
                else if (opt === quizState.answered) cls = 'is-wrong';
              }
              return `
                <button type="button" class="quiz-opt-btn ${cls}" data-quiz-opt="${escapeHtml(opt)}" ${hasAnswered ? 'disabled' : ''}>
                  ${escapeHtml(opt)}
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          hasAnswered
            ? `<div class="advice-box" style="margin-top:14px;">
                <strong>${quizState.answered === q.answer ? '✓ 回答正确！' : '✕ 差一点点：'}</strong>${escapeHtml(q.explain)}
              </div>
              <div style="display:flex;justify-content:flex-end;margin-top:14px;">
                <button type="button" class="btn btn-primary btn-sm" id="quizNextBtn">
                  ${quizState.current === quizState.questions.length - 1 ? '查看最终成绩 →' : '下一题 →'}
                </button>
              </div>`
            : ''
        }
      `;
    },

    renderBrewCalcWidget(tea, volumeMl = 150) {
      const ratio = parseBaseRatio(tea);
      const grams = Math.max(1.5, Math.round((volumeMl / ratio) * 10) / 10);
      const presets = [
        { label: '110ml 盖碗', val: 110 },
        { label: '150ml 玻璃杯', val: 150 },
        { label: '250ml 马克杯', val: 250 },
        { label: '500ml 冷泡瓶', val: 500 }
      ];
      return `
        <div class="brew-calc-box" id="brewCalcBox" data-tea-id="${escapeHtml(tea.id)}">
          <div class="brew-calc-top">
            <strong style="font-size:13.5px;">⚖️ 投茶量快捷换算</strong>
            <div class="brew-calc-pills">
              ${presets
                .map(
                  (p) => `
                  <button type="button" class="timer-infusion-pill ${p.val === volumeMl ? 'is-active' : ''}" data-calc-vol="${p.val}">${p.label}</button>
                `
                )
                .join('')}
            </div>
          </div>
          <div class="brew-calc-result">
            <span>容器水量 <strong>${volumeMl} ml</strong></span>
            <span>→</span>
            <span>建议投茶 <strong style="color:var(--brand);font-size:15px;">${grams} g</strong></span>
            <span style="color:var(--ink-muted);font-size:12px;">（按基准茶水比 1:${ratio} 换算）</span>
          </div>
        </div>
      `;
    }
  };
})();
