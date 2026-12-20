# Layera

Layera is a local-first desktop and web design suite combining **PDF Studio** (visual + code PDF reconstruction and editing) and **Pinport** (the upstream Penpot vector design, prototyping, and inspect workspace) under a unified dark interface.

## Key Capabilities

- **Recents Homepage**: Browse recent PDF Studio documents and Pinport design files, start from templates, import local PDFs, or launch either workspace directly.
- **PDF Studio**:
  - Imports existing PDFs into editable HTML, CSS, and inline SVG vector layers (`scripts/import_pdf.py` powered by PyMuPDF).
  - Supports multi-page editing, layer hierarchy (hide, lock, rename, group/ungroup), resize handles, alignment, pen/pencil paths, text-on-path, watermarks, signatures, and find-and-replace.
  - Exports high-fidelity PDFs using headless Chrome (`puppeteer-core`) and keeps `index.html` and `styles.css` live-synced with disk.
- **Pinport (Penpot 2.18)**:
  - Runs the full Penpot Docker stack locally with persistent PostgreSQL and asset storage.
  - Proxied at `/pinport/` with automatic local authentication, Figma-style dark palette overrides, and a bottom-center tool bar.
- **Automatic Self-Updater**:
  - Built-in update checks (`Check Updates` in the sidebar or automatic check in the Rust desktop launcher) pull new commits from GitHub without uninstalling or reinstalling the application.

## Repository Layout

```text
.
├── pdf-studio/
│   ├── server.js               # Express server, APIs, and /pinport reverse proxy
│   ├── penpot-bridge.js        # Local Penpot auto-auth and live file listing
│   ├── scripts/
│   │   ├── import_pdf.py       # PDF-to-HTML/SVG reconstruction engine
│   │   └── export_pdf.js       # CLI PDF export helper
│   ├── penpot-stack/
│   │   └── docker-compose.yaml # Persistent Penpot 2.18 local stack
│   └── public/                 # Layera Home Dashboard and PDF Studio frontend
├── layera-desktop/
│   ├── Cargo.toml              # Native Rust launcher binary
│   ├── src/main.rs             # Auto-updater and standalone window launcher
│   └── src-tauri/              # Cross-platform Tauri v2 desktop configuration
├── docs/
│   └── INSTALLATION.md         # Platform installation guide
└── CHANGELOG.md
```

## Quick Start

1. Install Node dependencies and start the server:
   ```bash
   cd pdf-studio
   npm install
   npm start
   ```
2. Start the local Pinport (Penpot) stack:
   ```bash
   cd pdf-studio/penpot-stack
   docker compose up -d
   ```
3. Open `http://127.0.0.1:4180` in your browser, or run the compiled Rust desktop launcher (`layera-desktop/target/release/layera`).

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for Debian `.deb`, Windows, macOS, and offline setup instructions, and [CHANGELOG.md](CHANGELOG.md) for release notes.
