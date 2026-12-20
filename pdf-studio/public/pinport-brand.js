(() => {
  // Figma Color Palette, Auth-Bypass, and Bottom-Pill Toolbar for Pinport
  document.title = 'Layera Pinport | Design Studio';
  const fav = document.querySelector('link[rel="icon"]');
  if (fav) fav.href = '/favicon.png';

  if (window.location.hash.startsWith('#/auth') || window.location.hash === '' || window.location.hash === '#/') {
    window.location.hash = '#/dashboard/recent';
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash.startsWith('#/auth')) {
      window.location.hash = '#/dashboard/recent';
    }
  });

  const style = document.createElement('style');
  style.textContent = `
    /* Figma Dark Color Palette applied cleanly to Penpot CSS variables */
    :root, [data-theme], body {
      --color-canvas: #1e1e1e !important;
      --color-background-default: #1e1e1e !important;
      --color-background-primary: #2c2c2c !important;
      --color-background-secondary: #242424 !important;
      --color-background-tertiary: #383838 !important;
      --color-background-quaternary: #444444 !important;
      --color-foreground-primary: #ffffff !important;
      --color-foreground-secondary: #b3b3b3 !important;
      --color-accent-primary: #0d99ff !important;
      --color-accent-primary-muted: rgba(13, 153, 255, 0.22) !important;
      --color-accent-action: #0d99ff !important;
      --color-accent-action-hover: #0082e6 !important;
      --color-accent-select: #0d99ff !important;
      --color-accent-background-select: rgba(13, 153, 255, 0.16) !important;
      --color-accent-tertiary: #0d99ff !important;
      --color-accent-quaternary: #0d99ff !important;
    }

    /* Do NOT paint over viewport overlays (SVG/WebGL canvas sits underneath!) */
    .main_ui_workspace__workspace-viewport {
      background-color: #1e1e1e !important;
    }

    /* Dark Figma rulers */
    [class*="workspace_rulers"],
    [class*="rulers__"] {
      background-color: #2c2c2c !important;
      color: #8c8c8c !important;
    }

    /* Bottom-center floating pill toolbar */
    .main_ui_workspace_top_toolbar__toolbar {
      inset-block-start: auto !important;
      inset-block-end: 16px !important;
      inset-inline-start: 50% !important;
      transform: translateX(-50%) !important;
      display: flex !important;
      flex-direction: row !important;
      align-items: center !important;
      width: max-content !important;
      height: auto !important;
      block-size: auto !important;
      padding: 6px 10px !important;
      border-radius: 12px !important;
      background-color: #2c2c2c !important;
      border: 1px solid #444444 !important;
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.58) !important;
      z-index: 90 !important;
    }

    .main_ui_workspace_top_toolbar__toolbar-options {
      position: static !important;
      display: flex !important;
      flex-direction: row !important;
      align-items: center !important;
      gap: 4px !important;
      margin: 0 !important;
      opacity: 1 !important;
      visibility: visible !important;
    }

    .main_ui_workspace_top_toolbar__toolbar-handler {
      display: none !important;
    }

    .main_ui_workspace_top_toolbar__toolbar-group-flyout {
      inset-block-start: auto !important;
      inset-block-end: 135% !important;
      margin-block-start: 0 !important;
      margin-block-end: 8px !important;
    }

    /* Platform switch pill */
    .platform-back-pill {
      position: fixed;
      bottom: 16px;
      left: 16px;
      z-index: 99999;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #2c2c2c;
      color: #ffffff;
      border: 1px solid #444444;
      border-radius: 10px;
      padding: 6px 12px 6px 8px;
      font-family: Inter, system-ui, sans-serif;
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      transition: background 0.15s, border-color 0.15s;
    }
    .platform-back-pill:hover {
      background: #383838;
      border-color: #0d99ff;
    }
    .platform-back-pill .p-logo-wrap {
      width: 26px;
      height: 26px;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .platform-back-pill img {
      width: 26px;
      height: 26px;
      object-fit: contain;
      transform: scale(4.3);
    }
  `;
  document.head.appendChild(style);

  const pill = document.createElement('a');
  pill.href = '/';
  pill.className = 'platform-back-pill';
  pill.title = 'Return to PDF Studio Platform';
  pill.innerHTML = `<span class="p-logo-wrap"><img src="/logo-og.png" alt="Logo" /></span><span>← Go back to Layera</span>`;
  document.body.appendChild(pill);

  const todoBtn = document.createElement('button');
  todoBtn.type = 'button';
  todoBtn.className = 'platform-back-pill';
  todoBtn.style.left = '195px';
  todoBtn.style.cursor = 'pointer';
  todoBtn.title = 'Toggle Layera To-Do List';
  todoBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#0d99ff" stroke-width="2" width="16" height="16"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg><span>To-Do</span>`;
  todoBtn.addEventListener('click', () => {
    if (window.LayeraTodo) window.LayeraTodo.toggle();
  });
  document.body.appendChild(todoBtn);

  const todoScript = document.createElement('script');
  todoScript.src = '/todo-widget.js';
  todoScript.defer = true;
  document.body.appendChild(todoScript);
})();
