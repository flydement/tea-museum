/**
 * 清茗志 · 本地持久化模块 (localStorage V3)
 * 管理收藏、已品鉴打卡、个人评分笔记、对比列表、视图偏好、主题模式、最近浏览与识香测验记录。
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'tea_museum_user_state_v2';

  const defaultData = {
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

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultData, favorites: [], tasted: [], notes: {}, recentIds: [] };
      const parsed = JSON.parse(raw);
      return {
        favorites: cleanIds(parsed.favorites),
        tasted: cleanIds(parsed.tasted),
        notes: cleanNotes(parsed.notes),
        compareIds: cleanIds(parsed.compareIds).slice(0, 4),
        viewMode: parsed.viewMode === 'list' ? 'list' : 'grid',
        timerMuted: Boolean(parsed.timerMuted),
        theme: ['celadon', 'parchment', 'night'].includes(parsed.theme) ? parsed.theme : 'celadon',
        recentIds: cleanIds(parsed.recentIds).slice(0, 8),
        quizBestScore: Number(parsed.quizBestScore) || 0,
        quizCompleted: Number(parsed.quizCompleted) || 0
      };
    } catch {
      return { ...defaultData, favorites: [], tasted: [], notes: {}, recentIds: [] };
    }
  }

  function save(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // 忽略隐私模式或配额错误
    }
  }

  let cache = load();

  window.TeaStorage = {
    getAll() {
      return cache;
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
      const cleanRating = Number(rating) || 0;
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
      const points =
        cache.tasted.length * 3 +
        cache.favorites.length +
        Object.keys(cache.notes).length * 2 +
        (cache.quizBestScore || 0) * 2;
      if (points >= 60) return { title: '博物茶师', icon: '🏆', nextHint: '已臻全球茶文化博雅之境' };
      if (points >= 30) return { title: '寻香茶客', icon: '🌿', nextHint: `再积 ${60 - points} 点品茗值晋升「博物茶师」` };
      if (points >= 12) return { title: '清茗雅士', icon: '🍵', nextHint: `再积 ${30 - points} 点品茗值晋升「寻香茶客」` };
      return {
        title: '初入茶门',
        icon: '🌱',
        nextHint: `打卡品鉴、写笔记或完成识香测验即可进阶（当前进度 ${cache.tasted.length}/${totalTeas}）`
      };
    },
    exportBackupJson() {
      return JSON.stringify(
        {
          app: 'tea-museum',
          version: 3,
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
    importBackupJson(raw) {
      const parsed = JSON.parse(raw);
      const src = parsed && parsed.data ? parsed.data : parsed;
      if (!src || typeof src !== 'object') throw new Error('无效备份格式');
      cache.favorites = cleanIds([...cleanIds(src.favorites), ...cache.favorites]);
      cache.tasted = cleanIds([...cleanIds(src.tasted), ...cache.tasted]);
      cache.notes = { ...cache.notes, ...cleanNotes(src.notes) };
      if (Number(src.quizBestScore) > cache.quizBestScore) {
        cache.quizBestScore = Number(src.quizBestScore);
      }
      save(cache);
      return cache;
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
