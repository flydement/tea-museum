/**
 * 清茗志 · 全球茶文化与茶点搭配展示馆
 * 交互逻辑：分类浏览、关键词搜索、多条件筛选、详情弹窗与路由同步、茶点搭配横向对比
 */
(() => {
  'use strict';

  const TEAS = window.TEA_LIBRARY || [];
  const CATEGORIES = window.TEA_CATEGORIES || [];
  const PRESETS = window.COMPARISON_PRESETS || [];
  const MAX_COMPARE = 4;

  const state = {
    view: 'gallery', // 'gallery' | 'compare'
    category: 'all',
    search: '',
    region: 'all',
    taste: 'all',
    brewMethod: 'all',
    pastryType: 'all',
    sort: 'default',
    compareIds: ['west-lake-longjing', 'fuding-silver-needle', 'anxi-tieguanyin'],
    pickerCategory: 'all',
    pickerPastry: 'all',
    activeDetailId: null,
    mobileFiltersOpen: false
  };

  // DOM 缓存
  const els = {
    navGallery: document.getElementById('navGallery'),
    navCompare: document.getElementById('navCompare'),
    brandLink: document.getElementById('brandLink'),
    compareCountBadge: document.getElementById('compareCountBadge'),
    heroSection: document.getElementById('heroSection'),
    heroExploreBtn: document.getElementById('heroExploreBtn'),
    heroCompareBtn: document.getElementById('heroCompareBtn'),
    statTotalTeas: document.getElementById('statTotalTeas'),

    galleryView: document.getElementById('galleryView'),
    compareView: document.getElementById('compareView'),

    categoryBar: document.getElementById('categoryBar'),
    categoryDescHint: document.getElementById('categoryDescHint'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    mobileFilterToggle: document.getElementById('mobileFilterToggle'),
    activeFilterCount: document.getElementById('activeFilterCount'),
    filterSelects: document.getElementById('filterSelects'),
    filterRegion: document.getElementById('filterRegion'),
    filterTaste: document.getElementById('filterTaste'),
    filterBrewMethod: document.getElementById('filterBrewMethod'),
    filterPastryType: document.getElementById('filterPastryType'),
    sortSelect: document.getElementById('sortSelect'),
    resultCount: document.getElementById('resultCount'),
    activeFilterChips: document.getElementById('activeFilterChips'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    teaGrid: document.getElementById('teaGrid'),
    emptyState: document.getElementById('emptyState'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),

    presetStrip: document.getElementById('presetStrip'),
    pickerLimitLabel: document.getElementById('pickerLimitLabel'),
    pickerCategoryFilter: document.getElementById('pickerCategoryFilter'),
    pickerPastryFilter: document.getElementById('pickerPastryFilter'),
    comparePickerChips: document.getElementById('comparePickerChips'),
    compareTableShell: document.getElementById('compareTableShell'),
    clearCompareBtn: document.getElementById('clearCompareBtn'),
    backToGalleryBtn: document.getElementById('backToGalleryBtn'),

    compareDock: document.getElementById('compareDock'),
    dockCount: document.getElementById('dockCount'),
    dockItems: document.getElementById('dockItems'),
    dockClearBtn: document.getElementById('dockClearBtn'),
    dockGoCompareBtn: document.getElementById('dockGoCompareBtn'),

    detailModal: document.getElementById('detailModal'),
    detailModalBody: document.getElementById('detailModalBody'),
    detailCloseBtn: document.getElementById('detailCloseBtn'),
    detailPrevBtn: document.getElementById('detailPrevBtn'),
    detailNextBtn: document.getElementById('detailNextBtn'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function uniqueValues(extractor) {
    const set = new Set();
    TEAS.forEach((tea) => {
      const val = extractor(tea);
      if (Array.isArray(val)) {
        val.forEach((item) => set.add(item));
      } else if (val) {
        set.add(val);
      }
    });
    return Array.from(set);
  }

  function renderLiquorCup(tea, sizeClass = '') {
    return `
      <div class="liquor-cup ${sizeClass}" title="茶汤色泽：${escapeHtml(tea.liquorName)}">
        <div class="liquor-fill" style="background: radial-gradient(circle at 38% 35%, ${tea.liquorRim} 0%, ${tea.liquorColor} 78%);"></div>
      </div>
    `;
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

    // 对比台待选筛选器
    CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = cat.label;
      els.pickerCategoryFilter.appendChild(opt);
    });
    fillSelect(els.pickerPastryFilter, pastryTypes);

    els.statTotalTeas.textContent = `${TEAS.length} 款`;
  }

  function getFilteredTeas() {
    const q = state.search.trim().toLowerCase();

    const filtered = TEAS.filter((tea) => {
      if (state.category !== 'all' && tea.category !== state.category) return false;
      if (state.region !== 'all' && tea.region !== state.region) return false;
      if (state.taste !== 'all' && !tea.tasteProfile.includes(state.taste)) return false;
      if (state.brewMethod !== 'all' && tea.brewMethod !== state.brewMethod) return false;
      if (state.pastryType !== 'all' && !tea.pairings.some((p) => p.type === state.pastryType)) {
        return false;
      }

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
          tea.drinkingAdvice,
          tea.caffeine === '无' ? '无咖啡因' : '',
          tea.pairings.map((p) => `${p.name} ${p.type} ${p.flavorTag} ${p.principle} ${p.reason}`).join(' ')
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

  function renderActiveFilterChips() {
    const chips = [];
    if (state.category !== 'all') chips.push({ key: 'category', label: `茶类：${state.category}` });
    if (state.region !== 'all') chips.push({ key: 'region', label: `产区：${state.region}` });
    if (state.taste !== 'all') chips.push({ key: 'taste', label: `口感：${state.taste}` });
    if (state.brewMethod !== 'all') chips.push({ key: 'brewMethod', label: `冲泡：${state.brewMethod}` });
    if (state.pastryType !== 'all') chips.push({ key: 'pastryType', label: `点心：${state.pastryType}` });
    if (state.search.trim()) chips.push({ key: 'search', label: `关键词：“${state.search.trim()}”` });

    els.activeFilterChips.innerHTML = chips
      .map(
        (c) => `
        <span class="active-chip">
          ${escapeHtml(c.label)}
          <button type="button" data-clear-key="${c.key}" aria-label="移除${escapeHtml(c.label)}">×</button>
        </span>
      `
      )
      .join('');

    const nonSearchCount = chips.filter((c) => c.key !== 'search' && c.key !== 'category').length;
    els.activeFilterCount.textContent = String(nonSearchCount);
    els.activeFilterCount.hidden = nonSearchCount === 0;
    els.resetFiltersBtn.hidden = chips.length === 0;
  }

  function renderGallery() {
    const teas = getFilteredTeas();
    els.resultCount.textContent = String(teas.length);
    renderActiveFilterChips();

    if (teas.length === 0) {
      els.teaGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.teaGrid.innerHTML = teas
      .map((tea) => {
        const primaryPairing = tea.pairings[0];
        const isCompared = state.compareIds.includes(tea.id);
        return `
          <article class="tea-card" data-tea-id="${escapeHtml(tea.id)}">
            <div class="tea-card-top">
              <div class="tea-card-meta">
                <span class="category-badge cat-${escapeHtml(tea.category)}">${escapeHtml(tea.category)}</span>
                <span class="tea-origin" title="${escapeHtml(tea.origin)}">${escapeHtml(tea.origin)}</span>
              </div>
              <div class="liquor-cup-wrap">
                ${renderLiquorCup(tea)}
                <span class="liquor-label">${escapeHtml(tea.liquorName)}</span>
              </div>
            </div>

            <h3 class="tea-title">${escapeHtml(tea.name)}</h3>
            <p class="tea-en-title">${escapeHtml(tea.enName)}</p>
            <p class="tea-aroma-preview">${escapeHtml(tea.aroma)} ${escapeHtml(tea.tasteDesc)}</p>

            <div class="taste-tags">
              ${tea.tasteProfile.map((t) => `<span class="taste-tag">${escapeHtml(t)}</span>`).join('')}
              ${tea.caffeine === '无' ? '<span class="taste-tag">无咖啡因</span>' : ''}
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
                <span class="spec-mini-label">冲泡方式</span>
                <span class="spec-mini-val">${escapeHtml(tea.brewMethod)}</span>
              </div>
            </div>

            <div class="pairing-preview">
              <div class="pairing-preview-head">
                <span class="pairing-kicker">推荐茶点 · ${escapeHtml(primaryPairing.type)}</span>
                <span class="pairing-principle">${escapeHtml(primaryPairing.principle)}</span>
              </div>
              <div class="pairing-name">${escapeHtml(primaryPairing.name)}</div>
              <p class="pairing-reason-clamp">${escapeHtml(primaryPairing.reason)}</p>
            </div>

            <div class="tea-card-actions">
              <button type="button" class="card-btn card-btn-detail" data-action="detail" data-id="${escapeHtml(tea.id)}">
                查看冲泡与详情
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
      })
      .join('');
  }

  function renderCompareDock() {
    const count = state.compareIds.length;
    els.compareCountBadge.textContent = String(count);
    els.dockCount.textContent = String(count);

    const shouldShow = state.view === 'gallery' && count > 0;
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
    // 1. 预设主题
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

    // 2. 快速选茶器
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

    // 3. 横向对比矩阵
    const selectedTeas = state.compareIds
      .map((id) => TEAS.find((t) => t.id === id))
      .filter(Boolean);

    if (selectedTeas.length === 0) {
      els.compareTableShell.innerHTML = `
        <div class="empty-state" style="border:none;">
          <div class="empty-illustration" aria-hidden="true">🫖</div>
          <h3>暂未选择待对比的茶品</h3>
          <p>请点击上方的「精选对比主题」或任意茶品标签，加入 2–4 款茶叶即可横向对比风味与茶点搭配。</p>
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
          <button type="button" class="compare-detail-link" data-open-detail="${escapeHtml(tea.id)}">查看完整详情 →</button>
        </th>
      `
      )
      .join('');

    const pairingCells = selectedTeas
      .map((tea) => {
        const primary = tea.pairings[0];
        const alt = tea.pairings[1];
        return `
          <td>
            <div class="compare-pastry-title">${escapeHtml(primary.name)}</div>
            <div class="pairing-detail-tags">
              <span class="pairing-tag">${escapeHtml(primary.type)}</span>
              <span class="pairing-tag">${escapeHtml(primary.flavorTag)}</span>
              <span class="pairing-tag">${escapeHtml(primary.principle)}</span>
            </div>
            ${alt ? `<div class="compare-pastry-alt"><strong>备选：</strong>${escapeHtml(alt.name)}（${escapeHtml(alt.type)}）</div>` : ''}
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
            <span><strong>时间：</strong>${escapeHtml(tea.steepTime)}</span>
            <span><strong>器具：</strong>${escapeHtml(tea.teaware)}</span>
            <span><strong>方式：</strong>${escapeHtml(tea.brewMethod)}</span>
          </div>
        </td>
      `
      )
      .join('');

    const brewStepCells = selectedTeas
      .map(
        (tea) => `
        <td>
          <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
            ${tea.brewSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ol>
        </td>
      `
      )
      .join('');

    const adviceCells = selectedTeas
      .map(
        (tea) => `
        <td>
          <div style="margin-bottom:6px;"><span class="caffeine-badge">咖啡因：${escapeHtml(tea.caffeine)}</span></div>
          <div>${escapeHtml(tea.drinkingAdvice)}</div>
        </td>
      `
      )
      .join('');

    els.compareTableShell.innerHTML = `
      <div class="compare-scroll">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col" class="compare-row-label">对比维度</th>
              ${headCols}
            </tr>
          </thead>
          <tbody>
            <tr class="compare-highlight-row">
              <th scope="row" class="compare-row-label">推荐茶点</th>
              ${pairingCells}
            </tr>
            <tr class="compare-highlight-row">
              <th scope="row" class="compare-row-label">搭配理由</th>
              ${reasonCells}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">香气与口感</th>
              ${sensoryCells}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">水温与器具</th>
              ${brewParamCells}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">冲泡 / 煮法</th>
              ${brewStepCells}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">饮用建议</th>
              ${adviceCells}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function openDetail(teaId, updateHash = true) {
    const tea = TEAS.find((t) => t.id === teaId);
    if (!tea) return;

    state.activeDetailId = teaId;
    const isCompared = state.compareIds.includes(tea.id);

    // 推荐相似风味或同茶类茶品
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
      .slice(0, 3)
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
            </div>
            <h2 class="detail-title" id="detailTitle">${escapeHtml(tea.name)}</h2>
            <p class="detail-en">${escapeHtml(tea.enName)}</p>
            <p class="detail-origin">产地：${escapeHtml(tea.origin)}</p>
          </div>
        </div>
        <button
          type="button"
          class="btn ${isCompared ? 'btn-primary' : 'btn-secondary'}"
          id="detailCompareBtn"
          data-id="${escapeHtml(tea.id)}"
        >
          ${isCompared ? '✓ 已加入茶点对比' : '+ 加入茶点对比'}
        </button>
      </div>

      <section class="detail-section">
        <h3 class="detail-section-title">外形与香气口感</h3>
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
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">冲泡与煮法指南</h3>
        <div class="brew-params-grid">
          <div class="brew-param">
            <span class="brew-param-label">适宜水温</span>
            <span class="brew-param-value">${escapeHtml(tea.waterTemp)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">推荐器具</span>
            <span class="brew-param-value">${escapeHtml(tea.teaware)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">冲泡 / 煮制时间</span>
            <span class="brew-param-value">${escapeHtml(tea.steepTime)}</span>
          </div>
          <div class="brew-param">
            <span class="brew-param-label">冲泡方式</span>
            <span class="brew-param-value">${escapeHtml(tea.brewMethod)}</span>
          </div>
        </div>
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
        <h3 class="detail-section-title">推荐点心与搭配理由</h3>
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
                </div>
                <p class="pairing-detail-reason">${escapeHtml(p.reason)}</p>
              </div>
            `
            )
            .join('')}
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

    if (updateHash) {
      history.replaceState(null, '', `#tea=${encodeURIComponent(teaId)}`);
    }
  }

  function closeDetail(updateHash = true) {
    state.activeDetailId = null;
    els.detailModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (updateHash) {
      history.replaceState(null, '', state.view === 'compare' ? '#compare' : '#gallery');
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

    renderGallery();
    renderCompareDock();
    if (state.view === 'compare') {
      renderCompareView();
    }
    if (state.activeDetailId === teaId) {
      const btn = document.getElementById('detailCompareBtn');
      if (btn) {
        const selected = state.compareIds.includes(teaId);
        btn.className = `btn ${selected ? 'btn-primary' : 'btn-secondary'}`;
        btn.textContent = selected ? '✓ 已加入茶点对比' : '+ 加入茶点对比';
      }
    }
  }

  function switchView(targetView, updateHash = true) {
    state.view = targetView;
    const isGallery = targetView === 'gallery';

    els.navGallery.classList.toggle('is-active', isGallery);
    els.navCompare.classList.toggle('is-active', !isGallery);
    els.galleryView.hidden = !isGallery;
    els.compareView.hidden = isGallery;
    els.heroSection.hidden = !isGallery;

    if (!isGallery) {
      renderCompareView();
    } else {
      renderGallery();
    }
    renderCompareDock();

    if (updateHash && !state.activeDetailId) {
      history.replaceState(null, '', isGallery ? '#gallery' : '#compare');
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
    state.sort = 'default';

    els.searchInput.value = '';
    els.searchClearBtn.hidden = true;
    els.filterRegion.value = 'all';
    els.filterTaste.value = 'all';
    els.filterBrewMethod.value = 'all';
    els.filterPastryType.value = 'all';
    els.sortSelect.value = 'default';

    renderCategories();
    renderGallery();
  }

  function bindEvents() {
    // 顶部视图切换
    els.navGallery.addEventListener('click', () => switchView('gallery'));
    els.navCompare.addEventListener('click', () => switchView('compare'));
    els.brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('gallery');
    });

    els.heroExploreBtn.addEventListener('click', () => {
      document.getElementById('categoryBar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    els.heroCompareBtn.addEventListener('click', () => switchView('compare'));
    els.backToGalleryBtn.addEventListener('click', () => switchView('gallery'));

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
    els.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderGallery();
    });

    // 移除单个已激活筛选标签
    els.activeFilterChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear-key]');
      if (!btn) return;
      const key = btn.dataset.clearKey;
      if (key === 'category') {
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
      }
      renderGallery();
    });

    els.resetFiltersBtn.addEventListener('click', resetFilters);
    els.emptyResetBtn.addEventListener('click', resetFilters);

    // 卡片点击委托
    els.teaGrid.addEventListener('click', (e) => {
      const compareBtn = e.target.closest('[data-action="toggle-compare"]');
      if (compareBtn) {
        toggleCompare(compareBtn.dataset.id);
        return;
      }
      const detailBtn = e.target.closest('[data-action="detail"]');
      if (detailBtn) {
        openDetail(detailBtn.dataset.id);
        return;
      }
      const card = e.target.closest('.tea-card');
      if (card) {
        openDetail(card.dataset.teaId);
      }
    });

    // 浮动对比栏
    els.dockItems.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-compare]');
      if (btn) toggleCompare(btn.dataset.removeCompare);
    });
    els.dockClearBtn.addEventListener('click', () => {
      state.compareIds = [];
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
      if (detailBtn) {
        openDetail(detailBtn.dataset.openDetail);
      }
    });

    els.clearCompareBtn.addEventListener('click', () => {
      state.compareIds = [];
      renderCompareView();
      renderCompareDock();
      showToast('已清空对比台');
    });

    // 详情弹窗事件
    els.detailCloseBtn.addEventListener('click', () => closeDetail());
    els.detailPrevBtn.addEventListener('click', () => stepDetail(-1));
    els.detailNextBtn.addEventListener('click', () => stepDetail(1));
    els.detailModal.addEventListener('click', (e) => {
      if (e.target === els.detailModal) {
        closeDetail();
        return;
      }
      const compareBtn = e.target.closest('#detailCompareBtn');
      if (compareBtn) {
        toggleCompare(compareBtn.dataset.id);
        return;
      }
      const relatedBtn = e.target.closest('[data-open-detail]');
      if (relatedBtn) {
        openDetail(relatedBtn.dataset.openDetail);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!state.activeDetailId) return;
      if (e.key === 'Escape') closeDetail();
      if (e.key === 'ArrowLeft') stepDetail(-1);
      if (e.key === 'ArrowRight') stepDetail(1);
    });

    // Hash 路由初始化与变化监听
    window.addEventListener('hashchange', applyHashRoute);
  }

  function applyHashRoute() {
    const hash = decodeURIComponent(window.location.hash || '');
    if (hash.startsWith('#tea=')) {
      const id = hash.slice(5);
      if (TEAS.some((t) => t.id === id)) {
        openDetail(id, false);
      }
    } else if (hash === '#compare') {
      if (state.activeDetailId) closeDetail(false);
      switchView('compare', false);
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
