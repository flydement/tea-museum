/**
 * 清茗志 · 纯逻辑：茶点分类归一、搜索索引、图鉴筛选与排序、智能荐茶评分、茶点目录、防抖。
 * 不访问 DOM，可在 Node 下直接测试。
 */
(() => {
  'use strict';

  // 保留历史分类别名，统一茶点筛选口径
  const PASTRY_TYPE_MAP = {
    中式茶点: '中式糕点',
    西式甜点: '西式烘焙',
    和菓子: '日式和菓子',
    咸口点心: '咸香茶点',
    乳酪轻食: '咸香茶点',
    坚果蜜饯: '坚果轻食',
    香料与地域茶点: '异域甜点'
  };

  function normalizePairingTypes(teas) {
    teas.forEach((tea) => {
      if (!Array.isArray(tea.pairings)) return;
      tea.pairings.forEach((item) => {
        if (item && PASTRY_TYPE_MAP[item.type]) item.type = PASTRY_TYPE_MAP[item.type];
      });
    });
  }

  function buildSearchIndex(teas) {
    return new Map(
      teas.map((tea) => [
        tea.id,
        [
          tea.name,
          tea.enName,
          tea.category,
          tea.region,
          tea.origin,
          tea.appearance,
          tea.aroma,
          tea.tasteDesc,
          tea.tasteProfile.join(' '),
          tea.teaware,
          tea.brewMethod,
          tea.coldBrew || '',
          tea.story || '',
          tea.drinkingAdvice,
          tea.caffeine === '无' ? '无咖啡因' : '',
          tea.pairings
            .map((p) => `${p.name} ${p.type} ${p.flavorTag} ${p.principle} ${p.reason}`)
            .join(' ')
        ]
          .join(' ')
          .toLowerCase()
      ])
    );
  }

  function debounce(fn, delay = 120) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function hexToLuminance(hex) {
    const clean = String(hex || '#cccccc').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function isColdBrewGood(tea) {
    return Boolean(tea.coldBrew && (tea.coldBrew.startsWith('极佳') || tea.coldBrew.startsWith('适合')));
  }

  /**
   * @param teas 全部茶品
   * @param f 筛选条件：category/region/taste/brewMethod/caffeine/pastryType/search/sort/quickFilters(Set)
   * @param ctx { searchIndex: Map, isFavorite: (id) => boolean | null }
   */
  function filterTeas(teas, f, ctx) {
    const terms = f.search.toLowerCase().split(/\s+/).filter(Boolean);
    const { searchIndex, isFavorite } = ctx;

    const filtered = teas.filter((tea) => {
      if (f.category !== 'all' && tea.category !== f.category) return false;
      if (f.region !== 'all' && tea.region !== f.region) return false;
      if (f.taste !== 'all' && !tea.tasteProfile.includes(f.taste)) return false;
      if (f.brewMethod !== 'all' && tea.brewMethod !== f.brewMethod) return false;
      if (f.caffeine !== 'all' && tea.caffeine !== f.caffeine) return false;
      if (f.pastryType !== 'all' && !tea.pairings.some((p) => p.type === f.pastryType)) return false;

      if (f.quickFilters.has('new') && !tea.exhibition) return false;
      if (f.quickFilters.has('caffeine-free') && tea.caffeine !== '无') return false;
      if (f.quickFilters.has('cold-brew') && !isColdBrewGood(tea)) return false;
      if (f.quickFilters.has('beginner') && !tea.beginnerFriendly) return false;
      if (
        f.quickFilters.has('digestive') &&
        !(Array.isArray(tea.bestTime) && tea.bestTime.includes('餐后解腻'))
      ) {
        return false;
      }
      if (f.quickFilters.has('boil') && tea.brewMethod !== '煮茶/煎煮') return false;
      if (f.quickFilters.has('favorites') && isFavorite && !isFavorite(tea.id)) return false;

      if (terms.length) {
        const haystack = searchIndex.get(tea.id) || '';
        if (!terms.every((term) => haystack.includes(term))) return false;
      }
      return true;
    });

    if (f.sort === 'temp-asc') filtered.sort((a, b) => a.tempValue - b.tempValue);
    else if (f.sort === 'temp-desc') filtered.sort((a, b) => b.tempValue - a.tempValue);
    else if (f.sort === 'infusions-desc') filtered.sort((a, b) => (b.infusions || 1) - (a.infusions || 1));
    else if (f.sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    return filtered;
  }

  function scoreTeaForSommelier(tea, s) {
    let score = 50;

    if (Array.isArray(tea.bestTime) && tea.bestTime.includes(s.time)) score += 22;

    if (s.caffeine === '无咖啡因') {
      score += tea.caffeine === '无' ? 30 : tea.caffeine === '低' ? 8 : -25;
    } else if (s.caffeine === '温和低因') {
      score += tea.caffeine === '低' || tea.caffeine === '无' ? 22 : tea.caffeine === '中' ? 8 : -10;
    } else if (s.caffeine === '提神浓郁') {
      score += tea.caffeine === '高' ? 22 : tea.caffeine === '中' ? 12 : -5;
    }

    if (s.flavor === '清鲜花果') {
      if (tea.tasteProfile.some((t) => ['清鲜', '花香', '果蜜'].includes(t))) score += 20;
    } else if (s.flavor === '甘甜温润') {
      if (tea.tasteProfile.includes('甘甜') && tea.flavorRadar.astringency <= 2) score += 20;
    } else if (s.flavor === '焙火醇厚') {
      if (tea.tasteProfile.some((t) => ['焙火/烟熏', '醇厚'].includes(t))) score += 22;
    } else if (s.flavor === '香料薄荷') {
      if (tea.tasteProfile.includes('辛香/薄荷')) score += 28;
    }

    if (s.method === '简单杯泡') {
      if (tea.brewMethod === '杯泡/壶泡') score += 14;
    } else if (s.method === '功夫慢品') {
      if (tea.brewMethod === '功夫冲泡') score += 14;
    } else if (s.method === '暖意煮茶') {
      if (tea.brewMethod === '煮茶/煎煮') score += 20;
    } else if (s.method === '冰爽冷泡') {
      if (tea.coldBrew && tea.coldBrew.startsWith('极佳')) score += 20;
      else if (isColdBrewGood(tea)) score += 10;
    }
    return score;
  }

  function recommendTeas(teas, s, limit = 3) {
    return teas
      .filter((tea) => s.caffeine !== '无咖啡因' || tea.caffeine === '无')
      .map((tea) => ({ tea, score: scoreTeaForSommelier(tea, s) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  function buildPastryCatalog(teas) {
    const map = new Map();
    teas.forEach((tea) => {
      tea.pairings.forEach((p) => {
        const key = p.name;
        if (!map.has(key)) {
          map.set(key, {
            name: p.name,
            type: p.type,
            flavorTag: p.flavorTag,
            sweetness: p.sweetness || '微甜',
            texture: p.texture || '酥脆',
            temp: p.temp || '常温',
            teas: []
          });
        }
        map.get(key).teas.push({ tea, principle: p.principle, reason: p.reason });
      });
    });
    return Array.from(map.values()).map((p) => ({
      ...p,
      searchText: [p.name, p.type, p.flavorTag, ...p.teas.flatMap(({ tea, principle, reason }) =>
        [tea.name, tea.enName, tea.category, principle, reason])].join(' ').toLowerCase()
    })).sort((a, b) => b.teas.length - a.teas.length);
  }

  window.TeaLogic = {
    PASTRY_TYPE_MAP,
    normalizePairingTypes,
    buildSearchIndex,
    debounce,
    hexToLuminance,
    isColdBrewGood,
    filterTeas,
    scoreTeaForSommelier,
    recommendTeas,
    buildPastryCatalog
  };
})();
