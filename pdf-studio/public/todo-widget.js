(() => {
  const CSS = `
    #layeraTodoWidget {
      position: fixed;
      width: 340px;
      max-width: calc(100vw - 24px);
      background: rgba(28, 28, 32, 0.96);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid #3c3c44;
      border-radius: 14px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
      color: #f4f4f5;
      font-family: Inter, system-ui, sans-serif;
      z-index: 99998;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    #layeraTodoWidget.hidden { display: none !important; }
    .ltodo-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      background: #232328;
      border-bottom: 1px solid #34343c;
      cursor: grab;
      user-select: none;
    }
    .ltodo-head:active { cursor: grabbing; }
    .ltodo-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
    }
    .ltodo-title svg { width: 16px; height: 16px; color: #0d99ff; }
    .ltodo-count {
      background: rgba(13, 153, 255, 0.2);
      color: #60a5fa;
      font-size: 11px;
      padding: 1px 7px;
      border-radius: 99px;
      font-weight: 700;
    }
    .ltodo-head-btns { display: flex; align-items: center; gap: 4px; }
    .ltodo-icon-btn {
      background: transparent;
      border: none;
      color: #a1a1aa;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .ltodo-icon-btn:hover { background: #34343c; color: #fff; }
    .ltodo-body { display: flex; flex-direction: column; gap: 10px; padding: 12px; }
    #layeraTodoWidget.minimized .ltodo-body { display: none; }
    .ltodo-add-row { display: flex; gap: 6px; }
    .ltodo-input {
      flex: 1;
      background: #141418;
      border: 1px solid #34343c;
      color: #fff;
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 12.5px;
      outline: none;
    }
    .ltodo-input:focus { border-color: #0d99ff; }
    .ltodo-tag-sel {
      background: #141418;
      border: 1px solid #34343c;
      color: #d4d4d8;
      border-radius: 8px;
      padding: 0 6px;
      font-size: 11.5px;
      outline: none;
    }
    .ltodo-add-btn {
      background: #0d99ff;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0 12px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .ltodo-filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
    }
    .ltodo-filter-pills { display: flex; gap: 4px; }
    .ltodo-filter-btn {
      background: transparent;
      border: 1px solid transparent;
      color: #a1a1aa;
      border-radius: 6px;
      padding: 3px 8px;
      font-size: 11.5px;
      cursor: pointer;
    }
    .ltodo-filter-btn.active {
      background: rgba(13, 153, 255, 0.16);
      border-color: rgba(13, 153, 255, 0.35);
      color: #fff;
    }
    .ltodo-clear-btn {
      background: transparent;
      border: none;
      color: #a1a1aa;
      font-size: 11px;
      cursor: pointer;
    }
    .ltodo-clear-btn:hover { color: #fca5a5; }
    .ltodo-list {
      max-height: 250px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ltodo-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 9px;
      background: #18181c;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 8px;
      font-size: 12.5px;
    }
    .ltodo-item.done span.ltodo-text { text-decoration: line-through; color: #71717a; }
    .ltodo-text { flex: 1; word-break: break-word; }
    .ltodo-tag {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 99px;
      background: rgba(99, 102, 241, 0.18);
      color: #a5b4fc;
      white-space: nowrap;
    }
    .ltodo-del {
      background: transparent;
      border: none;
      color: #71717a;
      cursor: pointer;
      font-size: 14px;
      padding: 0 4px;
    }
    .ltodo-del:hover { color: #ef4444; }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  const box = document.createElement('div');
  box.id = 'layeraTodoWidget';
  box.className = 'hidden';
  const savedPos = (() => {
    try { return JSON.parse(localStorage.getItem('layera_todo_pos') || 'null'); } catch { return null; }
  })();
  box.style.right = savedPos ? 'auto' : '24px';
  box.style.bottom = savedPos ? 'auto' : '78px';
  if (savedPos) {
    box.style.left = `${savedPos.x}px`;
    box.style.top = `${savedPos.y}px`;
  }

  box.innerHTML = `
    <div class="ltodo-head" id="ltodoDragHandle">
      <div class="ltodo-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        <span>Layera To-Do</span>
        <span class="ltodo-count" id="ltodoCount">0</span>
      </div>
      <div class="ltodo-head-btns">
        <button class="ltodo-icon-btn" id="ltodoMinBtn" title="Minimize">&minus;</button>
        <button class="ltodo-icon-btn" id="ltodoCloseBtn" title="Close">&times;</button>
      </div>
    </div>
    <div class="ltodo-body">
      <div class="ltodo-add-row">
        <input type="text" id="ltodoInput" class="ltodo-input" placeholder="Add task..." />
        <select id="ltodoTag" class="ltodo-tag-sel">
          <option value="General">General</option>
          <option value="PDF Studio">PDF Studio</option>
          <option value="Pinport">Pinport</option>
        </select>
        <button id="ltodoAddBtn" class="ltodo-add-btn">Add</button>
      </div>
      <div class="ltodo-filters">
        <div class="ltodo-filter-pills">
          <button class="ltodo-filter-btn active" data-tfilter="all">All</button>
          <button class="ltodo-filter-btn" data-tfilter="active">Active</button>
          <button class="ltodo-filter-btn" data-tfilter="done">Done</button>
        </div>
        <button class="ltodo-clear-btn" id="ltodoClearDone">Clear Done</button>
      </div>
      <div class="ltodo-list" id="ltodoList"></div>
    </div>
  `;
  document.body.appendChild(box);

  let todos = [];
  let filter = 'all';

  async function fetchTodos() {
    try {
      const res = await fetch('/api/layera/todos');
      const data = await res.json();
      todos = data.todos || [];
      renderTodos();
    } catch {}
  }

  function renderTodos() {
    const listEl = document.getElementById('ltodoList');
    const countEl = document.getElementById('ltodoCount');
    if (!listEl) return;
    const activeCount = todos.filter((t) => !t.done).length;
    if (countEl) countEl.textContent = String(activeCount);
    document.querySelectorAll('[data-todo-badge]').forEach((b) => {
      b.textContent = String(activeCount);
      b.classList.toggle('hidden', activeCount === 0);
    });

    const visible = todos.filter((t) => {
      if (filter === 'active') return !t.done;
      if (filter === 'done') return t.done;
      return true;
    });
    if (!visible.length) {
      listEl.innerHTML = '<div style="font-size:12px;color:#71717a;text-align:center;padding:12px 0;">No tasks here.</div>';
      return;
    }
    listEl.innerHTML = visible.map((t) => `
      <div class="ltodo-item ${t.done ? 'done' : ''}" data-tid="${t.id}">
        <input type="checkbox" ${t.done ? 'checked' : ''} />
        <span class="ltodo-text">${t.text.replace(/</g, '&lt;')}</span>
        <span class="ltodo-tag">${t.tag || 'General'}</span>
        <button class="ltodo-del" title="Delete">&times;</button>
      </div>
    `).join('');

    listEl.querySelectorAll('.ltodo-item').forEach((row) => {
      const id = row.dataset.tid;
      row.querySelector('input[type="checkbox"]').addEventListener('change', async (e) => {
        const res = await fetch(`/api/layera/todos/${encodeURIComponent(id)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ done: e.target.checked }),
        });
        const d = await res.json();
        todos = d.todos || todos;
        renderTodos();
      });
      row.querySelector('.ltodo-del').addEventListener('click', async () => {
        const res = await fetch(`/api/layera/todos/${encodeURIComponent(id)}`, { method: 'DELETE' });
        const d = await res.json();
        todos = d.todos || todos;
        renderTodos();
      });
    });
  }

  async function addTodo() {
    const inp = document.getElementById('ltodoInput');
    const tagSel = document.getElementById('ltodoTag');
    const text = (inp?.value || '').trim();
    if (!text) return;
    inp.value = '';
    const res = await fetch('/api/layera/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, tag: tagSel?.value || 'General' }),
    });
    const d = await res.json();
    todos = d.todos || todos;
    renderTodos();
  }

  document.getElementById('ltodoAddBtn').addEventListener('click', addTodo);
  document.getElementById('ltodoInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTodo();
  });
  document.getElementById('ltodoClearDone').addEventListener('click', async () => {
    const res = await fetch('/api/layera/todos', { method: 'DELETE' });
    const d = await res.json();
    todos = d.todos || [];
    renderTodos();
  });
  document.querySelectorAll('.ltodo-filter-btn').forEach((b) => {
    b.addEventListener('click', () => {
      filter = b.dataset.tfilter;
      document.querySelectorAll('.ltodo-filter-btn').forEach((x) => x.classList.toggle('active', x === b));
      renderTodos();
    });
  });
  document.getElementById('ltodoMinBtn').addEventListener('click', () => box.classList.toggle('minimized'));
  document.getElementById('ltodoCloseBtn').addEventListener('click', () => {
    box.classList.add('hidden');
    localStorage.setItem('layera_todo_open', 'false');
  });

  // Draggable header
  const handle = document.getElementById('ltodoDragHandle');
  let drag = null;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    const rect = box.getBoundingClientRect();
    box.style.right = 'auto';
    box.style.bottom = 'auto';
    box.style.left = `${rect.left}px`;
    box.style.top = `${rect.top}px`;
    drag = { startX: e.clientX, startY: e.clientY, origL: rect.left, origT: rect.top };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const nx = Math.max(8, Math.min(window.innerWidth - box.offsetWidth - 8, drag.origL + (e.clientX - drag.startX)));
    const ny = Math.max(8, Math.min(window.innerHeight - 44, drag.origT + (e.clientY - drag.startY)));
    box.style.left = `${nx}px`;
    box.style.top = `${ny}px`;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    localStorage.setItem('layera_todo_pos', JSON.stringify({ x: parseInt(box.style.left, 10), y: parseInt(box.style.top, 10) }));
  });

  window.LayeraTodo = {
    open() {
      box.classList.remove('hidden', 'minimized');
      localStorage.setItem('layera_todo_open', 'true');
      fetchTodos();
    },
    close() {
      box.classList.add('hidden');
      localStorage.setItem('layera_todo_open', 'false');
    },
    toggle() {
      if (box.classList.contains('hidden')) this.open();
      else this.close();
    },
    refresh: fetchTodos,
  };

  if (localStorage.getItem('layera_todo_open') === 'true') {
    box.classList.remove('hidden');
  }
  fetchTodos();
})();
