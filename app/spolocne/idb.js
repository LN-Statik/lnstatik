// Trvalé úložisko v tomto počítači (IndexedDB) – jedno miesto pre všetky časti, ktoré si niečo pamätajú (priečinky, knižnica skladieb).
// Nič citlivé (heslá, relácie) sem nepatrí – to má len jadro. Vlastník: tento súbor; zvonka idb(meno) → {get(k), put(k, v), del(k), vsetky()}.
export function idb(meno) {
  const otvor = () => new Promise((ok, no) => { const r = indexedDB.open('lnstatik-' + meno, 1); r.onupgradeneeded = () => r.result.createObjectStore(meno); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const vec = async (rezim, f) => { const db = await otvor(); return new Promise((ok, no) => { const t = db.transaction(meno, rezim), r = f(t.objectStore(meno)); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = () => { db.close(); no(t.error); }; }); };
  return {get: k => vec('readonly', s => s.get(k)), put: (k, v) => vec('readwrite', s => s.put(v, k)), del: k => vec('readwrite', s => s.delete(k)), vsetky: () => vec('readonly', s => s.getAll())};
}
