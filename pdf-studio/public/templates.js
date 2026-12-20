window.PDF_TEMPLATES = {
  proposal: {
    title: 'Executive Project Proposal',
    html: `<div class="document" data-title="Executive Project Proposal">
  <section class="pdf-page" data-page="1">
    <div class="doc-header">
      <div class="doc-kicker">PROJECT PROPOSAL · 2026</div>
      <h1>Next-Gen Vision &amp; Automation Platform</h1>
      <p class="subtitle">A focused roadmap to deliver measurable efficiency, clean architecture, and rapid deployment.</p>
    </div>

    <div class="kpi-row">
      <div class="kpi-card">
        <div class="kpi-value">6 Weeks</div>
        <div class="kpi-label">Delivery Timeline</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">99.9%</div>
        <div class="kpi-label">Target Reliability</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">3.2×</div>
        <div class="kpi-label">Expected ROI</div>
      </div>
    </div>

    <h2>1. Executive Summary</h2>
    <p>This proposal outlines the scope, architecture, and phased rollout for our upcoming platform initiative. Every milestone is designed for rapid iteration and transparent stakeholder review.</p>

    <div class="callout">
      <strong>Key Outcome:</strong> Consolidate manual workflows into an automated, auditable pipeline with real-time visibility.
    </div>

    <h2>2. Scope &amp; Deliverables</h2>
    <ul>
      <li><strong>Phase 1 — Discovery &amp; Architecture:</strong> Finalize data models, security boundaries, and API contracts.</li>
      <li><strong>Phase 2 — Core Implementation:</strong> Build modular services, interactive UI, and automated test suites.</li>
      <li><strong>Phase 3 — Launch &amp; Handover:</strong> Production deployment, monitoring dashboards, and team training.</li>
    </ul>

    <h2>3. Milestone Schedule</h2>
    <table>
      <thead>
        <tr>
          <th>Phase</th>
          <th>Deliverable</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Phase 1</td>
          <td>System Blueprint &amp; UI Prototype</td>
          <td>Weeks 1–2</td>
        </tr>
        <tr>
          <td>Phase 2</td>
          <td>Core Engine &amp; Integration</td>
          <td>Weeks 3–4</td>
        </tr>
        <tr>
          <td>Phase 3</td>
          <td>QA, Hardening &amp; Production Rollout</td>
          <td>Weeks 5–6</td>
        </tr>
      </tbody>
    </table>
  </section>
</div>
`,
    css: `:root {
  --page-width: 210mm;
  --page-height: 297mm;
  --page-margin: 18mm;
  --accent: #2563eb;
  --text-color: #1e293b;
  --muted-color: #64748b;
  --bg-page: #ffffff;
  --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
  --base-size: 10.5pt;
}

@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--base-size);
  line-height: 1.55;
  color: var(--text-color);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.pdf-page {
  width: var(--page-width);
  min-height: var(--page-height);
  padding: var(--page-margin);
  background: var(--bg-page);
  page-break-after: always;
}
.pdf-page:last-child { page-break-after: auto; }

.doc-header {
  border-left: 4px solid var(--accent);
  padding-left: 14px;
  margin-bottom: 18px;
}
.doc-kicker {
  font-size: 8.5pt;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 4px;
}
h1 { margin: 0 0 6px 0; font-size: 22pt; line-height: 1.18; color: #0f172a; }
.subtitle { margin: 0; font-size: 11pt; color: var(--muted-color); }

.kpi-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 16px 0 20px 0;
}
.kpi-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
}
.kpi-value { font-size: 15pt; font-weight: 700; color: var(--accent); }
.kpi-label { font-size: 8.5pt; color: var(--muted-color); }

h2 {
  margin: 18px 0 8px 0;
  font-size: 13pt;
  color: #0f172a;
  border-bottom: 1.5px solid #e2e8f0;
  padding-bottom: 4px;
}
p { margin: 0 0 10px 0; }
ul { margin: 0 0 12px 0; padding-left: 18px; }
li { margin-bottom: 5px; }

.callout {
  background: #eff6ff;
  border-left: 3.5px solid var(--accent);
  padding: 10px 12px;
  border-radius: 0 6px 6px 0;
  margin: 12px 0;
}

table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 9.5pt; }
th, td { border: 1px solid #e2e8f0; padding: 7px 10px; text-align: left; }
th { background: #f1f5f9; font-weight: 600; color: #0f172a; }
`,
  },

  report: {
    title: 'Technical Report',
    html: `<div class="document" data-title="Technical Report">
  <section class="pdf-page" data-page="1">
    <h1>Technical Architecture Report</h1>
    <p class="subtitle">Prepared for Engineering Review · Version 1.0</p>
    <h2>Overview</h2>
    <p>Summarize the system objectives, key constraints, and architectural decisions below.</p>
    <div class="two-col">
      <div class="col-box">
        <h3>Strengths</h3>
        <p>Modular components with clear boundaries and automated verification.</p>
      </div>
      <div class="col-box">
        <h3>Next Steps</h3>
        <p>Benchmark throughput under peak load and finalize observability alerts.</p>
      </div>
    </div>
  </section>
</div>
`,
    css: `:root {
  --page-width: 210mm;
  --page-height: 297mm;
  --page-margin: 18mm;
  --accent: #0f766e;
  --text-color: #1e293b;
  --bg-page: #ffffff;
  --font-sans: "Inter", system-ui, sans-serif;
  --base-size: 11pt;
}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); font-size: var(--base-size); line-height: 1.55; color: var(--text-color); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pdf-page { width: var(--page-width); min-height: var(--page-height); padding: var(--page-margin); background: var(--bg-page); page-break-after: always; }
.pdf-page:last-child { page-break-after: auto; }
h1 { margin: 0 0 6px 0; font-size: 22pt; color: #0f172a; }
.subtitle { color: #64748b; margin: 0 0 18px 0; }
h2 { margin: 18px 0 8px 0; font-size: 13.5pt; color: var(--accent); border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; }
h3 { margin: 0 0 6px 0; font-size: 11.5pt; }
p { margin: 0 0 10px 0; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
.col-box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
`,
  },

  resume: {
    title: 'Modern Resume',
    html: `<div class="document" data-title="Modern Resume">
  <section class="pdf-page" data-page="1">
    <div class="resume-header">
      <h1>Alex Morgan</h1>
      <p class="subtitle">Senior Software Engineer · alex@example.com · github.com/alexmorgan</p>
    </div>
    <h2>Experience</h2>
    <h3>Lead Systems Engineer — Acme Corp (2023–Present)</h3>
    <ul>
      <li>Architected distributed document processing pipeline handling 50k+ daily jobs.</li>
      <li>Reduced p95 latency by 42% through caching and query optimization.</li>
    </ul>
    <h2>Education &amp; Skills</h2>
    <p><strong>B.S. Computer Science</strong> — State University</p>
    <p><strong>Core Stack:</strong> TypeScript, Python, Node.js, PostgreSQL, Docker</p>
  </section>
</div>
`,
    css: `:root {
  --page-width: 210mm;
  --page-height: 297mm;
  --page-margin: 16mm;
  --accent: #1d4ed8;
  --text-color: #1e293b;
  --bg-page: #ffffff;
  --font-sans: "Inter", system-ui, sans-serif;
  --base-size: 10.5pt;
}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); font-size: var(--base-size); line-height: 1.5; color: var(--text-color); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pdf-page { width: var(--page-width); min-height: var(--page-height); padding: var(--page-margin); background: var(--bg-page); page-break-after: always; }
.resume-header { border-bottom: 2px solid var(--accent); padding-bottom: 10px; margin-bottom: 14px; }
h1 { margin: 0 0 4px 0; font-size: 22pt; color: #0f172a; }
.subtitle { margin: 0; color: #475569; font-size: 9.5pt; }
h2 { margin: 16px 0 6px 0; font-size: 12pt; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent); }
h3 { margin: 8px 0 4px 0; font-size: 11pt; }
p { margin: 0 0 8px 0; }
ul { margin: 0 0 10px 0; padding-left: 18px; }
`,
  },

  penpot: {
    title: 'Penpot Vector Workspace',
    mode: 'penpot',
    html: `<div class="document" data-title="Penpot Vector Workspace">
  <section class="pdf-page" data-page="1" data-name="Desktop Artboard (960×600)" style="width:960px;height:600px;min-height:600px;">
    <div class="pdf-shape" data-name="Hero Card" style="position:absolute;left:40px;top:40px;width:880px;height:230px;background:linear-gradient(135deg,#1e1b4b,#312e81);border-radius:16px;z-index:1;"></div>
    <h1 data-name="Heading: Penpot Design" style="position:absolute;left:76px;top:78px;color:#ffffff;font-size:28pt;margin:0;z-index:2;">Infinite Vector Canvas</h1>
    <p data-name="Paragraph: Subtitle" style="position:absolute;left:76px;top:148px;color:#c7d2fe;font-size:13pt;max-width:560px;margin:0;z-index:2;">Freeform artboards, vector shapes, pen paths, scale tools, and instant export.</p>
    <svg class="pdf-shape" data-name="Circle 1" width="96" height="96" viewBox="0 0 100 100" style="position:absolute;left:770px;top:96px;z-index:2;"><circle cx="50" cy="50" r="42" fill="#818cf8" opacity="0.9"/></svg>
    <div class="pdf-shape" data-name="Card 1" style="position:absolute;left:40px;top:300px;width:425px;height:250px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;z-index:1;"></div>
    <div class="pdf-shape" data-name="Card 2" style="position:absolute;left:495px;top:300px;width:425px;height:250px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;z-index:1;"></div>
  </section>
  <section class="pdf-page" data-page="2" data-name="Mobile Artboard (375×600)" style="width:375px;height:600px;min-height:600px;">
    <div class="pdf-shape" data-name="Header Banner" style="position:absolute;left:20px;top:24px;width:335px;height:140px;background:#4f46e5;border-radius:14px;z-index:1;"></div>
    <h2 data-name="Heading: Mobile" style="position:absolute;left:40px;top:56px;color:#ffffff;font-size:18pt;margin:0;z-index:2;">Mobile Frame</h2>
    <p data-name="Paragraph: Mobile" style="position:absolute;left:40px;top:102px;color:#e0e7ff;font-size:10.5pt;margin:0;z-index:2;">375 × 600 px artboard</p>
  </section>
</div>
`,
    css: `:root {
  --accent: #6366f1;
  --text-color: #1e293b;
  --bg-page: #ffffff;
  --font-sans: "Inter", system-ui, sans-serif;
  --base-size: 11pt;
}
@page { size: 960px 600px; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); font-size: var(--base-size); color: var(--text-color); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pdf-page { background: var(--bg-page); position: relative; overflow: hidden; page-break-after: always; }
.pdf-page:last-child { page-break-after: auto; }
`,
  },

  blank: {
    title: 'Blank A4 Document',
    html: `<div class="document" data-title="Blank A4 Document">
  <section class="pdf-page" data-page="1">
    <h1>Untitled Document</h1>
    <p>Start typing here, insert blocks from the left panel, or switch to Code view to edit HTML &amp; CSS directly.</p>
  </section>
</div>
`,
    css: `:root {
  --page-width: 210mm;
  --page-height: 297mm;
  --page-margin: 18mm;
  --accent: #2563eb;
  --text-color: #1e293b;
  --bg-page: #ffffff;
  --font-sans: "Inter", system-ui, sans-serif;
  --base-size: 11pt;
}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); font-size: var(--base-size); line-height: 1.55; color: var(--text-color); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pdf-page { width: var(--page-width); min-height: var(--page-height); padding: var(--page-margin); background: var(--bg-page); page-break-after: always; }
.pdf-page:last-child { page-break-after: auto; }
h1 { margin: 0 0 12px 0; font-size: 22pt; }
p { margin: 0 0 10px 0; }
`,
  },
};
