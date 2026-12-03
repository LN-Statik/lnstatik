// PÔDORYS 2D z DXF (3. 12., používateľ): „vymakať 2D – načítaj pôdorys z .dxf, osaď symboly, my ich vieme pridať, odobrať, upraviť; Excel nie zvlášť, ale rovno v appke“.
// Postup: DXF z Pamiru (alebo už upravený z CADu) → symboly (z výkresu, inak automatický návrh) → úpravy myšou → počty → DXF späť do CADu.
import {dxfDecode, parseDxf, writeDxf} from './dxf2d.js';
import {autoSymbols, symbolsIn, isTrussLayer, pieces} from './osad2d.js';
import {BL2} from './blok2d.js';
import {lib as spLib, typeList, GROUPS} from './spkat.js';
import {symIcoT, symIcoL, libRowsHtml} from './spui.js';

const NAMES = Object.keys(BL2), TIP = {B01: 'THT spoj – nárožie, nárožná krokva', B02: 'THT (napájací na väzníku)', B03: 'THT – napájací na nárožnom', C01: 'zavetrovací pás', D02: 'uholník na pomúrnici', D05: 'uholník – napájací na väzníku', E01: 'krokvová (väznicová) spojka'};
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const NS = 'vector-effect="non-scaling-stroke"';
// uloženie v prehliadači (IndexedDB): pôdorys + symboly na zákazku, najviac 20 zákaziek (VELKOST.md: história vždy s limitom)
const DB = 'lns-p2d', ST = 'plany', MAXN = 20;
const idb = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function iget(k) { try { const d = await idb(); return await new Promise(res => { const t = d.transaction(ST).objectStore(ST).get(k); t.onsuccess = () => res(t.result || null); t.onerror = () => res(null); }); } catch (e) { return null; } }
async function iset(k, v) { try { const d = await idb(); const keys = await new Promise(res => { const t = d.transaction(ST).objectStore(ST).getAll(); t.onsuccess = () => res(t.result || []); t.onerror = () => res([]); });
    const old = keys.filter(x => x && x.k !== k).sort((a, b) => b.t - a.t).slice(MAXN - 1);
    await new Promise(res => { const t = d.transaction(ST, 'readwrite'), s = t.objectStore(ST); old.forEach(x => s.delete(x.k)); s.put(v, k); t.oncomplete = res; t.onerror = res; }); } catch (e) { /* nič */ } }

// geometria bloku do SVG (súradnice bloku, os y hore – kreslí sa vo vnútri skupiny scale(1,-1))
const blkSvg = n => (BL2[n] || []).map(([t, c, p]) => t === 'l' ? `<line x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="${c}" ${NS}/>` : t === 'c' ? `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="none" stroke="${c}" ${NS}/>`
  : `<polyline points="${p.join(' ')}${t === 'p' || t === 'h' ? ' ' + p[0] + ' ' + p[1] : ''}" fill="${t === 'h' ? c : 'none'}" stroke="${c}" ${NS}/>`).join('');
const symT = s => `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${(s.r || 0).toFixed(1)}) scale(${s.m ? -1 : 1} 1)`;
const ico = (n, px = 22) => `<svg viewBox="-110 -110 220 220" width="${px}" height="${px}"><g transform="scale(1,-1)">${blkSvg(n)}</g></svg>`;

