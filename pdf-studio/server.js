const express = require('express');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const multer = require('multer');
const chokidar = require('chokidar');
const puppeteer = require('puppeteer-core');
const { createProxyMiddleware, responseInterceptor } = require('http-proxy-middleware');
const createPenpotBridge = require('./penpot-bridge');

const app = express();
const PORT = process.env.PORT || 4180;

const ROOT_DIR = __dirname;
const WORKSPACE_ROOT = path.resolve(ROOT_DIR, '..');
const DOCS_DIR = path.join(ROOT_DIR, 'documents');
const EXPORTS_DIR = path.join(ROOT_DIR, 'exports');
const UPLOADS_DIR = path.join(ROOT_DIR, '.uploads');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const penpotBridge = createPenpotBridge(path.join(ROOT_DIR, 'penpot-stack'));

for (const dir of [DOCS_DIR, EXPORTS_DIR, UPLOADS_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Redirect /pinport (exact) -> /pinport/ so Penpot relative assets resolve cleanly
app.use((req, res, next) => (req.originalUrl === '/pinport' ? res.redirect(301, '/pinport/') : next()));

// Auto-authenticate /pinport/* requests so users never hit Penpot's login/auth page
app.use('/pinport', async (req, res, next) => {
  try {
    const cookieHeader = req.headers.cookie || '';
    if (!cookieHeader.includes('auth-token=')) {
      const { cookie } = await penpotBridge.ensureLocalUserAndLogin();
      if (cookie) {
        res.setHeader('Set-Cookie', `${cookie}; Path=/; SameSite=Lax`);
        req.headers.cookie = cookieHeader ? `${cookieHeader}; ${cookie}` : cookie;
      }
    }
  } catch (err) {
    console.warn('Penpot auto-auth warning:', err.message);
  }
  next();
});

// Reverse proxy /pinport/* BEFORE body parsers so Penpot RPC/upload streams pass through intact
const penpotProxy = createProxyMiddleware({
  target: 'http://127.0.0.1:9001',
  changeOrigin: true,
  ws: true,
  pathRewrite: { '^/pinport': '' },
  selfHandleResponse: true,
  on: {
    proxyRes: responseInterceptor(async (responseBuffer, proxyRes, req, res) => {
      const ct = proxyRes.headers['content-type'] || '';
      if (ct.includes('text/html') && (req.url === '/' || req.url.startsWith('/?'))) {
        let html = responseBuffer.toString('utf8');
        html = html.replace('<title>Penpot | Full-stack design</title>', '<title>Pinport | Full-stack design</title>');
        html = html.replace('</body>', '<script src="/pinport-brand.js?v=5" defer></script></body>');
        return html;
      }
      return responseBuffer;
    }),
  },
});
app.use('/pinport', penpotProxy);

app.use(express.json({ limit: '25mb' }));
app.use(express.static(PUBLIC_DIR, {
  etag: false,
  maxAge: 0,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-store');
  },
}));
app.use('/exports', express.static(EXPORTS_DIR));
app.use('/doc-assets', express.static(DOCS_DIR));

const upload = multer({ dest: UPLOADS_DIR });

function slugify(name) {
  return (
    String(name || 'untitled')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'untitled'
  );
}

function uniqueSlug(base) {
  let slug = slugify(base);
  let i = 2;
  while (fs.existsSync(path.join(DOCS_DIR, slug))) {
    slug = `${slugify(base)}-${i++}`;
  }
  return slug;
}

function getDocDir(slug) {
  const safe = path.basename(slug);
  return path.join(DOCS_DIR, safe);
}

function readDoc(slug) {
  const dir = getDocDir(slug);
  if (!fs.existsSync(dir)) return null;
  const htmlPath = path.join(dir, 'index.html');
  const cssPath = path.join(dir, 'styles.css');
  const metaPath = path.join(dir, 'meta.json');
  const assetsDir = path.join(dir, 'assets');

  const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';
  const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';
  let meta = { title: slug, pageSize: 'A4', widthMm: 210, heightMm: 297 };
  if (fs.existsSync(metaPath)) {
    try {
      meta = { ...meta, ...JSON.parse(fs.readFileSync(metaPath, 'utf8')) };
    } catch {}
  }
  const assets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  return { slug, html, css, meta, assets };
}

// Track recent self-writes so chokidar doesn't echo our own saves
const recentSelfWrites = new Map();
function markSelfWrite(slug) {
  recentSelfWrites.set(slug, Date.now());
}

// SSE clients for live sync
const sseClients = new Set();
function broadcastEvent(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    res.write(payload);
  }
}

