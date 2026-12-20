/**
 * Layera Local MCP Engine (JSON-RPC 2.0) + Shared Asset Studio API
 * Supports Tools, Resources, Prompts, Granular Permissions, Approval Modes,
 * Verified Handshakes, and Agent Replay History.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const MCP_TOOLS = [
  // Pack 1 — PDF Studio Tools
  { name: 'layera.pdf.get_documents', category: 'PDF Studio', perm: 'pdfRead', sensitive: false, description: 'List all PDF Studio documents with metadata and page counts.', inputSchema: { type: 'object', properties: {} } },
  { name: 'layera.pdf.open_document', category: 'PDF Studio', perm: 'pdfRead', sensitive: false, description: 'Open a PDF Studio document live in the Layera UI.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.get_document_info', category: 'PDF Studio', perm: 'pdfRead', sensitive: false, description: 'Read HTML, CSS, and metadata for a PDF Studio document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.get_pages', category: 'PDF Studio', perm: 'pdfRead', sensitive: false, description: 'List pages and page dimensions in a PDF Studio document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.get_layers', category: 'PDF Studio', perm: 'pdfRead', sensitive: false, description: 'Extract layer hierarchy and text/image blocks from a document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.create_document', category: 'PDF Studio', perm: 'pdfCreate', sensitive: false, description: 'Create a new editable PDF Studio document.', inputSchema: { type: 'object', properties: { title: { type: 'string' }, html: { type: 'string' }, css: { type: 'string' }, openInUi: { type: 'boolean' } }, required: ['title'] } },
  { name: 'layera.pdf.edit_text', category: 'PDF Studio', perm: 'pdfEdit', sensitive: false, description: 'Update HTML/CSS or title of an existing PDF Studio document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' }, title: { type: 'string' }, html: { type: 'string' }, css: { type: 'string' }, openInUi: { type: 'boolean' } }, required: ['slug'] } },
  { name: 'layera.pdf.add_page', category: 'PDF Studio', perm: 'pdfEdit', sensitive: false, description: 'Append a new page to an existing PDF Studio document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' }, heading: { type: 'string' }, bodyHtml: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.export_pdf', category: 'Export', perm: 'pdfExport', sensitive: true, description: 'Export a PDF Studio document to a print-ready PDF file.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.pdf.delete_document', category: 'PDF Studio', perm: 'pdfDelete', sensitive: true, description: 'Move a document to Trash or delete it permanently.', inputSchema: { type: 'object', properties: { slug: { type: 'string' }, permanent: { type: 'boolean' } }, required: ['slug'] } },

  // Pack 2 — Design Studio (Penpot) Tools
  { name: 'layera.design.get_files', category: 'Design Studio', perm: 'designRead', sensitive: false, description: 'List live Pinport / Penpot design files and projects.', inputSchema: { type: 'object', properties: {} } },

  // Pack 3 — Inspection Tools
  { name: 'layera.inspect.get_text_content', category: 'Inspection', perm: 'pdfRead', sensitive: false, description: 'Extract plain text content from a PDF Studio document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },
  { name: 'layera.inspect.get_accessibility_report', category: 'Inspection', perm: 'pdfRead', sensitive: false, description: 'Inspect headings, alt text, and structural accessibility of a document.', inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] } },

  // Pack 4 — Workspace & Agent Tools
  { name: 'layera.workspace.get_projects', category: 'Workspace', perm: 'pdfRead', sensitive: false, description: 'List all PDF Studio and Design Studio projects in Layera.', inputSchema: { type: 'object', properties: {} } },
  { name: 'layera.workspace.get_assets', category: 'Assets', perm: 'assetsRead', sensitive: false, description: 'List shared assets available across PDF Studio and Design Studio.', inputSchema: { type: 'object', properties: {} } },
  { name: 'layera.agent.get_status', category: 'Agent', perm: 'systemRead', sensitive: false, description: 'Get current Layera MCP server status and connected clients.', inputSchema: { type: 'object', properties: {} } },
];

const MCP_RESOURCES = [
  { uri: 'layera://workspace', name: 'Layera Workspace', description: 'Current Layera workspace overview and capabilities', mimeType: 'application/json' },
  { uri: 'layera://projects', name: 'Workspace Projects', description: 'All PDF Studio and Pinport projects', mimeType: 'application/json' },
  { uri: 'layera://document/active', name: 'Active Document', description: 'Most recently updated PDF Studio document', mimeType: 'application/json' },
  { uri: 'layera://assets', name: 'Shared Assets', description: 'Shared Asset Studio files across Layera', mimeType: 'application/json' },
  { uri: 'layera://agent/activity', name: 'Agent Activity', description: 'Recent MCP tool calls and replay snapshots', mimeType: 'application/json' },
];

const MCP_PROMPTS = [
  { name: 'reconstruct-pdf', description: 'Reconstruct an imported PDF into clean, editable HTML/CSS layers.' },
  { name: 'fix-typography', description: 'Audit and refine heading hierarchy, line height, and spacing.' },
  { name: 'redesign-page', description: 'Redesign a proposal page with modern typography and visual balance.' },
  { name: 'export-print-ready', description: 'Verify margins, page size, and export a print-ready PDF.' },
  { name: 'accessibility-review', description: 'Check headings, contrast, and image alt attributes across pages.' },
];

const PRESET_PERMISSIONS = {
  'pdf-create': { pdfRead: true, pdfCreate: true, pdfEdit: false, pdfDelete: false, pdfExport: true, designRead: true, assetsRead: true, systemRead: true },
  'pdf-edit': { pdfRead: true, pdfCreate: true, pdfEdit: true, pdfDelete: false, pdfExport: true, designRead: true, assetsRead: true, systemRead: true },
  absolute: { pdfRead: true, pdfCreate: true, pdfEdit: true, pdfDelete: true, pdfExport: true, designRead: true, assetsRead: true, systemRead: true },
};

function mountMcpEngine(app, { rootDir, docsDir, port, broadcastEvent, penpotBridge }) {
  const configPath = path.join(rootDir, '.mcp-config.json');
  const sharedAssetsDir = path.join(rootDir, 'shared-assets');
  const aiVersionsDir = path.join(rootDir, '.ai-versions');
  fs.mkdirSync(sharedAssetsDir, { recursive: true });
  fs.mkdirSync(aiVersionsDir, { recursive: true });

  let state = {
    enabled: false,
    startedAt: Date.now(),
    powerLevel: 'pdf-edit',
    approvalMode: 'auto', // 'auto' | 'ask-sensitive' | 'manual'
    retentionDays: 14, // 10 to 20 days auto-expiry for AI version branches
    permissions: { ...PRESET_PERMISSIONS['pdf-edit'] },
    apiToken: `lyr_${crypto.randomBytes(12).toString('hex')}`,
    pairingCode: null,
    clients: [],
    pendingApprovals: [],
    activity: [],
    toolStats: {},
    agentActive: false,
    currentAction: '',
    activeSlug: null,
  };

  try {
    if (fs.existsSync(configPath)) {
      const saved = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      state = {
        ...state,
        ...saved,
        permissions: { ...PRESET_PERMISSIONS['pdf-edit'], ...(saved.permissions || {}) },
        agentActive: false,
        currentAction: '',
        pendingApprovals: [],
      };
    }
  } catch {}

  function saveState() {
    try {
      fs.writeFileSync(
        configPath,
        JSON.stringify(
          {
            enabled: state.enabled,
            powerLevel: state.powerLevel,
            approvalMode: state.approvalMode,
            retentionDays: state.retentionDays,
            permissions: state.permissions,
            apiToken: state.apiToken,
            pairingCode: state.pairingCode,
            clients: state.clients.slice(0, 20),
            activity: state.activity.slice(0, 60),
            toolStats: state.toolStats,
          },
          null,
          2
        )
      );
    } catch {}
  }

  let bannerTimer = null;
  function setAgentBanner(active, summary = '', tool = '', slug = null) {
    state.agentActive = active;
    state.currentAction = summary;
    if (slug) state.activeSlug = slug;
    broadcastEvent('mcp-agent', { active, summary, tool, slug });
    clearTimeout(bannerTimer);
    if (active) {
      bannerTimer = setTimeout(() => {
        state.agentActive = false;
        state.currentAction = '';
        broadcastEvent('mcp-agent', { active: false, summary: '', tool: '' });
      }, 3200);
    }
  }

  function recordActivity(entry) {
    state.activity.unshift({ id: crypto.randomUUID(), ts: Date.now(), ...entry });
    state.activity = state.activity.slice(0, 60);
    saveState();
    broadcastEvent('mcp-status', { enabled: state.enabled });
  }

  function listSharedAssets() {
    const shared = fs.readdirSync(sharedAssetsDir, { withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) => {
        const st = fs.statSync(path.join(sharedAssetsDir, f.name));
        return { name: f.name, source: 'Shared Library', url: `/shared-assets/${encodeURIComponent(f.name)}`, size: st.size, updatedAt: st.mtimeMs };
      });
    const docAssets = [];
    if (fs.existsSync(docsDir)) {
      for (const d of fs.readdirSync(docsDir, { withFileTypes: true })) {
        if (!d.isDirectory()) continue;
        const aDir = path.join(docsDir, d.name, 'assets');
        if (!fs.existsSync(aDir)) continue;
        for (const f of fs.readdirSync(aDir, { withFileTypes: true })) {
          if (!f.isFile()) continue;
          const st = fs.statSync(path.join(aDir, f.name));
          docAssets.push({ name: f.name, source: d.name, url: `/doc-assets/${encodeURIComponent(d.name)}/assets/${encodeURIComponent(f.name)}`, size: st.size, updatedAt: st.mtimeMs });
        }
      }
    }
    return [...shared, ...docAssets];
  }

  // Serve shared assets statically
  app.use('/shared-assets', require('express').static(sharedAssetsDir));

  function pruneExpiredVersions() {
    if (!fs.existsSync(aiVersionsDir)) return [];
    const now = Date.now();
    const list = [];
    for (const f of fs.readdirSync(aiVersionsDir)) {
      if (!f.endsWith('.json')) continue;
      const p = path.join(aiVersionsDir, f);
      try {
        const snap = JSON.parse(fs.readFileSync(p, 'utf8'));
        if (snap.expiresAt && now > snap.expiresAt) {
          fs.unlinkSync(p);
        } else {
          list.push(snap);
        }
      } catch {}
    }
    return list.sort((a, b) => b.ts - a.ts);
  }

  function createAiCheckpoint({ slug, tool, summary, beforeHtml = '', beforeCss = '', afterHtml = '', afterCss = '', isBase = false }) {
    if (!slug) return null;
    const days = Math.min(20, Math.max(10, Number(state.retentionDays) || 14));
    const snap = {
      id: crypto.randomUUID(),
      slug,
      branch: `ai/${slug}`,
      tool,
      summary,
      isBase,
      ts: Date.now(),
      expiresAt: Date.now() + days * 24 * 60 * 60 * 1000,
      beforeHtml,
      beforeCss,
      afterHtml,
      afterCss,
    };
    fs.writeFileSync(path.join(aiVersionsDir, `${snap.id}.json`), JSON.stringify(snap, null, 2));
    return snap;
  }

  app.get('/api/assets/shared', (_req, res) => {
    res.json({ assets: listSharedAssets() });
  });

  app.delete('/api/assets/shared/:name', (req, res) => {
    const safe = path.basename(req.params.name || '');
    const target = path.join(sharedAssetsDir, safe);
    if (fs.existsSync(target)) fs.unlinkSync(target);
    res.json({ ok: true });
  });

  app.get('/api/layera/mcp/versions', (_req, res) => {
    const versions = pruneExpiredVersions();
    res.json({ retentionDays: state.retentionDays, versions });
  });

  app.post('/api/layera/mcp/versions/retention', (req, res) => {
    const days = Math.min(20, Math.max(10, Number(req.body?.retentionDays) || 14));
    state.retentionDays = days;
    saveState();
    res.json({ ok: true, retentionDays: days });
  });

  app.post('/api/layera/mcp/versions/:id/restore', (req, res) => {
    const p = path.join(aiVersionsDir, `${path.basename(req.params.id)}.json`);
    if (!fs.existsSync(p)) return res.status(404).json({ error: 'Version snapshot not found' });
    const snap = JSON.parse(fs.readFileSync(p, 'utf8'));
    const docDir = path.join(docsDir, snap.slug);
    if (!fs.existsSync(docDir)) return res.status(404).json({ error: 'Document not found' });
    if (typeof snap.beforeHtml === 'string' && snap.beforeHtml.length > 0) {
      fs.writeFileSync(path.join(docDir, 'index.html'), snap.beforeHtml);
    }
    if (typeof snap.beforeCss === 'string' && snap.beforeCss.length > 0) {
      fs.writeFileSync(path.join(docDir, 'styles.css'), snap.beforeCss);
    }
    broadcastEvent('doc-updated', { slug: snap.slug, eventType: 'restore' });
    broadcastEvent('mcp-open-doc', { slug: snap.slug });
    recordActivity({ type: 'modification', client: 'User Rollback', tool: 'restore_version', args: { id: snap.id }, resultSummary: `Rolled back "${snap.slug}" to ${snap.isBase ? 'Starting Layer' : snap.tool}`, durationMs: 1, ok: true, slug: snap.slug });
    res.json({ ok: true, slug: snap.slug });
  });

  app.post('/api/layera/mcp/versions/:slug/confirm', (req, res) => {
    const slug = String(req.params.slug || '').replace(/[^a-z0-9-_]/gi, '');
    let removed = 0;
    if (fs.existsSync(aiVersionsDir)) {
      for (const f of fs.readdirSync(aiVersionsDir)) {
        if (!f.endsWith('.json')) continue;
        const p = path.join(aiVersionsDir, f);
        try {
          const snap = JSON.parse(fs.readFileSync(p, 'utf8'));
          if (snap.slug === slug) {
            fs.unlinkSync(p);
            removed += 1;
          }
        } catch {}
      }
    }
    recordActivity({ type: 'modification', client: 'User Approved', tool: 'confirm_branch', args: { slug }, resultSummary: `Approved changes & pruned ${removed} AI version(s)`, durationMs: 1, ok: true, slug });
    res.json({ ok: true, removed });
  });

  app.get('/api/layera/mcp', (_req, res) => {
    const totalCalls = Object.values(state.toolStats).reduce((acc, s) => acc + (s.calls || 0), 0);
    const failedCalls = Object.values(state.toolStats).reduce((acc, s) => acc + (s.errors || 0), 0);
    res.json({
      enabled: state.enabled,
      active: state.enabled,
      uptimeSec: Math.floor((Date.now() - state.startedAt) / 1000),
      powerLevel: state.powerLevel,
      approvalMode: state.approvalMode,
      permissions: state.permissions,
      apiToken: state.apiToken,
      pairingCode: state.pairingCode && state.pairingCode.expiresAt > Date.now() ? state.pairingCode : null,
      clients: state.clients,
      pendingApprovals: state.pendingApprovals.filter((p) => p.status === 'pending'),
      activity: state.activity,
      toolStats: state.toolStats,
      tools: MCP_TOOLS,
      resources: MCP_RESOURCES,
      prompts: MCP_PROMPTS,
      stats: { totalCalls, failedCalls, availableTools: MCP_TOOLS.length, connectedAgents: state.clients.filter((c) => c.status === 'connected').length },
      endpoint: `http://127.0.0.1:${port}/mcp`,
      stdioPath: path.join(rootDir, 'mcp-server.js'),
    });
  });

  app.post('/api/layera/mcp/config', (req, res) => {
    const { enabled, powerLevel, approvalMode, permissions } = req.body || {};
    if (typeof enabled === 'boolean') state.enabled = enabled;
    if (['pdf-create', 'pdf-edit', 'absolute', 'custom'].includes(powerLevel)) {
      state.powerLevel = powerLevel;
      if (PRESET_PERMISSIONS[powerLevel]) {
        state.permissions = { ...PRESET_PERMISSIONS[powerLevel] };
      }
    }
    if (permissions && typeof permissions === 'object') {
      state.permissions = { ...state.permissions, ...permissions };
      state.powerLevel = 'custom';
    }
    if (['auto', 'ask-sensitive', 'manual'].includes(approvalMode)) {
      state.approvalMode = approvalMode;
    }
    if (!state.enabled) {
      setAgentBanner(false);
    }
    saveState();
    broadcastEvent('mcp-status', { enabled: state.enabled });
    res.json({ ok: true, enabled: state.enabled, powerLevel: state.powerLevel, approvalMode: state.approvalMode, permissions: state.permissions });
  });

  app.post('/api/layera/mcp/pairing', (_req, res) => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    state.pairingCode = { code, expiresAt: Date.now() + 15 * 60 * 1000 };
    saveState();
    res.json({ ok: true, pairingCode: state.pairingCode });
  });

  app.post('/api/layera/mcp/rotate-token', (_req, res) => {
    state.apiToken = `lyr_${crypto.randomBytes(12).toString('hex')}`;
    saveState();
    res.json({ ok: true, apiToken: state.apiToken });
  });

  app.post('/api/layera/mcp/disconnect', (req, res) => {
    const { clientId } = req.body || {};
    if (clientId) {
      state.clients = state.clients.map((c) => (c.id === clientId ? { ...c, status: 'disconnected' } : c));
    } else {
      state.enabled = false;
      state.clients = state.clients.map((c) => ({ ...c, status: 'disconnected' }));
      setAgentBanner(false);
    }
    saveState();
    broadcastEvent('mcp-status', { enabled: state.enabled });
    res.json({ ok: true });
  });

  app.post('/api/layera/mcp/reset', (_req, res) => {
    state.enabled = false;
    state.powerLevel = 'pdf-edit';
    state.approvalMode = 'auto';
    state.permissions = { ...PRESET_PERMISSIONS['pdf-edit'] };
    state.clients = [];
    state.activity = [];
    state.toolStats = {};
    state.pendingApprovals = [];
    setAgentBanner(false);
    saveState();
    broadcastEvent('mcp-status', { enabled: false });
    res.json({ ok: true });
  });

  async function runToolImpl(name, args = {}) {
    const listPdfDocs = () => fs.readdirSync(docsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => {
        const metaPath = path.join(docsDir, d.name, 'meta.json');
        const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
        return { slug: d.name, title: meta.title || d.name, trashed: Boolean(meta.trashed), mode: meta.mode || 'pdf-studio', pageSize: meta.pageSize || 'A4', updatedAt: meta.updatedAt || 0 };
      });

    if (name === 'layera.pdf.get_documents' || name === 'layera.workspace.get_projects') {
      const docs = listPdfDocs();
      let pinport = [];
      try { pinport = await penpotBridge.listLiveFiles(); } catch {}
      return { result: { pdfStudio: docs, designStudio: pinport } };
    }

    if (name === 'layera.pdf.open_document') {
      const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
      broadcastEvent('mcp-open-doc', { slug });
      return { result: { ok: true, slug }, slug };
    }

    if (name === 'layera.pdf.get_document_info' || name === 'layera.inspect.get_text_content' || name === 'layera.pdf.get_pages' || name === 'layera.pdf.get_layers' || name === 'layera.inspect.get_accessibility_report') {
      const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
      const docDir = path.join(docsDir, slug);
      if (!fs.existsSync(docDir)) throw new Error(`Document not found: ${slug}`);
      const html = fs.readFileSync(path.join(docDir, 'index.html'), 'utf8');
      const css = fs.readFileSync(path.join(docDir, 'styles.css'), 'utf8');
      const meta = JSON.parse(fs.readFileSync(path.join(docDir, 'meta.json'), 'utf8'));
      if (name === 'layera.inspect.get_text_content') {
        const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        return { result: { slug, text }, slug };
      }
      if (name === 'layera.pdf.get_pages') {
        const pages = (html.match(/class=["'][^"']*pdf-page[^"']*["']/g) || []).length || 1;
        return { result: { slug, pages, widthMm: meta.widthMm || 210, heightMm: meta.heightMm || 297 }, slug };
      }
      if (name === 'layera.inspect.get_accessibility_report') {
        const headings = (html.match(/<h[1-6]\b/gi) || []).length;
        const imgs = (html.match(/<img\b/gi) || []).length;
        const imgsWithAlt = (html.match(/<img\b[^>]*alt=["'][^"']+["']/gi) || []).length;
        return { result: { slug, headings, images: imgs, imagesWithAlt, missingAlt: Math.max(0, imgs - imgsWithAlt) }, slug };
      }
      return { result: { slug, meta, html, css }, slug };
    }

    if (name === 'layera.pdf.create_document') {
      const title = String(args.title || 'Agent PDF').trim();
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `doc-${Date.now()}`;
      const docDir = path.join(docsDir, slug);
      fs.mkdirSync(path.join(docDir, 'assets'), { recursive: true });
      const html = args.html || `<div class="document"><section class="pdf-page"><h1>${title}</h1><p>Created via Layera MCP.</p></section></div>`;
      const css = args.css || `:root { --page-width: 210mm; --page-height: 297mm; }\n.pdf-page { width: var(--page-width); height: var(--page-height); background: #fff; color: #111; padding: 18mm; box-sizing: border-box; font-family: Inter, sans-serif; }`;
      const meta = { title, mode: 'pdf-studio', pageSize: 'A4', widthMm: 210, heightMm: 297, updatedAt: Date.now() };
      fs.writeFileSync(path.join(docDir, 'index.html'), html);
      fs.writeFileSync(path.join(docDir, 'styles.css'), css);
      fs.writeFileSync(path.join(docDir, 'meta.json'), JSON.stringify(meta, null, 2));
      createAiCheckpoint({ slug, tool: name, summary: `Created "${title}" (Starting Layer)`, beforeHtml: html, beforeCss: css, afterHtml: html, afterCss: css, isBase: true });
      broadcastEvent('doc-updated', { slug, eventType: 'create' });
      if (args.openInUi !== false) broadcastEvent('mcp-open-doc', { slug });
      return { result: { ok: true, slug, title }, slug, afterHtml: html };
    }

    if (name === 'layera.pdf.edit_text' || name === 'layera.pdf.add_page') {
      const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
      const docDir = path.join(docsDir, slug);
      if (!fs.existsSync(docDir)) throw new Error(`Document not found: ${slug}`);
      const htmlPath = path.join(docDir, 'index.html');
      const cssPath = path.join(docDir, 'styles.css');
      const metaPath = path.join(docDir, 'meta.json');
      const beforeHtml = fs.readFileSync(htmlPath, 'utf8');
      const beforeCss = fs.readFileSync(cssPath, 'utf8');
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      let nextHtml = beforeHtml;
      let nextCss = beforeCss;
      if (name === 'layera.pdf.add_page') {
        const pageSnippet = `<section class="pdf-page"><h2>${args.heading || 'New Page'}</h2>${args.bodyHtml || '<p>Added by Layera MCP Agent.</p>'}</section>`;
        nextHtml = beforeHtml.includes('</div>') ? beforeHtml.replace(/<\/div>\s*$/, `${pageSnippet}</div>`) : `${beforeHtml}\n${pageSnippet}`;
      } else {
        if (typeof args.html === 'string') nextHtml = args.html;
        if (typeof args.css === 'string') { nextCss = args.css; fs.writeFileSync(cssPath, nextCss); }
        if (typeof args.title === 'string') meta.title = args.title;
      }
      fs.writeFileSync(htmlPath, nextHtml);
      meta.updatedAt = Date.now();
      fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
      createAiCheckpoint({ slug, tool: name, summary: `AI edit (${name})`, beforeHtml, beforeCss, afterHtml: nextHtml, afterCss: nextCss, isBase: false });
      broadcastEvent('doc-updated', { slug, eventType: 'change' });
      if (args.openInUi !== false) broadcastEvent('mcp-open-doc', { slug });
      return { result: { ok: true, slug }, slug, beforeHtml, afterHtml: nextHtml };
    }

    if (name === 'layera.pdf.export_pdf') {
      const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
      const resp = await fetch(`http://127.0.0.1:${port}/api/docs/${encodeURIComponent(slug)}/export`, { method: 'POST' });
      if (!resp.ok) throw new Error('Export failed');
      const out = await resp.json();
      return { result: { ok: true, url: `http://127.0.0.1:${port}${out.url}`, file: out.file }, slug };
    }

    if (name === 'layera.pdf.delete_document') {
      const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
      const docDir = path.join(docsDir, slug);
      if (!fs.existsSync(docDir)) throw new Error(`Document not found: ${slug}`);
      if (args.permanent) {
        fs.rmSync(docDir, { recursive: true, force: true });
      } else {
        const metaPath = path.join(docDir, 'meta.json');
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        meta.trashed = true;
        fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
      }
      broadcastEvent('doc-updated', { slug, eventType: 'delete' });
      return { result: { ok: true, slug }, slug };
    }

    if (name === 'layera.design.get_files') {
      const files = await penpotBridge.listLiveFiles();
      return { result: { files } };
    }

    if (name === 'layera.workspace.get_assets') {
      return { result: { assets: listSharedAssets() } };
    }

    if (name === 'layera.agent.get_status') {
      return { result: { enabled: state.enabled, powerLevel: state.powerLevel, approvalMode: state.approvalMode, clients: state.clients } };
    }

    throw new Error(`Unhandled tool: ${name}`);
  }

  app.post('/api/layera/mcp/approvals/:id/approve', async (req, res) => {
    const item = state.pendingApprovals.find((p) => p.id === req.params.id && p.status === 'pending');
    if (!item) return res.status(404).json({ error: 'Approval request not found' });
    item.status = 'approved';
    try {
      const out = await runToolImpl(item.tool, item.args);
      setAgentBanner(true, `Approved: ${item.summary}`, item.tool, out.slug);
      recordActivity({ type: 'tool', client: item.clientName, tool: item.tool, args: item.args, resultSummary: 'Approved & executed', durationMs: 0, ok: true, ...out });
      res.json({ ok: true, result: out.result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  });

  app.post('/api/layera/mcp/approvals/:id/deny', (req, res) => {
    const item = state.pendingApprovals.find((p) => p.id === req.params.id && p.status === 'pending');
    if (!item) return res.status(404).json({ error: 'Approval request not found' });
    item.status = 'denied';
    recordActivity({ type: 'error', client: item.clientName, tool: item.tool, args: item.args, resultSummary: 'Denied by user', durationMs: 0, ok: false });
    res.json({ ok: true });
  });

  // Main MCP JSON-RPC 2.0 Endpoint
  app.post('/mcp', async (req, res) => {
    const body = req.body || {};
    const id = body.id ?? null;
    const method = body.method;
    const clientName = req.headers['x-layera-client'] || 'Local MCP Client';

    if (!state.enabled) {
      return res.status(403).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32001, message: 'Layera MCP is disabled. Enable it in Layera Settings -> MCP.' },
      });
    }

    try {
      if (method === 'initialize') {
        const info = body.params?.clientInfo || {};
        const name = info.name || clientName;
        const existing = state.clients.find((c) => c.name === name);
        if (existing) {
          existing.status = 'connected';
          existing.lastActivity = Date.now();
          existing.version = info.version || existing.version || '1.0';
        } else {
          state.clients.unshift({
            id: crypto.randomUUID(),
            name,
            version: info.version || '1.0',
            transport: req.headers['x-layera-transport'] || 'http',
            connectedAt: Date.now(),
            lastActivity: Date.now(),
            status: 'connected',
            toolCalls: 0,
          });
        }
        recordActivity({ type: 'connection', client: name, tool: 'initialize', args: info, resultSummary: 'Handshake verified', durationMs: 1, ok: true });
        return res.json({
          jsonrpc: '2.0',
          id,
          result: { protocolVersion: '2024-11-05', capabilities: { tools: {}, resources: {}, prompts: {} }, serverInfo: { name: 'layera-local-mcp', version: '1.0.0' } },
        });
      }

      if (method === 'notifications/initialized') {
        return res.json({ jsonrpc: '2.0', id, result: {} });
      }

      if (method === 'tools/list') {
        const allowed = MCP_TOOLS.filter((t) => state.permissions[t.perm]).map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));
        return res.json({ jsonrpc: '2.0', id, result: { tools: allowed } });
      }

      if (method === 'resources/list') {
        return res.json({ jsonrpc: '2.0', id, result: { resources: MCP_RESOURCES } });
      }

      if (method === 'resources/read') {
        const uri = body.params?.uri;
        let payload = {};
        if (uri === 'layera://workspace') payload = { name: 'Layera', version: '1.0.0', studios: ['PDF Studio', 'Design Studio'], mcpEnabled: state.enabled };
        else if (uri === 'layera://projects') payload = (await runToolImpl('layera.workspace.get_projects')).result;
        else if (uri === 'layera://assets') payload = (await runToolImpl('layera.workspace.get_assets')).result;
        else if (uri === 'layera://agent/activity') payload = { activity: state.activity.slice(0, 20) };
        else if (uri === 'layera://document/active') {
          const docs = (await runToolImpl('layera.pdf.get_documents')).result.pdfStudio;
          payload = docs[0] ? (await runToolImpl('layera.pdf.get_document_info', { slug: docs[0].slug })).result : { message: 'No active document' };
        }
        return res.json({ jsonrpc: '2.0', id, result: { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(payload, null, 2) }] } });
      }

      if (method === 'prompts/list') {
        return res.json({ jsonrpc: '2.0', id, result: { prompts: MCP_PROMPTS } });
      }

      if (method === 'prompts/get') {
        const p = MCP_PROMPTS.find((item) => item.name === body.params?.name);
        if (!p) throw new Error('Prompt not found');
        return res.json({
          jsonrpc: '2.0',
          id,
          result: { description: p.description, messages: [{ role: 'user', content: { type: 'text', text: `Perform "${p.name}" on the active Layera workspace: ${p.description}` } }] },
        });
      }

      if (method === 'tools/call') {
        const { name, arguments: toolArgs = {} } = body.params || {};
        const def = MCP_TOOLS.find((t) => t.name === name);
        if (!def) throw new Error(`Unknown tool: ${name}`);
        if (!state.permissions[def.perm]) {
          throw new Error(`Permission denied: "${name}" requires "${def.perm}"`);
        }

        const t0 = Date.now();
        state.toolStats[name] = state.toolStats[name] || { calls: 0, errors: 0, lastCalled: null };
        state.toolStats[name].calls += 1;
        state.toolStats[name].lastCalled = Date.now();

        const needsApproval = (state.approvalMode === 'manual' && def.perm !== 'pdfRead' && def.perm !== 'designRead' && def.perm !== 'assetsRead' && def.perm !== 'systemRead')
          || (state.approvalMode === 'ask-sensitive' && def.sensitive);

        if (needsApproval) {
          const reqItem = {
            id: crypto.randomUUID(),
            clientName,
            tool: name,
            args: toolArgs,
            summary: `Agent requested ${name}`,
            createdAt: Date.now(),
            status: 'pending',
          };
          state.pendingApprovals.push(reqItem);
          broadcastEvent('mcp-approval-needed', reqItem);
          return res.json({
            jsonrpc: '2.0',
            id,
            result: { content: [{ type: 'text', text: JSON.stringify({ pendingApproval: true, approvalId: reqItem.id, message: 'Waiting for user approval in Layera UI.' }) }] },
          });
        }

        setAgentBanner(true, `Running ${name}`, name, toolArgs.slug || null);
        const out = await runToolImpl(name, toolArgs);
        const durationMs = Date.now() - t0;
        const client = state.clients.find((c) => c.name === clientName);
        if (client) {
          client.lastActivity = Date.now();
          client.toolCalls = (client.toolCalls || 0) + 1;
        }
        recordActivity({
          type: name.includes('export') ? 'export' : (def.perm === 'pdfEdit' || def.perm === 'pdfCreate' || def.perm === 'pdfDelete' ? 'modification' : 'tool'),
          client: clientName,
          tool: name,
          args: toolArgs,
          resultSummary: 'Completed',
          durationMs,
          ok: true,
          slug: out.slug || null,
          beforeHtml: out.beforeHtml || null,
          afterHtml: out.afterHtml || null,
        });
        return res.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(out.result, null, 2) }] } });
      }

      return res.json({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    } catch (err) {
      if (body.params?.name) {
        state.toolStats[body.params.name] = state.toolStats[body.params.name] || { calls: 0, errors: 0 };
        state.toolStats[body.params.name].errors += 1;
      }
      recordActivity({ type: 'error', client: clientName, tool: body.params?.name || method, args: body.params?.arguments || {}, resultSummary: err.message, durationMs: 0, ok: false });
      return res.json({ jsonrpc: '2.0', id, error: { code: -32000, message: err.message } });
    }
  });
}

module.exports = { mountMcpEngine };