// P: {k, name, text, D, syms, sel: Set, add, undo}
let P = null;
// dxf = {text, name} – pôdorys načítaný so zákazkou (06_Výroba/<ZK>.dxf); ro = prehliadač (bez úprav)
export async function plan2dView(box, {zk, panZoom, dxf, ro}) {
  const key = zk || '_';
  if (!P || P.k !== key || (dxf && P.text !== dxf.text)) {
    P = {k: key, name: '', text: '', D: null, syms: [], sel: new Set(), add: null, undo: []}; const s = await iget(key);
    if (dxf) { if (s && s.text === dxf.text) load(s.text, s.name, s.syms); else { load(dxf.text, dxf.name); if (s && s.syms && s.syms.length) { P.undo.push(JSON.stringify(s.syms)); P.src = 'výkres sa zmenil – nový návrh (Ctrl+Z = staré symboly)'; } save(); } }
    else if (s && s.text) load(s.text, s.name, s.syms);
    P.sklad = (s && s.sklad) || {};
  }
  P.ro = !!ro; P.job = !!dxf; render(box, panZoom);
}
function load(text, name, syms) {
  const D = parseDxf(text); P.D = D; P.text = text; P.name = name || ''; P.sel = new Set(); P.undo = [];
  const codes = [...new Set(D.ents.filter(e => e.t === 'INSERT' && /^[A-Z]\d\d$/.test(e.n || '')).map(e => e.n))];      /* bloky v tvare A01/B03/H01 (ako Excel) */
  const own = symbolsIn(D, codes); D.ents = D.ents.filter(e => !(e.t === 'INSERT' && codes.includes(e.n)));
  P.syms = syms || (own.length ? own : autoSymbols(D)); P.src = syms ? 'uložené' : own.length ? 'z výkresu' : 'návrh';
}
const save = () => { clearTimeout(save.t); save.t = setTimeout(() => iset(P.k, {k: P.k, t: Date.now(), name: P.name, text: P.text, syms: P.syms, sklad: P.sklad || {}}), 400); };
const snap0 = () => P.undo.push(JSON.stringify(P.syms)), changed = () => { if (P.undo.length > 100) P.undo.shift(); save(); };

function bbox(D) { let x0 = 1e18, y0 = 1e18, x1 = -1e18, y1 = -1e18; const a = (x, y) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
  const tr = D.ents.some(e => isTrussLayer(e.ly) && e.t !== 'TEXT');      /* pohľad na strechu (vrstva väzníkov), poznámky bokom nie */
  D.ents.forEach(e => { if (tr && !isTrussLayer(e.ly)) return; if (e.p && (e.t === 'LINE' || e.t === 'LWPOLYLINE' || e.t === 'POLYLINE')) for (let i = 0; i + 1 < e.p.length; i += 2) a(e.p[i], e.p[i + 1]); else if (e.t === 'CIRCLE' || e.t === 'ARC') { a(e.p[0] - e.p[2], e.p[1] - e.p[2]); a(e.p[0] + e.p[2], e.p[1] + e.p[2]); } });
  return x0 > x1 ? [0, 0, 1000, 1000] : [x0, y0, x1, y1]; }
