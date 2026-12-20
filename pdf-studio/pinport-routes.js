const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const puppeteer = require('puppeteer-core');

function slugify(name) {
  return (
    String(name || 'untitled-pinport')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'untitled-pinport'
  );
}

function createDefaultProject(slug, title) {
  const now = Date.now();
  return {
    slug,
    title,
    createdAt: now,
    updatedAt: now,
    activePageId: 'page-1',
    pages: [
      {
        id: 'page-1',
        name: 'Page 1',
        objects: [
          {
            id: 'board-1',
            type: 'board',
            name: 'Artboard 1',
            x: 100,
            y: 80,
            width: 800,
            height: 520,
            fill: '#ffffff',
            stroke: '#333333',
            strokeWidth: 1,
            radius: 4,
            opacity: 1,
            rotation: 0,
            hidden: false,
            locked: false,
          },
          {
            id: 'rect-1',
            type: 'rect',
            name: 'Hero Banner',
            x: 140,
            y: 120,
            width: 720,
            height: 180,
            fill: '#4f46e5',
            stroke: 'none',
            strokeWidth: 0,
            radius: 12,
            opacity: 1,
            rotation: 0,
            hidden: false,
            locked: false,
          },
          {
            id: 'text-1',
            type: 'text',
            name: 'Heading',
            text: title,
            x: 175,
            y: 185,
            width: 600,
            height: 48,
            fontSize: 32,
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: '700',
            textAlign: 'left',
            fill: '#ffffff',
            opacity: 1,
            rotation: 0,
            hidden: false,
            locked: false,
          },
        ],
      },
    ],
  };
}

module.exports = function registerPinportRoutes(app, { rootDir, exportsDir, uploadsDir, port }) {
  const PINPORT_DIR = path.join(rootDir, 'pinport-projects');
  fs.mkdirSync(PINPORT_DIR, { recursive: true });
  const upload = multer({ dest: uploadsDir });

  function uniqueSlug(base) {
    let slug = slugify(base);
    let i = 2;
    while (fs.existsSync(path.join(PINPORT_DIR, slug))) {
      slug = `${slugify(base)}-${i++}`;
    }
    return slug;
  }

  function getProjDir(slug) {
    return path.join(PINPORT_DIR, path.basename(slug));
  }

  function readProject(slug) {
    const dir = getProjDir(slug);
    const jsonPath = path.join(dir, 'project.json');
    if (!fs.existsSync(jsonPath)) return null;
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const assetsDir = path.join(dir, 'assets');
    const assets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
    return { ...data, slug: path.basename(slug), assets };
  }

  app.use('/pinport-assets', express.static(PINPORT_DIR));

  app.get('/api/pinport/projects', (_req, res) => {
    const entries = fs.readdirSync(PINPORT_DIR, { withFileTypes: true });
    const projects = entries
      .filter((e) => e.isDirectory())
      .map((e) => {
        const proj = readProject(e.name);
        if (!proj) return null;
        return {
          slug: proj.slug,
          title: proj.title,
          pagesCount: (proj.pages || []).length,
          updatedAt: proj.updatedAt || Date.now(),
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.updatedAt - a.updatedAt);
    res.json({ projects });
  });

  app.post('/api/pinport/projects', (req, res) => {
    const title = String(req.body?.title || 'Untitled Pinport').trim() || 'Untitled Pinport';
    const slug = uniqueSlug(title);
    const dir = getProjDir(slug);
    fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
    const project = createDefaultProject(slug, title);
    fs.writeFileSync(path.join(dir, 'project.json'), JSON.stringify(project, null, 2), 'utf8');
    res.status(201).json(readProject(slug));
  });

  app.get('/api/pinport/projects/:slug', (req, res) => {
    const proj = readProject(req.params.slug);
    if (!proj) return res.status(404).json({ error: 'Pinport project not found' });
    res.json(proj);
  });

  app.put('/api/pinport/projects/:slug', (req, res) => {
    const dir = getProjDir(req.params.slug);
    const jsonPath = path.join(dir, 'project.json');
    if (!fs.existsSync(jsonPath)) return res.status(404).json({ error: 'Pinport project not found' });
    const existing = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const next = {
      ...existing,
      ...(req.body || {}),
      slug: path.basename(req.params.slug),
      updatedAt: Date.now(),
    };
    fs.writeFileSync(jsonPath, JSON.stringify(next, null, 2), 'utf8');
    res.json(readProject(req.params.slug));
  });

  app.post('/api/pinport/projects/:slug/duplicate', (req, res) => {
    const src = readProject(req.params.slug);
    if (!src) return res.status(404).json({ error: 'Pinport project not found' });
    const nextTitle = `${src.title} (Copy)`;
    const nextSlug = uniqueSlug(nextTitle);
    const srcDir = getProjDir(req.params.slug);
    const dstDir = getProjDir(nextSlug);
    fs.cpSync(srcDir, dstDir, { recursive: true });
    const copyData = { ...src, slug: nextSlug, title: nextTitle, createdAt: Date.now(), updatedAt: Date.now() };
    delete copyData.assets;
    fs.writeFileSync(path.join(dstDir, 'project.json'), JSON.stringify(copyData, null, 2), 'utf8');
    res.status(201).json(readProject(nextSlug));
  });

  app.delete('/api/pinport/projects/:slug', (req, res) => {
    const dir = getProjDir(req.params.slug);
    if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Pinport project not found' });
    fs.rmSync(dir, { recursive: true, force: true });
    res.json({ ok: true });
  });

  app.post('/api/pinport/projects/:slug/assets', upload.single('file'), (req, res) => {
    const dir = getProjDir(req.params.slug);
    if (!fs.existsSync(dir)) return res.status(404).json({ error: 'Pinport project not found' });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const assetsDir = path.join(dir, 'assets');
    fs.mkdirSync(assetsDir, { recursive: true });
    const safeName = `${Date.now()}_${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    fs.renameSync(req.file.path, path.join(assetsDir, safeName));
    res.json({
      filename: safeName,
      url: `/pinport-assets/${encodeURIComponent(req.params.slug)}/assets/${encodeURIComponent(safeName)}`,
    });
  });

  app.post('/api/pinport/projects/:slug/export', async (req, res) => {
    const svgMarkup = req.body?.svg;
    const width = Number(req.body?.width) || 1000;
    const height = Number(req.body?.height) || 700;
    if (!svgMarkup) return res.status(400).json({ error: 'SVG markup required' });

    const chromePath = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) =>
      fs.existsSync(p)
    );
    if (!chromePath) return res.status(500).json({ error: 'Chrome not found' });

    const outFilename = `pinport-${path.basename(req.params.slug)}.pdf`;
    const outPath = path.join(exportsDir, outFilename);
    const baseUrl = `http://127.0.0.1:${port}/`;

    let browser;
    try {
      browser = await puppeteer.launch({
        executablePath: chromePath,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
      });
      const page = await browser.newPage();
      await page.setContent(
        `<!DOCTYPE html><html><head><meta charset="UTF-8"><base href="${baseUrl}"><style>@page{size:${width}px ${height}px;margin:0;}body{margin:0;}</style></head><body>${svgMarkup}</body></html>`,
        { waitUntil: 'networkidle0' }
      );
      await page.pdf({
        path: outPath,
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
      });
      const stat = fs.statSync(outPath);
      res.json({ ok: true, filename: outFilename, url: `/exports/${outFilename}?t=${Date.now()}`, size: stat.size });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } finally {
      if (browser) await browser.close();
    }
  });
};
