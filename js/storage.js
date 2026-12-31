/**
 * 清茗志 · 本地持久化模块（键 tea_museum_user_state_v2；存档 schemaVersion 1；备份文件 version 3 / schemaVersion 1）
 * 管理收藏、已品鉴打卡、个人评分笔记、对比列表、视图偏好、主题模式、最近浏览与识香测验记录。
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'tea_museum_user_state_v2';

  // 存档只加字段、不改已有字段的形状：回滚到旧版 storage.js 后仍可读取新存档。
  const SCHEMA_VERSION = 1;
  const MAX_BACKUP_BYTES = 1024 * 1024;

  const baseDefaults = {
    schemaVersion: SCHEMA_VERSION,
    favorites: [],
    tasted: [],
    notes: {},
    compareIds: [],
    viewMode: 'grid',
    timerMuted: false,
    theme: 'celadon', // 'celadon' | 'parchment' | 'night'
    recentIds: [],
    quizBestScore: 0,
    quizCompleted: 0
  };

  const defaultData = () => ({ ...baseDefaults, favorites: [], tasted: [], notes: {}, compareIds: [], recentIds: [] });

  const MAX_ID_LIST = 1000;
  const MAX_NOTE_LENGTH = 2000;

  // 存档和备份来自 localStorage 或用户导入的文件，渲染前先限定类型与范围。
  function cleanIds(list) {
    if (!Array.isArray(list)) return [];
    return Array.from(new Set(list.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 100))).slice(0, MAX_ID_LIST);
  }

  function cleanNotes(notes) {
    const result = {};
    if (!notes || typeof notes !== 'object' || Array.isArray(notes)) return result;
    for (const id of Object.keys(notes).slice(0, MAX_ID_LIST)) {
      if (id === '__proto__' || id.length > 100) continue;
      const note = notes[id];
      if (!note || typeof note !== 'object') continue;
      const rating = Math.min(5, Math.max(0, Math.round(Number(note.rating)) || 0));
      const text = typeof note.text === 'string' ? note.text.slice(0, MAX_NOTE_LENGTH) : '';
      if (!rating && !text) continue;
      result[id] = { rating, text, updatedAt: Number(note.updatedAt) || 0 };
    }
    return result;
  }

  function clampScore(value) {
    return Math.min(5, Math.max(0, Math.round(Number(value)) || 0));
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return {
        schemaVersion: SCHEMA_VERSION,
        favorites: cleanIds(parsed.favorites),
        tasted: cleanIds(parsed.tasted),
        notes: cleanNotes(parsed.notes),
        compareIds: cleanIds(parsed.compareIds).slice(0, 4),
        viewMode: parsed.viewMode === 'list' ? 'list' : 'grid',
        timerMuted: Boolean(parsed.timerMuted),
        theme: ['celadon', 'parchment', 'night'].includes(parsed.theme) ? parsed.theme : 'celadon',
        recentIds: cleanIds(parsed.recentIds).slice(0, 8),
        quizBestScore: clampScore(parsed.quizBestScore),
        quizCompleted: Math.max(0, Number(parsed.quizCompleted) || 0)
      };
    } catch {
      return defaultData();
    }
  }

  let saveFailureShown = false;

  // 写入失败（隐私模式、配额已满）时本会话只提示一次。
  function save(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch {
      if (!saveFailureShown) {
        saveFailureShown = true;
        if (typeof window.TeaMuseumToast === 'function') {
          window.TeaMuseumToast('⚠️ 无法保存到本机（存储已满或被浏览器禁用），关闭页面后改动可能丢失');
        }
      }
      return false;
    }
  }

  // 已不在图鉴里的 id 只在内存里忽略（计数、等级），不写回存档。
  let knownIds = null;
  const isKnown = (id) => !knownIds || knownIds.has(id);

  function knownView() {
    const notes = {};
    Object.keys(cache.notes).forEach((id) => {
      if (isKnown(id)) notes[id] = cache.notes[id];
    });
    return {
      ...cache,
      favorites: cache.favorites.filter(isKnown),
      tasted: cache.tasted.filter(isKnown),
      notes
    };
  }

  function planBackup(raw) {
    if (typeof raw !== 'string' || raw.length === 0) throw new Error('备份文件是空的');
    if (raw.length > MAX_BACKUP_BYTES) throw new Error('备份文件过大（上限 1MB）');
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error('不是有效的 JSON 文件');
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('备份格式不对：应为对象');
    if (parsed.app !== undefined && parsed.app !== 'tea-museum') throw new Error('这不是清茗志的备份文件');
    if (Number(parsed.schemaVersion) > SCHEMA_VERSION) throw new Error('备份来自更新的版本，请先更新页面');
    const src = parsed.data !== undefined ? parsed.data : parsed;
    if (!src || typeof src !== 'object' || Array.isArray(src)) throw new Error('备份格式不对：缺少 data');
    const known = ['favorites', 'tasted', 'notes', 'quizBestScore'].filter((k) => src[k] !== undefined);
    if (known.length === 0) throw new Error('备份里没有可识别的内容');
    for (const k of ['favorites', 'tasted']) {
      if (src[k] !== undefined && !Array.isArray(src[k])) throw new Error(`备份格式不对：${k} 应为列表`);
    }
    if (src.notes !== undefined && (!src.notes || typeof src.notes !== 'object' || Array.isArray(src.notes))) {
      throw new Error('备份格式不对：notes 应为对象');
    }
    const favorites = cleanIds(src.favorites);
    const tasted = cleanIds(src.tasted);
    const notes = cleanNotes(src.notes);
    const quizBestScore = clampScore(src.quizBestScore);
    const summary = {
      favoritesAdded: favorites.filter((id) => !cache.favorites.includes(id)).length,
      tastedAdded: tasted.filter((id) => !cache.tasted.includes(id)).length,
      notesAdded: 0,
      notesUpdated: 0,
      notesKept: 0,
      quizBestUpdated: quizBestScore > cache.quizBestScore
    };
    const mergedNotes = {};
    Object.keys(notes).forEach((id) => {
      const mine = cache.notes[id];
      if (!mine) {
        summary.notesAdded += 1;
        mergedNotes[id] = notes[id];
      } else if (notes[id].updatedAt > mine.updatedAt) {
        summary.notesUpdated += 1;
        mergedNotes[id] = notes[id];
      } else {
        summary.notesKept += 1;
      }
    });
    return { favorites, tasted, notes: mergedNotes, quizBestScore, summary };
  }

  let cache = load();

  window.TeaStorage = {
    getAll() {
      return cache;
    },
    setKnownIds(ids) {
      knownIds = ids ? new Set(ids) : null;
    },
    getKnownView() {
      return knownView();
    },
    isFavorite(id) {
      return cache.favorites.includes(id);
    },
    toggleFavorite(id) {
      const idx = cache.favorites.indexOf(id);
      if (idx >= 0) cache.favorites.splice(idx, 1);
      else cache.favorites.unshift(id);
      save(cache);
      return idx < 0;
    },
    isTasted(id) {
      return cache.tasted.includes(id);
    },
    toggleTasted(id) {
      const idx = cache.tasted.indexOf(id);
      if (idx >= 0) cache.tasted.splice(idx, 1);
      else cache.tasted.unshift(id);
      save(cache);
      return idx < 0;
    },
    getNote(id) {
      return cache.notes[id] || { rating: 0, text: '', updatedAt: 0 };
    },
    saveNote(id, rating, text) {
      const cleanText = String(text || '').trim();
      const cleanRating = clampScore(rating);
      if (!cleanText && cleanRating === 0) {
        delete cache.notes[id];
      } else {
        cache.notes[id] = {
          rating: cleanRating,
          text: cleanText,
          updatedAt: Date.now()
        };
      }
      save(cache);
    },
    getCompareIds() {
      return [...cache.compareIds];
    },
    setCompareIds(ids) {
      cache.compareIds = Array.isArray(ids) ? [...ids] : [];
      save(cache);
    },
    getViewMode() {
      return cache.viewMode;
    },
    setViewMode(mode) {
      cache.viewMode = mode === 'list' ? 'list' : 'grid';
      save(cache);
    },
    isTimerMuted() {
      return cache.timerMuted;
    },
    setTimerMuted(muted) {
      cache.timerMuted = Boolean(muted);
      save(cache);
    },
    getTheme() {
      return cache.theme;
    },
    setTheme(theme) {
      cache.theme = ['celadon', 'parchment', 'night'].includes(theme) ? theme : 'celadon';
      save(cache);
    },
    getRecentIds() {
      return [...cache.recentIds];
    },
    pushRecent(id) {
      cache.recentIds = [id, ...cache.recentIds.filter((x) => x !== id)].slice(0, 6);
      save(cache);
    },
    recordQuiz(score) {
      cache.quizCompleted = (cache.quizCompleted || 0) + 1;
      if (score > (cache.quizBestScore || 0)) {
        cache.quizBestScore = score;
      }
      save(cache);
    },
    getRankInfo(totalTeas) {
      const view = knownView();
      const points =
        view.tasted.length * 3 +
        view.favorites.length +
        Object.keys(view.notes).length * 2 +
        (cache.quizBestScore || 0) * 2;
      if (points >= 60) return { title: '博物茶师', icon: '🏆', nextHint: '已臻全球茶文化博雅之境' };
      if (points >= 30) return { title: '寻香茶客', icon: '🌿', nextHint: `再积 ${60 - points} 点品茗值晋升「博物茶师」` };
      if (points >= 12) return { title: '清茗雅士', icon: '🍵', nextHint: `再积 ${30 - points} 点品茗值晋升「寻香茶客」` };
      return {
        title: '初入茶门',
        icon: '🌱',
        nextHint: `打卡品鉴、写笔记或完成识香测验即可进阶（当前进度 ${view.tasted.length}/${totalTeas}）`
      };
    },
    exportBackupJson() {
      return JSON.stringify(
        {
          app: 'tea-museum',
          version: 3,
          schemaVersion: SCHEMA_VERSION,
          exportedAt: new Date().toISOString(),
          data: {
            favorites: cache.favorites,
            tasted: cache.tasted,
            notes: cache.notes,
            quizBestScore: cache.quizBestScore,
            quizCompleted: cache.quizCompleted
          }
        },
        null,
        2
      );
    },
    // 先看再写：返回将要新增或更新的摘要，不改任何数据。
    previewBackupJson(raw) {
      return planBackup(raw).summary;
    },
    importBackupJson(raw) {
      const plan = planBackup(raw);
      cache.favorites = cleanIds([...plan.favorites, ...cache.favorites]);
      cache.tasted = cleanIds([...plan.tasted, ...cache.tasted]);
      cache.notes = { ...cache.notes, ...plan.notes };
      if (plan.quizBestScore > cache.quizBestScore) cache.quizBestScore = plan.quizBestScore;
      save(cache);
      return plan.summary;
    },
    exportSummaryText(teas) {
      const lines = ['【清茗志 · 我的茶单与品茗笔记】', ''];
      const favTeas = teas.filter((t) => cache.favorites.includes(t.id));
      const tastedTeas = teas.filter((t) => cache.tasted.includes(t.id));
      lines.push(`已收藏：${favTeas.length} 款 | 已品鉴：${tastedTeas.length} / ${teas.length} 款`, '');

      if (favTeas.length > 0) {
        lines.push('── 收藏茶单 ──');
        favTeas.forEach((t, i) => {
          const note = cache.notes[t.id];
          const stars = note && note.rating ? ` (${'★'.repeat(note.rating)})` : '';
          lines.push(`${i + 1}. ${t.name} [${t.category}]${stars} · 推荐茶点：${t.pairings[0].name}`);
          if (note && note.text) lines.push(`   笔记：${note.text}`);
        });
        lines.push('');
      }

      const otherNotes = teas.filter((t) => !cache.favorites.includes(t.id) && cache.notes[t.id]);
      if (otherNotes.length > 0) {
        lines.push('── 其他品茗笔记 ──');
        otherNotes.forEach((t) => {
          const note = cache.notes[t.id];
          const stars = note.rating ? ` (${'★'.repeat(note.rating)})` : '';
          lines.push(`· ${t.name}${stars}：${note.text || '已评分'}`);
        });
      }
      return lines.join('\n');
    }
  };
})();