const LCOL = ly => isTrussLayer(ly) ? '#7FA889' : '#C9CED6';
function geomSvg(D) {
  const o = []; D.ents.forEach(e => { const c = LCOL(e.ly), da = isTrussLayer(e.ly) ? ' stroke-dasharray="6 3 1.5 3"' : '';
    if (e.t === 'LINE') o.push(`<line x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}" stroke="${c}"${da} ${NS}/>`);
    else if (e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') o.push(`<polyline points="${e.p.map(v => v.toFixed(1)).join(' ')}${e.cl && e.p.length > 1 ? ' ' + e.p[0].toFixed(1) + ' ' + e.p[1].toFixed(1) : ''}" fill="none" stroke="${c}" ${NS}/>`);
    else if (e.t === 'CIRCLE') o.push(`<circle cx="${e.p[0]}" cy="${e.p[1]}" r="${e.p[2]}" fill="none" stroke="${c}" ${NS}/>`);
    else if (e.t === 'ARC') { const a0 = e.p[3] * Math.PI / 180, a1 = e.p[4] * Math.PI / 180, r = e.p[2], sw = ((e.p[4] - e.p[3]) % 360 + 360) % 360; o.push(`<path d="M${e.p[0] + r * Math.cos(a0)} ${e.p[1] + r * Math.sin(a0)}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${e.p[0] + r * Math.cos(a1)} ${e.p[1] + r * Math.sin(a1)}" fill="none" stroke="${c}" ${NS}/>`); }
    else if (e.t === 'INSERT' && D.blocks[e.n]) o.push(`<g transform="translate(${e.x} ${e.y}) rotate(${e.r || 0}) scale(${e.sx} ${e.sy})">${geomSvg({ents: D.blocks[e.n], blocks: D.blocks})}</g>`); });
  return o.join('');
}
// texty mimo prevrátenej skupiny (aby neboli zrkadlovo)
const textSvg = D => D.ents.filter(e => (e.t === 'TEXT' || e.t === 'MTEXT') && e.s).map(e => { const an = e.ha === 1 || e.ha === 4 ? 'middle' : e.ha === 2 ? 'end' : 'start', bl = e.va === 2 ? 'central' : e.va === 3 ? 'hanging' : 'auto';
  return `<text transform="translate(${e.x.toFixed(1)} ${(-e.y).toFixed(1)}) rotate(${(-(e.r || 0)).toFixed(1)})" font-size="${e.h.toFixed(0)}" fill="${LCOL(e.ly)}" text-anchor="${an}" dominant-baseline="${bl}">${esc(e.s)}</text>`; }).join('');
const symDraw = n => BL2[n] ? blkSvg(n) : (() => { const ty = spLib().ty[n]; return ty ? `<g transform="scale(1,-1)">${symIcoT(ty, 220).replace('<svg ', '<svg x="-110" y="-110" ')}</g>` : `<circle r="70" fill="none" stroke="#E9604E" ${NS}/>`; })();      /* detail bez CAD bloku: značka ako v 3D */
const symsSvg = () => P.syms.map((s, i) => `<g class="p2-s${P.sel.has(i) ? ' on' : ''}" data-i="${i}" transform="${symT(s)}"><circle r="115" class="hit"/>${symDraw(s.n)}</g>`).join('');

function counts() { const C = {}; P.syms.forEach(s => { C[s.n] = (C[s.n] || 0) + 1; }); return C; }
// materiál ako v Exceli (hárok Sklad): symbol × položky z katalógu spojov (spkat.js – rovnaké ako Detaily v 1_SP_Gen), súčet po položkách
function material(C) { const L = spLib(), M = {}; Object.entries(C).forEach(([n, k]) => { const ty = L.ty[n]; if (!ty) return; ty.it.forEach(i => { M[i.pr] = (M[i.pr] || 0) + i.n * k; }); });
  /* 3. 12. používateľ: do skladu píšu vlastné množstvo s rezervou – detaily (výpočet) a sklad sa nikdy nerovnajú → 2 stĺpce: výpočet z blokov | do skladu (zadá človek, prázdne = výpočet) */
  const G = {kov: 'Kovanie', sp: 'Spojovací', dop: 'Doplnky'}, SK = P.sklad || {};
  return `<div class="p2-mh"><span></span><i title="spočítané zo symbolov (detaily)">výpočet</i><i title="množstvo do skladu aj s rezervou – zapíšte sami">do skladu</i></div>` + Object.keys(G).map(g => { const R = Object.entries(M).filter(([id]) => ((L.pr[id] || {}).g || 'sp') === g); return R.length ? `<div class="p2-mg"><b>${G[g]}</b>${R.map(([id, k]) => `<div><span>${esc(String((L.pr[id] || {}).sk || id).replace(/\s*\(.*?\)\s*/g, ' ').trim())}</span><em>${k}</em><input data-sk="${esc(id)}" inputmode="numeric" placeholder="${k}" value="${SK[id] != null ? esc(SK[id]) : ''}" class="${SK[id] != null && +SK[id] < k ? 'low' : ''}" title="do skladu (s rezervou)"></div>`).join('')}</div>` : ''; }).join(''); }
// detaily ako v 3D (3. 12. používateľ: „v 3D máme detaily aj s ikonkami – daj ich do pôdorysu“): 3D značka, náhľad, názov z katalógu
const tyOf = n => spLib().ty[n], tyName = n => { const t = tyOf(n); return t ? t.sk || '' : TIP[n] || ''; };
const icoT = (n, px) => { const t = tyOf(n); return t ? symIcoL(t, px + 6) : ico(n, px); };
function palHtml() { return `<div class="sp-lib p2-lib"><div class="fltw"><input class="flt" data-pf placeholder="hľadať" value="${esc(P.pf || '')}"><button data-pu class="${P.pu ? 'on' : ''}" title="${P.pu ? 'len použité – klik = všetky' : 'všetky – klik = len použité'}"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Použité</button></div><div class="lst">${libRowsHtml({f: P.pf || '', on: P.add, cnt: counts(), onlyUsed: !!P.pu})}</div></div>`; }
function sideHtml() { const C = counts(), K = Object.keys(C).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})), tot = P.syms.length, mat = tot ? material(C) : '';
  return `<section><h4>Spoje <span>${tot} ks</span></h4>${K.map(n => `<div class="pr" data-cnt="${esc(n)}" title="${esc(tyName(n))} – klik: označiť všetky"><i>${icoT(n, 22)}</i><b>${esc(n)}</b><em>${C[n]}×</em><small>${esc(tyName(n))}</small></div>`).join('') || '<p class="p2-hint">Zatiaľ žiadne symboly.</p>'}</section>${mat ? `<section><h4>Materiál</h4>${mat}</section>` : ''}
    ${P.ro ? '<p class="p2-hint">Úpravy symbolov sú v Pracovnom režime.</p>' : `<section><h4>Pridať detail</h4>${palHtml()}
    <p class="p2-hint">${P.add ? `Klikni do výkresu – vloží sa <b>${P.add}</b> (prichytí sa k stretu osí). Esc = koniec.` : 'Klik = označiť, ťahať = posunúť, Shift = viac. <b>R</b> otočiť, <b>M</b> zrkadliť, <b>Del</b> zmazať, <b>Ctrl+Z</b> späť. Koliesko = zoom, stredné tlačidlo = posun.'}</p></section>`}`; }

