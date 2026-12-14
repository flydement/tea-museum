/**
 * 清茗志 · 全球茶文化与茶点搭配展示馆 (V2)
 * 主应用逻辑：茶叶图鉴、茶点逆向图鉴、搭配对比台、我的茶单手账、智能荐茶向导、交互计时与深链接路由
 */
(() => {
  'use strict';

  const TEAS = window.TEA_LIBRARY || [];
  const CATEGORIES = window.TEA_CATEGORIES || [];
  const PRESETS = window.COMPARISON_PRESETS || [];
  const Storage = window.TeaStorage;
  const Charts = window.TeaCharts;
  const Timer = window.BrewTimer;
  const MAX_COMPARE = 4;

  const initialCompare = (Storage ? Storage.getCompareIds() : []).filter((id) =>
    TEAS.some((t) => t.id === id)
  );

  const state = {
    view: 'gallery', // 'gallery' | 'pastry' | 'compare' | 'my-list'
    viewMode: Storage ? Storage.getViewMode() : 'grid',
    category: 'all',
    search: '',
    region: 'all',
    taste: 'all',
    brewMethod: 'all',
    pastryType: 'all',
    caffeine: 'all',
    quickFilters: new Set(),
    sort: 'default',

    // 茶点图鉴筛选
    pastryCategory: 'all',
    pastrySearch: '',
    pastrySweetness: 'all',
    pastryTexture: 'all',
    pastryTemp: 'all',

    // 对比台
    compareIds:
      initialCompare.length > 0
        ? initialCompare.slice(0, MAX_COMPARE)
        : ['west-lake-longjing', 'fuding-silver-needle', 'anxi-tieguanyin'],
    pickerCategory: 'all',
    pickerPastry: 'all',
    compareDiffOnly: false,

    // 我的茶单
    journalTab: 'favorites',

    // 智能荐茶向导
    sommelier: {
      time: '午后小憩',
      caffeine: '不限',
      flavor: '清鲜花果',
      method: '不限'
    },

    activeDetailId: null,
    mobileFiltersOpen: false
  };

  // DOM 缓存
  const els = {
    navGallery: document.getElementById('navGallery'),
    navPastry: document.getElementById('navPastry'),
    navCompare: document.getElementById('navCompare'),
    navMyList: document.getElementById('navMyList'),
    brandLink: document.getElementById('brandLink'),
    compareCountBadge: document.getElementById('compareCountBadge'),
    myListCountBadge: document.getElementById('myListCountBadge'),

    heroSection: document.getElementById('heroSection'),
    heroExploreBtn: document.getElementById('heroExploreBtn'),
    heroSommelierBtn: document.getElementById('heroSommelierBtn'),
    heroRandomBtn: document.getElementById('heroRandomBtn'),
    statTotalTeas: document.getElementById('statTotalTeas'),
    statTotalPairings: document.getElementById('statTotalPairings'),
    statTastedProgress: document.getElementById('statTastedProgress'),

    galleryView: document.getElementById('galleryView'),
    pastryView: document.getElementById('pastryView'),
    compareView: document.getElementById('compareView'),
    myListView: document.getElementById('myListView'),

    categoryBar: document.getElementById('categoryBar'),
    categoryDescHint: document.getElementById('categoryDescHint'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    viewGridBtn: document.getElementById('viewGridBtn'),
    viewListBtn: document.getElementById('viewListBtn'),
    mobileFilterToggle: document.getElementById('mobileFilterToggle'),
    activeFilterCount: document.getElementById('activeFilterCount'),
    quickFilterRow: document.getElementById('quickFilterRow'),
    filterSelects: document.getElementById('filterSelects'),
    filterRegion: document.getElementById('filterRegion'),
    filterTaste: document.getElementById('filterTaste'),
    filterBrewMethod: document.getElementById('filterBrewMethod'),
    filterPastryType: document.getElementById('filterPastryType'),
    filterCaffeine: document.getElementById('filterCaffeine'),
    sortSelect: document.getElementById('sortSelect'),
    resultCount: document.getElementById('resultCount'),
    activeFilterChips: document.getElementById('activeFilterChips'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    teaGrid: document.getElementById('teaGrid'),
    emptyState: document.getElementById('emptyState'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    emptySommelierBtn: document.getElementById('emptySommelierBtn'),

    pastryCategoryBar: document.getElementById('pastryCategoryBar'),
    pastrySearchInput: document.getElementById('pastrySearchInput'),
    pastrySweetnessFilter: document.getElementById('pastrySweetnessFilter'),
    pastryTextureFilter: document.getElementById('pastryTextureFilter'),
    pastryTempFilter: document.getElementById('pastryTempFilter'),
    pastryResultCount: document.getElementById('pastryResultCount'),
    resetPastryFiltersBtn: document.getElementById('resetPastryFiltersBtn'),
    pastryGrid: document.getElementById('pastryGrid'),
    pastryToGalleryBtn: document.getElementById('pastryToGalleryBtn'),

    presetStrip: document.getElementById('presetStrip'),
    pickerLimitLabel: document.getElementById('pickerLimitLabel'),
    pickerCategoryFilter: document.getElementById('pickerCategoryFilter'),
    pickerPastryFilter: document.getElementById('pickerPastryFilter'),
    comparePickerChips: document.getElementById('comparePickerChips'),
    compareRadarSlot: document.getElementById('compareRadarSlot'),
    compareTableShell: document.getElementById('compareTableShell'),
    compareDiffToggle: document.getElementById('compareDiffToggle'),
    shareCompareBtn: document.getElementById('shareCompareBtn'),
    clearCompareBtn: document.getElementById('clearCompareBtn'),
    backToGalleryBtn: document.getElementById('backToGalleryBtn'),

    journalStatsCard: document.getElementById('journalStatsCard'),
    journalSubtabs: document.getElementById('journalSubtabs'),
    myListGrid: document.getElementById('myListGrid'),
    exportMyListBtn: document.getElementById('exportMyListBtn'),
    myListToGalleryBtn: document.getElementById('myListToGalleryBtn'),

    compareDock: document.getElementById('compareDock'),
    dockCount: document.getElementById('dockCount'),
    dockItems: document.getElementById('dockItems'),
    dockClearBtn: document.getElementById('dockClearBtn'),
    dockGoCompareBtn: document.getElementById('dockGoCompareBtn'),

    miniTimerDock: document.getElementById('miniTimerDock'),
    miniTimerOpenBtn: document.getElementById('miniTimerOpenBtn'),
    miniTimerStopBtn: document.getElementById('miniTimerStopBtn'),
    backToTopBtn: document.getElementById('backToTopBtn'),

    detailModal: document.getElementById('detailModal'),
    detailModalBody: document.getElementById('detailModalBody'),
    detailCloseBtn: document.getElementById('detailCloseBtn'),
    detailPrevBtn: document.getElementById('detailPrevBtn'),
    detailNextBtn: document.getElementById('detailNextBtn'),
    detailShareBtn: document.getElementById('detailShareBtn'),
    detailCopyBrewBtn: document.getElementById('detailCopyBrewBtn'),

    sommelierModal: document.getElementById('sommelierModal'),
    sommelierModalBody: document.getElementById('sommelierModalBody'),
    sommelierCloseBtn: document.getElementById('sommelierCloseBtn'),

    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2500);
  }
  window.TeaMuseumToast = showToast;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch {
      // fallback below
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('复制失败，请手动复制浏览器地址栏');
    }
    document.body.removeChild(ta);
  }

  function uniqueValues(extractor) {
    const set = new Set();
    TEAS.forEach((tea) => {
      const val = extractor(tea);
      if (Array.isArray(val)) {
        val.forEach((item) => item && set.add(item));
      } else if (val) {
        set.add(val);
      }
    });
    return Array.from(set);
  }

  function renderLiquorCup(tea, sizeClass = '') {
    return Charts.renderLiquorCup(tea, sizeClass);
  }

  function syncStatsAndBadges() {
    const totalPairings = TEAS.reduce((acc, t) => acc + t.pairings.length, 0);
    els.statTotalTeas.textContent = `${TEAS.length} 款`;
    if (els.statTotalPairings) els.statTotalPairings.textContent = `${totalPairings} 组`;

    const allUser = Storage ? Storage.getAll() : { favorites: [], tasted: [], notes: {} };
    if (els.statTastedProgress) {
      els.statTastedProgress.textContent = `${allUser.tasted.length} / ${TEAS.length}`;
    }

    const savedTotal = allUser.favorites.length;
    if (els.myListCountBadge) {
      els.myListCountBadge.textContent = String(savedTotal);
      els.myListCountBadge.hidden = savedTotal === 0;
    }
  }

  function populateFilterOptions() {
    const regions = uniqueValues((t) => t.region);
    const tastes = uniqueValues((t) => t.tasteProfile);
    const brewMethods = uniqueValues((t) => t.brewMethod);
    const pastryTypes = uniqueValues((t) => t.pairings.map((p) => p.type));

    const fillSelect = (selectEl, items) => {
      items.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item;
        opt.textContent = item;
        selectEl.appendChild(opt);
      });
    };

    fillSelect(els.filterRegion, regions);
    fillSelect(els.filterTaste, tastes);
    fillSelect(els.filterBrewMethod, brewMethods);
    fillSelect(els.filterPastryType, pastryTypes);

    CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = cat.label;
      els.pickerCategoryFilter.appendChild(opt);
    });
    fillSelect(els.pickerPastryFilter, pastryTypes);

    syncStatsAndBadges();
  }

  /* ===================== 茶叶图鉴逻辑 ===================== */
  function isColdBrewGood(tea) {
    return Boolean(tea.coldBrew && (tea.coldBrew.startsWith('极佳') || tea.coldBrew.startsWith('适合')));
  }

  function getFilteredTeas() {
    const q = state.search.trim().toLowerCase();

    const filtered = TEAS.filter((tea) => {
      if (state.category !== 'all' && tea.category !== state.category) return false;
      if (state.region !== 'all' && tea.region !== state.region) return false;
      if (state.taste !== 'all' && !tea.tasteProfile.includes(state.taste)) return false;
      if (state.brewMethod !== 'all' && tea.brewMethod !== state.brewMethod) return false;
      if (state.caffeine !== 'all' && tea.caffeine !== state.caffeine) return false;
      if (state.pastryType !== 'all' && !tea.pairings.some((p) => p.type === state.pastryType)) {
        return false;
      }

      if (state.quickFilters.has('caffeine-free') && tea.caffeine !== '无') return false;
      if (state.quickFilters.has('cold-brew') && !isColdBrewGood(tea)) return false;
      if (state.quickFilters.has('beginner') && !tea.beginnerFriendly) return false;
      if (
        state.quickFilters.has('digestive') &&
        !(Array.isArray(tea.bestTime) && tea.bestTime.includes('餐后解腻'))
      ) {
        return false;
      }
      if (state.quickFilters.has('boil') && tea.brewMethod !== '煮茶/煎煮') return false;
      if (state.quickFilters.has('favorites') && Storage && !Storage.isFavorite(tea.id)) return false;

      if (q) {
        const haystack = [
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
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (state.sort === 'temp-asc') {
      filtered.sort((a, b) => a.tempValue - b.tempValue);
    } else if (state.sort === 'temp-desc') {
      filtered.sort((a, b) => b.tempValue - a.tempValue);
    } else if (state.sort === 'infusions-desc') {
      filtered.sort((a, b) => (b.infusions || 1) - (a.infusions || 1));
    } else if (state.sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    }

    return filtered;
  }

  function renderCategories() {
    els.categoryBar.innerHTML = CATEGORIES.map((cat) => {
      const count = cat.id === 'all' ? TEAS.length : TEAS.filter((t) => t.category === cat.id).length;
      const active = state.category === cat.id ? 'is-active' : '';
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${state.category === cat.id}"
          class="category-pill ${active}"
          data-category="${escapeHtml(cat.id)}"
        >
          <span>${escapeHtml(cat.label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');

    const currentCat = CATEGORIES.find((c) => c.id === state.category) || CATEGORIES[0];
    els.categoryDescHint.textContent = `${currentCat.label}（${currentCat.en}）：${currentCat.desc}`;
  }

  const QUICK_LABELS = {
    'caffeine-free': '无咖啡因',
    'cold-brew': '适合冷泡',
    beginner: '新手友好',
    digestive: '餐后解腻',
    boil: '适合煮饮',
    favorites: '仅看收藏'
  };

  function renderActiveFilterChips() {
    const chips = [];
    if (state.category !== 'all') chips.push({ key: 'category', label: `茶类：${state.category}` });
    if (state.region !== 'all') chips.push({ key: 'region', label: `产区：${state.region}` });
    if (state.taste !== 'all') chips.push({ key: 'taste', label: `口感：${state.taste}` });
    if (state.brewMethod !== 'all') chips.push({ key: 'brewMethod', label: `冲泡：${state.brewMethod}` });
    if (state.pastryType !== 'all') chips.push({ key: 'pastryType', label: `点心：${state.pastryType}` });
    if (state.caffeine !== 'all') chips.push({ key: 'caffeine', label: `咖啡因：${state.caffeine}` });
    state.quickFilters.forEach((qk) => {
      chips.push({ key: `quick:${qk}`, label: QUICK_LABELS[qk] || qk });
    });
    if (state.search.trim()) chips.push({ key: 'search', label: `关键词：“${state.search.trim()}”` });

    els.activeFilterChips.innerHTML = chips
      .map(
        (c) => `
        <span class="active-chip">
          ${escapeHtml(c.label)}
          <button type="button" data-clear-key="${escapeHtml(c.key)}" aria-label="移除${escapeHtml(c.label)}">×</button>
        </span>
      `
      )
      .join('');

    const selectFilterCount = [
      state.region,
      state.taste,
      state.brewMethod,
      state.pastryType,
      state.caffeine
    ].filter((v) => v !== 'all').length;

    els.activeFilterCount.textContent = String(selectFilterCount);
    els.activeFilterCount.hidden = selectFilterCount === 0;
    els.resetFiltersBtn.hidden = chips.length === 0;

    // 同步快捷胶囊高亮
    els.quickFilterRow.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.classList.toggle('is-active', state.quickFilters.has(btn.dataset.quick));
    });
  }

  function renderTeaCardHtml(tea, listMode = false) {
    const primaryPairing = tea.pairings[0];
    const extraCount = tea.pairings.length - 1;
    const isCompared = state.compareIds.includes(tea.id);
    const isFav = Storage ? Storage.isFavorite(tea.id) : false;
    const isTasted = Storage ? Storage.isTasted(tea.id) : false;
    const note = Storage ? Storage.getNote(tea.id) : null;

    if (listMode) {
      return `
        <article class="tea-card" data-tea-id="${escapeHtml(tea.id)}">
          ${renderLiquorCup(tea, 'sm')}
          <div class="list-col-main">
            <div class="card-badge-row" style="margin-bottom:4px;">
              <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
              <span class="tea-origin">${escapeHtml(tea.origin)}</span>
              ${isTasted ? '<span class="tasted-pill">✓ 已品鉴</span>' : ''}
            </div>
            <h3 class="tea-title" style="font-size:17px;">${escapeHtml(tea.name)} <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">${escapeHtml(tea.enName)}</span></h3>
            <div class="taste-tags" style="margin:6px 0 0;">
              ${tea.tasteProfile.map((t) => `<span class="taste-tag">${escapeHtml(t)}</span>`).join('')}
              <span class="taste-tag">${escapeHtml(tea.waterTemp)} · ${escapeHtml(tea.steepTime)}</span>
            </div>
          </div>
          <div class="list-col-pairing">
            <div class="pairing-kicker">推荐茶点 · ${escapeHtml(primaryPairing.type)}</div>
            <div class="pairing-name" style="margin:2px 0 0;font-size:13.5px;">${escapeHtml(primaryPairing.name)}${extraCount > 0 ? `<span class="pairing-extra-count">+${extraCount}款</span>` : ''}</div>
          </div>
          <div class="list-col-actions">
            <button type="button" class="fav-icon-btn ${isFav ? 'is-active' : ''}" data-action="toggle-fav" data-id="${escapeHtml(tea.id)}" aria-label="收藏 ${escapeHtml(tea.name)}">${isFav ? '♥' : '♡'}</button>
            <button type="button" class="card-btn card-btn-compare ${isCompared ? 'is-selected' : ''}" style="padding:0 12px;" data-action="toggle-compare" data-id="${escapeHtml(tea.id)}">${isCompared ? '✓ 已对比' : '+ 对比'}</button>
            <button type="button" class="card-btn card-btn-detail" style="padding:0 12px;" data-action="detail" data-id="${escapeHtml(tea.id)}">详情</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="tea-card" data-tea-id="${escapeHtml(tea.id)}">
        <div class="tea-card-top">
          <div class="tea-card-meta">
            <div class="card-badge-row">
              <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
              ${isTasted ? '<span class="tasted-pill">✓ 已品鉴</span>' : ''}
              ${note && note.rating ? `<span class="tasted-pill" style="background:var(--amber-soft);color:var(--amber);">${'★'.repeat(note.rating)}</span>` : ''}
            </div>
            <span class="tea-origin" title="${escapeHtml(tea.origin)}">${escapeHtml(tea.origin)}</span>
          </div>
          <div class="card-top-right">
            <button
              type="button"
              class="fav-icon-btn ${isFav ? 'is-active' : ''}"
              data-action="toggle-fav"
              data-id="${escapeHtml(tea.id)}"
              aria-label="${isFav ? '取消收藏' : '收藏'} ${escapeHtml(tea.name)}"
              title="${isFav ? '取消收藏' : '加入收藏'}"
            >${isFav ? '♥' : '♡'}</button>
            <div class="liquor-cup-wrap">
              ${renderLiquorCup(tea)}
              <span class="liquor-label">${escapeHtml(tea.liquorName)}</span>
            </div>
          </div>
        </div>

        <h3 class="tea-title">${escapeHtml(tea.name)}</h3>
        <p class="tea-en-title">${escapeHtml(tea.enName)}</p>
        <p class="tea-aroma-preview">${escapeHtml(tea.aroma)} ${escapeHtml(tea.tasteDesc)}</p>

        <div class="taste-tags">
          ${tea.tasteProfile.map((t) => `<span class="taste-tag">${escapeHtml(t)}</span>`).join('')}
          ${tea.caffeine === '无' ? '<span class="taste-tag">无咖啡因</span>' : ''}
          ${tea.coldBrew && tea.coldBrew.startsWith('极佳') ? '<span class="taste-tag taste-tag-cold">🧊 冷泡极佳</span>' : ''}
        </div>

        <div class="brew-specs-mini">
          <div class="spec-mini">
            <span class="spec-mini-label">水温</span>
            <span class="spec-mini-val">${escapeHtml(tea.waterTemp)}</span>
          </div>
          <div class="spec-mini">
            <span class="spec-mini-label">时间</span>
            <span class="spec-mini-val">${escapeHtml(tea.steepTime)}</span>
          </div>
          <div class="spec-mini">
            <span class="spec-mini-label">耐泡 / 方式</span>
            <span class="spec-mini-val">${tea.infusions ? `${tea.infusions}泡 · ` : ''}${escapeHtml(tea.brewMethod)}</span>
          </div>
        </div>

        <div class="pairing-preview">
          <div class="pairing-preview-head">
            <span class="pairing-kicker">推荐茶点 · ${escapeHtml(primaryPairing.type)}</span>
            <span class="pairing-principle">${escapeHtml(primaryPairing.principle)}</span>
          </div>
          <div class="pairing-name">
            ${escapeHtml(primaryPairing.name)}
            ${extraCount > 0 ? `<span class="pairing-extra-count">+${extraCount}款备选</span>` : ''}
          </div>
          <p class="pairing-reason-clamp">${escapeHtml(primaryPairing.reason)}</p>
        </div>

        <div class="tea-card-actions">
          <button type="button" class="card-btn card-btn-detail" data-action="detail" data-id="${escapeHtml(tea.id)}">
            冲泡计时与详情
          </button>
          <button
            type="button"
            class="card-btn card-btn-compare ${isCompared ? 'is-selected' : ''}"
            data-action="toggle-compare"
            data-id="${escapeHtml(tea.id)}"
            aria-pressed="${isCompared}"
          >
            ${isCompared ? '✓ 已在对比' : '+ 加入对比'}
          </button>
        </div>
      </article>
    `;
  }

  function renderGallery() {
    const teas = getFilteredTeas();
    els.resultCount.textContent = String(teas.length);
    renderActiveFilterChips();

    const isList = state.viewMode === 'list';
    els.teaGrid.classList.toggle('is-list-view', isList);
    els.viewGridBtn.classList.toggle('is-active', !isList);
    els.viewListBtn.classList.toggle('is-active', isList);
    els.viewGridBtn.setAttribute('aria-pressed', String(!isList));
    els.viewListBtn.setAttribute('aria-pressed', String(isList));

    if (teas.length === 0) {
      els.teaGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.teaGrid.innerHTML = teas.map((tea) => renderTeaCardHtml(tea, isList)).join('');
  }

  /* ===================== 茶点图鉴（逆向选茶） ===================== */
  function buildPastryCatalog() {
    const map = new Map();
    TEAS.forEach((tea) => {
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
            principle: p.principle,
            reason: p.reason,
            teas: []
          });
        }
        map.get(key).teas.push({ tea, principle: p.principle, reason: p.reason });
      });
    });
    return Array.from(map.values());
  }

  const PASTRY_CATALOG = buildPastryCatalog();

  function renderPastryView() {
    const types = ['all', ...uniqueValues((t) => t.pairings.map((p) => p.type))];
    els.pastryCategoryBar.innerHTML = types
      .map((type) => {
        const count =
          type === 'all'
            ? PASTRY_CATALOG.length
            : PASTRY_CATALOG.filter((p) => p.type === type).length;
        const active = state.pastryCategory === type ? 'is-active' : '';
        return `
          <button type="button" class="category-pill ${active}" data-pastry-cat="${escapeHtml(type)}">
            <span>${type === 'all' ? '全部茶点' : escapeHtml(type)}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join('');

    const q = state.pastrySearch.trim().toLowerCase();
    const list = PASTRY_CATALOG.filter((p) => {
      if (state.pastryCategory !== 'all' && p.type !== state.pastryCategory) return false;
      if (state.pastrySweetness !== 'all' && p.sweetness !== state.pastrySweetness) return false;
      if (state.pastryTexture !== 'all' && p.texture !== state.pastryTexture) return false;
      if (state.pastryTemp !== 'all' && p.temp !== state.pastryTemp) return false;
      if (q) {
        const hay = [
          p.name,
          p.type,
          p.flavorTag,
          p.principle,
          p.reason,
          p.teas.map((x) => x.tea.name).join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const hasFilters =
      state.pastryCategory !== 'all' ||
      state.pastrySweetness !== 'all' ||
      state.pastryTexture !== 'all' ||
      state.pastryTemp !== 'all' ||
      Boolean(q);

    els.pastryResultCount.textContent = String(list.length);
    els.resetPastryFiltersBtn.hidden = !hasFilters;

    if (list.length === 0) {
      els.pastryGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <div class="empty-illustration" aria-hidden="true">🥮</div>
          <h3>未找到匹配的茶点</h3>
          <p>试试调整甜度、质地或清空搜索关键词。</p>
        </div>
      `;
      return;
    }

    els.pastryGrid.innerHTML = list
      .map(
        (p) => `
        <article class="pastry-card">
          <div class="pastry-card-top">
            <span class="pastry-type-badge">${escapeHtml(p.type)}</span>
            <span class="pairing-principle">${escapeHtml(p.principle)}</span>
          </div>
          <h3 class="pastry-card-title">${escapeHtml(p.name)}</h3>
          <div class="pastry-attr-row">
            <span class="pastry-attr-pill">风味：${escapeHtml(p.flavorTag)}</span>
            <span class="pastry-attr-pill">甜度：${escapeHtml(p.sweetness)}</span>
            <span class="pastry-attr-pill">质地：${escapeHtml(p.texture)}</span>
            <span class="pastry-attr-pill">${escapeHtml(p.temp)}</span>
          </div>
          <p class="pastry-reason">${escapeHtml(p.reason)}</p>
          <div class="pastry-paired-teas">
            <span class="pastry-paired-label">最契合这口点心的茶（点击直达冲泡详情）：</span>
            <div class="pastry-tea-chips">
              ${p.teas
                .map(
                  (entry) => `
                  <button type="button" class="pastry-tea-chip" data-open-detail="${escapeHtml(entry.tea.id)}">
                    <span class="mini-dot" style="background:${entry.tea.liquorColor}"></span>
                    <span>${escapeHtml(entry.tea.name)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  /* ===================== 搭配对比台 ===================== */
  function renderCompareDock() {
    const count = state.compareIds.length;
    els.compareCountBadge.textContent = String(count);
    els.dockCount.textContent = String(count);

    const shouldShow = (state.view === 'gallery' || state.view === 'my-list') && count > 0;
    els.compareDock.hidden = !shouldShow;
    if (!shouldShow) return;

    els.dockItems.innerHTML = state.compareIds
      .map((id) => {
        const tea = TEAS.find((t) => t.id === id);
        if (!tea) return '';
        return `
          <span class="dock-item">
            <span class="mini-dot" style="background:${tea.liquorColor}"></span>
            <span>${escapeHtml(tea.name)}</span>
            <button type="button" data-remove-compare="${escapeHtml(tea.id)}" aria-label="移出对比 ${escapeHtml(tea.name)}">×</button>
          </span>
        `;
      })
      .join('');
  }

  function renderCompareView() {
    els.presetStrip.innerHTML = PRESETS.map((preset) => {
      const isActive =
        preset.teaIds.length === state.compareIds.length &&
        preset.teaIds.every((id) => state.compareIds.includes(id));
      return `
        <button type="button" class="preset-card ${isActive ? 'is-active' : ''}" data-preset-id="${escapeHtml(preset.id)}">
          <span class="preset-title">${escapeHtml(preset.title)}</span>
          <span class="preset-desc">${escapeHtml(preset.desc)}</span>
        </button>
      `;
    }).join('');

    els.pickerLimitLabel.textContent = `已选 ${state.compareIds.length} / ${MAX_COMPARE} 款`;
    const candidates = TEAS.filter((t) => {
      if (state.pickerCategory !== 'all' && t.category !== state.pickerCategory) return false;
      if (state.pickerPastry !== 'all' && !t.pairings.some((p) => p.type === state.pickerPastry)) {
        return false;
      }
      return true;
    });

    els.comparePickerChips.innerHTML = candidates
      .map((tea) => {
        const selected = state.compareIds.includes(tea.id);
        return `
          <button
            type="button"
            class="picker-chip ${selected ? 'is-selected' : ''}"
            data-toggle-compare="${escapeHtml(tea.id)}"
            aria-pressed="${selected}"
          >
            <span class="mini-dot" style="background:${tea.liquorColor}"></span>
            <span>${escapeHtml(tea.name)}</span>
          </button>
        `;
      })
      .join('');

    const selectedTeas = state.compareIds
      .map((id) => TEAS.find((t) => t.id === id))
      .filter(Boolean);

    els.compareRadarSlot.innerHTML =
      selectedTeas.length >= 2 ? Charts.renderCompareRadar(selectedTeas) : '';

    if (selectedTeas.length === 0) {
      els.compareTableShell.innerHTML = `
        <div class="empty-state" style="border:none;">
          <div class="empty-illustration" aria-hidden="true">🫖</div>
          <h3>暂未选择待对比的茶品</h3>
          <p>请点击上方的「精选对比主题」或任意茶品标签，加入 2–4 款茶叶即可横向对比风味光谱与茶点搭配。</p>
        </div>
      `;
      return;
    }

    const headCols = selectedTeas
      .map(
        (tea) => `
        <th scope="col" class="compare-col-head">
          <div class="compare-head-top">
            <div style="display:flex;align-items:center;gap:10px;">
              ${renderLiquorCup(tea, 'sm')}
              <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
            </div>
            <button type="button" class="compare-remove-btn" data-remove-compare="${escapeHtml(tea.id)}" aria-label="移出 ${escapeHtml(tea.name)}">×</button>
          </div>
          <h3 class="compare-tea-name">${escapeHtml(tea.name)}</h3>
          <div class="compare-tea-sub">${escapeHtml(tea.origin)}</div>
          <button type="button" class="compare-detail-link" data-open-detail="${escapeHtml(tea.id)}">查看完整详情与计时 →</button>
        </th>
      `
      )
      .join('');

    const isSame = (extractor) => new Set(selectedTeas.map(extractor)).size <= 1;
    const rowDiffClass = (same) => (same ? 'is-same-row' : 'is-diff-row');

    const pairingCells = selectedTeas
      .map((tea) => {
        const primary = tea.pairings[0];
        const others = tea.pairings.slice(1);
        return `
          <td>
            <div class="compare-pastry-title">${escapeHtml(primary.name)}</div>
            <div class="pairing-detail-tags">
              <span class="pairing-tag">${escapeHtml(primary.type)}</span>
              <span class="pairing-tag">${escapeHtml(primary.sweetness || '微甜')}</span>
              <span class="pairing-tag">${escapeHtml(primary.principle)}</span>
            </div>
            ${
              others.length > 0
                ? `<div class="compare-pastry-alt"><strong>更多搭配：</strong>${others
                    .map((o) => `${escapeHtml(o.name)}（${escapeHtml(o.type)}）`)
                    .join('、')}</div>`
                : ''
            }
          </td>
        `;
      })
      .join('');

    const reasonCells = selectedTeas
      .map((tea) => `<td>${escapeHtml(tea.pairings[0].reason)}</td>`)
      .join('');

    const sensoryCells = selectedTeas
      .map(
        (tea) => `
        <td>
          <div class="taste-tags" style="margin-bottom:8px;">
            ${tea.tasteProfile.map((t) => `<span class="taste-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div><strong>香气：</strong>${escapeHtml(tea.aroma)}</div>
          <div style="margin-top:4px;"><strong>口感：</strong>${escapeHtml(tea.tasteDesc)}</div>
        </td>
      `
      )
      .join('');

    const brewParamCells = selectedTeas
      .map(
        (tea) => `
        <td>
          <div class="compare-spec-list">
            <span><strong>水温：</strong>${escapeHtml(tea.waterTemp)}</span>
            <span><strong>茶水比：</strong>${escapeHtml(tea.brewRatio || '1:50')}</span>
            <span><strong>时间：</strong>${escapeHtml(tea.steepTime)}</span>
            <span><strong>耐泡度：</strong>约 ${tea.infusions || 3} 泡</span>
            <span><strong>器具：</strong>${escapeHtml(tea.teaware)}</span>
          </div>
        </td>
      `
      )
      .join('');

    const coldBrewCells = selectedTeas
      .map((tea) => `<td>${escapeHtml(tea.coldBrew || '建议热泡品饮')}</td>`)
      .join('');

    const adviceCells = selectedTeas
      .map(
        (tea) => `
        <td>
          <div style="margin-bottom:6px;display:flex;flex-wrap:wrap;gap:6px;">
            <span class="caffeine-badge">咖啡因：${escapeHtml(tea.caffeine)}</span>
            <span class="caffeine-badge">${escapeHtml(tea.season || '四季皆宜')}</span>
          </div>
          <div>${escapeHtml(tea.drinkingAdvice)}</div>
        </td>
      `
      )
      .join('');

    els.compareTableShell.innerHTML = `
      <div class="compare-scroll">
        <table class="compare-table ${state.compareDiffOnly ? 'is-diff-mode' : ''}">
          <thead>
            <tr>
              <th scope="col" class="compare-row-label">对比维度</th>
              ${headCols}
            </tr>
          </thead>
          <tbody>
            <tr class="compare-highlight-row ${rowDiffClass(isSame((t) => t.pairings[0].type))}">
              <th scope="row" class="compare-row-label">推荐茶点</th>
              ${pairingCells}
            </tr>
            <tr class="compare-highlight-row is-diff-row">
              <th scope="row" class="compare-row-label">搭配理由</th>
              ${reasonCells}
            </tr>
            <tr class="${rowDiffClass(isSame((t) => t.tasteProfile.join(',')))}">
              <th scope="row" class="compare-row-label">香气与口感</th>
              ${sensoryCells}
            </tr>
            <tr class="${rowDiffClass(isSame((t) => `${t.waterTemp}-${t.brewMethod}`))}">
              <th scope="row" class="compare-row-label">冲泡参数</th>
              ${brewParamCells}
            </tr>
            <tr class="${rowDiffClass(isSame((t) => isColdBrewGood(t)))}">
              <th scope="row" class="compare-row-label">冷泡指南</th>
              ${coldBrewCells}
            </tr>
            <tr class="${rowDiffClass(isSame((t) => t.caffeine))}">
              <th scope="row" class="compare-row-label">咖啡因与建议</th>
              ${adviceCells}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  /* ===================== 我的茶单手账 ===================== */
  function renderMyListView() {
    const user = Storage ? Storage.getAll() : { favorites: [], tasted: [], notes: {} };
    const tastedCount = user.tasted.length;
    const pct = Math.round((tastedCount / Math.max(1, TEAS.length)) * 100);
    const coveredCategories = new Set(
      TEAS.filter((t) => user.tasted.includes(t.id)).map((t) => t.category)
    ).size;

    els.journalStatsCard.innerHTML = `
      <div class="journal-progress-top">
        <div>
          <strong style="font-family:var(--font-serif);font-size:18px;">全球茶文化品鉴进度</strong>
          <span style="margin-left:10px;font-size:13px;color:var(--ink-secondary);">已覆盖 ${coveredCategories} / 8 大茶类 · 收藏 ${user.favorites.length} 款 · 笔记 ${Object.keys(user.notes).length} 篇</span>
        </div>
        <strong style="color:var(--brand);font-size:16px;">${tastedCount} / ${TEAS.length} 款（${pct}%）</strong>
      </div>
      <div class="journal-progress-bar">
        <div class="journal-progress-fill" style="width:${pct}%"></div>
      </div>
    `;

    els.journalSubtabs.querySelectorAll('[data-journal-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.journalTab === state.journalTab);
    });

    let list = [];
    if (state.journalTab === 'favorites') {
      list = TEAS.filter((t) => user.favorites.includes(t.id));
    } else if (state.journalTab === 'tasted') {
      list = TEAS.filter((t) => user.tasted.includes(t.id));
    } else {
      list = TEAS.filter((t) => Boolean(user.notes[t.id]));
    }

    if (list.length === 0) {
      const emptyTips = {
        favorites: '还没有收藏任何茶品，在茶叶图鉴点击卡片右上角 ♡ 即可收藏。',
        tasted: '还没有品鉴打卡记录，打开任意茶品详情点击「标记已品鉴」即可记录足迹。',
        notes: '还没有写下品茗笔记，在任意茶品详情底部即可评分并记录你的专属感受。'
      };
      els.myListGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <div class="empty-illustration" aria-hidden="true">📖</div>
          <h3>此处暂时空空如也</h3>
          <p>${emptyTips[state.journalTab]}</p>
          <button type="button" class="btn btn-primary" data-goto-gallery="true">去逛逛茶叶图鉴</button>
        </div>
      `;
      return;
    }

    els.myListGrid.classList.remove('is-list-view');
    els.myListGrid.innerHTML = list.map((tea) => renderTeaCardHtml(tea, false)).join('');
  }

  /* ===================== 智能荐茶向导 ===================== */
  function scoreTeaForSommelier(tea) {
    let score = 50;
    const s = state.sommelier;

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

    return Math.min(99, Math.max(40, score));
  }

  function renderSommelierModal() {
    const questions = [
      {
        key: 'time',
        title: '1. 现在是哪个饮茶时段？',
        options: ['晨起提神', '午后小憩', '餐后解腻', '晚间安神']
      },
      {
        key: 'caffeine',
        title: '2. 咖啡因接受度？',
        options: ['不限', '无咖啡因', '温和低因', '提神浓郁']
      },
      {
        key: 'flavor',
        title: '3. 此刻想喝什么风格？',
        options: ['清鲜花果', '甘甜温润', '焙火醇厚', '香料薄荷']
      },
      {
        key: 'method',
        title: '4. 偏好的冲泡方式？',
        options: ['不限', '简单杯泡', '功夫慢品', '暖意煮茶', '冰爽冷泡']
      }
    ];

    const top3 = TEAS.map((tea) => ({ tea, score: scoreTeaForSommelier(tea) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    els.sommelierModalBody.innerHTML = `
      <p class="sommelier-intro">选择你当下的饮茶心境，系统将实时从 40 款全球名茶中匹配最契合的 3 盏茶席与对应茶点。</p>
      ${questions
        .map(
          (q) => `
          <div class="sommelier-q">
            <h3 class="sommelier-q-title">${q.title}</h3>
            <div class="sommelier-options">
              ${q.options
                .map(
                  (opt) => `
                  <button
                    type="button"
                    class="sommelier-opt ${state.sommelier[q.key] === opt ? 'is-selected' : ''}"
                    data-som-key="${q.key}"
                    data-som-val="${opt}"
                  >${opt}</button>
                `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('')}

      <div class="sommelier-results">
        <div class="sommelier-result-head">
          <strong style="font-family:var(--font-serif);font-size:16px;">为你精选的今日 Top 3 茶席</strong>
          <button type="button" class="btn btn-secondary btn-sm" id="somCompareTop3Btn">横向对比这 3 款 →</button>
        </div>
        <div class="sommelier-result-list">
          ${top3
            .map(
              ({ tea, score }) => `
              <div class="sommelier-card">
                <div class="sommelier-card-left">
                  ${renderLiquorCup(tea, 'sm')}
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-family:var(--font-serif);font-size:16px;">${escapeHtml(tea.name)}</strong>
                      <span class="sommelier-match">契合度 ${score}%</span>
                      <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
                    </div>
                    <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:3px;">
                      ${escapeHtml(tea.waterTemp)} · ${escapeHtml(tea.brewMethod)} · 推荐搭 <strong>${escapeHtml(tea.pairings[0].name)}</strong>
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-som-open="${escapeHtml(tea.id)}">查看详情</button>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function openSommelier() {
    renderSommelierModal();
    els.sommelierModal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeSommelier() {
    els.sommelierModal.hidden = true;
    if (!state.activeDetailId) document.body.classList.remove('modal-open');
  }

  /* ===================== 详情弹窗（含五维雷达、计时器与品茗笔记） ===================== */
  function openDetail(teaId, updateHash = true) {
    const tea = TEAS.find((t) => t.id === teaId);
    if (!tea) return;

    state.activeDetailId = teaId;
    const isCompared = state.compareIds.includes(tea.id);
    const isFav = Storage ? Storage.isFavorite(tea.id) : false;
    const isTasted = Storage ? Storage.isTasted(tea.id) : false;
    const note = Storage ? Storage.getNote(tea.id) : { rating: 0, text: '' };

    const related = TEAS.filter((t) => t.id !== tea.id)
      .map((t) => {
        let score = 0;
        if (t.category === tea.category) score += 2;
        t.tasteProfile.forEach((tp) => {
          if (tea.tasteProfile.includes(tp)) score += 1;
        });
        return { tea: t, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.tea);

    els.detailModalBody.innerHTML = `
      <div class="detail-hero">
        <div class="detail-hero-left">
          <div class="liquor-cup-wrap">
            ${renderLiquorCup(tea, 'lg')}
            <span class="liquor-label">汤色 · ${escapeHtml(tea.liquorName)}</span>
          </div>
          <div>
            <div class="detail-badges">
              <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
              <span class="caffeine-badge">咖啡因：${escapeHtml(tea.caffeine)}</span>
              <span class="caffeine-badge">${escapeHtml(tea.season || '四季皆宜')}</span>
            </div>
            <h2 class="detail-title" id="detailTitle">${escapeHtml(tea.name)}</h2>
            <p class="detail-en">${escapeHtml(tea.enName)}</p>
            <p class="detail-origin">产地：${escapeHtml(tea.origin)}</p>
          </div>
        </div>
        <div class="detail-hero-actions">
          <button type="button" class="btn ${isFav ? 'btn-primary' : 'btn-outline'} btn-sm" id="detailFavBtn" data-id="${escapeHtml(tea.id)}">
            ${isFav ? '♥ 已收藏' : '♡ 收藏'}
          </button>
          <button type="button" class="btn ${isTasted ? 'btn-primary' : 'btn-outline'} btn-sm" id="detailTastedBtn" data-id="${escapeHtml(tea.id)}">
            ${isTasted ? '✓ 已品鉴' : '○ 标记已品鉴'}
          </button>
          <button type="button" class="btn ${isCompared ? 'btn-primary' : 'btn-secondary'} btn-sm" id="detailCompareBtn" data-id="${escapeHtml(tea.id)}">
            ${isCompared ? '✓ 已加入对比' : '+ 加入对比'}
          </button>
        </div>
      </div>

      ${tea.story ? `<blockquote class="story-quote"><strong>风土小记：</strong>${escapeHtml(tea.story)}</blockquote>` : ''}

      <section class="detail-section">
        <h3 class="detail-section-title">外形与五维风味图谱</h3>
        <div class="sensory-grid">
          <div class="sensory-card">
            <h4>干茶外形</h4>
            <p>${escapeHtml(tea.appearance)}</p>
          </div>
          <div class="sensory-card">
            <h4>香气特征</h4>
            <p>${escapeHtml(tea.aroma)}</p>
          </div>
          <div class="sensory-card">
            <h4>口感风味</h4>
            <p>${escapeHtml(tea.tasteDesc)}</p>
          </div>
        </div>
        ${Charts.renderSingleRadar(tea)}
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">冲泡与煮法指南</h3>
        <div class="brew-params-grid">
          <div class="brew-param">
            <span class="brew-param-label">适宜水温</span>
            <span class="brew-param-value">${escapeHtml(tea.waterTemp)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">建议茶水比</span>
            <span class="brew-param-value">${escapeHtml(tea.brewRatio || '1:50')}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">冲泡 / 煮制时间</span>
            <span class="brew-param-value">${escapeHtml(tea.steepTime)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">推荐器具</span>
            <span class="brew-param-value">${escapeHtml(tea.teaware)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">冲泡方式</span>
            <span class="brew-param-value">${escapeHtml(tea.brewMethod)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">参考耐泡度</span>
            <span class="brew-param-value">约 ${tea.infusions || 3} 泡</span>
          </div>
        </div>

        ${Timer.renderWidget(tea)}

        ${tea.coldBrew ? `<div class="cold-brew-box"><strong>🧊 冷泡参考：</strong>${escapeHtml(tea.coldBrew)}</div>` : ''}

        <ol class="brew-steps-list">
          ${tea.brewSteps
            .map(
              (step, idx) => `
              <li>
                <span class="step-num">${idx + 1}</span>
                <span>${escapeHtml(step)}</span>
              </li>
            `
            )
            .join('')}
        </ol>
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">饮用建议</h3>
        <div class="advice-box">${escapeHtml(tea.drinkingAdvice)}</div>
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">推荐茶点与搭配理由（${tea.pairings.length} 组灵感）</h3>
        <div class="pairing-cards-list">
          ${tea.pairings
            .map(
              (p, idx) => `
              <div class="pairing-detail-card">
                <div class="pairing-detail-top">
                  <h4 class="pairing-detail-name">${escapeHtml(p.name)}</h4>
                  <span class="pairing-principle">${idx === 0 ? '主推 · ' : '备选 · '}${escapeHtml(p.principle)}</span>
                </div>
                <div class="pairing-detail-tags">
                  <span class="pairing-tag">${escapeHtml(p.type)}</span>
                  <span class="pairing-tag">${escapeHtml(p.flavorTag)}</span>
                  ${p.sweetness ? `<span class="pairing-tag">甜度：${escapeHtml(p.sweetness)}</span>` : ''}
                  ${p.texture ? `<span class="pairing-tag">${escapeHtml(p.texture)}</span>` : ''}
                  ${p.temp ? `<span class="pairing-tag">${escapeHtml(p.temp)}</span>` : ''}
                </div>
                <p class="pairing-detail-reason">${escapeHtml(p.reason)}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">我的品茗手账</h3>
        <div class="personal-note-box">
          <div class="note-rating-row">
            <span style="font-size:13.5px;font-weight:600;color:var(--ink-secondary);">个人喜爱度评分</span>
            <div class="star-group" id="noteStarGroup" data-rating="${note.rating || 0}">
              ${[1, 2, 3, 4, 5]
                .map(
                  (star) => `
                  <button type="button" class="star-btn ${star <= (note.rating || 0) ? 'is-filled' : ''}" data-star="${star}" aria-label="${star} 星">★</button>
                `
                )
                .join('')}
            </div>
          </div>
          <textarea
            id="personalNoteInput"
            class="note-textarea"
            placeholder="记下你的冲泡水温、试过的茶点搭配或香气感受（仅保存在本机浏览器）..."
          >${escapeHtml(note.text || '')}</textarea>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-primary btn-sm" id="saveNoteBtn" data-id="${escapeHtml(tea.id)}">保存品茗笔记</button>
          </div>
        </div>
      </section>

      <section class="detail-section" style="margin-bottom:0;">
        <h3 class="detail-section-title">相似风味延伸探索</h3>
        <div class="related-list">
          ${related
            .map(
              (r) => `
              <button type="button" class="related-chip" data-open-detail="${escapeHtml(r.id)}">
                <span class="mini-dot" style="background:${r.liquorColor}"></span>
                <span>${escapeHtml(r.name)}</span>
                <span style="color:var(--ink-muted);font-size:12px;">${escapeHtml(r.category)}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </section>
    `;

    els.detailModal.hidden = false;
    document.body.classList.add('modal-open');
    els.detailModalBody.scrollTop = 0;

    Timer.bindTea(tea);

    if (updateHash) {
      history.replaceState(null, '', `#tea=${encodeURIComponent(teaId)}`);
    }
  }

  function closeDetail(updateHash = true) {
    state.activeDetailId = null;
    els.detailModal.hidden = true;
    if (els.sommelierModal.hidden) document.body.classList.remove('modal-open');
    Timer.refreshVisibility();
    if (updateHash) {
      const viewHash =
        state.view === 'compare'
          ? '#compare'
          : state.view === 'pastry'
          ? '#pastry'
          : state.view === 'my-list'
          ? '#my-list'
          : '#gallery';
      history.replaceState(null, '', viewHash);
    }
  }

  function stepDetail(delta) {
    if (!state.activeDetailId) return;
    const list = getFilteredTeas();
    const pool = list.length > 0 ? list : TEAS;
    const idx = pool.findIndex((t) => t.id === state.activeDetailId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
    openDetail(pool[nextIdx].id);
  }

  function toggleCompare(teaId) {
    const tea = TEAS.find((t) => t.id === teaId);
    if (!tea) return;

    const idx = state.compareIds.indexOf(teaId);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
      showToast(`已将「${tea.name}」移出对比`);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`最多同时对比 ${MAX_COMPARE} 款茶品，请先移出其中一款`);
        return;
      }
      state.compareIds.push(teaId);
      showToast(`已将「${tea.name}」加入茶点对比`);
    }

    if (Storage) Storage.setCompareIds(state.compareIds);
    renderGallery();
    renderCompareDock();
    if (state.view === 'compare') renderCompareView();
    if (state.view === 'my-list') renderMyListView();

    if (state.activeDetailId === teaId) {
      const btn = document.getElementById('detailCompareBtn');
      if (btn) {
        const selected = state.compareIds.includes(teaId);
        btn.className = `btn ${selected ? 'btn-primary' : 'btn-secondary'} btn-sm`;
        btn.textContent = selected ? '✓ 已加入对比' : '+ 加入对比';
      }
    }
  }

  function toggleFavoriteTea(teaId) {
    if (!Storage) return;
    const tea = TEAS.find((t) => t.id === teaId);
    if (!tea) return;
    const added = Storage.toggleFavorite(teaId);
    showToast(added ? `♥ 已收藏「${tea.name}」` : `已取消收藏「${tea.name}」`);
    syncStatsAndBadges();
    renderGallery();
    if (state.view === 'my-list') renderMyListView();
    if (state.activeDetailId === teaId) {
      const btn = document.getElementById('detailFavBtn');
      if (btn) {
        btn.className = `btn ${added ? 'btn-primary' : 'btn-outline'} btn-sm`;
        btn.textContent = added ? '♥ 已收藏' : '♡ 收藏';
      }
    }
  }

  function toggleTastedTea(teaId) {
    if (!Storage) return;
    const tea = TEAS.find((t) => t.id === teaId);
    if (!tea) return;
    const added = Storage.toggleTasted(teaId);
    showToast(added ? `✓ 已打卡品鉴「${tea.name}」` : `已取消「${tea.name}」品鉴标记`);
    syncStatsAndBadges();
    renderGallery();
    if (state.view === 'my-list') renderMyListView();
    if (state.activeDetailId === teaId) {
      const btn = document.getElementById('detailTastedBtn');
      if (btn) {
        btn.className = `btn ${added ? 'btn-primary' : 'btn-outline'} btn-sm`;
        btn.textContent = added ? '✓ 已品鉴' : '○ 标记已品鉴';
      }
    }
  }

  function switchView(targetView, updateHash = true) {
    state.view = targetView;
    els.navGallery.classList.toggle('is-active', targetView === 'gallery');
    els.navPastry.classList.toggle('is-active', targetView === 'pastry');
    els.navCompare.classList.toggle('is-active', targetView === 'compare');
    els.navMyList.classList.toggle('is-active', targetView === 'my-list');

    els.heroSection.hidden = targetView !== 'gallery';
    els.galleryView.hidden = targetView !== 'gallery';
    els.pastryView.hidden = targetView !== 'pastry';
    els.compareView.hidden = targetView !== 'compare';
    els.myListView.hidden = targetView !== 'my-list';

    if (targetView === 'gallery') renderGallery();
    else if (targetView === 'pastry') renderPastryView();
    else if (targetView === 'compare') renderCompareView();
    else if (targetView === 'my-list') renderMyListView();

    renderCompareDock();

    if (updateHash && !state.activeDetailId) {
      history.replaceState(null, '', `#${targetView}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetFilters() {
    state.category = 'all';
    state.search = '';
    state.region = 'all';
    state.taste = 'all';
    state.brewMethod = 'all';
    state.pastryType = 'all';
    state.caffeine = 'all';
    state.quickFilters.clear();
    state.sort = 'default';

    els.searchInput.value = '';
    els.searchClearBtn.hidden = true;
    els.filterRegion.value = 'all';
    els.filterTaste.value = 'all';
    els.filterBrewMethod.value = 'all';
    els.filterPastryType.value = 'all';
    els.filterCaffeine.value = 'all';
    els.sortSelect.value = 'default';

    renderCategories();
    renderGallery();
  }

  function bindEvents() {
    // 主视图导航
    els.navGallery.addEventListener('click', () => switchView('gallery'));
    els.navPastry.addEventListener('click', () => switchView('pastry'));
    els.navCompare.addEventListener('click', () => switchView('compare'));
    els.navMyList.addEventListener('click', () => switchView('my-list'));
    els.brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('gallery');
    });

    // Hero 快捷入口
    els.heroExploreBtn.addEventListener('click', () => {
      document.getElementById('categoryBar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    els.heroSommelierBtn.addEventListener('click', openSommelier);
    els.heroRandomBtn.addEventListener('click', () => {
      const pick = TEAS[Math.floor(Math.random() * TEAS.length)];
      if (pick) {
        showToast(`🎋 今日茶签：为你抽中「${pick.name}」`);
        openDetail(pick.id);
      }
    });

    els.backToGalleryBtn.addEventListener('click', () => switchView('gallery'));
    els.pastryToGalleryBtn.addEventListener('click', () => switchView('gallery'));
    els.myListToGalleryBtn.addEventListener('click', () => switchView('gallery'));

    // 分类点击
    els.categoryBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategories();
      renderGallery();
    });

    // 搜索框
    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      els.searchClearBtn.hidden = !state.search;
      renderGallery();
    });
    els.searchClearBtn.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      els.searchClearBtn.hidden = true;
      els.searchInput.focus();
      renderGallery();
    });

    // 视图模式切换
    [els.viewGridBtn, els.viewListBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.mode;
        if (Storage) Storage.setViewMode(state.viewMode);
        renderGallery();
      });
    });

    // 快捷胶囊筛选
    els.quickFilterRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick]');
      if (!btn) return;
      const key = btn.dataset.quick;
      if (state.quickFilters.has(key)) state.quickFilters.delete(key);
      else state.quickFilters.add(key);
      renderGallery();
    });

    // 移动端折叠筛选
    els.mobileFilterToggle.addEventListener('click', () => {
      state.mobileFiltersOpen = !state.mobileFiltersOpen;
      els.filterSelects.classList.toggle('is-open', state.mobileFiltersOpen);
      els.mobileFilterToggle.setAttribute('aria-expanded', String(state.mobileFiltersOpen));
    });

    // 多条件筛选
    els.filterRegion.addEventListener('change', (e) => {
      state.region = e.target.value;
      renderGallery();
    });
    els.filterTaste.addEventListener('change', (e) => {
      state.taste = e.target.value;
      renderGallery();
    });
    els.filterBrewMethod.addEventListener('change', (e) => {
      state.brewMethod = e.target.value;
      renderGallery();
    });
    els.filterPastryType.addEventListener('change', (e) => {
      state.pastryType = e.target.value;
      renderGallery();
    });
    els.filterCaffeine.addEventListener('change', (e) => {
      state.caffeine = e.target.value;
      renderGallery();
    });
    els.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderGallery();
    });

    // 移除单个已激活筛选标签
    els.activeFilterChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear-key]');
      if (!btn) return;
      const key = btn.dataset.clearKey;
      if (key.startsWith('quick:')) {
        state.quickFilters.delete(key.slice(6));
      } else if (key === 'category') {
        state.category = 'all';
        renderCategories();
      } else if (key === 'search') {
        state.search = '';
        els.searchInput.value = '';
        els.searchClearBtn.hidden = true;
      } else if (key === 'region') {
        state.region = 'all';
        els.filterRegion.value = 'all';
      } else if (key === 'taste') {
        state.taste = 'all';
        els.filterTaste.value = 'all';
      } else if (key === 'brewMethod') {
        state.brewMethod = 'all';
        els.filterBrewMethod.value = 'all';
      } else if (key === 'pastryType') {
        state.pastryType = 'all';
        els.filterPastryType.value = 'all';
      } else if (key === 'caffeine') {
        state.caffeine = 'all';
        els.filterCaffeine.value = 'all';
      }
      renderGallery();
    });

    els.resetFiltersBtn.addEventListener('click', resetFilters);
    els.emptyResetBtn.addEventListener('click', resetFilters);
    els.emptySommelierBtn.addEventListener('click', openSommelier);

    // 卡片网格事件委托（图鉴 & 我的茶单共用）
    const handleTeaGridClick = (e) => {
      if (e.target.closest('[data-goto-gallery]')) {
        switchView('gallery');
        return;
      }
      const favBtn = e.target.closest('[data-action="toggle-fav"]');
      if (favBtn) {
        e.stopPropagation();
        toggleFavoriteTea(favBtn.dataset.id);
        return;
      }
      const compareBtn = e.target.closest('[data-action="toggle-compare"]');
      if (compareBtn) {
        e.stopPropagation();
        toggleCompare(compareBtn.dataset.id);
        return;
      }
      const detailBtn = e.target.closest('[data-action="detail"]');
      if (detailBtn) {
        openDetail(detailBtn.dataset.id);
        return;
      }
      const card = e.target.closest('.tea-card');
      if (card) openDetail(card.dataset.teaId);
    };

    els.teaGrid.addEventListener('click', handleTeaGridClick);
    els.myListGrid.addEventListener('click', handleTeaGridClick);

    // 茶点图鉴事件
    els.pastryCategoryBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pastry-cat]');
      if (!btn) return;
      state.pastryCategory = btn.dataset.pastryCat;
      renderPastryView();
    });
    els.pastrySearchInput.addEventListener('input', (e) => {
      state.pastrySearch = e.target.value;
      renderPastryView();
    });
    els.pastrySweetnessFilter.addEventListener('change', (e) => {
      state.pastrySweetness = e.target.value;
      renderPastryView();
    });
    els.pastryTextureFilter.addEventListener('change', (e) => {
      state.pastryTexture = e.target.value;
      renderPastryView();
    });
    els.pastryTempFilter.addEventListener('change', (e) => {
      state.pastryTemp = e.target.value;
      renderPastryView();
    });
    els.resetPastryFiltersBtn.addEventListener('click', () => {
      state.pastryCategory = 'all';
      state.pastrySearch = '';
      state.pastrySweetness = 'all';
      state.pastryTexture = 'all';
      state.pastryTemp = 'all';
      els.pastrySearchInput.value = '';
      els.pastrySweetnessFilter.value = 'all';
      els.pastryTextureFilter.value = 'all';
      els.pastryTempFilter.value = 'all';
      renderPastryView();
    });
    els.pastryGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-detail]');
      if (btn) openDetail(btn.dataset.openDetail);
    });

    // 浮动对比栏
    els.dockItems.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-compare]');
      if (btn) toggleCompare(btn.dataset.removeCompare);
    });
    els.dockClearBtn.addEventListener('click', () => {
      state.compareIds = [];
      if (Storage) Storage.setCompareIds([]);
      renderGallery();
      renderCompareDock();
      showToast('已清空对比列表');
    });
    els.dockGoCompareBtn.addEventListener('click', () => switchView('compare'));

    // 对比视图事件
    els.presetStrip.addEventListener('click', (e) => {
      const card = e.target.closest('[data-preset-id]');
      if (!card) return;
      const preset = PRESETS.find((p) => p.id === card.dataset.presetId);
      if (!preset) return;
      state.compareIds = [...preset.teaIds];
      if (Storage) Storage.setCompareIds(state.compareIds);
      renderCompareView();
      renderCompareDock();
      showToast(`已载入对比组合：${preset.title}`);
    });
    els.pickerCategoryFilter.addEventListener('change', (e) => {
      state.pickerCategory = e.target.value;
      renderCompareView();
    });
    els.pickerPastryFilter.addEventListener('change', (e) => {
      state.pickerPastry = e.target.value;
      renderCompareView();
    });
    els.comparePickerChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-toggle-compare]');
      if (chip) toggleCompare(chip.dataset.toggleCompare);
    });
    els.compareTableShell.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-compare]');
      if (removeBtn) {
        toggleCompare(removeBtn.dataset.removeCompare);
        return;
      }
      const detailBtn = e.target.closest('[data-open-detail]');
      if (detailBtn) openDetail(detailBtn.dataset.openDetail);
    });
    els.compareDiffToggle.addEventListener('change', (e) => {
      state.compareDiffOnly = e.target.checked;
      renderCompareView();
    });
    els.shareCompareBtn.addEventListener('click', () => {
      if (state.compareIds.length === 0) {
        showToast('请先选择至少一款茶品再分享');
        return;
      }
      const url = `${window.location.origin}${window.location.pathname}#compare=${state.compareIds.join(',')}`;
      copyText(url, '🔗 已复制当前茶点对比分享链接');
    });
    els.clearCompareBtn.addEventListener('click', () => {
      state.compareIds = [];
      if (Storage) Storage.setCompareIds([]);
      renderCompareView();
      renderCompareDock();
      showToast('已清空对比台');
    });

    // 我的茶单事件
    els.journalSubtabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-journal-tab]');
      if (!btn) return;
      state.journalTab = btn.dataset.journalTab;
      renderMyListView();
    });
    els.exportMyListBtn.addEventListener('click', () => {
      if (!Storage) return;
      const summary = Storage.exportSummaryText(TEAS);
      copyText(summary, '📋 已复制我的茶单与品茗笔记文本');
    });

    // 详情弹窗事件（包含计时器与品茗笔记）
    els.detailCloseBtn.addEventListener('click', () => closeDetail());
    els.detailPrevBtn.addEventListener('click', () => stepDetail(-1));
    els.detailNextBtn.addEventListener('click', () => stepDetail(1));
    els.detailShareBtn.addEventListener('click', () => {
      if (!state.activeDetailId) return;
      const url = `${window.location.origin}${window.location.pathname}#tea=${encodeURIComponent(state.activeDetailId)}`;
      copyText(url, '🔗 已复制本茶品直达链接');
    });
    els.detailCopyBrewBtn.addEventListener('click', () => {
      const tea = TEAS.find((t) => t.id === state.activeDetailId);
      if (!tea) return;
      const txt = [
        `【${tea.name} · ${tea.category}】`,
        `产地：${tea.origin}`,
        `水温：${tea.waterTemp} | 茶水比：${tea.brewRatio || '1:50'} | 时间：${tea.steepTime}`,
        `推荐器具：${tea.teaware}`,
        `推荐茶点：${tea.pairings.map((p) => p.name).join(' / ')}`
      ].join('\n');
      copyText(txt, '📋 已复制冲泡参数与推荐茶点');
    });

    els.detailModal.addEventListener('click', (e) => {
      if (e.target === els.detailModal) {
        closeDetail();
        return;
      }
      if (e.target.closest('#detailFavBtn')) {
        toggleFavoriteTea(state.activeDetailId);
        return;
      }
      if (e.target.closest('#detailTastedBtn')) {
        toggleTastedTea(state.activeDetailId);
        return;
      }
      if (e.target.closest('#detailCompareBtn')) {
        toggleCompare(state.activeDetailId);
        return;
      }
      const relatedBtn = e.target.closest('[data-open-detail]');
      if (relatedBtn) {
        openDetail(relatedBtn.dataset.openDetail);
        return;
      }

      // 计时器控制
      if (e.target.closest('#brewTimerToggleBtn')) {
        Timer.toggleStartPause();
        return;
      }
      if (e.target.closest('#brewTimerResetBtn')) {
        Timer.reset();
        return;
      }
      if (e.target.closest('#brewTimerNextBtn')) {
        Timer.nextInfusion();
        return;
      }
      if (e.target.closest('#brewTimerMuteBtn')) {
        Timer.toggleMute();
        return;
      }
      const adjustBtn = e.target.closest('[data-timer-adjust]');
      if (adjustBtn) {
        Timer.adjust(Number(adjustBtn.dataset.timerAdjust));
        return;
      }
      const infusionBtn = e.target.closest('[data-timer-infusion]');
      if (infusionBtn) {
        Timer.selectInfusion(Number(infusionBtn.dataset.timerInfusion));
        return;
      }

      // 评分星级 & 笔记保存
      const starBtn = e.target.closest('[data-star]');
      if (starBtn) {
        const rating = Number(starBtn.dataset.star);
        const group = document.getElementById('noteStarGroup');
        if (group) {
          group.dataset.rating = String(rating);
          group.querySelectorAll('[data-star]').forEach((b) => {
            b.classList.toggle('is-filled', Number(b.dataset.star) <= rating);
          });
        }
        return;
      }
      if (e.target.closest('#saveNoteBtn')) {
        if (!Storage || !state.activeDetailId) return;
        const group = document.getElementById('noteStarGroup');
        const input = document.getElementById('personalNoteInput');
        const rating = group ? Number(group.dataset.rating) : 0;
        const text = input ? input.value : '';
        Storage.saveNote(state.activeDetailId, rating, text);
        syncStatsAndBadges();
        renderGallery();
        if (state.view === 'my-list') renderMyListView();
        showToast('📝 品茗笔记已保存到本地');
      }
    });

    // 智能荐茶模态层事件
    els.sommelierCloseBtn.addEventListener('click', closeSommelier);
    els.sommelierModal.addEventListener('click', (e) => {
      if (e.target === els.sommelierModal) {
        closeSommelier();
        return;
      }
      const optBtn = e.target.closest('[data-som-key]');
      if (optBtn) {
        state.sommelier[optBtn.dataset.somKey] = optBtn.dataset.somVal;
        renderSommelierModal();
        return;
      }
      const openBtn = e.target.closest('[data-som-open]');
      if (openBtn) {
        closeSommelier();
        openDetail(openBtn.dataset.somOpen);
        return;
      }
      if (e.target.closest('#somCompareTop3Btn')) {
        const top3Ids = TEAS.map((tea) => ({ tea, score: scoreTeaForSommelier(tea) }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 3)
          .map((x) => x.tea.id);
        state.compareIds = top3Ids;
        if (Storage) Storage.setCompareIds(top3Ids);
        closeSommelier();
        switchView('compare');
        showToast('已将智能推荐的 3 款茶加入对比台');
      }
    });

    // 悬浮迷你计时条
    els.miniTimerOpenBtn.addEventListener('click', () => {
      const st = Timer.getState();
      if (st && st.tea) openDetail(st.tea.id);
    });
    els.miniTimerStopBtn.addEventListener('click', () => {
      Timer.stopCompletely();
    });

    // 返回顶部按钮
    window.addEventListener(
      'scroll',
      () => {
        els.backToTopBtn.hidden = window.scrollY < 420;
      },
      { passive: true }
    );
    els.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 全局键盘快捷键
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape') {
        if (!els.sommelierModal.hidden) {
          closeSommelier();
          return;
        }
        if (state.activeDetailId) {
          closeDetail();
          return;
        }
      }

      if (state.activeDetailId && !isTyping) {
        if (e.key === 'ArrowLeft') stepDetail(-1);
        if (e.key === 'ArrowRight') stepDetail(1);
        return;
      }

      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        if (state.view === 'pastry') {
          els.pastrySearchInput.focus();
        } else {
          if (state.view !== 'gallery') switchView('gallery');
          els.searchInput.focus();
        }
      }
    });

    window.addEventListener('hashchange', applyHashRoute);
  }

  function applyHashRoute() {
    const hash = decodeURIComponent(window.location.hash || '');
    if (hash.startsWith('#tea=')) {
      const id = hash.slice(5);
      if (TEAS.some((t) => t.id === id)) {
        openDetail(id, false);
      }
    } else if (hash.startsWith('#compare=')) {
      const ids = hash
        .slice(9)
        .split(',')
        .map((s) => s.trim())
        .filter((id) => TEAS.some((t) => t.id === id))
        .slice(0, MAX_COMPARE);
      if (ids.length > 0) {
        state.compareIds = ids;
        if (Storage) Storage.setCompareIds(ids);
      }
      if (state.activeDetailId) closeDetail(false);
      switchView('compare', false);
    } else if (hash === '#compare') {
      if (state.activeDetailId) closeDetail(false);
      switchView('compare', false);
    } else if (hash === '#pastry') {
      if (state.activeDetailId) closeDetail(false);
      switchView('pastry', false);
    } else if (hash === '#my-list') {
      if (state.activeDetailId) closeDetail(false);
      switchView('my-list', false);
    } else {
      if (state.activeDetailId) closeDetail(false);
      if (state.view !== 'gallery') switchView('gallery', false);
    }
  }

  function init() {
    populateFilterOptions();
    renderCategories();
    renderGallery();
    renderCompareDock();
    bindEvents();
    applyHashRoute();
  }

  init();
})();
