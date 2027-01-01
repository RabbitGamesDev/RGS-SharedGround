(() => {
  const DB_NAME = 'rgs_bento_v3_vault', DB_VERSION = 2;
  const STORE_STATE = 'state', STORE_SNAPS = 'snapshots', STORE_MEDIA = 'media_blobs';
  const LS_KEY = 'rgs_bento_v3_state', FAV_KEY = 'rgs_bento_v3_favs';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) db.createObjectStore(STORE_STATE, { keyPath: 'id' });
        if (!db.objectStoreNames.contains(STORE_SNAPS)) db.createObjectStore(STORE_SNAPS, { keyPath: 'ts' });
        if (!db.objectStoreNames.contains(STORE_MEDIA)) db.createObjectStore(STORE_MEDIA, { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  const parseJSON = (raw) => { try { return JSON.parse(raw); } catch { return null; } };
  const validState = (s) => s && typeof s === 'object' && s.workspaces && Object.keys(s.workspaces).length > 0 && Object.values(s.workspaces).every((w) => Array.isArray(w.links));

  async function saveState(state, keepSnapshot = true) {
    const clean = structuredClone(state);
    localStorage.setItem(LS_KEY, JSON.stringify(clean));
    if (typeof chrome !== 'undefined' && chrome.storage?.local) { try { chrome.storage.local.set({ [LS_KEY]: clean }); } catch {} }
    try {
      const db = await openDB();
      const tx = db.transaction(keepSnapshot ? [STORE_STATE, STORE_SNAPS] : [STORE_STATE], 'readwrite');
      tx.objectStore(STORE_STATE).put({ id: 'current', state: clean });
      if (keepSnapshot) {
        const ts = Date.now();
        const totalLinks = Object.values(clean.workspaces).reduce((n, w) => n + w.links.length, 0);
        tx.objectStore(STORE_SNAPS).put({ ts, totalLinks, state: clean });
        const keysReq = tx.objectStore(STORE_SNAPS).getAllKeys();
        keysReq.onsuccess = () => {
          const keys = (keysReq.result || []).sort((a, b) => a - b);
          if (keys.length > 12) keys.slice(0, keys.length - 12).forEach((k) => tx.objectStore(STORE_SNAPS).delete(k));
        };
      }
    } catch {}
  }

  async function loadState(defaults) {
    try {
      const db = await openDB();
      const rec = await new Promise((res) => {
        const tx = db.transaction(STORE_STATE, 'readonly');
        const r = tx.objectStore(STORE_STATE).get('current');
        r.onsuccess = () => res(r.result || null);
        r.onerror = () => res(null);
      });
      if (rec && validState(rec.state)) return rec.state;
    } catch {}
    const ls = parseJSON(localStorage.getItem(LS_KEY));
    return validState(ls) ? ls : defaults;
  }

  async function saveBackgroundBlob(file) {
    const db = await openDB();
    await new Promise((res, rej) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      const r = tx.objectStore(STORE_MEDIA).put({ id: 'active_bg', blob: file, mime: file.type, ts: Date.now() });
      r.onsuccess = () => res(); r.onerror = () => rej(r.error);
    });
    return 'idb:active_bg';
  }

  async function getBackgroundBlob(id = 'active_bg') {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const tx = db.transaction(STORE_MEDIA, 'readonly');
        const r = tx.objectStore(STORE_MEDIA).get(id);
        r.onsuccess = () => res(r.result || null); r.onerror = () => res(null);
      });
    } catch { return null; }
  }

  async function listSnapshots() {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const tx = db.transaction(STORE_SNAPS, 'readonly');
        const r = tx.objectStore(STORE_SNAPS).getAll();
        r.onsuccess = () => res((r.result || []).sort((a, b) => b.ts - a.ts));
        r.onerror = () => res([]);
      });
    } catch { return []; }
  }

  const getFavicon = (d) => { const m = parseJSON(localStorage.getItem(FAV_KEY)) || {}; return m[d]?.url || null; };
  const setFavicon = (d, url) => { try { const m = parseJSON(localStorage.getItem(FAV_KEY)) || {}; m[d] = { url, ts: Date.now() }; localStorage.setItem(FAV_KEY, JSON.stringify(m)); } catch {} };

  window.RGSVault = { parseJSON, validState, saveState, loadState, saveBackgroundBlob, getBackgroundBlob, listSnapshots, getFavicon, setFavicon };
})();