const watcher = chokidar.watch(DOCS_DIR, {
  ignoreInitial: true,
  depth: 2,
});

watcher.on('all', (eventType, filePath) => {
  const rel = path.relative(DOCS_DIR, filePath);
  const slug = rel.split(path.sep)[0];
  if (!slug) return;
  const lastWrite = recentSelfWrites.get(slug) || 0;
  if (Date.now() - lastWrite < 1200) return;
  broadcastEvent('doc-updated', { slug, eventType, file: rel });
});

app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
  sseClients.add(res);
  req.on('close', () => sseClients.delete(res));
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, docsDir: DOCS_DIR, exportsDir: EXPORTS_DIR });
});

app.get('/api/workspace-pdfs', (_req, res) => {
  try {
    const entries = fs.readdirSync(WORKSPACE_ROOT, { withFileTypes: true });
    const pdfs = entries
      .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.pdf'))
      .map((e) => {
        const fullPath = path.join(WORKSPACE_ROOT, e.name);
        const stat = fs.statSync(fullPath);
        return { name: e.name, path: fullPath, size: stat.size, mtime: stat.mtimeMs };
      });
    res.json({ pdfs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/docs', (_req, res) => {
  const entries = fs.readdirSync(DOCS_DIR, { withFileTypes: true });
  const docs = entries
    .filter((e) => e.isDirectory())
    .map((e) => {
      const doc = readDoc(e.name);
      const stat = fs.statSync(path.join(DOCS_DIR, e.name));
      return {
        slug: e.name,
        title: doc?.meta?.title || e.name,
        pageSize: doc?.meta?.pageSize || 'A4',
        mode: doc?.meta?.mode || 'pdf-studio',
        starred: Boolean(doc?.meta?.starred),
        trashed: Boolean(doc?.meta?.trashed),
        pages: doc?.meta?.pages || 1,
        updatedAt: doc?.meta?.updatedAt || stat.mtimeMs,
        sourcePdf: doc?.meta?.sourcePdf || null,
      };
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);
  res.json({ docs });
});

app.get('/api/docs/:slug', (req, res) => {
  const doc = readDoc(req.params.slug);
  if (!doc) return res.status(404).json({ error: 'Document not found' });
  res.json(doc);
});

app.post('/api/docs', (req, res) => {
  const { title = 'Untitled Document', html, css, meta = {} } = req.body || {};
  const slug = uniqueSlug(title);
  const dir = getDocDir(slug);
  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });

  const defaultHtml =
    html ||
    `<div class="document" data-title="${title}">\n  <section class="pdf-page" data-page="1">\n    <h1>${title}</h1>\n    <p>Click any element on the canvas to edit text, resize fonts, change colors, or switch to the Code tab for full HTML/CSS control.</p>\n  </section>\n</div>\n`;

  const defaultCss =
    css ||
    `:root {\n  --page-width: 210mm;\n  --page-height: 297mm;\n  --page-margin: 18mm;\n  --accent: #2563eb;\n  --text-color: #1e293b;\n  --bg-page: #ffffff;\n  --font-sans: "Inter", "Segoe UI", system-ui, sans-serif;\n  --base-size: 11pt;\n}\n\n@page { size: A4; margin: 0; }\n* { box-sizing: border-box; }\nbody { margin: 0; font-family: var(--font-sans); font-size: var(--base-size); line-height: 1.55; color: var(--text-color); }\n.pdf-page { width: var(--page-width); min-height: var(--page-height); padding: var(--page-margin); background: var(--bg-page); page-break-after: always; }\n.pdf-page:last-child { page-break-after: auto; }\nh1 { margin: 0 0 12px 0; font-size: 24pt; color: #0f172a; }\np { margin: 0 0 10px 0; }\n`;

  const fullMeta = {
    title,
    pageSize: 'A4',
    widthMm: 210,
    heightMm: 297,
    updatedAt: Date.now(),
    ...meta,
  };

  markSelfWrite(slug);
  fs.writeFileSync(path.join(dir, 'index.html'), defaultHtml, 'utf8');
  fs.writeFileSync(path.join(dir, 'styles.css'), defaultCss, 'utf8');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(fullMeta, null, 2), 'utf8');

  res.status(201).json(readDoc(slug));
});

app.put('/api/docs/:slug', (req, res) => {
  const { slug } = req.params;
  const dir = getDocDir(slug);
  if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Document not found' });

  const existing = readDoc(slug);
  const { html, css, meta } = req.body || {};

  markSelfWrite(slug);
  if (typeof html === 'string') {
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  }
  if (typeof css === 'string') {
    fs.writeFileSync(path.join(dir, 'styles.css'), css, 'utf8');
  }
  const nextMeta = { ...existing.meta, ...(meta || {}), updatedAt: Date.now() };
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(nextMeta, null, 2), 'utf8');

  res.json(readDoc(slug));
});