function render(box, panZoom) {
  if (!P.D) { box.innerHTML = `<div class="p2-drop"><h3>Pôdorys z DXF</h3><p>Pretiahni sem pôdorys z Pamiru (.dxf) alebo už upravený výkres so symbolmi.<br>Symboly navrhnem sám, ty ich len skontroluješ a opravíš.</p><label class="ws-zkb">Vybrať DXF<input type="file" accept=".dxf" hidden></label></div>`; wireFile(box, panZoom); return; }
  const [x0, y0, x1, y1] = bbox(P.D), pad = Math.max(x1 - x0, y1 - y0) * 0.04, side = (x1 - x0) * 0.3, vb = [x0 - pad - side, -y1 - pad, x1 - x0 + 2 * pad + side, y1 - y0 + 2 * pad];      /* vľavo miesto pre panel */
  box.innerHTML = `<div class="p2"><svg class="vzk-svg p2-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><g class="p2-g" transform="scale(1,-1)">${geomSvg(P.D)}<g class="p2-sy">${symsSvg()}</g></g>${textSvg(P.D)}</svg>
    <aside class="pl-side p2-side">${sideHtml()}</aside>
    <nav class="pl-seg p2-bar">${P.ro ? '' : `${P.job ? '' : '<label title="načítať iný DXF">Načítať DXF<input type="file" accept=".dxf" hidden></label>'}<button data-auto title="zahodiť úpravy a navrhnúť symboly znova">Navrhnúť znova</button>`}<button data-dl title="výkres so symbolmi pre GstarCAD (vrstva SPOJE)">Stiahnuť DXF</button><span class="p2-src">${esc(P.name)} · ${esc(P.src || '')}</span></nav></div>`;
  const svg = box.querySelector('svg'), G = svg.querySelector('.p2-g'); panZoom(svg, vb); wireFile(box, panZoom);
  const W = ev => { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; const q = p.matrixTransform(G.getScreenCTM().inverse()); return {x: q.x, y: q.y}; };
  const redraw = () => { svg.querySelector('.p2-sy').innerHTML = symsSvg(); box.querySelector('.p2-side').innerHTML = sideHtml(); wireSide(); };
  // prichytenie k stretu osí kusov (koniec / priesečník) do 150 mm
  const snapPts = (() => { const {lines} = pieces(P.D), S = []; lines.forEach(l => { S.push(l.a, l.b); }); for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j], r = {x: a.b.x - a.a.x, y: a.b.y - a.a.y}, s = {x: b.b.x - b.a.x, y: b.b.y - b.a.y}, den = r.x * s.y - r.y * s.x; if (Math.abs(den) < 1e-6) continue; const q = {x: b.a.x - a.a.x, y: b.a.y - a.a.y}, t = (q.x * s.y - q.y * s.x) / den, u = (q.x * r.y - q.y * r.x) / den; if (t > -0.01 && t < 1.01 && u > -0.01 && u < 1.01) S.push({x: a.a.x + r.x * t, y: a.a.y + r.y * t}); } return S; })();
  const snap = p => { let b = null, bd = 150; snapPts.forEach(q => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; b = q; } }); return b ? {x: b.x, y: b.y} : p; };
  let drag = null;
  svg.addEventListener('pointerdown', ev => { if (P.ro || ev.button !== 0 || ev.pointerType === 'touch' && !P.add && !ev.target.closest('.p2-s')) return; const g = ev.target.closest('.p2-s'), p = W(ev);
    if (P.add) { snap0(); const q = snap(p); P.syms.push({n: P.add, x: q.x, y: q.y, r: 0, m: false}); P.sel = new Set([P.syms.length - 1]); changed(); redraw(); return; }
    if (!g) { if (P.sel.size) { P.sel = new Set(); redraw(); } return; }
    const i = +g.dataset.i; if (ev.shiftKey) { P.sel.has(i) ? P.sel.delete(i) : P.sel.add(i); } else if (!P.sel.has(i)) P.sel = new Set([i]);
    drag = {p, moved: false, orig: [...P.sel].map(k => [k, P.syms[k].x, P.syms[k].y])}; svg.setPointerCapture(ev.pointerId); redraw(); ev.stopPropagation(); });
  svg.addEventListener('pointermove', ev => { if (!drag) return; const p = W(ev), dx = p.x - drag.p.x, dy = p.y - drag.p.y; if (!drag.moved && Math.hypot(dx, dy) < 20) return; if (!drag.moved) { snap0(); drag.moved = true; }
    drag.orig.forEach(([k, x, y]) => { P.syms[k].x = x + dx; P.syms[k].y = y + dy; }); svg.querySelector('.p2-sy').innerHTML = symsSvg(); });
  svg.addEventListener('pointerup', () => { if (drag && drag.moved) changed(); drag = null; });
  const act = k => { if (k === 'esc') { P.add = null; P.sel = new Set(); redraw(); return; }
    if (k === 'undo') { if (!P.undo.length) return; P.syms = JSON.parse(P.undo.pop()); P.sel = new Set(); save(); redraw(); return; }
    if (!P.sel.size) return; snap0();
    if (k === 'del') { P.syms = P.syms.filter((_, i) => !P.sel.has(i)); P.sel = new Set(); }
    else P.sel.forEach(i => { const s = P.syms[i]; if (k === 'rot') s.r = ((s.r || 0) + 90) % 360; else if (k === 'rotb') s.r = ((s.r || 0) + 270) % 360; else if (k === 'mir') s.m = !s.m; });
    changed(); redraw(); };
  if (box._p2k) document.removeEventListener('keydown', box._p2k);
  box._p2k = ev => { if (!box.isConnected) { document.removeEventListener('keydown', box._p2k); return; } if (P.ro || /INPUT|TEXTAREA/.test((ev.target || {}).tagName || '')) return; const k = ev.key.toLowerCase();
    const a = k === 'delete' || k === 'backspace' ? 'del' : k === 'r' ? (ev.shiftKey ? 'rotb' : 'rot') : k === 'm' ? 'mir' : k === 'escape' ? 'esc' : (ev.ctrlKey || ev.metaKey) && k === 'z' ? 'undo' : null; if (a) { ev.preventDefault(); act(a); } };
  document.addEventListener('keydown', box._p2k);
  const wireSide = () => { const sd = box.querySelector('.p2-side');
    const wireAdd = () => sd.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const n = b.dataset.add; if (P.sel.size && !P.add) { snap0(); P.sel.forEach(i => { P.syms[i].n = n; }); changed(); } else P.add = P.add === n ? null : n; redraw(); });      /* označené + klik na symbol = zmena typu */
    wireAdd();
    sd.querySelectorAll('[data-sk]').forEach(i => { if (P.ro) i.disabled = true; i.onkeydown = ev => ev.stopPropagation(); i.onchange = () => { const v = i.value.trim().replace(',', '.'); P.sklad = P.sklad || {}; if (v === '' || !isFinite(+v)) delete P.sklad[i.dataset.sk]; else P.sklad[i.dataset.sk] = +v; i.classList.toggle('low', v !== '' && +v < +i.placeholder); save(); }; });
    { const pf = sd.querySelector('[data-pf]'); if (pf) { pf.onkeydown = ev => ev.stopPropagation(); pf.oninput = () => { P.pf = pf.value; sd.querySelector('.p2-lib .lst').innerHTML = libRowsHtml({f: P.pf, on: P.add, cnt: counts(), onlyUsed: !!P.pu}); wireAdd(); }; } }
    { const pu = sd.querySelector('[data-pu]'); if (pu) pu.onclick = () => { P.pu = !P.pu; redraw(); }; }
    sd.querySelectorAll('[data-cnt]').forEach(b => b.onclick = () => { P.sel = new Set(P.syms.map((s, i) => s.n === b.dataset.cnt ? i : -1).filter(i => i >= 0)); redraw(); }); };
  wireSide(); ['pointerdown', 'wheel'].forEach(t => box.querySelectorAll('.p2-side,.p2-bar').forEach(x => x.addEventListener(t, ev => ev.stopPropagation(), {passive: true})));
  const au = box.querySelector('[data-auto]'); if (au) au.onclick = () => { if (au.dataset.sure !== '1') { au.dataset.sure = '1'; au.textContent = 'Naozaj? Úpravy sa stratia'; setTimeout(() => { au.dataset.sure = ''; au.textContent = 'Navrhnúť znova'; }, 3000); return; } snap0(); P.syms = autoSymbols(P.D); P.src = 'návrh'; P.sel = new Set(); changed(); render(box, panZoom); };
  box.querySelector('[data-dl]').onclick = () => { const b = writeDxf(P.D, P.syms, BL2), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b], {type: 'application/dxf'})); a.download = (P.name || 'podorys').replace(/\.dxf$/i, '') + ' - spoje.dxf'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
}
function wireFile(box, panZoom) {
  const go = async f => { if (!f) return; try { load(dxfDecode(await f.arrayBuffer()), f.name); save(); render(box, panZoom); } catch (e) { alert('DXF sa nedá načítať: ' + e.message); } };
  box.querySelectorAll('input[type=file]').forEach(i => i.onchange = () => go(i.files[0]));
  if (!box._p2d) { box._p2d = 1; box.addEventListener('dragover', ev => { ev.preventDefault(); }); box.addEventListener('drop', ev => { ev.preventDefault(); const f = [...(ev.dataTransfer.files || [])].find(x => /\.dxf$/i.test(x.name)); go(f); }); }
}
