(() => {
  const DEFAULT_LAYOUT = [
    { id: 'telemetry',  col: 1, row: 1, colSpan: 4, rowSpan: 2, visible: true,  variant: 'digital' },
    { id: 'search',     col: 5, row: 1, colSpan: 5, rowSpan: 2, visible: true,  variant: 'glass' },
    { id: 'workspaces', col: 10,row: 1, colSpan: 3, rowSpan: 2, visible: true,  variant: 'pills' },
    { id: 'pinned',     col: 1, row: 3, colSpan: 12,rowSpan: 1, visible: true,  variant: 'cards' },
    { id: 'links',      col: 1, row: 4, colSpan: 8, rowSpan: 3, visible: true,  variant: 'cards' },
    { id: 'notes',      col: 9, row: 4, colSpan: 4, rowSpan: 3, visible: true,  variant: 'glass' },
    { id: 'todo',       col: 9, row: 4, colSpan: 4, rowSpan: 3, visible: false, variant: 'checklist' }
  ];

  const PRESETS = [
    {
      id: 'neon', name: 'Neon Deck', sub: 'Cyan · Digital HUD · Loop',
      mode: 'dark', accent: 'cyan', blur: 16, opacity: 0.56,
      bgUrl: 'https://assets.mixkit.co/videos/preview/mixkit-neon-lights-in-a-city-at-night-4191-large.mp4',
      layout: DEFAULT_LAYOUT
    },
    {
      id: 'minimal', name: 'Minimal HUD', sub: 'Emerald · Reloj Pared',
      mode: 'dark', accent: 'emerald', blur: 12, opacity: 0.48, bgUrl: '',
      layout: [
        { id: 'telemetry',  col: 1, row: 1, colSpan: 4, rowSpan: 3, visible: true,  variant: 'analog' },
        { id: 'search',     col: 5, row: 2, colSpan: 8, rowSpan: 2, visible: true,  variant: 'glass' },
        { id: 'pinned',     col: 5, row: 4, colSpan: 8, rowSpan: 1, visible: true,  variant: 'cards' },
        { id: 'notes',      col: 1, row: 4, colSpan: 4, rowSpan: 3, visible: true,  variant: 'mono' },
        { id: 'links',      col: 5, row: 5, colSpan: 8, rowSpan: 2, visible: true,  variant: 'cards' },
        { id: 'workspaces', col: 10,row: 1, colSpan: 3, rowSpan: 1, visible: false, variant: 'pills' },
        { id: 'todo',       col: 1, row: 4, colSpan: 4, rowSpan: 2, visible: false, variant: 'checklist' }
      ]
    },
    {
      id: 'kawaii', name: 'Aesthetic / Kawaii', sub: 'Sakura · Reloj Pared',
      mode: 'dark', accent: 'sakura', blur: 18, opacity: 0.54, bgUrl: '',
      layout: [
        { id: 'telemetry',  col: 1, row: 1, colSpan: 3, rowSpan: 3, visible: true,  variant: 'analog' },
        { id: 'search',     col: 4, row: 1, colSpan: 6, rowSpan: 2, visible: true,  variant: 'glass' },
        { id: 'workspaces', col: 10,row: 1, colSpan: 3, rowSpan: 2, visible: true,  variant: 'pills' },
        { id: 'pinned',     col: 4, row: 3, colSpan: 9, rowSpan: 1, visible: true,  variant: 'cards' },
        { id: 'links',      col: 4, row: 4, colSpan: 9, rowSpan: 3, visible: true,  variant: 'cards' },
        { id: 'notes',      col: 1, row: 4, colSpan: 3, rowSpan: 3, visible: true,  variant: 'glass' },
        { id: 'todo',       col: 1, row: 4, colSpan: 3, rowSpan: 2, visible: false, variant: 'checklist' }
      ]
    },
    {
      id: 'gamer', name: 'Gamer Rig', sub: 'Amber · Tasks + Split',
      mode: 'dark', accent: 'amber', blur: 15, opacity: 0.65, bgUrl: '',
      layout: [
        { id: 'telemetry',  col: 1, row: 1, colSpan: 3, rowSpan: 2, visible: true,  variant: 'split' },
        { id: 'search',     col: 4, row: 1, colSpan: 6, rowSpan: 2, visible: true,  variant: 'glass' },
        { id: 'workspaces', col: 10,row: 1, colSpan: 3, rowSpan: 2, visible: true,  variant: 'pills' },
        { id: 'links',      col: 1, row: 3, colSpan: 8, rowSpan: 4, visible: true,  variant: 'cards' },
        { id: 'todo',       col: 9, row: 3, colSpan: 4, rowSpan: 2, visible: true,  variant: 'checklist' },
        { id: 'notes',      col: 9, row: 5, colSpan: 4, rowSpan: 2, visible: true,  variant: 'mono' },
        { id: 'pinned',     col: 1, row: 3, colSpan: 8, rowSpan: 1, visible: false, variant: 'cards' }
      ]
    },
    {
      id: 'anime', name: 'Anime Epic', sub: 'Violet · Cinemático',
      mode: 'dark', accent: 'violet', blur: 17, opacity: 0.52, bgUrl: '',
      layout: [
        { id: 'search',     col: 3, row: 1, colSpan: 8, rowSpan: 2, visible: true,  variant: 'glass' },
        { id: 'telemetry',  col: 1, row: 1, colSpan: 2, rowSpan: 2, visible: true,  variant: 'minimal' },
        { id: 'workspaces', col: 11,row: 1, colSpan: 2, rowSpan: 2, visible: true,  variant: 'pills' },
        { id: 'links',      col: 1, row: 3, colSpan: 12,rowSpan: 3, visible: true,  variant: 'cards' },
        { id: 'pinned',     col: 1, row: 6, colSpan: 8, rowSpan: 1, visible: true,  variant: 'cards' },
        { id: 'notes',      col: 9, row: 6, colSpan: 4, rowSpan: 1, visible: true,  variant: 'glass' },
        { id: 'todo',       col: 9, row: 4, colSpan: 4, rowSpan: 2, visible: false, variant: 'checklist' }
      ]
    }
  ];

  const DEFAULT_STATE = {
    version: 3, activeWorkspace: 'dev', mode: 'dark', accent: 'violet', blur: 15, opacity: 0.62, bgUrl: '', focusMode: false,
    layout: structuredClone(DEFAULT_LAYOUT),
    workspaces: {
      dev: {
        name: 'Dev', operator: 'RAB', notes: '', todos: [],
        links: [
          { id: '1', title: 'GitHub', url: 'https://github.com', category: 'dev', iconType: 'auto', icon: '', pinned: true },
          { id: '2', title: 'Vercel', url: 'https://vercel.com', category: 'dev', iconType: 'auto', icon: '', pinned: true },
          { id: '3', title: 'ChatGPT', url: 'https://chatgpt.com', category: 'ai', iconType: 'auto', icon: '', pinned: true },
          { id: '4', title: 'Gemini', url: 'https://gemini.google.com', category: 'ai', iconType: 'auto', icon: '', pinned: false },
          { id: '5', title: 'YT Music', url: 'https://music.youtube.com', category: 'media', iconType: 'auto', icon: '', pinned: false }
        ]
      }
    }
  };

  const VARIANTS = {
    telemetry: ['digital', 'analog', 'split', 'minimal'],
    notes: ['glass', 'mono'],
    links: ['cards'],
    pinned: ['cards']
  };

  let state = structuredClone(DEFAULT_STATE), undoLayout = null, editing = false, activeCat = 'all', ctxTargetId = null, cmdList = [], cmdIdx = 0;
  const ws = () => state.workspaces[state.activeWorkspace] || Object.values(state.workspaces)[0];
  const normalizeUrl = (raw) => { const v = String(raw || '').trim(); return !v ? 'https://google.com' : (/^https?:\/\//i.test(v) ? v : `https://${v}`); };
  const domainOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return 'google.com'; } };
  const faviconOf = (item) => item.iconType === 'custom' && item.icon ? item.icon : (item.iconType === 'direct' ? `https://${domainOf(item.url)}/favicon.ico` : (window.RGSVault.getFavicon(domainOf(item.url)) || `https://www.google.com/s2/favicons?domain=${domainOf(item.url)}&sz=128`));

  async function persist(snap = true) {
    document.getElementById('vault-badge').textContent = 'SAVING';
    await window.RGSVault.saveState(state, snap);
    document.getElementById('vault-badge').textContent = 'SYNCED';
    renderSnapshots();
  }

  function runSearch(query) {
    if (typeof chrome !== 'undefined' && chrome.search?.query) { try { chrome.search.query({ text: query, disposition: 'CURRENT_TAB' }); return; } catch {} }
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }

  function syncCatSlider() {
    const active = document.querySelector('#cat-bar .cat-chip.active'), slider = document.getElementById('cat-slider');
    if (!active || !slider) return;
    slider.style.width = `${active.offsetWidth}px`;
    slider.style.transform = `translateX(${active.offsetLeft - 3}px)`;
  }

  /* Reloj continuo suave (SVG analog + digital + split) */
  let clockRaf = 0;
  function updateClockLoop() {
    if (document.visibilityState === 'visible') {
      const now = new Date();
      const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds(), ms = now.getMilliseconds();
      const hm = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
      document.getElementById('live-clock').textContent = hm;
      document.getElementById('clock-hh').textContent = String(h).padStart(2,'0');
      document.getElementById('clock-mm').textContent = String(m).padStart(2,'0');

      const secDeg = (s + ms / 1000) * 6;
      const minDeg = (m + s / 60) * 6;
      const hrDeg = ((h % 12) + m / 60) * 30;
      document.getElementById('hand-sec').style.transform = `rotate(${secDeg}deg)`;
      document.getElementById('hand-min').style.transform = `rotate(${minDeg}deg)`;
      document.getElementById('hand-hour').style.transform = `rotate(${hrDeg}deg)`;
    }
    clockRaf = requestAnimationFrame(updateClockLoop);
  }

  function attachEditorControls() {
    document.querySelectorAll('#bento-grid .tile').forEach((tile) => {
      const id = tile.dataset.widget;
      if (tile.querySelector('.win-edit-bar')) return;

      const bar = document.createElement('div'); bar.className = 'win-edit-bar ui-lock';
      const handle = document.createElement('span'); handle.className = 'win-drag-handle'; handle.textContent = '⠿';
      bar.appendChild(handle);

      const vars = VARIANTS[id];
      if (vars) {
        const sel = document.createElement('select');
        vars.forEach((v) => { const o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o); });
        const cfg = state.layout.find((x) => x.id === id);
        if (cfg) sel.value = cfg.variant || vars[0];
        sel.addEventListener('change', () => {
          const item = state.layout.find((x) => x.id === id);
          if (item) { item.variant = sel.value; persist(false); applyLayout(); }
        });
        bar.appendChild(sel);
      }

      const hideBtn = document.createElement('button'); hideBtn.type = 'button'; hideBtn.textContent = '×';
      hideBtn.addEventListener('click', () => {
        const item = state.layout.find((x) => x.id === id);
        if (item) { item.visible = false; persist(false); applyLayout(); }
      });
      bar.appendChild(hideBtn);

      const resize = document.createElement('div'); resize.className = 'win-resize-handle ui-lock';
      tile.append(bar, resize);

      /* Arrastre libre con snap al soltar */
      handle.addEventListener('pointerdown', (e) => {
        if (!editing) return;
        e.preventDefault();
        undoLayout = structuredClone(state.layout);
        const grid = document.getElementById('bento-grid'), ghost = document.getElementById('snap-ghost');
        const rect = grid.getBoundingClientRect(), startX = e.clientX, startY = e.clientY;
        const cfg = state.layout.find((x) => x.id === id); if (!cfg) return;

        function onMove(ev) {
          const dx = ev.clientX - startX, dy = ev.clientY - startY;
          tile.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          const cellW = rect.width / 12, cellH = rect.height / 6;
          const col = Math.min(13 - cfg.colSpan, Math.max(1, Math.round((tile.offsetLeft + dx) / cellW) + 1));
          const row = Math.min(7 - cfg.rowSpan, Math.max(1, Math.round((tile.offsetTop + dy) / cellH) + 1));
          ghost.classList.add('active');
          ghost.style.left = `${(col - 1) * cellW}px`; ghost.style.top = `${(row - 1) * cellH}px`;
          ghost.style.width = `${cfg.colSpan * cellW}px`; ghost.style.height = `${cfg.rowSpan * cellH}px`;
          tile.dataset.snapCol = String(col); tile.dataset.snapRow = String(row);
        }
        function onUp() {
          window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
          tile.style.transform = ''; ghost.classList.remove('active');
          cfg.col = Number(tile.dataset.snapCol || cfg.col);
          cfg.row = Number(tile.dataset.snapRow || cfg.row);
          persist(false); applyLayout();
        }
        window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
      });

      /* Resize con snap al soltar */
      resize.addEventListener('pointerdown', (e) => {
        if (!editing) return;
        e.preventDefault();
        undoLayout = structuredClone(state.layout);
        const grid = document.getElementById('bento-grid'), ghost = document.getElementById('snap-ghost');
        const rect = grid.getBoundingClientRect(), cfg = state.layout.find((x) => x.id === id); if (!cfg) return;
        const cellW = rect.width / 12, cellH = rect.height / 6;

        function onMove(ev) {
          const spanC = Math.min(13 - cfg.col, Math.max(2, Math.round((ev.clientX - tile.getBoundingClientRect().left) / cellW)));
          const spanR = Math.min(7 - cfg.row, Math.max(1, Math.round((ev.clientY - tile.getBoundingClientRect().top) / cellH)));
          ghost.classList.add('active');
          ghost.style.left = `${(cfg.col - 1) * cellW}px`; ghost.style.top = `${(cfg.row - 1) * cellH}px`;
          ghost.style.width = `${spanC * cellW}px`; ghost.style.height = `${spanR * cellH}px`;
          tile.dataset.snapSpanC = String(spanC); tile.dataset.snapSpanR = String(spanR);
        }
        function onUp() {
          window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
          ghost.classList.remove('active');
          cfg.colSpan = Number(tile.dataset.snapSpanC || cfg.colSpan);
          cfg.rowSpan = Number(tile.dataset.snapSpanR || cfg.rowSpan);
          persist(false); applyLayout();
        }
        window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
      });
    });
  }

  function applyLayout() {
    const grid = document.getElementById('bento-grid');
    grid.classList.toggle('editing', editing);
    const pinnedCount = ws().links.filter((l) => l.pinned).length;

    (state.layout || DEFAULT_LAYOUT).forEach((cfg) => {
      const el = grid.querySelector(`[data-widget="${cfg.id}"]`); if (!el) return;
      el.dataset.variant = cfg.variant || 'cards';
      el.style.gridColumn = `${cfg.col} / span ${cfg.colSpan}`;
      el.style.gridRow = `${cfg.row} / span ${cfg.rowSpan}`;
      const hideEmptyPinned = cfg.id === 'pinned' && pinnedCount === 0 && !editing;
      el.style.display = (cfg.visible && !hideEmptyPinned) ? '' : 'none';

      if (cfg.id === 'telemetry') {
        const v = cfg.variant || 'digital';
        el.querySelector('.clock-digital').hidden = v !== 'digital' && v !== 'minimal';
        el.querySelector('.clock-split').hidden = v !== 'split';
        el.querySelector('.clock-analog').hidden = v !== 'analog';
      }
    });
  }

  function applyTheme() {
    document.body.dataset.mode = state.mode || 'dark';
    document.body.dataset.accent = state.accent || 'violet';
    document.body.classList.toggle('focus-mode', Boolean(state.focusMode));
    document.documentElement.style.setProperty('--blur', `${state.blur ?? 15}px`);
    document.documentElement.style.setProperty('--glass-alpha', String(state.opacity ?? 0.62));
    window.RGSMediaBG.applyBackground(state.bgUrl);

    const cur = ws();
    document.getElementById('live-greeting').textContent = `HOLA · ${(cur.operator || 'RAB').toUpperCase()}`;
    document.getElementById('live-ws-tag').textContent = cur.name.toUpperCase();
    document.getElementById('quick-notes').value = cur.notes || '';
    document.getElementById('cfg-operator').value = cur.operator || 'RAB';
    document.getElementById('cfg-mode').value = state.mode || 'dark';
    document.getElementById('cfg-accent').value = state.accent || 'violet';
    document.getElementById('cfg-blur').value = String(state.blur ?? 15);
    document.getElementById('blur-val').textContent = String(state.blur ?? 15);
    const pct = Math.round((state.opacity ?? 0.62) * 100);
    document.getElementById('cfg-opacity').value = String(pct); document.getElementById('opacity-val').textContent = String(pct);
    document.getElementById('cfg-bg-url').value = String(state.bgUrl || '').startsWith('idb:') ? 'Archivo local (Vault)' : (state.bgUrl || '');
    document.getElementById('cfg-focus').checked = Boolean(state.focusMode);
  }

  function makeCard(item) {
    const a = document.createElement('a'); a.className = 'link-card'; a.href = item.url;
    const img = document.createElement('img'); img.alt = item.title; img.loading = 'lazy'; img.src = faviconOf(item);
    img.addEventListener('load', () => window.RGSVault.setFavicon(domainOf(item.url), img.src));
    img.addEventListener('error', () => { img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domainOf(item.url))}&sz=128`; });
    const sp = document.createElement('span'); sp.textContent = item.title; a.append(img, sp);
    a.addEventListener('contextmenu', (e) => {
      e.preventDefault(); ctxTargetId = item.id;
      const m = document.getElementById('ctx-menu');
      m.style.left = `${Math.min(e.clientX, innerWidth - 180)}px`; m.style.top = `${Math.min(e.clientY, innerHeight - 170)}px`;
      m.classList.add('open');
    });
    return a;
  }

  function renderPresets() {
    const box = document.getElementById('preset-grid'); box.innerHTML = '';
    PRESETS.forEach((p) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'preset-card';
      b.innerHTML = `<strong>${p.name}</strong><span>${p.sub}</span>`;
      b.addEventListener('click', () => {
        undoLayout = structuredClone(state.layout);
        state.mode = p.mode; state.accent = p.accent; state.blur = p.blur; state.opacity = p.opacity;
        state.bgUrl = p.bgUrl; state.layout = structuredClone(p.layout);
        persist(false); renderAll();
        document.getElementById('drawer-msg').textContent = `Preset "${p.name}" aplicado.`;
      });
      box.appendChild(b);
    });
  }

  function renderAll() {
    applyTheme();
    const entries = Object.entries(state.workspaces);
    document.getElementById('ws-count').textContent = String(entries.length);
    const pills = document.getElementById('ws-pills'); pills.innerHTML = '';
    entries.forEach(([k, d]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = `ws-pill ui-lock ${k === state.activeWorkspace ? 'active' : ''}`;
      b.textContent = d.name; b.addEventListener('click', () => { state.activeWorkspace = k; persist(false); renderAll(); });
      pills.appendChild(b);
    });
    const list = ws().links, pinned = list.filter((l) => l.pinned), filtered = list.filter((l) => activeCat === 'all' || l.category === activeCat);
    document.getElementById('pinned-count').textContent = String(pinned.length);
    const pRow = document.getElementById('pinned-row'); pRow.innerHTML = ''; pinned.forEach((i) => pRow.appendChild(makeCard(i)));
    const grid = document.getElementById('links-grid'); grid.innerHTML = ''; filtered.forEach((i) => grid.appendChild(makeCard(i)));
    renderTodos(); renderManagers(); applyLayout(); syncCatSlider();
  }

  function renderTodos() {
    const todos = ws().todos || [];
    document.getElementById('todo-count').textContent = `${todos.filter((t) => t.done).length}/${todos.length}`;
    const ul = document.getElementById('todo-list'); ul.innerHTML = '';
    todos.forEach((t) => {
      const li = document.createElement('li'); li.className = `todo-item ${t.done ? 'done' : ''}`;
      const cb = document.createElement('button'); cb.type = 'button'; cb.className = 'todo-cb ui-lock';
      cb.addEventListener('click', () => { t.done = !t.done; persist(false); renderTodos(); });
      const sp = document.createElement('span'); sp.textContent = t.text;
      const del = document.createElement('button'); del.type = 'button'; del.className = 'todo-del ui-lock'; del.textContent = '×';
      del.addEventListener('click', () => { ws().todos = ws().todos.filter((x) => x.id !== t.id); persist(false); renderTodos(); });
      li.append(cb, sp, del); ul.appendChild(li);
    });
  }

  function renderManagers() {
    const wsBox = document.getElementById('ws-manager-list'); wsBox.innerHTML = '';
    const keys = Object.keys(state.workspaces);
    keys.forEach((k) => {
      const row = document.createElement('div'); row.className = 'mgr-row';
      const inp = document.createElement('input'); inp.className = 'inp'; inp.value = state.workspaces[k].name;
      inp.addEventListener('change', () => { state.workspaces[k].name = inp.value.trim() || k; persist(true); renderAll(); });
      const del = document.createElement('button'); del.type = 'button'; del.className = 'btn danger ui-lock'; del.textContent = '×'; del.disabled = keys.length <= 1;
      del.addEventListener('click', () => { delete state.workspaces[k]; if (state.activeWorkspace === k) state.activeWorkspace = Object.keys(state.workspaces)[0]; persist(true); renderAll(); });
      row.append(inp, del); wsBox.appendChild(row);
    });
    const lBox = document.getElementById('links-manager-list'); lBox.innerHTML = '';
    ws().links.forEach((item) => {
      const row = document.createElement('div'); row.className = 'mgr-row';
      row.innerHTML = `<span class="ui-lock">${item.pinned ? '★ ' : ''}${item.title}</span>`;
      const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'btn ui-lock'; ed.textContent = 'Editar';
      ed.addEventListener('click', () => openLinkModal(item));
      row.appendChild(ed); lBox.appendChild(row);
    });
  }

  async function renderSnapshots() {
    const snaps = await window.RGSVault.listSnapshots(), box = document.getElementById('snap-list'); box.innerHTML = '';
    snaps.slice(0, 5).forEach((s) => {
      const row = document.createElement('div'); row.className = 'mgr-row';
      const hm = new Date(s.ts).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
      row.innerHTML = `<span class="ui-lock">${hm} · ${s.totalLinks} links</span>`;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ui-lock'; b.textContent = 'Restaurar';
      b.addEventListener('click', async () => { state = s.state; await persist(false); renderAll(); });
      row.appendChild(b); box.appendChild(row);
    });
  }

  /* Eventos UI */
  const drawer = document.getElementById('settings-drawer');
  document.getElementById('btn-gear').addEventListener('click', () => drawer.classList.toggle('open'));
  document.getElementById('close-drawer').addEventListener('click', () => drawer.classList.remove('open'));
  document.querySelectorAll('.dtab').forEach((t) => t.addEventListener('click', () => {
    document.querySelectorAll('.dtab, .dpanel').forEach((x) => x.classList.remove('active'));
    t.classList.add('active'); document.querySelector(`.dpanel[data-panel="${t.dataset.tab}"]`).classList.add('active');
  }));

  document.getElementById('btn-toggle-editor').addEventListener('click', (e) => {
    editing = !editing;
    e.target.textContent = editing ? 'Guardar y Salir del Editor' : 'Activar Editor Visual (Arrastrar + Resize)';
    if (!editing) persist(false);
    applyLayout();
  });
  document.getElementById('btn-undo-layout').addEventListener('click', () => { if (!undoLayout) return; state.layout = undoLayout; undoLayout = null; persist(false); applyLayout(); });
  document.getElementById('btn-reset-layout').addEventListener('click', () => { undoLayout = structuredClone(state.layout); state.layout = structuredClone(DEFAULT_LAYOUT); persist(false); applyLayout(); });

  document.getElementById('cfg-operator').addEventListener('change', (e) => { ws().operator = e.target.value.trim() || 'RAB'; persist(false); applyTheme(); });
  document.getElementById('cfg-mode').addEventListener('change', (e) => { state.mode = e.target.value; persist(false); applyTheme(); });
  document.getElementById('cfg-accent').addEventListener('change', (e) => { state.accent = e.target.value; persist(false); applyTheme(); syncCatSlider(); });
  document.getElementById('cfg-blur').addEventListener('input', (e) => { state.blur = Number(e.target.value); applyTheme(); });
  document.getElementById('cfg-blur').addEventListener('change', () => persist(false));
  document.getElementById('cfg-opacity').addEventListener('input', (e) => { state.opacity = Number(e.target.value) / 100; applyTheme(); });
  document.getElementById('cfg-opacity').addEventListener('change', () => persist(false));
  document.getElementById('cfg-bg-url').addEventListener('change', (e) => { state.bgUrl = e.target.value.trim(); persist(false); applyTheme(); });
  document.getElementById('btn-clear-bg').addEventListener('click', () => { state.bgUrl = ''; persist(false); applyTheme(); });
  document.getElementById('cfg-bg-file').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    state.bgUrl = await window.RGSVault.saveBackgroundBlob(f);
    await persist(false); applyTheme();
  });
  document.getElementById('cfg-focus').addEventListener('change', (e) => { state.focusMode = e.target.checked; persist(false); applyTheme(); applyLayout(); });

  document.getElementById('ws-create-btn').addEventListener('click', () => {
    const inp = document.getElementById('ws-create-name'), name = inp.value.trim(); if (!name) return;
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-${Date.now().toString().slice(-3)}`;
    state.workspaces[slug] = { name, operator: ws().operator, notes: '', todos: [], links: [] };
    state.activeWorkspace = slug; inp.value = ''; persist(true); renderAll();
  });

  const dl = (obj, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })); a.download = name; a.click(); };
  document.getElementById('btn-export-theme').addEventListener('click', () => dl({ packType: 'rgs-theme-v3', mode: state.mode, accent: state.accent, blur: state.blur, opacity: state.opacity, bgUrl: state.bgUrl, layout: state.layout }, 'rgs-glass-theme.json'));
  document.getElementById('btn-export-full').addEventListener('click', () => dl(state, `rgs-glass-vault-${new Date().toISOString().slice(0,10)}.json`));
  document.getElementById('input-import-pack').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = async () => {
      const p = window.RGSVault.parseJSON(rd.result); if (!p) return;
      if (p.packType === 'rgs-theme-v3') {
        state.mode = p.mode || state.mode; state.accent = p.accent || state.accent;
        state.blur = p.blur ?? state.blur; state.opacity = p.opacity ?? state.opacity;
        if (typeof p.bgUrl === 'string') state.bgUrl = p.bgUrl;
        if (Array.isArray(p.layout)) state.layout = p.layout;
      } else if (window.RGSVault.validState(p)) state = p;
      await persist(true); renderAll();
    };
    rd.readAsText(f);
  });
  document.getElementById('btn-restore-latest').addEventListener('click', async () => { const s = await window.RGSVault.listSnapshots(); if (!s.length) return; state = s[0].state; await persist(false); renderAll(); });

  const modal = document.getElementById('link-modal');
  function openLinkModal(item = null) {
    document.getElementById('modal-heading').textContent = item ? 'Editar acceso' : 'Nuevo acceso';
    document.getElementById('m-id').value = item?.id || ''; document.getElementById('m-title').value = item?.title || '';
    document.getElementById('m-url').value = item?.url || ''; document.getElementById('m-cat').value = item?.category || 'dev';
    document.getElementById('m-icon-type').value = item?.iconType || 'auto'; document.getElementById('m-icon-url').value = item?.icon || '';
    document.getElementById('m-custom-box').style.display = item?.iconType === 'custom' ? 'block' : 'none';
    document.getElementById('m-pinned').checked = Boolean(item?.pinned);
    document.getElementById('m-delete').style.display = item ? 'inline-flex' : 'none';
    modal.classList.add('open');
  }
  document.getElementById('btn-new-link').addEventListener('click', () => openLinkModal(null));
  document.getElementById('m-cancel').addEventListener('click', () => modal.classList.remove('open'));
  document.getElementById('m-icon-type').addEventListener('change', (e) => { document.getElementById('m-custom-box').style.display = e.target.value === 'custom' ? 'block' : 'none'; });
  document.getElementById('m-save').addEventListener('click', () => {
    const title = document.getElementById('m-title').value.trim(); if (!title) return;
    const id = document.getElementById('m-id').value || String(Date.now());
    const rec = { id, title, url: normalizeUrl(document.getElementById('m-url').value), category: document.getElementById('m-cat').value, iconType: document.getElementById('m-icon-type').value, icon: document.getElementById('m-icon-url').value.trim(), pinned: document.getElementById('m-pinned').checked };
    const arr = ws().links, i = arr.findIndex((x) => x.id === id);
    if (i > -1) arr[i] = rec; else arr.push(rec);
    persist(true); renderAll(); modal.classList.remove('open');
  });
  document.getElementById('m-delete').addEventListener('click', () => { ws().links = ws().links.filter((x) => x.id !== document.getElementById('m-id').value); persist(true); renderAll(); modal.classList.remove('open'); });

  document.addEventListener('click', (e) => { const m = document.getElementById('ctx-menu'); if (!m.contains(e.target)) m.classList.remove('open'); });
  document.querySelectorAll('#ctx-menu button').forEach((btn) => btn.addEventListener('click', () => {
    const arr = ws().links, item = arr.find((x) => x.id === ctxTargetId);
    document.getElementById('ctx-menu').classList.remove('open');
    if (!item) return;
    if (btn.dataset.act === 'pin') item.pinned = !item.pinned;
    if (btn.dataset.act === 'edit') return openLinkModal(item);
    if (btn.dataset.act === 'dup') arr.push({ ...item, id: String(Date.now()), title: `${item.title} 2`, pinned: false });
    if (btn.dataset.act === 'del') ws().links = arr.filter((x) => x.id !== item.id);
    persist(true); renderAll();
  }));

  const omni = document.getElementById('omni-input');
  omni.addEventListener('input', () => {
    const q = omni.value.trim().toLowerCase(), drawerCmd = document.getElementById('cmd-drawer');
    document.getElementById('cmd-tag').textContent = q.startsWith('/') ? 'CMD' : 'SEARCH';
    if (!q.startsWith('/')) { drawerCmd.classList.remove('open'); cmdList = []; return; }
    cmdList = [
      { label: '/focus · Focus Mode', run: () => { state.focusMode = !state.focusMode; persist(false); applyTheme(); applyLayout(); } },
      { label: '/edit · Alternar Editor Visual', run: () => document.getElementById('btn-toggle-editor').click() },
      { label: '/pack · Exportar Tema', run: () => dl({ packType: 'rgs-theme-v3', mode: state.mode, accent: state.accent, blur: state.blur, opacity: state.opacity, bgUrl: state.bgUrl, layout: state.layout }, 'rgs-glass-theme.json') }
    ].filter((c) => c.label.toLowerCase().includes(q));
    cmdIdx = 0; drawerCmd.innerHTML = '';
    cmdList.forEach((c, i) => {
      const d = document.createElement('div'); d.className = `cmd-item ${i === cmdIdx ? 'active' : ''}`;
      d.innerHTML = `<span>${c.label}</span><span>RUN</span>`;
      d.addEventListener('click', () => { c.run(); drawerCmd.classList.remove('open'); omni.value = ''; });
      drawerCmd.appendChild(d);
    });
    drawerCmd.classList.toggle('open', cmdList.length > 0);
  });
  omni.addEventListener('keydown', (e) => {
    const v = omni.value.trim(); if (!v) return;
    if (e.key === 'ArrowDown' && cmdList.length) { e.preventDefault(); cmdIdx = (cmdIdx + 1) % cmdList.length; omni.dispatchEvent(new Event('input')); }
    else if (e.key === 'Enter') {
      if (v.startsWith('/') && cmdList[cmdIdx]) cmdList[cmdIdx].run(); else if (!v.startsWith('/')) runSearch(v);
      omni.value = ''; document.getElementById('cmd-drawer').classList.remove('open');
    }
  });
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); omni.focus(); omni.select(); } });

  document.querySelectorAll('#cat-bar .cat-chip').forEach((chip) => chip.addEventListener('click', () => {
    document.querySelectorAll('#cat-bar .cat-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active'); activeCat = chip.dataset.cat; renderAll();
  }));
  window.addEventListener('resize', syncCatSlider);

  document.getElementById('quick-notes').addEventListener('input', (e) => { ws().notes = e.target.value; persist(false); });
  document.getElementById('todo-add-btn').addEventListener('click', () => {
    const inp = document.getElementById('todo-input'), text = inp.value.trim(); if (!text) return;
    ws().todos = ws().todos || []; ws().todos.push({ id: String(Date.now()), text, done: false });
    inp.value = ''; persist(false); renderTodos();
  });

  function tickDateWeather() {
    const now = new Date();
    document.getElementById('live-date').textContent = now.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
    fetch('https://api.open-meteo.com/v1/forecast?latitude=19.5312&longitude=-96.9159&current_weather=true')
      .then((r) => r.json()).then((d) => { if (d.current_weather) document.getElementById('live-weather').textContent = `Xalapa ${Math.round(d.current_weather.temperature)}°C`; }).catch(() => {});
  }

  window.addEventListener('DOMContentLoaded', async () => {
    state = await window.RGSVault.loadState(DEFAULT_STATE);
    await persist(false); renderPresets(); attachEditorControls(); renderAll(); renderSnapshots();
    updateClockLoop(); tickDateWeather(); setInterval(tickDateWeather, 900000);
  });
})();