app.post('/api/docs/:slug/trash', (req, res) => {
  const dir = getDocDir(req.params.slug);
  if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Document not found' });
  const existing = readDoc(req.params.slug);
  const nextMeta = { ...existing.meta, trashed: true, updatedAt: Date.now() };
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(nextMeta, null, 2), 'utf8');
  res.json({ ok: true });
});

app.post('/api/docs/:slug/restore', (req, res) => {
  const dir = getDocDir(req.params.slug);
  if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Document not found' });
  const existing = readDoc(req.params.slug);
  const nextMeta = { ...existing.meta, trashed: false, updatedAt: Date.now() };
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(nextMeta, null, 2), 'utf8');
  res.json({ ok: true });
});

app.delete('/api/docs/:slug', (req, res) => {
  const dir = getDocDir(req.params.slug);
  if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Document not found' });
  fs.rmSync(dir, { recursive: true, force: true });
  res.json({ ok: true });
});

app.post('/api/docs/:slug/assets', upload.single('file'), (req, res) => {
  const { slug } = req.params;
  const dir = getDocDir(slug);
  if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Document not found' });
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const assetsDir = path.join(dir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  const safeName = `${Date.now()}_${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const dest = path.join(assetsDir, safeName);
  fs.renameSync(req.file.path, dest);

  res.json({
    filename: safeName,
    relativePath: `assets/${safeName}`,
    url: `/doc-assets/${slug}/assets/${safeName}`,
  });
});

app.post('/api/import-pdf', upload.single('pdf'), (req, res) => {
  let pdfPath = req.file ? req.file.path : req.body?.workspacePath;
  const title =
    req.body?.title ||
    (req.file ? path.basename(req.file.originalname, '.pdf') : path.basename(String(pdfPath || 'imported'), '.pdf'));

  if (!pdfPath || !fs.existsSync(pdfPath)) {
    return res.status(400).json({ error: 'Valid PDF file or workspacePath is required' });
  }

  const slug = uniqueSlug(title);
  const outDir = getDocDir(slug);
  const venvPy = path.join(ROOT_DIR, '.venv', 'bin', 'python');
  const pythonBin = fs.existsSync(venvPy) ? venvPy : 'python3';
  const scriptPath = path.join(ROOT_DIR, 'scripts', 'import_pdf.py');

  markSelfWrite(slug);
  execFile(pythonBin, [scriptPath, pdfPath, outDir, '--title', title], (err, stdout, stderr) => {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    if (err) {
      return res.status(500).json({ error: stderr || err.message });
    }
    res.status(201).json(readDoc(slug));
  });
});

function findChromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

app.post('/api/docs/:slug/export', async (req, res) => {
  const { slug } = req.params;
  const doc = readDoc(slug);
  if (!doc) return res.status(404).json({ error: 'Document not found' });

  const chromePath = findChromePath();
  if (!chromePath) {
    return res.status(500).json({ error: 'Google Chrome / Chromium not found on system' });
  }

  const baseUrl = `http://127.0.0.1:${PORT}/doc-assets/${encodeURIComponent(slug)}/`;
  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <base href="${baseUrl}" />
  <style>${doc.css}</style>
</head>
<body>
${doc.html}
</body>
</html>`;

  const outFilename = `${slug}.pdf`;
  const outPath = path.join(EXPORTS_DIR, outFilename);

  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: chromePath,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });
    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: 'networkidle0' });
    await page.pdf({
      path: outPath,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });

    const stat = fs.statSync(outPath);
    res.json({
      ok: true,
      filename: outFilename,
      path: outPath,
      url: `/exports/${outFilename}?t=${Date.now()}`,
      size: stat.size,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (browser) await browser.close();
  }
});

const registerPinportRoutes = require('./pinport-routes');
registerPinportRoutes(app, { rootDir: ROOT_DIR, exportsDir: EXPORTS_DIR, uploadsDir: UPLOADS_DIR, port: PORT });

// Live Penpot files bridge for the Home Dashboard
app.get('/api/pinport/live-files', async (_req, res) => {
  try {
    const files = await penpotBridge.listLiveFiles();
    res.json({ files });
  } catch (err) {
    res.status(500).json({ error: err.message, files: [] });
  }
});

app.post('/api/pinport/live-files', async (req, res) => {
  try {
    const file = await penpotBridge.createLiveFile(req.body?.name || 'Untitled Pinport');
    res.status(201).json(file);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/layera/version', (_req, res) => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
  execFile('git', ['rev-parse', '--short', 'HEAD'], { cwd: WORKSPACE_ROOT }, (err, stdout) => {
    res.json({
      name: 'Layera',
      version: pkg.version || '1.0.0',
      commit: err ? 'local' : stdout.trim(),
    });
  });
});

app.get('/api/layera/check-update', (_req, res) => {
  execFile('git', ['fetch', 'origin', '--quiet'], { cwd: WORKSPACE_ROOT, timeout: 10000 }, (fetchErr) => {
    if (fetchErr) {
      return res.json({ ok: false, upToDate: true, error: 'Offline or remote unreachable' });
    }
    execFile('git', ['rev-list', '--count', 'HEAD..origin/feat/layera-desktop-updater'], { cwd: WORKSPACE_ROOT }, (err, stdout) => {
      let behind = err ? 0 : parseInt(stdout.trim(), 10) || 0;
      if (behind > 0) {
        return res.json({ ok: true, upToDate: false, behindCount: behind, branch: 'feat/layera-desktop-updater' });
      }
      execFile('git', ['rev-list', '--count', 'HEAD..origin/main'], { cwd: WORKSPACE_ROOT }, (err2, stdout2) => {
        behind = err2 ? 0 : parseInt(stdout2.trim(), 10) || 0;
        res.json({ ok: true, upToDate: behind === 0, behindCount: behind, branch: 'main' });
      });
    });
  });
});

app.post('/api/layera/apply-update', (_req, res) => {
  execFile('git', ['pull', '--ff-only', 'origin', 'feat/layera-desktop-updater'], { cwd: WORKSPACE_ROOT, timeout: 20000 }, (err, stdout, stderr) => {
    if (err) {
      return execFile('git', ['pull', '--ff-only', 'origin', 'main'], { cwd: WORKSPACE_ROOT, timeout: 20000 }, (err2, stdout2, stderr2) => {
        if (err2) {
          return res.status(500).json({ ok: false, error: stderr2 || stderr || err2.message });
        }
        res.json({ ok: true, updated: !stdout2.includes('Already up to date'), log: stdout2.trim() });
      });
    }
    res.json({ ok: true, updated: !stdout.includes('Already up to date'), log: stdout.trim() });
  });
});

app.get('/api/layera/download/:os', (req, res) => {
  const osName = String(req.params.os || '').toLowerCase();
  const debPkg = path.join(WORKSPACE_ROOT, 'layera-desktop', 'dist', 'layera_1.0.0_amd64.deb');
  const rustBin = path.join(WORKSPACE_ROOT, 'layera-desktop', 'target', 'release', 'layera');
  if (osName === 'linux' && fs.existsSync(debPkg)) {
    return res.download(debPkg, 'layera_1.0.0_amd64.deb');
  }
  if (osName === 'linux' && fs.existsSync(rustBin)) {
    return res.download(rustBin, 'layera-linux-x86_64');
  }
  if (osName === 'windows') {
    res.setHeader('Content-Disposition', 'attachment; filename="install-layera-windows.bat"');
    res.setHeader('Content-Type', 'text/plain');
    return res.send('@echo off\r\necho Starting Layera...\r\nstart "" "http://127.0.0.1:4180"\r\n');
  }
  if (osName === 'macos') {
    res.setHeader('Content-Disposition', 'attachment; filename="install-layera-macos.command"');
    res.setHeader('Content-Type', 'text/plain');
    return res.send('#!/bin/bash\nopen "http://127.0.0.1:4180"\n');
  }
  res.status(404).json({ error: 'Installer not found' });
});

// --- Local Layera MCP (Model Context Protocol) Engine ---
const MCP_CONFIG_PATH = path.join(ROOT_DIR, '.mcp-config.json');
let mcpState = {
  enabled: false,
  powerLevel: 'pdf-edit', // 'pdf-create' | 'pdf-edit' | 'absolute'
  expiresAt: null,
  agentActive: false,
  currentAction: '',
  logs: [],
};
try {
  if (fs.existsSync(MCP_CONFIG_PATH)) {
    const saved = JSON.parse(fs.readFileSync(MCP_CONFIG_PATH, 'utf8'));
    mcpState = { ...mcpState, ...saved, agentActive: false, currentAction: '' };
  }
} catch {}

function saveMcpConfig() {
  try {
    fs.writeFileSync(
      MCP_CONFIG_PATH,
      JSON.stringify(
        {
          enabled: mcpState.enabled,
          powerLevel: mcpState.powerLevel,
          expiresAt: mcpState.expiresAt,
          logs: mcpState.logs.slice(0, 40),
        },
        null,
        2
      )
    );
  } catch {}
}

function isMcpActive() {
  if (!mcpState.enabled) return false;
  if (mcpState.expiresAt && Date.now() > mcpState.expiresAt) {
    mcpState.enabled = false;
    mcpState.agentActive = false;
    mcpState.currentAction = '';
    saveMcpConfig();
    broadcastEvent('mcp-status', { active: false, ...mcpState });
    return false;
  }
  return true;
}

let mcpAgentTimer = null;
function notifyAgentActivity(tool, summary, slug = null) {
  mcpState.agentActive = true;
  mcpState.currentAction = summary;
  mcpState.logs.unshift({ ts: Date.now(), tool, summary, ok: true });
  mcpState.logs = mcpState.logs.slice(0, 40);
  saveMcpConfig();
  broadcastEvent('mcp-agent', { active: true, tool, summary, slug });
  clearTimeout(mcpAgentTimer);
  mcpAgentTimer = setTimeout(() => {
    mcpState.agentActive = false;
    mcpState.currentAction = '';
    broadcastEvent('mcp-agent', { active: false, tool: '', summary: '' });
  }, 3200);
}

const MCP_TOOLS = [
  {
    name: 'layera_list_documents',
    description: 'List all PDF Studio and Pinport documents in Layera.',
    inputSchema: { type: 'object', properties: {} },
    minPower: 'pdf-create',
  },
  {
    name: 'layera_get_document',
    description: 'Read a PDF Studio document HTML, CSS, and metadata by slug.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
    minPower: 'pdf-create',
  },
  {
    name: 'layera_create_document',
    description: 'Create a new PDF Studio document with HTML and CSS.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        html: { type: 'string' },
        css: { type: 'string' },
        openInUi: { type: 'boolean' },
      },
      required: ['title'],
    },
    minPower: 'pdf-create',
  },
  {
    name: 'layera_edit_document',
    description: 'Edit an existing PDF Studio document (HTML, CSS, title, or page dimensions).',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string' },
        title: { type: 'string' },
        html: { type: 'string' },
        css: { type: 'string' },
        openInUi: { type: 'boolean' },
      },
      required: ['slug'],
    },
    minPower: 'pdf-edit',
  },
  {
    name: 'layera_open_in_ui',
    description: 'Open a PDF Studio document live in the Layera UI.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
    minPower: 'pdf-create',
  },
  {
    name: 'layera_export_pdf',
    description: 'Export a PDF Studio document to a high-quality PDF file.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
    minPower: 'pdf-create',
  },
  {
    name: 'layera_delete_document',
    description: 'Move to Trash or permanently delete a PDF Studio document (Absolute Power only).',
    inputSchema: {
      type: 'object',
      properties: { slug: { type: 'string' }, permanent: { type: 'boolean' } },
      required: ['slug'],
    },
    minPower: 'absolute',
  },
];

const POWER_RANK = { 'pdf-create': 1, 'pdf-edit': 2, absolute: 3 };

function hasPower(required) {
  return (POWER_RANK[mcpState.powerLevel] || 0) >= (POWER_RANK[required] || 99);
}

app.get('/api/layera/mcp', (_req, res) => {
  res.json({
    ...mcpState,
    active: isMcpActive(),
    endpoint: `http://127.0.0.1:${PORT}/mcp`,
    stdioPath: path.join(ROOT_DIR, 'mcp-server.js'),
  });
});

