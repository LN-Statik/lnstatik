/* DIAGNOSTIKA PRE CLAUDE (18. 12. 2026, používateľ: „ukladaj si tam všetko, čo je potrebné na to, aby si vedel, čo sa robí a kde je chyba,
   nech netrvá opravovať program zbytočne dlho“).
   Používateľ raz vyberie priečinok na svojom počítači (Ctrl+Shift+D). Potom sa do neho po každom kroku zapíše jeden súbor
   <zákazka>-stav.json: verzia programu, pohľad (3D / rez / 2D, kamera), posledných 40 krokov (čo sa klikalo, čo sa chytilo)
   a celý stav zákazky (nakreslené prvky, zaťaženie, podpery, úpravy v reze). Súbor sa vždy prepíše – nič nerastie.
   Nič sa neposiela na server; priečinok ostáva len v prehliadači tohto počítača. */
const DB = 'lns-disk', ST = 'dirs', KEY = 'claude';
const idb = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function iget(k) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(ST).objectStore(ST).get(k); t.onsuccess = () => res(t.result || null); t.onerror = () => rej(t.error); }); }
async function iset(k, v) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(ST, 'readwrite'); t.objectStore(ST).put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }

const MAXK = 40, LOG = [];
let H = null, ok = false, asked = false, tmr = 0, ver = '', ctxOf = () => ({}), stateOf = () => ({});

const txt = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 160);
const r1 = v => Math.round(v * 10) / 10;

async function perm(ask) { try { if (!H) H = await iget(KEY); if (!H) return false; const m = {mode: 'readwrite'}; if (await H.queryPermission(m) === 'granted') return (ok = true); if (ask && await H.requestPermission(m) === 'granted') return (ok = true); } catch (e) { /* nič */ } return (ok = false); }

async function write() { tmr = 0; if (!ok || !H) return; if (SRC) srcWrite(); try { const c = ctxOf(), zk = c.zk || 'bez-zakazky', data = {v: 1, cas: new Date().toISOString(), verzia: ver, ctx: c, kroky: LOG, stav: stateOf()};
    const f = await H.getFileHandle(zk + '-stav.json', {create: true}), w = await f.createWritable(); await w.write(JSON.stringify(data)); await w.close(); } catch (e) { console.warn('diagnostika – zápis', e); } }
const later = (ms) => { if (!ok) return; clearTimeout(tmr); tmr = setTimeout(write, ms || 700); };

function rec(ev, kind) { try { const c = ctxOf(), t = ev.target, el = t && t.closest ? t.closest('button,[data-ans],[data-pa],label,a') : null;
    const k = {t: Math.round(performance.now()), d: kind, pohlad: c.pohlad, tip: c.tip, stav: c.st, vyber: c.vyber};
    if (ev.clientX != null) { k.x = Math.round(ev.clientX); k.y = Math.round(ev.clientY); k.btn = ev.button; }
    if (ev.key) k.kl = ev.key; if (ev.shiftKey) k.shift = 1; if (ev.ctrlKey) k.ctrl = 1; if (ev.altKey) k.alt = 1;
    if (el) k.prvok = txt(el.textContent || el.title || el.getAttribute('aria-label')); else if (t && t.tagName) k.ciel = t.tagName.toLowerCase() + (t.className && typeof t.className === 'string' ? '.' + t.className.split(' ')[0] : '');
    if (c.kam) k.kam = c.kam; LOG.push(k); if (LOG.length > MAXK) LOG.splice(0, LOG.length - MAXK); later(); } catch (e) { /* nič */ } }

/* Ctrl+Shift+D: prvý raz výber priečinka, potom hneď zápis */
export async function diagKey() { if (typeof window.showDirectoryPicker !== 'function') return false;
  if (!(await perm(true))) { try { H = await window.showDirectoryPicker({id: 'lns-claude', mode: 'readwrite'}); await iset(KEY, H); ok = true; } catch (e) { return true; } }
  await write(); alert('Diagnostika pre Claude: ukladá sa do priečinka „' + H.name + '“ (súbor ' + ((ctxOf().zk || 'bez-zakazky') + '-stav.json') + ') – po každom kroku sám.'); return true; }

export function diagChanged() { later(1200); }

/* 19. 12. používateľ: „prečo nevidíš strechu z Pamiru, keď to mám otvorené?“ – pri otvorení zákazky sa do priečinka uložia aj podklady,
   z ktorých sa model postavil (export Pamiru: .ifc, .dxf, .json) – Claude postaví presne ten istý model. Prepíšu sa, len keď sa zmenili (nič nerastie). */
let SRC = null; const srcSig = F => F.map(f => f.name + ':' + (f.buf ? f.buf.byteLength : 0)).join('|');
async function srcWrite() { if (!SRC || !ok || !H) return; const {zk, files} = SRC; try { const d = await H.getDirectoryHandle(zk + '-podklady', {create: true}); let old = ''; try { const f0 = await (await d.getFileHandle('podpis.txt')).getFile(); old = await f0.text(); } catch (e) { old = ''; }
    const sig = srcSig(files); if (old === sig) { SRC = null; return; } for (const f of files) { if (!f.buf) continue; const w = await (await d.getFileHandle(f.name, {create: true})).createWritable(); await w.write(f.buf); await w.close(); }
    const w2 = await (await d.getFileHandle('podpis.txt', {create: true})).createWritable(); await w2.write(sig); await w2.close(); SRC = null; } catch (e) { console.warn('diagnostika – podklady', e); } }
export function diagSrc(zk, files) { SRC = {zk, files: files.filter(f => f && f.buf)}; if (ok) srcWrite(); else setTimeout(() => srcWrite(), 3000); }

let INIT = false;
export function diagInit(o) { ctxOf = o.ctx || ctxOf; stateOf = o.state || stateOf; if (INIT) return; INIT = true;      /* pri každom otvorení 3D sa len vymení zdroj údajov, poslucháči raz */
  fetch('verzia.txt', {cache: 'no-store'}).then(r => r.text()).then(t => { ver = t.trim(); }).catch(() => {});
  perm(false);
  /* po reštarte prehliadača povolenie potvrdí prvý klik (raz) */
  window.addEventListener('pointerdown', () => { if (!ok && !asked) { asked = true; iget(KEY).then(h => { if (h) perm(true); }).catch(() => {}); } }, true);
  window.addEventListener('pointerdown', ev => rec(ev, 'stlač'), true);
  window.addEventListener('pointerup', ev => rec(ev, 'pusť'), true);
  window.addEventListener('dblclick', ev => rec(ev, 'dvojklik'), true);
  window.addEventListener('keydown', ev => { if (/^(Shift|Control|Alt|Meta)$/.test(ev.key)) return; rec(ev, 'kláves'); }, true);
  window.addEventListener('change', ev => { const t = ev.target; if (!t) return; LOG.push({t: Math.round(performance.now()), d: 'zmena', pole: txt((t.closest('label') || {}).textContent || t.name || t.dataset && JSON.stringify(t.dataset)), hodnota: txt(t.value)}); if (LOG.length > MAXK) LOG.shift(); later(); }, true);
}
