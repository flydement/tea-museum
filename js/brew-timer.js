/**
 * 清茗志 · 交互式冲泡计时器（含 Web Audio 温和瓷杯铃音与悬浮迷你计时条）
 */
(() => {
  'use strict';

  const timerState = {
    tea: null,
    infusionIdx: 0,
    totalSeconds: 30,
    remaining: 30,
    running: false,
    timeoutId: null,
    deadline: 0,
    pausedMs: null,
    finished: false
  };

  let audioCtx = null;

  function playGentleChime() {
    if (window.TeaStorage && window.TeaStorage.isTimerMuted()) return;
    try {
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      if (!audioCtx) audioCtx = new AudioContextCls();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = [587.33, 880.0, 1174.66]; // D5 - A5 - D6 清雅五度泛音
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.15);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 1.2);
      });
    } catch {
      // 忽略自动播放限制
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getSchedule(tea) {
    if (tea && Array.isArray(tea.steepSchedule) && tea.steepSchedule.length > 0) {
      return tea.steepSchedule;
    }
    return [30, 40, 55];
  }

  function stopTimer() {
    if (timerState.timeoutId) {
      clearTimeout(timerState.timeoutId);
      timerState.timeoutId = null;
    }
    timerState.running = false;
    timerState.pausedMs = null;
  }

  function updateDom() {
    const ring = document.getElementById('brewTimerRingProgress');
    const display = document.getElementById('brewTimerDisplay');
    const statusEl = document.getElementById('brewTimerStatus');
    const toggleBtn = document.getElementById('brewTimerToggleBtn');
    const infusionLabel = document.getElementById('brewTimerInfusionLabel');

    const ratio = timerState.totalSeconds > 0 ? timerState.remaining / timerState.totalSeconds : 0;
    const circumference = 2 * Math.PI * 44;

    if (ring) {
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference * (1 - Math.max(0, Math.min(1, ratio)))}`;
    }
    if (display) display.textContent = formatTime(timerState.remaining);
    if (infusionLabel && timerState.tea) {
      const sched = getSchedule(timerState.tea);
      infusionLabel.textContent =
        sched.length === 1
          ? '单次冲煮参考'
          : `第 ${timerState.infusionIdx + 1} 泡 / 共 ${sched.length} 巡参考`;
    }
    if (statusEl) {
      if (timerState.finished) {
        statusEl.textContent = '✨ 出汤时间到，请趁香品饮';
        statusEl.classList.add('is-done');
      } else if (timerState.running) {
        statusEl.textContent = '正在静候茶汤舒展…';
        statusEl.classList.remove('is-done');
      } else {
        statusEl.textContent = '点击开始，跟随建议秒数精准出汤';
        statusEl.classList.remove('is-done');
      }
    }
    if (toggleBtn) {
      toggleBtn.textContent = timerState.running ? '暂停计时' : timerState.finished ? '再泡一巡' : '开始计时';
    }

    // 同步悬浮迷你计时条（仅当运行中或刚完成且详情窗未打开当前茶时显示）
    const mini = document.getElementById('miniTimerDock');
    const modal = document.getElementById('detailModal');
    const modalOpen = modal && !modal.hidden;
    if (mini) {
      const shouldShowMini = Boolean(timerState.tea && (timerState.running || timerState.finished) && !modalOpen);
      mini.hidden = !shouldShowMini;
      if (shouldShowMini) {
        const nameEl = document.getElementById('miniTimerName');
        const timeEl = document.getElementById('miniTimerTime');
        if (nameEl) nameEl.textContent = `${timerState.tea.name} · 第${timerState.infusionIdx + 1}泡`;
        if (timeEl) timeEl.textContent = timerState.finished ? '出汤啦' : formatTime(timerState.remaining);
      }
    }
  }

  function tick() {
    if (!timerState.running) return;
    // 后台标签页可能延迟回调，按截止时间校准，并对齐下一次秒数变化。
    clearTimeout(timerState.timeoutId);
    const ms = timerState.deadline - Date.now();
    if (ms <= 0) {
      timerState.remaining = 0;
      timerState.finished = true;
      stopTimer();
      playGentleChime();
      updateDom();
      if (window.TeaMuseumToast && timerState.tea) {
        window.TeaMuseumToast(`🍵「${timerState.tea.name}」第 ${timerState.infusionIdx + 1} 泡出汤时间到！`);
      }
      return;
    }
    timerState.remaining = Math.ceil(ms / 1000);
    timerState.timeoutId = setTimeout(tick, ms % 1000 || 1000);
    updateDom();
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tick();
  });

  window.BrewTimer = {
    bindTea(tea) {
      if (!tea) return;
      const isSameTea = timerState.tea && timerState.tea.id === tea.id;
      if (!isSameTea) {
        stopTimer();
        const sched = getSchedule(tea);
        timerState.tea = tea;
        timerState.infusionIdx = 0;
        timerState.totalSeconds = sched[0];
        timerState.remaining = sched[0];
        timerState.finished = false;
      }
      updateDom();
    },

    getState() {
      return timerState;
    },

    renderWidget(tea) {
      const sched = getSchedule(tea);
      const isSame = timerState.tea && timerState.tea.id === tea.id;
      const activeIdx = isSame ? timerState.infusionIdx : 0;
      const muted = window.TeaStorage ? window.TeaStorage.isTimerMuted() : false;

      const pills =
        sched.length > 1
          ? `<div class="timer-infusion-pills">
              ${sched
                .map(
                  (sec, idx) => `
                  <button type="button" class="timer-infusion-pill ${idx === activeIdx ? 'is-active' : ''}" data-timer-infusion="${idx}">
                    第${idx + 1}泡 · ${sec >= 60 ? `${Math.floor(sec / 60)}分${sec % 60 ? `${sec % 60}秒` : ''}` : `${sec}秒`}
                  </button>
                `
                )
                .join('')}
            </div>`
          : '';

      return `
        <div class="brew-timer-card" id="brewTimerCard">
          <div class="brew-timer-visual">
            <svg class="timer-ring-svg" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" class="timer-ring-bg" />
              <circle cx="50" cy="50" r="44" class="timer-ring-progress" id="brewTimerRingProgress" />
            </svg>
            <div class="timer-time-center">
              <span class="timer-digits" id="brewTimerDisplay">${formatTime(isSame ? timerState.remaining : sched[0])}</span>
              <span class="timer-sub-tag" id="brewTimerInfusionLabel">第 ${activeIdx + 1} 泡</span>
            </div>
          </div>

          <div class="brew-timer-controls">
            <div class="timer-header-row">
              <div>
                <h4 class="timer-title">交互冲泡计时器</h4>
                <p class="timer-status" id="brewTimerStatus" role="status" aria-live="polite">点击开始，跟随建议秒数精准出汤</p>
              </div>
              <button type="button" class="timer-mute-btn" id="brewTimerMuteBtn" title="${muted ? '取消静音' : '静音提示音'}">
                ${muted ? '🔇 已静音' : '🔔 提示音'}
              </button>
            </div>
            ${pills}
            <div class="timer-btn-row">
              <button type="button" class="btn btn-primary btn-sm" id="brewTimerToggleBtn">开始计时</button>
              <button type="button" class="btn btn-outline btn-sm" id="brewTimerResetBtn">重置</button>
              <button type="button" class="btn btn-outline btn-sm" data-timer-adjust="-5">-5秒</button>
              <button type="button" class="btn btn-outline btn-sm" data-timer-adjust="5">+5秒</button>
              ${sched.length > 1 ? '<button type="button" class="btn btn-secondary btn-sm" id="brewTimerNextBtn">下一泡 →</button>' : ''}
            </div>
          </div>
        </div>
      `;
    },

    toggleStartPause() {
      if (!timerState.tea) return;
      if (timerState.running) {
        const ms = timerState.deadline - Date.now();
        if (ms <= 0) return tick();
        stopTimer();
        timerState.pausedMs = ms;
        timerState.remaining = Math.ceil(ms / 1000);
      } else {
        if (timerState.finished || timerState.remaining <= 0) {
          const sched = getSchedule(timerState.tea);
          if (timerState.infusionIdx < sched.length - 1) {
            timerState.infusionIdx += 1;
          }
          timerState.totalSeconds = sched[timerState.infusionIdx];
          timerState.remaining = timerState.totalSeconds;
          timerState.finished = false;
          this.syncInfusionPills();
        }
        timerState.running = true;
        timerState.deadline = Date.now() + (timerState.pausedMs ?? timerState.remaining * 1000);
        return tick();
      }
      updateDom();
    },

    reset() {
      if (!timerState.tea) return;
      stopTimer();
      const sched = getSchedule(timerState.tea);
      timerState.totalSeconds = sched[timerState.infusionIdx] || 30;
      timerState.remaining = timerState.totalSeconds;
      timerState.finished = false;
      updateDom();
    },

    selectInfusion(idx) {
      if (!timerState.tea) return;
      const sched = getSchedule(timerState.tea);
      const safeIdx = Math.max(0, Math.min(sched.length - 1, idx));
      stopTimer();
      timerState.infusionIdx = safeIdx;
      timerState.totalSeconds = sched[safeIdx];
      timerState.remaining = sched[safeIdx];
      timerState.finished = false;
      this.syncInfusionPills();
      updateDom();
    },

    nextInfusion() {
      if (!timerState.tea) return;
      const sched = getSchedule(timerState.tea);
      const next = (timerState.infusionIdx + 1) % sched.length;
      this.selectInfusion(next);
    },

    adjust(delta) {
      if (!timerState.tea) return;
      const now = Date.now();
      const ms = timerState.running ? timerState.deadline - now : (timerState.pausedMs ?? timerState.remaining * 1000);
      if (timerState.running && ms <= 0) return tick();
      const adjusted = Math.max(5000, ms + delta * 1000);
      if (timerState.running) timerState.deadline = now + adjusted;
      else timerState.pausedMs = adjusted;
      timerState.remaining = Math.ceil(adjusted / 1000);
      timerState.totalSeconds = Math.max(timerState.totalSeconds, timerState.remaining);
      timerState.finished = false;
      if (timerState.running) return tick();
      updateDom();
    },

    toggleMute() {
      if (!window.TeaStorage) return;
      const next = !window.TeaStorage.isTimerMuted();
      window.TeaStorage.setTimerMuted(next);
      const btn = document.getElementById('brewTimerMuteBtn');
      if (btn) btn.textContent = next ? '🔇 已静音' : '🔔 提示音';
    },

    stopCompletely() {
      stopTimer();
      timerState.finished = false;
      updateDom();
    },

    syncInfusionPills() {
      document.querySelectorAll('[data-timer-infusion]').forEach((el) => {
        el.classList.toggle('is-active', Number(el.dataset.timerInfusion) === timerState.infusionIdx);
      });
    },

    refreshVisibility() {
      updateDom();
    }
  };
})();