app.post('/api/layera/mcp/config', (req, res) => {
  const { enabled, powerLevel, durationMinutes } = req.body || {};
  if (typeof enabled === 'boolean') mcpState.enabled = enabled;
  if (['pdf-create', 'pdf-edit', 'absolute'].includes(powerLevel)) {
    mcpState.powerLevel = powerLevel;
  }
  if (typeof durationMinutes === 'number') {
    mcpState.expiresAt = durationMinutes > 0 ? Date.now() + durationMinutes * 60 * 1000 : null;
  }
  if (!mcpState.enabled) {
    mcpState.agentActive = false;
    mcpState.currentAction = '';
    broadcastEvent('mcp-agent', { active: false });
  }
  saveMcpConfig();
  broadcastEvent('mcp-status', { active: isMcpActive(), ...mcpState });
  res.json({ ok: true, active: isMcpActive(), ...mcpState });
});

app.post('/api/layera/mcp/disconnect', (_req, res) => {
  mcpState.enabled = false;
  mcpState.agentActive = false;
  mcpState.currentAction = '';
  saveMcpConfig();
  broadcastEvent('mcp-agent', { active: false });
  broadcastEvent('mcp-status', { active: false, ...mcpState });
  res.json({ ok: true });
});

async function executeMcpTool(name, args = {}) {
  const def = MCP_TOOLS.find((t) => t.name === name);
  if (!def) throw new Error(`Unknown tool: ${name}`);
  if (!hasPower(def.minPower)) {
    throw new Error(`Permission denied: "${name}" requires "${def.minPower}" power (current: "${mcpState.powerLevel}")`);
  }

  if (name === 'layera_list_documents') {
    notifyAgentActivity(name, 'Reading workspace documents');
    const docs = fs.readdirSync(DOCS_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => {
        const metaPath = path.join(DOCS_DIR, d.name, 'meta.json');
        const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
        return { slug: d.name, title: meta.title || d.name, trashed: Boolean(meta.trashed), mode: meta.mode || 'pdf-studio' };
      });
    return { docs };
  }

  if (name === 'layera_get_document') {
    const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
    const docDir = path.join(DOCS_DIR, slug);
    if (!fs.existsSync(docDir)) throw new Error('Document not found');
    notifyAgentActivity(name, `Inspecting "${slug}"`, slug);
    return {
      slug,
      html: fs.readFileSync(path.join(docDir, 'index.html'), 'utf8'),
      css: fs.readFileSync(path.join(docDir, 'styles.css'), 'utf8'),
      meta: JSON.parse(fs.readFileSync(path.join(docDir, 'meta.json'), 'utf8')),
    };
  }

  if (name === 'layera_create_document') {
    const title = String(args.title || 'Agent PDF').trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `doc-${Date.now()}`;
    const docDir = path.join(DOCS_DIR, slug);
    fs.mkdirSync(path.join(docDir, 'assets'), { recursive: true });
    const html = args.html || `<div class="document"><section class="pdf-page"><h1>${title}</h1><p>Created by Layera MCP Agent.</p></section></div>`;
    const css = args.css || `:root { --page-width: 210mm; --page-height: 297mm; }\n.pdf-page { width: var(--page-width); height: var(--page-height); background: #fff; color: #111; padding: 18mm; box-sizing: border-box; font-family: Inter, sans-serif; }`;
    const meta = { title, mode: 'pdf-studio', pageSize: 'A4', widthMm: 210, heightMm: 297, updatedAt: Date.now() };
    fs.writeFileSync(path.join(docDir, 'index.html'), html);
    fs.writeFileSync(path.join(docDir, 'styles.css'), css);
    fs.writeFileSync(path.join(docDir, 'meta.json'), JSON.stringify(meta, null, 2));
    notifyAgentActivity(name, `Creating "${title}"`, slug);
    broadcastEvent('doc-updated', { slug, eventType: 'create' });
    if (args.openInUi !== false) broadcastEvent('mcp-open-doc', { slug });
    return { ok: true, slug, title };
  }

  if (name === 'layera_edit_document') {
    const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
    const docDir = path.join(DOCS_DIR, slug);
    if (!fs.existsSync(docDir)) throw new Error('Document not found');
    const metaPath = path.join(docDir, 'meta.json');
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    if (typeof args.html === 'string') fs.writeFileSync(path.join(docDir, 'index.html'), args.html);
    if (typeof args.css === 'string') fs.writeFileSync(path.join(docDir, 'styles.css'), args.css);
    if (typeof args.title === 'string') meta.title = args.title;
    meta.updatedAt = Date.now();
    fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
    notifyAgentActivity(name, `Editing "${meta.title || slug}"`, slug);
    broadcastEvent('doc-updated', { slug, eventType: 'change' });
    if (args.openInUi !== false) broadcastEvent('mcp-open-doc', { slug });
    return { ok: true, slug };
  }

  if (name === 'layera_open_in_ui') {
    const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
    notifyAgentActivity(name, `Opening "${slug}" in Layera`, slug);
    broadcastEvent('mcp-open-doc', { slug });
    return { ok: true, slug };
  }

  if (name === 'layera_export_pdf') {
    const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
    notifyAgentActivity(name, `Exporting "${slug}" to PDF`, slug);
    const resp = await fetch(`http://127.0.0.1:${PORT}/api/docs/${encodeURIComponent(slug)}/export`, { method: 'POST' });
    if (!resp.ok) throw new Error('Export failed');
    const out = await resp.json();
    return { ok: true, url: `http://127.0.0.1:${PORT}${out.url}`, file: out.file };
  }

  if (name === 'layera_delete_document') {
    const slug = String(args.slug || '').replace(/[^a-z0-9-_]/gi, '');
    const docDir = path.join(DOCS_DIR, slug);
    if (!fs.existsSync(docDir)) throw new Error('Document not found');
    notifyAgentActivity(name, `${args.permanent ? 'Deleting' : 'Trashing'} "${slug}"`);
    if (args.permanent) {
      fs.rmSync(docDir, { recursive: true, force: true });
    } else {
      const metaPath = path.join(docDir, 'meta.json');
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      meta.trashed = true;
      fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
    }
    broadcastEvent('doc-updated', { slug, eventType: 'delete' });
    return { ok: true, slug };
  }

  throw new Error('Unhandled tool');
}

