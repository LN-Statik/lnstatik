/* UMIESTNENIA PROJEKTOV (2. 12., používateľ): každý si na svojom počítači nastaví vlastný priečinok projektov (zdroj – len čítanie)
   a priečinok výstupov. Priečinky ostávajú v prehliadači tohto počítača (IndexedDB) – na server sa nič neposiela, iní ľudia k nim nemajú prístup.
   Funguje v Chrome / Edge na počítači (File System Access API). */
const DB = 'lns-disk', ST = 'dirs';
const idb = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function iget(k) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(ST).objectStore(ST).get(k); t.onsuccess = () => res(t.result || null); t.onerror = () => rej(t.error); }); }
async function iset(k, v) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(ST, 'readwrite'); v == null ? t.objectStore(ST).delete(k) : t.objectStore(ST).put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }

export const diskOk = () => typeof window.showDirectoryPicker === 'function';
const MODE = {read: 'read', readwrite: 'readwrite'}, modeOf = k => k === 'out' ? MODE.readwrite : MODE.read;
const CACHE = {src: null, out: null};

/* stav: {name, perm: 'granted' | 'prompt' | 'denied' | null} */
export async function diskInfo(k) { try { const h = CACHE[k] || await iget(k); CACHE[k] = h; if (!h) return null; const perm = await h.queryPermission({mode: modeOf(k)}); return {name: h.name, perm}; } catch (e) { return null; } }
export async function diskPick(k) { const h = await window.showDirectoryPicker({id: 'lns-' + k, mode: modeOf(k)}); await iset(k, h); CACHE[k] = h; JOBS = null; return h.name; }
export async function diskClear(k) { await iset(k, null); CACHE[k] = null; JOBS = null; }
/* prístup: po reštarte prehliadača treba povolenie potvrdiť jedným klikom (vyžaduje kliknutie používateľa) */
export async function diskDir(k, ask) { const h = CACHE[k] || await iget(k); if (!h) return null; CACHE[k] = h; const m = {mode: modeOf(k)};
  if (await h.queryPermission(m) === 'granted') return h; if (ask && await h.requestPermission(m) === 'granted') return h; return null; }

/* zoznam zákaziek v priečinku projektov: priečinky (do hĺbky 3), ktorých meno obsahuje zákazkové číslo, napr. „25ZK050 Mada – Horná Kráľová“ */
const ZKRE = /(\d{2}\s?ZK\s?\d{3})/i; let JOBS = null;
export async function diskJobs(ask) { if (JOBS) return JOBS; const root = await diskDir('src', ask); if (!root) return null; const out = [], seen = new Set();
  const walk = async (d, depth, path) => { for await (const [n, h] of d.entries()) { if (h.kind !== 'directory' || n.startsWith('.')) continue; const m = ZKRE.exec(n);
      if (m) { const no = m[1].replace(/\s/g, '').toUpperCase(), t = n.replace(m[1], '').replace(/^[\s_\-–·]+|[\s_\-–·]+$/g, '');
        if (!seen.has(no)) { seen.add(no); out.push({no, t, c: '', pl: path.join(' / '), h, hs: [{h, pre: ''}]}); }
        else { const J = out.find(x => x.no === no); J.hs.push({h, pre: path.concat(n).join('/') + '/'}); if (!J.t && t) J.t = t; } }      /* 11. 12.: tá istá zákazka vo viacerých priečinkoch (projekt + export Pamiru .ifc/.dxf/.json) – súbory zo všetkých */
      else if (depth < 3) await walk(h, depth + 1, path.concat(n)); } };
  await walk(root, 1, []); out.sort((a, b) => b.no.localeCompare(a.no)); JOBS = out; return out; }

/* súbory zákazky v rovnakom tvare ako server (rel, t, s, p) – p je handle súboru */
export async function diskFind(zk) { const L = await diskJobs(false); if (!L) throw new Error('Priečinok projektov nie je sprístupnený – otvor výber zákazky a potvrď prístup.');
  const J = L.find(x => x.no === zk); if (!J) return {ok: false, msg: 'Zákazka ' + zk + ' sa v tvojom priečinku projektov nenašla.'};
  const files = []; const walk = async (d, pre) => { for await (const [n, h] of d.entries()) { if (n.startsWith('.') || n.startsWith('~$')) continue; const rel = pre ? pre + '/' + n : n;
      if (h.kind === 'directory') { if (rel.split('/').length < 6) await walk(h, rel); } else { try { const f = await h.getFile(); files.push({rel, t: f.lastModified, s: f.size, p: h}); } catch (e) { /* zamknutý súbor */ } } } };
  for (const x of (J.hs || [{h: J.h, pre: ''}])) await walk(x.h, x.pre.replace(/\/$/, '')); return {ok: true, name: J.h.name, dir: 'disk:' + J.h.name, files, local: true}; }
export const diskBuf = async h => (await h.getFile()).arrayBuffer();
