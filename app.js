/**
 * Ứng dụng giao diện tương tác cho trang Bảo hiểm du lịch quốc tế PVI GoTrip
 * Thuần Vanilla JS — mở trực tiếp bằng file:// hoặc deploy static lên pvi.com.vn
 */

(function () {
  'use strict';

  const CONFIG = window.GOTRIP_CONFIG;
  const DATA = window.GOTRIP_DATA;

  const state = {
    sectionId: 'tong-quan',
    benefitTab: 'chinh',     // 'chinh' | 'mo-rong' | 'bo-sung' | 'bang-han-muc'
    eligibilityTab: 'doi-tuong', // 'doi-tuong' | 'dinh-nghia' | 'hoan-phi'
    claimTab: 'cac-buoc',    // 'cac-buoc' | 'chung-tu' | 'trang-thai'
    exclTab: 'chung',        // 'chung' | 'bo-sung'
    faqTab: 'dieu-kien',
    claimStepIdx: 0,
    claimStatusIdx: 0,
    docCategory: 'all',
    checkedDocs: new Set(),
    expandedBenefits: new Set(),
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
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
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

  /* Pre-normalize definitions once at startup for zero-jank instant filtering */
  const DEF_INDEX = DATA.definitions.map((entry) => ({
    entry,
    haystack: `${entry[0]} ${normalizeVi(entry[2])} ${normalizeVi(entry[3])}`
  }));

  /* ========================================================================
     DOM Refs & Nav (mounted once; only classes & transform mutate)
     ======================================================================== */
  const navDesktopEl = document.getElementById('nav-desktop');
  const navCompactEl = document.getElementById('nav-compact');
  const navProgressEl = document.getElementById('nav-progress');
  const headerCtaWrapEl = document.getElementById('header-cta-wrap');
  const deckMainEl = document.getElementById('deck-main');
  const planeImgEl = document.getElementById('plane-img');
  const pdfModalEl = document.getElementById('pdf-modal');

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || '').trim());
  }

  function initStaticAssets() {
    if (planeImgEl) {
      planeImgEl.src = CONFIG.planeImageUrl;
      planeImgEl.addEventListener('error', function () {
        if (planeImgEl.dataset.fallbackApplied) return;
        planeImgEl.dataset.fallbackApplied = '1';
        planeImgEl.src = CONFIG.planeFallbackUrl;
      });
    }

    if (headerCtaWrapEl) {
      if (CONFIG.claimPortalUrl) {
        const ext = isExternalUrl(CONFIG.claimPortalUrl);
        const targetAttr = ext ? ' target="_blank" rel="noopener"' : '';
        headerCtaWrapEl.innerHTML = `<a class="header-cta" href="${escapeHtml(CONFIG.claimPortalUrl)}"${targetAttr}>${escapeHtml(CONFIG.claimPortalLabel)}</a>`;
      } else {
        headerCtaWrapEl.innerHTML = `<button type="button" class="header-cta" data-goto="boi-thuong">${escapeHtml(CONFIG.claimPortalLabel)}</button>`;
      }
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

  const subtabBarCache = new Map();
  const paneCache = new Map();
  let heroEl = null;
  let panelShellEl = null;
  let activeSubtabBarEl = null;
  let activePaneEl = null;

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
    const pdfAction = CONFIG.pdfReady
      ? `<a class="btn-pill btn-red" href="${escapeHtml(CONFIG.pdfUrl)}" download="${escapeHtml(CONFIG.pdfFileName)}">${icon('download', 16, 2)}<span>Tải Quy tắc bảo hiểm PDF</span></a>`
      : `<button type="button" class="btn-pill btn-red" data-action="open-pdf-modal"><span>Tải Quy tắc bảo hiểm PDF</span></button>`;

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
          ${pdfAction}
        </div>
        <div class="hero-meta-note">Theo Quy tắc ban hành kèm Quyết định số 491/QĐ-PVIBH ngày 27/06/2025 &middot; Phân phối qua Hồng Ngọc Hà Travel</div>
      </section>
    `;
  }

  /* ========================================================================
     Section 01 / 07: Quyền lợi bảo hiểm
     ======================================================================== */
  function renderBenefitCard(prefix, item) {
    const key = `${prefix}-${item.num}`;
    const hasExtra = (item.details && item.details.length) || (item.notes && item.notes.length) || (item.exclusions && item.exclusions.length);
    const isOpen = state.expandedBenefits.has(key);
    const scopeCls = item.scope === 'roundtrip' ? ' is-roundtrip' : '';

    return `
      <article class="benefit-card">
        <div class="benefit-head">
          <span class="num-circle">${escapeHtml(item.num)}</span>
          <span class="scope-tag${scopeCls}" title="${escapeHtml(item.scopeLabel)}">${escapeHtml(item.scopeLabel)}</span>
        </div>
        <h3 class="benefit-title">${escapeHtml(item.title)}</h3>
        <p class="benefit-summary">${escapeHtml(item.summary || item.desc)}</p>
        ${
          hasExtra
            ? `
          <button type="button" class="detail-toggle" data-toggle-benefit="${key}" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span>${isOpen ? 'Thu gọn chi tiết' : 'Xem chi tiết & điều kiện'}</span>
            ${icon('chevron-down', 14, 2.2)}
          </button>
          <div class="benefit-details${isOpen ? '' : ' is-hidden'}">
            ${
              item.details && item.details.length
                ? item.details.map((line) => `<p>${escapeHtml(line)}</p>`).join('')
                : ''
            }
            ${
              item.notes && item.notes.length
                ? `<p class="benefit-details-label">Lưu ý &amp; điều kiện</p><ul>${item.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>`
                : ''
            }
            ${
              item.exclusions && item.exclusions.length
                ? `<p class="benefit-details-label is-excl">Loại trừ riêng của quyền lợi</p><ul>${item.exclusions.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        `
            : ''
        }
      </article>
    `;
  }

  function renderBenefitMatrix() {
    const mainRows = DATA.mainBenefits
      .map(
        (b) => `
      <tr>
        <td><strong>${escapeHtml(b.num)}.</strong> ${escapeHtml(b.title)}</td>
        <td class="col-center">${b.scope === 'both' ? '<span class="cell-yes">&#10003; Theo GCNBH</span>' : '<span class="cell-no">&mdash;</span>'}</td>
        <td class="col-center"><span class="cell-yes">&#10003; Theo GCNBH</span></td>
        <td class="col-center"><span class="cell-yes">&#10003; Theo GCNBH</span></td>
      </tr>
    `
      )
      .join('');

    const extRows = DATA.extensions
      .map(
        (e) => `
      <tr>
        <td><strong>${escapeHtml(e.num)}.</strong> ${escapeHtml(e.title)}${e.num === '06' ? '<span class="cell-note">Nội trú dự kiến &gt; 2.000 USD / 50.000.000 VNĐ</span>' : ''}</td>
        <td class="col-center">${e.scope === 'both' ? '<span class="cell-yes">Tùy chọn</span>' : '<span class="cell-no">&mdash;</span>'}</td>
        <td class="col-center"><span class="cell-yes">Tùy chọn</span></td>
        <td class="col-center"><span class="cell-yes">Tùy chọn</span></td>
      </tr>
    `
      )
      .join('');

    const suppRows = DATA.supplementalBenefits
      .map((s) => {
        let oneWay = '<span class="cell-yes">Tùy chọn</span>';
        if (s.num === '01') oneWay = '<span class="cell-yes">Chỉ Hủy chuyến</span>';
        if (s.num === '04') oneWay = '<span class="cell-yes">Chiều đi</span>';
        return `
      <tr>
        <td><strong>${escapeHtml(s.num)}.</strong> ${escapeHtml(s.title)}${s.num === '04' ? '<span class="cell-note">Không áp dụng chuyến trở về nơi xuất phát</span>' : ''}</td>
        <td class="col-center">${oneWay}</td>
        <td class="col-center"><span class="cell-yes">Tùy chọn</span></td>
        <td class="col-center"><span class="cell-yes">Tùy chọn</span></td>
      </tr>
    `;
      })
      .join('');

    return `
      <div class="notice-banner">
        ${icon('info', 18, 2)}
        <div>
          <strong>Biểu phí &amp; Số tiền bảo hiểm theo từng gói đang chờ cập nhật:</strong> Tài liệu Quy tắc bảo hiểm (QĐ 491/QĐ-PVIBH) quy định khung quyền lợi áp dụng; mức chi trả tối đa (VNĐ/USD), mức phí theo vùng địa lý/số ngày đi và số giờ trì hoãn tối thiểu được ghi cụ thể tại <em>Bảng quyền lợi bảo hiểm</em> đính kèm Hợp đồng / Giấy chứng nhận bảo hiểm.
        </div>
      </div>
      <div class="matrix-wrap">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>Hạng mục quyền lợi / điều kiện</th>
              <th class="col-center">Chuyến một chiều</th>
              <th class="col-center">Chuyến khứ hồi</th>
              <th class="col-center">Hợp đồng năm</th>
            </tr>
          </thead>
          <tbody>
            <tr class="matrix-group"><td colspan="4">Điều kiện chính</td></tr>
            <tr>
              <td>Độ tuổi tham gia</td>
              <td class="col-center">Từ 07 ngày tuổi</td>
              <td class="col-center">Từ 07 ngày tuổi</td>
              <td class="col-center">Từ 07 ngày tuổi</td>
            </tr>
            <tr>
              <td>Thời hạn tối đa</td>
              <td class="col-center">Theo chuyến (≤ 185 ngày)</td>
              <td class="col-center">≤ 185 ngày / chuyến</td>
              <td class="col-center">01 năm (≤ 90 ngày/chuyến)</td>
            </tr>
            <tr>
              <td>Tự động gia hạn miễn phí khi hoãn</td>
              <td class="col-center"><span class="cell-no">&mdash;</span></td>
              <td class="col-center"><span class="cell-yes">Tối đa 10 ngày</span></td>
              <td class="col-center"><span class="cell-yes">Tối đa 10 ngày</span></td>
            </tr>
            <tr>
              <td>Hoàn phí trước ngày hiệu lực</td>
              <td class="col-center">100% (rớt Visa) / 80%</td>
              <td class="col-center">100% (rớt Visa) / 80%</td>
              <td class="col-center">100% (rớt Visa) / 80%</td>
            </tr>
            <tr class="matrix-group"><td colspan="4">09 Quyền lợi bảo hiểm chính</td></tr>
            ${mainRows}
            <tr class="matrix-group"><td colspan="4">06 Điều khoản mở rộng</td></tr>
            ${extRows}
            <tr class="matrix-group"><td colspan="4">07 Quyền lợi bảo hiểm bổ sung</td></tr>
            ${suppRows}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderBenefits(navItem) {
    const tabs = [
      { id: 'chinh', label: '01 · Quyền lợi chính (9)' },
      { id: 'mo-rong', label: '02 · Điều khoản mở rộng (6)' },
      { id: 'bo-sung', label: '03 · Quyền lợi bổ sung (7)' },
      { id: 'bang-han-muc', label: '04 · So sánh & hạn mức' }
    ];
    const subtabsHtml = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn${state.benefitTab === t.id ? ' is-active' : ''}" role="tab" aria-selected="${state.benefitTab === t.id}" data-subtab="benefitTab" data-val="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    let bodyHtml = '';
    if (state.benefitTab === 'chinh') {
      bodyHtml = `
        <p class="section-lead">
          Áp dụng cho chuyến đi <strong>một chiều</strong> hoặc <strong>khứ hồi</strong> xuất phát từ Việt Nam ra nước ngoài theo lịch trình, được phân phối qua Hồng Ngọc Hà Travel và bảo hiểm bởi Bảo hiểm PVI theo Quyết định số 491/QĐ-PVIBH ngày 27/06/2025.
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
        <div class="section-subhead">
          <span>09 Quyền lợi bảo hiểm chính</span>
          <span style="font-weight:500;text-transform:none;letter-spacing:0;color:var(--ink-muted)">Bấm từng mục để xem điều kiện &amp; loại trừ riêng</span>
        </div>
        <div class="benefits-grid">
          ${DATA.mainBenefits.map((b) => renderBenefitCard('main', b)).join('')}
        </div>
        <div class="section-footnote">
          <strong>Hiệu lực bảo hiểm chính:</strong> Bắt đầu từ thời điểm Người được bảo hiểm hoàn tất thủ tục xuất cảnh tại Việt Nam trong Ngày khởi hành đầu tiên của Chuyến đi (bao gồm thời gian ở trong khu vực sân bay / bến tàu / bến xe). Hết hiệu lực khi: (i) đến sân bay / bến xe / ga tàu / bến tàu tại Nơi đến (với Chuyến đi một chiều); hoặc (ii) rời khỏi khu vực đó ở chặng kết thúc Chuyến đi khứ hồi, hết thời hạn bảo hiểm trên HĐ/GCNBH, hoặc làm thủ tục xuất cảnh để du lịch ra ngoài lãnh thổ Nơi đến theo lịch trình (ngoại trừ trở về Việt Nam), ngày nào đến sớm hơn sẽ được áp dụng (với Chuyến đi khứ hồi).
        </div>
      `;
    } else if (state.benefitTab === 'mo-rong') {
      bodyHtml = `
        <p class="section-lead">
          Trên cơ sở tuân thủ các điều kiện, điều khoản, loại trừ trong Quy tắc bảo hiểm và đóng phí theo quy định của Hợp đồng bảo hiểm, Quý khách có thể tham gia mở rộng thêm <strong>06 điều khoản</strong> dưới đây:
        </p>
        <div class="benefits-grid">
          ${DATA.extensions.map((e) => renderBenefitCard('ext', e)).join('')}
        </div>
        <div class="section-footnote">
          <strong>Lưu ý về Bảo lãnh viện phí:</strong> Chỉ áp dụng cho Chuyến đi khứ hồi khi điều trị nội trú có chi phí dự kiến <strong>trên 2.000 USD hoặc 50.000.000 VNĐ</strong>. Công ty cứu trợ thực hiện bảo lãnh sau khi nhận được ủy quyền của Bảo hiểm PVI.
        </div>
      `;
    } else if (state.benefitTab === 'bo-sung') {
      bodyHtml = `
        <p class="section-lead">
          Khi đã tham gia Phạm vi bảo hiểm chính và đóng phí bổ sung, Quý khách có thể được bảo vệ thêm <strong>07 quyền lợi</strong> về chuyến đi, hành lý, giấy tờ và trách nhiệm cá nhân:
        </p>
        <div class="benefits-grid">
          ${DATA.supplementalBenefits.map((s) => renderBenefitCard('supp', s)).join('')}
        </div>
        <div class="section-footnote">
          <strong>Hiệu lực riêng cho quyền lợi Hủy bỏ chuyến đi:</strong> Bắt đầu vào ngày cấp Hợp đồng / Giấy chứng nhận bảo hiểm hoặc ngày thứ <strong>60</strong> trước Ngày khởi hành đầu tiên (tùy thời điểm nào xảy ra sau) và hết hiệu lực vào Ngày khởi hành đầu tiên. Các quyền lợi bổ sung khác có hiệu lực tương tự Phạm vi bảo hiểm chính.
        </div>
      `;
    } else {
      bodyHtml = renderBenefitMatrix();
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

  function renderEligibility(navItem) {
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
              <div class="kpi-eyebrow">
                <span>HOÀN PHÍ</span>
              </div>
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
     Section 03 / 07: Quy trình bồi thường
     ======================================================================== */
  function renderClaimScreen(idx) {
    const step = DATA.claimSteps[idx];
    const customImg = Array.isArray(CONFIG.claimStepImages) ? CONFIG.claimStepImages[idx] : '';
    if (customImg) {
      return `<img class="mp-shot" src="${escapeHtml(customImg)}" alt="${escapeHtml(step.title)}" decoding="async" />`;
    }

    switch (step.screen) {
      case 'email':
        return `
          <div class="mp-email">
            <img class="mp-pvi-center" src="./assets/pvi-logo.svg" alt="PVI Insurance" decoding="async" />
            <div class="mp-mail-icon">${icon('file-text', 24, 1.7)}</div>
            <div class="mp-mail-sub">[Bảo hiểm PVI]</div>
            <div class="mp-mail-heading">GIẤY CHỨNG NHẬN &amp; HƯỚNG DẪN<br/>BẢO HIỂM DU LỊCH QUỐC TẾ PVI GOTRIP</div>
            <div class="mp-mail-code">SỐ HĐ: PVI-GT-2026-000128</div>
            <p class="mp-mail-copy">Kính gửi Quý khách, cảm ơn Quý khách đã tham gia <strong>PVI GoTrip</strong> qua Hồng Ngọc Hà Travel. Khi phát sinh sự kiện bảo hiểm, vui lòng truy cập Cổng bồi thường để khai báo trực tuyến:</p>
            <div class="mp-mail-box">
              <div class="mp-mail-box-head">THÔNG TIN HỒ SƠ</div>
              <div class="mp-kv"><span>Người được bảo hiểm</span><strong>Nguyễn Minh Anh</strong></div>
              <div class="mp-kv"><span>Số hợp đồng / GCNBH</span><strong>PVI-GT-2026-000128</strong></div>
              <div class="mp-kv"><span>Hành trình</span><strong>Việt Nam &rarr; Nhật Bản</strong></div>
              <div class="mp-kv"><span>Thời hạn bảo hiểm</span><strong>15/08/2026 &ndash; 22/08/2026</strong></div>
              <div class="mp-kv"><span>Thời hạn thông báo</span><strong>Trong vòng 30 ngày</strong></div>
            </div>
            <div class="mp-mail-foot">Trường hợp điều trị nội trú dự kiến &gt; 2.000 USD / 50.000.000 VNĐ, vui lòng gọi Công ty cứu trợ toàn cầu để được bảo lãnh viện phí.</div>
          </div>
        `;
      case 'login':
        return `
          <div class="mp-login">
            <div class="mp-topbar-plain">
              <img src="./assets/pvi-logo.svg" alt="PVI Insurance" decoding="async" />
              <span class="mp-lang">Tiếng Việt &#9662;</span>
            </div>
            <div class="mp-login-card">
              <div class="mp-login-title">Đăng nhập</div>
              <p class="mp-login-sub">Vui lòng sử dụng tài khoản email được liên kết với Hợp đồng bảo hiểm của bạn để nhận mã OTP.</p>
              <div class="mp-input-mock">${icon('mail', 14, 1.8)}<span>minhanh@email.com</span></div>
              <div class="mp-primary-mock">Đồng ý và tiếp tục</div>
              <div class="mp-otp-hint">
                <span>Mã OTP 6 số gửi về email:</span>
                <div class="mp-otp-boxes"><i>4</i><i>8</i><i>2</i><i>9</i><i>1</i><i>6</i></div>
              </div>
            </div>
            <div class="mp-disclaimer">
              Cổng bồi thường hỗ trợ quá trình giải quyết quyền lợi cho sản phẩm <strong>PVI GoTrip</strong> do Bảo hiểm PVI cung cấp. Bằng việc tiếp tục, bạn đồng ý với <u>Điều khoản dịch vụ</u> và <u>Chính sách bảo mật</u>.
            </div>
          </div>
        `;
      case 'policies':
        return `
          <div class="mp-portal">
            <div class="mp-topbar-plain">
              <img src="./assets/pvi-logo.svg" alt="PVI Insurance" decoding="async" />
              <span class="mp-top-icons">${icon('phone', 14, 1.8)}${icon('user', 14, 1.8)}</span>
            </div>
            <div class="mp-page-head">&lsaquo; Bảo hiểm của tôi</div>
            <div class="mp-tabs">
              <span class="is-on">Tất cả</span>
              <span>Được bảo hiểm</span>
              <span>Hủy bỏ</span>
              <span>Hết hiệu lực</span>
            </div>
            <div class="mp-policy-card">
              <div class="mp-badge-row">
                <span class="mp-tag-mini">Du lịch quốc tế</span>
                <span class="mp-pill-status is-active">Được bảo hiểm</span>
              </div>
              <div class="mp-card-name">PVI GoTrip</div>
              <div class="mp-kv"><span>Hành trình</span><strong>Việt Nam &rarr; Nhật Bản (Khứ hồi)</strong></div>
              <div class="mp-kv"><span>Số hợp đồng</span><strong>PVI-GT-2026-000128</strong></div>
              <div class="mp-kv"><span>Thời gian bảo hiểm</span><strong>15/08/2026 &ndash; 22/08/2026</strong></div>
              <div class="mp-kv"><span>Kênh mua hàng</span><strong>Hồng Ngọc Hà Travel</strong></div>
              <div class="mp-card-foot"><span class="mp-link-btn">Xem thêm</span></div>
            </div>
            <div class="mp-policy-card is-faded">
              <div class="mp-badge-row">
                <span class="mp-tag-mini">Du lịch quốc tế</span>
                <span class="mp-pill-status">Hết hiệu lực</span>
              </div>
              <div class="mp-card-name">PVI GoTrip</div>
              <div class="mp-kv"><span>Hành trình</span><strong>Việt Nam &rarr; Singapore (Khứ hồi)</strong></div>
              <div class="mp-kv"><span>Số hợp đồng</span><strong>PVI-GT-2026-000074</strong></div>
            </div>
          </div>
        `;
      case 'benefit':
        return `
          <div class="mp-portal">
            <div class="mp-topbar-accent">
              <span>PVI GoTrip &middot; Yêu cầu bồi thường</span>
              <span>1 / 2</span>
            </div>
            <div class="mp-wiz-head">
              <strong><span class="mp-wiz-num">01</span> Chọn quyền lợi</strong>
              <span>1 trong 2</span>
            </div>
            <div class="mp-radio-list">
              <div class="mp-radio is-selected"><em></em><span>Chi phí y tế / Tai nạn ở nước ngoài</span></div>
              <div class="mp-radio"><em></em><span>Trợ cấp nằm viện tại nước ngoài</span></div>
              <div class="mp-radio"><em></em><span>Hủy / Rút ngắn / Trì hoãn chuyến đi</span></div>
              <div class="mp-radio"><em></em><span>Nhận hành lý chậm / Mất mát hành lý</span></div>
              <div class="mp-radio"><em></em><span>Mất giấy tờ tùy thân</span></div>
              <div class="mp-radio"><em></em><span>Trách nhiệm cá nhân</span></div>
            </div>
            <div class="mp-primary-mock" style="width:130px;margin-top:12px">Tiếp tục</div>
            <div class="mp-wiz-collapsed">
              <strong><span class="mp-wiz-num">02</span> Hồ sơ yêu cầu bồi thường</strong>
              <span>2 trong 2</span>
            </div>
          </div>
        `;
      case 'form':
        return `
          <div class="mp-portal">
            <div class="mp-topbar-accent">
              <span>PVI GoTrip &middot; Yêu cầu bồi thường</span>
              <span>2 / 2</span>
            </div>
            <div class="mp-wiz-head">
              <strong><span class="mp-wiz-num">02</span> Hồ sơ yêu cầu bồi thường</strong>
              <span>2 trong 2</span>
            </div>
            <div class="mp-field-grid">
              <div class="mp-field"><label>Tên chủ tài khoản</label><div>NGUYEN MINH ANH</div></div>
              <div class="mp-field"><label>Số tài khoản ngân hàng</label><div>0123 4567 8910</div></div>
              <div class="mp-field"><label>Tên ngân hàng</label><div>Vietcombank</div></div>
              <div class="mp-field"><label>Số điện thoại</label><div>090x xxx xxx</div></div>
            </div>
            <div class="mp-upload-row">
              <div class="mp-upload-box"><span>&#8679; Upload</span><small>CCCD / Hộ chiếu</small></div>
              <div class="mp-upload-box"><span>&#8679; Upload</span><small>Vé &amp; Hóa đơn gốc</small></div>
              <div class="mp-upload-box"><span>&#8679; Upload</span><small>Chứng từ y tế / Hãng</small></div>
            </div>
            <div class="mp-form-note">Chứng từ nước ngoài không phải tiếng Anh cần kèm bản dịch thuật có công chứng sang tiếng Việt.</div>
            <div class="mp-check-mock">&#9745; Tôi cam kết thông tin và chứng từ cung cấp là trung thực.</div>
            <div class="mp-primary-mock" style="width:120px;margin-top:10px">Gửi hồ sơ</div>
          </div>
        `;
      case 'track':
      default:
        return `
          <div class="mp-portal">
            <div class="mp-topbar-plain">
              <img src="./assets/pvi-logo.svg" alt="PVI Insurance" decoding="async" />
              <span class="mp-top-icons">${icon('phone', 14, 1.8)}${icon('user', 14, 1.8)}</span>
            </div>
            <div class="mp-page-head">&lsaquo; Các yêu cầu bồi thường</div>
            <div class="mp-tabs">
              <span class="is-on">Tất cả</span>
              <span>Đang xử lý</span>
              <span>Hoàn tất</span>
              <span>Đóng</span>
            </div>
            <div class="mp-policy-card">
              <div class="mp-badge-row">
                <span class="mp-tag-mini">Chi phí y tế</span>
                <span class="mp-pill-status is-pending">Đang xử lý</span>
              </div>
              <div class="mp-card-name">PVI GoTrip</div>
              <div class="mp-kv"><span>Mã bồi thường</span><strong>PVI-GT-Claim-260818-A1K9</strong></div>
              <div class="mp-kv"><span>Số hợp đồng</span><strong>PVI-GT-2026-000128</strong></div>
              <div class="mp-card-foot"><span class="mp-link-btn">Xem thêm</span></div>
            </div>
            <div class="mp-policy-card">
              <div class="mp-badge-row">
                <span class="mp-tag-mini">Nhận hành lý chậm</span>
                <span class="mp-pill-status is-paying">Đang xử lý thanh toán tiền bồi thường</span>
              </div>
              <div class="mp-card-name">PVI GoTrip</div>
              <div class="mp-kv"><span>Mã bồi thường</span><strong>PVI-GT-Claim-260512-M4P2</strong></div>
              <div class="mp-kv"><span>Số hợp đồng</span><strong>PVI-GT-2026-000074</strong></div>
              <div class="mp-card-foot"><span class="mp-link-btn">Xem thêm</span></div>
            </div>
          </div>
        `;
    }
  }

  function updateClaimStepDom(idx) {
    const step = DATA.claimSteps[idx];
    const isLast = idx === DATA.claimSteps.length - 1;
    const btns = document.querySelectorAll('#claim-steps-list .step-btn');
    btns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-expanded', active ? 'true' : 'false');
    });

    const screenEl = document.getElementById('claim-preview-screen');
    const prev = document.getElementById('claim-pager-prev');
    const next = document.getElementById('claim-pager-next');
    const label = document.getElementById('claim-pager-label');

    if (screenEl) screenEl.innerHTML = renderClaimScreen(idx);
    if (prev) {
      prev.setAttribute('data-claim-step', String(idx - 1));
      prev.disabled = idx === 0;
    }
    if (next) {
      next.setAttribute('data-claim-step', isLast ? '0' : String(idx + 1));
      next.disabled = false;
      next.textContent = isLast ? 'Xem lại từ đầu' : 'Bước tiếp →';
    }
    if (label) label.textContent = `Bước ${step.num} / 06`;
  }

  function renderClaims(navItem) {
    const tabs = [
      { id: 'cac-buoc', label: '01 · Các bước khai báo' },
      { id: 'chung-tu', label: '02 · Danh mục chứng từ' },
      { id: 'trang-thai', label: '03 · Trạng thái hồ sơ' }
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
      const step = DATA.claimSteps[state.claimStepIdx];
      const qrBlock = CONFIG.claimQrUrl
        ? `<img class="portal-qr-img" src="${escapeHtml(CONFIG.claimQrUrl)}" alt="Mã QR Cổng bồi thường PVI GoTrip" />`
        : `<div class="portal-qr-box"><span>QR Cổng<br/>bồi thường</span><span style="opacity:0.7;font-size:9.5px;margin-top:3px">Chờ cập nhật</span></div>`;
      const portalAction = CONFIG.claimPortalUrl
        ? `<a class="portal-btn" href="${escapeHtml(CONFIG.claimPortalUrl)}"${isExternalUrl(CONFIG.claimPortalUrl) ? ' target="_blank" rel="noopener"' : ''}>Mở Cổng bồi thường ${isExternalUrl(CONFIG.claimPortalUrl) ? '&#8599;' : '&rarr;'}</a>`
        : `<button type="button" class="portal-btn" data-subtab="claimTab" data-val="chung-tu">Mở danh mục chứng từ &rarr;</button>`;
      const addressText = CONFIG.claimPortalDisplayHost || 'pvi-gotrip.iglooinsure.com';
      const isLast = state.claimStepIdx === DATA.claimSteps.length - 1;

      tabContent = `
        <div class="claims-split">
          <div>
            <div class="steps-list" id="claim-steps-list" role="list">
              ${DATA.claimSteps
                .map((s, i) => {
                  const active = i === state.claimStepIdx;
                  return `
                  <button type="button" class="step-btn${active ? ' is-active' : ''}" data-claim-step="${i}" aria-expanded="${active}">
                    <span class="step-badge">${escapeHtml(s.num)}</span>
                    <div class="step-content">
                      <div class="step-title">${escapeHtml(s.title)}</div>
                      <div class="step-desc">${escapeHtml(s.desc)}</div>
                    </div>
                  </button>
                `;
                })
                .join('')}
            </div>
            <div class="portal-card">
              ${qrBlock}
              <div class="portal-info">
                <h3>Quét mã QR để mở Cổng bồi thường</h3>
                <p>Hoặc truy cập bằng link trong email thông báo của PVI. ${CONFIG.claimPortalUrl ? 'Nộp và theo dõi tiến độ trực tuyến nhanh chóng.' : 'Gắn link & mã QR cổng PVI GoTrip vào GOTRIP_CONFIG để mở trực tiếp.'}</p>
                ${portalAction}
              </div>
            </div>
            <p class="multi-pax-note"><strong>Booking nhiều hành khách:</strong> Cổng hiển thị hồ sơ theo từng khách hàng. Quý khách vui lòng khai báo lần lượt cho từng người.</p>
          </div>

          <div class="preview-column">
            <div class="browser-frame">
              <div class="browser-chrome">
                <div class="browser-dots"><span></span><span></span><span></span></div>
                <div class="browser-address">${escapeHtml(addressText)}</div>
              </div>
              <div class="browser-body mp-stage" id="claim-preview-screen">
                ${renderClaimScreen(state.claimStepIdx)}
              </div>
            </div>
            <div class="preview-pager">
              <button type="button" class="pager-btn" id="claim-pager-prev" data-claim-step="${state.claimStepIdx - 1}" ${state.claimStepIdx === 0 ? 'disabled' : ''}>&larr; Trước</button>
              <span class="pager-label" id="claim-pager-label">Bước ${escapeHtml(step.num)} / 06</span>
              <button type="button" class="pager-btn is-primary" id="claim-pager-next" data-claim-step="${isLast ? 0 : state.claimStepIdx + 1}">${isLast ? 'Xem lại từ đầu' : 'Bước tiếp &rarr;'}</button>
            </div>
          </div>
        </div>
      `;
    } else if (state.claimTab === 'chung-tu') {
      const cats = [
        { id: 'all', label: 'Tất cả (16)' },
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
          <strong>Lưu ý về ngôn ngữ &amp; làm rõ chứng từ:</strong> Chứng từ y tế, chứng từ thanh toán phát sinh ở nước ngoài <strong>không phải tiếng Anh</strong> phải được dịch thuật có công chứng ra tiếng Việt (chi phí do Người được bảo hiểm chịu). Bảo hiểm PVI có quyền yêu cầu làm rõ hoặc bổ sung thông tin khi cần thiết (chi phí bổ sung do Người được bảo hiểm/Người thụ hưởng chịu).
        </div>
      `;
    } else {
      const fillRatio = (state.claimStatusIdx + 1) / DATA.claimStatuses.length;
      tabContent = `
        <div class="status-track">
          <div class="status-track-fill" id="status-track-fill" style="transform:scaleX(${fillRatio})"></div>
        </div>
        <div class="status-grid" id="status-grid">
          ${DATA.claimStatuses
            .map((st, i) => {
              const active = i === state.claimStatusIdx;
              return `
              <button type="button" class="status-card${active ? ' is-active' : ''}" data-claim-status="${i}" aria-pressed="${active}" aria-label="${escapeHtml(st.eyebrow + ' — ' + st.title)}">
                <div class="status-eyebrow"><span class="status-dot"></span><span>${escapeHtml(st.eyebrow)}</span></div>
                <h3 class="status-title">${escapeHtml(st.title)}</h3>
                <p class="status-desc">${escapeHtml(st.desc)}</p>
              </button>
            `;
            })
            .join('')}
        </div>
        <div class="section-footnote">
          Bảo hiểm PVI giải quyết và trả tiền bảo hiểm trong vòng <strong>15 ngày</strong> kể từ ngày nhận đủ hồ sơ hợp lệ. Thời hiệu khởi kiện về hợp đồng bảo hiểm là <strong>03 năm</strong> kể từ thời điểm phát sinh tranh chấp.
        </div>
      `;
    }

    return { subtabsHtml, bodyHtml: statsHtml + tabContent };
  }

  /* ========================================================================
     Section 04 / 07: Các điểm loại trừ
     ======================================================================== */
  function renderExclusions(navItem) {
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
     Section 05 / 07: Xác nhận khi tham gia bảo hiểm
     ======================================================================== */
  function renderTerms(navItem) {
    const bodyHtml = `
      <p class="section-lead">
        Khi lựa chọn tham gia <strong>PVI GoTrip</strong> và tích vào ô xác nhận tại bước mua bảo hiểm trên Hồng Ngọc Hà Travel, Quý khách xác nhận các nội dung sau:
      </p>
      <ol class="confirm-list">
        ${DATA.confirmations
          .map(
            (c) => `
          <li class="confirm-item">
            <span class="confirm-num">${escapeHtml(c.num)}</span>
            <span>${c.html}</span>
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
  function renderFaq(navItem) {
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
        Bảo hiểm PVI hỗ trợ tra cứu quyền lợi, hướng dẫn hồ sơ và tiếp nhận yêu cầu bồi thường cho khách hàng mua bảo hiểm trên Hồng Ngọc Hà.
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
              <div class="hotline-num">${escapeHtml(h.display)}</div>
              <a class="call-pill" href="${escapeHtml(h.href)}">${icon('phone', 14, 2)}<span>Gọi ngay</span></a>
            </div>
          `
            )
            .join('')}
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
                <div class="contact-card-sub">Khai báo, bổ sung, tiến độ chi trả</div>
              </div>
            </div>
            <div class="email-line">
              ${icon('mail', 16, 1.85)}
              <a href="mailto:${escapeHtml(CONFIG.claimEmail)}">${escapeHtml(CONFIG.claimEmail)}</a>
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
            <img class="logo-pvi" src="./assets/pvi-logo.svg" alt="Bảo hiểm PVI" />
          </a>
          <span class="brand-divider" aria-hidden="true"></span>
          <a class="brand-link" href="${escapeHtml(CONFIG.hnhUrl)}" target="_blank" rel="noopener" title="Hồng Ngọc Hà Travel">
            <img class="logo-hnh" src="./assets/hnh-logo.svg" alt="Hồng Ngọc Hà Travel" />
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

  function renderActiveSubtabOnly() {
    activateTabPane(state.sectionId);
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

  function openPdfModal() {
    if (!pdfModalEl) return;
    pdfModalEl.classList.remove('is-hidden');
  }

  function closePdfModal() {
    if (!pdfModalEl) return;
    pdfModalEl.classList.add('is-hidden');
  }

  /* ========================================================================
     Event Delegation (all intra-panel actions update in-place, zero flash)
     ======================================================================== */
  document.addEventListener('click', function (e) {
    const gotoEl = e.target.closest('[data-goto]');
    if (gotoEl && !gotoEl.disabled) {
      const target = gotoEl.getAttribute('data-goto');
      if (target) {
        closePdfModal();
        goToSection(target, true);
      }
      return;
    }

    const subtabEl = e.target.closest('[data-subtab]');
    if (subtabEl) {
      const key = subtabEl.getAttribute('data-subtab');
      const val = subtabEl.getAttribute('data-val');
      if (key && val && state[key] !== val) {
        state[key] = val;
        renderActiveSubtabOnly();
      }
      return;
    }

    const benefitToggle = e.target.closest('[data-toggle-benefit]');
    if (benefitToggle) {
      const id = benefitToggle.getAttribute('data-toggle-benefit');
      const willOpen = !state.expandedBenefits.has(id);
      if (willOpen) state.expandedBenefits.add(id);
      else state.expandedBenefits.delete(id);
      benefitToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      const labelSpan = benefitToggle.querySelector('span');
      if (labelSpan) labelSpan.textContent = willOpen ? 'Thu gọn chi tiết' : 'Xem chi tiết & điều kiện';
      const detailsEl = benefitToggle.nextElementSibling;
      if (detailsEl) detailsEl.classList.toggle('is-hidden', !willOpen);
      return;
    }

    const claimStepEl = e.target.closest('[data-claim-step]');
    if (claimStepEl && !claimStepEl.disabled) {
      const idx = Number(claimStepEl.getAttribute('data-claim-step'));
      if (idx >= 0 && idx < DATA.claimSteps.length && idx !== state.claimStepIdx) {
        state.claimStepIdx = idx;
        updateClaimStepDom(idx);
      }
      return;
    }

    const claimStatusEl = e.target.closest('[data-claim-status]');
    if (claimStatusEl) {
      const idx = Number(claimStatusEl.getAttribute('data-claim-status'));
      if (idx >= 0 && idx < DATA.claimStatuses.length && idx !== state.claimStatusIdx) {
        state.claimStatusIdx = idx;
        const fill = document.getElementById('status-track-fill');
        if (fill) fill.style.transform = `scaleX(${(idx + 1) / DATA.claimStatuses.length})`;
        document.querySelectorAll('#status-grid .status-card').forEach((card, i) => {
          const active = i === idx;
          card.classList.toggle('is-active', active);
          card.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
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
      if (action === 'open-pdf-modal') openPdfModal();
      else if (action === 'close-pdf-modal') closePdfModal();
      else if (action === 'reset-docs') {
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
      return;
    }

    if (e.target === pdfModalEl) {
      closePdfModal();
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
    if (e.key === 'Escape') {
      closePdfModal();
      return;
    }
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (pdfModalEl && !pdfModalEl.classList.contains('is-hidden')) return;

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

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  initStaticAssets();
  const initialHash = window.location.hash.replace(/^#/, '');
  if (initialHash && DATA.nav.some((n) => n.id === initialHash)) {
    state.sectionId = initialHash;
  }
  renderSection(true);
})();
