// ================================================================== VÝSTUPY – výkresy a výpisy na tlač (montážny výkres, rezy, detaily na A4, výpis pre montáž, výpis do skladu)
// Každý výstup je list papiera v mm (A3 na šírku / A4 na výšku) s rohovou rozpiskou; náhľad sa zmenší na šírku okna, tlač = PDF cez prehliadač.
import {SPS, spSheets, detailImg, spUsedKd, spRezy, spRezSave} from './spui.js';
import {lib} from './spkat.js';
import {symIcoT} from './spui.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; };
const IMG = new Map();      // cache obrázkov detailov a rezov (kľúč podľa obsahu)

// rohová rozpiska (ako blok Rohová_Rozpiska_TEC v SP_Gen)
function rozpiska(ctx, nazov, fmt, cis) {
  const m = ctx.meta || {}, d = new Date().toLocaleDateString('sk-SK');
  return `<table class="rzp"><tr><td class="fi" rowspan="2">TECTUM</td><td><small>Projekt</small>${esc(m.TextValue0 || '')}</td><td><small>Zákazka</small><b>${esc(ctx.zk || '')}</b></td></tr>
    <tr><td><small>Miesto stavby</small>${esc(m.TextValue1 || '')}</td><td><small>Dátum</small>${d}</td></tr>
    <tr><td colspan="2" class="nz"><small>Výkres</small><b>${esc(nazov)}</b></td><td><small>Formát · č. výkresu</small>${fmt} · ${esc(cis)}</td></tr></table>`;
}

function sheetList(ctx) {
  const L = [{id: 'mont', n: 'Montážny výkres – pôdorys strechy', g: 'Výkresy', f: 'A3'}];
  spRezy().forEach(z => L.push({id: 'rez:' + z.id, n: 'Rez ' + z.n + '–' + z.n, g: 'Rezy', f: 'A3'}));
  const Lb = lib(), used = {}; SPS.SP.list.forEach(s => { if (s.t) used[s.t] = (used[s.t] || 0) + (s.n || 1); });
  Object.keys(used).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})).forEach(t => { if (Lb.ty[t]) L.push({id: 'det:' + t, n: 'Detail ' + t, sub: Lb.ty[t].sk || '', g: 'Detaily spojov', f: 'A4', t, cnt: used[t]}); });
  L.push({id: 'vm', n: 'Výpis spojovacieho materiálu – montáž', g: 'Výpisy', f: 'A4'}, {id: 'vs', n: 'Výpis do skladu', g: 'Výpisy', f: 'A4'});
  return L;
}

// ------------------------------------------------------------------ jednotlivé listy
function sheetMont(ctx, nr) {
  const P = ctx.plan(); if (!P) return '<div class="sht a3l"><p>Pôdorys je prázdny.</p></div>';
  const Lb = lib(), rows = Object.keys(P.used).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})).map(t => { const ty = Lb.ty[t]; return `<tr><td class="sy">${symIcoT(ty, 22)}</td><td><b>${esc(t)}</b></td><td class="c">${P.used[t]}</td><td>${esc(ty ? ty.it.map(q => q.n + '× ' + ((Lb.pr[q.pr] || {}).sk || q.pr)).join(' + ') : '')}</td></tr>`; }).join('');
  return `<div class="sht a3l"><div class="frm"><div class="drw"><svg viewBox="${P.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" xmlns="http://www.w3.org/2000/svg">${P.inner}</svg></div>
    <div class="col"><h4>Legenda spojov</h4><table class="lg"><thead><tr><th></th><th>Detail</th><th class="c">ks</th><th>Rozpis na 1 symbol</th></tr></thead><tbody>${rows || '<tr><td colspan="4">Zatiaľ žiadne spoje.</td></tr>'}</tbody></table>
      <p class="pz">Rozmery v mm. Spoje osadiť podľa výkresov detailov. Kotvenie do podkladu podľa statického výpočtu.</p>${rozpiska(ctx, 'Montážny výkres – kladenie spojovacích prostriedkov', 'A3', nr)}</div></div></div>`;
}

function sheetRez(ctx, z, nr) {
  const key = 'rez|' + JSON.stringify(z) + '|' + SPS.SP.list.length; let url = IMG.get(key);
  if (!url) { url = ctx.rezImg(z, 2200, 1100); IMG.set(key, url); }
  return `<div class="sht a3l"><div class="frm"><div class="drw rz"><div class="rzh">Rez ${esc(z.n)}–${esc(z.n)}</div>${url ? `<img src="${url}" alt="">` : '<p>Rez sa nepodarilo vykresliť.</p>'}</div>
    <div class="col"><h4>Rez ${esc(z.n)}–${esc(z.n)}</h4><p class="pz">Pohľad v smere šípok na montážnom výkrese. Rez vedie zvislo cez celú strechu; za rovinou rezu je vidno väzníky, steny a zavetrenie.</p>
      <div class="rza"><button data-rz="flip">Otočiť smer pohľadu</button><button data-rz="ren">Premenovať</button><button data-rz="del" class="dg">Zmazať rez</button></div>${rozpiska(ctx, 'Rez ' + z.n + '–' + z.n, 'A3', nr)}</div></div></div>`;
}

