/** 清茗志 · 茶品、茶点、风味特展与品茗手账 */
(() => {
  'use strict';

  const TEAS = window.TEA_LIBRARY || [];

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
  TEAS.forEach((tea) => {
    if (Array.isArray(tea.pairings)) {
      tea.pairings.forEach((item) => {
        if (item && PASTRY_TYPE_MAP[item.type]) {
          item.type = PASTRY_TYPE_MAP[item.type];
        }
      });
    }
  });
  const TEA_MAP = new Map(TEAS.map((t) => [t.id, t]));
  const getTeaById = (id) => TEA_MAP.get(id);
  const CATEGORIES = window.TEA_CATEGORIES || [];
  const PRESETS = window.COMPARISON_PRESETS || [];
  const Storage = window.TeaStorage;
  const Charts = window.TeaCharts;
  const Timer = window.BrewTimer;
  const TeaTable = window.TeaTable;
  const MAX_COMPARE = 4;

  // 预构建搜索索引（避免每次键入重复拼接茶品字段）
  const SEARCH_INDEX = new Map(
    TEAS.map((tea) => [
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

  function debounce(fn, delay = 120) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  const THEMES = [
    { id: 'celadon', icon: '🌿', label: '青瓷', name: '清晨青瓷', themeColor: '#f6f8f3' },
    { id: 'parchment', icon: '📜', label: '宣纸', name: '宣纸暖茶', themeColor: '#f5efe4' },
    { id: 'night', icon: '🌙', label: '夜读', name: '夜读乌龙', themeColor: '#111815' }
  ];

  const initialCompare = (Storage ? Storage.getCompareIds() : []).filter((id) => TEA_MAP.has(id));

  const state = {
    view: 'gallery',
    viewMode: Storage ? Storage.getViewMode() : 'grid',
    theme: Storage ? Storage.getTheme() : 'celadon',
    spectrumCollapsed: false,
    category: 'all',
    search: '',
    region: 'all',
    taste: 'all',
    brewMethod: 'all',
    pastryType: 'all',
    caffeine: 'all',
    quickFilters: new Set(),
    sort: 'default',

    sharedOnly: false,
    pastryCategory: 'all',
    pastrySearch: '',
    pastrySweetness: 'all',
    pastryTexture: 'all',
    pastryTemp: 'all',
    pastryPrinciple: '',

    compareIds: initialCompare.slice(0, MAX_COMPARE),
    pickerCategory: 'all',
    pickerPastry: 'all',
    compareDiffOnly: false,
    compareSnack: '',

    journalTab: 'favorites',

    sommelier: {
      time: '午后小憩',
      caffeine: '不限',
      flavor: '清鲜花果',
      method: '不限'
    },

    cmdActiveIdx: 0,
    cmdItems: [],
    activeDetailId: null,
    mobileFiltersOpen: false
  };

  const els = {
    themeColorMeta: document.getElementById('themeColorMeta'),
    navGallery: document.getElementById('navGallery'),
    navPastry: document.getElementById('navPastry'),
    navCompare: document.getElementById('navCompare'),
    navMyList: document.getElementById('navMyList'),
    mobileTabBar: document.getElementById('mobileTabBar'),
    mobileCompareBadge: document.getElementById('mobileCompareBadge'),
    mobileMyListBadge: document.getElementById('mobileMyListBadge'),
    brandLink: document.getElementById('brandLink'),
    compareCountBadge: document.getElementById('compareCountBadge'),
    myListCountBadge: document.getElementById('myListCountBadge'),
    openCmdBtn: document.getElementById('openCmdBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    themeLabel: document.getElementById('themeLabel'),

    heroSection: document.getElementById('heroSection'),
    heroExploreBtn: document.getElementById('heroExploreBtn'),
    heroSommelierBtn: document.getElementById('heroSommelierBtn'),
    heroTeaTableBtn: document.getElementById('heroTeaTableBtn'),
    heroRandomBtn: document.getElementById('heroRandomBtn'),
    heroQuizBtn: document.getElementById('heroQuizBtn'),
    statTotalTeas: document.getElementById('statTotalTeas'),
    statTotalRegions: document.getElementById('statTotalRegions'),
    statTotalPairings: document.getElementById('statTotalPairings'),
    statTastedProgress: document.getElementById('statTastedProgress'),

    galleryView: document.getElementById('galleryView'),
    pastryView: document.getElementById('pastryView'),
    compareView: document.getElementById('compareView'),
    myListView: document.getElementById('myListView'),

    liquorSpectrumBar: document.getElementById('liquorSpectrumBar'),
    spectrumHoverLabel: document.getElementById('spectrumHoverLabel'),
    toggleSpectrumBtn: document.getElementById('toggleSpectrumBtn'),
    recentStrip: document.getElementById('recentStrip'),
    recentChips: document.getElementById('recentChips'),

    categoryBar: document.getElementById('categoryBar'),
    categoryDescHint: document.getElementById('categoryDescHint'),
    regionFilterBar: document.getElementById('regionFilterBar'),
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
    pastryPrincipleRow: document.getElementById('pastryPrincipleRow'),
    pastryResultCount: document.getElementById('pastryResultCount'),
    resetPastryFiltersBtn: document.getElementById('resetPastryFiltersBtn'),
    pastryGrid: document.getElementById('pastryGrid'),
    pastryTeaTableBtn: document.getElementById('pastryTeaTableBtn'),
    pastryToGalleryBtn: document.getElementById('pastryToGalleryBtn'),

    presetStrip: document.getElementById('presetStrip'),
    pickerLimitLabel: document.getElementById('pickerLimitLabel'),
    pickerCategoryFilter: document.getElementById('pickerCategoryFilter'),
    pickerPastryFilter: document.getElementById('pickerPastryFilter'),
    comparePickerChips: document.getElementById('comparePickerChips'),
    compareRadarSlot: document.getElementById('compareRadarSlot'),
    compareTableShell: document.getElementById('compareTableShell'),
    compareDiffToggle: document.getElementById('compareDiffToggle'),
    copyCompareSummaryBtn: document.getElementById('copyCompareSummaryBtn'),
    shareCompareBtn: document.getElementById('shareCompareBtn'),
    clearCompareBtn: document.getElementById('clearCompareBtn'),
    backToGalleryBtn: document.getElementById('backToGalleryBtn'),

    journalStatsCard: document.getElementById('journalStatsCard'),
    journalSubtabs: document.getElementById('journalSubtabs'),
    myListGrid: document.getElementById('myListGrid'),
    myListQuizBtn: document.getElementById('myListQuizBtn'),
    exportMyListBtn: document.getElementById('exportMyListBtn'),
    exportBackupBtn: document.getElementById('exportBackupBtn'),
    importBackupBtn: document.getElementById('importBackupBtn'),
    importBackupInput: document.getElementById('importBackupInput'),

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
    detailDialog: document.getElementById('detailDialog'),
    detailTopbar: document.getElementById('detailTopbar'),
    detailSheetHandle: document.getElementById('detailSheetHandle'),
    detailHomeBtn: document.getElementById('detailHomeBtn'),
    detailModalBody: document.getElementById('detailModalBody'),
    detailCloseBtn: document.getElementById('detailCloseBtn'),
    detailPrevBtn: document.getElementById('detailPrevBtn'),
    detailNextBtn: document.getElementById('detailNextBtn'),
    detailShareBtn: document.getElementById('detailShareBtn'),
    detailCopyBrewBtn: document.getElementById('detailCopyBrewBtn'),

    sommelierModal: document.getElementById('sommelierModal'),
    sommelierModalBody: document.getElementById('sommelierModalBody'),
    sommelierCloseBtn: document.getElementById('sommelierCloseBtn'),

    teaTableModal: document.getElementById('teaTableModal'),
    teaTableModalBody: document.getElementById('teaTableModalBody'),
    teaTableCloseBtn: document.getElementById('teaTableCloseBtn'),

    quizModal: document.getElementById('quizModal'),
    quizModalBody: document.getElementById('quizModalBody'),
    quizCloseBtn: document.getElementById('quizCloseBtn'),

    cmdPaletteModal: document.getElementById('cmdPaletteModal'),
    cmdInput: document.getElementById('cmdInput'),
    cmdResults: document.getElementById('cmdResults'),
    cmdCloseBtn: document.getElementById('cmdCloseBtn'),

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
      // fallback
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
      showToast('复制失败，请手动复制');
    }
    document.body.removeChild(ta);
  }

  function uniqueValues(extractor) {
    const set = new Set();
    TEAS.forEach((tea) => {
      const val = extractor(tea);
      if (Array.isArray(val)) val.forEach((item) => item && set.add(item));
      else if (val) set.add(val);
    });
    return Array.from(set);
  }

  function renderLiquorCup(tea, sizeClass = '') {
    return Charts.renderLiquorCup(tea, sizeClass);
  }

  /* ===================== 主题系统 ===================== */
  function applyTheme(themeId, announce = false) {
    const t = THEMES.find((x) => x.id === themeId) || THEMES[0];
    state.theme = t.id;
    document.documentElement.setAttribute('data-theme', t.id);
    if (els.themeColorMeta && t.themeColor) {
      els.themeColorMeta.setAttribute('content', t.themeColor);
    }
    if (els.themeIcon) els.themeIcon.textContent = t.icon;
    if (els.themeLabel) els.themeLabel.textContent = t.label;
    if (Storage) Storage.setTheme(t.id);
    if (announce) showToast(`${t.icon} 已切换至「${t.name}」主题`);
  }

  function cycleTheme() {
    const idx = THEMES.findIndex((x) => x.id === state.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id, true);
  }

  /* ===================== 茶汤光谱墙 & 最近浏览 ===================== */
  function hexToLuminance(hex) {
    const clean = String(hex || '#cccccc').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function renderLiquorSpectrum() {
    if (!els.liquorSpectrumBar) return;
    const sorted = [...TEAS].sort((a, b) => hexToLuminance(b.liquorColor) - hexToLuminance(a.liquorColor));
    els.liquorSpectrumBar.innerHTML = sorted
      .map(
        (tea) => `
        <button
          type="button"
          class="spectrum-swatch"
          style="background:${tea.liquorColor};"
          data-spectrum-id="${escapeHtml(tea.id)}"
          data-spectrum-label="${escapeHtml(tea.name)} · ${escapeHtml(tea.liquorName)}（${escapeHtml(tea.category)}）"
          title="${escapeHtml(tea.name)} · ${escapeHtml(tea.liquorName)}"
          aria-label="查看 ${escapeHtml(tea.name)}，汤色${escapeHtml(tea.liquorName)}"
        ></button>
      `
      )
      .join('');
  }

  function renderRecentStrip() {
    if (!els.recentStrip || !Storage) return;
    const recentTeas = Storage.getRecentIds()
      .map((id) => TEAS.find((t) => t.id === id))
      .filter(Boolean);
    els.recentStrip.hidden = recentTeas.length === 0;
    if (recentTeas.length === 0) return;

    els.recentChips.innerHTML = recentTeas
      .map(
        (t) => `
        <button type="button" class="picker-chip" data-recent-open="${escapeHtml(t.id)}">
          <span class="mini-dot" style="background:${t.liquorColor}"></span>
          <span>${escapeHtml(t.name)}</span>
        </button>
      `
      )
      .join('');
  }

  function syncStatsAndBadges() {
    const totalPairings = TEAS.reduce((acc, t) => acc + t.pairings.length, 0);
    const totalRegions = uniqueValues((t) => t.region).length;
    els.statTotalTeas.textContent = `${TEAS.length} 款`;
    if (els.statTotalRegions) els.statTotalRegions.textContent = `${totalRegions} 个地区`;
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
    if (els.mobileMyListBadge) {
      els.mobileMyListBadge.textContent = String(savedTotal);
      els.mobileMyListBadge.hidden = savedTotal === 0;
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
    const terms = state.search.toLowerCase().split(/\s+/).filter(Boolean);

    const filtered = TEAS.filter((tea) => {
      if (state.category !== 'all' && tea.category !== state.category) return false;
      if (state.region !== 'all' && tea.region !== state.region) return false;
      if (state.taste !== 'all' && !tea.tasteProfile.includes(state.taste)) return false;
      if (state.brewMethod !== 'all' && tea.brewMethod !== state.brewMethod) return false;
      if (state.caffeine !== 'all' && tea.caffeine !== state.caffeine) return false;
      if (state.pastryType !== 'all' && !tea.pairings.some((p) => p.type === state.pastryType)) {
        return false;
      }

      if (state.quickFilters.has('new') && !tea.exhibition) return false;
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

      if (terms.length) {
        const haystack = SEARCH_INDEX.get(tea.id) || '';
        if (!terms.every((term) => haystack.includes(term))) return false;
      }

      return true;
    });

    if (state.sort === 'temp-asc') filtered.sort((a, b) => a.tempValue - b.tempValue);
    else if (state.sort === 'temp-desc') filtered.sort((a, b) => b.tempValue - a.tempValue);
    else if (state.sort === 'infusions-desc') filtered.sort((a, b) => (b.infusions || 1) - (a.infusions || 1));
    else if (state.sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));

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

  function renderRegionBar() {
    if (!els.regionFilterBar) return;
    const regions = uniqueValues((t) => t.region);
    const items = ['all', ...regions];
    els.regionFilterBar.innerHTML = items
      .map((reg) => {
        const count = reg === 'all' ? TEAS.length : TEAS.filter((t) => t.region === reg).length;
        const active = state.region === reg ? 'is-active' : '';
        return `
          <button type="button" class="region-pill ${active}" data-region-pill="${escapeHtml(reg)}" aria-pressed="${state.region === reg}">
            <span>${reg === 'all' ? '全部产区' : escapeHtml(reg)}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  const QUICK_LABELS = {
    new: '新入馆',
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
              ${tea.tasteProfile.map((t) => `<button type="button" class="taste-tag taste-tag-btn" data-filter-taste="${escapeHtml(t)}" title="按「${escapeHtml(t)}」风味筛选">${escapeHtml(t)}</button>`).join('')}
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
          ${tea.tasteProfile.map((t) => `<button type="button" class="taste-tag taste-tag-btn" data-filter-taste="${escapeHtml(t)}" title="按「${escapeHtml(t)}」风味筛选">${escapeHtml(t)}</button>`).join('')}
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

        <div class="tea-card-actions has-timer-action">
          <button type="button" class="card-btn card-btn-detail" data-action="detail" data-id="${escapeHtml(tea.id)}">
            详情与搭配
          </button>
          <button
            type="button"
            class="card-btn card-btn-timer"
            data-action="timer"
            data-id="${escapeHtml(tea.id)}"
            title="直达冲泡计时器"
          >
            ⏱ 计时
          </button>
          <button
            type="button"
            class="card-btn card-btn-compare ${isCompared ? 'is-selected' : ''}"
            data-action="toggle-compare"
            data-id="${escapeHtml(tea.id)}"
            aria-pressed="${isCompared}"
          >
            ${isCompared ? '✓ 已对比' : '+ 对比'}
          </button>
        </div>
      </article>
    `;
  }

  const exhibits = window.TEA_EXHIBITIONS;
  const exhibitRow = document.getElementById('exhibitRow');
  const exhibitPanel = document.getElementById('exhibitPanel');

  function renderExhibitions() {
    exhibitRow.innerHTML = exhibits.map((exhibit, i) => `
      <button type="button" class="exhibit" data-exhibit="${exhibit.id}" aria-expanded="false"
        aria-controls="exhibitPanel" style="--x:${i % 3 * 50}%;--y:${i < 3 ? 0 : 100}%">
        <span class="exhibit-art" aria-hidden="true"></span>
        <span class="exhibit-name">${exhibit.title}</span>
        <span class="exhibit-number">0${i + 1}</span>
      </button>`).join('');

    exhibitRow.addEventListener('click', (e) => {
      const button = e.target.closest('[data-exhibit]');
      if (!button) return;
      const exhibit = exhibits.find((item) => item.id === button.dataset.exhibit);
      const opening = button.getAttribute('aria-expanded') !== 'true';
      exhibitRow.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-expanded', String(opening && btn === button));
      });
      exhibitPanel.hidden = !opening;
      if (!opening) return;
      exhibitPanel.dataset.id = exhibit.id;
      exhibitPanel.innerHTML = `
        <div class="exhibit-head">
          <div><strong>${exhibit.title}</strong>　${exhibit.note}</div>
          <div class="exhibit-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-tour-compare>对比四款代表茶</button>
            <button type="button" class="btn btn-primary btn-sm" data-tour-table>定制「${exhibit.scene}」</button>
          </div>
        </div>
        <div class="exhibit-teas">${exhibit.teaIds.map(id => {
          const tea = getTeaById(id);
          return `<button type="button" data-tour-tea="${id}">
            ${renderLiquorCup(tea, 'sm')}
            <span><strong>${tea.name}</strong><small>配 ${tea.pairings[0].name}</small></span>
          </button>`;
        }).join('')}</div>`;
      exhibitPanel.scrollIntoView({ block: 'nearest' });
    });
    exhibitPanel.addEventListener('click', (e) => {
      const tea = e.target.closest('[data-tour-tea]');
      const id = exhibitPanel.dataset.id;
      if (tea) openDetail(tea.dataset.tourTea);
      if (e.target.closest('[data-tour-table]')) {
        TeaTable.setScene(id);
        openTeaTable();
      }
      if (e.target.closest('[data-tour-compare]')) {
        state.compareIds = [...PRESETS.find((p) => p.id === id).teaIds];
        if (Storage) Storage.setCompareIds(state.compareIds);
        switchView('compare');
      }
    });
    document.getElementById('allNewBtn').addEventListener('click', () => {
      resetFilters();
      state.quickFilters.add('new');
      renderGallery();
      document.getElementById('filterPanel').scrollIntoView({ block: 'start' });
    });
  }

  // 按筛选结果保留页码，操作收藏或切换布局时无需从第一页重新浏览。
  function createPager(prefix, render) {
    const nav = document.getElementById(prefix + 'Pages');
    const grid = document.getElementById(prefix + 'Grid');
    const size = 18;
    let page = 1;
    let previous = [];
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page]');
      if (!btn) return;
      page = Number(btn.dataset.page);
      render();
      grid.focus({ preventScroll: true });
      grid.scrollIntoView({ block: 'start' });
    });
    return (items) => {
      if (previous.length !== items.length || previous.some((item, i) => item !== items[i])) page = 1;
      previous = items;
      const total = Math.ceil(items.length / size);
      nav.hidden = total <= 1;
      nav.innerHTML = total <= 1 ? '' : `
        <button type="button" class="btn btn-secondary btn-sm" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''}>上一页</button>
        <span>第 ${page} / ${total} 页</span>
        <button type="button" class="btn btn-secondary btn-sm" data-page="${page + 1}" ${page === total ? 'disabled' : ''}>下一页</button>`;
      return items.slice((page - 1) * size, page * size);
    };
  }
  const teaPage = createPager('tea', renderGallery);
  const pastryPage = createPager('pastry', renderPastryView);

  function renderGallery() {
    const teas = getFilteredTeas();
    const visible = teaPage(teas);
    els.resultCount.textContent = String(teas.length);
    renderActiveFilterChips();
    renderRecentStrip();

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
    els.teaGrid.innerHTML = visible.map((tea) => renderTeaCardHtml(tea, isList)).join('');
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
            teas: []
          });
        }
        map.get(key).teas.push({ tea, principle: p.principle, reason: p.reason });
      });
    });
    return Array.from(map.values()).map((p) => ({
      ...p,
      searchText: [p.name, p.type, p.flavorTag, ...p.teas.flatMap(({tea, principle, reason}) =>
        [tea.name, tea.enName, tea.category, principle, reason])].join(' ').toLowerCase()
    })).sort((a, b) => b.teas.length - a.teas.length);
  }

  const PASTRY_CATALOG = buildPastryCatalog();

  const sharedOnly = document.getElementById('sharedOnly');
  document.getElementById('pastryTotal').textContent = PASTRY_CATALOG.length;

  function resetPastryFilters(search = '') {
    state.sharedOnly = false;
    state.pastryCategory = 'all';
    state.pastryPrinciple = '';
    state.pastrySearch = els.pastrySearchInput.value = search;
    state.pastrySweetness = els.pastrySweetnessFilter.value = 'all';
    state.pastryTexture = els.pastryTextureFilter.value = 'all';
    state.pastryTemp = els.pastryTempFilter.value = 'all';
    els.pastryCategoryBar.scrollLeft = 0;
  }

  function renderPastryView() {
    sharedOnly.classList.toggle('is-active', state.sharedOnly);
    sharedOnly.setAttribute('aria-pressed', String(state.sharedOnly));
    const types = ['all', ...uniqueValues((t) => t.pairings.map((p) => p.type))];
    els.pastryCategoryBar.innerHTML = types
      .map((type) => {
        const count =
          type === 'all'
            ? PASTRY_CATALOG.length
            : PASTRY_CATALOG.filter((p) => p.type === type).length;
        const active = state.pastryCategory === type ? 'is-active' : '';
        return `
          <button type="button" class="category-pill ${active}" role="tab" aria-selected="${state.pastryCategory === type}" data-pastry-cat="${escapeHtml(type)}">
            <span>${type === 'all' ? '全部茶点' : escapeHtml(type)}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join('');

    const q = state.pastrySearch.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const list = PASTRY_CATALOG.filter((p) => {
      if (state.sharedOnly && p.teas.length < 2) return false;
      if (state.pastryCategory !== 'all' && p.type !== state.pastryCategory) return false;
      if (state.pastrySweetness !== 'all' && p.sweetness !== state.pastrySweetness) return false;
      if (state.pastryTexture !== 'all' && p.texture !== state.pastryTexture) return false;
      if (state.pastryTemp !== 'all' && p.temp !== state.pastryTemp) return false;
      if (state.pastryPrinciple && !p.teas.some(x => x.principle.includes(state.pastryPrinciple))) return false;
      return terms.every(term => p.searchText.includes(term));
    });
    const visible = pastryPage(list);

    if (els.pastryPrincipleRow) {
      els.pastryPrincipleRow.querySelectorAll('[data-pastry-principle]').forEach((btn) => {
        btn.classList.toggle('is-active', state.pastryPrinciple === btn.dataset.pastryPrinciple);
      });
    }

    const hasFilters =
      state.sharedOnly ||
      state.pastryCategory !== 'all' ||
      state.pastrySweetness !== 'all' ||
      state.pastryTexture !== 'all' ||
      state.pastryTemp !== 'all' ||
      Boolean(state.pastryPrinciple) ||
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

    els.pastryGrid.innerHTML = visible
      .map(
        (p) => `
        <article class="pastry-card">
          <div class="pastry-card-top">
            <span class="pastry-type-badge">${escapeHtml(p.type)}</span>
            <span class="pairing-principle">${p.teas.length} 款配茶</span>
          </div>
          <h3 class="pastry-card-title">${escapeHtml(p.name)}</h3>
          <div class="pastry-attr-row">
            <span class="pastry-attr-pill">风味：${escapeHtml(p.flavorTag)}</span>
            <span class="pastry-attr-pill">甜度：${escapeHtml(p.sweetness)}</span>
            <span class="pastry-attr-pill">质地：${escapeHtml(p.texture)}</span>
            <span class="pastry-attr-pill">${escapeHtml(p.temp)}</span>
          </div>
          <div class="pastry-reason">
            ${p.teas.map(({tea, principle, reason}) => `
              <p><strong>${escapeHtml(tea.name)}</strong> · ${escapeHtml(principle)}<br>${escapeHtml(reason)}</p>
            `).join('')}
          </div>
          <div class="pastry-paired-teas">
            <div class="pastry-paired-head">
              <span class="pastry-paired-label">查看茶品</span>
              ${
                p.teas.length >= 2
                  ? `<button type="button" class="pastry-compare-btn" data-snack="${escapeHtml(p.name)}" data-pastry-compare="${escapeHtml(
                      p.teas
                        .slice(0, MAX_COMPARE)
                        .map((x) => x.tea.id)
                        .join(',')
                    )}">对比这 ${Math.min(p.teas.length, MAX_COMPARE)} 款茶 →</button>`
                  : ''
              }
            </div>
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
    els.compareCountBadge.hidden = count === 0;
    els.compareCountBadge.textContent = String(count);
    if (els.mobileCompareBadge) {
      els.mobileCompareBadge.textContent = String(count);
      els.mobileCompareBadge.hidden = count === 0;
    }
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

  const compareSnacks = document.getElementById('compareSnacks');
  const presetTools = document.getElementById('presetTools');
  const pickerTools = document.getElementById('pickerTools');

  function currentPairing(tea) {
    return tea.pairings.find(p => p.name === state.compareSnack) || tea.pairings[0];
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

    const shared = selectedTeas.length < 2 ? [] : selectedTeas[0].pairings
      .map(p => p.name)
      .filter(name => selectedTeas.every(t => t.pairings.some(p => p.name === name)));
    if (!shared.includes(state.compareSnack)) state.compareSnack = '';
    compareSnacks.hidden = !shared.length;
    compareSnacks.innerHTML = '<strong>同点配茶</strong>' + ['', ...shared].map(name => `
      <button type="button" class="quick-pill ${name === state.compareSnack ? 'is-active' : ''}"
        aria-pressed="${name === state.compareSnack}" data-compare-snack="${escapeHtml(name)}">${escapeHtml(name || '各自主推')}</button>
    `).join('');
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
        const primary = currentPairing(tea);
        const others = tea.pairings.filter(p => p !== primary);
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
      .map((tea) => `<td>${escapeHtml(currentPairing(tea).reason)}</td>`)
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
            <tr class="compare-highlight-row ${rowDiffClass(isSame((t) => currentPairing(t).name))}">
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
    const user = Storage
      ? Storage.getAll()
      : { favorites: [], tasted: [], notes: {}, quizBestScore: 0 };
    const tastedCount = user.tasted.length;
    const pct = Math.round((tastedCount / Math.max(1, TEAS.length)) * 100);
    const rank = Storage
      ? Storage.getRankInfo(TEAS.length)
      : { title: '初入茶门', icon: '🌱', nextHint: '' };

    const catPills = CATEGORIES.filter((c) => c.id !== 'all')
      .map((cat) => {
        const total = TEAS.filter((t) => t.category === cat.id).length;
        const done = TEAS.filter((t) => t.category === cat.id && user.tasted.includes(t.id)).length;
        return `<div class="journal-cat-pill"><span>${escapeHtml(cat.label)}</span><strong>${done}/${total}</strong></div>`;
      })
      .join('');

    els.journalStatsCard.innerHTML = `
      <div class="journal-progress-top">
        <div>
          <span class="sommelier-match" style="margin-right:8px;">${rank.icon} ${rank.title}</span>
          <strong style="font-family:var(--font-serif);font-size:18px;">全球茶文化品鉴进度</strong>
          <span style="margin-left:10px;font-size:13px;color:var(--ink-secondary);">收藏 ${user.favorites.length} 款 · 笔记 ${Object.keys(user.notes).length} 篇 · 识香最高 ${user.quizBestScore || 0}/5</span>
        </div>
        <strong style="color:var(--brand);font-size:16px;">${tastedCount} / ${TEAS.length} 款（${pct}%）</strong>
      </div>
      <div class="journal-progress-bar">
        <div class="journal-progress-fill" style="width:${pct}%"></div>
      </div>
      <div style="font-size:12.5px;color:var(--ink-muted);">${escapeHtml(rank.nextHint)}</div>
      <div class="journal-cat-grid">${catPills}</div>
    `;

    els.journalSubtabs.querySelectorAll('[data-journal-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.journalTab === state.journalTab);
    });

    let list = [];
    if (state.journalTab === 'favorites') list = TEAS.filter((t) => user.favorites.includes(t.id));
    else if (state.journalTab === 'tasted') list = TEAS.filter((t) => user.tasted.includes(t.id));
    else list = TEAS.filter((t) => Boolean(user.notes[t.id]));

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

    return score;
  }

  function recommendTeas() {
    return TEAS.filter(tea => state.sommelier.caffeine !== '无咖啡因' || tea.caffeine === '无')
      .map(tea => ({ tea, score: scoreTeaForSommelier(tea) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }

  function renderSommelierModal() {
    const questions = [
      { key: 'time', title: '1. 现在是哪个饮茶时段？', options: ['晨起提神', '午后小憩', '餐后解腻', '晚间安神'] },
      { key: 'caffeine', title: '2. 咖啡因接受度？', options: ['不限', '无咖啡因', '温和低因', '提神浓郁'] },
      { key: 'flavor', title: '3. 此刻想喝什么风格？', options: ['清鲜花果', '甘甜温润', '焙火醇厚', '香料薄荷'] },
      { key: 'method', title: '4. 偏好的冲泡方式？', options: ['不限', '简单杯泡', '功夫慢品', '暖意煮茶', '冰爽冷泡'] }
    ];

    const top3 = recommendTeas();

    els.sommelierModalBody.innerHTML = `
      <p class="sommelier-intro">选择你当下的饮茶心境，系统将实时从 ${TEAS.length} 款全球名茶中匹配最契合的 3 盏茶席与对应茶点。</p>
      ${questions
        .map(
          (q) => `
          <div class="sommelier-q">
            <h3 class="sommelier-q-title">${q.title}</h3>
            <div class="sommelier-options">
              ${q.options
                .map(
                  (opt) => `
                  <button type="button" class="sommelier-opt ${state.sommelier[q.key] === opt ? 'is-selected' : ''}" data-som-key="${q.key}" data-som-val="${opt}">${opt}</button>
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
                      <span class="sommelier-match">契合度 ${Math.round(score / 150 * 100)}%</span>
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

  function syncBodyModalLock() {
    const anyOpen =
      !els.detailModal.hidden ||
      !els.sommelierModal.hidden ||
      !els.teaTableModal.hidden ||
      !els.quizModal.hidden ||
      !els.cmdPaletteModal.hidden;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function closeAllModals(updateHash = false) {
    if (state.activeDetailId || !els.detailModal.hidden) {
      closeDetail(updateHash, false);
    }
    if (!els.sommelierModal.hidden) els.sommelierModal.hidden = true;
    if (!els.teaTableModal.hidden) els.teaTableModal.hidden = true;
    if (!els.quizModal.hidden) els.quizModal.hidden = true;
    if (!els.cmdPaletteModal.hidden) els.cmdPaletteModal.hidden = true;
    syncBodyModalLock();
  }

  function openSommelier() {
    renderSommelierModal();
    els.sommelierModal.hidden = false;
    syncBodyModalLock();
  }
  function closeSommelier() {
    els.sommelierModal.hidden = true;
    syncBodyModalLock();
  }

  /* ===================== 定制茶席 & 识香测验 ===================== */
  function openTeaTable() {
    els.teaTableModalBody.innerHTML = TeaTable.renderBuilderHtml(TEAS);
    els.teaTableModal.hidden = false;
    syncBodyModalLock();
  }
  function closeTeaTable() {
    els.teaTableModal.hidden = true;
    syncBodyModalLock();
  }

  function openQuiz() {
    TeaTable.startQuiz(TEAS);
    els.quizModalBody.innerHTML = TeaTable.renderQuizHtml();
    els.quizModal.hidden = false;
    syncBodyModalLock();
  }
  function closeQuiz() {
    els.quizModal.hidden = true;
    syncBodyModalLock();
  }

  /* ===================== 全局命令面板 (⌘K / Ctrl+K) ===================== */
  function renderCmdResults(query) {
    const q = String(query || '').trim().toLowerCase();
    const items = [];

    // 快捷动作
    const actions = [
      { type: 'action', id: 'sommelier', title: '✨ 打开今日智能荐茶向导', sub: '4 步匹配最适合此刻的 3 款茶' },
      { type: 'action', id: 'tea-table', title: '🫖 打开定制茶席方案生成器', sub: '按场景与人数自动生成主副茶与点心单' },
      { type: 'action', id: 'quiz', title: '🎯 开始茶道识香小测验', sub: '5 题随机挑战解锁茶艺进阶徽章' },
      { type: 'action', id: 'theme', title: '🎨 切换茶室视觉主题', sub: '清晨青瓷 / 宣纸暖茶 / 夜读乌龙' }
    ].filter((a) => !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q));

    const matchedTeas = TEAS.filter((t) => {
      if (!q) return false;
      return `${t.name} ${t.enName} ${t.category} ${t.region} ${t.origin} ${t.aroma} ${t.tasteProfile.join(' ')}`
        .toLowerCase()
        .includes(q);
    }).slice(0, 7);

    const matchedPastries = PASTRY_CATALOG.filter((p) => {
      if (!q) return false;
      return p.searchText.includes(q);
    }).slice(0, 5);

    const matchedRegions = uniqueValues((t) => t.region)
      .filter((reg) => q && reg.toLowerCase().includes(q))
      .slice(0, 4);

    const matchedQuick = Object.entries(QUICK_LABELS)
      .filter(([, label]) => q && label.toLowerCase().includes(q))
      .slice(0, 3);

    const htmlParts = [];
    if (matchedTeas.length > 0) {
      htmlParts.push('<div class="cmd-group-title">匹配茶品</div>');
      matchedTeas.forEach((t) => {
        const idx = items.length;
        items.push({ type: 'tea', id: t.id });
        htmlParts.push(`
          <button type="button" class="cmd-item ${idx === state.cmdActiveIdx ? 'is-active' : ''}" data-cmd-idx="${idx}">
            <span style="display:inline-flex;align-items:center;gap:8px;">
              <span class="mini-dot" style="background:${t.liquorColor}"></span>
              <strong>${escapeHtml(t.name)}</strong>
              <span class="cmd-item-sub">${escapeHtml(t.category)} · ${escapeHtml(t.region)}</span>
            </span>
            <span class="cmd-item-sub">${escapeHtml(t.waterTemp)}</span>
          </button>
        `);
      });
    }

    if (matchedPastries.length > 0) {
      htmlParts.push('<div class="cmd-group-title">匹配茶点（点击进入茶点图鉴）</div>');
      matchedPastries.forEach((p) => {
        const idx = items.length;
        items.push({ type: 'pastry', name: p.name });
        htmlParts.push(`
          <button type="button" class="cmd-item ${idx === state.cmdActiveIdx ? 'is-active' : ''}" data-cmd-idx="${idx}">
            <span><strong>${escapeHtml(p.name)}</strong> <span class="cmd-item-sub">${escapeHtml(p.type)}</span></span>
            <span class="cmd-item-sub">配 ${escapeHtml(p.teas[0].tea.name)}</span>
          </button>
        `);
      });
    }

    if (matchedRegions.length > 0) {
      htmlParts.push('<div class="cmd-group-title">产区直达</div>');
      matchedRegions.forEach((reg) => {
        const idx = items.length;
        const count = TEAS.filter((t) => t.region === reg).length;
        items.push({ type: 'region', region: reg });
        htmlParts.push(`
          <button type="button" class="cmd-item ${idx === state.cmdActiveIdx ? 'is-active' : ''}" data-cmd-idx="${idx}">
            <span>🌍 <strong>${escapeHtml(reg)}</strong> 产区茶品</span>
            <span class="cmd-item-sub">共 ${count} 款</span>
          </button>
        `);
      });
    }

    if (matchedQuick.length > 0) {
      htmlParts.push('<div class="cmd-group-title">快捷筛选</div>');
      matchedQuick.forEach(([key, label]) => {
        const idx = items.length;
        items.push({ type: 'quick', key, label });
        htmlParts.push(`
          <button type="button" class="cmd-item ${idx === state.cmdActiveIdx ? 'is-active' : ''}" data-cmd-idx="${idx}">
            <span>⚡ 开启「<strong>${escapeHtml(label)}</strong>」筛选</span>
            <span class="cmd-item-sub">茶叶图鉴</span>
          </button>
        `);
      });
    }

    if (actions.length > 0) {
      htmlParts.push('<div class="cmd-group-title">快捷功能</div>');
      actions.forEach((a) => {
        const idx = items.length;
        items.push(a);
        htmlParts.push(`
          <button type="button" class="cmd-item ${idx === state.cmdActiveIdx ? 'is-active' : ''}" data-cmd-idx="${idx}">
            <span>${a.title}</span>
            <span class="cmd-item-sub">${a.sub}</span>
          </button>
        `);
      });
    }

    if (items.length === 0) {
      htmlParts.push('<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:13.5px;">未找到相关茶品、茶点或功能</div>');
    }

    state.cmdItems = items;
    if (state.cmdActiveIdx >= items.length) state.cmdActiveIdx = 0;
    els.cmdResults.innerHTML = htmlParts.join('');
  }

  function executeCmdItem(item) {
    if (!item) return;
    closeCmdPalette();
    if (item.type === 'tea') {
      openDetail(item.id);
    } else if (item.type === 'pastry') {
      resetPastryFilters(item.name);
      switchView('pastry');
    } else if (item.type === 'region') {
      state.region = item.region;
      els.filterRegion.value = item.region;
      renderRegionBar();
      switchView('gallery');
      showToast(`🌍 已筛选「${item.region}」产区茶品`);
    } else if (item.type === 'quick') {
      state.quickFilters.add(item.key);
      switchView('gallery');
      showToast(`⚡ 已开启「${item.label}」快捷筛选`);
    } else if (item.type === 'action') {
      if (item.id === 'sommelier') openSommelier();
      else if (item.id === 'tea-table') openTeaTable();
      else if (item.id === 'quiz') openQuiz();
      else if (item.id === 'theme') cycleTheme();
    }
  }

  function openCmdPalette() {
    state.cmdActiveIdx = 0;
    els.cmdInput.value = '';
    renderCmdResults('');
    els.cmdPaletteModal.hidden = false;
    syncBodyModalLock();
    setTimeout(() => els.cmdInput.focus(), 20);
  }

  function closeCmdPalette() {
    els.cmdPaletteModal.hidden = true;
    syncBodyModalLock();
  }

  /* ===================== 详情弹窗 ===================== */
  let lastFocusedEl = null;

  function openDetail(teaId, historyMode = 'push', scrollTargetId = '') {
    const tea = getTeaById(teaId);
    if (!tea) return;

    const wasClosed = els.detailModal.hidden;
    if (wasClosed) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    state.activeDetailId = teaId;
    if (Storage) {
      Storage.pushRecent(teaId);
      renderRecentStrip();
    }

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

      <nav class="detail-jump-bar" aria-label="详情章节快捷跳转">
        <button type="button" class="detail-jump-pill" data-detail-jump="detailSecFlavor">风味图谱</button>
        <button type="button" class="detail-jump-pill" data-detail-jump="detailSecBrew">冲泡计时</button>
        <button type="button" class="detail-jump-pill" data-detail-jump="detailSecPairings">推荐茶点 (${tea.pairings.length})</button>
        <button type="button" class="detail-jump-pill" data-detail-jump="detailSecNotes">品茗手账</button>
        <button type="button" class="detail-jump-pill" data-detail-jump="detailSecRelated">相似探索</button>
      </nav>

      ${tea.story ? `<blockquote class="story-quote"><strong>${tea.exhibition ? '对饮笔记' : '风土小记'}：</strong>${escapeHtml(tea.story)}</blockquote>` : ''}

      <section class="detail-section" id="detailSecFlavor">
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

      <section class="detail-section" id="detailSecBrew">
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

        ${TeaTable.renderBrewCalcWidget(tea, 150)}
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

      <section class="detail-section" id="detailSecPairings">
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
                <button type="button" class="pairing-jump-btn" data-jump-pastry="${escapeHtml(p.name)}">在茶点图鉴中查看 →</button>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="detail-section" id="detailSecNotes">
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

      <section class="detail-section" id="detailSecRelated" style="margin-bottom:0;">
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
    if (els.detailDialog) {
      els.detailDialog.style.transform = '';
      els.detailDialog.style.transition = '';
    }
    syncBodyModalLock();
    els.detailModalBody.scrollTop = 0;

    Timer.bindTea(tea);

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        const targetEl = document.getElementById(scrollTargetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    if (historyMode) {
      const targetHash = `#tea=${encodeURIComponent(teaId)}`;
      if (historyMode === 'push' && wasClosed) {
        history.pushState({ view: state.view, teaId }, '', targetHash);
      } else {
        history.replaceState({ view: state.view, teaId }, '', targetHash);
      }
    }
  }

  function closeDetail(updateHash = true, returnHome = false) {
    state.activeDetailId = null;
    els.detailModal.hidden = true;
    if (els.detailDialog) {
      els.detailDialog.style.transform = '';
      els.detailDialog.style.transition = '';
    }
    syncBodyModalLock();
    Timer.refreshVisibility();

    if (returnHome) {
      switchView('gallery', updateHash);
      return;
    }

    if (updateHash) {
      history.replaceState({ view: state.view }, '', `#${state.view}`);
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try {
        lastFocusedEl.focus({ preventScroll: true });
      } catch {
        // ignore
      }
      lastFocusedEl = null;
    }
  }

  function stepDetail(delta) {
    if (!state.activeDetailId) return;
    const list = getFilteredTeas();
    const pool = list.length > 0 ? list : TEAS;
    const idx = pool.findIndex((t) => t.id === state.activeDetailId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
    openDetail(pool[nextIdx].id, 'replace');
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
    closeAllModals(false);
    state.view = targetView;
    els.navGallery.classList.toggle('is-active', targetView === 'gallery');
    els.navPastry.classList.toggle('is-active', targetView === 'pastry');
    els.navCompare.classList.toggle('is-active', targetView === 'compare');
    els.navMyList.classList.toggle('is-active', targetView === 'my-list');

    if (els.mobileTabBar) {
      els.mobileTabBar.querySelectorAll('[data-mobile-view]').forEach((btn) => {
        const active = btn.dataset.mobileView === targetView;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'page' : 'false');
      });
    }

    els.heroSection.hidden = targetView !== 'gallery';
    els.galleryView.hidden = targetView !== 'gallery';
    els.pastryView.hidden = targetView !== 'pastry';
    els.compareView.hidden = targetView !== 'compare';
    els.myListView.hidden = targetView !== 'my-list';

    if (targetView === 'gallery') renderGallery();
    else if (targetView === 'pastry') renderPastryView();
    else if (targetView === 'compare') {
      presetTools.open = !state.compareIds.length;
      pickerTools.open = state.compareIds.length === 1;
      renderCompareView();
    }
    else if (targetView === 'my-list') renderMyListView();

    renderCompareDock();

    if (updateHash) {
      history.replaceState({ view: targetView }, '', `#${targetView}`);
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
    renderRegionBar();
    renderGallery();
  }

  function bindEvents() {
    // 顶部导航 & 工具
    els.navGallery.addEventListener('click', () => switchView('gallery'));
    els.navPastry.addEventListener('click', () => switchView('pastry'));
    els.navCompare.addEventListener('click', () => switchView('compare'));
    els.navMyList.addEventListener('click', () => switchView('my-list'));
    if (els.mobileTabBar) {
      els.mobileTabBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mobile-view]');
        if (btn) switchView(btn.dataset.mobileView);
      });
    }
    els.brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('gallery');
    });
    els.openCmdBtn.addEventListener('click', openCmdPalette);
    els.themeToggleBtn.addEventListener('click', cycleTheme);

    // Hero 入口
    els.heroExploreBtn.addEventListener('click', () => {
      els.categoryBar.scrollIntoView({ block: 'start' });
      els.categoryBar.querySelector('[aria-selected=true]').focus({ preventScroll: true });
    });
    els.heroSommelierBtn.addEventListener('click', openSommelier);
    els.heroTeaTableBtn.addEventListener('click', openTeaTable);
    els.heroQuizBtn.addEventListener('click', openQuiz);
    els.heroRandomBtn.addEventListener('click', () => {
      const pick = TEAS[Math.floor(Math.random() * TEAS.length)];
      if (pick) {
        showToast(`🎋 今日茶签：为你抽中「${pick.name}」`);
        openDetail(pick.id);
      }
    });

    // 茶汤光谱墙交互
    const spectrumHint = els.spectrumHoverLabel.textContent;
    function previewSpectrum(e) {
      const btn = e.target.closest('[data-spectrum-label]');
      if (btn) els.spectrumHoverLabel.textContent = btn.dataset.spectrumLabel;
    }
    function resetSpectrumPreview() {
      els.spectrumHoverLabel.textContent = spectrumHint;
    }
    els.liquorSpectrumBar.addEventListener('mouseover', previewSpectrum);
    els.liquorSpectrumBar.addEventListener('focusin', previewSpectrum);
    els.liquorSpectrumBar.addEventListener('mouseleave', resetSpectrumPreview);
    els.liquorSpectrumBar.addEventListener('focusout', resetSpectrumPreview);
    els.liquorSpectrumBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spectrum-id]');
      if (btn) openDetail(btn.dataset.spectrumId);
    });
    els.toggleSpectrumBtn.addEventListener('click', () => {
      state.spectrumCollapsed = !state.spectrumCollapsed;
      els.liquorSpectrumBar.hidden = state.spectrumCollapsed;
      els.toggleSpectrumBtn.setAttribute('aria-expanded', String(!state.spectrumCollapsed));
      els.toggleSpectrumBtn.textContent = state.spectrumCollapsed ? '展开' : '收起';
    });

    // 最近浏览点击
    els.recentChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-recent-open]');
      if (btn) openDetail(btn.dataset.recentOpen);
    });

    els.backToGalleryBtn.addEventListener('click', () => switchView('gallery'));
    els.pastryToGalleryBtn.addEventListener('click', () => switchView('gallery'));
    els.pastryTeaTableBtn.addEventListener('click', openTeaTable);
    els.myListQuizBtn.addEventListener('click', openQuiz);

    // 分类点击
    els.categoryBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategories();
      renderGallery();
    });

    // 世界产区一键直达条
    if (els.regionFilterBar) {
      els.regionFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-region-pill]');
        if (!btn) return;
        state.region = btn.dataset.regionPill;
        els.filterRegion.value = state.region;
        renderRegionBar();
        renderGallery();
      });
    }

    // 搜索框（120ms 防抖优化，避免高频输入卡顿）
    const debouncedRenderGallery = debounce(renderGallery, 120);
    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      els.searchClearBtn.hidden = !state.search;
      debouncedRenderGallery();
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
    els.filterRegion.addEventListener('change', (e) => { state.region = e.target.value; renderRegionBar(); renderGallery(); });
    els.filterTaste.addEventListener('change', (e) => { state.taste = e.target.value; renderGallery(); });
    els.filterBrewMethod.addEventListener('change', (e) => { state.brewMethod = e.target.value; renderGallery(); });
    els.filterPastryType.addEventListener('change', (e) => { state.pastryType = e.target.value; renderGallery(); });
    els.filterCaffeine.addEventListener('change', (e) => { state.caffeine = e.target.value; renderGallery(); });
    els.sortSelect.addEventListener('change', (e) => { state.sort = e.target.value; renderGallery(); });

    // 移除单个已激活筛选标签
    els.activeFilterChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear-key]');
      if (!btn) return;
      const key = btn.dataset.clearKey;
      if (key.startsWith('quick:')) state.quickFilters.delete(key.slice(6));
      else if (key === 'category') { state.category = 'all'; renderCategories(); }
      else if (key === 'search') { state.search = ''; els.searchInput.value = ''; els.searchClearBtn.hidden = true; }
      else if (key === 'region') { state.region = 'all'; els.filterRegion.value = 'all'; renderRegionBar(); }
      else if (key === 'taste') { state.taste = 'all'; els.filterTaste.value = 'all'; }
      else if (key === 'brewMethod') { state.brewMethod = 'all'; els.filterBrewMethod.value = 'all'; }
      else if (key === 'pastryType') { state.pastryType = 'all'; els.filterPastryType.value = 'all'; }
      else if (key === 'caffeine') { state.caffeine = 'all'; els.filterCaffeine.value = 'all'; }
      renderGallery();
    });

    els.resetFiltersBtn.addEventListener('click', resetFilters);
    els.emptyResetBtn.addEventListener('click', resetFilters);
    els.emptySommelierBtn.addEventListener('click', openSommelier);

    // 卡片网格事件委托
    const handleTeaGridClick = (e) => {
      if (e.target.closest('[data-goto-gallery]')) { switchView('gallery'); return; }
      const tasteBtn = e.target.closest('[data-filter-taste]');
      if (tasteBtn) {
        e.stopPropagation();
        const t = tasteBtn.dataset.filterTaste;
        state.taste = t;
        els.filterTaste.value = t;
        if (state.view !== 'gallery') switchView('gallery');
        else renderGallery();
        showToast(`🍃 已按「${t}」风味筛选茶品`);
        return;
      }
      const favBtn = e.target.closest('[data-action="toggle-fav"]');
      if (favBtn) { e.stopPropagation(); toggleFavoriteTea(favBtn.dataset.id); return; }
      const compareBtn = e.target.closest('[data-action="toggle-compare"]');
      if (compareBtn) { e.stopPropagation(); toggleCompare(compareBtn.dataset.id); return; }
      const timerBtn = e.target.closest('[data-action="timer"]');
      if (timerBtn) { e.stopPropagation(); openDetail(timerBtn.dataset.id, 'push', 'detailSecBrew'); return; }
      const detailBtn = e.target.closest('[data-action="detail"]');
      if (detailBtn) { openDetail(detailBtn.dataset.id); return; }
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
    const debouncedRenderPastry = debounce(renderPastryView, 120);
    els.pastrySearchInput.addEventListener('input', (e) => {
      state.pastrySearch = e.target.value;
      debouncedRenderPastry();
    });
    els.pastrySweetnessFilter.addEventListener('change', (e) => { state.pastrySweetness = e.target.value; renderPastryView(); });
    els.pastryTextureFilter.addEventListener('change', (e) => { state.pastryTexture = e.target.value; renderPastryView(); });
    els.pastryTempFilter.addEventListener('change', (e) => { state.pastryTemp = e.target.value; renderPastryView(); });
    if (els.pastryPrincipleRow) {
      els.pastryPrincipleRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pastry-principle]');
        if (!btn) return;
        const val = btn.dataset.pastryPrinciple;
        state.pastryPrinciple = state.pastryPrinciple === val ? '' : val;
        renderPastryView();
      });
    }
    sharedOnly.addEventListener('click', () => {
      state.sharedOnly = !state.sharedOnly;
      renderPastryView();
    });
    els.resetPastryFiltersBtn.addEventListener('click', () => {
      resetPastryFilters();
      renderPastryView();
    });
    els.pastryGrid.addEventListener('click', (e) => {
      const cmpBtn = e.target.closest('[data-pastry-compare]');
      if (cmpBtn) {
        const ids = cmpBtn.dataset.pastryCompare
          .split(',')
          .filter((id) => TEA_MAP.has(id))
          .slice(0, MAX_COMPARE);
        if (ids.length > 0) {
          state.compareSnack = cmpBtn.dataset.snack;
          state.compareIds = ids;
          if (Storage) Storage.setCompareIds(ids);
          switchView('compare');
          showToast(`已载入 ${ids.length} 款适配茶品至对比台`);
        }
        return;
      }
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
    compareSnacks.addEventListener('click', e => {
      const btn = e.target.closest('[data-compare-snack]');
      if (!btn) return;
      state.compareSnack = btn.dataset.compareSnack;
      renderCompareView();
      compareSnacks.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    });
    els.presetStrip.addEventListener('click', (e) => {
      const card = e.target.closest('[data-preset-id]');
      if (!card) return;
      const preset = PRESETS.find((p) => p.id === card.dataset.presetId);
      if (!preset) return;
      presetTools.open = false;
      state.compareIds = [...preset.teaIds];
      if (Storage) Storage.setCompareIds(state.compareIds);
      renderCompareView();
      renderCompareDock();
      showToast(`已载入对比组合：${preset.title}`);
    });
    els.pickerCategoryFilter.addEventListener('change', (e) => { state.pickerCategory = e.target.value; renderCompareView(); });
    els.pickerPastryFilter.addEventListener('change', (e) => { state.pickerPastry = e.target.value; renderCompareView(); });
    els.comparePickerChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-toggle-compare]');
      if (chip) toggleCompare(chip.dataset.toggleCompare);
    });
    els.compareTableShell.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-compare]');
      if (removeBtn) { toggleCompare(removeBtn.dataset.removeCompare); return; }
      const detailBtn = e.target.closest('[data-open-detail]');
      if (detailBtn) openDetail(detailBtn.dataset.openDetail);
    });
    els.compareDiffToggle.addEventListener('change', (e) => { state.compareDiffOnly = e.target.checked; renderCompareView(); });
    if (els.copyCompareSummaryBtn) {
      els.copyCompareSummaryBtn.addEventListener('click', () => {
        const selected = state.compareIds.map((id) => getTeaById(id)).filter(Boolean);
        if (selected.length === 0) {
          showToast('请先选择至少一款茶品再复制摘要');
          return;
        }
        const lines = [
          `【清茗志 · 茶与茶点横向对比摘要（共 ${selected.length} 款）】`,
          ...selected.map((tea, idx) => {
            const p = currentPairing(tea);
            return `${idx + 1}. ${tea.name}（${tea.category} · ${tea.origin}）\n   冲泡：${tea.waterTemp} / ${tea.steepTime} / ${tea.brewMethod}\n   搭配茶点：${p.name}（${p.type} · ${p.principle}）— ${p.reason}`;
          })
        ];
        copyText(lines.join('\n'), '📋 已复制对比摘要文本');
      });
    }
    els.shareCompareBtn.addEventListener('click', () => {
      if (state.compareIds.length === 0) { showToast('请先选择至少一款茶品再分享'); return; }
      const snack = state.compareSnack ? '&snack=' + encodeURIComponent(state.compareSnack) : '';
      const url = location.href.split('#')[0] + '#compare=' + state.compareIds.join(',') + snack;
      copyText(url, '🔗 已复制当前茶点对比分享链接');
    });
    els.clearCompareBtn.addEventListener('click', () => {
      state.compareIds = [];
      if (Storage) Storage.setCompareIds([]);
      presetTools.open = true;
      renderCompareView();
      renderCompareDock();
      showToast('已清空对比台');
    });

    // 我的茶单与备份导入导出
    els.journalSubtabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-journal-tab]');
      if (!btn) return;
      state.journalTab = btn.dataset.journalTab;
      renderMyListView();
    });
    els.exportMyListBtn.addEventListener('click', () => {
      if (!Storage) return;
      copyText(Storage.exportSummaryText(TEAS), '📋 已复制我的茶单与品茗笔记文本');
    });
    els.exportBackupBtn.addEventListener('click', () => {
      if (!Storage) return;
      const blob = new Blob([Storage.exportBackupJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tea-museum-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('⬇ 已导出品茗手账 JSON 备份文件');
    });
    els.importBackupBtn.addEventListener('click', () => els.importBackupInput.click());
    els.importBackupInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !Storage) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Storage.importBackupJson(String(reader.result || ''));
          syncStatsAndBadges();
          renderMyListView();
          renderGallery();
          showToast('✓ 已成功合并导入品茗手账备份');
        } catch {
          showToast('导入失败：备份文件格式无效');
        }
        els.importBackupInput.value = '';
      };
      reader.readAsText(file);
    });

    // 详情弹窗事件（支持「← 返回首页」、关闭按钮与移动端下拉关闭手势）
    if (els.detailHomeBtn) {
      els.detailHomeBtn.addEventListener('click', () => closeDetail(true, true));
    }
    els.detailCloseBtn.addEventListener('click', () => closeDetail());
    els.detailPrevBtn.addEventListener('click', () => stepDetail(-1));
    els.detailNextBtn.addEventListener('click', () => stepDetail(1));

    // 移动端抽屉下拉关闭手势
    if (els.detailDialog) {
      let touchStartY = 0;
      let touchDeltaY = 0;
      let isDraggingSheet = false;
      els.detailDialog.addEventListener(
        'touchstart',
        (e) => {
          if (window.innerWidth > 760 || e.touches.length !== 1) return;
          const inHandleOrTopbar =
            Boolean(e.target.closest('#detailSheetHandle')) ||
            Boolean(e.target.closest('#detailTopbar'));
          if (!inHandleOrTopbar && els.detailModalBody.scrollTop > 2) return;
          touchStartY = e.touches[0].clientY;
          touchDeltaY = 0;
          isDraggingSheet = true;
          els.detailDialog.style.transition = 'none';
        },
        { passive: true }
      );
      els.detailDialog.addEventListener(
        'touchmove',
        (e) => {
          if (!isDraggingSheet || e.touches.length !== 1) return;
          const dy = e.touches[0].clientY - touchStartY;
          if (dy > 0) {
            touchDeltaY = dy;
            els.detailDialog.style.transform = `translateY(${Math.min(dy, 260)}px)`;
          } else {
            touchDeltaY = 0;
            els.detailDialog.style.transform = '';
          }
        },
        { passive: true }
      );
      const finishDrag = () => {
        if (!isDraggingSheet) return;
        isDraggingSheet = false;
        els.detailDialog.style.transition = 'transform 0.22s ease';
        if (touchDeltaY > 95) {
          closeDetail();
        } else {
          els.detailDialog.style.transform = '';
        }
        touchDeltaY = 0;
      };
      els.detailDialog.addEventListener('touchend', finishDrag, { passive: true });
      els.detailDialog.addEventListener('touchcancel', finishDrag, { passive: true });
    }
    els.detailShareBtn.addEventListener('click', () => {
      if (!state.activeDetailId) return;
      const url = location.href.split('#')[0] + '#tea=' + encodeURIComponent(state.activeDetailId);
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
      if (e.target === els.detailModal) { closeDetail(); return; }
      if (e.target.closest('#detailFavBtn')) { toggleFavoriteTea(state.activeDetailId); return; }
      if (e.target.closest('#detailTastedBtn')) { toggleTastedTea(state.activeDetailId); return; }
      if (e.target.closest('#detailCompareBtn')) { toggleCompare(state.activeDetailId); return; }
      const jumpBtn = e.target.closest('[data-detail-jump]');
      if (jumpBtn) {
        const sec = document.getElementById(jumpBtn.dataset.detailJump);
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const pastryJumpBtn = e.target.closest('[data-jump-pastry]');
      if (pastryJumpBtn) {
        const name = pastryJumpBtn.dataset.jumpPastry;
        closeDetail(false);
        resetPastryFilters(name);
        switchView('pastry');
        showToast(`🥮 已跳转茶点图鉴查看「${name}」`);
        return;
      }
      const relatedBtn = e.target.closest('[data-open-detail]');
      if (relatedBtn) { openDetail(relatedBtn.dataset.openDetail); return; }

      // 投茶量计算器切换容量
      const calcBtn = e.target.closest('[data-calc-vol]');
      if (calcBtn && state.activeDetailId) {
        const tea = TEAS.find((t) => t.id === state.activeDetailId);
        const box = document.getElementById('brewCalcBox');
        if (tea && box) {
          box.outerHTML = TeaTable.renderBrewCalcWidget(tea, Number(calcBtn.dataset.calcVol));
        }
        return;
      }

      // 计时器控制
      if (e.target.closest('#brewTimerToggleBtn')) { Timer.toggleStartPause(); return; }
      if (e.target.closest('#brewTimerResetBtn')) { Timer.reset(); return; }
      if (e.target.closest('#brewTimerNextBtn')) { Timer.nextInfusion(); return; }
      if (e.target.closest('#brewTimerMuteBtn')) { Timer.toggleMute(); return; }
      const adjustBtn = e.target.closest('[data-timer-adjust]');
      if (adjustBtn) { Timer.adjust(Number(adjustBtn.dataset.timerAdjust)); return; }
      const infusionBtn = e.target.closest('[data-timer-infusion]');
      if (infusionBtn) { Timer.selectInfusion(Number(infusionBtn.dataset.timerInfusion)); return; }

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
        Storage.saveNote(state.activeDetailId, group ? Number(group.dataset.rating) : 0, input ? input.value : '');
        syncStatsAndBadges();
        renderGallery();
        if (state.view === 'my-list') renderMyListView();
        showToast('📝 品茗笔记已保存到本地');
      }
    });

    // 智能荐茶弹窗
    els.sommelierCloseBtn.addEventListener('click', closeSommelier);
    els.sommelierModal.addEventListener('click', (e) => {
      if (e.target === els.sommelierModal) { closeSommelier(); return; }
      const optBtn = e.target.closest('[data-som-key]');
      if (optBtn) {
        state.sommelier[optBtn.dataset.somKey] = optBtn.dataset.somVal;
        renderSommelierModal();
        return;
      }
      const openBtn = e.target.closest('[data-som-open]');
      if (openBtn) { closeSommelier(); openDetail(openBtn.dataset.somOpen); return; }
      if (e.target.closest('#somCompareTop3Btn')) {
        const top3Ids = recommendTeas().map(x => x.tea.id);
        state.compareIds = top3Ids;
        if (Storage) Storage.setCompareIds(top3Ids);
        closeSommelier();
        switchView('compare');
        showToast('已将智能推荐的 3 款茶加入对比台');
      }
    });

    // 定制茶席弹窗
    els.teaTableCloseBtn.addEventListener('click', closeTeaTable);
    els.teaTableModal.addEventListener('click', (e) => {
      if (e.target === els.teaTableModal) { closeTeaTable(); return; }
      const sceneBtn = e.target.closest('[data-table-scene]');
      if (sceneBtn) {
        TeaTable.setScene(sceneBtn.dataset.tableScene);
        els.teaTableModalBody.innerHTML = TeaTable.renderBuilderHtml(TEAS);
        return;
      }
      const guestBtn = e.target.closest('[data-table-guests]');
      if (guestBtn) {
        TeaTable.setGuests(guestBtn.dataset.tableGuests);
        els.teaTableModalBody.innerHTML = TeaTable.renderBuilderHtml(TEAS);
        return;
      }
      const openBtn = e.target.closest('[data-table-open]');
      if (openBtn) { closeTeaTable(); openDetail(openBtn.dataset.tableOpen); return; }
      if (e.target.closest('#tableCopyBtn')) {
        copyText(TeaTable.getPlanText(TEAS), '📋 已复制完整茶席方案清单');
        return;
      }
      const cmpBtn = e.target.closest('#tableCompareBtn');
      if (cmpBtn) {
        const ids = cmpBtn.dataset.ids.split(',').filter((id) => TEAS.some((t) => t.id === id));
        state.compareIds = ids;
        if (Storage) Storage.setCompareIds(ids);
        closeTeaTable();
        switchView('compare');
        showToast('已将主副茶载入横向对比台');
      }
    });

    // 识香测验弹窗
    els.quizCloseBtn.addEventListener('click', closeQuiz);
    els.quizModal.addEventListener('click', (e) => {
      if (e.target === els.quizModal) { closeQuiz(); return; }
      const optBtn = e.target.closest('[data-quiz-opt]');
      if (optBtn) {
        TeaTable.answerQuiz(optBtn.dataset.quizOpt, (score) => {
          if (Storage) Storage.recordQuiz(score);
          if (state.view === 'my-list') renderMyListView();
        });
        els.quizModalBody.innerHTML = TeaTable.renderQuizHtml();
        return;
      }
      if (e.target.closest('#quizNextBtn')) {
        TeaTable.nextQuizQuestion();
        els.quizModalBody.innerHTML = TeaTable.renderQuizHtml();
        return;
      }
      if (e.target.closest('#quizRestartBtn')) {
        TeaTable.startQuiz(TEAS);
        els.quizModalBody.innerHTML = TeaTable.renderQuizHtml();
      }
    });

    // 全局命令面板事件
    els.cmdCloseBtn.addEventListener('click', closeCmdPalette);
    els.cmdPaletteModal.addEventListener('click', (e) => {
      if (e.target === els.cmdPaletteModal) { closeCmdPalette(); return; }
      const itemBtn = e.target.closest('[data-cmd-idx]');
      if (itemBtn) executeCmdItem(state.cmdItems[Number(itemBtn.dataset.cmdIdx)]);
    });
    els.cmdInput.addEventListener('input', (e) => {
      state.cmdActiveIdx = 0;
      renderCmdResults(e.target.value);
    });
    els.cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (state.cmdItems.length > 0) {
          state.cmdActiveIdx = (state.cmdActiveIdx + 1) % state.cmdItems.length;
          renderCmdResults(els.cmdInput.value);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (state.cmdItems.length > 0) {
          state.cmdActiveIdx = (state.cmdActiveIdx - 1 + state.cmdItems.length) % state.cmdItems.length;
          renderCmdResults(els.cmdInput.value);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCmdItem(state.cmdItems[state.cmdActiveIdx]);
      }
    });

    // 悬浮迷你计时条
    els.miniTimerOpenBtn.addEventListener('click', () => {
      const st = Timer.getState();
      if (st && st.tea) openDetail(st.tea.id);
    });
    els.miniTimerStopBtn.addEventListener('click', () => Timer.stopCompletely());

    // 返回顶部（rAF 节流）
    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          els.backToTopBtn.hidden = window.scrollY < 420;
          scrollTicking = false;
        });
      },
      { passive: true }
    );
    els.backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 全局键盘快捷键
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (els.cmdPaletteModal.hidden) openCmdPalette();
        else closeCmdPalette();
        return;
      }

      if (e.key === 'Escape') {
        if (!els.cmdPaletteModal.hidden) { closeCmdPalette(); return; }
        if (!els.quizModal.hidden) { closeQuiz(); return; }
        if (!els.teaTableModal.hidden) { closeTeaTable(); return; }
        if (!els.sommelierModal.hidden) { closeSommelier(); return; }
        if (state.activeDetailId) { closeDetail(); return; }
      }

      if (state.activeDetailId && !isTyping) {
        if (e.key === 'ArrowLeft') stepDetail(-1);
        if (e.key === 'ArrowRight') stepDetail(1);
        return;
      }

      if (e.key === '/' && !isTyping && els.cmdPaletteModal.hidden) {
        e.preventDefault();
        if (state.view === 'pastry') els.pastrySearchInput.focus();
        else {
          if (state.view !== 'gallery') switchView('gallery');
          els.searchInput.focus();
        }
      }
    });

    window.addEventListener('hashchange', applyHashRoute);
    window.addEventListener('popstate', applyHashRoute);
  }

  function applyHashRoute() {
    const hash = window.location.hash;
    if (hash.startsWith('#tea=')) {
      const id = new URLSearchParams(hash.slice(1)).get('tea');
      if (TEAS.some((t) => t.id === id)) openDetail(id, false);
    } else if (hash.startsWith('#compare=')) {
      const params = new URLSearchParams(hash.slice(1));
      state.compareSnack = params.get('snack') || '';
      const ids = params.get('compare')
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
    applyTheme(state.theme, false);
    populateFilterOptions();
    renderExhibitions();
    renderLiquorSpectrum();
    renderCategories();
    renderRegionBar();
    renderGallery();
    renderCompareDock();
    bindEvents();
    applyHashRoute();
  }

  init();
})();
