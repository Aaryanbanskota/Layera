# Changelog

All notable changes to Layera are documented in this file.

## [1.0.0] - 2026-12-20

### Added
- **Layera Desktop & Installer Flow**:
  - Added native Rust launcher (`layera-desktop`) with automatic startup for the backend server and Pinport Docker stack.
  - Added Debian packaging (`layera_1.0.0_amd64.deb`) and cross-platform Tauri v2 configuration plus GitHub Actions release workflow.
  - Added a byte-tracked download and unpack flow with smooth transitions across download, unpack, and ready states.
  - Added GitHub-backed self-update endpoints (`/api/layera/version`, `/api/layera/check-update`, `/api/layera/apply-update`) and an in-app **Check Updates** action.
- **Unified Recents Homepage**:
  - Added 3-column carousels for **Start from Template** and **Recent Files**, combining PDF Studio documents and live Pinport files.
- **PDF Studio**:
  - Built high-fidelity PDF-to-HTML/SVG reconstruction (`import_pdf.py`) preserving vector paths, text, images, and scanned regions.
  - Added multi-page canvas editing, 8-handle resizing, grouping with relative movement, layers panel (hide, lock, rename, delete), custom right-click context menus, VS Code-style code editor with split preview, ruler measurement, watermarks, signatures, find-and-replace, and Chrome PDF export.
- **Pinport (Penpot 2.18)**:
  - Integrated the local Penpot 2.18 Docker stack behind `/pinport/` with persistent PostgreSQL and asset volumes.
  - Added automatic local authentication bypass, Figma dark color palette styling, and a bottom-center action toolbar.