function sheetDet(ctx, it, nr) {
  const Lb = lib(), ty = Lb.ty[it.t]; if (!ty) return '';
  const kd = spUsedKd(ctx.R, it.t), k0 = it.t + '|' + JSON.stringify(ty.pc || ty.it) + '|' + kd;
  const im = v => { const k = k0 + '|' + v; if (!IMG.has(k)) IMG.set(k, detailImg(ty, Lb, kd, v, v === '3d' ? 1400 : 700, v === '3d' ? 900 : 520)); return IMG.get(k); };
  const items = (ty.it || []).map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p);
  return `<div class="sht a4p"><div class="frm"><div class="dh"><span class="dsy">${symIcoT(ty, 54)}</span><div><h3>Detail ${esc(ty.id)}</h3><p>${esc(ty.sk || '')}</p></div><div class="dn"><b>${it.cnt}×</b><small>v zákazke</small></div></div>
    <div class="d3"><img src="${im('3d')}" alt=""></div>
    <div class="dv">${[['bok', 'Bok'], ['celo', 'Čelo'], ['zhora', 'Zhora']].map(([v, n]) => `<figure><img src="${im(v)}" alt=""><figcaption>${n}</figcaption></figure>`).join('')}</div>
    <table class="lg dt"><thead><tr><th>Položka</th><th class="c">ks / 1 detail</th><th class="c">ks spolu</th></tr></thead><tbody>${items.map(({q, p}) => `<tr><td>${esc(p.sk)}</td><td class="c">${q.n}</td><td class="c"><b>${q.n * it.cnt}</b></td></tr>`).join('')}</tbody></table>
    <p class="pz">Skrutky a klince osadiť podľa obrázka; minimálne vzdialenosti od okrajov a koncov podľa EN 1995-1-1. Symbol na montážnom výkrese označuje miesto detailu.</p>
    ${rozpiska(ctx, 'Detail ' + ty.id + (ty.sk ? ' – ' + ty.sk : ''), 'A4', nr)}</div></div>`;
}

function sheetVyp(ctx, which, nr) {
  const S = spSheets(ctx.R, LS('lnsm_vzk_vlang') || 'sk');
  return `<div class="sht a4p vp"><div class="frm">${which === 'vm' ? S.sheet : S.sklad}${rozpiska(ctx, which === 'vm' ? 'Výpis spojovacieho materiálu – montáž' : 'Výpis do skladu', 'A4', nr)}</div></div>`;
}

function sheetHtml(ctx, it, i) {
  const nr = 'SP-' + String(i + 1).padStart(2, '0');
  if (it.id === 'mont') return sheetMont(ctx, nr);
  if (it.id.startsWith('rez:')) { const z = spRezy().find(q => 'rez:' + q.id === it.id); return z ? sheetRez(ctx, z, nr) : ''; }
  if (it.id.startsWith('det:')) return sheetDet(ctx, it, nr);
  return sheetVyp(ctx, it.id, nr);
}

// ------------------------------------------------------------------ obrazovka Výstupy
export function vystupyView(box, ctx) {
  const L = sheetList(ctx); let cur = LS('lnsm_vzk_out') || 'mont'; if (!L.some(x => x.id === cur)) cur = 'mont';
  const groups = [...new Set(L.map(x => x.g))];
  box.innerHTML = `<div class="out"><aside class="out-l"><div class="out-h"><b>Výstupy</b><button data-all title="všetky listy do jedného PDF">Tlačiť všetko</button></div>
    ${groups.map(g => `<div class="out-g"><div class="gh">${esc(g)}${g === 'Rezy' || (g === 'Výkresy' && !L.some(x => x.g === 'Rezy')) ? '' : ''}</div>${L.filter(x => x.g === g).map(x => `<button class="out-i${x.id === cur ? ' on' : ''}" data-sh="${esc(x.id)}"><span>${esc(x.n)}${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span><em>${x.f}</em></button>`).join('')}${g === 'Výkresy' ? '<button class="out-add" data-addrez>＋ Pridať rez</button>' : ''}</div>`).join('')}
    ${!L.some(x => x.g === 'Rezy') ? '' : ''}</aside>
    <main class="out-m"><div class="out-bar"><span class="out-t"></span><span class="fill"></span><button data-one class="pri">Tlačiť / PDF</button></div><div class="out-pv"><div class="out-z"></div></div></main></div>`;
  const pv = box.querySelector('.out-pv'), z = box.querySelector('.out-z'), title = box.querySelector('.out-t');
  const show = () => { const i = L.findIndex(x => x.id === cur), it = L[i]; title.textContent = it ? it.n : ''; z.innerHTML = it ? sheetHtml(ctx, it, i) : ''; fit(); wire(it); };
  const fit = () => { const sh = z.firstElementChild; if (!sh) return; z.style.zoom = 1; const w = sh.offsetWidth, h = sh.offsetHeight, W = pv.clientWidth - 48, H = pv.clientHeight - 48; z.style.zoom = Math.min(W / w, H / h, 1.4).toFixed(3); };
  const ro = new ResizeObserver(fit); ro.observe(pv);
  const wire = it => { if (!it || !it.id.startsWith('rez:')) return; const zz = spRezy().find(q => 'rez:' + q.id === it.id); if (!zz) return;
    z.querySelectorAll('[data-rz]').forEach(b => b.onclick = () => { const a = b.dataset.rz;
      if (a === 'flip') zz.flip = !zz.flip;
      if (a === 'ren') { const n = prompt('Označenie rezu', zz.n); if (!n) return; zz.n = n.trim().toUpperCase().slice(0, 3); }
      if (a === 'del') { if (!confirm('Zmazať rez ' + zz.n + '–' + zz.n + '?')) return; SPS.SP.rezy = spRezy().filter(q => q !== zz); cur = 'mont'; LS('lnsm_vzk_out', cur); }
      spRezSave(); vystupyView(box, ctx); }); };
  box.querySelectorAll('[data-sh]').forEach(b => b.onclick = () => { cur = b.dataset.sh; LS('lnsm_vzk_out', cur); box.querySelectorAll('[data-sh]').forEach(x => x.classList.toggle('on', x === b)); show(); });
  box.querySelector('[data-one]').onclick = () => printSheets(ctx, L.filter(x => x.id === cur), L);
  box.querySelector('[data-all]').onclick = () => printSheets(ctx, L, L);
  box.querySelector('[data-addrez]').onclick = () => pickRez(box, ctx);
  show();
}

