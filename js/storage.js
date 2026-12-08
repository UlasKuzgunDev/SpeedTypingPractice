// Statistics storage.
// Primary: a JSON file on the user's computer (File System Access API — Chrome/Edge/Brave/Opera).
// localStorage is always kept as a cache/backup; when files are not supported it is the only store.
const StatsStore = (() => {
  const LS_KEY = "speedTyping.stats";
  const IDB_NAME = "speedTyping";
  const IDB_STORE = "handles";
  const IDB_FILE_KEY = "file";

  // Names used by earlier (Turkish) versions, read once for migration
  const LEGACY_LS_KEY = "hizliYazma.istatistik";
  const LEGACY_IDB = { name: "hizliYazma", store: "tutamac", key: "dosya" };

  const fileSupported = "showSaveFilePicker" in window && "showOpenFilePicker" in window;
  let handle = null;          // FileSystemFileHandle
  let filePermitted = false;  // do we have write permission
  let data = emptyData();
  let writeChain = Promise.resolve();
  const listeners = [];

  function emptyData() {
    return { version: 2, app: "Speed Typing Practice", updatedAt: null, tests: [] };
  }

  // ---------- Legacy format ----------
  // Converts a record saved by an earlier version (Turkish field names) to the current format.
  function migrateTest(old) {
    const rank = RANKS.find(r => r.tr.name === old.derece) || rankForWpm(old.wpm);
    return {
      id: old.id,
      date: old.tarih,
      mode: old.mod === "kelime" ? "words" : "time",
      target: old.hedef,
      lang: old.dil || "tr",
      durationSec: old.sure_sn,
      wpm: old.wpm,
      rawWpm: old.ham_wpm,
      accuracy: old.dogruluk,
      correctWords: old.dogru_kelime,
      wrongWords: old.yanlis_kelime,
      rank: rank.id,
    };
  }

  function validate(obj) {
    if (obj && Array.isArray(obj.testler)) {
      obj = { ...emptyData(), updatedAt: obj.guncelleme ?? null, tests: obj.testler.filter(x => x && x.id).map(migrateTest) };
    }
    if (!obj || !Array.isArray(obj.tests)) throw new Error(t("error_invalid"));
    return { ...emptyData(), ...obj, version: 2, tests: obj.tests.filter(x => x && x.id) };
  }

  function merge(a, b) {
    const byId = new Map();
    for (const test of [...a.tests, ...b.tests]) byId.set(test.id, test);
    const tests = [...byId.values()].sort((x, y) => x.date.localeCompare(y.date));
    return { ...emptyData(), tests };
  }

  // ---------- IndexedDB: remembers the file handle ----------
  function openDb(name, store) {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(store);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbRequest(name, store, mode, fn) {
    const db = await openDb(name, store);
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const req = fn(tx.objectStore(store));
      tx.oncomplete = () => { db.close(); resolve(req && req.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  const idb = (mode, fn) => idbRequest(IDB_NAME, IDB_STORE, mode, fn);
  const saveHandle = h => idb("readwrite", s => s.put(h, IDB_FILE_KEY));
  const removeHandle = () => idb("readwrite", s => s.delete(IDB_FILE_KEY));

  async function loadHandle() {
    const h = await idb("readonly", s => s.get(IDB_FILE_KEY));
    if (h) return h;
    // Fall back to the handle stored by an earlier version, without creating that database if it is missing
    const dbs = indexedDB.databases ? await indexedDB.databases() : [];
    if (!dbs.some(d => d.name === LEGACY_IDB.name)) return null;
    const legacy = await idbRequest(LEGACY_IDB.name, LEGACY_IDB.store, "readonly", s => s.get(LEGACY_IDB.key)).catch(() => null);
    if (legacy) await saveHandle(legacy);
    return legacy || null;
  }

  // ---------- localStorage ----------
  function readLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY) ?? localStorage.getItem(LEGACY_LS_KEY);
      return raw ? validate(JSON.parse(raw)) : emptyData();
    } catch { return emptyData(); }
  }
  function writeLocal() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch { /* quota etc. */ }
  }

  // ---------- File ----------
  async function readFile(h) {
    const file = await h.getFile();
    const text = await file.text();
    if (!text.trim()) return emptyData();
    return validate(JSON.parse(text));
  }

  function writeFile() {
    if (!handle || !filePermitted) return Promise.resolve(false);
    writeChain = writeChain.then(async () => {
      const writable = await handle.createWritable();
      await writable.write(JSON.stringify(data, null, 2));
      await writable.close();
      return true;
    }).catch(err => {
      console.error("Could not write to file:", err);
      filePermitted = false;
      notify();
      return false;
    });
    return writeChain;
  }

  async function requestPermission(h, prompt) {
    const opts = { mode: "readwrite" };
    if ((await h.queryPermission(opts)) === "granted") return true;
    if (prompt && (await h.requestPermission(opts)) === "granted") return true;
    return false;
  }

  async function connectFile(h) {
    handle = h;
    filePermitted = true;
    await saveHandle(h);
    const fromFile = await readFile(h);
    data = merge(fromFile, data);
    data.updatedAt = new Date().toISOString();
    writeLocal();
    await writeFile();
    notify();
  }

  function notify() { listeners.forEach(fn => fn(status())); }

  function status() {
    return {
      fileSupported,
      fileName: handle ? handle.name : null,
      fileConnected: !!handle && filePermitted,
      awaitingPermission: !!handle && !filePermitted,
      testCount: data.tests.length,
    };
  }

  const JSON_TYPES = [{ description: "JSON", accept: { "application/json": [".json"] } }];

  // ---------- Public API ----------
  return {
    status,
    subscribe(fn) { listeners.push(fn); },
    tests() { return data.tests; },

    async init() {
      data = readLocal();
      writeLocal(); // stores migrated data under the new key
      if (fileSupported) {
        try {
          const h = await loadHandle();
          if (h) {
            handle = h;
            if (await requestPermission(h, false)) {
              filePermitted = true;
              data = merge(await readFile(h), data);
              writeLocal();
              await writeFile();
            }
          }
        } catch (err) {
          console.warn("Could not access the saved file:", err);
          filePermitted = false;
        }
      }
      notify();
    },

    async createFile() {
      const h = await window.showSaveFilePicker({ suggestedName: "typing-stats.json", types: JSON_TYPES });
      await connectFile(h);
    },

    async openFile() {
      const [h] = await window.showOpenFilePicker({ types: JSON_TYPES });
      if (!(await requestPermission(h, true))) throw new Error(t("error_write_permission"));
      await connectFile(h);
    },

    async reconnect() {
      if (!handle) return;
      if (!(await requestPermission(handle, true))) throw new Error(t("error_permission"));
      await connectFile(handle);
    },

    async disconnect() {
      handle = null;
      filePermitted = false;
      await removeHandle();
      notify();
    },

    async add(test) {
      data.tests.push(test);
      data.updatedAt = new Date().toISOString();
      writeLocal();
      const savedToFile = await writeFile();
      notify();
      return savedToFile;
    },

    async remove(id) {
      data.tests = data.tests.filter(x => x.id !== id);
      data.updatedAt = new Date().toISOString();
      writeLocal();
      await writeFile();
      notify();
    },

    async clear() {
      data = emptyData();
      data.updatedAt = new Date().toISOString();
      writeLocal();
      await writeFile();
      notify();
    },

    exportJson() {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "typing-stats.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },

    async importJson(file) {
      const incoming = validate(JSON.parse(await file.text()));
      data = merge(data, incoming);
      data.updatedAt = new Date().toISOString();
      writeLocal();
      await writeFile();
      notify();
      return incoming.tests.length;
    },
  };
})();
