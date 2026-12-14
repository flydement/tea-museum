/**
 * 清茗志 · 纯 SVG 可视化组件（茶汤俯视杯 + 五维风味雷达图）
 */
(() => {
  'use strict';

  const AXES = window.FLAVOR_AXES || [
    { key: 'freshness', label: '鲜爽' },
    { key: 'aroma', label: '香气' },
    { key: 'sweetness', label: '回甘' },
    { key: 'body', label: '醇厚' },
    { key: 'astringency', label: '收敛' }
  ];

  const COMPARE_PALETTE = [
    { stroke: '#2e6e48', fill: 'rgba(46, 110, 72, 0.22)' },
    { stroke: '#c56422', fill: 'rgba(197, 100, 34, 0.20)' },
    { stroke: '#356c8c', fill: 'rgba(53, 108, 140, 0.20)' },
    { stroke: '#9b446c', fill: 'rgba(155, 68, 108, 0.20)' }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function polarToCartesian(cx, cy, radius, angleIndex, total) {
    const angle = (Math.PI * 2 * angleIndex) / total - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle)
    };
  }

  function buildPolygonPoints(radar, cx, cy, maxR) {
    return AXES.map((axis, idx) => {
      const val = Math.max(0.5, Math.min(5, Number((radar && radar[axis.key]) || 3)));
      const pt = polarToCartesian(cx, cy, (val / 5) * maxR, idx, AXES.length);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');
  }

  function renderGrid(cx, cy, maxR) {
    const rings = [1, 2, 3, 4, 5].map((level) => {
      const pts = AXES.map((_, idx) => {
        const pt = polarToCartesian(cx, cy, (level / 5) * maxR, idx, AXES.length);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(46, 86, 60, ${level === 5 ? 0.22 : 0.1})" stroke-width="1" />`;
    });

    const spokes = AXES.map((axis, idx) => {
      const end = polarToCartesian(cx, cy, maxR, idx, AXES.length);
      const labelPt = polarToCartesian(cx, cy, maxR + 18, idx, AXES.length);
      return `
        <line x1="${cx}" y1="${cy}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" stroke="rgba(46, 86, 60, 0.14)" stroke-width="1" />
        <text x="${labelPt.x.toFixed(1)}" y="${(labelPt.y + 4).toFixed(1)}" text-anchor="middle" class="radar-axis-label">${escapeHtml(axis.label)}</text>
      `;
    });

    return rings.join('') + spokes.join('');
  }

  window.TeaCharts = {
    renderLiquorCup(tea, sizeClass = '') {
      return `
        <div class="liquor-cup ${sizeClass}" title="茶汤色泽：${escapeHtml(tea.liquorName)}">
          <div class="liquor-fill" style="background: radial-gradient(circle at 38% 35%, ${tea.liquorRim} 0%, ${tea.liquorColor} 78%);"></div>
        </div>
      `;
    },

    renderSingleRadar(tea) {
      const size = 216;
      const cx = size / 2;
      const cy = size / 2 + 4;
      const maxR = 72;
      const pts = buildPolygonPoints(tea.flavorRadar, cx, cy, maxR);
      const dots = AXES.map((axis, idx) => {
        const val = Math.max(0.5, Math.min(5, Number((tea.flavorRadar && tea.flavorRadar[axis.key]) || 3)));
        const pt = polarToCartesian(cx, cy, (val / 5) * maxR, idx, AXES.length);
        return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="${tea.liquorColor}" stroke="#2e6e48" stroke-width="1.5" />`;
      }).join('');

      const bars = AXES.map((axis) => {
        const val = Number((tea.flavorRadar && tea.flavorRadar[axis.key]) || 3);
        return `
          <div class="radar-metric-row">
            <span class="radar-metric-name">${escapeHtml(axis.label)}</span>
            <div class="radar-metric-track">
              <div class="radar-metric-bar" style="width:${(val / 5) * 100}%"></div>
            </div>
            <span class="radar-metric-val">${val}/5</span>
          </div>
        `;
      }).join('');

      return `
        <div class="radar-single-wrap">
          <svg class="radar-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeHtml(tea.name)}五维风味图谱">
            ${renderGrid(cx, cy, maxR)}
            <polygon points="${pts}" fill="rgba(46, 110, 72, 0.22)" stroke="#2e6e48" stroke-width="2" stroke-linejoin="round" />
            ${dots}
          </svg>
          <div class="radar-metrics-list">${bars}</div>
        </div>
      `;
    },

    renderCompareRadar(teas) {
      if (!teas || teas.length === 0) return '';
      const size = 250;
      const cx = size / 2;
      const cy = size / 2 + 4;
      const maxR = 86;

      const polygons = teas
        .map((tea, idx) => {
          const palette = COMPARE_PALETTE[idx % COMPARE_PALETTE.length];
          const pts = buildPolygonPoints(tea.flavorRadar, cx, cy, maxR);
          return `<polygon points="${pts}" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="2.2" stroke-linejoin="round" />`;
        })
        .join('');

      const legend = teas
        .map((tea, idx) => {
          const palette = COMPARE_PALETTE[idx % COMPARE_PALETTE.length];
          return `
            <span class="radar-legend-item">
              <span class="radar-legend-swatch" style="background:${palette.stroke}"></span>
              <span>${escapeHtml(tea.name)}</span>
            </span>
          `;
        })
        .join('');

      return `
        <div class="compare-radar-card">
          <div class="compare-radar-info">
            <h3 class="compare-radar-title">五维风味光谱叠加对比</h3>
            <p class="compare-radar-sub">直观对比各款茶在鲜爽、香气、回甘、醇厚与收敛感上的轮廓差异，帮助搭配甜度与质地相宜的茶点。</p>
            <div class="radar-legend">${legend}</div>
          </div>
          <svg class="radar-svg compare-radar-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="多款茶品五维风味对比图">
            ${renderGrid(cx, cy, maxR)}
            ${polygons}
          </svg>
        </div>
      `;
    }
  };
})();