// nový rez: dva body na pôdoryse (klik, klik); Esc = zrušiť
function pickRez(box, ctx) {
  const pv = box.querySelector('.out-pv'), z = box.querySelector('.out-z'), P = ctx.plan(); if (!P) return;
  z.style.zoom = 1; z.innerHTML = `<div class="pick"><div class="pickh">Klikni na začiatok a koniec čiary rezu. Šípky (smer pohľadu) sa dajú potom otočiť. <b>Esc</b> = zrušiť</div><svg viewBox="${P.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${P.inner}<line id="rzl" stroke="#C0392B" stroke-width="2" stroke-dasharray="10 4" vector-effect="non-scaling-stroke" x1="0" y1="0" x2="0" y2="0" visibility="hidden"/></svg></div>`;
  const svg = z.querySelector('svg'), ln = svg.querySelector('#rzl'); let a = null;
  const pt = ev => { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, -q.y]; };
  svg.addEventListener('pointermove', ev => { if (!a) return; const b = pt(ev); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', -b[1]); });
  svg.addEventListener('click', ev => { const p = pt(ev); if (!a) { a = p; ln.setAttribute('x1', a[0]); ln.setAttribute('y1', -a[1]); ln.setAttribute('x2', a[0]); ln.setAttribute('y2', -a[1]); ln.setAttribute('visibility', 'visible'); return; }
    if (Math.hypot(p[0] - a[0], p[1] - a[1]) < 300) return;
    const used = new Set(spRezy().map(q => q.n)); let n = 'A'; while (used.has(n)) n = String.fromCharCode(n.charCodeAt(0) + 1);
    const id = Math.random().toString(36).slice(2, 9); spRezy().push({id, n, a: a.map(v => Math.round(v)), b: p.map(v => Math.round(v)), flip: false}); spRezSave(); LS('lnsm_vzk_out', 'rez:' + id); document.removeEventListener('keydown', esc1); vystupyView(box, ctx); });
  const esc1 = ev => { if (ev.key === 'Escape') { document.removeEventListener('keydown', esc1); vystupyView(box, ctx); } }; document.addEventListener('keydown', esc1);
  pv.scrollTop = 0;
}

// tlač: nové okno so všetkými vybranými listami (pomenované stránky A3 na šírku / A4 na výšku)
function printSheets(ctx, sel, all) {
  const w = window.open('', '_blank'); if (!w) { alert('Prehliadač zablokoval nové okno – povoľ vyskakovacie okná pre tlač.'); return; }
  const css = [...document.querySelectorAll('style')].map(x => x.textContent).join('\n') + [...document.styleSheets].map(ss => { try { return [...ss.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n');
  const html = sel.map(it => sheetHtml(ctx, it, all.indexOf(it))).join('');
  w.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${esc(ctx.zk || '')} – výstupy</title><style>${css}</style><style>html,body{background:#fff!important;overflow:visible!important;height:auto!important;display:block!important}.sht{box-shadow:none!important;margin:0!important;break-after:page}.sht:last-child{break-after:auto}.rza{display:none!important}@page a3l{size:A3 landscape;margin:0}@page a4p{size:A4 portrait;margin:0}.sht.a3l{page:a3l}.sht.a4p{page:a4p}</style></head><body>${html}<script>window.onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);
  w.document.close();
}
