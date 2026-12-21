// Priečinky v tomto počítači (20. 12. používateľ: „možnosť nastaviť si umiestnenie pre projekty… vyhľadať v PC“):
//   'projekty' = zákazky (aj podklady z Pamiru), 'lns' = kam sa ukladajú projekty LNStatik (21. 12. „nech si viem zvoliť priečinok, kde chcem ukladať .lns“);
//   kým 'lns' nie je zvolený, nové projekty idú do priečinka 'projekty'; 'diag' = diagnostika (zakazka/diagnostika.js).
// Prehliadač dá appke len priečinok, ktorý používateľ sám vyberie. Číta sa bez opýtania; zápis (nový projekt) si prehliadač vypýta pri kliknutí.
// Pamätá si ho tento počítač (IndexedDB), na server nejde nič.
import {PRIPONA} from '../projekt/subor.js';
const DB = 'lnstatik-priecinky', ST = 'priecinky';
const otvor = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const vec = async (rezim, f) => { const db = await otvor(); return new Promise((ok, no) => { const t = db.transaction(ST, rezim), r = f(t.objectStore(ST)); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = () => { db.close(); no(t.error); }; }); };

export const vieVyberat = () => typeof window.showDirectoryPicker === 'function';
const tento = {};      // vybrané v tejto karte – aj keď sa nedajú zapamätať
export const ulozeny = async (kluc = 'projekty') => tento[kluc] || await vec('readonly', s => s.get(kluc)).catch(() => null);

// vyber v PC (musí byť po kliknutí používateľa)
export async function vyber(kluc = 'projekty') {
  const p = await window.showDirectoryPicker({id: 'lnstatik-' + kluc, mode: kluc === 'projekty' ? 'read' : 'readwrite'});
  tento[kluc] = p; try { await vec('readwrite', s => s.put(p, kluc)); } catch (e) { /* nezapamätá sa, ale teraz funguje */ } return p;
}
// 'granted' | 'prompt' | 'denied'; povolit=true len po kliknutí používateľa; zapis=true pre vytvorenie projektu
export async function pristup(p, povolit = false, zapis = false) {
  const o = {mode: zapis ? 'readwrite' : 'read'}; let s = await p.queryPermission(o); if (s === 'prompt' && povolit) s = await p.requestPermission(o); return s;
}

export const zabudni = (kluc = 'projekty') => { delete tento[kluc]; return vec('readwrite', s => s.delete(kluc)).catch(() => null); };

// zákazky = priečinky s číslom (26ZK157_RD_…, 25ZK056 Szabó - Debrecen) do hĺbky 3; tá istá zákazka vo viacerých priečinkoch = jeden riadok (ako v starej appke)
// subor = meno súboru projektu (.lns) priamo v priečinku zákazky, ak je; d = priečinok (len v pamäti – na otvorenie a uloženie)
const CISLO = /^(\d{2}[A-Z]{1,3}\d{2,4})(?![0-9A-Za-z])[\s_–·-]*(.*)$/i;      /* za číslom hocijaký oddeľovač – aj podčiarnik */
const nazov = t => t.replace(/_/g, ' ').replace(/\s+/g, ' ').replace(/[\s–·-]+$/, '').trim();
export async function projektyZPriecinka(p) {
  const out = new Map();
  const chod = async (d, hlbka, cesta) => { for await (const [meno, e] of d.entries()) { if (e.kind !== 'directory' || meno.startsWith('.')) continue; const m = CISLO.exec(meno);
    if (m) { const c = m[1].toUpperCase(), x = out.get(c), subor = await suborProjektu(e);
      if (!x || (subor && !x.subor)) out.set(c, {cislo: c, nazov: nazov(m[2]) || (x && x.nazov) || '', priecinok: meno, cesta: cesta.join(' / '), subor, d: e}); else if (!x.nazov) x.nazov = nazov(m[2]); }
    else if (hlbka < 3) await chod(e, hlbka + 1, cesta.concat(meno)); } };
  await chod(p, 1, []);
  return [...out.values()].sort((a, b) => b.cislo.localeCompare(a.cislo, 'sk', {numeric: true}));
}
async function suborProjektu(d) { for await (const [meno, e] of d.entries()) if (e.kind === 'file' && meno.toLowerCase().endsWith(PRIPONA)) return meno; return null; }
// zákazky z viacerých priečinkov: to isté číslo = jeden riadok, prednosť má ten so súborom projektu
export function zluc(...zoznamy) {
  const out = new Map(); for (const L of zoznamy) for (const p of L || []) { const x = out.get(p.cislo); if (!x || (p.subor && !x.subor)) out.set(p.cislo, x && !p.nazov ? Object.assign({}, p, {nazov: x.nazov}) : p); }
  return [...out.values()].sort((a, b) => b.cislo.localeCompare(a.cislo, 'sk', {numeric: true}));
}
