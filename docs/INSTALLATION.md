# Installation Guide

## Prerequisites

- **Node.js** 20+ and **npm**
- **Python** 3.10+ with `pymupdf` and `pillow` (for PDF import and region detection)
- **Google Chrome** or **Chromium** (for PDF export and desktop app window mode)
- **Docker** and **Docker Compose** (for Pinport / Penpot 2.18)
- **Rust** toolchain (`cargo`, `rustc`) if building the native launcher or `.deb` from source

## 1. Linux (Debian / Ubuntu `.deb`)

1. Open Layera and click **Download App -> Download Linux (.deb)**, or build the package locally:
   ```bash
   cd layera-desktop
   cargo build --release
   ```
2. Install the Debian package:
   ```bash
   sudo dpkg -i layera-desktop/dist/layera_1.0.0_amd64.deb
   ```
3. Launch **Layera** from your desktop application menu or run `layera` from a terminal.

## 2. Windows & macOS

- **From Source (Rust Launcher)**:
  ```bash
  cd layera-desktop
  cargo build --release
  ```
  Run `target/release/layera.exe` (Windows) or `target/release/layera` (macOS).
- **Full Tauri Installers**:
  Tagged releases trigger `.github/workflows/build-layera.yml` to produce native `.exe`/`.msi`, `.dmg`, and `.AppImage`/`.deb` bundles. You can also run `cargo tauri build` inside `layera-desktop/` on the target OS.

## 3. Setting Up the PDF Importer Environment

```bash
cd pdf-studio
python3 -m venv .venv
.venv/bin/pip install pymupdf pillow
```

## 4. Automatic Updates (Without Reinstalling)

- **Desktop Launcher**: Each time `layera` starts, it checks the local Git checkout and pulls fast-forward updates from `origin/main` before opening the workspace.
- **In-App**: Click **Check Updates** in the Layera sidebar to fetch and apply new commits from GitHub, then reload the window.
