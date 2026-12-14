/**
 * 清茗志 · 本地持久化模块 (localStorage)
 * 管理收藏茶品、已品鉴打卡、个人星级评分与品茗笔记、对比列表与视图偏好。
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'tea_museum_user_state_v2';

  const defaultData = {
    favorites: [],
    tasted: [],
    notes: {},     // { [teaId]: { rating: 1-5, text: string, updatedAt: number } }
    compareIds: ['west-lake-longjing', 'fuding-silver-needle', 'anxi-tieguanyin'],
    viewMode: 'grid', // 'grid' | 'list'
    timerMuted: false
  };

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultData, favorites: [], tasted: [], notes: {} };
      const parsed = JSON.parse(raw);
      return {
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        tasted: Array.isArray(parsed.tasted) ? parsed.tasted : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        compareIds: Array.isArray(parsed.compareIds) ? parsed.compareIds : [...defaultData.compareIds],
        viewMode: parsed.viewMode === 'list' ? 'list' : 'grid',
        timerMuted: Boolean(parsed.timerMuted)
      };
    } catch {
      return { ...defaultData, favorites: [], tasted: [], notes: {} };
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
      if (idx >= 0) {
        cache.favorites.splice(idx, 1);
      } else {
        cache.favorites.unshift(id);
      }
      save(cache);
      return idx < 0;
    },
    isTasted(id) {
      return cache.tasted.includes(id);
    },
    toggleTasted(id) {
      const idx = cache.tasted.indexOf(id);
      if (idx >= 0) {
        cache.tasted.splice(idx, 1);
      } else {
        cache.tasted.unshift(id);
      }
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
