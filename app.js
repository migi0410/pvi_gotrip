/**
 * Ứng dụng giao diện tương tác cho trang Bảo hiểm du lịch quốc tế PVI GoTrip
 * Thuần Vanilla JS — kiến trúc tab panel có cache (lazy-mount), tối ưu hiệu năng
 */

(function () {
  'use strict';

  const CONFIG = window.GOTRIP_CONFIG;
  const DATA = window.GOTRIP_DATA;

  const state = {
    sectionId: 'tong-quan',
    benefitTab: 'chinh',        // 'chinh' | 'mo-rong' | 'bo-sung'
    eligibilityTab: 'doi-tuong', // 'doi-tuong' | 'dinh-nghia' | 'hoan-phi'
    claimTab: 'cac-buoc',       // 'cac-buoc' | 'chung-tu'
    exclTab: 'chung',           // 'chung' | 'bo-sung'
    faqTab: 'dieu-kien',
    docCategory: 'all',
    checkedDocs: new Set(),
    openFaqKey: null,
    defQuery: ''
  };

  /* Lucide-style outline SVG icon helper */
  const ICONS = {
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    'shield-alert': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'heart-pulse': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    hospital: '<path d="M12 6v4"/><path d="M14 14h-4"/><path d="M14 18h-4"/><path d="M14 8h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'file-check': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    'file-search': '<path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><circle cx="5" cy="14" r="3"/><path d="m9 18-1.5-1.5"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'id-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4"/><path d="M14 14h4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    'cloud-rain': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };

  function icon(name, size, strokeWidth, className) {
    const s = size || 18;
    const sw = strokeWidth || 1.85;
    const cls = className ? ` class="${className}"` : '';
    const body = ICONS[name] || ICONS.info;
    return `<svg${cls} width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeVi(str) {
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  /* Pre-normalize definitions once at startup for instant search */
  const DEF_INDEX = DATA.definitions.map((entry) => ({
    entry,
    haystack: `${entry[0]} ${normalizeVi(entry[2])} ${normalizeVi(entry[3])}`
  }));

  /* ========================================================================
     DOM Refs & Cached Tab Panes
     ======================================================================== */
  const navDesktopEl = document.getElementById('nav-desktop');
  const navCompactEl = document.getElementById('nav-compact');
  const navProgressEl = document.getElementById('nav-progress');
  const deckMainEl = document.getElementById('deck-main');
  const planeImgEl = document.getElementById('plane-img');

  const subtabBarCache = new Map();
  const paneCache = new Map();
  let heroEl = null;
  let panelShellEl = null;
  let activeSubtabBarEl = null;
  let activePaneEl = null;

  function initStaticAssets() {
    if (planeImgEl) {
      planeImgEl.src = CONFIG.planeImageUrl;
      planeImgEl.addEventListener('error', function () {
        if (planeImgEl.dataset.fallbackApplied) return;
        planeImgEl.dataset.fallbackApplied = '1';
        planeImgEl.src = CONFIG.planeFallbackUrl;
      });
    }

    navDesktopEl.innerHTML = DATA.nav
      .map(
        (item) =>
          `<button type="button" class="nav-link" data-goto="${item.id}" aria-current="false">${escapeHtml(item.label)}</button>`
      )
      .join('');

    navCompactEl.innerHTML = DATA.nav
      .map(
        (item) =>
          `<button type="button" class="nav-pill" data-goto="${item.id}" aria-current="false">${escapeHtml(item.label)}</button>`
      )
      .join('');
  }

  function syncNav(scrollPill) {
    const activeIdx = DATA.nav.findIndex((item) => item.id === state.sectionId);
    const ratio = (activeIdx + 1) / DATA.nav.length;

    const desktopBtns = navDesktopEl.children;
    const compactBtns = navCompactEl.children;
    for (let i = 0; i < DATA.nav.length; i++) {
      const isActive = i === activeIdx;
      desktopBtns[i].classList.toggle('is-active', isActive);
      desktopBtns[i].setAttribute('aria-current', isActive ? 'page' : 'false');
      compactBtns[i].classList.toggle('is-active', isActive);
      compactBtns[i].setAttribute('aria-current', isActive ? 'page' : 'false');
    }

    navProgressEl.style.transform = `scaleX(${ratio})`;
    document.body.classList.toggle('is-panel-view', state.sectionId !== 'tong-quan');

    if (scrollPill && navCompactEl.offsetParent !== null) {
      const activePill = compactBtns[activeIdx];
      if (activePill && typeof activePill.scrollIntoView === 'function') {
        activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }

  function getActiveSubtabKey(sectionId) {
    switch (sectionId) {
      case 'quyen-loi':
        return { prop: 'benefitTab', val: state.benefitTab };
      case 'doi-tuong':
        return { prop: 'eligibilityTab', val: state.eligibilityTab };
      case 'boi-thuong':
        return { prop: 'claimTab', val: state.claimTab };
      case 'loai-tru':
        return { prop: 'exclTab', val: state.exclTab };
      case 'hoi-dap':
        return { prop: 'faqTab', val: state.faqTab };
      default:
        return null;
    }
  }

  function ensureHeroEl() {
    if (!heroEl) {
      const tpl = document.createElement('template');
      tpl.innerHTML = renderHero().trim();
      heroEl = tpl.content.firstElementChild;
      deckMainEl.appendChild(heroEl);
    }
    return heroEl;
  }

  function ensurePanelShellEl() {
    if (!panelShellEl) {
      const tpl = document.createElement('template');
      tpl.innerHTML = `
        <section class="glass-panel is-hidden" id="glass-panel" role="tabpanel">
          <div class="panel-header">
            <div class="panel-header-top">
              <div>
                <div class="panel-eyebrow" id="panel-eyebrow"></div>
                <h2 class="panel-title" id="panel-title"></h2>
              </div>
              <div class="panel-stepper">
                <button type="button" class="stepper-btn" id="panel-prev" aria-label="Mục trước">${icon('arrow-left', 16, 1.9)}</button>
                <button type="button" class="stepper-btn" id="panel-next" aria-label="Mục tiếp theo">${icon('arrow-right', 16, 1.9)}</button>
              </div>
            </div>
            <div class="subtabs-row" id="panel-subtabs"></div>
          </div>
          <div class="panel-body" id="panel-body"></div>
        </section>
      `.trim();
      panelShellEl = tpl.content.firstElementChild;
      deckMainEl.appendChild(panelShellEl);
    }
    return panelShellEl;
  }

  function activateTabPane(sectionId) {
    const sub = getActiveSubtabKey(sectionId);
    const cacheKey = sub ? `${sectionId}:${sub.val}` : sectionId;
    const subtabsContainer = document.getElementById('panel-subtabs');
    const bodyEl = document.getElementById('panel-body');

    let content = null;

    if (!subtabBarCache.has(sectionId)) {
      content = getSectionContent(sectionId);
      if (content.subtabsHtml) {
        const group = document.createElement('div');
        group.className = 'subtabs-group is-hidden';
        group.setAttribute('role', 'tablist');
        group.innerHTML = content.subtabsHtml;
        subtabsContainer.appendChild(group);
        subtabBarCache.set(sectionId, group);
      } else {
        subtabBarCache.set(sectionId, null);
      }
    }

    const nextBar = subtabBarCache.get(sectionId);
    if (activeSubtabBarEl && activeSubtabBarEl !== nextBar) {
      activeSubtabBarEl.classList.add('is-hidden');
    }
    if (nextBar) {
      subtabsContainer.style.display = '';
      nextBar.classList.remove('is-hidden');
      if (sub) {
        nextBar.querySelectorAll(`[data-subtab="${sub.prop}"]`).forEach((btn) => {
          const active = btn.getAttribute('data-val') === sub.val;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
    } else {
      subtabsContainer.style.display = 'none';
    }
    activeSubtabBarEl = nextBar;

    if (!paneCache.has(cacheKey)) {
      if (!content) content = getSectionContent(sectionId);
      const pane = document.createElement('div');
      pane.className = 'tab-pane is-hidden';
      pane.setAttribute('data-pane-key', cacheKey);
      pane.innerHTML = content.bodyHtml;
      bodyEl.appendChild(pane);
      paneCache.set(cacheKey, pane);
    }

    const nextPane = paneCache.get(cacheKey);
    if (activePaneEl && activePaneEl !== nextPane) {
      activePaneEl.classList.add('is-hidden');
    }
    nextPane.classList.remove('is-hidden');
    activePaneEl = nextPane;
    bodyEl.scrollTop = 0;
  }

  /* ========================================================================
     Section 00: Hero (Tổng quan)
     ======================================================================== */
  function renderHero() {
    return `
      <section class="hero-stage" aria-label="Tổng quan PVI GoTrip">
        <h1 class="hero-title">
          <span class="hero-title-sub">Bảo hiểm du lịch quốc tế</span>
          <span class="hero-title-brand"><span class="brand-navy">PVI</span>&nbsp;<span class="brand-red">Go</span><span class="brand-navy">Trip</span></span>
        </h1>
        <p class="hero-subtitle">An tâm trọn vẹn trên mọi hành trình từ Việt Nam ra thế giới.</p>
        <div class="hero-highlights">
          ${DATA.heroHighlights
            .map(
              (h) => `
            <div class="hero-highlight">
              ${icon(h.icon, 34, 1.65, 'hero-highlight-icon')}
              <div>
                <div class="hero-highlight-title">${escapeHtml(h.title)}</div>
                <div class="hero-highlight-desc">${escapeHtml(h.desc)}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="hero-actions">
          <button type="button" class="btn-pill btn-white" data-goto="quyen-loi">Xem quyền lợi bảo hiểm</button>
          <a class="btn-pill btn-red" href="${escapeHtml(CONFIG.pdfUrl)}" download="${escapeHtml(CONFIG.pdfFileName)}">${icon('download', 16, 2)}<span>Tải Quy tắc bảo hiểm PDF</span></a>
        </div>
        <div class="hero-meta-note">Theo Quy tắc ban hành kèm Quyết định số 491/QĐ-PVIBH ngày 27/06/2025 của Tổng công ty Bảo hiểm PVI &middot; Phân phối qua Hồng Ngọc Hà Travel</div>
      </section>
    `;
  }

  /* ========================================================================
     Section 01 / 07: Quyền lợi bảo hiểm (SOB đơn giản, tinh gọn)
     ======================================================================== */
  function renderSobTable(items) {
    return `
      <div class="sob-table-wrap">
        <table class="sob-table">
          <thead>
            <tr>
              <th class="col-num">STT</th>
              <th>Quyền lợi bảo hiểm</th>
              <th>Tóm tắt phạm vi</th>
              <th class="col-scope">Áp dụng</th>
            </tr>
          </thead>
          <tbody>
            ${items
              .map(
                (item) => `
              <tr>
                <td class="col-num"><span class="num-circle">${escapeHtml(item.num)}</span></td>
                <td class="col-name"><strong>${escapeHtml(item.title)}</strong></td>
                <td class="col-desc">${escapeHtml(item.summary)}</td>
                <td class="col-scope">
                  <span class="scope-tag${item.scope === 'roundtrip' ? ' is-roundtrip' : ''}">${escapeHtml(item.scopeLabel)}</span>
                  ${item.scopeNote ? `<div class="scope-subnote">${escapeHtml(item.scopeNote)}</div>` : ''}
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderBenefits() {
    const tabs = [
      { id: 'chinh', label: '01 · Quyền lợi chính' },
      { id: 'mo-rong', label: '02 · Điều khoản mở rộng' },
      { id: 'bo-sung', label: '03 · Quyền lợi bổ sung' }
    ];
    const subtabsHtml = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.benefitTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.benefitTab === t.id}" data-subtab="benefitTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    const pdfFooter = `
      <div class="section-footnote">
        <strong>Đối chiếu chi tiết:</strong> Số tiền bảo hiểm, giới hạn chi trả và điều kiện cụ thể từng quyền lợi được quy định tại <strong>Bảng quyền lợi bảo hiểm</strong> đính kèm Hợp đồng / Giấy chứng nhận bảo hiểm và <a href="${escapeHtml(CONFIG.pdfUrl)}" download="${escapeHtml(CONFIG.pdfFileName)}">Quy tắc bảo hiểm PVI GoTrip (PDF)</a>.
      </div>
    `;

    let bodyHtml = '';
    if (state.benefitTab === 'chinh') {
      bodyHtml = `
        <p class="section-lead">
          Tóm tắt quyền lợi áp dụng cho chuyến đi <strong>một chiều</strong> hoặc <strong>khứ hồi</strong> xuất phát từ Việt Nam ra nước ngoài theo lịch trình, phân phối qua Hồng Ngọc Hà Travel và bảo hiểm bởi <strong>Bảo hiểm PVI</strong> theo Quyết định số 491/QĐ-PVIBH ngày 27/06/2025.
        </p>
        <div class="kpi-grid">
          ${DATA.benefitKpis
            .map(
              (k) => `
            <div class="kpi-card${k.featured ? ' is-featured' : ''}">
              <div class="kpi-eyebrow">
                <span class="kpi-icon-wrap">${icon(k.icon, 16, 1.9)}</span>
                <span>${escapeHtml(k.eyebrow)}</span>
              </div>
              <div class="kpi-value">${escapeHtml(k.value)}</div>
              <div class="kpi-sub">${escapeHtml(k.sub)}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="section-subhead"><span>Tóm tắt quyền lợi bảo hiểm chính</span></div>
        ${renderSobTable(DATA.mainBenefits)}
        ${pdfFooter}
      `;
    } else if (state.benefitTab === 'mo-rong') {
      bodyHtml = `
        <p class="section-lead">
          Trên cơ sở tuân thủ Quy tắc bảo hiểm và đóng phí theo Hợp đồng bảo hiểm, Quý khách có thể tham gia mở rộng thêm các điều khoản sau:
        </p>
        ${renderSobTable(DATA.extensions)}
        ${pdfFooter}
      `;
    } else {
      bodyHtml = `
        <p class="section-lead">
          Khi đã tham gia Phạm vi bảo hiểm chính và đóng phí bổ sung, Quý khách được bảo vệ thêm các quyền lợi về chuyến đi, hành lý, giấy tờ và trách nhiệm cá nhân:
        </p>
        ${renderSobTable(DATA.supplementalBenefits)}
        ${pdfFooter}
      `;
    }

    return { subtabsHtml, bodyHtml };
  }

  /* ========================================================================
     Section 02 / 07: Đối tượng & định nghĩa
     ======================================================================== */
  function renderDefinitionsGrid() {
    const q = normalizeVi(state.defQuery.trim());
    const filtered = q
      ? DEF_INDEX.filter((item) => item.haystack.includes(q)).map((item) => item.entry)
      : DATA.definitions;

    const countEl = document.getElementById('def-count');
    if (countEl) {
      countEl.textContent = q
        ? `Hiển thị ${filtered.length} / ${DATA.definitions.length} định nghĩa`
        : `${DATA.definitions.length} định nghĩa`;
    }

    if (!filtered.length) {
      return `<div class="notice-banner">${icon('search', 18, 2)}<div>Không tìm thấy định nghĩa phù hợp với từ khóa <strong>“${escapeHtml(state.defQuery)}”</strong>.</div></div>`;
    }

    return `
      <div class="defs-grid">
        ${filtered
          .map(
            ([num, ic, title, text]) => `
          <article class="def-card">
            <div class="def-card-top">
              <span class="def-icon-box">${icon(ic, 20, 1.8)}</span>
              <span class="def-num">${escapeHtml(num)}</span>
            </div>
            <h3 class="def-title">${escapeHtml(title)}</h3>
            <p class="def-text">${escapeHtml(text)}</p>
          </article>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderEligibility() {
    const tabs = [
      { id: 'doi-tuong', label: '01 · Đối tượng & thời hạn' },
      { id: 'dinh-nghia', label: '02 · Định nghĩa chính (48)' },
      { id: 'hoan-phi', label: '03 · Hoàn phí & điều kiện chung' }
    ];
    const subtabsHtml = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.eligibilityTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.eligibilityTab === t.id}" data-subtab="eligibilityTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    let bodyHtml = '';
    if (state.eligibilityTab === 'doi-tuong') {
      bodyHtml = `
        <p class="section-lead">Người được bảo hiểm và chuyến đi tham gia <strong>PVI GoTrip</strong> cần đáp ứng các điều kiện chính sau:</p>
        <ul class="checklist">
          ${DATA.eligibilityChecklist
            .map(
              (html) => `
            <li class="checklist-item">
              <span class="check-badge">${icon('check', 14, 2.6)}</span>
              <span>${html}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      `;
    } else if (state.eligibilityTab === 'dinh-nghia') {
      bodyHtml = `
        <div class="def-toolbar">
          <div class="search-box">
            ${icon('search', 16, 2)}
            <input type="text" id="def-search-input" class="search-input" placeholder="Tìm nhanh trong 48 định nghĩa..." value="${escapeHtml(state.defQuery)}" aria-label="Tìm nhanh định nghĩa" />
            ${state.defQuery ? '<button type="button" class="search-clear" data-action="clear-def-search" aria-label="Xóa từ khóa">&times;</button>' : ''}
          </div>
          <span class="search-count" id="def-count">${DATA.definitions.length} định nghĩa</span>
        </div>
        <div id="defs-grid-wrap">${renderDefinitionsGrid()}</div>
      `;
    } else {
      bodyHtml = `
        <p class="section-lead">Quy định chấm dứt Hợp đồng bảo hiểm <strong>trước ngày bắt đầu thời hạn bảo hiểm</strong> (bên yêu cầu phải thông báo bằng văn bản trước ngày định chấm dứt):</p>
        <div class="kpi-grid">
          ${DATA.refundRules
            .map(
              (r) => `
            <div class="kpi-card${r.tone === 'featured' ? ' is-featured' : ''}">
              <div class="kpi-eyebrow"><span>HOÀN PHÍ</span></div>
              <div class="kpi-value" style="font-size:clamp(19px,1.9vw,24px)">${escapeHtml(r.badge)}</div>
              <div class="kpi-sub" style="font-weight:600;margin-top:8px;color:${r.tone === 'featured' ? '#fff' : 'var(--ink-primary)'}">${escapeHtml(r.title)}</div>
              <div class="kpi-sub" style="margin-top:4px">${escapeHtml(r.desc)}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="section-subhead"><span>Các điều kiện chung khác</span></div>
        <div class="clauses-grid">
          ${DATA.generalClauses
            .map(
              (c) => `
            <article class="clause-card">
              <h3>${escapeHtml(c.title)}</h3>
              <p>${escapeHtml(c.body)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    }

    return { subtabsHtml, bodyHtml };
  }

  /* ========================================================================
     Section 03 / 07: Quy trình bồi thường (xử lý hồ sơ offline thực tế)
     ======================================================================== */
  function renderClaims() {
    const tabs = [
      { id: 'cac-buoc', label: '01 · Quy trình nộp hồ sơ' },
      { id: 'chung-tu', label: '02 · Danh mục chứng từ' }
    ];
    const subtabsHtml = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.claimTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.claimTab === t.id}" data-subtab="claimTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    const statsHtml = `
      <div class="stats-strip">
        ${DATA.claimStats
          .map(
            (s) => `
          <div class="stat-tile">
            <div class="stat-tile-title">${escapeHtml(s.title)}</div>
            <div class="stat-tile-desc">${escapeHtml(s.desc)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    let tabContent = '';
    if (state.claimTab === 'cac-buoc') {
      tabContent = `
        <div class="claims-offline-grid">
          <div class="offline-steps-card">
            <div class="offline-card-title">05 bước yêu cầu trả tiền bảo hiểm</div>
            <ol class="offline-steps-list">
              ${DATA.claimSteps
                .map(
                  (s) => `
                <li class="offline-step-item">
                  <span class="num-circle">${escapeHtml(s.num)}</span>
                  <div>
                    <div class="offline-step-head">${escapeHtml(s.title)}</div>
                    <p class="offline-step-desc">${escapeHtml(s.desc)}</p>
                  </div>
                </li>
              `
                )
                .join('')}
            </ol>
          </div>

          <div class="offline-aside">
            <div class="offline-card">
              <div class="offline-card-title">Tiếp nhận thông báo &amp; biểu mẫu hồ sơ</div>
              <p class="offline-card-text">
                Hiện tại, hồ sơ bồi thường Bảo hiểm du lịch quốc tế <strong>PVI GoTrip</strong> được <strong>Bảo hiểm PVI</strong> tiếp nhận và giải quyết theo hình thức <strong>nộp hồ sơ bản gốc / bản sao hợp lệ</strong> (trực tiếp hoặc chuyển phát nhanh). Quý khách có thể tải trực tiếp các biểu mẫu dưới đây hoặc liên hệ tổng đài để được hướng dẫn:
              </p>
              <div class="offline-contact-pills">
                ${CONFIG.hotlines
                  .map(
                    (h) => `<a class="offline-contact-pill" href="${escapeHtml(h.href)}">${icon('phone', 14, 2)}<span>${escapeHtml(h.display)}</span></a>`
                  )
                  .join('')}
                <a class="offline-contact-pill is-sos" href="${escapeHtml(CONFIG.sosHotline.href)}">${icon('phone', 14, 2)}<span>SOS 24/7: ${escapeHtml(CONFIG.sosHotline.display)}</span></a>
                <a class="offline-contact-pill" href="mailto:${escapeHtml(CONFIG.claimEmail)}">${icon('mail', 14, 2)}<span>${escapeHtml(CONFIG.claimEmail)}</span></a>
              </div>
              <div class="claim-files-wrap">
                <div class="claim-files-label">Biểu mẫu &amp; hướng dẫn tải trực tiếp</div>
                <div class="claim-files-list">
                  ${CONFIG.claimFiles
                    .map(
                      (f) => `
                    <a class="claim-file-row" href="${escapeHtml(f.url)}" download="${escapeHtml(f.fileName)}">
                      <span class="claim-file-left">
                        ${icon('download', 15, 2)}
                        <span>${escapeHtml(f.label)}</span>
                      </span>
                      <span class="claim-file-ext${f.ext === 'PDF' ? ' is-pdf' : ''}">${escapeHtml(f.ext)}</span>
                    </a>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <div class="offline-actions">
                <button type="button" class="pager-btn is-primary" data-subtab="claimTab" data-val="chung-tu">Xem danh mục chứng từ &rarr;</button>
                <a class="pager-btn" href="${escapeHtml(CONFIG.pdfUrl)}" download="${escapeHtml(CONFIG.pdfFileName)}">Quy tắc PDF</a>
              </div>
            </div>

            <div class="offline-dark-card">
              <div class="offline-dark-eyebrow">LƯU Ý QUAN TRỌNG</div>
              <ul class="offline-dark-list">
                <li><strong>Cứu trợ &amp; bảo lãnh viện phí:</strong> Với trường hợp cần vận chuyển y tế cấp cứu, hồi hương hoặc điều trị nội trú ở nước ngoài thuộc phạm vi bảo hiểm có chi phí dự kiến <strong>trên 2.500 USD</strong>, vui lòng liên hệ ngay Tổng đài cứu trợ toàn cầu <strong>SOS 24/7: ${escapeHtml(CONFIG.sosHotline.display)}</strong> để Bảo hiểm PVI ủy quyền trước khi thu xếp dịch vụ.</li>
                <li><strong>Mốc 24 giờ:</strong> Trình báo tổn thất hành lý, giấy tờ tùy thân trong vòng 24 giờ theo quy định hoặc nhập viện trong vòng 24 giờ kể từ khi nhập cảnh trở về Việt Nam đối với quyền lợi điều trị tiếp tại Việt Nam.</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else {
      const cats = [
        { id: 'all', label: `Tất cả (${DATA.claimDocuments.length})` },
        { id: 'chung', label: 'Hồ sơ chung' },
        { id: 'yte', label: 'Y tế & Tai nạn' },
        { id: 'chuyendi', label: 'Hủy / Trễ chuyến' },
        { id: 'hanhly', label: 'Hành lý' },
        { id: 'giayto', label: 'Mất giấy tờ' },
        { id: 'tuvong', label: 'Tử vong' }
      ];
      const checkedCount = state.checkedDocs.size;

      tabContent = `
        <div class="filter-chips" id="doc-filter-chips">
          ${cats
            .map(
              (c) =>
                `<button type="button" class="chip-btn${state.docCategory === c.id ? ' is-active' : ''}" data-doc-cat="${c.id}">${escapeHtml(c.label)}</button>`
            )
            .join('')}
        </div>
        <div class="doc-progress-bar-row">
          <span>Tích chọn để tự kiểm tra hồ sơ cần chuẩn bị: <strong id="doc-checked-count">${checkedCount} / ${DATA.claimDocuments.length} mục</strong></span>
          <button type="button" class="doc-reset-btn" id="doc-reset-btn" data-action="reset-docs" style="${checkedCount > 0 ? '' : 'display:none'}">Bỏ chọn tất cả</button>
        </div>
        <div class="doc-list" id="doc-list">
          ${DATA.claimDocuments
            .map((d) => {
              const checked = state.checkedDocs.has(d.id);
              const hidden = state.docCategory !== 'all' && d.cat !== state.docCategory;
              return `
              <label class="doc-item${checked ? ' is-checked' : ''}${hidden ? ' is-hidden' : ''}" data-doc-item-cat="${d.cat}">
                <input type="checkbox" data-doc-id="${d.id}" ${checked ? 'checked' : ''} />
                <div>
                  <span class="doc-cat">${escapeHtml(d.catLabel)}</span>
                  <div class="doc-text">${escapeHtml(d.text)}</div>
                </div>
              </label>
            `;
            })
            .join('')}
        </div>
        <div class="section-footnote">
          <strong>Lưu ý kiểm tra &amp; hoàn thiện hồ sơ:</strong> Bảo hiểm PVI sẽ kiểm tra sơ bộ hồ sơ thuộc phạm vi bảo hiểm trước khi hướng dẫn Quý khách hoàn thiện, bổ sung chứng từ hoặc dịch thuật công chứng theo Quy tắc bảo hiểm (nếu cần). Tải biểu mẫu đính kèm:
          ${CONFIG.claimFiles
            .map(
              (f) => `<a href="${escapeHtml(f.url)}" download="${escapeHtml(f.fileName)}">${escapeHtml(f.shortLabel)} (${escapeHtml(f.ext)})</a>`
            )
            .join(' &middot; ')}.
        </div>
      `;
    }

    return { subtabsHtml, bodyHtml: statsHtml + tabContent };
  }

  /* ========================================================================
     Section 04 / 07: Các điểm loại trừ
     ======================================================================== */
  function renderExclusions() {
    const tabs = [
      { id: 'chung', label: '01 · Loại trừ chung (19)' },
      { id: 'bo-sung', label: '02 · Loại trừ bổ sung & riêng' }
    ];
    const subtabsHtml = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.exclTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.exclTab === t.id}" data-subtab="exclTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    const groups = state.exclTab === 'chung' ? DATA.generalExclusions : DATA.supplementalExclusions;
    const lead =
      state.exclTab === 'chung'
        ? 'Bảo hiểm PVI không chi trả quyền lợi bảo hiểm trong các trường hợp sau:'
        : 'Ngoài các điểm loại trừ chung, quyền lợi bổ sung và từng quyền lợi cụ thể có các điểm loại trừ riêng sau:';

    const bodyHtml = `
      <p class="section-lead">${lead}</p>
      <div class="excl-grid">
        ${groups
          .map(
            (g) => `
          <article class="excl-card">
            <div class="excl-card-head">
              <h3 class="excl-card-title">${escapeHtml(g.title)}</h3>
            </div>
            <ul class="excl-list">
              ${g.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </article>
        `
          )
          .join('')}
      </div>
    `;

    return { subtabsHtml, bodyHtml };
  }

  /* ========================================================================
     Section 05 / 07: Xác nhận khi tham gia bảo hiểm (Declaration)
     ======================================================================== */
  function renderTerms() {
    const hnhPrivacyHtml = CONFIG.hnhPrivacyUrl
      ? `<a href="${escapeHtml(CONFIG.hnhPrivacyUrl)}" target="_blank" rel="noopener">Chính sách bảo mật của Hồng Ngọc Hà</a>`
      : 'Chính sách bảo mật của Hồng Ngọc Hà';

    const privacyClauseHtml = `Đồng ý để Bảo hiểm PVI / Công ty cứu trợ toàn cầu và đơn vị phối hợp giải quyết bồi thường xử lý dữ liệu cá nhân cho mục đích xác minh thông tin chuyến đi, giải quyết quyền lợi và chi trả tiền bảo hiểm. Việc xử lý dữ liệu cá nhân thực hiện theo <a href="${escapeHtml(CONFIG.privacyUrl)}" target="_blank" rel="noopener">Chính sách bảo vệ dữ liệu cá nhân của Bảo hiểm PVI</a> và ${hnhPrivacyHtml}.`;

    const bodyHtml = `
      <p class="section-lead">
        Khi lựa chọn và thanh toán phí bảo hiểm <strong>PVI GoTrip</strong> thành công với Hồng Ngọc Hà Travel, Quý khách xác nhận các nội dung sau:
      </p>
      <ol class="confirm-list">
        ${DATA.confirmations
          .map(
            (c) => `
          <li class="confirm-item">
            <span class="confirm-num">${escapeHtml(c.num)}</span>
            <span>${c.dynamicPrivacy ? privacyClauseHtml : c.html}</span>
          </li>
        `
          )
          .join('')}
      </ol>
      <div class="section-footnote">
        <strong>Cơ sở pháp lý &amp; giải quyết tranh chấp:</strong> ${escapeHtml(CONFIG.decisionRef)}. Mọi tranh chấp giữa các bên, nếu không giải quyết được bằng thương lượng, sẽ đưa ra giải quyết tại Tòa án có thẩm quyền của Việt Nam (thời hiệu khởi kiện: <strong>03 năm</strong> kể từ thời điểm phát sinh tranh chấp).
      </div>
    `;
    return { subtabsHtml: '', bodyHtml };
  }

  /* ========================================================================
     Section 06 / 07: Câu hỏi thường gặp
     ======================================================================== */
  function renderFaq() {
    const subtabsHtml = DATA.faqTabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.faqTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.faqTab === t.id}" data-subtab="faqTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    const activeGroup = DATA.faqTabs.find((t) => t.id === state.faqTab) || DATA.faqTabs[0];
    const bodyHtml = `
      <div class="faq-list">
        ${activeGroup.items
          .map((item, i) => {
            const key = `${activeGroup.id}-${i}`;
            const open = state.openFaqKey === key;
            return `
            <div class="faq-item${open ? ' is-open' : ''}">
              <button type="button" class="faq-q" data-faq-key="${key}" aria-expanded="${open}">
                <span>${escapeHtml(item.q)}</span>
                <span class="faq-plus" aria-hidden="true">${open ? '&minus;' : '+'}</span>
              </button>
              <div class="faq-a${open ? '' : ' is-hidden'}">${item.a}</div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;

    return { subtabsHtml, bodyHtml };
  }

  /* ========================================================================
     Section 07 / 07: Liên hệ & hỗ trợ
     ======================================================================== */
  function renderContact() {
    const bodyHtml = `
      <p class="section-lead">
        Bảo hiểm PVI hỗ trợ tra cứu quyền lợi, hướng dẫn hồ sơ và tiếp nhận yêu cầu bồi thường cho khách hàng tham gia bảo hiểm <strong>PVI GoTrip</strong> với Hồng Ngọc Hà Travel.
      </p>
      <div class="contact-grid">
        <div class="hotline-card">
          <div class="hotline-head">
            <span class="hotline-icon">${icon('phone', 18, 1.9)}</span>
            <div>
              <div class="hotline-eyebrow">Tổng đài &middot; Hotline</div>
              <div class="hotline-sub">Hỗ trợ tra cứu quyền lợi &amp; hồ sơ</div>
            </div>
          </div>
          ${CONFIG.hotlines
            .map(
              (h) => `
            <div class="hotline-row">
              <div>
                <div class="hotline-num">${escapeHtml(h.display)}</div>
                ${h.note ? `<div class="hotline-meta">${escapeHtml(h.note)}</div>` : ''}
              </div>
              <a class="call-pill" href="${escapeHtml(h.href)}">${icon('phone', 14, 2)}<span>Gọi ngay</span></a>
            </div>
          `
            )
            .join('')}
          <div class="hotline-row is-sos">
            <div>
              <div class="hotline-sos-badge">CỨU TRỢ TOÀN CẦU SOS · 24/7</div>
              <div class="hotline-num">${escapeHtml(CONFIG.sosHotline.display)}</div>
              <div class="hotline-meta">${escapeHtml(CONFIG.sosHotline.note)}</div>
            </div>
            <a class="call-pill" href="${escapeHtml(CONFIG.sosHotline.href)}">${icon('phone', 14, 2)}<span>Gọi SOS</span></a>
          </div>
        </div>

        <div class="contact-stack">
          <div class="contact-card">
            <div class="contact-card-head">
              <span class="contact-card-icon">${icon('shield', 18, 1.9)}</span>
              <div>
                <h3>Về đơn bảo hiểm</h3>
                <div class="contact-card-sub">Thông tin hợp đồng, phí, hoàn phí</div>
              </div>
            </div>
            <div class="email-line">
              ${icon('mail', 16, 1.85)}
              <a href="mailto:${escapeHtml(CONFIG.policyEmail)}">${escapeHtml(CONFIG.policyEmail)}</a>
            </div>
          </div>

          <div class="contact-card">
            <div class="contact-card-head">
              <span class="contact-card-icon">${icon('file-text', 18, 1.9)}</span>
              <div>
                <h3>Về hồ sơ bồi thường</h3>
                <div class="contact-card-sub">Thông báo sự cố, hướng dẫn chứng từ &amp; nộp hồ sơ</div>
              </div>
            </div>
            <div class="email-line">
              ${icon('mail', 16, 1.85)}
              <a href="mailto:${escapeHtml(CONFIG.claimEmail)}">${escapeHtml(CONFIG.claimEmail)}</a>
            </div>
            <div class="contact-downloads">
              <div class="contact-downloads-label">Tải biểu mẫu &amp; hướng dẫn:</div>
              <div class="contact-downloads-row">
                ${CONFIG.claimFiles
                  .map(
                    (f) =>
                      `<a class="contact-dl-chip" href="${escapeHtml(f.url)}" download="${escapeHtml(f.fileName)}">${icon('download', 13, 2)}<span>${escapeHtml(f.shortLabel)}</span></a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer class="attribution-card">
        <div>
          <div class="attr-eyebrow">Đơn vị bảo hiểm</div>
          <div class="attr-name">${escapeHtml(CONFIG.insurerUnitName)}</div>
          <p class="attr-desc">${escapeHtml(CONFIG.insurerUnitDesc)}</p>
        </div>
        <div class="attr-logos">
          <a class="brand-link" href="${escapeHtml(CONFIG.pviUrl)}" target="_blank" rel="noopener" title="Bảo hiểm PVI">
            <img class="logo-pvi" src="./assets/pvi-logo.png" alt="Bảo hiểm PVI" />
          </a>
          <span class="brand-divider" aria-hidden="true"></span>
          <a class="brand-link" href="${escapeHtml(CONFIG.hnhUrl)}" target="_blank" rel="noopener" title="Hồng Ngọc Hà Travel">
            <img class="logo-hnh" src="./assets/hnh-logo.png" alt="Hồng Ngọc Hà Travel" />
          </a>
        </div>
      </footer>
    `;

    return { subtabsHtml: '', bodyHtml };
  }

  /* ========================================================================
     Master Render & Targeted In-Place DOM Updaters
     ======================================================================== */
  function getSectionContent(sectionId) {
    switch (sectionId) {
      case 'quyen-loi':
        return renderBenefits();
      case 'doi-tuong':
        return renderEligibility();
      case 'boi-thuong':
        return renderClaims();
      case 'loai-tru':
        return renderExclusions();
      case 'dieu-khoan':
        return renderTerms();
      case 'hoi-dap':
        return renderFaq();
      case 'lien-he':
        return renderContact();
      default:
        return null;
    }
  }

  function renderSection(scrollPill) {
    const idx = DATA.nav.findIndex((n) => n.id === state.sectionId);
    const navItem = DATA.nav[idx >= 0 ? idx : 0];

    if (navItem.id === 'tong-quan') {
      ensureHeroEl().classList.remove('is-hidden');
      if (panelShellEl) panelShellEl.classList.add('is-hidden');
    } else {
      if (heroEl) heroEl.classList.add('is-hidden');
      const panel = ensurePanelShellEl();
      panel.classList.remove('is-hidden');
      panel.setAttribute('aria-label', navItem.title);
      document.getElementById('panel-eyebrow').textContent = `${navItem.index} · ${CONFIG.productName.toUpperCase()}`;
      document.getElementById('panel-title').textContent = navItem.title;

      const prevId = idx > 0 ? DATA.nav[idx - 1].id : '';
      const nextId = idx < DATA.nav.length - 1 ? DATA.nav[idx + 1].id : '';
      const prevBtn = document.getElementById('panel-prev');
      const nextBtn = document.getElementById('panel-next');
      prevBtn.setAttribute('data-goto', prevId);
      prevBtn.disabled = !prevId;
      nextBtn.setAttribute('data-goto', nextId);
      nextBtn.disabled = !nextId;

      activateTabPane(navItem.id);
    }

    document.title = navItem.id === 'tong-quan'
      ? 'Bảo hiểm du lịch quốc tế PVI GoTrip'
      : `${navItem.title} — PVI GoTrip`;

    syncNav(scrollPill);
  }

  function syncDocCounter() {
    const count = state.checkedDocs.size;
    const countEl = document.getElementById('doc-checked-count');
    const resetBtn = document.getElementById('doc-reset-btn');
    if (countEl) countEl.textContent = `${count} / ${DATA.claimDocuments.length} mục`;
    if (resetBtn) resetBtn.style.display = count > 0 ? '' : 'none';
  }

  function goToSection(sectionId, pushHash) {
    if (!sectionId || !DATA.nav.some((n) => n.id === sectionId)) return;
    const changed = state.sectionId !== sectionId;
    state.sectionId = sectionId;
    if (pushHash !== false) {
      const targetHash = `#${sectionId}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }
    if (changed || !deckMainEl.firstElementChild) {
      renderSection(true);
    }
  }

  /* ========================================================================
     Event Delegation
     ======================================================================== */
  document.addEventListener('click', function (e) {
    const gotoEl = e.target.closest('[data-goto]');
    if (gotoEl && !gotoEl.disabled) {
      const target = gotoEl.getAttribute('data-goto');
      if (target) goToSection(target, true);
      return;
    }

    const subtabEl = e.target.closest('[data-subtab]');
    if (subtabEl) {
      const key = subtabEl.getAttribute('data-subtab');
      const val = subtabEl.getAttribute('data-val');
      if (key && val && state[key] !== val) {
        state[key] = val;
        activateTabPane(state.sectionId);
      }
      return;
    }

    const docCatEl = e.target.closest('[data-doc-cat]');
    if (docCatEl) {
      const cat = docCatEl.getAttribute('data-doc-cat');
      if (cat && cat !== state.docCategory) {
        state.docCategory = cat;
        document.querySelectorAll('#doc-filter-chips .chip-btn').forEach((chip) => {
          chip.classList.toggle('is-active', chip.getAttribute('data-doc-cat') === cat);
        });
        document.querySelectorAll('#doc-list .doc-item').forEach((item) => {
          const match = cat === 'all' || item.getAttribute('data-doc-item-cat') === cat;
          item.classList.toggle('is-hidden', !match);
        });
      }
      return;
    }

    const faqEl = e.target.closest('[data-faq-key]');
    if (faqEl) {
      const key = faqEl.getAttribute('data-faq-key');
      const prevKey = state.openFaqKey;
      const nextKey = prevKey === key ? null : key;
      state.openFaqKey = nextKey;

      if (prevKey) {
        const prevBtn = document.querySelector(`[data-faq-key="${prevKey}"]`);
        if (prevBtn) {
          prevBtn.setAttribute('aria-expanded', 'false');
          prevBtn.parentElement.classList.remove('is-open');
          const plus = prevBtn.querySelector('.faq-plus');
          if (plus) plus.textContent = '+';
          if (prevBtn.nextElementSibling) prevBtn.nextElementSibling.classList.add('is-hidden');
        }
      }
      if (nextKey) {
        faqEl.setAttribute('aria-expanded', 'true');
        faqEl.parentElement.classList.add('is-open');
        const plus = faqEl.querySelector('.faq-plus');
        if (plus) plus.textContent = '−';
        if (faqEl.nextElementSibling) faqEl.nextElementSibling.classList.remove('is-hidden');
      }
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'reset-docs') {
        state.checkedDocs.clear();
        document.querySelectorAll('#doc-list .doc-item').forEach((item) => {
          item.classList.remove('is-checked');
          const cb = item.querySelector('input[type="checkbox"]');
          if (cb) cb.checked = false;
        });
        syncDocCounter();
      } else if (action === 'clear-def-search') {
        state.defQuery = '';
        const inp = document.getElementById('def-search-input');
        const wrap = document.getElementById('defs-grid-wrap');
        if (inp) {
          inp.value = '';
          inp.focus();
        }
        actionEl.remove();
        if (wrap) wrap.innerHTML = renderDefinitionsGrid();
      }
    }
  });

  document.addEventListener('change', function (e) {
    const cb = e.target.closest('[data-doc-id]');
    if (!cb) return;
    const id = cb.getAttribute('data-doc-id');
    if (cb.checked) state.checkedDocs.add(id);
    else state.checkedDocs.delete(id);
    const label = cb.closest('.doc-item');
    if (label) label.classList.toggle('is-checked', cb.checked);
    syncDocCounter();
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'def-search-input') {
      state.defQuery = e.target.value;
      const wrap = document.getElementById('defs-grid-wrap');
      if (wrap) wrap.innerHTML = renderDefinitionsGrid();
      const box = e.target.parentElement;
      const existingClear = box.querySelector('.search-clear');
      if (state.defQuery && !existingClear) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-clear';
        btn.dataset.action = 'clear-def-search';
        btn.setAttribute('aria-label', 'Xóa từ khóa');
        btn.innerHTML = '&times;';
        box.appendChild(btn);
      } else if (!state.defQuery && existingClear) {
        existingClear.remove();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const idx = DATA.nav.findIndex((n) => n.id === state.sectionId);
    if (e.key === 'ArrowRight' && idx < DATA.nav.length - 1) {
      goToSection(DATA.nav[idx + 1].id, true);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      goToSection(DATA.nav[idx - 1].id, true);
    }
  });

  window.addEventListener('hashchange', function () {
    const hashId = window.location.hash.replace(/^#/, '');
    if (hashId && DATA.nav.some((n) => n.id === hashId) && hashId !== state.sectionId) {
      goToSection(hashId, false);
    }
  });

  /* Bootstrap */
  initStaticAssets();
  const initialHash = window.location.hash.replace(/^#/, '');
  if (initialHash && DATA.nav.some((n) => n.id === initialHash)) {
    state.sectionId = initialHash;
  }
  renderSection(true);
})();
