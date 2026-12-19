// OBNOVA STAVU POUŽÍVATEĽA (19. 12. používateľ: „stiahni si celú appku k sebe… musíš mať úplne všetko k dispozícii“)
// Zo súboru <zákazka>-celok.json (diagnostika, Ctrl+Shift+D) nahrá do lokálneho servera a prehliadača presne to, čo má používateľ:
// spoje a prvky zákazky, typy väzníkov, knižnicu spojov, predpony, nastavenia prehliadača (localStorage) a uložené výkresy 2D so symbolmi (IndexedDB).
// Použitie (lokálne servery bežia):  CELOK=/cesta/26ZK157-celok.json SRC=26ZK157 ZK=26ZK157 node vz.mjs "$PW" ./obnov.mjs
// Potom je zákazka v lokálnom prehliadači v rovnakom stave ako u používateľa (ďalšie skripty: ./tvoj-test.mjs). Dáta zákaziek nikdy do repa.
import fs from 'fs';
export default async function () {
  const C = JSON.parse(fs.readFileSync(process.env.CELOK, 'utf8')), zk = C.zk;
  const S = C.server || {}, get = re => { const k = Object.keys(S).find(x => re.test(x)); return k ? JSON.parse(S[k]) : null; };
  const login = async () => { if (await p.$('input[name=p]')) { await p.evaluate(() => { document.querySelector('input[name=u]').value = ''; document.querySelector('input[name=p]').value = ''; }); await p.type('input[name=u]', 'ln'); await p.type('input[name=p]', process.env.PW); await p.click('.lgok'); await W(9000); } };
  await login();
  const sp = get(new RegExp('sp_load ' + zk)), vt = get(new RegExp('vt_load ' + zk)), lib = get(/GET \/vaz\/kniznica/), items = get(/GET \/items\?ws=tectum/);
  const pfx = items && (items.items || []).find(x => x.id === 'vazpfx');
  const out = await p.evaluate(async (zk, sp, vt, lib, pfx) => {
    const API = localStorage.getItem('lns_api'), H = {'Content-Type': 'application/json', Authorization: 'Bearer ' + sessionStorage.getItem('lns_tok')}, r = [];
    const post = async (path, body, method = 'POST') => { const q = await fetch(API + path, {method, headers: H, body: JSON.stringify(body)}); return q.status + ' ' + (await q.text()).slice(0, 80); };
    if (sp && sp.data) { const cur = await (await fetch(API + '/vaz', {method: 'POST', headers: H, body: JSON.stringify({op: 'sp_load', zk})})).json(); r.push('spoje ' + await post('/vaz', {op: 'sp_save', zk, data: sp.data, rev: cur.rev, force: true})); }
    if (vt && vt.data) r.push('typy väzníkov ' + await post('/vaz', {op: 'vt_save', zk, z: vt.data}));
    if (lib) r.push('knižnica ' + await post('/vaz/kniznica', lib));
    if (pfx) r.push('predpony ' + await post('/items/vazpfx', {ws: 'tectum', kind: 'vazlib', data: pfx.data}, 'PUT'));
    return r; }, zk, sp, vt, lib, pfx);
  console.log('server:', out.join(' · '));
  // prehliadač: localStorage a IndexedDB (výkresy 2D so symbolmi, obrázky)
  const res = await p.evaluate(async (ls, idbs) => { Object.entries(ls || {}).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) { /* nič */ } }); const r = [];
    for (const [name, stores] of Object.entries(idbs || {})) { if (!stores || stores.chyba) continue;
      const d = await new Promise((res, rej) => { const q = indexedDB.open(name); q.onupgradeneeded = () => Object.keys(stores).forEach(st => { if (!q.result.objectStoreNames.contains(st)) q.result.createObjectStore(st); }); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
      for (const [st, kv] of Object.entries(stores)) { if (!d.objectStoreNames.contains(st)) continue; await new Promise(res => { const t = d.transaction(st, 'readwrite'), o = t.objectStore(st); Object.entries(kv).forEach(([k, v]) => { if (typeof v === 'string' && v.startsWith('(súbor')) return; o.put(v, k); }); t.oncomplete = res; t.onerror = res; }); r.push(name + '/' + st + ': ' + Object.keys(kv).length); }
      d.close(); } return r; }, C.localStorage, C.indexedDB);
  console.log('prehliadač:', res.join(' · '));
  await p.reload(); await W(1500); await login();
  for (let i = 0; i < 90; i++) { const ok = await p.evaluate(() => !!(window.__vz && window.__vz.R && !window.__vz.busy)); if (ok) break; await W(1000); } await W(4000);
  console.log('otvorené:', await p.evaluate(() => JSON.stringify({zk: window.__vz.zk, prvky: (window.__sps.SP.drw || []).length, spoje: (window.__sps.SP.list || []).length, symboly2D: window.__p2 && window.__p2() ? window.__p2().syms.length : null})));
}
