(() => {
  const state = {
    docs: [],
    currentSlug: null,
    doc: null,
    homeFilter: 'all',
    homeSearch: '',
    tplPage: 0,
    filesPage: 0,
    pinportFiles: [],
    selectedMode: 'pdf-studio',
    sidebarsCollapsed: false,
    nav: 'file',
    tool: 'move', // 'move' | 'hand' | 'scale' | 'pen' | 'pencil'
    activeShape: 'rect',
    activeTextType: 'text',
    codeTab: 'html',
    zoom: 0.85,
    activePageIndex: 0,
    pageFilter: '',
    selectedEl: null,
    selectedEls: [],
    clipboardHtml: null,
    undoStack: [],
    redoStack: [],
    saveTimer: null,
    isInternalUpdate: false,
    dragState: null,
    resizeState: null,
    handPan: null,
    drawState: null,
    penPoints: [],
    penSvg: null,
    rulerStart: null,
    prefs: { guides: true, grid: false, unit: 'mm' },
  };

  const els = {
    homeDashboard: document.getElementById('homeDashboard'),
    homeSearchInput: document.getElementById('homeSearchInput'),
    homeSectionTitle: document.getElementById('homeSectionTitle'),
    homeFilesGrid: document.getElementById('homeFilesGrid'),
    homeWorkspacePdfs: document.getElementById('homeWorkspacePdfs'),
    homeNewPdfBtn: document.getElementById('homeNewPdfBtn'),
    homeNewPenpotBtn: document.getElementById('homeNewPenpotBtn'),
    homeImportPdfBtn: document.getElementById('homeImportPdfBtn'),

    studioShell: document.getElementById('studioShell'),
    btnLogoMenu: document.getElementById('btnLogoMenu'),
    logoMenu: document.getElementById('logoMenu'),
    menuBackToHome: document.getElementById('menuBackToHome'),
    btnCollapseSidebars: document.getElementById('btnCollapseSidebars'),
    btnExpandSidebars: document.getElementById('btnExpandSidebars'),
    collapsedPill: document.getElementById('collapsedPill'),
    collapsedDocTitle: document.getElementById('collapsedDocTitle'),
    collapsedModeBadge: document.getElementById('collapsedModeBadge'),
    codeLineNumbers: document.getElementById('codeLineNumbers'),
    vscodeLang: document.getElementById('vscodeLang'),
    docSelect: document.getElementById('docSelect'),
    btnNewDoc: document.getElementById('btnNewDoc'),
    btnImportPdf: document.getElementById('btnImportPdf'),
    saveDot: document.getElementById('saveDot'),
    saveStatus: document.getElementById('saveStatus'),

    viewFile: document.getElementById('viewFile'),
    viewSize: document.getElementById('viewSize'),
    viewAssets: document.getElementById('viewAssets'),

    btnTogglePageSearch: document.getElementById('btnTogglePageSearch'),
    pageSearchWrap: document.getElementById('pageSearchWrap'),
    pageSearchInput: document.getElementById('pageSearchInput'),
    btnAddPage: document.getElementById('btnAddPage'),
    pagesList: document.getElementById('pagesList'),
    pageCountBadge: document.getElementById('pageCountBadge'),
    layersList: document.getElementById('layersList'),
    layerCountBadge: document.getElementById('layerCountBadge'),

    btnFirstPage: document.getElementById('btnFirstPage'),
    btnPrevPage: document.getElementById('btnPrevPage'),
    pageJumpInput: document.getElementById('pageJumpInput'),
    pageTotalLabel: document.getElementById('pageTotalLabel'),
    btnNextPage: document.getElementById('btnNextPage'),
    btnLastPage: document.getElementById('btnLastPage'),
    btnRotateLeft: document.getElementById('btnRotateLeft'),
    btnRotateRight: document.getElementById('btnRotateRight'),
    btnFitWidth: document.getElementById('btnFitWidth'),
    btnFindText: document.getElementById('btnFindText'),
    btnWatermark: document.getElementById('btnWatermark'),
    btnSignature: document.getElementById('btnSignature'),
    btnPrintDoc: document.getElementById('btnPrintDoc'),
    btnPreferences: document.getElementById('btnPreferences'),
    btnDocPrintSide: document.getElementById('btnDocPrintSide'),
    btnDocPrefsSide: document.getElementById('btnDocPrefsSide'),

    findModal: document.getElementById('findModal'),
    findQuery: document.getElementById('findQuery'),
    replaceQuery: document.getElementById('replaceQuery'),
    findCase: document.getElementById('findCase'),
    findMatchCount: document.getElementById('findMatchCount'),
    btnFindNext: document.getElementById('btnFindNext'),
    btnReplaceOne: document.getElementById('btnReplaceOne'),
    btnReplaceAll: document.getElementById('btnReplaceAll'),
    watermarkModal: document.getElementById('watermarkModal'),
    wmText: document.getElementById('wmText'),
    wmOpacity: document.getElementById('wmOpacity'),
    wmColor: document.getElementById('wmColor'),
    btnApplyWatermark: document.getElementById('btnApplyWatermark'),
    btnRemoveWatermark: document.getElementById('btnRemoveWatermark'),
    signatureModal: document.getElementById('signatureModal'),
    sigCanvas: document.getElementById('sigCanvas'),
    btnClearSig: document.getElementById('btnClearSig'),
    btnInsertSig: document.getElementById('btnInsertSig'),
    prefsModal: document.getElementById('prefsModal'),
    prefGuides: document.getElementById('prefGuides'),
    prefGrid: document.getElementById('prefGrid'),
    prefUnit: document.getElementById('prefUnit'),

    pageWidthMm: document.getElementById('pageWidthMm'),
    pageHeightMm: document.getElementById('pageHeightMm'),
    btnPageWDec: document.getElementById('btnPageWDec'),
    btnPageWInc: document.getElementById('btnPageWInc'),
    btnPageHDec: document.getElementById('btnPageHDec'),
    btnPageHInc: document.getElementById('btnPageHInc'),
    themeMargin: document.getElementById('themeMargin'),
    btnMarginDec: document.getElementById('btnMarginDec'),
    btnMarginInc: document.getElementById('btnMarginInc'),
    themeBaseSize: document.getElementById('themeBaseSize'),
    btnBaseFontDec: document.getElementById('btnBaseFontDec'),
    btnBaseFontInc: document.getElementById('btnBaseFontInc'),
    btnSwapOrientation: document.getElementById('btnSwapOrientation'),

    btnUploadAsset: document.getElementById('btnUploadAsset'),
    imageUploadInput: document.getElementById('imageUploadInput'),
    assetsGrid: document.getElementById('assetsGrid'),
    workspacePdfList: document.getElementById('workspacePdfList'),

    canvasStage: document.getElementById('canvasStage'),
    canvasScroll: document.getElementById('canvasScroll'),
    canvasScaleWrapper: document.getElementById('canvasScaleWrapper'),
    canvasFrame: document.getElementById('canvasFrame'),
    codeStage: document.getElementById('codeStage'),
    codeHtml: document.getElementById('codeHtml'),
    codeCss: document.getElementById('codeCss'),
    btnBackToCanvas: document.getElementById('btnBackToCanvas'),
    btnToggleSplitPreview: document.getElementById('btnToggleSplitPreview'),
    btnPillCode: document.getElementById('btnPillCode'),
    contextMenu: document.getElementById('contextMenu'),
    btnUndo: document.getElementById('btnUndo'),
    btnRedo: document.getElementById('btnRedo'),

    btnActivePointer: document.getElementById('btnActivePointer'),
    btnActiveShape: document.getElementById('btnActiveShape'),
    btnActiveDraw: document.getElementById('btnActiveDraw'),
    btnActiveText: document.getElementById('btnActiveText'),

    btnZoomOut: document.getElementById('btnZoomOut'),
    btnZoomIn: document.getElementById('btnZoomIn'),
    zoomLabel: document.getElementById('zoomLabel'),
    btnExportPdf: document.getElementById('btnExportPdf'),
    btnInspExport: document.getElementById('btnInspExport'),
    designTab: document.getElementById('designTab'),
    documentTab: document.getElementById('documentTab'),
    inspectorEmpty: document.getElementById('inspectorEmpty'),
    inspectorBody: document.getElementById('inspectorBody'),
    selectedTag: document.getElementById('selectedTag'),
    btnGroupSel: document.getElementById('btnGroupSel'),
    btnBringFront: document.getElementById('btnBringFront'),
    btnSendBack: document.getElementById('btnSendBack'),
    btnDuplicate: document.getElementById('btnDuplicate'),
    btnDeleteEl: document.getElementById('btnDeleteEl'),

    inspX: document.getElementById('inspX'),
    inspY: document.getElementById('inspY'),
    inspRotate: document.getElementById('inspRotate'),
    inspPosMode: document.getElementById('inspPosMode'),
    inspW: document.getElementById('inspW'),
    inspH: document.getElementById('inspH'),
    btnScaleDown: document.getElementById('btnScaleDown'),
    btnScaleUp: document.getElementById('btnScaleUp'),
    inspScaleLabel: document.getElementById('inspScaleLabel'),

    inspFontFamily: document.getElementById('inspFontFamily'),
    btnFontDec: document.getElementById('btnFontDec'),
    btnFontInc: document.getElementById('btnFontInc'),
    inspFontSize: document.getElementById('inspFontSize'),
    inspLineHeight: document.getElementById('inspLineHeight'),
    inspLetterSpacing: document.getElementById('inspLetterSpacing'),
    typographySection: document.getElementById('typographySection'),
    imageActionsSection: document.getElementById('imageActionsSection'),
    btnReplaceImage: document.getElementById('btnReplaceImage'),
    btnCropImage: document.getElementById('btnCropImage'),
    replaceImageInput: document.getElementById('replaceImageInput'),
    cropModal: document.getElementById('cropModal'),
    cropTop: document.getElementById('cropTop'),
    cropRight: document.getElementById('cropRight'),
    cropBottom: document.getElementById('cropBottom'),
    cropLeft: document.getElementById('cropLeft'),
    btnResetCrop: document.getElementById('btnResetCrop'),
    btnApplyCrop: document.getElementById('btnApplyCrop'),
    btnBold: document.getElementById('btnBold'),
    btnItalic: document.getElementById('btnItalic'),
    btnUnderline: document.getElementById('btnUnderline'),
    btnStrike: document.getElementById('btnStrike'),
    inspColor: document.getElementById('inspColor'),
    inspColorHex: document.getElementById('inspColorHex'),

    inspOpacity: document.getElementById('inspOpacity'),
    inspRadius: document.getElementById('inspRadius'),
    inspBg: document.getElementById('inspBg'),
    inspBgHex: document.getElementById('inspBgHex'),
    btnClearBg: document.getElementById('btnClearBg'),
    btnToggleStroke: document.getElementById('btnToggleStroke'),
    inspStrokeColor: document.getElementById('inspStrokeColor'),
    inspStrokeWidth: document.getElementById('inspStrokeWidth'),
    btnToggleShadow: document.getElementById('btnToggleShadow'),
    inspShadow: document.getElementById('inspShadow'),
    themeAccent: document.getElementById('themeAccent'),

    newDocModal: document.getElementById('newDocModal'),
    newDocTitle: document.getElementById('newDocTitle'),
    btnCreateDocConfirm: document.getElementById('btnCreateDocConfirm'),
    importPdfModal: document.getElementById('importPdfModal'),
    pdfUploadInput: document.getElementById('pdfUploadInput'),
    btnImportPdfConfirm: document.getElementById('btnImportPdfConfirm'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;
  function showToast(msg, ms = 2800) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), ms);
  }

  function setSaveStatus(text, saving = false) {
    if (els.saveStatus) els.saveStatus.textContent = text;
    els.saveDot.classList.toggle('saving', saving);
    els.saveDot.title = text;
  }

  async function api(url, opts = {}) {
    const res = await fetch(url, opts);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  function rgbToHex(rgb) {
    if (!rgb || rgb === 'transparent' || rgb === 'rgba(0, 0, 0, 0)') return '';
    const m = rgb.match(/\d+/g);
    if (!m || m.length < 3) return '';
    return '#' + m.slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  }

  function pxToPt(pxStr) {
    const px = parseFloat(pxStr);
    if (Number.isNaN(px)) return 11;
    return Math.round((px * 72 / 96) * 2) / 2;
  }

  function pushUndo() {
    if (!state.doc) return;
    state.undoStack.push({ html: state.doc.html, css: state.doc.css });
    if (state.undoStack.length > 50) state.undoStack.shift();
    state.redoStack = [];
  }

  // --- Navigation Rail ---
  const splitResizer = document.getElementById('splitResizer');
  function setNav(nav) {
    state.nav = nav;
    els.studioShell.dataset.nav = nav;
    document.querySelectorAll('.rail-btn[data-nav]').forEach((b) => b.classList.toggle('active', b.dataset.nav === nav));
    const isCodeOnly = nav === 'code';
    const isSplit = nav === 'split';
    els.canvasStage.classList.toggle('hidden', isCodeOnly);
    els.codeStage.classList.toggle('hidden', !isCodeOnly && !isSplit);
    if (splitResizer) splitResizer.classList.toggle('hidden', !isSplit);
    if (isSplit) {
      els.canvasStage.style.width = '50%';
      els.codeStage.style.width = 'calc(50% - 6px)';
    } else {
      els.canvasStage.style.width = '';
      els.codeStage.style.width = '';
    }
    if (els.btnToggleSplitPreview) {
      els.btnToggleSplitPreview.textContent = isSplit ? 'Code Only' : 'Split Preview';
    }
    els.viewFile.classList.toggle('hidden', nav !== 'file');
    els.viewSize.classList.toggle('hidden', nav !== 'size');
    els.viewAssets.classList.toggle('hidden', nav !== 'assets');
    if (isSplit) resizeIframeToContent();
  }

  if (splitResizer) {
    let splitDrag = null;
    splitResizer.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      splitResizer.classList.add('dragging');
      splitDrag = { startX: e.clientX, origCanvasW: els.canvasStage.getBoundingClientRect().width };
    });
    window.addEventListener('pointermove', (e) => {
      if (!splitDrag) return;
      const parentW = els.canvasStage.parentElement.getBoundingClientRect().width;
      const nextCanvasW = Math.max(240, Math.min(parentW - 246, splitDrag.origCanvasW + (e.clientX - splitDrag.startX)));
      els.canvasStage.style.width = `${nextCanvasW}px`;
      els.codeStage.style.width = `${Math.max(240, parentW - nextCanvasW - 6)}px`;
    });
    window.addEventListener('pointerup', () => {
      if (!splitDrag) return;
      splitDrag = null;
      splitResizer.classList.remove('dragging');
    });
  }

  document.querySelectorAll('.rail-btn[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => setNav(btn.dataset.nav));
  });
  els.btnBackToCanvas.addEventListener('click', () => setNav('file'));
  els.btnPillCode.addEventListener('click', () => setNav('code'));
  els.btnToggleSplitPreview.addEventListener('click', () => setNav(state.nav === 'split' ? 'code' : 'split'));

  // --- Bottom Pill Popovers & Tool Switching ---
  function closeAllPillMenus() {
    document.querySelectorAll('.pill-menu').forEach((m) => m.classList.add('hidden'));
  }

  // --- Home Dashboard & Editor Switching ---
  function enterEditor(slug = null) {
    els.homeDashboard.classList.add('hidden');
    els.studioShell.classList.remove('hidden');
    if (slug) openDoc(slug);
  }

  function backToHome() {
    clearTimeout(state.saveTimer);
    els.studioShell.classList.add('hidden');
    els.homeDashboard.classList.remove('hidden');
    loadDocsList(null, false);
  }

  async function loadPinportLiveFiles() {
    try {
      const { files, trashedFiles } = await api('/api/pinport/live-files');
      state.pinportFiles = files || [];
      state.trashedPinportFiles = trashedFiles || [];
    } catch {
      state.pinportFiles = [];
      state.trashedPinportFiles = [];
    }
  }

  function syncHorizontalCarousel(container, arrowBtn, dotsEl, itemCount = null) {
    if (!container) return;
    const count = itemCount !== null ? itemCount : container.children.length;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    if (count === 0 || maxScroll <= 8) {
      if (arrowBtn) arrowBtn.style.visibility = 'hidden';
      if (dotsEl) {
        dotsEl.innerHTML = '';
        dotsEl.classList.add('hidden');
      }
      return;
    }
    if (dotsEl) dotsEl.classList.remove('hidden');
    const atEnd = container.scrollLeft >= maxScroll - 8;
    if (arrowBtn) {
      arrowBtn.textContent = atEnd ? '←' : '→';
      arrowBtn.title = atEnd ? 'Scroll back' : 'Scroll right';
      arrowBtn.style.visibility = 'visible';
    }
    if (dotsEl) {
      const totalPages = Math.max(2, Math.ceil(container.scrollWidth / Math.max(1, container.clientWidth)));
      const currentPage = Math.min(totalPages - 1, Math.round((container.scrollLeft / maxScroll) * (totalPages - 1)));
      dotsEl.innerHTML = '';
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('span');
        dot.className = `c-dot ${i === currentPage ? 'active' : ''}`;
        dot.addEventListener('click', () => {
          const targetX = totalPages > 1 ? (i / (totalPages - 1)) * maxScroll : 0;
          container.scrollTo({ left: targetX, behavior: 'smooth' });
        });
        dotsEl.appendChild(dot);
      }
    }
  }

  function animateFlyToTrash(cardEl) {
    const isMac = els.homeDashboard?.classList.contains('mac-view');
    const trashBtn = document.getElementById(isMac ? 'macTrashBtn' : 'navTrashBtn');
    if (!cardEl || !trashBtn) return;
    const from = cardEl.getBoundingClientRect();
    const to = trashBtn.getBoundingClientRect();
    const ghost = cardEl.cloneNode(true);
    ghost.className = 'fly-trash-ghost';
    ghost.style.left = `${from.left}px`;
    ghost.style.top = `${from.top}px`;
    ghost.style.width = `${from.width}px`;
    ghost.style.height = `${from.height}px`;
    document.body.appendChild(ghost);
    const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    requestAnimationFrame(() => {
      ghost.style.transform = `translate(${dx}px, ${dy}px) scale(0.12)`;
      ghost.style.opacity = '0.15';
    });
    setTimeout(() => {
      ghost.remove();
      trashBtn.classList.remove('trash-filling');
      void trashBtn.offsetWidth;
      trashBtn.classList.add('trash-filling');
    }, 480);
  }

  async function loadSharedAssets() {
    const grid = document.getElementById('sharedAssetsGrid');
    if (!grid) return;
    try {
      const { assets } = await api('/api/assets/shared');
      if (!assets || !assets.length) {
        grid.innerHTML = '<div class="hint-text">No shared assets yet. Upload assets in PDF Studio to share them across Layera.</div>';
        return;
      }
      grid.innerHTML = assets.map((a) => `
        <div class="shared-asset-card" data-asset-name="${a.name}" data-asset-url="${a.url}" data-asset-source="${a.source}">
          <div class="shared-asset-thumb"><img src="${a.url}" alt="${a.name}" /></div>
          <div class="shared-asset-name" title="${a.name}">${a.name}</div>
          <div class="shared-asset-src">${a.source}</div>
        </div>
      `).join('');
    } catch {
      grid.innerHTML = '<div class="hint-text">Unable to load shared assets.</div>';
    }
  }

  async function loadAiVersions() {
    const listEl = document.getElementById('aiVersionsList');
    const retSel = document.getElementById('aiVersionRetentionSelect');
    if (!listEl) return;
    try {
      const { retentionDays, versions } = await api('/api/layera/mcp/versions');
      if (retSel && retentionDays) retSel.value = String(retentionDays);
      if (!versions || !versions.length) {
        listEl.innerHTML = '<div class="hint-text">No active AI branches. When an AI agent edits or creates a document, branch checkpoints appear here for 10–20 days until you confirm them.</div>';
        return;
      }
      const bySlug = {};
      versions.forEach((v) => {
        bySlug[v.slug] = bySlug[v.slug] || [];
        bySlug[v.slug].push(v);
      });
      listEl.innerHTML = Object.entries(bySlug).map(([slug, snaps]) => `
        <div class="ai-branch-card">
          <div class="ai-branch-head">
            <div>
              <strong>${slug}</strong>
              <span class="ai-branch-tag">branch: ai/${slug}</span>
            </div>
            <button class="home-pill-cta blue" data-confirm-branch="${slug}">Confirm &amp; Prune Branch</button>
          </div>
          ${snaps.map((s) => `
            <div class="ai-checkpoint-row">
              <div>
                <strong>${s.isBase ? 'Starting Layer' : s.tool}</strong> — ${s.summary}
                <div class="settings-sub">${new Date(s.ts).toLocaleString()} · auto-deletes ${new Date(s.expiresAt).toLocaleDateString()}</div>
              </div>
              <button class="home-pill-cta dark" data-restore-ver="${s.id}">Restore Layer</button>
            </div>
          `).join('')}
        </div>
      `).join('');

      listEl.querySelectorAll('[data-restore-ver]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const res = await api(`/api/layera/mcp/versions/${encodeURIComponent(btn.dataset.restoreVer)}/restore`, { method: 'POST' });
          await loadDocsList(res.slug, false);
          showToast(`Rolled back "${res.slug}" to selected layer`);
        });
      });
      listEl.querySelectorAll('[data-confirm-branch]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const res = await api(`/api/layera/mcp/versions/${encodeURIComponent(btn.dataset.confirmBranch)}/confirm`, { method: 'POST' });
          await loadAiVersions();
          showToast(`Approved & pruned ${res.removed} AI version(s)`);
        });
      });
    } catch {
      listEl.innerHTML = '<div class="hint-text">Unable to load AI version branches.</div>';
    }
  }

  function renderHomeDashboard() {
    const isSettings = state.homeFilter === 'settings';
    const isMcp = state.homeFilter === 'mcp';
    const isAssets = state.homeFilter === 'assets';
    const isAiLogs = state.homeFilter === 'ai-logs';
    const hideFiles = isSettings || isMcp || isAssets || isAiLogs;
    const hideTemplates = hideFiles || state.homeFilter === 'starred' || state.homeFilter === 'trash';
    const tplSec = document.getElementById('homeTemplatesSection');
    const filesSec = document.getElementById('homeFilesSection');
    const settingsView = document.getElementById('homeSettingsView');
    const mcpView = document.getElementById('homeMcpView');
    const assetsView = document.getElementById('homeAssetsView');
    const aiLogsView = document.getElementById('homeAiLogsView');
    if (tplSec) tplSec.classList.toggle('hidden', hideTemplates);
    if (filesSec) filesSec.classList.toggle('hidden', hideFiles);
    if (settingsView) settingsView.classList.toggle('hidden', !isSettings);
    if (mcpView) mcpView.classList.toggle('hidden', !isMcp);
    if (assetsView) assetsView.classList.toggle('hidden', !isAssets);
    if (aiLogsView) aiLogsView.classList.toggle('hidden', !isAiLogs);

    const titles = {
      all: 'Recents',
      'pdf-studio': 'PDF Studio',
      penpot: 'Pinport',
      starred: 'Starred',
      assets: 'Shared Asset Studio',
      trash: 'Trash',
      settings: 'Settings',
      mcp: 'Local MCP Control Center',
      'ai-logs': 'AI Logs & Branch Rollback',
    };
    els.homeSectionTitle.textContent = titles[state.homeFilter] || 'Recents';
    if (isAssets) { loadSharedAssets(); return; }
    if (isAiLogs) { loadAiVersions(); return; }
    if (isSettings || isMcp) return;

    const filesLabel = document.getElementById('homeFilesLabel');
    if (filesLabel) {
      filesLabel.textContent = state.homeFilter === 'trash' ? 'Trash' : 'Recent Files';
    }

    const trashedPinport = state.trashedPinportFiles || [];
    const trashedCount = state.docs.filter((d) => d.trashed).length + trashedPinport.length;
    ['trashCountBadge', 'macTrashBadge'].forEach((id) => {
      const badge = document.getElementById(id);
      if (badge) {
        badge.textContent = String(trashedCount);
        badge.classList.toggle('hidden', trashedCount === 0);
      }
    });
    const btnClearTrash = document.getElementById('btnClearTrash');
    if (btnClearTrash) {
      btnClearTrash.classList.toggle('hidden', !(state.homeFilter === 'trash' && trashedCount > 0));
    }

    const q = state.homeSearch.trim().toLowerCase();
    const pdfItems = state.docs.map((d) => ({ ...d, _kind: 'pdf' }));
    const pinportItems = (state.pinportFiles || []).map((f) => ({
      slug: f.id,
      title: f.name,
      mode: 'penpot',
      starred: false,
      trashed: false,
      pages: 1,
      url: f.url,
      projectName: f.projectName,
      _kind: 'pinport',
    }));
    const trashedPinportItems = trashedPinport.map((f) => ({
      slug: f.id,
      title: f.name,
      mode: 'penpot',
      starred: false,
      trashed: true,
      pages: 1,
      url: f.url,
      projectName: f.projectName,
      _kind: 'pinport',
    }));

    const combined = [...pinportItems, ...trashedPinportItems, ...pdfItems];
    const filtered = combined.filter((d) => {
      if (state.homeFilter === 'trash') {
        if (!d.trashed) return false;
      } else {
        if (d.trashed) return false;
        if (state.homeFilter === 'pdf-studio' && d._kind === 'pinport') return false;
        if (state.homeFilter === 'penpot' && d._kind !== 'pinport') return false;
        if (state.homeFilter === 'starred' && !d.starred) return false;
      }
      if (q && !d.title.toLowerCase().includes(q) && !String(d.slug).toLowerCase().includes(q)) return false;
      return true;
    });

    els.homeFilesGrid.innerHTML = '';
    if (!filtered.length) {
      els.homeFilesGrid.innerHTML = `<div class="hint-text" style="grid-column:1/-1;">${state.homeFilter === 'trash' ? 'Trash is empty.' : 'No files in this view yet.'}</div>`;
      syncHorizontalCarousel(els.homeFilesGrid, document.getElementById('filesNextBtn'), document.getElementById('filesDots'), 0);
      return;
    }

    const STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    const TRASH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
    filtered.forEach((d) => {
      const card = document.createElement('div');
      card.className = 'home-file-card';
      const isPinport = d._kind === 'pinport';
      card.dataset.slug = d.slug;
      card.dataset.title = d.title;
      card.dataset.kind = d._kind;
      if (d.url) card.dataset.url = d.url;
      card.dataset.starred = d.starred ? 'true' : 'false';
      card.dataset.trashed = d.trashed ? 'true' : 'false';
      let actionsHtml = '';
      if (state.homeFilter === 'trash') {
        actionsHtml = `
          <div class="home-card-actions" style="opacity:1;">
            <button class="home-card-action-btn" data-act="restore" title="Restore file">Restore</button>
            <button class="home-card-action-btn danger" data-act="purge" title="Delete permanently">Delete</button>
          </div>
        `;
      } else {
        actionsHtml = `
          <div class="home-card-actions">
            <button class="home-card-action-btn danger" data-act="trash" title="Move to Trash">${TRASH_SVG}</button>
          </div>
        `;
      }
      card.innerHTML = `
        <div class="home-file-thumb">
          <div class="home-file-paper">
            <div class="paper-bar title" style="${isPinport ? 'background:#6366f1;' : ''}"></div>
            <div class="paper-bar"></div>
            <div class="paper-bar short"></div>
            <div class="paper-bar"></div>
          </div>
          ${actionsHtml}
          ${isPinport || state.homeFilter === 'trash' ? '' : `<button class="home-star-btn ${d.starred ? 'starred' : ''}" title="Star file">${STAR_SVG}</button>`}
        </div>
        <div class="home-file-meta">
          <div class="home-file-title">${d.title}</div>
          <div class="home-file-sub">
            <span class="mode-tag ${isPinport ? 'penpot' : ''}">${isPinport ? 'Pinport' : 'PDF Studio'}</span>
            <span>${isPinport ? (d.projectName || 'Penpot') : `${d.pages || 1} page${(d.pages || 1) === 1 ? '' : 's'}`}</span>
          </div>
        </div>
      `;
      if (!isPinport) {
        const starBtn = card.querySelector('.home-star-btn');
        if (starBtn) {
          starBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            d.starred = !d.starred;
            await api(`/api/docs/${encodeURIComponent(d.slug)}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ meta: { starred: d.starred } }),
            });
            renderHomeDashboard();
          });
        }
      }
      const trashBtn = card.querySelector('[data-act="trash"]');
      if (trashBtn) {
        trashBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          d.trashed = true;
          animateFlyToTrash(card);
          const endpoint = isPinport
            ? `/api/pinport/files/${encodeURIComponent(d.slug)}/trash`
            : `/api/docs/${encodeURIComponent(d.slug)}/trash`;
          await api(endpoint, { method: 'POST' });
          setTimeout(async () => {
            await loadDocsList(null, false);
            showToast(`Moved "${d.title}" to Trash`);
          }, 340);
        });
      }
      const restoreBtn = card.querySelector('[data-act="restore"]');
      if (restoreBtn) {
        restoreBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          d.trashed = false;
          const endpoint = isPinport
            ? `/api/pinport/files/${encodeURIComponent(d.slug)}/restore`
            : `/api/docs/${encodeURIComponent(d.slug)}/restore`;
          await api(endpoint, { method: 'POST' });
          await loadDocsList(null, false);
          showToast(`Restored "${d.title}"`);
        });
      }
      const purgeBtn = card.querySelector('[data-act="purge"]');
      if (purgeBtn) {
        purgeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          askPermanentDelete(`This will permanently delete "${d.title}". This action cannot be undone.`, async () => {
            const endpoint = isPinport
              ? `/api/pinport/files/${encodeURIComponent(d.slug)}`
              : `/api/docs/${encodeURIComponent(d.slug)}`;
            await api(endpoint, { method: 'DELETE' });
            await loadDocsList(null, false);
            showToast(`Permanently deleted "${d.title}"`);
          });
        });
      }
      const openItem = () => {
        if (state.homeFilter === 'trash') return;
        if (isPinport) {
          window.location.href = d.url;
        } else {
          els.docSelect.value = d.slug;
          enterEditor(d.slug);
        }
      };
      card.addEventListener('dblclick', openItem);
      card.addEventListener('click', openItem);
      els.homeFilesGrid.appendChild(card);
    });

    requestAnimationFrame(() => {
      syncHorizontalCarousel(els.homeFilesGrid, document.getElementById('filesNextBtn'), document.getElementById('filesDots'));
      syncHorizontalCarousel(document.getElementById('homeTemplatesRow'), document.getElementById('tplNextBtn'), document.getElementById('tplDots'));
    });
  }

  document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.dataset.hfilter;
      document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => {
        b.classList.toggle('active', b.dataset.hfilter === targetFilter);
      });
      state.homeFilter = targetFilter;
      renderHomeDashboard();
      if (['all', 'pdf-studio', 'penpot', 'starred', 'trash'].includes(targetFilter)) {
        loadDocsList(null, false);
      }
    });
  });

  if (els.homeSearchInput) {
    els.homeSearchInput.addEventListener('input', () => {
      state.homeSearch = els.homeSearchInput.value;
      renderHomeDashboard();
    });
  }

  const homeTemplatesRow = document.getElementById('homeTemplatesRow');
  const tplNextBtn = document.getElementById('tplNextBtn');
  const tplDots = document.getElementById('tplDots');
  if (homeTemplatesRow && tplNextBtn) {
    const wireScroll = (row, btn, dots) => {
      row.addEventListener('scroll', () => syncHorizontalCarousel(row, btn, dots));
      btn.addEventListener('click', () => {
        const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
        if (row.scrollLeft >= maxScroll - 8) {
          row.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          row.scrollBy({ left: row.clientWidth * 0.85, behavior: 'smooth' });
        }
      });
    };
    wireScroll(homeTemplatesRow, tplNextBtn, tplDots);
    if (els.homeFilesGrid) {
      wireScroll(els.homeFilesGrid, document.getElementById('filesNextBtn'), document.getElementById('filesDots'));
    }
    window.addEventListener('resize', () => {
      syncHorizontalCarousel(homeTemplatesRow, tplNextBtn, tplDots);
      syncHorizontalCarousel(els.homeFilesGrid, document.getElementById('filesNextBtn'), document.getElementById('filesDots'));
    });
  }

  els.homeNewPdfBtn.addEventListener('click', () => {
    state.selectedMode = 'pdf-studio';
    document.querySelectorAll('.mode-choice-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === 'pdf-studio'));
    els.newDocTitle.value = '';
    els.newDocModal.classList.remove('hidden');
  });

  if (els.homeNewPenpotBtn) {
    els.homeNewPenpotBtn.addEventListener('click', () => {
      window.location.href = '/pinport/';
    });
  }

  els.homeImportPdfBtn.addEventListener('click', () => {
    els.pdfUploadInput.value = '';
    els.importPdfModal.classList.remove('hidden');
  });

  document.querySelectorAll('.home-tpl-card').forEach((card) => {
    card.addEventListener('click', async () => {
      const tpl = window.PDF_TEMPLATES[card.dataset.htpl] || window.PDF_TEMPLATES.blank;
      const mode = card.dataset.hmode || 'pdf-studio';
      const created = await api('/api/docs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: tpl.title, html: tpl.html, css: tpl.css, meta: { mode } }),
      });
      await loadDocsList(created.slug, false);
      enterEditor(created.slug);
    });
  });

  // --- Collapse Both Sidebars & Logo Menu ---
  function toggleCollapseSidebars() {
    state.sidebarsCollapsed = !state.sidebarsCollapsed;
    els.studioShell.classList.toggle('sidebars-collapsed', state.sidebarsCollapsed);
    els.collapsedPill.classList.toggle('hidden', !state.sidebarsCollapsed);
    if (state.doc) {
      els.collapsedDocTitle.textContent = state.doc.meta?.title || state.currentSlug;
      const isPenpot = state.doc.meta?.mode === 'penpot';
      els.collapsedModeBadge.textContent = isPenpot ? 'Penpot' : 'PDF Studio';
    }
  }

  els.btnCollapseSidebars.addEventListener('click', toggleCollapseSidebars);
  els.btnExpandSidebars.addEventListener('click', toggleCollapseSidebars);

  els.btnLogoMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    const wasHidden = els.logoMenu.classList.contains('hidden');
    closeAllPillMenus();
    if (wasHidden) els.logoMenu.classList.remove('hidden');
  });
  els.menuBackToHome.addEventListener('click', () => {
    closeAllPillMenus();
    backToHome();
  });
  document.querySelectorAll('[data-lmenu]').forEach((item) => {
    item.addEventListener('click', () => {
      const act = item.dataset.lmenu;
      closeAllPillMenus();
      if (act === 'new') els.btnNewDoc.click();
      if (act === 'import') els.btnImportPdf.click();
      if (act === 'export') doExportPdf();
      if (act === 'collapse') toggleCollapseSidebars();
      if (act === 'prefs') els.prefsModal.classList.remove('hidden');
    });
  });

  document.querySelectorAll('.pill-caret').forEach((caret) => {
    caret.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = document.getElementById(caret.dataset.menu);
      const wasHidden = target.classList.contains('hidden');
      closeAllPillMenus();
      if (wasHidden) target.classList.remove('hidden');
    });
  });

  // --- Context Menu Engine (with crisp SVG icons) ---
  const CTX_ICONS = {
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    dup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
    front: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
    group: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M13 7h4v4M7 13v4h4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    rename: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
    del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    rot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><polyline points="21 3 21 8 16 8"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3"/><path d="M12 4v16"/><path d="M9 20h6"/></svg>',
    rect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
    fit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  };

  function hideContextMenu() {
    els.contextMenu.classList.add('hidden');
    els.contextMenu.innerHTML = '';
  }

  function showContextMenu(clientX, clientY, items) {
    els.contextMenu.innerHTML = '';
    items.forEach((it) => {
      if (it === 'sep') {
        const sep = document.createElement('div');
        sep.className = 'menu-sep';
        els.contextMenu.appendChild(sep);
        return;
      }
      const btn = document.createElement('button');
      btn.className = `menu-item ${it.danger ? 'danger' : ''}`;
      const iconHtml = it.icon && CTX_ICONS[it.icon] ? CTX_ICONS[it.icon] : '';
      btn.innerHTML = `${iconHtml}<span>${it.label}</span>${it.kbd ? `<kbd>${it.kbd}</kbd>` : ''}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        hideContextMenu();
        it.action();
      });
      els.contextMenu.appendChild(btn);
    });
    els.contextMenu.classList.remove('hidden');
    const mw = els.contextMenu.offsetWidth || 215;
    const mh = els.contextMenu.offsetHeight || 260;
    const left = Math.min(clientX, window.innerWidth - mw - 10);
    const top = Math.min(clientY, window.innerHeight - mh - 10);
    els.contextMenu.style.left = `${Math.max(8, left)}px`;
    els.contextMenu.style.top = `${Math.max(8, top)}px`;
  }

  window.addEventListener('click', () => {
    closeAllPillMenus();
    hideContextMenu();
  });

  function setTool(tool) {
    state.tool = tool;
    state.penPoints = [];
    state.penSvg = null;
    els.canvasScroll.classList.toggle('hand-mode', tool === 'hand');

    const isPointer = ['move', 'hand', 'scale', 'ruler'].includes(tool);
    const isDraw = ['pen', 'pencil'].includes(tool);
    els.btnActivePointer.classList.toggle('active', isPointer);
    els.btnActiveDraw.classList.toggle('active', isDraw);
    els.btnActiveText?.classList.toggle('active', tool === 'text');

    if (els.canvasFrame?.contentDocument?.documentElement) {
      els.canvasFrame.contentDocument.documentElement.dataset.tool = tool;
    }

    if (isPointer) {
      els.btnActivePointer.dataset.tool = tool;
      const srcItem = document.querySelector(`#menuPointer .menu-item[data-tool="${tool}"] svg`);
      if (srcItem) els.btnActivePointer.innerHTML = srcItem.outerHTML;
    }
    if (isDraw) {
      els.btnActiveDraw.dataset.tool = tool;
      const srcItem = document.querySelector(`#menuDraw .menu-item[data-tool="${tool}"] svg`);
      if (srcItem) els.btnActiveDraw.innerHTML = srcItem.outerHTML;
    }

    const vBar = document.getElementById('vectorUpperBar');
    if (vBar) vBar.classList.toggle('hidden', !isDraw);

    document.querySelectorAll('#menuPointer .menu-item').forEach((m) => m.classList.toggle('active', m.dataset.tool === tool));
    document.querySelectorAll('#menuDraw .menu-item').forEach((m) => m.classList.toggle('active', m.dataset.tool === tool));

    if (tool === 'hand') showToast('Hand Tool: drag canvas to pan', 1800);
    if (tool === 'pencil') showToast('Pencil Tool: draw freehand on page', 2000);
    if (tool === 'pen') showToast('Pen Tool: click points on page, double-click to finish', 2400);
    if (tool === 'scale') showToast('Scale Tool: select element & drag handles proportionally', 2000);
    if (tool === 'ruler') showToast('Ruler Tool: click two points on a page to measure', 2200);
  }

  // Vector Edit Upper Toolbar Actions
  const vectorUpperBar = document.getElementById('vectorUpperBar');
  if (vectorUpperBar) {
    vectorUpperBar.querySelectorAll('[data-vact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.vact;
        if (act === 'done') {
          if (state.penSvg) {
            const { svg, preview } = state.penSvg;
            if (preview) preview.remove();
            state.penSvg = null;
            state.penPoints = [];
            selectCanvasElement(svg);
            syncHtmlFromCanvas();
          }
          setTool('move');
          return;
        }
        vectorUpperBar.querySelectorAll('.vbar-btn[data-vact]').forEach((b) => {
          if (['move', 'lasso', 'bend'].includes(b.dataset.vact)) b.classList.toggle('active', b === btn);
        });
        const svgTarget = state.penSvg?.svg || (state.selectedEl?.tagName === 'SVG' ? state.selectedEl : null);
        if (act === 'erase' && state.penSvg && state.penPoints.length > 0) {
          state.penPoints.pop();
          state.penSvg.poly.setAttribute('points', state.penPoints.map((p) => `${p[0]},${p[1]}`).join(' '));
          syncHtmlFromCanvas();
          showToast('Erased last point');
        } else if (act === 'cut' && state.penSvg && state.penPoints.length > 1) {
          state.penPoints.pop();
          state.penSvg.poly.setAttribute('points', state.penPoints.map((p) => `${p[0]},${p[1]}`).join(' '));
          syncHtmlFromCanvas();
          showToast('Cut last segment');
        } else if (act === 'paint' && svgTarget) {
          const shape = svgTarget.querySelector('path, polyline, polygon');
          if (shape) {
            const cur = shape.getAttribute('fill');
            shape.setAttribute('fill', !cur || cur === 'none' ? 'rgba(13,153,255,0.2)' : 'none');
            syncHtmlFromCanvas();
            showToast('Toggled vector fill');
          }
        } else if (act === 'close-path' && state.penSvg && state.penPoints.length >= 3) {
          const pts = [...state.penPoints, state.penPoints[0]];
          state.penSvg.poly.setAttribute('points', pts.map((p) => `${p[0]},${p[1]}`).join(' '));
          syncHtmlFromCanvas();
          showToast('Closed vector path');
        } else if (act === 'bend') {
          showToast('Bend mode: click/drag vector points smoothly');
        } else if (act === 'move') {
          showToast('Vector Move mode');
        }
      });
    });
  }

  els.btnActivePointer.addEventListener('click', () => setTool(els.btnActivePointer.dataset.tool || 'move'));
  els.btnActiveDraw.addEventListener('click', () => setTool(els.btnActiveDraw.dataset.tool || 'pencil'));

  document.querySelectorAll('#menuPointer .menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      const t = item.dataset.tool;
      els.btnActivePointer.dataset.tool = t;
      setTool(t);
      closeAllPillMenus();
    });
  });

  document.querySelectorAll('#menuDraw .menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      const t = item.dataset.tool;
      els.btnActiveDraw.dataset.tool = t;
      setTool(t);
      closeAllPillMenus();
    });
  });

  // Hand Tool Panning on Canvas Scroll
  els.canvasScroll.addEventListener('pointerdown', (e) => {
    if (state.tool !== 'hand') return;
    e.preventDefault();
    els.canvasScroll.classList.add('panning');
    state.handPan = {
      startX: e.clientX,
      startY: e.clientY,
      scrollL: els.canvasScroll.scrollLeft,
      scrollT: els.canvasScroll.scrollTop,
    };
  });
  window.addEventListener('pointermove', (e) => {
    if (!state.handPan) return;
    els.canvasScroll.scrollLeft = state.handPan.scrollL - (e.clientX - state.handPan.startX);
    els.canvasScroll.scrollTop = state.handPan.scrollT - (e.clientY - state.handPan.startY);
  });
  window.addEventListener('pointerup', () => {
    if (!state.handPan) return;
    state.handPan = null;
    els.canvasScroll.classList.remove('panning');
  });

  // --- Document Loading & Saving ---
  async function loadDocsList(selectSlug = null, autoOpen = true) {
    const { docs } = await api('/api/docs');
    state.docs = docs || [];
    els.docSelect.innerHTML = '';

    for (const d of state.docs.filter((item) => !item.trashed)) {
      const opt = document.createElement('option');
      opt.value = d.slug;
      opt.textContent = d.title;
      els.docSelect.appendChild(opt);
    }

    const activeDocs = state.docs.filter((item) => !item.trashed);
    const target = selectSlug && activeDocs.some((d) => d.slug === selectSlug)
      ? selectSlug
      : (activeDocs[0]?.slug || null);
    if (target) els.docSelect.value = target;
    await loadPinportLiveFiles();
    renderHomeDashboard();
    if (autoOpen && target) await openDoc(target);
  }

  async function openDoc(slug) {
    const doc = await api(`/api/docs/${encodeURIComponent(slug)}`);
    state.currentSlug = slug;
    state.doc = doc;
    state.selectedEl = null;
    state.selectedEls = [];
    state.dragState = null;
    state.resizeState = null;
    state.drawState = null;
    state.penSvg = null;
    state.penPoints = [];
    state.activePageIndex = 0;
    state.undoStack = [];
    state.redoStack = [];
    setTool('move');
    els.codeHtml.value = doc.html;
    els.codeCss.value = doc.css;
    updateCodeGutter();
    syncSizeControlsFromDoc();
    renderAssetsGrid();
    renderCanvas();
    clearInspector();
    setSaveStatus('Saved', false);
  }

  function scheduleSave() {
    setSaveStatus('Saving…', true);
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(saveCurrentDoc, 450);
  }

  async function saveCurrentDoc() {
    if (!state.currentSlug || !state.doc) return;
    try {
      await api(`/api/docs/${encodeURIComponent(state.currentSlug)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          html: state.doc.html,
          css: state.doc.css,
          meta: state.doc.meta,
        }),
      });
      setSaveStatus('Saved', false);
    } catch (err) {
      setSaveStatus('Save error', false);
      showToast(`Save error: ${err.message}`);
    }
  }

  function serializeCanvasHtml() {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return state.doc.html;
    const root = idoc.querySelector('.document') || idoc.body;
    const clone = root.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
    clone.querySelectorAll('[data-pdf-selected]').forEach((el) => el.removeAttribute('data-pdf-selected'));
    clone.querySelectorAll('[data-pdf-hover]').forEach((el) => el.removeAttribute('data-pdf-hover'));
    clone.querySelectorAll('.smart-guide, .resize-overlay').forEach((el) => el.remove());
    clone.querySelectorAll('[style=""]').forEach((el) => el.removeAttribute('style'));
    return clone.outerHTML + '\n';
  }

  function syncHtmlFromCanvas() {
    if (state.isInternalUpdate) return;
    const html = serializeCanvasHtml();
    state.doc.html = html;
    els.codeHtml.value = html;
    scheduleSave();
  }

  // --- Canvas Rendering ---
  function renderCanvas() {
    if (!state.doc) return;
    const baseHref = `/doc-assets/${encodeURIComponent(state.currentSlug)}/`;
    const gridCss = state.prefs.grid
      ? `.pdf-page::before { content: ""; position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(to right, rgba(13,153,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,153,255,0.08) 1px, transparent 1px); background-size: 20px 20px; z-index: 1; }`
      : '';
    const isPenpot = state.doc?.meta?.mode === 'penpot';
    els.studioShell.dataset.mode = isPenpot ? 'penpot' : 'pdf-studio';
    const penpotCss = isPenpot
      ? `
        html, body { background-color: #161616 !important; background-image: radial-gradient(#2c2c2c 1.2px, transparent 1.2px) !important; background-size: 24px 24px !important; min-width: 2400px; min-height: 1600px; }
        .document { flex-direction: row !important; flex-wrap: wrap !important; gap: 48px !important; padding: 56px !important; align-items: flex-start !important; justify-content: flex-start !important; }
        .pdf-page { overflow: visible !important; border-radius: 2px; }
      `
      : '';
    const editorCss = `
      * { scrollbar-width: thin; scrollbar-color: #3e3e3e #181818; }
      ::-webkit-scrollbar { width: 8px; height: 8px; }
      ::-webkit-scrollbar-track { background: #181818; }
      ::-webkit-scrollbar-thumb { background: #3a3a3a; border-radius: 4px; }
      html, body { background: transparent !important; margin: 0; padding: 0; }
      .document { display: flex; flex-direction: column; gap: 24px; align-items: center; }
      .pdf-page { box-shadow: 0 12px 36px rgba(0,0,0,0.45); outline: none; position: relative; overflow: hidden; }
      [data-pdf-hover] { outline: 1.5px dashed rgba(13, 153, 255, 0.75) !important; outline-offset: 2px; }
      [data-pdf-selected] { outline: 2px solid #0d99ff !important; outline-offset: 2px; cursor: move; }
      [data-pdf-selected][contenteditable="true"] { cursor: text; }
      .smart-guide { position: absolute; background: #ff2d55; pointer-events: none; z-index: 9999; }
      [data-hidden="true"] { display: none !important; }
      .resize-overlay { position: absolute; pointer-events: none; border: 1.5px solid #0d99ff; z-index: 9998; box-sizing: border-box; }
      .resize-handle { position: absolute; width: 9px; height: 9px; background: #ffffff; border: 1.5px solid #0d99ff; border-radius: 2px; pointer-events: auto; }
      .resize-handle[data-dir="nw"] { left: -5px; top: -5px; cursor: nwse-resize; }
      .resize-handle[data-dir="ne"] { right: -5px; top: -5px; cursor: nesw-resize; }
      .resize-handle[data-dir="sw"] { left: -5px; bottom: -5px; cursor: nesw-resize; }
      .resize-handle[data-dir="se"] { right: -5px; bottom: -5px; cursor: nwse-resize; }
      .resize-handle[data-dir="n"] { left: calc(50% - 4px); top: -5px; cursor: ns-resize; }
      .resize-handle[data-dir="s"] { left: calc(50% - 4px); bottom: -5px; cursor: ns-resize; }
      .resize-handle[data-dir="w"] { left: -5px; top: calc(50% - 4px); cursor: ew-resize; }
      .resize-handle[data-dir="e"] { right: -5px; top: calc(50% - 4px); cursor: ew-resize; }
      html[data-tool="hand"], html[data-tool="hand"] * { cursor: grab !important; }
      html[data-tool="scale"] .pdf-page * { cursor: nwse-resize !important; }
      html[data-tool="text"] .pdf-page, html[data-tool="text"] .pdf-page * { cursor: text !important; }
      html[data-tool="pen"] .pdf-page, html[data-tool="pencil"] .pdf-page, html[data-tool="ruler"] .pdf-page { cursor: crosshair !important; }
      ${gridCss}
      ${penpotCss}
    `;

    const srcdoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <base href="${baseHref}" />
  <style id="docCssTag">${state.doc.css}</style>
  <style>${editorCss}</style>
</head>
<body>${state.doc.html}</body>
</html>`;

    state.isInternalUpdate = true;
    els.canvasFrame.onload = () => {
      if (els.canvasFrame.contentDocument?.documentElement) {
        els.canvasFrame.contentDocument.documentElement.dataset.tool = state.tool || 'move';
      }
      attachCanvasListeners();
      resizeIframeToContent();
      refreshPagesAndLayers();
      state.isInternalUpdate = false;
    };
    els.canvasFrame.srcdoc = srcdoc;
    applyZoom();
  }

  function resizeIframeToContent() {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc || !idoc.body) return;
    const isPenpot = state.doc?.meta?.mode === 'penpot';
    if (isPenpot) {
      els.canvasFrame.style.width = `${Math.max(2400, idoc.documentElement.scrollWidth)}px`;
      els.canvasFrame.style.height = `${Math.max(1600, idoc.documentElement.scrollHeight)}px`;
      return;
    }
    const pages = idoc.querySelectorAll('.pdf-page');
    let maxW = 794;
    pages.forEach((p) => {
      maxW = Math.max(maxW, p.offsetWidth || 794);
    });
    els.canvasFrame.style.width = `${maxW}px`;
    const h = Math.max(idoc.documentElement.scrollHeight, idoc.body.scrollHeight, 1123);
    els.canvasFrame.style.height = `${h + 24}px`;
  }

  function applyZoom() {
    els.zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
    els.canvasScaleWrapper.style.transform = `scale(${state.zoom})`;
  }

  // --- Pages & Layers (Clean SVG icons, 4-page scroll + search by # or name) ---
  const SVG_ICONS = {
    rect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
    circle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    poly: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/></svg>',
    line: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="20" x2="20" y2="4"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
    img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3"/><path d="M12 4v16"/><path d="M9 20h6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="12" y1="3" x2="12" y2="21"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2"/></svg>',
  };

  function getLayerMeta(el) {
    const tag = el.tagName;
    if (el.classList.contains('pdf-group')) return { icon: SVG_ICONS.box, label: el.dataset?.name || 'Group' };
    if (el.dataset?.name) {
      const n = el.dataset.name;
      const nl = n.toLowerCase();
      if (nl.includes('rectangle') || nl.includes('background') || nl.includes('highlight') || nl.includes('redact') || nl.includes('card')) return { icon: SVG_ICONS.rect, label: n };
      if (nl.includes('ellipse') || nl.includes('circle')) return { icon: SVG_ICONS.circle, label: n };
      if (nl.includes('star')) return { icon: SVG_ICONS.star, label: n };
      if (nl.includes('polygon') || nl.includes('triangle')) return { icon: SVG_ICONS.poly, label: n };
      if (nl.includes('line') || nl.includes('arrow') || nl.includes('divider') || nl.includes('measure')) return { icon: SVG_ICONS.line, label: n };
      if (nl.includes('pencil') || nl.includes('pen') || nl.includes('signature')) return { icon: SVG_ICONS.pen, label: n };
      if (nl.includes('heading') || nl.includes('paragraph') || nl.includes('header') || nl.includes('footer') || nl.includes('text')) return { icon: SVG_ICONS.text, label: n };
      if (nl.includes('image') || nl.includes('logo')) return { icon: SVG_ICONS.img, label: n };
      if (nl.includes('vector') || nl.includes('icon')) return { icon: SVG_ICONS.rect, label: n };
      return { icon: SVG_ICONS.rect, label: n };
    }
    if (tag === 'IMG' || el.classList.contains('pdf-image-block')) return { icon: SVG_ICONS.img, label: 'Image' };
    if (tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'P' || tag === 'SPAN') {
      const txt = el.textContent.trim().slice(0, 22) || 'Text';
      return { icon: SVG_ICONS.text, label: txt };
    }
    if (tag === 'UL' || tag === 'OL') return { icon: SVG_ICONS.list, label: 'List' };
    if (tag === 'TABLE') return { icon: SVG_ICONS.table, label: 'Table' };
    if (el.classList.contains('callout')) return { icon: SVG_ICONS.rect, label: 'Callout' };
    if (el.classList.contains('pdf-shape')) return { icon: SVG_ICONS.rect, label: 'Rectangle' };
    return { icon: SVG_ICONS.rect, label: tag.toLowerCase() };
  }

  function refreshPagesAndLayers() {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    const pages = Array.from(idoc.querySelectorAll('.pdf-page'));
    if (state.activePageIndex >= pages.length) state.activePageIndex = Math.max(0, pages.length - 1);

    els.pageCountBadge.textContent = String(pages.length);
    els.pageTotalLabel.textContent = `/ ${pages.length}`;
    els.pageJumpInput.max = String(pages.length || 1);
    els.pageJumpInput.value = String(state.activePageIndex + 1);

    els.pagesList.innerHTML = '';
    const q = state.pageFilter.trim().toLowerCase();
    pages.forEach((pageEl, idx) => {
      const numStr = String(idx + 1);
      const name = pageEl.dataset.name || `Page ${numStr}`;
      if (q && !name.toLowerCase().includes(q) && !numStr.includes(q)) return;

      const row = document.createElement('div');
      row.className = `page-item ${idx === state.activePageIndex ? 'active' : ''}`;
      row.innerHTML = `
        <div class="page-left"><span class="page-thumb-box"></span><span class="page-title-txt">${name}</span></div>
        <div style="display:flex;align-items:center;gap:4px;">
          <button class="page-del-btn" title="Delete Page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          <span class="badge-muted">${numStr}</span>
        </div>`;
      row.querySelector('.page-del-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        pageActionAt('del', idx);
      });
      row.addEventListener('click', () => {
        state.activePageIndex = idx;
        refreshPagesAndLayers();
        pageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      row.addEventListener('dblclick', () => pageActionAt('rename', idx));
      row.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.activePageIndex = idx;
        refreshPagesAndLayers();
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'add', label: 'Add Page After', action: () => pageActionAt('addAfter', idx) },
          { icon: 'dup', label: 'Duplicate Page', action: () => pageActionAt('dup', idx) },
          { icon: 'rename', label: 'Rename Page', action: () => pageActionAt('rename', idx) },
          'sep',
          { icon: 'front', label: 'Move Page Up', action: () => pageActionAt('up', idx) },
          { icon: 'back', label: 'Move Page Down', action: () => pageActionAt('down', idx) },
          { icon: 'rot', label: 'Rotate 90°', action: () => pageActionAt('rot', idx) },
          'sep',
          { icon: 'del', label: 'Delete Page', danger: true, action: () => pageActionAt('del', idx) },
        ]);
      });
      els.pagesList.appendChild(row);
    });

    els.layersList.innerHTML = '';
    const activePage = pages[state.activePageIndex];
    if (!activePage) {
      els.layerCountBadge.textContent = '0';
      return;
    }

    const children = Array.from(activePage.children).filter(
      (el) => !el.classList.contains('smart-guide') && !el.classList.contains('pdf-watermark') && !el.classList.contains('resize-overlay')
    );
    els.layerCountBadge.textContent = String(children.length);

    const EYE_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    const EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
    const LOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
    const UNLOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
    const TRASH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';

    const usedNames = new Map();
    children.forEach((el) => {
      const meta = getLayerMeta(el);
      let baseLabel = meta.label === 'Shape' || meta.label === 'Vector Shape' ? 'Vector' : meta.label;
      const count = (usedNames.get(baseLabel) || 0) + 1;
      usedNames.set(baseLabel, count);
      const uniqueLabel = count > 1 && !/\d+$/.test(baseLabel) ? `${baseLabel} ${count}` : (count > 1 ? `${baseLabel} (${count})` : baseLabel);
      const isHidden = el.dataset.hidden === 'true';
      const isLocked = el.dataset.locked === 'true';
      const src = el.dataset.layerSource || '';
      const isSelected = el === state.selectedEl || state.selectedEls.includes(el);

      const item = document.createElement('div');
      item.className = `layer-item ${isSelected ? 'active' : ''} ${isHidden ? 'is-hidden' : ''} ${isLocked ? 'is-locked' : ''}`;
      item.setAttribute('draggable', 'false');
      item.innerHTML = `
        <div class="layer-left">
          <span class="layer-icon">${meta.icon}</span>
          <span class="layer-name">${uniqueLabel}</span>
          ${src ? `<span class="layer-source-tag ${src}">${src}</span>` : ''}
        </div>
        <div class="layer-actions">
          <button class="layer-mini-btn ${isHidden ? 'on' : ''}" data-act="hide" title="${isHidden ? 'Show' : 'Hide'}">${isHidden ? EYE_OFF : EYE_OPEN}</button>
          <button class="layer-mini-btn ${isLocked ? 'on' : ''}" data-act="lock" title="${isLocked ? 'Unlock' : 'Lock'}">${isLocked ? LOCK_ICON : UNLOCK_ICON}</button>
          <button class="layer-mini-btn" data-act="del" title="Delete">${TRASH_ICON}</button>
        </div>
      `;
      item.addEventListener('click', (e) => {
        if (e.target.closest('.layer-mini-btn')) return;
        if (['hand', 'pen', 'pencil', 'ruler'].includes(state.tool)) setTool('move');
        selectCanvasElement(el, false, e.shiftKey);
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      item.addEventListener('dblclick', (e) => {
        if (e.target.closest('.layer-mini-btn')) return;
        const next = prompt('Rename layer:', meta.label);
        if (next && next.trim()) {
          el.dataset.name = next.trim();
          refreshPagesAndLayers();
          syncHtmlFromCanvas();
        }
      });
      item.querySelector('[data-act="hide"]').addEventListener('click', () => {
        pushUndo();
        el.dataset.hidden = isHidden ? 'false' : 'true';
        if (el.dataset.hidden === 'false') delete el.dataset.hidden;
        refreshPagesAndLayers();
        syncHtmlFromCanvas();
      });
      item.querySelector('[data-act="lock"]').addEventListener('click', () => {
        pushUndo();
        el.dataset.locked = isLocked ? 'false' : 'true';
        if (el.dataset.locked === 'false') delete el.dataset.locked;
        refreshPagesAndLayers();
        syncHtmlFromCanvas();
      });
      item.querySelector('[data-act="del"]').addEventListener('click', () => {
        pushUndo();
        if (state.selectedEl === el) selectCanvasElement(null);
        el.remove();
        resizeIframeToContent();
        refreshPagesAndLayers();
        syncHtmlFromCanvas();
      });
      item.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectCanvasElement(el, false, e.shiftKey);
        showLayerContextMenu(e.clientX, e.clientY, el);
      });
      els.layersList.appendChild(item);
    });
  }

  els.btnTogglePageSearch.addEventListener('click', () => {
    const isCollapsed = els.pageSearchWrap.classList.toggle('collapsed');
    if (!isCollapsed) {
      setTimeout(() => els.pageSearchInput.focus(), 120);
    } else {
      els.pageSearchInput.value = '';
      state.pageFilter = '';
      refreshPagesAndLayers();
    }
  });
  els.pageSearchInput.addEventListener('input', () => {
    state.pageFilter = els.pageSearchInput.value;
    refreshPagesAndLayers();
  });
  els.btnAddPage.addEventListener('click', () => pageAction('add'));

  // --- Page Actions (OpenPDF Studio style) ---
  function pageActionAt(act, targetIdx = state.activePageIndex) {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    const docRoot = idoc.querySelector('.document') || idoc.body;
    const pages = Array.from(docRoot.querySelectorAll('.pdf-page'));
    const targetPage = pages[targetIdx];

    if (act === 'rename' && targetPage) {
      const curName = targetPage.dataset.name || `Page ${targetIdx + 1}`;
      const nextName = prompt('Rename page:', curName);
      if (nextName && nextName.trim()) {
        pushUndo();
        targetPage.dataset.name = nextName.trim();
        refreshPagesAndLayers();
        syncHtmlFromCanvas();
      }
      return;
    }

    pushUndo();
    if (act === 'add' || act === 'addAfter') {
      const count = pages.length + 1;
      const isPenpot = state.doc?.meta?.mode === 'penpot';
      const sec = idoc.createElement('section');
      sec.className = 'pdf-page';
      sec.dataset.page = String(count);
      sec.dataset.name = isPenpot ? `Artboard ${count}` : `Page ${count}`;
      if (isPenpot) {
        sec.style.cssText = 'width:800px;height:600px;min-height:600px;';
        sec.innerHTML = `<h2 data-name="Heading: Artboard ${count}" style="position:relative;margin:32px;">Artboard ${count}</h2>`;
      } else {
        sec.innerHTML = `<h2>Page ${count}</h2><p style="position:relative;">Double-click to edit text, or drag elements here.</p>`;
      }
      if (act === 'addAfter' && targetPage) {
        targetPage.after(sec);
        state.activePageIndex = targetIdx + 1;
      } else {
        docRoot.appendChild(sec);
        state.activePageIndex = count - 1;
      }
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act === 'dup' && targetPage) {
      const clone = targetPage.cloneNode(true);
      clone.dataset.name = `${targetPage.dataset.name || `Page ${targetIdx + 1}`} (Copy)`;
      targetPage.after(clone);
      state.activePageIndex = targetIdx + 1;
    } else if (act === 'up' && targetPage && targetPage.previousElementSibling) {
      targetPage.parentNode.insertBefore(targetPage, targetPage.previousElementSibling);
      state.activePageIndex = Math.max(0, targetIdx - 1);
    } else if (act === 'down' && targetPage && targetPage.nextElementSibling) {
      targetPage.parentNode.insertBefore(targetPage.nextElementSibling, targetPage);
      state.activePageIndex = Math.min(pages.length - 1, targetIdx + 1);
    } else if (act === 'rot' && targetPage) {
      const w = els.pageWidthMm.value;
      const h = els.pageHeightMm.value;
      updatePageDimensions(Number(h), Number(w), 'Rotated');
      return;
    } else if (act === 'del' && targetPage) {
      if (pages.length <= 1) return showToast('Cannot delete the only page');
      targetPage.remove();
      state.activePageIndex = Math.max(0, Math.min(targetIdx, pages.length - 2));
      selectCanvasElement(null);
    }
    resizeIframeToContent();
    refreshPagesAndLayers();
    syncHtmlFromCanvas();
  }

  function pageAction(act) {
    pageActionAt(act, state.activePageIndex);
  }

  function showLayerContextMenu(clientX, clientY, el) {
    const isHidden = el.dataset?.hidden === 'true';
    const isLocked = el.dataset?.locked === 'true';
    const isGroup = el.classList?.contains('pdf-group');
    const items = [
      { icon: 'edit', label: 'Edit Text', action: () => selectCanvasElement(el, true) },
      { icon: 'dup', label: 'Duplicate', kbd: 'Ctrl+D', action: () => { state.selectedEl = el; els.btnDuplicate.click(); } },
      {
        icon: 'copy',
        label: 'Copy',
        kbd: 'Ctrl+C',
        action: () => {
          const clone = el.cloneNode(true);
          clone.removeAttribute('data-pdf-selected');
          clone.removeAttribute('contenteditable');
          state.clipboardHtml = clone.outerHTML;
          showToast('Copied layer', 1400);
        },
      },
      'sep',
      { icon: 'front', label: 'Bring to Front', action: () => { state.selectedEl = el; els.btnBringFront.click(); } },
      { icon: 'back', label: 'Send to Back', action: () => { state.selectedEl = el; els.btnSendBack.click(); } },
      ...(isGroup || state.selectedEls.length > 1
        ? [{ icon: 'group', label: isGroup ? 'Ungroup' : 'Group Selection', kbd: 'Ctrl+G', action: toggleGroupSelection }]
        : []),
      'sep',
      {
        icon: 'eye',
        label: isHidden ? 'Show Layer' : 'Hide Layer',
        action: () => {
          pushUndo();
          if (isHidden) delete el.dataset.hidden;
          else el.dataset.hidden = 'true';
          refreshPagesAndLayers();
          syncHtmlFromCanvas();
        },
      },
      {
        icon: 'lock',
        label: isLocked ? 'Unlock Layer' : 'Lock Layer',
        action: () => {
          pushUndo();
          if (isLocked) delete el.dataset.locked;
          else el.dataset.locked = 'true';
          refreshPagesAndLayers();
          syncHtmlFromCanvas();
        },
      },
      {
        icon: 'rename',
        label: 'Rename Layer',
        action: () => {
          const meta = getLayerMeta(el);
          const next = prompt('Rename layer:', meta.label);
          if (next && next.trim()) {
            pushUndo();
            el.dataset.name = next.trim();
            refreshPagesAndLayers();
            syncHtmlFromCanvas();
          }
        },
      },
      'sep',
      {
        icon: 'del',
        label: 'Delete Layer',
        kbd: 'Del',
        danger: true,
        action: () => {
          pushUndo();
          if (state.selectedEl === el) selectCanvasElement(null);
          el.remove();
          resizeIframeToContent();
          refreshPagesAndLayers();
          syncHtmlFromCanvas();
        },
      },
    ];
    showContextMenu(clientX, clientY, items);
  }

  document.querySelectorAll('#menuPage .menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      pageAction(item.dataset.pageAct);
      closeAllPillMenus();
    });
  });

  // --- Selection, Smart Guides & Smooth Dragging ---
  function isSelectableElement(el, idoc) {
    if (!el || el === idoc.body || el === idoc.documentElement) return false;
    if (el.classList.contains('document') || el.classList.contains('pdf-page') || el.classList.contains('smart-guide') || el.classList.contains('resize-overlay') || el.classList.contains('resize-handle')) return false;
    if (el.dataset?.locked === 'true') return false;
    return Boolean(el.closest('.pdf-page'));
  }

  function findTopPageLayer(target, idoc) {
    let curr = target;
    while (curr && curr.parentElement && !curr.parentElement.classList.contains('pdf-page')) {
      curr = curr.parentElement;
    }
    return isSelectableElement(curr, idoc) ? curr : null;
  }

  function renderResizeOverlay(el) {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    idoc.querySelectorAll('.resize-overlay').forEach((o) => o.remove());
    if (!el) return;
    const page = el.closest('.pdf-page');
    if (!page) return;
    const pageRect = page.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const ov = idoc.createElement('div');
    ov.className = 'resize-overlay';
    ov.style.left = `${Math.round(elRect.left - pageRect.left)}px`;
    ov.style.top = `${Math.round(elRect.top - pageRect.top)}px`;
    ov.style.width = `${Math.max(12, Math.round(elRect.width))}px`;
    ov.style.height = `${Math.max(12, Math.round(elRect.height))}px`;
    ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((dir) => {
      const h = idoc.createElement('div');
      h.className = 'resize-handle';
      h.dataset.dir = dir;
      ov.appendChild(h);
    });
    page.appendChild(ov);
  }

  function selectCanvasElement(el, enterTextEdit = false, addToMulti = false) {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;

    if (!addToMulti) {
      idoc.querySelectorAll('[data-pdf-selected]').forEach((n) => n.removeAttribute('data-pdf-selected'));
      idoc.querySelectorAll('[contenteditable]').forEach((n) => n.removeAttribute('contenteditable'));
      state.selectedEls = [];
    }

    if (!el || !isSelectableElement(el, idoc)) {
      state.selectedEl = null;
      state.selectedEls = [];
      idoc.querySelectorAll('.resize-overlay').forEach((o) => o.remove());
      clearInspector();
      refreshPagesAndLayers();
      return;
    }

    const pageEl = el.closest('.pdf-page');
    if (pageEl) {
      const pages = Array.from(idoc.querySelectorAll('.pdf-page'));
      const idx = pages.indexOf(pageEl);
      if (idx !== -1) state.activePageIndex = idx;
    }

    state.selectedEl = el;
    if (!state.selectedEls.includes(el)) state.selectedEls.push(el);
    el.setAttribute('data-pdf-selected', 'true');
    if (enterTextEdit && !['IMG', 'HR', 'TABLE', 'SVG'].includes(el.tagName) && !el.classList.contains('pdf-shape')) {
      el.setAttribute('contenteditable', 'true');
      el.focus();
    }

    renderResizeOverlay(el);
    populateInspector(el);
    refreshPagesAndLayers();
  }

  function clearSmartGuides(idoc) {
    idoc.querySelectorAll('.smart-guide').forEach((g) => g.remove());
  }

  function showSmartGuide(page, isVertical, posPx) {
    const g = page.ownerDocument.createElement('div');
    g.className = 'smart-guide';
    if (isVertical) {
      g.style.left = `${posPx}px`;
      g.style.top = '0';
      g.style.width = '1px';
      g.style.height = '100%';
    } else {
      g.style.top = `${posPx}px`;
      g.style.left = '0';
      g.style.height = '1px';
      g.style.width = '100%';
    }
    page.appendChild(g);
  }

  function attachCanvasListeners() {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;

    idoc.addEventListener('mouseover', (e) => {
      if (state.dragState || state.drawState || state.tool === 'hand') return;
      idoc.querySelectorAll('[data-pdf-hover]').forEach((n) => n.removeAttribute('data-pdf-hover'));
      const layer = findTopPageLayer(e.target, idoc);
      if (layer && layer !== state.selectedEl) {
        layer.setAttribute('data-pdf-hover', 'true');
      }
    });

    idoc.addEventListener('mouseout', () => {
      idoc.querySelectorAll('[data-pdf-hover]').forEach((n) => n.removeAttribute('data-pdf-hover'));
    });

    idoc.addEventListener('keydown', (e) => {
      if (e.target.getAttribute && e.target.getAttribute('contenteditable') === 'true') {
        if (e.key === 'Escape') {
          e.target.removeAttribute('contenteditable');
          e.target.blur();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      handleEditorShortcut(e);
    });

    idoc.addEventListener('pointerdown', (e) => {
      if (state.tool === 'hand' || e.button === 1) {
        e.preventDefault();
        els.canvasScroll.classList.add('panning');
        const frameRect = els.canvasFrame.getBoundingClientRect();
        state.handPan = {
          startX: frameRect.left + e.clientX,
          startY: frameRect.top + e.clientY,
          scrollL: els.canvasScroll.scrollLeft,
          scrollT: els.canvasScroll.scrollTop,
          inIframe: true,
        };
        return;
      }

      // Resize handle drag
      const handle = e.target.closest('.resize-handle');
      if (handle && state.selectedEl) {
        e.preventDefault();
        e.stopPropagation();
        pushUndo();
        const rect = state.selectedEl.getBoundingClientRect();
        state.resizeState = {
          el: state.selectedEl,
          dir: handle.dataset.dir,
          startX: e.clientX,
          startY: e.clientY,
          origW: rect.width,
          origH: rect.height,
          origL: parseFloat(state.selectedEl.style.left) || 0,
          origT: parseFloat(state.selectedEl.style.top) || 0,
          aspect: rect.width / Math.max(1, rect.height),
        };
        return;
      }

      const pageEl = e.target.closest('.pdf-page');

      // Click-to-place Text tool (I-beam cursor)
      if (state.tool === 'text' && pageEl) {
        e.preventDefault();
        const existing = findTopPageLayer(e.target, idoc);
        if (existing && !['IMG', 'HR', 'TABLE', 'SVG'].includes(existing.tagName) && !existing.classList.contains('pdf-shape')) {
          selectCanvasElement(existing, true);
          return;
        }
        pushUndo();
        const rect = pageEl.getBoundingClientRect();
        const sf = rect.width / Math.max(1, pageEl.offsetWidth);
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        const p = idoc.createElement('p');
        p.style.cssText = `position:absolute;left:${x}px;top:${y}px;margin:0;min-width:80px;z-index:4;`;
        p.textContent = 'Type here';
        pageEl.appendChild(p);
        setTool('move');
        selectCanvasElement(p, true);
        syncHtmlFromCanvas();
        return;
      }

      // Ruler / Measure tool (compact, movable vector box)
      if (state.tool === 'ruler' && pageEl) {
        e.preventDefault();
        const rect = pageEl.getBoundingClientRect();
        const sf = rect.width / Math.max(1, pageEl.offsetWidth);
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        if (!state.rulerStart || state.rulerStart.pageEl !== pageEl) {
          const svgNS = 'http://www.w3.org/2000/svg';
          const svg = idoc.createElementNS(svgNS, 'svg');
          svg.setAttribute('class', 'pdf-shape pdf-ruler');
          svg.dataset.name = 'Measure';
          svg.style.cssText = `position:absolute;left:0px;top:0px;width:${pageEl.clientWidth}px;height:${pageEl.clientHeight}px;pointer-events:none;z-index:9997;`;
          const line = idoc.createElementNS(svgNS, 'line');
          line.setAttribute('x1', x); line.setAttribute('y1', y);
          line.setAttribute('x2', x); line.setAttribute('y2', y);
          line.setAttribute('stroke', '#ef4444'); line.setAttribute('stroke-width', '2');
          line.setAttribute('stroke-dasharray', '5 3');
          const txt = idoc.createElementNS(svgNS, 'text');
          txt.setAttribute('x', x); txt.setAttribute('y', y - 8);
          txt.setAttribute('fill', '#ef4444'); txt.setAttribute('font-size', '12');
          txt.setAttribute('font-weight', '700'); txt.setAttribute('text-anchor', 'middle');
          svg.appendChild(line);
          svg.appendChild(txt);
          pageEl.appendChild(svg);
          state.rulerStart = { pageEl, x, y, svg, line, txt, rect, sf };
          showToast('Click second point to finish measurement', 2000);
        } else {
          const { svg, line, txt, x: sx, y: sy } = state.rulerStart;
          const distPx = Math.hypot(x - sx, y - sy);
          let valText = `${Math.round(distPx)} px`;
          if (state.prefs.unit === 'mm') valText = `${(distPx * 25.4 / 96).toFixed(1)} mm`;
          if (state.prefs.unit === 'in') valText = `${(distPx / 96).toFixed(2)} in`;
          const pad = 24;
          const minX = Math.min(sx, x) - pad;
          const minY = Math.min(sy, y) - pad;
          const boxW = Math.max(48, Math.abs(x - sx) + pad * 2);
          const boxH = Math.max(48, Math.abs(y - sy) + pad * 2);
          svg.style.left = `${minX}px`;
          svg.style.top = `${minY}px`;
          svg.style.width = `${boxW}px`;
          svg.style.height = `${boxH}px`;
          svg.setAttribute('viewBox', `0 0 ${boxW} ${boxH}`);
          line.setAttribute('x1', sx - minX); line.setAttribute('y1', sy - minY);
          line.setAttribute('x2', x - minX); line.setAttribute('y2', y - minY);
          txt.setAttribute('x', Math.round(((sx + x) / 2) - minX));
          txt.setAttribute('y', Math.round(((sy + y) / 2) - minY) - 8);
          txt.textContent = valText;
          svg.dataset.name = `Measure (${valText})`;
          svg.style.pointerEvents = 'auto';
          svg.style.zIndex = '5';
          state.rulerStart = null;
          setTool('move');
          selectCanvasElement(svg);
          syncHtmlFromCanvas();
          showToast(`Measured: ${valText}`, 2400);
        }
        return;
      }

      // Pencil freehand drawing (zoom-accurate + smooth quadratic Bézier)
      if (state.tool === 'pencil' && pageEl) {
        e.preventDefault();
        pushUndo();
        const rect = pageEl.getBoundingClientRect();
        const sf = rect.width / Math.max(1, pageEl.offsetWidth);
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = idoc.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'pdf-shape');
        svg.dataset.name = 'Pencil Stroke';
        svg.style.cssText = `position:absolute;left:0px;top:0px;width:${pageEl.clientWidth}px;height:${pageEl.clientHeight}px;pointer-events:auto;z-index:5;`;
        const path = idoc.createElementNS(svgNS, 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#0d99ff');
        path.setAttribute('stroke-width', '2.5');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('d', `M ${x} ${y}`);
        svg.appendChild(path);
        pageEl.appendChild(svg);
        state.drawState = { pageEl, svg, path, rect, sf, points: [[x, y]] };
        return;
      }

      // Pen vector anchor tool (zoom-accurate + live preview segment)
      if (state.tool === 'pen' && pageEl) {
        e.preventDefault();
        const rect = pageEl.getBoundingClientRect();
        const sf = rect.width / Math.max(1, pageEl.offsetWidth);
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        const svgNS = 'http://www.w3.org/2000/svg';
        if (!state.penSvg) {
          pushUndo();
          const svg = idoc.createElementNS(svgNS, 'svg');
          svg.setAttribute('class', 'pdf-shape');
          svg.dataset.name = 'Pen Vector';
          svg.style.cssText = `position:absolute;left:0px;top:0px;width:${pageEl.clientWidth}px;height:${pageEl.clientHeight}px;z-index:5;`;
          const poly = idoc.createElementNS(svgNS, 'polyline');
          poly.setAttribute('fill', 'none');
          poly.setAttribute('stroke', '#1e293b');
          poly.setAttribute('stroke-width', '2');
          poly.setAttribute('stroke-linecap', 'round');
          poly.setAttribute('stroke-linejoin', 'round');
          const preview = idoc.createElementNS(svgNS, 'line');
          preview.setAttribute('stroke', '#0d99ff');
          preview.setAttribute('stroke-width', '1.5');
          preview.setAttribute('stroke-dasharray', '4 3');
          svg.appendChild(poly);
          svg.appendChild(preview);
          pageEl.appendChild(svg);
          state.penSvg = { svg, poly, preview, rect, sf };
          state.penPoints = [];
        }
        state.penPoints.push([x, y]);
        state.penSvg.poly.setAttribute('points', state.penPoints.map((p) => `${p[0]},${p[1]}`).join(' '));
        state.penSvg.preview.setAttribute('x1', x);
        state.penSvg.preview.setAttribute('y1', y);
        state.penSvg.preview.setAttribute('x2', x);
        state.penSvg.preview.setAttribute('y2', y);
        syncHtmlFromCanvas();
        return;
      }

      // Normal Move / Scale selection & smooth drag
      const layer = findTopPageLayer(e.target, idoc);
      if (!layer) {
        selectCanvasElement(null);
        return;
      }
      if (layer.getAttribute('contenteditable') === 'true') return;

      e.preventDefault();
      selectCanvasElement(layer, false, e.shiftKey);

      const cs = els.canvasFrame.contentWindow.getComputedStyle(layer);
      const startLeft = parseFloat(layer.style.left || cs.left) || 0;
      const startTop = parseFloat(layer.style.top || cs.top) || 0;
      if (!layer.style.position || layer.style.position === 'static') {
        layer.style.position = 'relative';
      }

      state.dragState = {
        el: layer,
        page: layer.closest('.pdf-page'),
        startX: e.clientX,
        startY: e.clientY,
        origLeft: Number.isNaN(startLeft) ? 0 : startLeft,
        origTop: Number.isNaN(startTop) ? 0 : startTop,
        moved: false,
      };
    });

    idoc.addEventListener('pointermove', (e) => {
      if (state.handPan && state.handPan.inIframe) {
        const frameRect = els.canvasFrame.getBoundingClientRect();
        els.canvasScroll.scrollLeft = state.handPan.scrollL - ((frameRect.left + e.clientX) - state.handPan.startX);
        els.canvasScroll.scrollTop = state.handPan.scrollT - ((frameRect.top + e.clientY) - state.handPan.startY);
        return;
      }
      if (state.rulerStart) {
        const { x: sx, y: sy, line, txt, rect, sf } = state.rulerStart;
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        const distPx = Math.hypot(x - sx, y - sy);
        let valText = `${Math.round(distPx)} px`;
        if (state.prefs.unit === 'mm') valText = `${(distPx * 25.4 / 96).toFixed(1)} mm`;
        if (state.prefs.unit === 'in') valText = `${(distPx / 96).toFixed(2)} in`;
        line.setAttribute('x2', x); line.setAttribute('y2', y);
        txt.setAttribute('x', Math.round((sx + x) / 2));
        txt.setAttribute('y', Math.round((sy + y) / 2) - 8);
        txt.textContent = valText;
        return;
      }

      if (state.penSvg && state.tool === 'pen') {
        const { preview, rect, sf } = state.penSvg;
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        preview.setAttribute('x2', x);
        preview.setAttribute('y2', y);
        return;
      }

      if (state.resizeState) {
        const rs = state.resizeState;
        const page = rs.el.closest('.pdf-page');
        const sf = page ? page.getBoundingClientRect().width / Math.max(1, page.offsetWidth) : 1;
        const dx = (e.clientX - rs.startX) / sf;
        const dy = (e.clientY - rs.startY) / sf;
        let nextW = rs.origW;
        let nextH = rs.origH;
        if (rs.dir.includes('e')) nextW = Math.max(20, rs.origW + dx);
        if (rs.dir.includes('s')) nextH = Math.max(16, rs.origH + dy);
        if (rs.dir.includes('w')) nextW = Math.max(20, rs.origW - dx);
        if (rs.dir.includes('n')) nextH = Math.max(16, rs.origH - dy);
        if (state.tool === 'scale' || e.shiftKey) {
          nextH = Math.round(nextW / rs.aspect);
        }
        requestAnimationFrame(() => {
          rs.el.style.width = `${Math.round(nextW)}px`;
          rs.el.style.height = `${Math.round(nextH)}px`;
          els.inspW.value = Math.round(nextW);
          els.inspH.value = Math.round(nextH);
          renderResizeOverlay(rs.el);
        });
        return;
      }

      if (state.drawState) {
        const { rect, sf, path, points } = state.drawState;
        const x = Math.round((e.clientX - rect.left) / sf);
        const y = Math.round((e.clientY - rect.top) / sf);
        const last = points[points.length - 1];
        if (Math.hypot(x - last[0], y - last[1]) < 2) return;
        points.push([x, y]);
        // Smooth quadratic Bézier curve interpolation
        if (points.length >= 3) {
          let d = `M ${points[0][0]} ${points[0][1]}`;
          for (let i = 1; i < points.length - 1; i++) {
            const mx = (points[i][0] + points[i + 1][0]) / 2;
            const my = (points[i][1] + points[i + 1][1]) / 2;
            d += ` Q ${points[i][0]} ${points[i][1]}, ${mx} ${my}`;
          }
          const end = points[points.length - 1];
          d += ` L ${end[0]} ${end[1]}`;
          path.setAttribute('d', d);
        } else {
          path.setAttribute('d', points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' '));
        }
        return;
      }

      if (!state.dragState) return;
      const page = state.dragState.page;
      const sf = page ? page.getBoundingClientRect().width / Math.max(1, page.offsetWidth) : 1;
      const dx = (e.clientX - state.dragState.startX) / sf;
      const dy = (e.clientY - state.dragState.startY) / sf;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        if (!state.dragState.moved) pushUndo();
        state.dragState.moved = true;
      }
      if (!state.dragState.moved) return;

      const nextX = Math.round(state.dragState.origLeft + dx);
      const nextY = Math.round(state.dragState.origTop + dy);
      requestAnimationFrame(() => {
        if (!state.dragState) return;
        const { el, page } = state.dragState;
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
        els.inspX.value = nextX;
        els.inspY.value = nextY;
        renderResizeOverlay(el);

        if (page && state.prefs.guides) {
          clearSmartGuides(idoc);
          const pageMidX = page.clientWidth / 2;
          const elMidX = el.offsetLeft + el.offsetWidth / 2;
          if (Math.abs(pageMidX - elMidX) < 8) showSmartGuide(page, true, pageMidX);
        }
      });
    });

    const endCanvasPointer = () => {
      if (state.handPan) {
        state.handPan = null;
        els.canvasScroll.classList.remove('panning');
      }
      if (state.resizeState) {
        const el = state.resizeState.el;
        state.resizeState = null;
        renderResizeOverlay(el);
        populateInspector(el);
        resizeIframeToContent();
        syncHtmlFromCanvas();
        return;
      }
      if (state.drawState) {
        const { svg } = state.drawState;
        state.drawState = null;
        selectCanvasElement(svg);
        syncHtmlFromCanvas();
        return;
      }
      if (!state.dragState) return;
      const wasMoved = state.dragState.moved;
      clearSmartGuides(idoc);
      state.dragState = null;
      if (wasMoved) {
        resizeIframeToContent();
        syncHtmlFromCanvas();
      }
    };
    idoc.addEventListener('pointerup', endCanvasPointer);
    window.addEventListener('pointerup', endCanvasPointer);

    idoc.addEventListener('dblclick', (e) => {
      if (state.tool === 'pen' && state.penSvg) {
        const { svg, preview } = state.penSvg;
        if (preview) preview.remove();
        state.penSvg = null;
        state.penPoints = [];
        setTool('move');
        selectCanvasElement(svg);
        syncHtmlFromCanvas();
        return;
      }
      const layer = findTopPageLayer(e.target, idoc);
      if (layer) {
        const tp = layer.querySelector('textPath');
        if (tp) {
          const next = window.prompt('Edit curved text:', tp.textContent || '');
          if (next !== null) {
            pushUndo();
            tp.textContent = next;
            syncHtmlFromCanvas();
          }
          return;
        }
        selectCanvasElement(layer, true);
      }
    });

    idoc.addEventListener('dragover', (e) => e.preventDefault());
    idoc.addEventListener('drop', (e) => {
      e.preventDefault();
      const assetRel = e.dataTransfer?.getData('text/asset-path');
      if (!assetRel) return;
      const pageEl = e.target.closest('.pdf-page') || idoc.querySelectorAll('.pdf-page')[state.activePageIndex];
      if (!pageEl) return;
      pushUndo();
      const fig = idoc.createElement('figure');
      fig.className = 'pdf-image-block';
      fig.style.position = 'relative';
      fig.innerHTML = `<img src="${assetRel}" alt="Asset" style="max-width:60%;border-radius:6px;" />`;
      pageEl.appendChild(fig);
      selectCanvasElement(fig);
      resizeIframeToContent();
      syncHtmlFromCanvas();
    });

    idoc.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const frameRect = els.canvasFrame.getBoundingClientRect();
      const cx = frameRect.left + e.clientX * state.zoom;
      const cy = frameRect.top + e.clientY * state.zoom;
      const layer = findTopPageLayer(e.target, idoc);
      if (layer) {
        selectCanvasElement(layer, false, e.shiftKey);
        showLayerContextMenu(cx, cy, layer);
      } else {
        showContextMenu(cx, cy, [
          ...(state.clipboardHtml
            ? [{ icon: 'paste', label: 'Paste Here', kbd: 'Ctrl+V', action: () => insertSnippet(state.clipboardHtml) }, 'sep']
            : []),
          { icon: 'text', label: 'Add Text', kbd: 'T', action: () => insertTextKind('text') },
          { icon: 'rect', label: 'Add Rectangle', kbd: 'R', action: () => insertShape('rect') },
          { icon: 'add', label: 'Add New Page', action: () => pageAction('add') },
          'sep',
          { icon: 'fit', label: 'Fit to Screen', action: () => els.btnFitWidth.click() },
        ]);
      }
    });

    idoc.addEventListener('input', () => {
      resizeIframeToContent();
      refreshPagesAndLayers();
      syncHtmlFromCanvas();
    });
  }

  // --- Right Inspector ---
  function clearInspector() {
    els.inspectorEmpty.classList.remove('hidden');
    els.inspectorBody.classList.add('hidden');
  }

  function populateInspector(el) {
    const win = els.canvasFrame.contentWindow;
    if (!win || !el) return;
    const cs = win.getComputedStyle(el);
    const meta = getLayerMeta(el);

    els.inspectorEmpty.classList.add('hidden');
    els.inspectorBody.classList.remove('hidden');
    els.selectedTag.textContent = state.selectedEls.length > 1 ? `${state.selectedEls.length} Selected` : meta.label;

    const isImg = el.tagName === 'IMG' || el.classList.contains('pdf-image-block') || Boolean(el.querySelector('img'));
    const isShapeOnly = el.classList.contains('pdf-shape') && !el.textContent.trim();
    els.imageActionsSection.classList.toggle('hidden', !isImg);
    els.typographySection.classList.toggle('hidden', isImg || isShapeOnly);

    els.inspX.value = Math.round(parseFloat(el.style.left) || 0);
    els.inspY.value = Math.round(parseFloat(el.style.top) || 0);
    els.inspPosMode.value = cs.position === 'absolute' ? 'absolute' : 'relative';

    const rotMatch = (el.style.transform || '').match(/rotate\((-?[\d.]+)deg\)/);
    els.inspRotate.value = rotMatch ? rotMatch[1] : 0;
    const scaleMatch = (el.style.transform || '').match(/scale\(([\d.]+)\)/);
    els.inspScaleLabel.textContent = `${Math.round((scaleMatch ? parseFloat(scaleMatch[1]) : 1) * 100)}%`;

    els.inspW.value = el.style.width ? Math.round(parseFloat(el.style.width)) : Math.round(el.offsetWidth);
    els.inspH.value = el.style.height ? Math.round(parseFloat(el.style.height)) : Math.round(el.offsetHeight);

    els.inspFontSize.value = pxToPt(cs.fontSize);
    els.inspLineHeight.value =
      cs.lineHeight === 'normal'
        ? 1.5
        : Math.round((parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)) * 100) / 100;
    els.inspLetterSpacing.value = cs.letterSpacing === 'normal' ? 0 : Math.round(parseFloat(cs.letterSpacing) * 10) / 10;

    const textHex = rgbToHex(cs.color) || '#1e293b';
    els.inspColor.value = textHex;
    els.inspColorHex.value = textHex;

    const bgHex = rgbToHex(cs.backgroundColor);
    els.inspBg.value = bgHex || '#ffffff';
    els.inspBgHex.value = bgHex || 'transparent';

    els.inspOpacity.value = Math.round((parseFloat(cs.opacity) || 1) * 100);
    els.inspRadius.value = Math.round(parseFloat(cs.borderRadius) || 0);
    els.inspStrokeWidth.value = Math.round(parseFloat(cs.borderTopWidth) || 0);
    els.inspStrokeColor.value = rgbToHex(cs.borderTopColor) || '#3b82f6';

    const isBold = parseInt(cs.fontWeight, 10) >= 600 || cs.fontWeight === 'bold';
    els.btnBold.classList.toggle('active', isBold);
    els.btnItalic.classList.toggle('active', cs.fontStyle === 'italic');
    els.btnUnderline.classList.toggle('active', cs.textDecorationLine.includes('underline'));
    els.btnStrike.classList.toggle('active', cs.textDecorationLine.includes('line-through'));

    document.querySelectorAll('.text-align-btn').forEach((b) => {
      b.classList.toggle('active', cs.textAlign === b.dataset.align);
    });
  }

  function mutateSelected(fn) {
    if (!state.selectedEl) return;
    pushUndo();
    fn(state.selectedEl);
    renderResizeOverlay(state.selectedEl);
    populateInspector(state.selectedEl);
    resizeIframeToContent();
    refreshPagesAndLayers();
    syncHtmlFromCanvas();
  }

  document.querySelectorAll('.insp-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.insp-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      els.designTab.classList.toggle('hidden', tab.dataset.itab !== 'design');
      els.documentTab.classList.toggle('hidden', tab.dataset.itab !== 'document');
    });
  });

  document.querySelectorAll('.align-pos-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!state.selectedEl) return;
      const page = state.selectedEl.closest('.pdf-page');
      if (!page) return;
      const mode = btn.dataset.alignPos;
      mutateSelected((el) => {
        el.style.position = 'absolute';
        const pw = page.clientWidth;
        const ph = page.clientHeight;
        const ew = el.offsetWidth;
        const eh = el.offsetHeight;
        if (mode === 'left') el.style.left = '24px';
        if (mode === 'center-h') el.style.left = `${Math.round((pw - ew) / 2)}px`;
        if (mode === 'right') el.style.left = `${Math.max(0, pw - ew - 24)}px`;
        if (mode === 'top') el.style.top = '24px';
        if (mode === 'center-v') el.style.top = `${Math.round((ph - eh) / 2)}px`;
        if (mode === 'bottom') el.style.top = `${Math.max(0, ph - eh - 24)}px`;
      });
    });
  });

  els.inspX.addEventListener('input', () => mutateSelected((el) => {
    if (!el.style.position || el.style.position === 'static') el.style.position = 'relative';
    el.style.left = `${els.inspX.value}px`;
  }));
  els.inspY.addEventListener('input', () => mutateSelected((el) => {
    if (!el.style.position || el.style.position === 'static') el.style.position = 'relative';
    el.style.top = `${els.inspY.value}px`;
  }));
  els.inspPosMode.addEventListener('change', () => mutateSelected((el) => {
    el.style.position = els.inspPosMode.value;
  }));

  function applyTransform(el, rotDeg, scaleVal) {
    el.style.transformOrigin = 'top left';
    el.style.transform = `rotate(${rotDeg}deg) scale(${scaleVal})`;
  }
  els.inspRotate.addEventListener('input', () => mutateSelected((el) => {
    const sc = parseFloat(els.inspScaleLabel.textContent) / 100 || 1;
    applyTransform(el, els.inspRotate.value || 0, sc);
  }));
  els.btnScaleUp.addEventListener('click', () => mutateSelected((el) => {
    const sc = Math.min(3, (parseFloat(els.inspScaleLabel.textContent) / 100 || 1) + 0.1);
    applyTransform(el, els.inspRotate.value || 0, Math.round(sc * 10) / 10);
  }));
  els.btnScaleDown.addEventListener('click', () => mutateSelected((el) => {
    const sc = Math.max(0.2, (parseFloat(els.inspScaleLabel.textContent) / 100 || 1) - 0.1);
    applyTransform(el, els.inspRotate.value || 0, Math.round(sc * 10) / 10);
  }));

  els.inspW.addEventListener('input', () => mutateSelected((el) => {
    el.style.width = els.inspW.value ? `${els.inspW.value}px` : '';
  }));
  els.inspH.addEventListener('input', () => mutateSelected((el) => {
    el.style.height = els.inspH.value ? `${els.inspH.value}px` : '';
  }));

  // Typography
  els.btnFontInc.addEventListener('click', () => {
    const next = Math.min(120, (parseFloat(els.inspFontSize.value) || 11) + 1);
    els.inspFontSize.value = next;
    mutateSelected((el) => (el.style.fontSize = `${next}pt`));
  });
  els.btnFontDec.addEventListener('click', () => {
    const next = Math.max(6, (parseFloat(els.inspFontSize.value) || 11) - 1);
    els.inspFontSize.value = next;
    mutateSelected((el) => (el.style.fontSize = `${next}pt`));
  });
  els.inspFontSize.addEventListener('input', () => {
    const v = parseFloat(els.inspFontSize.value);
    if (v >= 6) mutateSelected((el) => (el.style.fontSize = `${v}pt`));
  });
  els.inspFontFamily.addEventListener('change', () => mutateSelected((el) => (el.style.fontFamily = els.inspFontFamily.value)));
  els.inspLineHeight.addEventListener('input', () => mutateSelected((el) => (el.style.lineHeight = els.inspLineHeight.value)));
  els.inspLetterSpacing.addEventListener('input', () => mutateSelected((el) => (el.style.letterSpacing = `${els.inspLetterSpacing.value || 0}px`)));

  // Image Replace & Crop
  els.btnReplaceImage.addEventListener('click', () => els.replaceImageInput.click());
  els.replaceImageInput.addEventListener('change', async () => {
    const file = els.replaceImageInput.files[0];
    if (!file || !state.currentSlug || !state.selectedEl) return;
    const fd = new FormData();
    fd.append('file', file);
    try {
      const uploaded = await api(`/api/docs/${encodeURIComponent(state.currentSlug)}/assets`, { method: 'POST', body: fd });
      state.doc.assets = [...(state.doc.assets || []), uploaded.filename];
      renderAssetsGrid();
      mutateSelected((el) => {
        const img = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (img) img.src = uploaded.relativePath;
      });
      showToast('Image replaced');
    } catch (err) {
      showToast(`Replace failed: ${err.message}`);
    } finally {
      els.replaceImageInput.value = '';
    }
  });

  els.btnCropImage.addEventListener('click', () => els.cropModal.classList.remove('hidden'));
  els.btnApplyCrop.addEventListener('click', () => {
    if (!state.selectedEl) return;
    const t = Math.max(0, Math.min(45, Number(els.cropTop.value) || 0));
    const r = Math.max(0, Math.min(45, Number(els.cropRight.value) || 0));
    const b = Math.max(0, Math.min(45, Number(els.cropBottom.value) || 0));
    const l = Math.max(0, Math.min(45, Number(els.cropLeft.value) || 0));
    mutateSelected((el) => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (img) img.style.clipPath = `inset(${t}% ${r}% ${b}% ${l}%)`;
    });
    els.cropModal.classList.add('hidden');
  });
  els.btnResetCrop.addEventListener('click', () => {
    els.cropTop.value = 0; els.cropRight.value = 0; els.cropBottom.value = 0; els.cropLeft.value = 0;
    mutateSelected((el) => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (img) img.style.clipPath = '';
    });
    els.cropModal.classList.add('hidden');
  });

  // Group / Ungroup (moves all children together inside bounding box)
  function toggleGroupSelection() {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    if (state.selectedEl?.classList.contains('pdf-group')) {
      pushUndo();
      const grp = state.selectedEl;
      const parent = grp.parentNode;
      const gx = parseFloat(grp.style.left) || 0;
      const gy = parseFloat(grp.style.top) || 0;
      while (grp.firstChild) {
        const ch = grp.firstChild;
        if (ch.nodeType === 1 && ch.style) {
          ch.style.left = `${Math.round((parseFloat(ch.style.left) || 0) + gx)}px`;
          ch.style.top = `${Math.round((parseFloat(ch.style.top) || 0) + gy)}px`;
        }
        parent.insertBefore(ch, grp);
      }
      grp.remove();
      selectCanvasElement(null);
      refreshPagesAndLayers();
      syncHtmlFromCanvas();
      showToast('Ungrouped');
      return;
    }
    if (state.selectedEls.length < 2) {
      return showToast('Shift+Click 2+ layers to group');
    }
    const page = state.selectedEls[0].closest('.pdf-page');
    if (!page) return;
    pushUndo();

    const pRect = page.getBoundingClientRect();
    const sf = pRect.width / Math.max(1, page.offsetWidth);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const boxes = state.selectedEls.map((el) => {
      const r = el.getBoundingClientRect();
      const x = (r.left - pRect.left) / sf;
      const y = (r.top - pRect.top) / sf;
      const w = r.width / sf;
      const h = r.height / sf;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x + w);
      maxY = Math.max(maxY, y + h);
      return { el, x, y, w, h };
    });

    const grpCount = page.querySelectorAll('.pdf-group').length + 1;
    const grp = idoc.createElement('div');
    grp.className = 'pdf-group';
    grp.dataset.name = `Group ${grpCount}`;
    grp.style.cssText = `position:absolute;left:${Math.round(minX)}px;top:${Math.round(minY)}px;width:${Math.max(20, Math.round(maxX - minX))}px;height:${Math.max(20, Math.round(maxY - minY))}px;z-index:3;`;

    page.appendChild(grp);
    boxes.forEach(({ el, x, y }) => {
      el.style.position = 'absolute';
      el.style.left = `${Math.round(x - minX)}px`;
      el.style.top = `${Math.round(y - minY)}px`;
      grp.appendChild(el);
    });
    selectCanvasElement(grp);
    syncHtmlFromCanvas();
    showToast(`Created ${grp.dataset.name} — drag to move all layers together`);
  }
  els.btnGroupSel.addEventListener('click', toggleGroupSelection);

  els.btnBold.addEventListener('click', () => mutateSelected((el) => {
    el.style.fontWeight = els.btnBold.classList.contains('active') ? '400' : '700';
  }));
  els.btnItalic.addEventListener('click', () => mutateSelected((el) => {
    el.style.fontStyle = els.btnItalic.classList.contains('active') ? 'normal' : 'italic';
  }));
  els.btnUnderline.addEventListener('click', () => mutateSelected((el) => {
    el.style.textDecoration = els.btnUnderline.classList.contains('active') ? 'none' : 'underline';
  }));
  els.btnStrike.addEventListener('click', () => mutateSelected((el) => {
    el.style.textDecoration = els.btnStrike.classList.contains('active') ? 'none' : 'line-through';
  }));
  document.querySelectorAll('.text-align-btn').forEach((btn) => {
    btn.addEventListener('click', () => mutateSelected((el) => (el.style.textAlign = btn.dataset.align)));
  });

  els.inspColor.addEventListener('input', () => mutateSelected((el) => (el.style.color = els.inspColor.value)));
  els.inspColorHex.addEventListener('change', () => {
    if (/^#[0-9a-fA-F]{6}$/.test(els.inspColorHex.value)) {
      mutateSelected((el) => (el.style.color = els.inspColorHex.value));
    }
  });

  els.inspOpacity.addEventListener('input', () => mutateSelected((el) => {
    el.style.opacity = String(Math.max(0, Math.min(100, Number(els.inspOpacity.value))) / 100);
  }));
  els.inspRadius.addEventListener('input', () => mutateSelected((el) => {
    el.style.borderRadius = `${els.inspRadius.value || 0}px`;
  }));
  els.inspBg.addEventListener('input', () => mutateSelected((el) => (el.style.backgroundColor = els.inspBg.value)));
  els.inspBgHex.addEventListener('change', () => mutateSelected((el) => (el.style.backgroundColor = els.inspBgHex.value)));
  els.btnClearBg.addEventListener('click', () => mutateSelected((el) => (el.style.backgroundColor = '')));

  function applyStroke() {
    const w = parseInt(els.inspStrokeWidth.value, 10) || 0;
    mutateSelected((el) => {
      el.style.border = w > 0 ? `${w}px solid ${els.inspStrokeColor.value}` : 'none';
    });
  }
  els.inspStrokeWidth.addEventListener('input', applyStroke);
  els.inspStrokeColor.addEventListener('input', applyStroke);
  els.btnToggleStroke.addEventListener('click', () => {
    els.inspStrokeWidth.value = Number(els.inspStrokeWidth.value) > 0 ? 0 : 2;
    applyStroke();
  });

  els.inspShadow.addEventListener('change', () => mutateSelected((el) => (el.style.boxShadow = els.inspShadow.value)));
  els.btnToggleShadow.addEventListener('click', () => {
    els.inspShadow.value = els.inspShadow.value === 'none' ? '0 4px 14px rgba(0,0,0,0.12)' : 'none';
    mutateSelected((el) => (el.style.boxShadow = els.inspShadow.value));
  });

  // Z-Order & Duplicate / Delete
  els.btnBringFront.addEventListener('click', () => {
    if (!state.selectedEl?.nextElementSibling) return;
    pushUndo();
    state.selectedEl.parentNode.appendChild(state.selectedEl);
    refreshPagesAndLayers();
    syncHtmlFromCanvas();
  });
  els.btnSendBack.addEventListener('click', () => {
    if (!state.selectedEl?.previousElementSibling) return;
    pushUndo();
    state.selectedEl.parentNode.prepend(state.selectedEl);
    refreshPagesAndLayers();
    syncHtmlFromCanvas();
  });
  els.btnDuplicate.addEventListener('click', () => {
    if (!state.selectedEl) return;
    pushUndo();
    const copy = state.selectedEl.cloneNode(true);
    copy.removeAttribute('data-pdf-selected');
    copy.removeAttribute('contenteditable');
    state.selectedEl.after(copy);
    selectCanvasElement(copy);
    resizeIframeToContent();
    syncHtmlFromCanvas();
  });
  els.btnDeleteEl.addEventListener('click', () => {
    if (!state.selectedEl) return;
    pushUndo();
    const target = state.selectedEl;
    selectCanvasElement(null);
    target.remove();
    resizeIframeToContent();
    refreshPagesAndLayers();
    syncHtmlFromCanvas();
  });

  // --- Shapes, Text-on-Path, Stamps & Markups ---
  function insertSnippet(htmlStr) {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    const pages = idoc.querySelectorAll('.pdf-page');
    const targetPage = pages[state.activePageIndex] || pages[pages.length - 1] || idoc.body;
    pushUndo();
    const temp = idoc.createElement('div');
    temp.innerHTML = htmlStr.trim();
    const node = temp.firstElementChild;
    targetPage.appendChild(node);
    setTool('move');
    selectCanvasElement(node);
    resizeIframeToContent();
    syncHtmlFromCanvas();
  }

  function insertShape(shape) {
    if (shape === 'image') {
      els.imageUploadInput.click();
      return;
    }
    state.activeShape = shape;
    if (els.btnActiveShape) {
      els.btnActiveShape.dataset.insert = shape;
      const iconSvg = document.querySelector(`#menuShapes .menu-item[data-shape="${shape}"] svg`);
      if (iconSvg) els.btnActiveShape.innerHTML = iconSvg.outerHTML;
    }
    document.querySelectorAll('#menuShapes .menu-item').forEach((m) => m.classList.toggle('active', m.dataset.shape === shape));
    const uid = Math.random().toString(36).slice(2, 7);
    const map = {
      rect: `<div class="pdf-shape" data-name="Rectangle" style="width:180px;height:110px;background:#e2e8f0;border-radius:6px;position:relative;"></div>`,
      ellipse: `<div class="pdf-shape" data-name="Ellipse" style="width:120px;height:120px;background:#dbeafe;border:2px solid #3b82f6;border-radius:50%;position:relative;"></div>`,
      line: `<div class="pdf-shape" data-name="Line" style="width:220px;height:2px;background:#1e293b;margin:14px 0;position:relative;"></div>`,
      arrow: `<svg class="pdf-shape" data-name="Arrow" width="200" height="32" viewBox="0 0 200 32" style="position:relative;display:block;"><defs><marker id="arr-${uid}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#1e293b"/></marker></defs><line x1="4" y1="16" x2="188" y2="16" stroke="#1e293b" stroke-width="2.5" marker-end="url(#arr-${uid})"/></svg>`,
      polygon: `<svg class="pdf-shape" data-name="Polygon" width="120" height="120" viewBox="0 0 100 100" style="position:relative;display:block;"><polygon points="50,5 93,28 93,72 50,95 7,72 7,28" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/></svg>`,
      star: `<svg class="pdf-shape" data-name="Star" width="120" height="120" viewBox="0 0 100 100" style="position:relative;display:block;"><polygon points="50,5 63,36 96,39 71,61 79,94 50,76 21,94 29,61 4,39 37,36" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/></svg>`,
    };
    insertSnippet(map[shape] || map.rect);
  }

  function insertTextKind(kind) {
    if (kind === 'textpath') {
      const uid = Math.random().toString(36).slice(2, 7);
      insertSnippet(`<svg class="pdf-shape" data-name="Text on Path" width="320" height="90" viewBox="0 0 320 90" style="position:relative;display:block;"><defs><path id="tp-${uid}" d="M 15 65 Q 160 10 305 65" /></defs><text fill="#0f172a" font-size="18" font-weight="600"><textPath href="#tp-${uid}" startOffset="50%" text-anchor="middle">Curved Text on Path</textPath></text></svg>`);
    } else {
      insertSnippet(`<p style="position:relative;">Double-click to edit text</p>`);
    }
  }

  function insertStamp(label) {
    const colors = {
      APPROVED: '#16a34a',
      DRAFT: '#d97706',
      CONFIDENTIAL: '#dc2626',
    };
    const c = colors[label] || '#2563eb';
    insertSnippet(`<div data-name="Stamp: ${label}" style="display:inline-block;padding:6px 16px;border:3px solid ${c};color:${c};font-weight:800;font-size:15pt;letter-spacing:0.12em;border-radius:6px;transform:rotate(-8deg);position:relative;opacity:0.85;">${label}</div>`);
  }

  els.btnActiveShape.addEventListener('click', () => insertShape(state.activeShape));
  els.btnActiveText.addEventListener('click', () => {
    if (state.activeTextType === 'textpath') insertTextKind('textpath');
    else setTool('text');
  });

  const btnTextHoriz = document.getElementById('btnTextHoriz');
  const btnTextVert = document.getElementById('btnTextVert');
  if (btnTextHoriz) {
    btnTextHoriz.addEventListener('click', () => mutateSelected((el) => {
      el.style.writingMode = '';
      els.inspRotate.value = 0;
      applyTransform(el, 0, 1);
    }));
  }
  if (btnTextVert) {
    btnTextVert.addEventListener('click', () => mutateSelected((el) => {
      els.inspRotate.value = -90;
      applyTransform(el, -90, 1);
    }));
  }

  document.querySelectorAll('#menuShapes .menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      const s = item.dataset.shape;
      if (s !== 'image') {
        state.activeShape = s;
        document.querySelectorAll('#menuShapes .menu-item').forEach((m) => m.classList.toggle('active', m.dataset.shape === s));
      }
      insertShape(s);
      closeAllPillMenus();
    });
  });

  document.querySelectorAll('#menuText .menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      const t = item.dataset.textType;
      state.activeTextType = t;
      document.querySelectorAll('#menuText .menu-item').forEach((m) => m.classList.toggle('active', m.dataset.textType === t));
      insertTextKind(t);
      closeAllPillMenus();
    });
  });

  document.querySelectorAll('[data-insert]').forEach((btn) => {
    if (btn === els.btnActiveShape || btn === els.btnActiveText) return;
    btn.addEventListener('click', () => {
      const type = btn.dataset.insert;
      closeAllPillMenus();
      if (type === 'page') return pageAction('add');
      if (type === 'callout') return insertSnippet('<div class="callout" style="background:#eff6ff;border-left:3.5px solid #0d99ff;padding:10px 12px;margin:10px 0;position:relative;"><strong>Note:</strong> Highlight important information here.</div>');
      if (type === 'ul') return insertSnippet('<ul style="position:relative;"><li>First item</li><li>Second item</li></ul>');
      if (type === 'table') return insertSnippet('<table style="width:100%;border-collapse:collapse;margin:10px 0;position:relative;"><thead><tr><th style="border:1px solid #cbd5e1;padding:7px;background:#f1f5f9;">Column 1</th><th style="border:1px solid #cbd5e1;padding:7px;background:#f1f5f9;">Column 2</th></tr></thead><tbody><tr><td style="border:1px solid #cbd5e1;padding:7px;">Value A</td><td style="border:1px solid #cbd5e1;padding:7px;">Value B</td></tr></tbody></table>');
      if (type === 'highlight') return insertSnippet('<div data-name="Highlight" style="width:220px;height:26px;background:rgba(250, 204, 21, 0.42);position:relative;"></div>');
      if (type === 'redact') return insertSnippet('<div data-name="Redaction" style="width:220px;height:26px;background:#000000;position:relative;"></div>');
    });
  });

  document.querySelectorAll('[data-stamp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      insertStamp(btn.dataset.stamp);
      closeAllPillMenus();
    });
  });

  // --- Size Controls ---
  function updatePageDimensions(wMm, hMm, presetName = 'Custom') {
    if (!state.doc) return;
    state.doc.meta.pageSize = presetName;
    state.doc.meta.widthMm = wMm;
    state.doc.meta.heightMm = hMm;
    els.pageWidthMm.value = wMm;
    els.pageHeightMm.value = hMm;

    let css = state.doc.css || '';
    if (/--page-width\s*:/.test(css)) {
      css = css.replace(/--page-width\s*:\s*[^;]+;/g, `--page-width: ${wMm}mm;`);
    } else {
      css = `:root { --page-width: ${wMm}mm; --page-height: ${hMm}mm; }\n` + css;
    }
    if (/--page-height\s*:/.test(css)) {
      css = css.replace(/--page-height\s*:\s*[^;]+;/g, `--page-height: ${hMm}mm;`);
    } else if (/--page-width\s*:/.test(css) && !/--page-height\s*:/.test(css)) {
      css = css.replace(/(--page-width\s*:\s*[^;]+;)/, `$1\n  --page-height: ${hMm}mm;`);
    }
    if (/@page\s*\{[^}]*\}/.test(css)) {
      css = css.replace(/@page\s*\{[^}]*\}/g, `@page { size: ${wMm}mm ${hMm}mm; margin: 0; }`);
    } else {
      css += `\n@page { size: ${wMm}mm ${hMm}mm; margin: 0; }\n`;
    }
    if (/\.pdf-page\s*\{[^}]*\}/.test(css)) {
      css = css.replace(/(\.pdf-page\s*\{[^}]*?)width\s*:\s*[^;]+;/g, `$1width: ${wMm}mm;`);
      css = css.replace(/(\.pdf-page\s*\{[^}]*?)height\s*:\s*[^;]+;/g, `$1height: ${hMm}mm;`);
    } else {
      css += `\n.pdf-page { width: ${wMm}mm; height: ${hMm}mm; }\n`;
    }

    const tmp = document.createElement('div');
    tmp.innerHTML = state.doc.html || '';
    tmp.querySelectorAll('.pdf-page').forEach((p) => {
      if (p.style.width) p.style.width = `${wMm}mm`;
      if (p.style.height) p.style.height = `${hMm}mm`;
      if (p.style.minHeight) p.style.minHeight = `${hMm}mm`;
    });
    state.doc.html = tmp.innerHTML;
    els.codeHtml.value = state.doc.html;

    state.doc.css = css;
    els.codeCss.value = css;
    renderCanvas();
    scheduleSave();
  }

  function updateCssVar(varName, value) {
    if (!state.doc) return;
    const re = new RegExp(`(${varName}\\s*:\\s*)([^;]+)(;)`);
    if (re.test(state.doc.css)) {
      state.doc.css = state.doc.css.replace(re, `$1${value}$3`);
    } else {
      state.doc.css = `:root {\n  ${varName}: ${value};\n}\n` + state.doc.css;
    }
    els.codeCss.value = state.doc.css;
    renderCanvas();
    scheduleSave();
  }

  function syncSizeControlsFromDoc() {
    if (!state.doc) return;
    const css = state.doc.css;
    const mW = css.match(/--page-width\s*:\s*([\d.]+)mm/);
    const mH = css.match(/--page-height\s*:\s*([\d.]+)mm/);
    const mMargin = css.match(/--page-margin\s*:\s*([\d.]+)mm/);
    const mSize = css.match(/--base-size\s*:\s*([\d.]+)pt/);
    const mAcc = css.match(/--accent\s*:\s*(#[0-9a-fA-F]{6})/);

    els.pageWidthMm.value = mW ? mW[1] : state.doc.meta?.widthMm || 210;
    els.pageHeightMm.value = mH ? mH[1] : state.doc.meta?.heightMm || 297;
    els.themeMargin.value = mMargin ? mMargin[1] : 18;
    els.themeBaseSize.value = mSize ? mSize[1] : 11;
    if (mAcc) els.themeAccent.value = mAcc[1];
  }

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updatePageDimensions(Number(btn.dataset.w), Number(btn.dataset.h), btn.dataset.size);
    });
  });

  els.btnPageWInc.addEventListener('click', () => updatePageDimensions(Number(els.pageWidthMm.value) + 10, Number(els.pageHeightMm.value)));
  els.btnPageWDec.addEventListener('click', () => updatePageDimensions(Math.max(50, Number(els.pageWidthMm.value) - 10), Number(els.pageHeightMm.value)));
  els.btnPageHInc.addEventListener('click', () => updatePageDimensions(Number(els.pageWidthMm.value), Number(els.pageHeightMm.value) + 10));
  els.btnPageHDec.addEventListener('click', () => updatePageDimensions(Number(els.pageWidthMm.value), Math.max(50, Number(els.pageHeightMm.value) - 10)));
  els.pageWidthMm.addEventListener('change', () => updatePageDimensions(Number(els.pageWidthMm.value), Number(els.pageHeightMm.value)));
  els.pageHeightMm.addEventListener('change', () => updatePageDimensions(Number(els.pageWidthMm.value), Number(els.pageHeightMm.value)));
  els.btnSwapOrientation.addEventListener('click', () => pageAction('rot'));

  els.btnMarginInc.addEventListener('click', () => {
    els.themeMargin.value = Number(els.themeMargin.value) + 2;
    updateCssVar('--page-margin', `${els.themeMargin.value}mm`);
  });
  els.btnMarginDec.addEventListener('click', () => {
    els.themeMargin.value = Math.max(0, Number(els.themeMargin.value) - 2);
    updateCssVar('--page-margin', `${els.themeMargin.value}mm`);
  });
  els.themeMargin.addEventListener('change', () => updateCssVar('--page-margin', `${els.themeMargin.value}mm`));

  els.btnBaseFontInc.addEventListener('click', () => {
    els.themeBaseSize.value = Number(els.themeBaseSize.value) + 0.5;
    updateCssVar('--base-size', `${els.themeBaseSize.value}pt`);
  });
  els.btnBaseFontDec.addEventListener('click', () => {
    els.themeBaseSize.value = Math.max(7, Number(els.themeBaseSize.value) - 0.5);
    updateCssVar('--base-size', `${els.themeBaseSize.value}pt`);
  });
  els.themeBaseSize.addEventListener('change', () => updateCssVar('--base-size', `${els.themeBaseSize.value}pt`));
  els.themeAccent.addEventListener('input', () => updateCssVar('--accent', els.themeAccent.value));

  // --- Assets ---
  function renderAssetsGrid() {
    els.assetsGrid.innerHTML = '';
    const assets = state.doc?.assets || [];
    if (!assets.length) {
      els.assetsGrid.innerHTML = '<div class="hint-text" style="grid-column:1/-1;">No images yet. Click + to upload.</div>';
      return;
    }
    for (const file of assets) {
      const card = document.createElement('div');
      card.className = 'asset-card';
      card.draggable = true;
      const src = `/doc-assets/${encodeURIComponent(state.currentSlug)}/assets/${encodeURIComponent(file)}`;
      card.innerHTML = `<img src="${src}" alt="${file}" /><span>${file}</span>`;
      card.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/asset-path', `assets/${file}`));
      card.addEventListener('click', () => insertSnippet(`<figure class="pdf-image-block" style="position:relative;"><img src="assets/${file}" alt="${file}" style="max-width:60%;border-radius:6px;" /></figure>`));
      els.assetsGrid.appendChild(card);
    }
  }

  els.btnUploadAsset.addEventListener('click', () => els.imageUploadInput.click());
  els.imageUploadInput.addEventListener('change', async () => {
    const file = els.imageUploadInput.files[0];
    if (!file || !state.currentSlug) return;
    const fd = new FormData();
    fd.append('file', file);
    try {
      const uploaded = await api(`/api/docs/${encodeURIComponent(state.currentSlug)}/assets`, {
        method: 'POST',
        body: fd,
      });
      state.doc.assets = [...(state.doc.assets || []), uploaded.filename];
      renderAssetsGrid();
      insertSnippet(`<figure class="pdf-image-block" style="position:relative;"><img src="${uploaded.relativePath}" alt="${file.name}" style="max-width:60%;border-radius:6px;" /></figure>`);
      showToast('Added image to Assets & Canvas');
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      els.imageUploadInput.value = '';
    }
  });

  // --- VS Code-Style Code Editor ---
  function updateCodeGutter() {
    const activeTextarea = state.codeTab === 'html' ? els.codeHtml : els.codeCss;
    const lines = (activeTextarea.value || '').split('\n').length;
    const nums = [];
    for (let i = 1; i <= lines; i++) nums.push(i);
    els.codeLineNumbers.textContent = nums.join('\n');
    els.codeLineNumbers.scrollTop = activeTextarea.scrollTop;
    if (els.vscodeLang) els.vscodeLang.textContent = state.codeTab === 'html' ? 'HTML' : 'CSS';
  }

  function switchCodeTab(tabName) {
    state.codeTab = tabName;
    document.querySelectorAll('.code-tab, .vscode-file').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === tabName);
    });
    els.codeHtml.classList.toggle('hidden', tabName !== 'html');
    els.codeCss.classList.toggle('hidden', tabName !== 'css');
    updateCodeGutter();
  }

  document.querySelectorAll('.code-tab, .vscode-file').forEach((tab) => {
    tab.addEventListener('click', () => switchCodeTab(tab.dataset.tab));
  });

  els.codeHtml.addEventListener('scroll', () => { els.codeLineNumbers.scrollTop = els.codeHtml.scrollTop; });
  els.codeCss.addEventListener('scroll', () => { els.codeLineNumbers.scrollTop = els.codeCss.scrollTop; });

  let codeSyncTimer = null;
  function handleCodeInput() {
    updateCodeGutter();
    if (!state.doc) return;
    state.doc.html = els.codeHtml.value;
    state.doc.css = els.codeCss.value;
    clearTimeout(codeSyncTimer);
    codeSyncTimer = setTimeout(() => {
      renderCanvas();
      scheduleSave();
    }, 300);
  }
  els.codeHtml.addEventListener('input', handleCodeInput);
  els.codeCss.addEventListener('input', handleCodeInput);

  // --- Zoom, Undo, Export ---
  els.canvasScroll.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    state.zoom = Math.max(0.2, Math.min(3.0, Math.round((state.zoom + delta) * 100) / 100));
    applyZoom();
  }, { passive: false });

  els.btnZoomIn.addEventListener('click', () => {
    state.zoom = Math.min(1.8, Math.round((state.zoom + 0.1) * 100) / 100);
    applyZoom();
  });
  els.btnZoomOut.addEventListener('click', () => {
    state.zoom = Math.max(0.4, Math.round((state.zoom - 0.1) * 100) / 100);
    applyZoom();
  });

  function applyHistorySnapshot(snap) {
    state.doc.html = snap.html;
    state.doc.css = snap.css;
    els.codeHtml.value = snap.html;
    els.codeCss.value = snap.css;
    const idoc = els.canvasFrame?.contentDocument;
    if (idoc && idoc.body) {
      state.isInternalUpdate = true;
      const cssTag = idoc.getElementById('docCssTag');
      if (cssTag) cssTag.textContent = snap.css;
      idoc.body.innerHTML = snap.html;
      selectCanvasElement(null);
      resizeIframeToContent();
      refreshPagesAndLayers();
      state.isInternalUpdate = false;
    } else {
      renderCanvas();
    }
    scheduleSave();
  }

  function undo() {
    const prev = state.undoStack.pop();
    if (!prev || !state.doc) return;
    state.redoStack.push({ html: state.doc.html, css: state.doc.css });
    applyHistorySnapshot(prev);
  }

  function redo() {
    const next = state.redoStack.pop();
    if (!next || !state.doc) return;
    state.undoStack.push({ html: state.doc.html, css: state.doc.css });
    applyHistorySnapshot(next);
  }

  els.btnUndo.addEventListener('click', undo);
  els.btnRedo.addEventListener('click', redo);

  async function doExportPdf() {
    if (!state.currentSlug) return;
    await saveCurrentDoc();
    els.btnExportPdf.disabled = true;
    els.btnExportPdf.textContent = 'Exporting…';
    try {
      const result = await api(`/api/docs/${encodeURIComponent(state.currentSlug)}/export`, { method: 'POST' });
      window.open(result.url, '_blank');
      showToast(`Exported ${result.filename} (${Math.round(result.size / 1024)} KB)`);
    } catch (err) {
      showToast(`Export failed: ${err.message}`);
    } finally {
      els.btnExportPdf.disabled = false;
      els.btnExportPdf.textContent = 'Export PDF';
    }
  }
  els.btnExportPdf.addEventListener('click', doExportPdf);
  els.btnInspExport.addEventListener('click', doExportPdf);

  els.docSelect.addEventListener('change', () => openDoc(els.docSelect.value));

  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
  });

  let selectedTemplate = 'proposal';
  document.querySelectorAll('.template-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.template-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      selectedTemplate = card.dataset.template;
    });
  });

  document.querySelectorAll('.mode-choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-choice-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedMode = btn.dataset.mode;
    });
  });

  els.btnNewDoc.addEventListener('click', () => {
    els.newDocTitle.value = '';
    els.newDocModal.classList.remove('hidden');
  });

  els.btnCreateDocConfirm.addEventListener('click', async () => {
    const fallbackTpl = state.selectedMode === 'penpot' ? 'penpot' : selectedTemplate;
    const tpl = window.PDF_TEMPLATES[fallbackTpl] || window.PDF_TEMPLATES.blank;
    const title = els.newDocTitle.value.trim() || tpl.title;
    try {
      const created = await api('/api/docs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, html: tpl.html, css: tpl.css, meta: { mode: state.selectedMode } }),
      });
      els.newDocModal.classList.add('hidden');
      await loadDocsList(created.slug, false);
      enterEditor(created.slug);
      showToast(`Created "${title}"`);
    } catch (err) {
      showToast(`Create failed: ${err.message}`);
    }
  });

  els.btnImportPdf.addEventListener('click', () => {
    els.pdfUploadInput.value = '';
    els.importPdfModal.classList.remove('hidden');
  });

  els.btnImportPdfConfirm.addEventListener('click', async () => {
    const file = els.pdfUploadInput.files[0];
    if (!file) return showToast('Choose a PDF file first');
    const fd = new FormData();
    fd.append('pdf', file);
    els.btnImportPdfConfirm.disabled = true;
    els.btnImportPdfConfirm.textContent = 'Converting…';
    try {
      const created = await api('/api/import-pdf', { method: 'POST', body: fd });
      els.importPdfModal.classList.add('hidden');
      await loadDocsList(created.slug, false);
      enterEditor(created.slug);
      showToast(`Imported "${created.meta.title}"`);
    } catch (err) {
      showToast(`Import failed: ${err.message}`);
    } finally {
      els.btnImportPdfConfirm.disabled = false;
      els.btnImportPdfConfirm.textContent = 'Import & Convert';
    }
  });

  async function loadWorkspacePdfs() {
    try {
      const { pdfs } = await api('/api/workspace-pdfs');
      [els.workspacePdfList, els.homeWorkspacePdfs].forEach((container) => {
        if (!container) return;
        container.innerHTML = '';
        if (!pdfs.length) {
          container.innerHTML = '<div class="hint-text">No PDFs in workspace root.</div>';
          return;
        }
        for (const pdf of pdfs) {
          const item = document.createElement('div');
          item.className = 'ws-pdf-item';
          item.innerHTML = `
            <div class="ws-pdf-name">${pdf.name}</div>
            <div class="ws-pdf-meta">
              <span>${Math.round(pdf.size / 1024)} KB</span>
              <button class="btn-secondary sm">Import</button>
            </div>
          `;
          item.querySelector('button').addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            btn.disabled = true;
            btn.textContent = '…';
            try {
              const created = await api('/api/import-pdf', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ workspacePath: pdf.path }),
              });
              await loadDocsList(created.slug, false);
              enterEditor(created.slug);
              setNav('file');
              showToast(`Imported ${pdf.name}`);
            } catch (err) {
              showToast(`Import failed: ${err.message}`);
            } finally {
              btn.disabled = false;
              btn.textContent = 'Import';
            }
          });
          container.appendChild(item);
        }
      });
    } catch {}
  }

  function connectSSE() {
    const evtSource = new EventSource('/api/events');
    evtSource.addEventListener('doc-updated', async (ev) => {
      try {
        const data = JSON.parse(ev.data);
        await loadDocsList(state.currentSlug, false);
        if (data.slug && data.slug === state.currentSlug) {
          await openDoc(state.currentSlug);
          showToast('Synced from disk / AI edit');
        }
      } catch {}
    });
    evtSource.addEventListener('mcp-agent', (ev) => {
      try {
        const data = JSON.parse(ev.data);
        const banner = document.getElementById('agentActiveBanner');
        const lock = document.getElementById('agentViewLock');
        const actionEl = document.getElementById('agentBannerAction');
        if (banner) banner.classList.toggle('hidden', !data.active);
        if (lock) lock.classList.toggle('hidden', !data.active);
        if (actionEl && data.summary) actionEl.textContent = data.summary;
        loadMcpState();
      } catch {}
    });
    evtSource.addEventListener('mcp-status', () => {
      loadMcpState();
    });
    evtSource.addEventListener('mcp-approval-needed', () => {
      loadMcpState();
      showToast('Agent waiting for approval in MCP Control Center');
    });
    evtSource.addEventListener('mcp-open-doc', async (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.slug) {
          await loadDocsList(data.slug, false);
          enterEditor(data.slug);
        }
      } catch {}
    });
  }

  // --- OpenPDF Navigation, Rotate, Fit, Find, Watermark, Signature, Print, Prefs ---
  function goToPage(idx) {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    const pages = Array.from(idoc.querySelectorAll('.pdf-page'));
    if (!pages.length) return;
    const clamped = Math.max(0, Math.min(pages.length - 1, idx));
    state.activePageIndex = clamped;
    refreshPagesAndLayers();
    pages[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  els.btnFirstPage.addEventListener('click', () => goToPage(0));
  els.btnPrevPage.addEventListener('click', () => goToPage(state.activePageIndex - 1));
  els.btnNextPage.addEventListener('click', () => goToPage(state.activePageIndex + 1));
  els.btnLastPage.addEventListener('click', () => {
    const pages = els.canvasFrame.contentDocument?.querySelectorAll('.pdf-page') || [];
    goToPage(pages.length - 1);
  });
  els.pageJumpInput.addEventListener('change', () => goToPage((parseInt(els.pageJumpInput.value, 10) || 1) - 1));

  els.btnRotateLeft.addEventListener('click', () => pageAction('rot'));
  els.btnRotateRight.addEventListener('click', () => pageAction('rot'));
  els.btnFitWidth.addEventListener('click', () => {
    const stageW = els.canvasScroll.clientWidth - 72;
    const frameW = els.canvasFrame.offsetWidth || 794;
    state.zoom = Math.max(0.4, Math.min(1.6, Math.round((stageW / frameW) * 100) / 100));
    applyZoom();
  });

  // Find & Replace (Find Next, Replace, Replace All, Case Sensitive)
  let findMatches = [];
  let findCursor = -1;

  function computeFindMatches() {
    const q = els.findQuery.value;
    const idoc = els.canvasFrame.contentDocument;
    findMatches = [];
    findCursor = -1;
    if (!q || !idoc) {
      els.findMatchCount.textContent = '0 matches';
      return;
    }
    const cs = els.findCase.checked;
    const needle = cs ? q : q.toLowerCase();
    idoc.querySelectorAll('.pdf-page h1, .pdf-page h2, .pdf-page h3, .pdf-page p, .pdf-page li, .pdf-page td, .pdf-page div.callout').forEach((el) => {
      const txt = el.textContent || '';
      const hay = cs ? txt : txt.toLowerCase();
      if (hay.includes(needle)) findMatches.push(el);
    });
    els.findMatchCount.textContent = `${findMatches.length} match${findMatches.length === 1 ? '' : 'es'}`;
  }

  els.btnFindText.addEventListener('click', () => {
    els.findModal.classList.remove('hidden');
    computeFindMatches();
    els.findQuery.focus();
  });
  els.findQuery.addEventListener('input', computeFindMatches);
  els.findCase.addEventListener('change', computeFindMatches);

  els.btnFindNext.addEventListener('click', () => {
    computeFindMatches();
    if (!findMatches.length) return showToast('No matches found');
    findCursor = (findCursor + 1) % findMatches.length;
    const el = findMatches[findCursor];
    selectCanvasElement(el);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    els.findMatchCount.textContent = `${findCursor + 1} of ${findMatches.length}`;
  });

  els.btnReplaceOne.addEventListener('click', () => {
    const q = els.findQuery.value;
    const rep = els.replaceQuery.value;
    if (!q) return;
    if (!findMatches.length) computeFindMatches();
    if (!findMatches.length) return showToast('No matches found');
    const idx = findCursor >= 0 && findCursor < findMatches.length ? findCursor : 0;
    const el = findMatches[idx];
    pushUndo();
    const flags = els.findCase.checked ? '' : 'i';
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
    el.innerHTML = el.innerHTML.replace(re, rep);
    syncHtmlFromCanvas();
    computeFindMatches();
    showToast('Replaced 1 match');
  });

  els.btnReplaceAll.addEventListener('click', () => {
    const q = els.findQuery.value;
    const rep = els.replaceQuery.value;
    if (!q || !state.doc) return;
    pushUndo();
    const flags = els.findCase.checked ? 'g' : 'gi';
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
    const matches = state.doc.html.match(re);
    const count = matches ? matches.length : 0;
    state.doc.html = state.doc.html.replace(re, rep);
    els.codeHtml.value = state.doc.html;
    renderCanvas();
    scheduleSave();
    els.findModal.classList.add('hidden');
    showToast(`Replaced ${count} occurrence(s)`);
  });

  // Watermark
  els.btnWatermark.addEventListener('click', () => els.watermarkModal.classList.remove('hidden'));
  els.btnApplyWatermark.addEventListener('click', () => {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    pushUndo();
    idoc.querySelectorAll('.pdf-watermark').forEach((w) => w.remove());
    const text = els.wmText.value.trim() || 'CONFIDENTIAL';
    const op = Math.max(5, Math.min(80, Number(els.wmOpacity.value) || 15)) / 100;
    const col = els.wmColor.value || '#64748b';
    idoc.querySelectorAll('.pdf-page').forEach((p) => {
      const wm = idoc.createElement('div');
      wm.className = 'pdf-watermark';
      wm.textContent = text;
      wm.style.cssText = `position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-35deg);font-size:48pt;font-weight:800;letter-spacing:0.15em;color:${col};opacity:${op};pointer-events:none;user-select:none;white-space:nowrap;z-index:0;`;
      p.prepend(wm);
    });
    els.watermarkModal.classList.add('hidden');
    syncHtmlFromCanvas();
    showToast('Watermark applied to all pages');
  });
  els.btnRemoveWatermark.addEventListener('click', () => {
    const idoc = els.canvasFrame.contentDocument;
    if (!idoc) return;
    pushUndo();
    idoc.querySelectorAll('.pdf-watermark').forEach((w) => w.remove());
    els.watermarkModal.classList.add('hidden');
    syncHtmlFromCanvas();
    showToast('Watermark removed');
  });

  // Signature Pad
  const sigCtx = els.sigCanvas.getContext('2d');
  let sigDrawing = false;
  function clearSigPad() {
    sigCtx.clearRect(0, 0, els.sigCanvas.width, els.sigCanvas.height);
  }
  els.btnSignature.addEventListener('click', () => {
    clearSigPad();
    els.signatureModal.classList.remove('hidden');
  });
  els.btnClearSig.addEventListener('click', clearSigPad);
  els.sigCanvas.addEventListener('pointerdown', (e) => {
    sigDrawing = true;
    const r = els.sigCanvas.getBoundingClientRect();
    sigCtx.beginPath();
    sigCtx.lineWidth = 2.5;
    sigCtx.lineCap = 'round';
    sigCtx.strokeStyle = '#0f172a';
    sigCtx.moveTo(e.clientX - r.left, e.clientY - r.top);
  });
  els.sigCanvas.addEventListener('pointermove', (e) => {
    if (!sigDrawing) return;
    const r = els.sigCanvas.getBoundingClientRect();
    sigCtx.lineTo(e.clientX - r.left, e.clientY - r.top);
    sigCtx.stroke();
  });
  window.addEventListener('pointerup', () => { sigDrawing = false; });
  els.btnInsertSig.addEventListener('click', () => {
    const dataUrl = els.sigCanvas.toDataURL('image/png');
    els.signatureModal.classList.add('hidden');
    insertSnippet(`<figure data-name="Signature" style="position:relative;display:inline-block;margin:8px 0;"><img src="${dataUrl}" alt="Signature" style="width:180px;height:auto;" /></figure>`);
    showToast('Signature inserted');
  });

  // Print & Preferences
  function printDoc() {
    if (!state.doc || !state.currentSlug) return;
    const baseHref = `${window.location.origin}/doc-assets/${encodeURIComponent(state.currentSlug)}/`;
    const printWin = window.open('', '_blank');
    if (!printWin) {
      if (els.canvasFrame.contentWindow) {
        els.canvasFrame.contentWindow.focus();
        els.canvasFrame.contentWindow.print();
      }
      return;
    }
    printWin.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8"><base href="${baseHref}"><style>${state.doc.css}</style></head>
<body>${state.doc.html}<script>window.onload=function(){setTimeout(function(){window.print();},250);};<\/script></body></html>`);
    printWin.document.close();
  }
  els.btnPrintDoc.addEventListener('click', printDoc);
  els.btnDocPrintSide.addEventListener('click', printDoc);

  els.btnPreferences.addEventListener('click', () => els.prefsModal.classList.remove('hidden'));
  els.btnDocPrefsSide.addEventListener('click', () => els.prefsModal.classList.remove('hidden'));
  els.prefGuides.addEventListener('change', () => { state.prefs.guides = els.prefGuides.checked; });
  els.prefGrid.addEventListener('change', () => {
    state.prefs.grid = els.prefGrid.checked;
    renderCanvas();
  });
  els.prefUnit.addEventListener('change', () => { state.prefs.unit = els.prefUnit.value; });

  function handleEditorShortcut(e) {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === '\\') {
      e.preventDefault();
      toggleCollapseSidebars();
      return;
    }
    if (els.studioShell.classList.contains('hidden')) return;
    if (mod && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveCurrentDoc();
      return;
    }
    if (mod && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      redo();
      return;
    }
    if (mod && e.key.toLowerCase() === 'z' && e.shiftKey) {
      e.preventDefault();
      redo();
      return;
    }
    if (mod && e.key.toLowerCase() === 'z' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
      e.preventDefault();
      undo();
      return;
    }
    if (mod && e.key.toLowerCase() === 'c' && state.selectedEl && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
      const clone = state.selectedEl.cloneNode(true);
      clone.removeAttribute('data-pdf-selected');
      clone.removeAttribute('contenteditable');
      state.clipboardHtml = clone.outerHTML;
      showToast('Copied layer', 1400);
      return;
    }
    if (mod && e.key.toLowerCase() === 'v' && state.clipboardHtml && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
      e.preventDefault();
      insertSnippet(state.clipboardHtml);
      showToast('Pasted layer', 1400);
      return;
    }
    if (mod && e.key.toLowerCase() === 'd' && state.selectedEl && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
      e.preventDefault();
      els.btnDuplicate.click();
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && state.selectedEl && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
      if (state.selectedEl.getAttribute('contenteditable') === 'true') return;
      e.preventDefault();
      els.btnDeleteEl.click();
      return;
    }
    if (mod && e.key.toLowerCase() === 'g') {
      e.preventDefault();
      toggleGroupSelection();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      els.findModal.classList.remove('hidden');
      els.findQuery.focus();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      printDoc();
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.target.getAttribute && e.target.getAttribute('contenteditable') === 'true') return;
    if (mod) return;
    const k = e.key.toLowerCase();
    if (k === 'v' || k === 'b') { e.preventDefault(); setTool('move'); }
    else if (k === 'h') { e.preventDefault(); setTool('hand'); }
    else if (k === 's' && e.shiftKey) { e.preventDefault(); insertShape('star'); }
    else if (k === 's' || k === 'k') { e.preventDefault(); setTool('scale'); }
    else if (k === 'm') { e.preventDefault(); setTool('ruler'); }
    else if (k === 'p' && e.shiftKey) { e.preventDefault(); setTool('pencil'); }
    else if (k === 'p') { e.preventDefault(); setTool('pen'); }
    else if (k === 't') { e.preventDefault(); setTool('text'); }
    else if (k === 'f') { e.preventDefault(); pageAction('add'); }
    else if (k === 'r') { e.preventDefault(); insertShape('rect'); }
    else if (k === 'o' || k === 'e') { e.preventDefault(); insertShape('ellipse'); }
    else if (k === 'l' && e.shiftKey) { e.preventDefault(); insertShape('arrow'); }
    else if (k === 'l') { e.preventDefault(); insertShape('line'); }
    else if (k === 'g') { e.preventDefault(); insertShape('polygon'); }
    else if (k === 'i') { e.preventDefault(); insertShape('image'); }
    if (k === 'escape' && state.penSvg) {
      const finished = state.penSvg.svg;
      state.penSvg = null;
      state.penPoints = [];
      setTool('move');
      selectCanvasElement(finished);
      syncHtmlFromCanvas();
    }
  }

  window.addEventListener('keydown', handleEditorShortcut);

  // --- Layera Smooth Update & Unboxing Flow ---
  const btnCheckUpdate = document.getElementById('btnCheckUpdate');
  const layeraInstaller = document.getElementById('layeraInstaller');
  const instIconClosed = document.getElementById('instIconClosed');
  const instIconOpen = document.getElementById('instIconOpen');
  const instLogoLayera = document.getElementById('instLogoLayera');
  const instTitle = document.getElementById('instTitle');
  const instFill = document.getElementById('instFill');
  const instPct = document.getElementById('instPct');
  const instSub = document.getElementById('instSub');

  const updateConfirmModal = document.getElementById('updateConfirmModal');
  const updateConfirmInfo = document.getElementById('updateConfirmInfo');
  const btnCloseUpdateConfirm = document.getElementById('btnCloseUpdateConfirm');
  const btnCancelUpdate = document.getElementById('btnCancelUpdate');
  const btnConfirmUpdate = document.getElementById('btnConfirmUpdate');

  const settingAutoUpdate = document.getElementById('settingAutoUpdate');
  const settingsCheckBtn = document.getElementById('settingsCheckBtn');
  const settingsApplyBtn = document.getElementById('settingsApplyBtn');
  const settingsUpdateStatus = document.getElementById('settingsUpdateStatus');
  const settingsVersionBadge = document.getElementById('settingsVersionBadge');
  const settingsCommitBadge = document.getElementById('settingsCommitBadge');

  function setInstallerVisual(stage) {
    instIconClosed.classList.toggle('active', stage === 'closed');
    instIconOpen.classList.toggle('active', stage === 'open');
    instLogoLayera.classList.toggle('active', stage === 'logo');
  }

  function showUpdatePrompt(behindCount) {
    if (!updateConfirmModal) return;
    if (updateConfirmInfo) {
      updateConfirmInfo.textContent = `${behindCount} new update commit(s) are ready to install from GitHub.`;
    }
    updateConfirmModal.classList.remove('hidden');
  }

  function closeUpdatePrompt() {
    if (updateConfirmModal) updateConfirmModal.classList.add('hidden');
  }

  async function runUpdateCheck(silent = false) {
    if (!silent) showToast('Checking GitHub for updates...');
    if (settingsUpdateStatus) settingsUpdateStatus.textContent = 'Checking GitHub for updates...';
    try {
      const ver = await api('/api/layera/version').catch(() => null);
      if (ver && settingsVersionBadge) settingsVersionBadge.textContent = `v${ver.version || '1.0.0'}`;
      if (ver && settingsCommitBadge) settingsCommitBadge.textContent = ver.commit || 'HEAD';

      const chk = await api('/api/layera/check-update');
      if (chk.upToDate) {
        const msg = chk.error ? chk.error : 'Layera is up to date';
        if (settingsUpdateStatus) settingsUpdateStatus.textContent = msg;
        if (settingsApplyBtn) settingsApplyBtn.classList.add('hidden');
        if (!silent) showToast(msg);
      } else {
        const msg = `Update available: ${chk.behindCount} new commit(s) on GitHub.`;
        if (settingsUpdateStatus) settingsUpdateStatus.textContent = msg;
        if (settingsApplyBtn) settingsApplyBtn.classList.remove('hidden');
        if (silent) {
          showToast(msg);
        } else {
          showUpdatePrompt(chk.behindCount);
        }
      }
    } catch (err) {
      if (settingsUpdateStatus) settingsUpdateStatus.textContent = `Update check failed: ${err.message}`;
      if (!silent) showToast(`Update check failed: ${err.message}`);
    }
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function startUpdateFlow() {
    closeUpdatePrompt();
    els.homeDashboard.classList.add('hidden');
    els.studioShell.classList.add('hidden');
    if (!layeraInstaller) return;
    layeraInstaller.classList.remove('hidden');

    setInstallerVisual('closed');
    instTitle.textContent = 'Unboxing update from box...';
    instFill.style.width = '12%';
    instPct.textContent = '12% Done';
    instSub.textContent = 'Preparing Layera update package...';
    await sleep(650);

    setInstallerVisual('open');
    instTitle.textContent = 'Opening the box...';
    instFill.style.width = '40%';
    instPct.textContent = '40% Done';
    instSub.textContent = 'Unpacking update archive...';
    await sleep(650);

    instTitle.textContent = 'Taking out features from the box...';
    instFill.style.width = '72%';
    instPct.textContent = '72% Done';
    instSub.textContent = 'Installing PDF Studio & Pinport updates...';

    try {
      const res = await api('/api/layera/apply-update', { method: 'POST' });
      if (res.ok) {
        instFill.style.width = '100%';
        instPct.textContent = '100% Done';
        setInstallerVisual('logo');
        instTitle.textContent = 'Install complete! Opening Layera...';
        instSub.textContent = 'Layera is up to date';
        await sleep(900);
        window.location.reload();
      }
    } catch (err) {
      instTitle.textContent = 'Update failed';
      instSub.textContent = err.message;
      await sleep(1800);
      layeraInstaller.classList.add('hidden');
      els.homeDashboard.classList.remove('hidden');
      showToast(`Update failed: ${err.message}`);
    }
  }

  if (btnCloseUpdateConfirm) btnCloseUpdateConfirm.addEventListener('click', closeUpdatePrompt);
  if (btnCancelUpdate) btnCancelUpdate.addEventListener('click', closeUpdatePrompt);
  if (btnConfirmUpdate) btnConfirmUpdate.addEventListener('click', startUpdateFlow);

  const clearTrashModal = document.getElementById('clearTrashModal');
  const clearTrashDesc = document.getElementById('clearTrashDesc');
  const btnClearTrashEl = document.getElementById('btnClearTrash');
  const btnCloseClearTrash = document.getElementById('btnCloseClearTrash');
  const btnCancelClearTrash = document.getElementById('btnCancelClearTrash');
  const btnConfirmClearTrash = document.getElementById('btnConfirmClearTrash');

  let pendingPermanentDeleteFn = null;
  function askPermanentDelete(message, onConfirm) {
    if (!clearTrashModal) return;
    if (clearTrashDesc) clearTrashDesc.textContent = message;
    pendingPermanentDeleteFn = onConfirm;
    clearTrashModal.classList.remove('hidden');
  }

  if (btnClearTrashEl && clearTrashModal) {
    btnClearTrashEl.addEventListener('click', () => {
      const trashedDocs = state.docs.filter((d) => d.trashed);
      const trashedPinport = state.trashedPinportFiles || [];
      const total = trashedDocs.length + trashedPinport.length;
      if (!total) return;
      askPermanentDelete(
        `This will permanently delete ${total} file${total === 1 ? '' : 's'} from Trash. This action cannot be undone.`,
        async () => {
          for (const doc of trashedDocs) {
            await api(`/api/docs/${encodeURIComponent(doc.slug)}`, { method: 'DELETE' });
          }
          for (const pf of trashedPinport) {
            await api(`/api/pinport/files/${encodeURIComponent(pf.id)}`, { method: 'DELETE' });
          }
          await loadDocsList(null, false);
          showToast(`Permanently deleted ${total} file${total === 1 ? '' : 's'}`);
        }
      );
    });
  }
  const closeClearTrash = () => {
    pendingPermanentDeleteFn = null;
    clearTrashModal?.classList.add('hidden');
  };
  if (btnCloseClearTrash) btnCloseClearTrash.addEventListener('click', closeClearTrash);
  if (btnCancelClearTrash) btnCancelClearTrash.addEventListener('click', closeClearTrash);
  if (btnConfirmClearTrash) {
    btnConfirmClearTrash.addEventListener('click', async () => {
      const fn = pendingPermanentDeleteFn;
      closeClearTrash();
      if (fn) await fn();
    });
  }

  const settingMacView = document.getElementById('settingMacView');
  if (settingMacView) {
    const isMac = localStorage.getItem('layera_mac_view') === 'true';
    settingMacView.checked = isMac;
    els.homeDashboard?.classList.toggle('mac-view', isMac);
    settingMacView.addEventListener('change', () => {
      const enabled = settingMacView.checked;
      localStorage.setItem('layera_mac_view', enabled ? 'true' : 'false');
      els.homeDashboard?.classList.toggle('mac-view', enabled);
      requestAnimationFrame(() => {
        syncHorizontalCarousel(els.homeFilesGrid, document.getElementById('filesNextBtn'), document.getElementById('filesDots'));
        syncHorizontalCarousel(document.getElementById('homeTemplatesRow'), document.getElementById('tplNextBtn'), document.getElementById('tplDots'));
      });
    });
  }

  const settingDefaultUnit = document.getElementById('settingDefaultUnit');
  const settingSmartGuides = document.getElementById('settingSmartGuides');
  const settingShowGrid = document.getElementById('settingShowGrid');

  if (settingDefaultUnit) {
    const savedUnit = localStorage.getItem('layera_unit') || state.prefs.unit || 'mm';
    settingDefaultUnit.value = savedUnit;
    state.prefs.unit = savedUnit;
    if (els.prefUnit) els.prefUnit.value = savedUnit;
    settingDefaultUnit.addEventListener('change', () => {
      state.prefs.unit = settingDefaultUnit.value;
      localStorage.setItem('layera_unit', settingDefaultUnit.value);
      if (els.prefUnit) els.prefUnit.value = settingDefaultUnit.value;
    });
  }
  if (settingSmartGuides) {
    const savedGuides = localStorage.getItem('layera_guides') !== 'false';
    settingSmartGuides.checked = savedGuides;
    state.prefs.guides = savedGuides;
    if (els.prefGuides) els.prefGuides.checked = savedGuides;
    settingSmartGuides.addEventListener('change', () => {
      state.prefs.guides = settingSmartGuides.checked;
      localStorage.setItem('layera_guides', settingSmartGuides.checked ? 'true' : 'false');
      if (els.prefGuides) els.prefGuides.checked = settingSmartGuides.checked;
    });
  }
  if (settingShowGrid) {
    const savedGrid = localStorage.getItem('layera_grid') === 'true';
    settingShowGrid.checked = savedGrid;
    state.prefs.grid = savedGrid;
    if (els.prefGrid) els.prefGrid.checked = savedGrid;
    settingShowGrid.addEventListener('change', () => {
      state.prefs.grid = settingShowGrid.checked;
      localStorage.setItem('layera_grid', settingShowGrid.checked ? 'true' : 'false');
      if (els.prefGrid) els.prefGrid.checked = settingShowGrid.checked;
      if (state.doc) renderCanvas();
    });
  }

  if (settingAutoUpdate) {
    settingAutoUpdate.checked = localStorage.getItem('layera_auto_update') !== 'false';
    settingAutoUpdate.addEventListener('change', () => {
      localStorage.setItem('layera_auto_update', settingAutoUpdate.checked ? 'true' : 'false');
    });
  }
  if (settingsCheckBtn) settingsCheckBtn.addEventListener('click', () => runUpdateCheck(false));
  if (settingsApplyBtn) settingsApplyBtn.addEventListener('click', () => showUpdatePrompt(1));

  if (btnCheckUpdate) {
    btnCheckUpdate.addEventListener('click', () => runUpdateCheck(false));
  }

  // --- Custom Right-Click Context Menu for Home Dashboard & Editor Chrome ---
  if (els.homeDashboard) {
    els.homeDashboard.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const fileCard = e.target.closest('.home-file-card');
      if (fileCard) {
        const slug = fileCard.dataset.slug;
        const title = fileCard.dataset.title || slug;
        const isPinport = fileCard.dataset.kind === 'pinport';
        const isTrashed = fileCard.dataset.trashed === 'true';
        const isStarred = fileCard.dataset.starred === 'true';

        if (isTrashed) {
          showContextMenu(e.clientX, e.clientY, [
            { icon: 'dup', label: 'Restore File', action: async () => {
              const endpoint = isPinport
                ? `/api/pinport/files/${encodeURIComponent(slug)}/restore`
                : `/api/docs/${encodeURIComponent(slug)}/restore`;
              await api(endpoint, { method: 'POST' });
              await loadDocsList(null, false);
              showToast(`Restored "${title}"`);
            } },
            'sep',
            { icon: 'del', label: 'Delete Permanently', danger: true, action: () => {
              askPermanentDelete(`This will permanently delete "${title}". This action cannot be undone.`, async () => {
                const endpoint = isPinport
                  ? `/api/pinport/files/${encodeURIComponent(slug)}`
                  : `/api/docs/${encodeURIComponent(slug)}`;
                await api(endpoint, { method: 'DELETE' });
                await loadDocsList(null, false);
                showToast(`Permanently deleted "${title}"`);
              });
            } },
          ]);
          return;
        }
        if (isPinport) {
          showContextMenu(e.clientX, e.clientY, [
            { icon: 'edit', label: 'Open in Pinport', action: () => { window.location.href = fileCard.dataset.url; } },
            'sep',
            { icon: 'del', label: 'Move to Trash', danger: true, action: async () => {
              animateFlyToTrash(fileCard);
              await api(`/api/pinport/files/${encodeURIComponent(slug)}/trash`, { method: 'POST' });
              setTimeout(() => loadDocsList(null, false), 340);
              showToast(`Moved "${title}" to Trash`);
            } },
          ]);
          return;
        }
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'edit', label: 'Open in PDF Studio', action: () => { els.docSelect.value = slug; enterEditor(slug); } },
          { icon: 'edit', label: 'Rename', action: async () => {
            const nextTitle = window.prompt('Rename document:', title);
            if (!nextTitle || !nextTitle.trim()) return;
            await api(`/api/docs/${encodeURIComponent(slug)}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ meta: { title: nextTitle.trim() } }),
            });
            await loadDocsList(null, false);
            showToast(`Renamed to "${nextTitle.trim()}"`);
          } },
          { icon: 'dup', label: 'Duplicate', action: async () => {
            const orig = await api(`/api/docs/${encodeURIComponent(slug)}`);
            await api('/api/docs', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ title: `${title} (Copy)`, html: orig.html, css: orig.css, meta: { mode: 'pdf-studio' } }),
            });
            await loadDocsList(null, false);
            showToast(`Duplicated "${title}"`);
          } },
          { icon: 'front', label: isStarred ? 'Remove Star' : 'Add to Starred', action: async () => {
            await api(`/api/docs/${encodeURIComponent(slug)}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ meta: { starred: !isStarred } }),
            });
            await loadDocsList(null, false);
          } },
          'sep',
          { icon: 'del', label: 'Move to Trash', danger: true, action: async () => {
            animateFlyToTrash(fileCard);
            await api(`/api/docs/${encodeURIComponent(slug)}/trash`, { method: 'POST' });
            setTimeout(() => loadDocsList(null, false), 340);
            showToast(`Moved "${title}" to Trash`);
          } },
        ]);
        return;
      }

      const assetCard = e.target.closest('.shared-asset-card');
      if (assetCard) {
        const assetUrl = assetCard.dataset.assetUrl;
        const assetName = assetCard.dataset.assetName;
        const isShared = assetCard.dataset.assetSource === 'Shared Library';
        const assetMenu = [
          { icon: 'copy', label: 'Copy Asset URL', action: async () => {
            await navigator.clipboard.writeText(`${window.location.origin}${assetUrl}`);
            showToast('Asset URL copied');
          } },
          { icon: 'edit', label: 'Open Asset in New Tab', action: () => window.open(assetUrl, '_blank') },
        ];
        if (isShared) {
          assetMenu.push('sep', {
            icon: 'del',
            label: 'Delete Shared Asset',
            danger: true,
            action: async () => {
              await api(`/api/assets/shared/${encodeURIComponent(assetName)}`, { method: 'DELETE' });
              await loadSharedAssets();
              showToast(`Deleted "${assetName}"`);
            },
          });
        }
        showContextMenu(e.clientX, e.clientY, assetMenu);
        return;
      }

      const tplCard = e.target.closest('.home-tpl-card');
      if (tplCard) {
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'dup', label: 'Create Document from Template', action: () => tplCard.click() },
          { icon: 'edit', label: 'Open Blank PDF Studio', action: () => els.homeNewPdfBtn?.click() },
        ]);
        return;
      }

      if (state.homeFilter === 'trash') {
        const trashedDocs = state.docs.filter((d) => d.trashed);
        if (!trashedDocs.length) {
          showContextMenu(e.clientX, e.clientY, [
            { icon: 'front', label: 'Back to Recents', action: () => {
              document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'all'));
              state.homeFilter = 'all';
              renderHomeDashboard();
            } },
            { icon: 'edit', label: 'Settings', action: () => {
              document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'settings'));
              state.homeFilter = 'settings';
              renderHomeDashboard();
            } },
          ]);
        } else {
          showContextMenu(e.clientX, e.clientY, [
            { icon: 'dup', label: 'Restore All Files', action: async () => {
              for (const doc of trashedDocs) await api(`/api/docs/${encodeURIComponent(doc.slug)}/restore`, { method: 'POST' });
              await loadDocsList(null, false);
              showToast('Restored all files from Trash');
            } },
            'sep',
            { icon: 'del', label: 'Clear Trash...', danger: true, action: () => document.getElementById('btnClearTrash')?.click() },
          ]);
        }
        return;
      }

      if (state.homeFilter === 'assets') {
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'rot', label: 'Refresh Asset Library', action: () => loadSharedAssets() },
          { icon: 'edit', label: 'Open PDF Studio to Upload Assets', action: () => els.homeNewPdfBtn?.click() },
        ]);
        return;
      }

      if (state.homeFilter === 'penpot') {
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'dup', label: 'Open Pinport Design Studio', action: () => { window.location.href = '/pinport/#/dashboard/recent'; } },
          { icon: 'rot', label: 'Refresh Pinport Files', action: async () => { await loadPinportLiveFiles(); renderHomeDashboard(); } },
        ]);
        return;
      }

      if (state.homeFilter === 'starred') {
        showContextMenu(e.clientX, e.clientY, [
          { icon: 'front', label: 'Browse Recents to Star Files', action: () => {
            document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'all'));
            state.homeFilter = 'all';
            renderHomeDashboard();
          } },
          { icon: 'edit', label: 'New PDF Studio Document', action: () => els.homeNewPdfBtn?.click() },
        ]);
        return;
      }

      showContextMenu(e.clientX, e.clientY, [
        { icon: 'edit', label: 'New PDF Studio Document', action: () => els.homeNewPdfBtn?.click() },
        { icon: 'dup', label: 'Open Pinport', action: () => { window.location.href = '/pinport/#/dashboard/recent'; } },
        { icon: 'paste', label: 'Import PDF', action: () => els.homeImportPdfBtn?.click() },
        'sep',
        { icon: 'front', label: 'Settings', action: () => {
          document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'settings'));
          state.homeFilter = 'settings';
          renderHomeDashboard();
        } },
        { icon: 'front', label: 'Local MCP Control Center', action: () => {
          state.homeFilter = 'mcp';
          renderHomeDashboard();
          loadMcpState();
        } },
        { icon: 'front', label: 'AI Logs & Branches', action: () => {
          document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'ai-logs'));
          state.homeFilter = 'ai-logs';
          renderHomeDashboard();
        } },
      ]);
    });
  }

  if (els.studioShell) {
    els.studioShell.addEventListener('contextmenu', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      e.preventDefault();
    });
  }

  // --- Local Layera 6-Tab MCP Control Center ---
  const btnRefreshSharedAssets = document.getElementById('btnRefreshSharedAssets');
  if (btnRefreshSharedAssets) btnRefreshSharedAssets.addEventListener('click', loadSharedAssets);

  const btnOpenMcpPage = document.getElementById('btnOpenMcpPage');
  const btnMcpBackSettings = document.getElementById('btnMcpBackSettings');
  const mcpEnableToggle = document.getElementById('mcpEnableToggle');
  const mcpPowerSelect = document.getElementById('mcpPowerSelect');
  const mcpClientPreset = document.getElementById('mcpClientPreset');
  const mcpTransportSelect = document.getElementById('mcpTransportSelect');
  const mcpApprovalModeSelect = document.getElementById('mcpApprovalModeSelect');
  const mcpActivityFilter = document.getElementById('mcpActivityFilter');
  const mcpStatusBadge = document.getElementById('mcpStatusBadge');
  const settingsMcpBadge = document.getElementById('settingsMcpBadge');
  const mcpConfigCode = document.getElementById('mcpConfigCode');
  const mcpActivityLog = document.getElementById('mcpActivityLog');
  const mcpReplayPreview = document.getElementById('mcpReplayPreview');
  const btnCopyMcpConfig = document.getElementById('btnCopyMcpConfig');
  const btnMcpDisconnect = document.getElementById('btnMcpDisconnect');
  const btnBannerDisconnectAgent = document.getElementById('btnBannerDisconnectAgent');
  const btnGenPairing = document.getElementById('btnGenPairing');
  const btnTestHandshake = document.getElementById('btnTestHandshake');
  const btnRotateToken = document.getElementById('btnRotateToken');
  const btnResetMcp = document.getElementById('btnResetMcp');

  document.querySelectorAll('.mcp-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.mcptab;
      document.querySelectorAll('.mcp-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.mcptab === tab));
      document.querySelectorAll('.mcp-tab-pane').forEach((p) => p.classList.toggle('hidden', p.dataset.mcppane !== tab));
    });
  });

  const PERM_LABELS = {
    pdfRead: ['PDF Studio Read', 'View documents, pages, layers, and text'],
    pdfCreate: ['PDF Studio Create', 'Create new PDF Studio documents'],
    pdfEdit: ['PDF Studio Edit', 'Edit text, HTML/CSS, and add pages'],
    pdfDelete: ['PDF Studio Delete', 'Move to Trash or delete documents permanently'],
    pdfExport: ['PDF Export', 'Generate print-ready PDF exports'],
    designRead: ['Design Studio Read', 'Inspect live Pinport / Penpot files'],
    assetsRead: ['Shared Assets', 'Browse shared images and assets'],
    systemRead: ['System Status', 'Read server health and diagnostics'],
  };

  let latestMcpData = null;

  function renderMcpConfigPreview(m) {
    if (!mcpConfigCode || !m) return;
    const transport = mcpTransportSelect?.value || 'stdio';
    const client = mcpClientPreset?.value || 'Claude Desktop';
    const payload = transport === 'http'
      ? {
          mcpServers: {
            layera: {
              url: m.endpoint || 'http://127.0.0.1:4180/mcp',
              headers: { 'x-layera-client': client, 'x-layera-token': m.apiToken || '' },
            },
          },
        }
      : {
          mcpServers: {
            layera: {
              command: 'node',
              args: [m.stdioPath || 'pdf-studio/mcp-server.js'],
              env: { LAYERA_MCP_URL: m.endpoint || 'http://127.0.0.1:4180/mcp' },
            },
          },
        };
    mcpConfigCode.textContent = JSON.stringify(payload, null, 2);
  }

  function renderMcpActivity(m) {
    if (!mcpActivityLog || !m) return;
    const filter = mcpActivityFilter?.value || 'all';
    const items = (m.activity || []).filter((a) => filter === 'all' || a.type === filter);
    if (!items.length) {
      mcpActivityLog.textContent = 'No agent activity yet.';
      return;
    }
    mcpActivityLog.innerHTML = items.map((l) => `
      <div class="mcp-log-item" data-actid="${l.id}" style="cursor:pointer;">
        <span><span class="mcp-log-tool">${l.tool}</span> · <strong>${l.client || 'Agent'}</strong> — ${l.resultSummary}</span>
        <span>${new Date(l.ts).toLocaleTimeString()} (${l.durationMs || 0}ms)</span>
      </div>
    `).join('');
    mcpActivityLog.querySelectorAll('.mcp-log-item').forEach((row) => {
      row.addEventListener('click', () => {
        const entry = items.find((x) => x.id === row.dataset.actid);
        if (!entry || !mcpReplayPreview) return;
        mcpReplayPreview.classList.remove('hidden');
        mcpReplayPreview.textContent = JSON.stringify({
          tool: entry.tool,
          client: entry.client,
          args: entry.args,
          resultSummary: entry.resultSummary,
          beforeHtml: entry.beforeHtml ? `${entry.beforeHtml.slice(0, 200)}...` : null,
          afterHtml: entry.afterHtml ? `${entry.afterHtml.slice(0, 200)}...` : null,
        }, null, 2);
      });
    });
  }

  async function loadMcpState() {
    try {
      const m = await api('/api/layera/mcp');
      latestMcpData = m;
      if (mcpEnableToggle) mcpEnableToggle.checked = Boolean(m.active);
      if (mcpPowerSelect && m.powerLevel && mcpPowerSelect.querySelector(`option[value="${m.powerLevel}"]`)) {
        mcpPowerSelect.value = m.powerLevel;
      }
      if (mcpApprovalModeSelect && m.approvalMode) mcpApprovalModeSelect.value = m.approvalMode;
      if (mcpStatusBadge) {
        mcpStatusBadge.textContent = m.active ? `Running (${m.powerLevel})` : 'Stopped';
        mcpStatusBadge.classList.toggle('running', Boolean(m.active));
      }
      if (settingsMcpBadge) {
        settingsMcpBadge.textContent = m.active ? 'Running' : 'Offline';
        settingsMcpBadge.classList.toggle('running', Boolean(m.active));
      }
      if (btnMcpDisconnect) btnMcpDisconnect.classList.toggle('hidden', !m.active);

      const elStatus = document.getElementById('mcpStatStatus');
      const elAgents = document.getElementById('mcpStatAgents');
      const elTools = document.getElementById('mcpStatTools');
      const elCalls = document.getElementById('mcpStatCalls');
      const elUptime = document.getElementById('mcpUptimeText');
      const elPairing = document.getElementById('mcpPairingText');
      const elToken = document.getElementById('mcpTokenText');
      if (elStatus) elStatus.textContent = m.active ? 'Running' : 'Stopped';
      if (elAgents) elAgents.textContent = String(m.stats?.connectedAgents || 0);
      if (elTools) elTools.textContent = String(m.stats?.availableTools || 0);
      if (elCalls) elCalls.textContent = `${m.stats?.totalCalls || 0} / ${m.stats?.failedCalls || 0}`;
      if (elUptime) elUptime.textContent = `${m.uptimeSec || 0}s`;
      if (elToken) elToken.textContent = m.apiToken || 'lyr_***';
      if (elPairing) {
        elPairing.textContent = m.pairingCode
          ? `Code: ${m.pairingCode.code} (expires ${new Date(m.pairingCode.expiresAt).toLocaleTimeString()})`
          : 'Not generated (15-min pairing code)';
      }

      const clientsEl = document.getElementById('mcpVerifiedClients');
      if (clientsEl) {
        if (!m.clients || !m.clients.length) {
          clientsEl.textContent = 'No verified agents connected yet.';
        } else {
          clientsEl.innerHTML = m.clients.map((c) => `
            <div class="mcp-log-item">
              <span><strong>${c.name}</strong> (${c.transport}) · ${c.status}</span>
              <span>${c.toolCalls || 0} calls</span>
            </div>
          `).join('');
        }
      }

      const permEl = document.getElementById('mcpPermToggles');
      if (permEl && m.permissions) {
        permEl.innerHTML = Object.entries(PERM_LABELS).map(([key, [label, desc]]) => `
          <div class="settings-row">
            <div><strong>${label}</strong><div class="settings-sub">${desc}</div></div>
            <label class="settings-switch">
              <input type="checkbox" data-permkey="${key}" ${m.permissions[key] ? 'checked' : ''} />
              <span class="settings-slider"></span>
            </label>
          </div>
        `).join('');
        permEl.querySelectorAll('input[data-permkey]').forEach((inp) => {
          inp.addEventListener('change', async () => {
            await api('/api/layera/mcp/config', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ permissions: { [inp.dataset.permkey]: inp.checked } }),
            });
            await loadMcpState();
          });
        });
      }

      const toolsList = document.getElementById('mcpToolsList');
      if (toolsList && m.tools) {
        toolsList.innerHTML = m.tools.map((t) => `
          <div class="mcp-log-item">
            <span><span class="mcp-log-tool">${t.name}</span> — ${t.description}</span>
            <span>${m.permissions?.[t.perm] ? 'Enabled' : 'Blocked'}</span>
          </div>
        `).join('');
      }

      const resList = document.getElementById('mcpResourcesList');
      if (resList && m.resources) {
        const resHtml = m.resources.map((r) => `<div class="mcp-log-item"><span><span class="mcp-log-tool">${r.uri}</span> — ${r.description}</span><span>Resource</span></div>`).join('');
        const promptHtml = (m.prompts || []).map((p) => `<div class="mcp-log-item"><span><span class="mcp-log-tool">prompt:${p.name}</span> — ${p.description}</span><span>Prompt</span></div>`).join('');
        resList.innerHTML = resHtml + promptHtml;
      }

      const appQueue = document.getElementById('mcpApprovalQueue');
      if (appQueue) {
        const pend = m.pendingApprovals || [];
        appQueue.classList.toggle('hidden', pend.length === 0);
        appQueue.innerHTML = pend.map((p) => `
          <div class="mcp-approval-row">
            <span><strong>Approval Needed:</strong> ${p.clientName} wants to run <code>${p.tool}</code></span>
            <div style="display:flex;gap:6px;">
              <button class="home-pill-cta blue" data-approve="${p.id}" style="padding:4px 10px;">Approve</button>
              <button class="clear-trash-btn" data-deny="${p.id}">Deny</button>
            </div>
          </div>
        `).join('');
        appQueue.querySelectorAll('[data-approve]').forEach((b) => {
          b.addEventListener('click', async () => {
            await api(`/api/layera/mcp/approvals/${b.dataset.approve}/approve`, { method: 'POST' });
            loadMcpState();
          });
        });
        appQueue.querySelectorAll('[data-deny]').forEach((b) => {
          b.addEventListener('click', async () => {
            await api(`/api/layera/mcp/approvals/${b.dataset.deny}/deny`, { method: 'POST' });
            loadMcpState();
          });
        });
      }

      renderMcpConfigPreview(m);
      renderMcpActivity(m);
    } catch {}
  }

  async function saveMcpSettings() {
    const enabled = Boolean(mcpEnableToggle?.checked);
    const powerLevel = mcpPowerSelect?.value || 'pdf-edit';
    const approvalMode = mcpApprovalModeSelect?.value || 'auto';
    await api('/api/layera/mcp/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled, powerLevel, approvalMode }),
    });
    await loadMcpState();
    showToast(enabled ? `Local MCP running (${powerLevel})` : 'Local MCP stopped');
  }

  async function disconnectMcp() {
    await api('/api/layera/mcp/disconnect', { method: 'POST' });
    await loadMcpState();
    showToast('MCP Agent disconnected');
  }

  if (btnOpenMcpPage) {
    btnOpenMcpPage.addEventListener('click', () => {
      state.homeFilter = 'mcp';
      renderHomeDashboard();
      loadMcpState();
    });
  }
  if (btnMcpBackSettings) {
    btnMcpBackSettings.addEventListener('click', () => {
      state.homeFilter = 'settings';
      renderHomeDashboard();
    });
  }
  if (mcpEnableToggle) mcpEnableToggle.addEventListener('change', saveMcpSettings);
  if (mcpPowerSelect) mcpPowerSelect.addEventListener('change', saveMcpSettings);
  if (mcpApprovalModeSelect) mcpApprovalModeSelect.addEventListener('change', saveMcpSettings);
  if (mcpClientPreset) mcpClientPreset.addEventListener('change', () => renderMcpConfigPreview(latestMcpData));
  if (mcpTransportSelect) mcpTransportSelect.addEventListener('change', () => renderMcpConfigPreview(latestMcpData));
  if (mcpActivityFilter) mcpActivityFilter.addEventListener('change', () => renderMcpActivity(latestMcpData));
  if (btnMcpDisconnect) btnMcpDisconnect.addEventListener('click', disconnectMcp);
  if (btnBannerDisconnectAgent) btnBannerDisconnectAgent.addEventListener('click', disconnectMcp);
  if (btnGenPairing) {
    btnGenPairing.addEventListener('click', async () => {
      await api('/api/layera/mcp/pairing', { method: 'POST' });
      await loadMcpState();
      showToast('Generated 15-minute pairing code');
    });
  }
  if (btnTestHandshake) {
    btnTestHandshake.addEventListener('click', async () => {
      try {
        if (!latestMcpData?.active) {
          await api('/api/layera/mcp/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enabled: true }) });
        }
        await api('/mcp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-layera-client': mcpClientPreset?.value || 'Local Client', 'x-layera-transport': mcpTransportSelect?.value || 'http' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { clientInfo: { name: mcpClientPreset?.value || 'Local Client', version: '1.0' } } }),
        });
        await loadMcpState();
        showToast('Handshake verified!');
      } catch (err) {
        showToast(`Handshake failed: ${err.message}`);
      }
    });
  }
  if (btnRotateToken) {
    btnRotateToken.addEventListener('click', async () => {
      await api('/api/layera/mcp/rotate-token', { method: 'POST' });
      await loadMcpState();
      showToast('API token rotated');
    });
  }
  if (btnResetMcp) {
    btnResetMcp.addEventListener('click', async () => {
      await api('/api/layera/mcp/reset', { method: 'POST' });
      await loadMcpState();
      showToast('MCP configuration reset');
    });
  }
  const btnOpenAiLogsFromMcp = document.getElementById('btnOpenAiLogsFromMcp');
  const btnRefreshAiVersions = document.getElementById('btnRefreshAiVersions');
  const aiVersionRetentionSelect = document.getElementById('aiVersionRetentionSelect');
  if (btnOpenAiLogsFromMcp) {
    btnOpenAiLogsFromMcp.addEventListener('click', () => {
      document.querySelectorAll('.home-nav-btn[data-hfilter]').forEach((b) => b.classList.toggle('active', b.dataset.hfilter === 'ai-logs'));
      state.homeFilter = 'ai-logs';
      renderHomeDashboard();
    });
  }
  if (btnRefreshAiVersions) btnRefreshAiVersions.addEventListener('click', loadAiVersions);
  if (aiVersionRetentionSelect) {
    aiVersionRetentionSelect.addEventListener('change', async () => {
      await api('/api/layera/mcp/versions/retention', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ retentionDays: Number(aiVersionRetentionSelect.value) }),
      });
      showToast(`AI version retention set to ${aiVersionRetentionSelect.value} days`);
    });
  }

  ['btnOpenTodoHome', 'btnOpenTodoMac', 'btnOpenTodoRail'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => window.LayeraTodo?.toggle());
  });

  if (btnCopyMcpConfig && mcpConfigCode) {
    btnCopyMcpConfig.addEventListener('click', async () => {
      await navigator.clipboard.writeText(mcpConfigCode.textContent);
      showToast('MCP config copied to clipboard');
    });
  }

  loadDocsList();
  loadWorkspacePdfs();
  loadMcpState();
  connectSSE();
  if (localStorage.getItem('layera_auto_update') !== 'false') {
    runUpdateCheck(true);
  }
})();
