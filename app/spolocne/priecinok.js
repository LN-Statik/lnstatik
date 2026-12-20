// Priečinok s projektmi v tomto počítači (20. 12. používateľ: „možnosť nastaviť si umiestnenie pre projekty… vyhľadať v PC“).
// Prehliadač dá appke len priečinok, ktorý používateľ sám vyberie, a len na čítanie. Pamätá si ho tento počítač (IndexedDB), na server nejde nič.
const DB = 'lnstatik-priecinky', ST = 'priecinky', KLUC = 'projekty';
const otvor = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const vec = async (rezim, f) => { const db = await otvor(); return new Promise((ok, no) => { const t = db.transaction(ST, rezim), r = f(t.objectStore(ST)); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = () => { db.close(); no(t.error); }; }); };

export const vieVyberat = () => typeof window.showDirectoryPicker === 'function';
export const ulozeny = () => vec('readonly', s => s.get(KLUC)).catch(() => null);

// vyber v PC (musí byť po kliknutí používateľa)
export async function vyber() {
  const p = await window.showDirectoryPicker({id: 'lnstatik-projekty', mode: 'read'});
  try { await vec('readwrite', s => s.put(p, KLUC)); } catch (e) { /* nezapamätá sa, ale teraz funguje */ } return p;
}
// 'granted' | 'prompt' | 'denied'; povolit=true len po kliknutí používateľa
export async function pristup(p, povolit = false) {
  const o = {mode: 'read'}; let s = await p.queryPermission(o); if (s === 'prompt' && povolit) s = await p.requestPermission(o); return s;
}

// projekty = podpriečinky s číslom zákazky (25ZK056 …); ak sú v ročných / iných podpriečinkoch, pozrie sa o úroveň nižšie
const CISLO = /^(\d{2}[A-Z]{1,3}\d{2,4})(?![0-9A-Za-z])[\s_–-]*(.*)$/i;      /* za číslom hocijaký oddeľovač – aj podčiarnik (26ZK157_RD_…) */
const nazov = t => t.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
export async function projektyZPriecinka(p) {
  const out = [], ine = [];
  for await (const [meno, e] of p.entries()) { if (e.kind !== 'directory' || meno.startsWith('.')) continue; const m = CISLO.exec(meno); if (m) out.push({cislo: m[1].toUpperCase(), nazov: nazov(m[2]), priecinok: meno}); else ine.push([meno, e]); }
  if (!out.length || ine.some(([n]) => /^\d{4}$/.test(n))) for (const [meno, e] of ine) for await (const [m2, e2] of e.entries()) { if (e2.kind !== 'directory') continue; const m = CISLO.exec(m2); if (m) out.push({cislo: m[1].toUpperCase(), nazov: nazov(m[2]), priecinok: meno + '/' + m2}); }
  if (!out.length) for (const [meno] of ine) out.push({cislo: '', nazov: meno, priecinok: meno});   // žiadne čísla – ukáž aspoň priečinky
  return out.sort((a, b) => b.cislo.localeCompare(a.cislo, 'sk', {numeric: true}) || a.nazov.localeCompare(b.nazov, 'sk'));
}
