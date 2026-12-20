#!/usr/bin/env node
/**
 * Export a PDF Studio document directly from CLI:
 *   node scripts/export_pdf.js <slug> [output.pdf]
 */
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const slug = process.argv[2];
if (!slug) {
  console.error('Usage: node scripts/export_pdf.js <slug> [output.pdf]');
  process.exit(1);
}

const docDir = path.join(ROOT, 'documents', slug);
if (!fs.existsSync(docDir)) {
  console.error(`Document not found: ${docDir}`);
  process.exit(1);
}

const html = fs.readFileSync(path.join(docDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(docDir, 'styles.css'), 'utf8');
const outPath = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(ROOT, 'exports', `${slug}.pdf`);

fs.mkdirSync(path.dirname(outPath), { recursive: true });

const chromePath = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) =>
  fs.existsSync(p)
);
if (!chromePath) {
  console.error('Chrome/Chromium not found');
  process.exit(1);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    const page = await browser.newPage();
    const baseHref = `file://${docDir}/`;
    await page.setContent(
      `<!DOCTYPE html><html><head><meta charset="UTF-8"><base href="${baseHref}"><style>${css}</style></head><body>${html}</body></html>`,
      { waitUntil: 'networkidle0' }
    );
    await page.pdf({
      path: outPath,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });
    console.log(`Exported: ${outPath}`);
  } finally {
    await browser.close();
  }
})();