app.post('/mcp', async (req, res) => {
  const body = req.body || {};
  const id = body.id ?? null;
  const method = body.method;

  if (!isMcpActive()) {
    return res.status(403).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32001, message: 'Layera MCP is disabled or expired. Enable it in Layera Settings -> MCP.' },
    });
  }

  try {
    if (method === 'initialize') {
      return res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'layera-local-mcp', version: '1.0.0' },
        },
      });
    }
    if (method === 'notifications/initialized') {
      return res.json({ jsonrpc: '2.0', id, result: {} });
    }
    if (method === 'tools/list') {
      const allowed = MCP_TOOLS.filter((t) => hasPower(t.minPower)).map(({ minPower, ...rest }) => rest);
      return res.json({ jsonrpc: '2.0', id, result: { tools: allowed } });
    }
    if (method === 'tools/call') {
      const { name, arguments: toolArgs } = body.params || {};
      const out = await executeMcpTool(name, toolArgs || {});
      return res.json({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] },
      });
    }
    return res.json({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    return res.json({ jsonrpc: '2.0', id, error: { code: -32000, message: err.message } });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`PDF Studio running at http://127.0.0.1:${PORT}`);
  console.log(`Pinport (Penpot 2.18) proxied at http://127.0.0.1:${PORT}/pinport/`);
  console.log(`Documents directory: ${DOCS_DIR}`);
});
server.on('upgrade', penpotProxy.upgrade);
