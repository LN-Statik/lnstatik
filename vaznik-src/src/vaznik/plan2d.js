// PÔDORYS 2D z DXF (3. 12., používateľ): „vymakať 2D – načítaj pôdorys z .dxf, osaď symboly, my ich vieme pridať, odobrať, upraviť; Excel nie zvlášť, ale rovno v appke“.
// Postup: DXF z Pamiru (alebo už upravený z CADu) → symboly (z výkresu, inak automatický návrh) → úpravy myšou → počty → DXF späť do CADu.
import {dxfDecode, parseDxf, writeDxf} from './dxf2d.js';
import {opravSteny, stenyZap} from './steny2d.js';
import {stenyObj, vaznikyObj, stenyObrys, objAt, objInfo, objRef, polyD} from './objekty.js';
import {autoSymbols, symbolsIn, isTrussLayer, pieces, pamirAnchors, situations} from './osad2d.js';
import {pfxOf, pfxGet} from './predpony.js';
import {BL2} from './blok2d.js';
import {SPP} from './spravidla.js';
import {buildIndex, snapAt, ortho, snapMark, distSeg, SNAP_N, segInRect, segTouchRect} from './draw2d.js';
import {lib as spLib, typeList, GROUPS, tyAlias, setProjTy, saveType, delType} from './spkat.js';
import {LOGO} from './logo.js';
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
const blkSvg = n => (BL2[n] || []).map(([t, c, p, op]) => t === 'l' ? `<line x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="${c}" ${NS}/>` : t === 'c' ? `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="none" stroke="${c}" ${NS}/>`
  : `<polyline points="${p.join(' ')}${t === 'p' || t === 'h' ? ' ' + p[0] + ' ' + p[1] : ''}" fill="${t === 'h' ? c : 'none'}"${t === 'h' && op != null && op < 1 ? ` fill-opacity="${op}"` : ''} stroke="${t === 'h' ? 'none' : c}" ${NS}/>`).join('');
const symT = s => `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${(s.r || 0).toFixed(1)}) scale(${s.m ? -1 : 1} 1)`;
const ico = (n, px = 22) => `<svg viewBox="-110 -110 220 220" width="${px}" height="${px}"><g transform="scale(1,-1)">${blkSvg(n)}</g></svg>`;

// P: {k, name, text, D, syms, sel: Set, add, undo}
const LY_OWN = 'Moje čiary', LY_SYM = 'Symboly spojov', LY_DIM = 'Kóty', LY_AX = '__osi', LY_POM = 'Pomúrnica', LY_ST = 'Steny', LY_VZ = 'Väzníky';
const TOOLS = [['sel', 'Výber', 'výber a posun symbolov aj čiar (Esc)'], ['line', 'Čiara', 'kresliť čiaru – klik, klik… Esc / pravé tlačidlo = koniec (L)'], ['dim', 'Kóta', 'kóta – bod, bod, poloha čiary; s Ortho / Shift vodorovná alebo zvislá (K)'], ['meas', 'Meranie', 'odmerať dĺžku a uhol – klik, klik (D)'], ['mp', 'Prevziať vlastnosti', 'prevzatie vlastností – klik na vzorovú čiaru, potom klik na čiary, ktoré sa majú zmeniť (Esc = koniec)']];
let P = null;
// dxf = {text, name} – pôdorys načítaný so zákazkou (06_Výroba/<ZK>.dxf); ro = prehliadač (bez úprav)
let WL = null, WST = null, OR = null;      /* OR = model zákazky (steny a väzníky ako objekty, 13. 12.) */
      /* 13. 12.: obrysy stien z modelu Pamiru – oprava stien v kresbe (steny2d.js) */
async function ensure(zk, dxf) {
  const key = zk || '_'; WL = (dxf && dxf.walls) || null; OR = (dxf && dxf.R) || null;
  if (P && dxf && dxf.wid && P.k === key) P.wid = dxf.wid;
  if (OR && P && P.D && P.D._mod !== OR) { try { modMark(P.D); } catch (e) { console.warn('objekty v 2D', e); } P.D._mod = OR; WST = null; }
  if (!P || P.k !== key || (dxf && P.text !== dxf.text)) {
    P = {k: key, name: '', text: '', D: null, syms: [], sel: new Set(), add: null, undo: [], wid: (dxf && dxf.wid) || {}}; const s = await iget(key);
    if (dxf) { if (s && s.text === dxf.text) load(s.text, s.name, s.syms); else { load(dxf.text, dxf.name); if (s && s.syms && s.syms.length) { P.undo.push(JSON.stringify(s.syms)); P.src = 'výkres sa zmenil (Ctrl+Z = staré symboly)'; } save(); } }
    else if (s && s.text) load(s.text, s.name, s.syms);
    P.ptys = (s && s.ptys) || {}; setProjTy(P.ptys);      /* 12. 12.: detaily projektu */
    P.wfix = !(s && s.text === P.text && s.wfix === false); if (P.D && !P.wfix) stenyZap(P.D, false);
    P.sklad = (s && s.sklad) || {}; P.lines = (s && s.text === P.text && s.lines) || []; P.dims = (s && s.text === P.text && s.dims) || []; P.mode = (s && s.mode) || 'auto'; P.hide = new Set((s && s.text === P.text && s.hide) || []); P.lhide = new Set((s && s.lhide) || []); P.tmov = (s && s.text === P.text && s.tmov) || {}; P.fmt = (s && s.fmt) || 'A3'; P.est = (s && s.text === P.text && s.est) || {}; tmovApply();
  }
}
/* 11. 12. používateľ: „zavetrenia do zvlášť hladiny – pri načítaní zákazky vypnutá, dá sa zapnúť“: čiary DXF, ktoré ležia na latkách zavetrenia z IFC, a ich popisy → hladina Zavetrenie */
export const LY_ZAV = 'Zavetrenie';
function zavLayer(zav) { if (!P || !P.D || !zav || !zav.seg || P.zavFor === zav) return; P.zavFor = zav;
  const ds = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], L = d[0] * d[0] + d[1] * d[1] || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / L)); return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]); };
  const near = (p, q) => { let bi = -1, bd = 80; zav.seg.forEach(([a, b], i) => { const d = Math.max(ds(p, a, b), ds(q, a, b)); if (d < bd) { bd = d; bi = i; } }); return bi; }; let n = 0;      /* 12. 12.: najbližšia latka, nie prvá v zozname (farby sedia s 3D) */
  const lab = new Map(pieces(P.D).lines.map(l => [l.ei, l.mk])), free = ei => { const m = lab.get(ei); return !m || zav.names.includes(m) || !pfxOf(m); };      /* kus s popisom (K5 krokva, na ktorej leží latka) ostáva – presúva sa len čiara bez popisu alebo s popisom zavetrenia */
  P.D.ents.forEach((e, ei) => { const k = e.t === 'LINE' && ((isTrussLayer(e.ly) && free(ei)) || (e.ly === 'Standard' && Math.hypot(e.p[2] - e.p[0], e.p[3] - e.p[1]) > 300)) ? near([e.p[0], e.p[1]], [e.p[2], e.p[3]]) : -1; if (k >= 0) { e.ly = LY_ZAV; e.zc = (zav.col || [])[k]; n++; }
    else if ((e.t === 'TEXT' || e.t === 'MTEXT') && e.s && zav.names.includes(String(e.s).trim())) { e.ly = LY_ZAV; e.zc = (zav.ncol || {})[String(e.s).trim()]; n++; } });
  if (n) { P._pl = null; P.lhide.add(LY_ZAV); } }      /* každé načítanie zákazky = hladina vypnutá */
/* tabuľka zaťažení (z exportu .json) – len na pozretie */
/* 12. 12. používateľ: nad symbolom nie krížik (move) – malý výberový štvorček ako v AutoCADe (pocit presného výberu) */
const PICK = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"17\" height=\"17\"><circle cx=\"8.5\" cy=\"8.5\" r=\"3.6\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".7\" stroke-width=\"2.2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"3.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\".9\"/></svg>')}") 8 8, default`;      /* 12. 12.: menší, tenší, krúžok */
try { window.__p2 = () => P; } catch (e) { /* nič */ }      /* testy */
export async function plan2dView(box, {zk, panZoom, dxf, ro, auto3d, loading, load, navrh, plates, pome, pomSave}) { await ensure(zk, dxf); P.load = load || null; P.navrh = navrh || null; P.plates = plates || null; P.pome = pome || null; P.pomSave = pomSave || null; P.psel = P.psel || new Set(); if (P.pcmp === undefined) { try { const v = localStorage.getItem('lnsm_p2cmp'); P.pcmp = v === '1'; if (v === '2') P.pclosed = true; } catch (e) { P.pcmp = false; } } if (dxf && dxf.zav) zavLayer(dxf.zav); P.ro = !!ro; P.job = !!dxf; P.auto3d = auto3d || null; P.loading = !!loading;
  render(box, panZoom); }
// AUTOMATICKY (3. 12. používateľ: „ty si sa už učil, ktorý detail má ísť kam v 3D – aplikuj tú časť symbolov“): spoje z pravidiel 3D na ich miestach + 2D pravidlá tam, kde 3D nič nedalo
/* 12. 12. používateľ: spoje z miest konštrukcie (navrh2d.js) – každý symbol má kľúč miesta a dôvod; zo starého 2D pravidla len kotvy A01 (stred poľa) a zavetrovací pás C01 */
function genAuto0n() { let L = null; try { L = P.navrh ? P.navrh() : null; } catch (e) { console.warn('návrh spojov', e); L = null; } if (!L || !L.length) return null;
  return {syms: L.map(q => ({n: q.n, x: q.x, y: q.y, r: q.r, m: !!q.m, key: q.key, k: q.k, why: q.why})), n3: L.length}; }
/* 13. 12. používateľ: nedávať nič podľa starého návrhu – len isté symboly z miest (bez modelu nič) */
function genAuto() { const r = genAuto0n() || {syms: [], n3: 0}; r.syms.forEach(q => { q.n = tyAlias(q.n); }); return r; }      /* 12. 12.: zlúčené typy (E04 → E03, F02/F03 → F01…) */
/* 13. 12.: aktuálne 2D symboly pre 3D (spoje v 3D sa skladajú zo symbolov s miestom); null = 2D ešte nie je načítané */
export function plan2dSyms() { return P.D && P.syms ? P.syms : null; }
export async function plan2dReady({zk, dxf}) { await ensure(zk, dxf); return plan2dSyms(); }
// pre report Spojovací (Sklad / Montáž): symboly z 2D a množstvá do skladu (s rezervou)
export async function plan2dData({zk, dxf}) { await ensure(zk, dxf); const S = P.D ? situations(P.D, P.syms) : []; return {syms: P.syms.map((q, i) => Object.assign({}, q, {sit: S[i] || null})), sklad: P.sklad || {}}; }
/* DETAIL PROJEKTU (12. 12.): zloženie sa upravuje v okne Spoje – ukladá sa pri zákazke, nie do knižnice kancelárie */
export function setProjType(id, it) { if (!P || !P.ptys || !P.ptys[id]) return; P.ptys[id] = Object.assign({}, P.ptys[id], {it}); setProjTy(P.ptys); save(); }
export function setSklad(id, v) { if (!P) return; P.sklad = P.sklad || {}; if (v == null || v === '') delete P.sklad[id]; else P.sklad[id] = v; save(); }      /* aj text: „22Ľ+22P“, „2x 1,2m“ */
function load(text, name, syms) {
  const D = parseDxf(text); { const X = new Set(); pamirAnchors(D, X); X.forEach(i => { D.ents[i].skip = 1; }); }      /* kotvy z Pamiru (X) sa nekreslia – nahradí ich symbol A01 (3. 12.) */
  roles(D, name); if (OR) { WST = null; try { modMark(D); } catch (e) { console.warn('objekty v 2D', e); } D._mod = OR; } else try { WST = WL && SPP.steny && SPP.steny.on ? opravSteny(D, WL) : null; } catch (e) { console.warn('oprava stien', e); WST = null; }      /* s modelom kreslí steny a väzníky model (objekty) */
  D.ents.forEach(e => { if (e.t === 'TEXT' || e.t === 'MTEXT') { e.ox = e.x; e.oy = e.y; } });
  P.D = D; P.text = text; P.name = name || ''; P.sel = new Set(); P.undo = [];
  const codes = [...new Set(D.ents.filter(e => e.t === 'INSERT' && /^[A-Z]\d\d$/.test(e.n || '')).map(e => e.n))];      /* bloky v tvare A01/B03/H01 (ako Excel) */
  const own = symbolsIn(D, codes); D.ents = D.ents.filter(e => !(e.t === 'INSERT' && codes.includes(e.n)));
  if (syms) syms.forEach(q => { q.n = tyAlias(q.n); });      /* 12. 12.: E04 → E03 (LK pol napol), F02/F03 → F01, F05/F06 → F04 */
  P.syms = syms || own; P.src = syms ? 'uložené' : own.length ? 'z výkresu' : 'prázdne'; P.fresh = false;      /* 3. 12. používateľ: pri natiahnutí strechy žiadne automatické spoje – len tlačidlom A */
}
// posunuté popisy (3. 12. používateľ: „neviem posunúť popisy“): {index entity: [x, y]}
function tmovApply() { if (!P || !P.D) return; P.D.ents.forEach((e, i) => { if (e.ox == null) return; const m = P.tmov && P.tmov[i]; e.x = m ? m[0] : e.ox; e.y = m ? m[1] : e.oy; }); }
const obTxt = q => { if (!OR) return ''; const r = q.ob || objRef(OR, [q.x, q.y]), s = [r.vm, r.sn].filter(Boolean); return s.length ? ' · ' + s.join(' · ') : ''; };
const symOb = () => { if (!OR || !P.syms) return; try { P.syms.forEach(q => { q.ob = objRef(OR, [q.x, q.y]); }); } catch (e) { console.warn('odkaz spoja', e); } };      /* 13. 12.: každý symbol vie, ku ktorému väzníku a stene patrí */
const save = () => { clearTimeout(save.t); save.t = setTimeout(() => symOb() || iset(P.k, {k: P.k, t: Date.now(), name: P.name, text: P.text, syms: P.syms, sklad: P.sklad || {}, ptys: P.ptys || {}, lines: P.lines || [], dims: P.dims || [], mode: P.mode || 'auto', hide: [...(P.hide || [])], lhide: [...(P.lhide || [])], tmov: P.tmov || {}, fmt: P.fmt || 'A3', est: P.est || {}, wfix: P.wfix !== false}), 400); };
const snap0 = () => (P.redo = [], P.undo.push(JSON.stringify({pm: P.pome ? P.pome.m : null, t: P.tmov || {}, s: P.syms, l: P.lines || [], k: P.dims || [], m: P.mode, h: [...(P.hide || [])], e: P.est || {}}))), changed = () => { if (P.undo.length > 100) P.undo.shift(); prunePty(); save(); };
/* 12. 12. používateľ: keď zmažem všetky bloky detailu projektu, zmizne aj z knižnice (detail už neexistuje) */
const prunePty = () => { if (!P || !P.ptys) return; let ch = false; Object.keys(P.ptys).forEach(id => { if (id !== P.newTy && !P.syms.some(z => z.n === id)) { delete P.ptys[id]; ch = true; } }); if (ch) setProjTy(P.ptys); };

function bbox(D) { let x0 = 1e18, y0 = 1e18, x1 = -1e18, y1 = -1e18; const a = (x, y) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
  const tr = D.ents.some(e => isTrussLayer(e.ly) && e.t !== 'TEXT');      /* pohľad na strechu (vrstva väzníkov), poznámky bokom nie */
  D.ents.forEach(e => { if (tr && !isTrussLayer(e.ly)) return; if (e.p && (e.t === 'LINE' || e.t === 'LWPOLYLINE' || e.t === 'POLYLINE')) for (let i = 0; i + 1 < e.p.length; i += 2) a(e.p[i], e.p[i + 1]); else if (e.t === 'CIRCLE' || e.t === 'ARC') { a(e.p[0] - e.p[2], e.p[1] - e.p[2]); a(e.p[0] + e.p[2], e.p[1] + e.p[2]); } });
  return x0 > x1 ? [0, 0, 1000, 1000] : [x0, y0, x1, y1]; }
/* ČISTÝ PÔDORYS (4. 12. používateľ: „potrebujem steny, pomúrnicu, drevené prvky a tvar strechy… všetko ostatné nie“):
   z pôdorysu Pamiru (Podlaží 1.dxf) sa berie len: os prvku + popis (vrstva väzníkov), stena (čiary), pomúrnica (pás 120–170 mm),
   iná podpora (užší/širší pás), strešná rovina (uzavretý obrys širší ako 400 mm). Ostatné (rezy, kóty, texty, výplne, bloky) sa ignoruje. */
const ST_N = {stena: 'stena', pom: 'pomúrnica', opora: 'podpora', strecha: 'okraj strechy', hreben: 'nárožie / hrebeň', prvok: 'os prvku', pas: 'pás prvku', ln: 'moja čiara'};
const ROLE_ORD = {strecha: 0, opora: 1, pom: 2, stena: 3, prvok: 4};
function roles(D, name) {
  if (!D.ents.some(e => isTrussLayer(e.ly) && e.t === 'LINE')) return;
  if (!/^podla[žz]/i.test(String(name || '').normalize('NFC')) && !(D.hatch || []).some(h => h.c === 9 || h.c === 151)) return;      /* len pôdorys Pamiru (Podlaží 1.dxf); iný výkres sa kreslí celý ako doteraz */
  const TL = pieces(D).lines.filter(l => l.ei != null); TL.forEach(l => { const e = D.ents[l.ei]; e.k = l.k; e.mk = l.mk; });
  /* úsek bez popisu, ktorý pokračuje v priamke popísaného úseku (rozdelené nárožné/štítové kusy) = ten istý prvok */
  for (let it = 0, ch = true; ch && it < 6; it++) { ch = false; TL.forEach(l => { const e = D.ents[l.ei]; if (e.mk) return;
    const o = TL.find(q => { const f = D.ents[q.ei]; if (!f.mk || Math.abs(Math.abs(q.u.x * l.u.x + q.u.y * l.u.y) - 1) > 1e-3 || Math.abs((l.a.x - q.a.x) * q.u.y - (l.a.y - q.a.y) * q.u.x) > 5) return false;
      return [l.a, l.b].some(p => [q.a, q.b].some(r => Math.hypot(p.x - r.x, p.y - r.y) < 20)); });
    if (o) { e.mk = D.ents[o.ei].mk; e.k = D.ents[o.ei].k; ch = true; } }); }
  D.ents.forEach(e => {
    if (isTrussLayer(e.ly)) { e.role = e.t === 'LINE' ? 'prvok' : (e.t === 'TEXT' || e.t === 'MTEXT') ? 'popis' : null; }
    else if (e.t === 'LINE') e.role = 'stena';
    else if ((e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') && e.p && e.p.length >= 6) {
      if (!e.cl) e.role = 'stena';
      else { let A = 0, mx = 0; const n = e.p.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, x0 = e.p[2 * i], y0 = e.p[2 * i + 1], x1 = e.p[2 * j], y1 = e.p[2 * j + 1]; A += x0 * y1 - x1 * y0; mx = Math.max(mx, Math.hypot(x1 - x0, y1 - y0)); }
        const w = Math.abs(A) / 2 / (mx || 1); let x0 = 1e18, y0 = 1e18, x1 = -1e18, y1 = -1e18; for (let i = 0; i < e.p.length; i += 2) { x0 = Math.min(x0, e.p[i]); x1 = Math.max(x1, e.p[i]); y0 = Math.min(y0, e.p[i + 1]); y1 = Math.max(y1, e.p[i + 1]); }
        const h = (D.hatch || []).find(q => Math.abs(q.bb[0] - x0) < 6 && Math.abs(q.bb[1] - y0) < 6 && Math.abs(q.bb[2] - x1) < 6 && Math.abs(q.bb[3] - y1) < 6);      /* výplň Pamiru: 9 = obvodová stena / pomúrnica, 254 = vnútorná stena / pomúrnica (11. 12., 26ZK153: pás 145 so šrafou 254 = pomúrnica na vnútornej stene) */
        if (h) e.hb = h;
        e.role = h && h.c === 24 ? null : h && h.c === 151 ? 'strecha' : h && h.c === 9 ? (w <= 220 ? 'pom' : 'opora') :      /* 11. 12.: Pamir šrafuje aj steny bez pomúrnice (300) – šrafa len na pás pomúrnice */ h && h.c === 254 ? (w <= 170 ? 'pom' : 'opora') : w >= 1000 ? 'strecha' : w >= 400 ? null : w >= 120 && w <= 170 ? 'pom' : 'opora'; } }      /* 24 = malá značka Pamiru (štvorček) – ignorovať */
    else e.role = null;
    if (!e.role) e.skip = 1; });
  /* strecha: okraj (hrana len jednej roviny) vs. nárožie/hrebeň/úžľabie (hrana dvoch rovín) – 4. 12.: okraj 0,40 dvojbodkočiarkou */
  { const R = D.ents.filter(e => e.role === 'strecha'), E = []; R.forEach(e => { const n = e.p.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; E.push([e, i, e.p[2 * i], e.p[2 * i + 1], e.p[2 * j], e.p[2 * j + 1]]); } });
    const same = (a, b) => (Math.hypot(a[2] - b[4], a[3] - b[5]) < 5 && Math.hypot(a[4] - b[2], a[5] - b[3]) < 5) || (Math.hypot(a[2] - b[2], a[3] - b[3]) < 5 && Math.hypot(a[4] - b[4], a[5] - b[5]) < 5);
    R.forEach(e => { e.ein = []; }); E.forEach(a => { a[0].ein[a[1]] = E.some(b => b !== a && b[0] !== a[0] && same(a, b)); }); }
  /* odkazová čiarka k popisu (krátka, bez prvku, koniec pri popise) – nekreslí sa (4. 12. „čiara čo ostala visieť“ pri P2) */
  { const TX = D.ents.filter(e => e.role === 'popis'); D.ents.forEach(e => { if (e.role !== 'prvok' || e.mk) return; const L = Math.hypot(e.p[2] - e.p[0], e.p[3] - e.p[1]); if (L > 450) return;
    if (TX.some(t => Math.min(Math.hypot(t.x - e.p[0], t.y - e.p[1]), Math.hypot(t.x - e.p[2], t.y - e.p[3])) < 300)) { e.role = null; e.skip = 1; } }); }
  /* hrany stenových prvkov (stĺp, kus steny), ktoré Pamir dá len ako výplň bez obrysu (4. 12. používateľ: „hrany stĺpa chýbali“) – obrys z hranice výplne */
  const has = new Set(); D.ents.forEach(e => { if ((e.role === 'pom' || e.role === 'opora') && e.hb) has.add(e.hb); });
  (D.hatch || []).forEach(h => { if ((h.c === 9 || h.c === 254) && h.pts && h.pts.length >= 6 && !has.has(h)) D.ents.push({t: 'LWPOLYLINE', ly: 'Standard', c: 7, cl: true, p: h.pts.slice(), role: h.c === 9 ? 'pom' : 'opora'}); });
}
/* 4. 12. používateľ: pôdorys jednofarebný (farebné sú len bloky spojov); P a G ako pás v skutočnej hrúbke (JSON Pamiru, inak SPP.p2d) */
const bandW = e => { if (!e.k || !(e.k === 'P' || e.k[0] === 'G')) return 0; const b = String(e.mk || '').toUpperCase().replace(/\.\d+$/, ''), W = (P && P.wid) || {};
  return W[b] || (e.k === 'P' ? SPP.p2d.sirkaP : SPP.p2d.sirkaG); };
const bandPts = (e, w) => { const [x0, y0, x1, y1] = e.p, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
  return [x0 + nx, y0 + ny, x1 + nx, y1 + ny, x1 - nx, y1 - ny, x0 - nx, y0 - ny].map(v => v.toFixed(1)).join(' '); };
const LCOL = ly => isTrussLayer(ly) ? '#7FA889' : '#C9CED6';
/* POMÚRNICA AKO OBJEKT (13. 12.): kusy z modelu (platesOf – rovnaké ako v 3D), výber, konce sa ťahajú, Delete = zmazať; úpravy = POME (ukladajú sa so spojmi zákazky) */
const pomList = () => { try { return P.plates ? P.plates() : []; } catch (e) { return []; } };
const pomEnds = p => { const L = p.L0 + p.ea + p.eb, u = [(p.B[0] - p.A[0]) / (Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1), (p.B[1] - p.A[1]) / (Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1)];
  return [{e: 'a', P: p.A, u: [-u[0], -u[1]], on: !p.cuts.length || p.cuts[0][0] > 0}, {e: 'b', P: p.B, u, on: true, L}]; };
function pomSvg() { if (!P || !P.plates || (P.lhide && P.lhide.has(LY_POM))) return ''; const hs = (P.hs || 40);
  return pomList().map(p => p.pieces.map(q => `<polygon class="p2r-pom p2-pm${P.psel && P.psel.has(p.i) ? ' sel' : ''}" data-pm="${p.i}" points="${q.quad.map(v => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join(' ')}" ${NS}/>`).join('')
    + (P.psel && P.psel.has(p.i) ? pomEnds(p).map(E => `<rect class="p2-pmh" x="${(E.P[0] - hs / 2).toFixed(1)}" y="${(E.P[1] - hs / 2).toFixed(1)}" width="${hs}" height="${hs}" ${NS}/>`).join('') : '')).join(''); }
/* STENY A VÄZNÍKY AKO OBJEKTY (13. 12.): čiary stien a osí väzníkov z DXF, ktoré má aj model, sa nekreslia (ostávajú na chytanie bodov) – kreslí ich objekt z modelu */
function modMark(D) { const S = stenyObj(OR), V = vaznikyObj(OR), on = (x, y) => S.some(s => polyD([x, y], s.poly) < 12);
  D.ents.forEach(e => { if (!e.p || e.skip) return; const pts = []; for (let i = 0; i + 1 < e.p.length; i += 2) pts.push([e.p[i], e.p[i + 1]]); if (!pts.length) return;
    if ((e.role === 'stena' || e.role === 'opora') && pts.every(q => on(q[0], q[1]))) e.mod = 'st';
    else if (e.cl && pts.length === 3 && Math.max(...pts.map((q, i) => { const r = pts[(i + 1) % 3]; return Math.hypot(r[0] - q[0], r[1] - q[1]); })) <= ((SPP.steny || {}).sipka || 250) && pts.some(q => S.some(s => polyD(q, s.poly) < 500))) e.mod = 'sip';      /* šípky Pamiru pri stenách (13. 12. používateľ: ostali) */
    else if (e.role === 'prvok' && e.t === 'LINE') { const d = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]], l = Math.hypot(d[0], d[1]) || 1;
      if (V.some(v => Math.abs((d[0] * v.u[1] - d[1] * v.u[0]) / l) < 0.03 && pts.every(q => { const ab = [v.B[0] - v.A[0], v.B[1] - v.A[1]], L2 = ab[0] * ab[0] + ab[1] * ab[1] || 1, tt = ((q[0] - v.A[0]) * ab[0] + (q[1] - v.A[1]) * ab[1]) / L2; return tt > -0.02 && tt < 1.02 && Math.abs((q[0] - v.A[0]) * v.u[1] - (q[1] - v.A[1]) * v.u[0]) < Math.max(40, v.w / 2 + 15); }))) e.mod = 'vz'; } }); }
/* 13. 12. používateľ: krov sa nedal na prvý pohľad odlíšiť od stien → steny majú jemnú plnú plochu (pod pomúrnicou), prievlak slabšiu */
function objFillSvg() { if (!OR || (P.lhide && P.lhide.has(LY_ST))) return ''; const d = L => L.map(s => 'M' + s.poly.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z').join(''), S = stenyObj(OR).filter(s => !s.kom);
  return `<path class="p2-stf p2-stfp" d="${d(S.filter(s => s.pri))}"/><path class="p2-stf" d="${d(S.filter(s => !s.pri))}"/><path class="p2-stf p2-stfk" d="${d(stenyObj(OR).filter(s => s.kom))}"/>`; }
function objSvg(part) { if (!OR) return ''; const o = [], sel = P.osel, hs = P.lhide || new Set(), f = v => v.toFixed(1);
  if (part !== 'v' && !hs.has(LY_ST)) { stenyObj(OR).forEach(s => o.push(`<polygon class="p2-ob p2-obs${s.id === sel ? ' sel' : ''}" data-ob="${esc(s.id)}" points="${s.poly.map(q => f(q[0]) + ' ' + f(q[1])).join(' ')}" ${NS}/>`));
    stenyObrys(OR).forEach(l => o.push(`<line class="p2r-stena${l.pri ? ' p2r-pri' : ''}" x1="${f(l.a[0])}" y1="${f(l.a[1])}" x2="${f(l.b[0])}" y2="${f(l.b[1])}" ${NS}/>`)); }
  if (part !== 's' && !hs.has(LY_VZ)) vaznikyObj(OR).forEach(v => { const n = [-v.u[1] * Math.max(v.w, 60) / 2, v.u[0] * Math.max(v.w, 60) / 2];
    o.push(`<polygon class="p2-ob p2-obv${v.id === sel || sel === 'M:' + v.mark ? ' sel' : ''}" data-ob="${v.id}" points="${[[v.A[0] + n[0], v.A[1] + n[1]], [v.B[0] + n[0], v.B[1] + n[1]], [v.B[0] - n[0], v.B[1] - n[1]], [v.A[0] - n[0], v.A[1] - n[1]]].map(q => f(q[0]) + ' ' + f(q[1])).join(' ')}" ${NS}/><line class="p2r-prvok" x1="${f(v.A[0])}" y1="${f(v.A[1])}" x2="${f(v.B[0])}" y2="${f(v.B[1])}" ${NS}/>`); });
  return o.join(''); }
function geomSvg(D, hide) {
  const o = [], R = [], ES = (P && P.D === D && P.est) || {}, PO = P && P.D === D && P.plates; if (PO) R.push([ROLE_ORD.pom, `<g class="p2-pomg">${pomSvg()}</g>`]); if (OR && P && P.D === D) R.push([1.5, `<g class="p2-stfg">${objFillSvg()}</g>`], [1.6, `<g class="p2-obg" data-op="s">${objSvg('s')}</g>`], [ROLE_ORD.stena, `<g class="p2-obg" data-op="v">${objSvg('v')}</g>`]);      /* 13. 12.: pomúrnica = objekt modelu (rovnaký ako v 3D) */
  D.ents.forEach((e, ei) => { if (e.skip || (hide && hide.has(ei))) return; if (PO && e.role === 'pom') return; if (e.mod && OR) return; if (hide && P && P.lhide && P.lhide.has(e.ly)) return; const de = hide ? ` data-e="${ei}"` : '';
    if (ES[ei] && e.p && (e.t === 'LINE' || e.t === 'LWPOLYLINE' || e.t === 'POLYLINE')) { const c2 = ES[ei] === 'ln' ? 'p2-ln' : 'p2r-' + ES[ei];      /* typ čiary prevzatý nástrojom „prevziať vlastnosti“ */
      R.push([4, e.t === 'LINE' ? `<line class="${c2}" x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}"${de} ${NS}/>` : `<polyline class="${c2}" points="${e.p.map(v => v.toFixed(1)).join(' ')}${e.cl ? ' ' + e.p[0].toFixed(1) + ' ' + e.p[1].toFixed(1) : ''}" fill="none"${de} ${NS}/>`]); return; }
    if (e.ly === LY_ZAV && e.t === 'LINE') { R.push([5, `<line class="p2r-zav" style="stroke:${e.zc || '#2F6FD0'}" x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}"${de} ${NS}/>`]); return; }      /* 11. 12.: zavetrenie farebne (druh ako v 3D) */
    if (e.role && e.role !== 'popis') { const pts = e.p.map(v => v.toFixed(1)).join(' ');      /* čistý pôdorys – vzhľad v ws.css (p2r-…) */
      const bw = e.role === 'prvok' ? bandW(e) : 0;
      R.push([ROLE_ORD[e.role], bw ? `<polygon class="p2r-pas" points="${bandPts(e, bw)}"${de} ${NS}/>` : e.role === 'prvok' ? `<line class="p2r-prvok" x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}"${de} ${NS}/>`
        : e.role === 'stena' ? (e.t === 'LINE' ? `<line class="p2r-stena" x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}"${de} ${NS}/>` : `<polyline class="p2r-stena" points="${pts}" fill="none"${de} ${NS}/>`)
        : e.role === 'strecha' && e.ein ? (() => { const n = e.p.length / 2, o2 = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; o2.push(`<line class="${e.ein[i] ? 'p2r-hreben' : 'p2r-strecha'}" x1="${e.p[2 * i].toFixed(1)}" y1="${e.p[2 * i + 1].toFixed(1)}" x2="${e.p[2 * j].toFixed(1)}" y2="${e.p[2 * j + 1].toFixed(1)}"${de} ${NS}/>`); } return o2.join(''); })()
        : `<polygon class="p2r-${e.role}" points="${pts}"${de} ${NS}/>`]); return; }
    const c = LCOL(e.ly), da = (isTrussLayer(e.ly) ? ' stroke-dasharray="6 3 1.5 3"' : '') + de;
    if (e.t === 'LINE') o.push(`<line x1="${e.p[0].toFixed(1)}" y1="${e.p[1].toFixed(1)}" x2="${e.p[2].toFixed(1)}" y2="${e.p[3].toFixed(1)}" stroke="${c}"${da} ${NS}/>`);
    else if (e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') o.push(`<polyline points="${e.p.map(v => v.toFixed(1)).join(' ')}${e.cl && e.p.length > 1 ? ' ' + e.p[0].toFixed(1) + ' ' + e.p[1].toFixed(1) : ''}" fill="none" stroke="${c}"${de} ${NS}/>`);
    else if (e.t === 'CIRCLE') o.push(`<circle cx="${e.p[0]}" cy="${e.p[1]}" r="${e.p[2]}" fill="none" stroke="${c}"${de} ${NS}/>`);
    else if (e.t === 'ARC') { const a0 = e.p[3] * Math.PI / 180, a1 = e.p[4] * Math.PI / 180, r = e.p[2], sw = ((e.p[4] - e.p[3]) % 360 + 360) % 360; o.push(`<path d="M${e.p[0] + r * Math.cos(a0)} ${e.p[1] + r * Math.sin(a0)}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${e.p[0] + r * Math.cos(a1)} ${e.p[1] + r * Math.sin(a1)}" fill="none" stroke="${c}"${de} ${NS}/>`); }
    else if (e.t === 'INSERT' && D.blocks[e.n]) o.push(`<g transform="translate(${e.x} ${e.y}) rotate(${e.r || 0}) scale(${e.sx} ${e.sy})">${geomSvg({ents: D.blocks[e.n], blocks: D.blocks})}</g>`); });
  return R.sort((a, b) => a[0] - b[0]).map(r => r[1]).join('') + o.join('');
}
// texty mimo prevrátenej skupiny (aby neboli zrkadlovo)
const textSvg = D => D.ents.map((e, ei) => [e, ei]).filter(([e, ei]) => (e.t === 'TEXT' || e.t === 'MTEXT') && e.s && !e.skip && !(P.lhide && P.lhide.has(e.ly)) && !(P.hide && P.hide.has(ei))).map(([e, ei]) => { const an = e.ha === 1 || e.ha === 4 ? 'middle' : e.ha === 2 ? 'end' : 'start', bl = e.va === 2 ? 'central' : e.va === 3 ? 'hanging' : 'auto';
  return `<text transform="translate(${e.x.toFixed(1)} ${(-e.y).toFixed(1)}) rotate(${(-(e.r || 0)).toFixed(1)})" font-size="${e.h.toFixed(0)}" fill="${e.zc || (e.role === 'popis' ? '#7E848C' : LCOL(e.ly))}" text-anchor="${an}" dominant-baseline="${bl}" data-e="${ei}"${e.role === 'popis' ? ' class="p2-pop"' : ''}>${esc(e.s)}</text>`; }).join('');
// obdĺžnik textu vo výkrese (na výber): šírka ≈ 0,6 × výška × znaky
function textRect(e, pd = 0) { const w0 = 0.6 * e.h * e.s.length, h0 = e.h, x0 = (e.ha === 1 || e.ha === 4 ? -w0 / 2 : e.ha === 2 ? -w0 : 0) - pd, y0 = (e.va === 2 ? -h0 / 2 : e.va === 3 ? -h0 : 0) - pd, w = w0 + 2 * pd, h = h0 + 2 * pd, r = (e.r || 0) * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
  return [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].map(([u, v]) => ({x: e.x + u * c - v * sn, y: e.y + u * sn + v * c})); }
const inPoly = (p, Q) => { let o = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { if ((Q[i].y > p.y) !== (Q[j].y > p.y) && p.x < (Q[j].x - Q[i].x) * (p.y - Q[i].y) / (Q[j].y - Q[i].y) + Q[i].x) o = !o; } return o; };
// KÓTA (3. 12. používateľ: „kóty len kde je nevyhnutné – pridaj kreslenie kóty“): a, b = body, c = poloha kótovacej čiary, m = 'a' zarovnaná / 'h' vodorovná / 'v' zvislá
function dimGeo(d) { const u = d.m === 'h' ? {x: 1, y: 0} : d.m === 'v' ? {x: 0, y: 1} : (() => { const dx = d.b.x - d.a.x, dy = d.b.y - d.a.y, L = Math.hypot(dx, dy) || 1; return {x: dx / L, y: dy / L}; })(), n = {x: -u.y, y: u.x};
  const ta = (d.c.x - d.a.x) * n.x + (d.c.y - d.a.y) * n.y, tb = (d.c.x - d.b.x) * n.x + (d.c.y - d.b.y) * n.y, P1 = {x: d.a.x + n.x * ta, y: d.a.y + n.y * ta}, P2 = {x: d.b.x + n.x * tb, y: d.b.y + n.y * tb};
  return {u, n, P1, P2, L: Math.abs((d.b.x - d.a.x) * u.x + (d.b.y - d.a.y) * u.y)}; }
function dimSvg(d, th, cls = '') { const {u, n, P1, P2, L} = dimGeo(d), k = th * 0.6, g = th * 0.4, ext = (p, P) => { const v = {x: P.x - p.x, y: P.y - p.y}, l = Math.hypot(v.x, v.y); if (l < 1) return ''; const e = {x: v.x / l, y: v.y / l}; return `<line x1="${p.x + e.x * g}" y1="${p.y + e.y * g}" x2="${P.x + e.x * g}" y2="${P.y + e.y * g}" ${NS}/>`; };
  const tick = P => `<line x1="${P.x - (u.x + n.x) * k / 1.4}" y1="${P.y - (u.y + n.y) * k / 1.4}" x2="${P.x + (u.x + n.x) * k / 1.4}" y2="${P.y + (u.y + n.y) * k / 1.4}" stroke-width="2" ${NS}/>`;
  let ang = Math.atan2(u.y, u.x) * 180 / Math.PI; if (ang > 90.1) ang -= 180; if (ang < -89.9) ang += 180; const M = {x: (P1.x + P2.x) / 2 + n.x * th * 0.25, y: (P1.y + P2.y) / 2 + n.y * th * 0.25};
  return `<g class="p2-dim${cls}">${ext(d.a, P1)}${ext(d.b, P2)}<line x1="${P1.x - u.x * k}" y1="${P1.y - u.y * k}" x2="${P2.x + u.x * k}" y2="${P2.y + u.y * k}" ${NS}/>${tick(P1)}${tick(P2)}<text transform="translate(${M.x.toFixed(1)} ${M.y.toFixed(1)}) rotate(${ang.toFixed(2)}) scale(1,-1)" font-size="${th.toFixed(0)}" text-anchor="middle">${Math.round(L)}</text></g>`; }
const symDraw = n => BL2[n] ? blkSvg(n) : (() => { const ty = spLib().ty[n]; return ty ? `<g transform="scale(1,-1)">${symIcoT(ty, 220).replace('<svg ', '<svg x="-110" y="-110" ')}</g>` : `<circle r="70" fill="none" stroke="#E9604E" ${NS}/>`; })();      /* detail bez CAD bloku: značka ako v 3D */
const visIdx = () => P.syms.map((s, i) => P.filt && P.filt.size && !P.filt.has(s.n) ? -1 : i).filter(i => i >= 0);      /* symboly viditeľné cez filter */
/* 11. 12. („výber nie je presný – chcem mať pocit, že určite vyberám tento“): obrys symbolu = jeho skutočný tvar (bbox nakreslených čiar), výber len vnútri obrysu (+ pár px), zvýraznenie tesne okolo symbolu */
const BB = {}; function bbOf(n) { if (BB[n]) return BB[n]; let b = {x: -100, y: -100, width: 200, height: 200}; try { const NSV = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NSV, 'svg'); sv.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:10px;height:10px'); sv.innerHTML = `<g>${symDraw(n)}</g>`; document.body.appendChild(sv); const r = sv.firstChild.getBBox(); sv.remove(); if (r.width > 1 && r.height > 1) b = {x: r.x, y: r.y, width: r.width, height: r.height}; } catch (e) { /* bez DOM */ } return (BB[n] = b); }
const symLocal = (s, p) => { const a = -(s.r || 0) * Math.PI / 180, dx = p.x - s.x, dy = p.y - s.y; let x = dx * Math.cos(a) - dy * Math.sin(a); const y = dx * Math.sin(a) + dy * Math.cos(a); if (s.m) x = -x; return {x, y}; };
const symsSvg = () => P.syms.map((s, i) => { if (P.filt && P.filt.size && !P.filt.has(s.n)) return ''; const b = bbOf(s.n), pad = 14; return `<g class="p2-s${P.sel.has(i) ? ' on' : ''}" data-i="${i}" transform="${symT(s)}"><rect class="hit" x="${(b.x - pad).toFixed(0)}" y="${(b.y - pad).toFixed(0)}" width="${(b.width + 2 * pad).toFixed(0)}" height="${(b.height + 2 * pad).toFixed(0)}" rx="10"/>${symDraw(s.n)}</g>`; }).join('');      /* filter (8. 12.): vo výkrese len vybrané bloky + strecha */

function counts() { const C = {}; P.syms.forEach(s => { C[s.n] = (C[s.n] || 0) + 1; }); return C; }
// OBRÁZKY PROSTRIEDKOV (3. 12. používateľ: „chcel by som obrázky – aby som hneď spoznal, čo to je, ale nie obrovské“): jednoduché kresby podľa druhu
const PIC = {
  uhol: '<path d="M7 25V9h6v10h12v6z" fill="#B9C2CC" stroke="#E6EBF0" stroke-width=".8"/><path d="M13 19l-6 6" stroke="#8A949E" stroke-width=".8"/><circle cx="10" cy="13" r="1.2" fill="#3A4048"/><circle cx="10" cy="18" r="1.2" fill="#3A4048"/><circle cx="17" cy="22" r="1.2" fill="#3A4048"/><circle cx="22" cy="22" r="1.2" fill="#3A4048"/>',
  spojka: '<path d="M8 6h6v12l-3 3H8z" fill="#B9C2CC" stroke="#E6EBF0" stroke-width=".8"/><path d="M14 14h10v6H14z" fill="#9AA4AE" stroke="#E6EBF0" stroke-width=".8"/><circle cx="11" cy="9" r="1" fill="#3A4048"/><circle cx="11" cy="13" r="1" fill="#3A4048"/><circle cx="18" cy="17" r="1" fill="#3A4048"/><circle cx="22" cy="17" r="1" fill="#3A4048"/>',
  klin: '<path d="M8 15h17l3 1-3 1H8z" fill="#C9D0D7"/><rect x="5" y="12" width="3" height="8" rx=".6" fill="#E6EBF0"/><path d="M11 15v2M14 15v2M17 15v2M20 15v2" stroke="#7D8791" stroke-width=".7"/>',
  tht: '<path d="M8 14h14l5 2-5 2H8z" fill="#E2C25A"/><rect x="4" y="11" width="4" height="10" rx="1" fill="#F0D879"/><path d="M10 14l1 4M13 14l1 4M16 14l1 4M19 14l1 4" stroke="#9C7E22" stroke-width=".8"/>',
  kotva: '<rect x="13" y="4" width="6" height="3" rx=".5" fill="#E6EBF0"/><rect x="11" y="7" width="10" height="1.6" rx=".5" fill="#B9C2CC"/><rect x="14.3" y="8.6" width="3.4" height="19" fill="#C9D0D7"/><path d="M13 16h6v10l-3 2-3-2z" fill="#8A949E" opacity=".9"/><path d="M14.3 11h3.4M14.3 13h3.4" stroke="#7D8791" stroke-width=".6"/>',
  pod: '<circle cx="16" cy="16" r="10" fill="#C9D0D7" stroke="#E6EBF0" stroke-width=".8"/><circle cx="16" cy="16" r="4" fill="#15171A" stroke="#8A949E" stroke-width=".8"/>',
  mat: '<path d="M16 6l9 5v10l-9 5-9-5V11z" fill="#C9D0D7" stroke="#E6EBF0" stroke-width=".8"/><circle cx="16" cy="16" r="4" fill="#15171A"/>',
  pas: '<rect x="4" y="12" width="24" height="8" rx="1" fill="#B9C2CC" stroke="#E6EBF0" stroke-width=".8"/><circle cx="8" cy="16" r="1.1" fill="#3A4048"/><circle cx="13" cy="16" r="1.1" fill="#3A4048"/><circle cx="19" cy="16" r="1.1" fill="#3A4048"/><circle cx="24" cy="16" r="1.1" fill="#3A4048"/>',
  strm: '<path d="M8 8v16h16V8h-3v13H11V8z" fill="#B9C2CC" stroke="#E6EBF0" stroke-width=".8"/><path d="M5 8h6M21 8h6" stroke="#E6EBF0" stroke-width="2"/>',
  plyn: '<rect x="11" y="7" width="10" height="20" rx="3" fill="#D86A4A"/><rect x="14" y="4" width="4" height="4" rx="1" fill="#C9D0D7"/><rect x="11" y="14" width="10" height="4" fill="#F2B49E"/>',
  tyc: '<rect x="14.5" y="4" width="3" height="24" fill="#C9D0D7"/><path d="M14.5 6h3M14.5 9h3M14.5 12h3M14.5 15h3M14.5 18h3M14.5 21h3M14.5 24h3" stroke="#7D8791" stroke-width=".7"/>',
  plat: '<rect x="6" y="6" width="20" height="20" rx="1" fill="#9AA4AE" stroke="#E6EBF0" stroke-width=".8"/><circle cx="10" cy="10" r="1.3" fill="#15171A"/><circle cx="22" cy="10" r="1.3" fill="#15171A"/><circle cx="10" cy="22" r="1.3" fill="#15171A"/><circle cx="22" cy="22" r="1.3" fill="#15171A"/>'};
const picOf = p => { const k = p ? (p.k === 'klin' || p.k === 'tht' || p.k === 'kotva' || p.k === 'pod' || p.k === 'mat' || p.k === 'uhol' || p.k === 'spojka' || p.k === 'pas' || p.k === 'strm' || p.k === 'plat' ? p.k : /tyč|tyc/i.test(p.sk || '') ? 'tyc' : /skrut/i.test(p.sk || '') ? 'tht' : 'plat') : 'plyn'; return `<svg viewBox="0 0 32 32" width="30" height="30" class="p2-pic">${PIC[k] || PIC.plat}</svg>`; };
// materiál ako v Exceli (hárok Sklad): symbol × položky z katalógu spojov (spkat.js – rovnaké ako Detaily v 1_SP_Gen), súčet po položkách
function material(C) { const L = spLib(), M = {}; Object.entries(C).forEach(([n, k]) => { const ty = L.ty[n]; if (!ty) return; ty.it.forEach(i => { M[i.pr] = (M[i.pr] || 0) + i.n * k; }); });
  /* 3. 12. používateľ: do skladu píšu vlastné množstvo s rezervou – detaily (výpočet) a sklad sa nikdy nerovnajú → 2 stĺpce: výpočet z blokov | do skladu (zadá človek, prázdne = výpočet) */
  const G = {kov: 'Kovanie', sp: 'Spojovací', dop: 'Doplnky'}, SK = P.sklad || {};
  return `<div class="p2-mh"><span></span><i title="spočítané zo symbolov (detaily)">výpočet</i><i title="množstvo do skladu aj s rezervou – zapíšte sami">do skladu</i></div>` + Object.keys(G).map(g => { const R = Object.entries(M).filter(([id]) => ((L.pr[id] || {}).g || 'sp') === g); return R.length ? `<div class="p2-mg"><b>${G[g]}</b>${R.map(([id, k]) => `<div>${picOf(L.pr[id])}<span>${esc(String((L.pr[id] || {}).sk || id).replace(/\s*\(.*?\)\s*/g, ' ').trim())}</span><em>${k}</em><input data-sk="${esc(id)}" placeholder="${k}" value="${SK[id] != null ? esc(SK[id]) : ''}" class="${typeof SK[id] === 'number' && SK[id] < k ? 'low' : ''}" title="do skladu (s rezervou)"></div>`).join('')}</div>` : ''; }).join(''); }
// detaily ako v 3D (3. 12. používateľ: „v 3D máme detaily aj s ikonkami – daj ich do pôdorysu“): 3D značka, náhľad, názov z katalógu
const tyOf = n => spLib().ty[n], tyName = n => { const t = tyOf(n); return t ? t.sk || '' : TIP[n] || ''; };
const icoT = (n, px) => { const t = tyOf(n); return t ? symIcoL(t, px + 6) : ico(n, px); };
const srchHtml = () => `<div class="fltw"><input class="flt" data-pf placeholder="hľadať" value="${esc(P.pf || '')}"><button data-pu class="${P.pu ? 'on' : ''}" title="${P.pu ? 'len použité – klik = všetky' : 'všetky – klik = len použité'}"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Použité</button></div>`;
function palHtml() { return `<div class="sp-lib p2-lib"><div class="lst">${libRowsHtml({f: P.pf || '', on: P.add, cnt: counts(), onlyUsed: !!P.pu})}</div></div>`; }
// PANEL 2D (3. 12. používateľ): hore lišta ako knižnica v 3D (knižnica, späť, dopredu, symboly), pod ňou karty: Detaily (pridať ručne) | Vložené (vo výkrese) | Sklad
const IC = {lib: '<path d="M4 5h5v14H4zM10 5h4v14h-4zM15.5 5.6l3.8-1 3.2 13.6-3.8 1z"/>', undo: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>', redo: '<path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>', sym: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
  ty: '<path d="M5 5l4 4M9 5l-4 4M17 4l3.5 6h-7zM7 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM14 14h6v6h-6z"/>', in: '<path d="M4 5h16v14H4zM8 9h8M8 13h5"/><circle cx="17" cy="15" r="1.4"/>', sk: '<path d="M4 8l8-4 8 4v11H4zM9 19v-6h6v6"/>',
  sel: '<path d="M6 3.5v15l4.2-4 2.8 6 2.4-1.1-2.8-5.9h5.9z" fill="currentColor" fill-opacity=".15"/>',
  line: '<path d="M6 18L18 6"/><rect x="3.5" y="15.5" width="5" height="5" rx=".8"/><rect x="15.5" y="3.5" width="5" height="5" rx=".8"/>',
  dim: '<path d="M3 7v10M21 7v10M3 14h18"/><path d="M6.5 11.5L3 14l3.5 2.5M17.5 11.5L21 14l-3.5 2.5" fill="currentColor"/><path d="M9.5 9.5h5"/>',
  meas: '<rect x="2.5" y="8" width="19" height="8" rx="1.2"/><path d="M6 8v3M9.5 8v4.5M13 8v3M16.5 8v4.5"/>',
  mp: '<path d="M20.5 3.5l-8.2 8.2"/><path d="M12.3 11.7l-2.4-.6-2.3 2.3 3 3 2.3-2.3z" fill="currentColor" fill-opacity=".25"/><path d="M7.6 13.4c-2.6.4-3.4 2.5-3.6 5.1-.1.9-.6 1.5-1.5 2 2.8.6 6.2 0 7.9-2.1"/>',
  ortho: '<path d="M5 4v15h15"/><rect x="5" y="13" width="6" height="6" fill="currentColor" fill-opacity=".2"/>',
  snapOn: '<path d="M6 3h4v8a2 2 0 0 0 4 0V3h4v8a6 6 0 0 1-12 0z"/><path d="M6 7h4M14 7h4" stroke-width="2.6"/>', lyr: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'};
const ico2 = (k, px = 17) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</g></svg>`;
function sideHtml() { P.ptab = 'ty'; const C = counts(), K = Object.keys(C).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})), tot = P.syms.length, tab = P.ptab === 'sk' ? 'ty' : P.ptab || 'ty', symOff = P.lhide && P.lhide.has('Symboly spojov');
  const top = `<div class="p2-top"><button data-pb="lib" class="${P.pclosed ? '' : 'on'}" title="${P.pclosed ? 'knižnica – otvoriť' : P.pcmp ? 'knižnica – skryť' : 'knižnica – len symboly'}">${ico2('lib')}</button></div>`;      /* 12. 12. používateľ: šípky späť/dopredu preč (Ctrl+Z / Ctrl+Y ostáva), symboly a A sú v spodnej lište */
  P._bot = `<button data-pb="sym" class="${symOff ? '' : 'on'}" title="symboly – zobraziť / skryť">${ico2('sym')}</button>${P.ro ? '' : `<button data-pb="auto" class="p2-a"${P.loading ? ' disabled' : ''} title="${P.loading ? 'model strechy sa ešte načítava – automatické spoje budú o chvíľu' : 'automatické spoje – pridá detaily podľa pravidiel (2D aj 3D) tam, kde ešte nie sú'}">A</button>`}<button data-pb="sum" class="${P.sum ? 'on' : ''}" title="súhrn – materiál a bloky"><svg viewBox="0 0 24 24" width="17" height="17"><path d="M5 6h14M5 12h14M5 18h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>`;
  P._top = top; if (P.pclosed) return '';
  const tabs = `<div class="p2-tabs">${[['ty', 'Detaily', 'detaily na pridanie (ručne)'], ['in', 'Vložené', 'detaily vo výkrese']].map(([k, n, t]) => `<button data-ptab="${k}" class="${tab === k ? 'on' : ''}" title="${t}">${ico2(k)}<span>${n}</span>${k === 'in' && tot ? `<em>${tot}</em>` : ''}</button>`).join('')}</div>`;
  let body = '';
  if (tab === 'ty') body = P.ro ? '' : `<section>${palHtml()}</section>`;      /* 12. 12. používateľ: žiadne návody v paneli */
  else if (tab === 'in') body = `<section><h4>Vo výkrese <span>${tot} ks</span>${tot ? `<button class="p2-flt${P.fmode ? ' on' : ''}" data-flt title="${P.fmode ? 'zrušiť filter – zobraziť všetky bloky' : 'filter – klik na blok = vo výkrese len tento blok a strecha, Shift + klik = pridať ďalší'}"><svg viewBox="0 0 16 16" width="13" height="13"><path d="M2 3h12l-4.6 5.4V13l-2.8 1.2V8.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>${P.fmode ? (P.filt && P.filt.size ? ' ' + [...P.filt].join(', ') : ' vyber blok') : ''}</button>` : ''}${tot ? `<button class="p2-all${visIdx().length && P.sel && P.sel.size === visIdx().length ? ' on' : ''}" data-selall title="vybrať všetky symboly vo výkrese (Ctrl + A); znova = zrušiť výber">${visIdx().length && P.sel && P.sel.size === visIdx().length ? 'Zrušiť výber' : 'Vybrať všetko'}</button>` : ''}</h4>${K.map(n => `<div class="pr${P.syms.some((q, i) => q.n === n && P.sel && P.sel.has(i)) ? ' on' : ''}${P.fmode && P.filt && P.filt.size ? (P.filt.has(n) ? ' fon' : ' foff') : ''}" data-cnt="${esc(n)}" title="${esc(tyName(n))} – klik = vyznačiť všetky ${esc(n)}, Shift + klik = pridať k výberu"><i>${icoT(n, 22)}</i><b>${esc(n)}</b><em>${C[n]}×</em><small>${esc(tyName(n))}</small></div>`).join('') || '<p class="p2-hint">Zatiaľ žiadne symboly – klikni na <b>A</b> hore alebo pridaj detaily ručne.</p>'}</section>`;
  else body = `<section><h4>Materiál</h4>${tot ? material(C) : '<p class="p2-hint">Vo výkrese zatiaľ nie sú symboly.</p>'}</section>`;
  return `<div class="p2-head">${tabs}${tab === 'ty' && !P.ro ? srchHtml() : ''}</div>` + body; }      /* karty a hľadanie vždy viditeľné (sticky); lišta je zvlášť nad panelom ako v 3D */

function render(box, panZoom) {
  if (!P.D) { box.innerHTML = `<div class="p2-drop"><h3>Pôdorys z DXF</h3><p>Pretiahni sem pôdorys (.dxf) alebo už upravený výkres so symbolmi.<br>Symboly navrhnem sám, ty ich len skontroluješ a opravíš.</p><label class="ws-zkb">Vybrať DXF<input type="file" accept=".dxf" hidden></label></div>`; wireFile(box, panZoom); return; }
  const [x0, y0, x1, y1] = bbox(P.D), pad = Math.max(x1 - x0, y1 - y0) * 0.04, side = (x1 - x0) * 0.3, vb = [x0 - pad - side, -y1 - pad, x1 - x0 + 2 * pad + side, y1 - y0 + 2 * pad];      /* vľavo miesto pre panel */
  box.innerHTML = `<div class="p2"><svg class="vzk-svg p2-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><g class="p2-g" transform="scale(1,-1)"><g class="p2-geo">${geomSvg(P.D, P.hide || (P.hide = new Set()))}</g><g class="p2-own"></g><g class="p2-sy">${symsSvg()}</g><g class="p2-ov"></g></g>${textSvg(P.D)}</svg>
    <div class="p2-tb3"></div><aside class="pl-side p2-side${P.pclosed ? ' closed' : ''}${' cmp' + (P.pcmp ? '' : ' wide')}">${sideHtml()}</aside><div class="p2-bk" hidden></div><div class="p2-sumw" hidden></div><div class="p2-sb" hidden><button class="p2-su" data-sbu tabindex="-1"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M6 12l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><i></i><button class="p2-sd" data-sbd tabindex="-1"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M6 8l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="p2-bot">${P.ro ? '' : `<nav class="pl-seg p2-tools">${TOOLS.map(([k, n, t]) => `<button data-tool="${k}" class="ic" title="${n} – ${t}">${ico2(k, 20)}</button>`).join('')}<i></i><button data-tg="ortho" class="ic" title="Ortho – len vodorovne / zvislo (F8, alebo podrž Shift)">${ico2('ortho', 20)}</button><button data-tg="snapOn" class="ic" title="Prichytenie – koniec, stred, priesečník, kolmo (F3)">${ico2('snapOn', 20)}</button><i></i><span class="p2-tb4"></span><i></i><button data-lyr title="hladiny – zobraziť / skryť">Hladiny</button></nav>`}<div class="p2-st"></div></div><div class="p2-lyr" hidden></div>
</div>`;
  const svg = box.querySelector('svg'), G = svg.querySelector('.p2-g'); panZoom(svg, vb); wireFile(box, panZoom);
  /* typ čiary v mierke výkresu (4. 12. používateľ: „pri približovaní sa mení mierka typu čiary“) – --s = px na 1 mm výkresu, prepočet pri každej zmene pohľadu */
  /* 12. 12. (seká sa): odstránená premenná --s – pri každom posune/zoome prepočítavala štýly všetkých čiar výkresu a nič ju nepoužívalo */
  const W = ev => { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; const q = p.matrixTransform(G.getScreenCTM().inverse()); return {x: q.x, y: q.y}; };
  const redraw = () => { prunePty(); svg.querySelector('.p2-sy').innerHTML = symsSvg(); const sd0 = box.querySelector('.p2-side'); sd0.innerHTML = sideHtml(); sd0.classList.toggle('closed', !!P.pclosed); sd0.classList.add('cmp'); sd0.classList.toggle('wide', !P.pcmp);      /* 12. 12.: symboly vždy rovnako, rozbalené = vedľa nich mliečny pás s popisom */ box.querySelector('.p2-tb3').innerHTML = P._top || ''; { const t4 = box.querySelector('.p2-tb4'); if (t4) t4.innerHTML = P._bot || ''; } wireSide(); sumDraw(); if (typeof syncTools === 'function') syncTools(); sbSync(); sumDraw(); };
  /* 13. 12. používateľ: v súhrne aj prvky na streche (väzníky podľa označenia) – klik ich označí v pôdoryse */
  const prvkyHtml = () => { if (!OR) return ''; const G = {}; vaznikyObj(OR).forEach(v => { (G[v.mark] = G[v.mark] || {m: v.mark, n: 0, nm: v.name}).n++; }); const L = Object.values(G).sort((a, b) => a.m.localeCompare(b.m, 'sk', {numeric: true})); if (!L.length) return '';
    /* 13. 12. používateľ: po kategóriách (predpona), rozbalená najviac jedna */ const C = {}, R = (pfxGet().rows || []); L.forEach(g => { const k = (g.m.match(/^[A-Z]+/i) || [g.m])[0].toUpperCase(); (C[k] = C[k] || {k, L: [], n: 0}).L.push(g); C[k].n += g.n; });
    const nm = c => { const r = R.find(x => x.p === c.k); return (r && r.n) || c.L[0].nm || c.k; };
    return `<section class="sj-sec"><div class="sj-sum sj-pv"><h4>Prvky strechy</h4>${Object.values(C).map(c => { const op = P.pvOpen === c.k; return `<div class="sj-pc${op ? ' op' : ''}"><button class="sj-pch" data-pvc="${esc(c.k)}"><b>${esc(c.k)}</b><span>${esc(nm(c))}</span><i>${c.n}</i><svg viewBox="0 0 20 20" width="12" height="12"><path d="${op ? 'M6 12l4-4 4 4' : 'M6 8l4 4 4-4'}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${op ? `<div class="sj-bl">${c.L.map(g => `<button class="sj-ob${P.osel === 'M:' + g.m ? ' on' : ''}" data-obm="${esc(g.m)}" title="${esc(g.m + (g.nm ? ' · ' + g.nm : '') + ' – označiť v pôdoryse')}"><b>${esc(g.m)}</b><i>${g.n}</i></button>`).join('')}</div>` : ''}</div>`; }).join('')}</div></section>`; };
  const sumDraw = () => { const w = box.querySelector('.p2-sumw'); if (!w) return; w.hidden = !P.sum; if (P.sum) import('./spojepanel.js').then(m => { if (!P.sum) return; w.innerHTML = m.spojeSumHtml(counts()) + (prvkyHtml() || '<section class="sj-sec"><div class="sj-sum"><h4>Prvky strechy</h4><div class="sj-e">–</div></div></section>');
    w.querySelectorAll('[data-pvc]').forEach(b => b.onclick = () => { P.pvOpen = P.pvOpen === b.dataset.pvc ? null : b.dataset.pvc; sumDraw(); });
    w.querySelectorAll('[data-obm]').forEach(b => b.onclick = () => { const id = 'M:' + b.dataset.obm; P.osel = P.osel === id ? null : id; objRedraw(); sumDraw(); const L = vaznikyObj(OR).filter(v => v.mark === b.dataset.obm); status({x: 0, y: 0}, null, P.osel && L.length ? ' · ' + objInfo(L[0]) + ' · ' + L.length + ' ks' : ''); }); }); };
  /* 12. 12. používateľ: zbalený panel – bez vodorovného posúvania a bez lišty prehliadača; na okraji len tenká čiara polohy a decentné šípky hore / dole */
  const SD = box.querySelector('.p2-side'), SB = box.querySelector('.p2-sb');
  function sbSync() { if (!SD || !SB) return;
    /* 12. 12. používateľ: lišta sa posúva ako predtým; riadok má pevnú výšku (ws.css), rovnakú zbalenú aj rozbalenú – symboly neodskočia */ const BK = box.querySelector('.p2-bk'), w = !P.pclosed && !P.pcmp; if (BK) { BK.hidden = !w; if (w) Object.assign(BK.style, {left: SD.offsetLeft + 'px', top: SD.offsetTop + 'px', width: SD.offsetWidth + 'px', height: SD.offsetHeight + 'px'});      /* 13. 12.: rozmazanie aj pod pásom so značkami – na rozhraní značky / popis žiadny rozmazaný okraj */ }      /* rozmazanie len pod popisom */
    const on = !P.pclosed && SD.scrollHeight > SD.clientHeight + 2; SB.hidden = !on; if (!on) return;
    Object.assign(SB.style, {left: SD.offsetLeft + 'px', top: SD.offsetTop + 'px', width: SD.offsetWidth + 'px', height: SD.offsetHeight + 'px'});
    const H = SD.offsetHeight, L = 28, pad = 22, max = SD.scrollHeight - SD.clientHeight, ln = SB.querySelector('i'); ln.style.height = L + 'px'; ln.style.top = (pad + (max > 0 ? SD.scrollTop / max : 0) * (H - 2 * pad - L)) + 'px';      /* krátka značka polohy mimo panela, nie dlhá lišta */
    SB.classList.toggle('t', SD.scrollTop > 2); SB.classList.toggle('b', SD.scrollTop < SD.scrollHeight - H - 2); }
  if (SD && SB) { SD.addEventListener('scroll', sbSync, {passive: true}); window.addEventListener('resize', sbSync);
    SB.querySelector('[data-sbu]').onclick = () => SD.scrollBy({top: -240, behavior: 'smooth'}); SB.querySelector('[data-sbd]').onclick = () => SD.scrollBy({top: 240, behavior: 'smooth'}); setTimeout(sbSync, 50); }
  // KRESLENIE (3. 12.): prichytenie (koniec, stred, priesečník, kolmo), ortho, čiara, meranie, výber a posun symbolov aj vlastných čiar
  const axes = pieces(P.D).lines; P.lines = P.lines || []; P.lhide = P.lhide || new Set(); P.lsel = P.lsel || new Set(); P.tool = P.tool || 'sel'; if (P.snapOn == null) P.snapOn = true;
  P.dsel = P.dsel || new Set(); if (!P.llock) P.llock = new Set(P.D.ents.map(e => e.ly).filter(n => n && n !== LY_ZAV));      /* 12. 12. používateľ: pri načítaní projektu je všetko zo strechy zamknuté okrem stužidiel */ let IDX, BYE; const reidx = () => { const hid = new Set(P.hide); P.D.ents.forEach((e, i) => { if (P.lhide.has(e.ly)) hid.add(i); }); IDX = buildIndex(P.D, axes.filter(l => !P.lhide.size || !P.lhide.has(LY_AX)), P.lhide.has(LY_OWN) ? [] : P.lines, hid); BYE = new Map(); IDX.segs.forEach(q => { if (q.ei != null) (BYE.get(q.ei) || BYE.set(q.ei, []).get(q.ei)).push(q); }); TXR = new Map(); P.D.ents.forEach((e, i) => { if ((e.t === 'TEXT' || e.t === 'MTEXT') && e.s && !hid.has(i)) { const Q = textRect(e); TXR.set(i, Q); BYE.set(i, Q.map((a, j) => ({a, b: Q[(j + 1) % 4], ei: i}))); } }); }; let TXR; reidx();
  const geo = svg.querySelector('.p2-geo'), mark = (ei, c, on) => svg.querySelectorAll(`[data-e="${ei}"]`).forEach(el => el.classList.toggle(c, on));
  const dselSync = () => { svg.querySelectorAll('.p2-geo .sel, text.sel').forEach(el => el.classList.remove('sel')); P.dsel.forEach(ei => mark(ei, 'sel', true)); };
  const hideSync = () => { geo.innerHTML = geomSvg(P.D, P.hide); svg.querySelectorAll(':scope > text').forEach(t => t.remove()); svg.insertAdjacentHTML('beforeend', textSvg(P.D)); dselSync(); }; dselSync();
  let hovE = null; const hover = ei => { if (hovE === ei) return; if (hovE != null) mark(hovE, 'hov', false); hovE = ei; if (ei != null) mark(ei, 'hov', true); };
  const LK = ei => { const e = P.D.ents[ei]; return !!(e && P.llock && P.llock.has(e.ly)); };      /* 12. 12. zámok hladiny: chytanie bodov áno, výber nie */
  const entAt = p => { for (const i of TXR.keys()) { const e = P.D.ents[i]; if ((!LK(i) || e.role === 'popis') && inPoly(p, textRect(e, Math.max(e.h * 0.25, RR() * 0.3)))) return i; }      /* s rezervou okolo písmen */      /* 13. 12. používateľ: popis väzníka leží na čiare väzníka – klik do popisu chytí popis, nie čiaru */
    const n = IDX.near(p, RR() * 0.6).filter(q => q.ei != null && !LK(q.ei) && !P.D.ents[q.ei].mod).sort((a, b) => distSeg(p, a) - distSeg(p, b))[0]; return n ? n.ei : null; };
  const entInfo = ei => { const e = P.D.ents[ei], S = BYE.get(ei) || [], L = S.reduce((a, q) => a + Math.hypot(q.b.x - q.a.x, q.b.y - q.a.y), 0), ax = IDX.segs.find(q => q.mk && S.some(z => distSeg({x: (q.a.x + q.b.x) / 2, y: (q.a.y + q.b.y) / 2}, z) < 120));
    if (e.t === 'TEXT' || e.t === 'MTEXT') return 'text „' + e.s + '“ · vrstva ' + e.ly + ' · výška ' + f0(e.h); return ({LINE: 'čiara', LWPOLYLINE: 'polyčiara', POLYLINE: 'polyčiara', CIRCLE: 'kružnica', ARC: 'oblúk'}[e.t] || e.t) + ' · vrstva ' + e.ly + ' · dĺžka ' + f0(L) + ' mm' + (ax ? ' · ' + ax.mk : ''); };
  const selInfo = () => { const n = P.sel.size, l = P.lsel.size + (P.ksel ? P.ksel.size : 0), d = P.dsel.size; if (!n && !l && !d) { if (!OR || !P.osel) return ''; if (P.osel.startsWith('M:')) { const L = vaznikyObj(OR).filter(v => 'M:' + v.mark === P.osel); return L.length ? ' · ' + objInfo(L[0]) + ' · ' + L.length + ' ks' : ''; } return ' · ' + objInfo(stenyObj(OR).concat(vaznikyObj(OR)).find(o => o.id === P.osel)); } if (d === 1 && !n && !l) return ' · ' + entInfo([...P.dsel][0]); return ' · vybraté: ' + [d ? d + ' z výkresu' : '', l ? l + ' čiar' : '', n ? n + ' symb.' : ''].filter(Boolean).join(', '); };
  const ov = svg.querySelector('.p2-ov'), ownG = svg.querySelector('.p2-own'), st = box.querySelector('.p2-st');
  const mmpx = () => { const m = G.getScreenCTM(); return 1 / Math.abs((m && m.a) || 1); }, RR = () => 14 * mmpx(), f0 = v => Math.round(v).toLocaleString('sk-SK');
  /* 11. 12. používateľ: „výber spojov nie je presný – 6 blokov vedľa seba“: symbol pod kurzorom = NAJBLIŽŠÍ stred (nie vrchný kruh), v dosahu polovice symbolu alebo 14 px; zvýrazní sa ešte pred klikom */
  const symAt = p => { if (P.lhide.has(LY_SYM) || (P.llock && P.llock.has(LY_SYM))) return -1; const m = Math.min(40, RR() * 0.4); let bi = -1, bd = Infinity;      /* bod vnútri obrysu symbolu (+ ~6 px); pri prekrytí vyhrá ten, ku ktorého stredu je bod bližšie (relatívne k veľkosti) */
    P.syms.forEach((s, i) => { if (P.filt && P.filt.size && !P.filt.has(s.n)) return; const b = bbOf(s.n), q = symLocal(s, p); if (q.x < b.x - m || q.x > b.x + b.width + m || q.y < b.y - m || q.y > b.y + b.height + m) return;
      const cx = b.x + b.width / 2, cy = b.y + b.height / 2, d = Math.hypot((q.x - cx) / (b.width / 2 + m), (q.y - cy) / (b.height / 2 + m)); if (d < bd) { bd = d; bi = i; } }); return bi; };
  let HV = -1; const hvSet = i => { if (i === HV && (i < 0 || (svg.querySelector(`.p2-s[data-i="${i}"]`) || {classList: {contains: () => true}}).classList.contains('hv'))) return; const o = svg.querySelector(`.p2-s[data-i="${HV}"]`); if (o) o.classList.remove('hv'); HV = i; const n = i >= 0 && svg.querySelector(`.p2-s[data-i="${i}"]`); if (n) n.classList.add('hv'); svg.style.cursor = ''; };      /* 12. 12. používateľ: aj nad symbolom ten istý nitkový kríž */
  const tx = (x, y, t, k = 1) => `<text transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1,-1)" font-size="${(13 * k * mmpx()).toFixed(1)}" fill="#FFD24A" text-anchor="middle" dy="-0.4em" paint-order="stroke" stroke="#15171A" stroke-width="${(3 * mmpx()).toFixed(1)}">${t}</text>`;
  const measSvg = (a, b) => { const L = Math.hypot(b.x - a.x, b.y - a.y), ang = ((Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI) + 360) % 360; return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#FFD24A" stroke-dasharray="6 4" ${NS}/>${tx((a.x + b.x) / 2, (a.y + b.y) / 2, f0(L) + ' mm · ' + ang.toFixed(1).replace('.', ',') + '°')}`; };
  P.dims = P.dims || []; P.ksel = P.ksel || new Set(); const DTH = (() => { const H = P.D.ents.filter(e => e.t === 'TEXT' && e.h > 0).map(e => e.h).sort((a, b) => a - b); return H.length ? H[Math.floor(H.length / 2)] : 120; })();
  const drawOwn = () => { ownG.innerHTML = (P.lhide.has(LY_DIM) ? '' : P.dims.map((d, i) => dimSvg(d, DTH, P.ksel.has(i) ? ' on' : '')).join('')) + P.lines.map((l, i) => `<line class="p2-ln${l.st && l.st !== 'ln' ? ' p2r-' + l.st : ''}${P.lsel.has(i) ? ' on' : ''}" x1="${l.a.x}" y1="${l.a.y}" x2="${l.b.x}" y2="${l.b.y}" ${NS}/>`).join('') + (P.meas ? measSvg(P.meas.a, P.meas.b) : ''); };
  const syncTools = () => { box.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === (P.add ? 'sel' : P.tool))); box.querySelectorAll('[data-tg]').forEach(b => b.classList.toggle('on', !!P[b.dataset.tg])); svg.classList.toggle('p2-draw', P.tool !== 'sel' || !!P.add); };
  const setTool = t => { P.tool = t; P.mpSrc = null; from = null; dimA = dimB = null; ov.innerHTML = ''; if (t !== 'sel') P.add = null; syncTools(); redraw(); };
  drawOwn(); syncTools();
  // HLADINY (3. 12. používateľ: „filter hladín“): vrstvy výkresu + moje čiary + symboly; skrytá = nekreslí sa, neprichytáva, nevyberá
  P.lhide = P.lhide || new Set();
  const lyPanel = box.querySelector('.p2-lyr'), lyList = () => { const C = {}; P.D.ents.forEach(e => { C[e.ly] = (C[e.ly] || 0) + 1; }); return [...Object.keys(C).sort((a, b) => a.localeCompare(b, 'sk')).map(n => [n, C[n]]), [LY_OWN, P.lines.length], [LY_DIM, P.dims.length], [LY_SYM, P.syms.length]].concat(P.plates ? [[LY_POM, pomList().length]] : []).concat(OR ? [[LY_ST, stenyObj(OR).length], [LY_VZ, vaznikyObj(OR).length]] : []); };
  const lyDraw = () => { lyPanel.innerHTML = `<div class="hd"><b>Hladiny</b><button data-lyall title="zobraziť všetky">všetky</button></div>` + (WST && (WST.sipky + WST.ciary + WST.pom) ? `<label class="p2-wfix"><input type="checkbox" data-wfix ${P.wfix === false ? '' : 'checked'}><span>Spojiť steny</span></label>` : '') + lyList().map(([n, k]) => `<label class="${P.lhide.has(n) ? 'off' : ''}${P.llock.has(n) ? ' lk' : ''}"><input type="checkbox" data-ly="${esc(n)}" ${P.lhide.has(n) ? '' : 'checked'}><span>${esc(n)}</span><em>${k}</em><button type="button" class="p2-lk${P.llock.has(n) ? ' on' : ''}" data-lk="${esc(n)}" title="${P.llock.has(n) ? 'zamknutá – body sa dajú chytať, prvky sa nedajú vybrať (klik = odomknúť)' : 'zamknúť – prvky sa nedajú vybrať, body sa dajú chytať'}"><svg viewBox="0 0 24 24" width="13" height="13"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="${P.llock.has(n) ? 'M8 11V8a4 4 0 0 1 8 0v3' : 'M8 11V8a4 4 0 0 1 7.5-1.9'}"/></g></svg></button></label>`).join('');
    lyPanel.querySelectorAll('[data-lk]').forEach(x => x.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); const n = x.dataset.lk; P.llock.has(n) ? P.llock.delete(n) : P.llock.add(n); P.dsel.forEach(i => { if (LK(i)) P.dsel.delete(i); }); if (P.llock.has(LY_SYM)) P.sel = new Set(); if (P.llock.has(LY_OWN)) P.lsel = new Set(); dselSync(); redraw(); drawOwn(); lyDraw(); });
    lyPanel.querySelectorAll('[data-ly]').forEach(i => i.onchange = () => { const n = i.dataset.ly; i.checked ? P.lhide.delete(n) : P.lhide.add(n); lyApply(); });
    { const wf = lyPanel.querySelector('[data-wfix]'); if (wf) wf.onchange = () => { P.wfix = wf.checked; stenyZap(P.D, wf.checked); hideSync(); reidx(); save(); }; }      /* 13. 12.: oprava stien (L, T, +, šev, šikmý roh) – vypnúť = pôvodný pôdorys Pamiru */
    lyPanel.querySelector('[data-lyall]').onclick = () => { P.lhide = new Set(); lyApply(); }; };
  const lyApply = () => { hideSync(); drawOwn(); ownG.style.display = P.lhide.has(LY_OWN) ? 'none' : ''; svg.querySelector('.p2-sy').style.display = P.lhide.has(LY_SYM) ? 'none' : ''; reidx(); save(); lyDraw(); box.querySelector('[data-lyr]').classList.toggle('dot', P.lhide.size > 0); };
  { const lb = box.querySelector('[data-lyr]'); if (lb) { lb.onclick = () => { lyPanel.hidden = !lyPanel.hidden; if (!lyPanel.hidden) lyDraw(); lb.classList.toggle('on', !lyPanel.hidden); }; lb.classList.toggle('dot', P.lhide.size > 0);
    /* 12. 12. používateľ: klik mimo okna Hladiny (do modelu) ho zavrie */
    svg.addEventListener('pointerdown', () => { if (!lyPanel.hidden) { lyPanel.hidden = true; lb.classList.remove('on'); } }, true); } }
  ['pointerdown', 'wheel', 'keydown'].forEach(t => lyPanel.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  ownG.style.display = P.lhide.has(LY_OWN) ? 'none' : ''; svg.querySelector('.p2-sy').style.display = P.lhide.has(LY_SYM) ? 'none' : '';
  let from = null, hov = null, drag = null, dimA = null, dimB = null;
  const dimMode = (ev, q) => { if (!(P.ortho || ev.shiftKey)) return 'a'; const mx = (dimA.x + dimB.x) / 2, my = (dimA.y + dimB.y) / 2; return Math.abs(q.y - my) >= Math.abs(q.x - mx) ? 'h' : 'v'; };
  /* 11. 12. používateľ: „predtým sa to držalo bodu, voľne len so Shift“ – vkladanie sa vždy prichytí: 1) voľné miesto tohto druhu podľa 2D pravidiel, 2) priesečník kusov, 3) bod výkresu (koniec, priesečník); voľne len so Shift / Alt */
  const pickAdd = (ev, p) => { if (ev.altKey || ev.shiftKey) return {q: p, c: null, pl: null}; const fA = FAM(P.add), R2 = RR() * 2.6, near = L => { let best = null, bd = R2; L.forEach(o => { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; best = o; } }); return best; };
    const free = placesFor(P.add).filter(o => !P.syms.some(z => Math.hypot(z.x - o.x, z.y - o.y) < (FAM(z.n) === fA ? 200 : 60)));
    const best = near(free) || near(places().filter(q => q.f === 'G')); if (best) return {q: {x: best.x, y: best.y}, c: null, pl: best};
    const c = snapAt(IDX, p, RR(), null); return c ? {q: {x: c.p.x, y: c.p.y}, c, pl: null} : {q: p, c: null, pl: null}; };
  /* miesta pri vkladaní (4. 12. používateľ): žltá = sem patrí vkladaný detail (nie tam, kde už spoj je); tyrkysový krúžok (priehľadný) = iné miesto možného spoja */
  const plDots = () => { if (!P.add) return ''; const f = FAM(P.add), own = placesFor(P.add), r = RR(), busy = o => P.syms.some(z => Math.hypot(z.x - o.x, z.y - o.y) < (FAM(z.n) === (o.f || f) ? 200 : 60));
    const gray = places().filter(o => !own.includes(o) && !own.some(q => Math.hypot(q.x - o.x, q.y - o.y) < 60) && !busy(o)), seen = [];
    const g = gray.filter(o => { if (seen.some(q => Math.hypot(q.x - o.x, q.y - o.y) < 40)) return false; seen.push(o); return true; }).map(o => `<circle cx="${o.x}" cy="${o.y}" r="${(r * 0.24).toFixed(1)}" class="p2-pl2"/>`).join('');
    return g + own.filter(o => !busy(Object.assign({f}, o))).map(o => `<circle cx="${o.x}" cy="${o.y}" r="${(r * 0.32).toFixed(1)}" class="p2-pl"/>`).join(''); };
  const pick = (ev, p) => { if (P.add) return pickAdd(ev, p); let q = p, c = P.snapOn ? snapAt(IDX, p, RR(), from) : null; if (c) q = {x: c.p.x, y: c.p.y}; if (from && (P.ortho || ev.shiftKey)) { q = ortho(from, c ? q : p); c = c && Math.hypot(c.p.x - q.x, c.p.y - q.y) < 0.5 ? c : null; } return {q, c}; };
  /* stavový riadok s pevnou polohou a šírkou (3. 12. používateľ: „nemám rád zväčšujúce sa okná“): X a Y v pevných stĺpcoch, správa sa skráti */
  const status = (q, c, extra = '') => { const m = ((c ? SNAP_N[c.k] + (c.s && c.s.mk ? ' ' + c.s.mk : '') : '') + (from ? (c ? ' · ' : '') + `dĺžka ${f0(Math.hypot(q.x - from.x, q.y - from.y))} mm` : '') + extra).replace(/^ · /, '');
    st.innerHTML = `<span class="xy"><i>X</i>${f0(q.x)}</span><span class="xy"><i>Y</i>${f0(q.y)}</span><span class="ms" title="${esc(m)}">${esc(m)}</span>`; };
  let win = null;
  /* 12. 12. (záťaž PC): pohyb myši sa spracuje najviac raz za snímku (prichytenie, hľadanie symbolu pod kurzorom) */
  /* POMÚRNICA (13. 12.): výber, ťahanie konca (po 10 mm, Shift = 1 mm), Delete; Esc = zrušiť výber */
  let pdrag = null; const pomG = () => svg.querySelector('.p2-pomg'), pomRedraw = () => { P.hs = RR() * 0.75; const g2 = pomG(); if (g2) g2.innerHTML = pomSvg(); };
  const pe = i => (P.pome.m[i] = P.pome.m[i] || {}), pomOk = () => P.plates && P.pome && !P.ro && !(P.llock && P.llock.has(LY_POM)) && !P.lhide.has(LY_POM);
  const pomCommit = () => { Object.keys(P.pome.m).forEach(k => { const e = P.pome.m[k]; if (!e.a && !e.b && !(e.cuts || []).length && !e.del && !e.w && !e.n2) delete P.pome.m[k]; }); if (P.pomSave) P.pomSave(); pomRedraw(); };
  function pomUndo(u) { if (!u || !("pm" in u) || !P.pome || !u.pm) return; P.pome.m = u.pm; setTimeout(pomCommit, 0); }
  const pomAt = q => { const L = pomList(); for (const p of L) for (const pc of p.pieces) if (inPoly(q, pc.quad.map(v => ({x: v[0], y: v[1]})))) return p; return null; };
  const pomHd = q => { let b = null; pomList().forEach(p => { if (!P.psel.has(p.i)) return; pomEnds(p).forEach(E => { const d = Math.hypot(E.P[0] - q.x, E.P[1] - q.y); if (d < RR() && (!b || d < b.d)) b = {p, E, d}; }); }); return b; };
  /* STENA / VÄZNÍK AKO OBJEKT (13. 12.): klik ukáže údaje; Esc = zrušiť */
  const objRedraw = () => { svg.querySelectorAll('.p2-obg').forEach(g2 => { g2.innerHTML = objSvg(g2.dataset.op); }); };      /* steny pod pomúrnicou (pomúrnica je navrchu), väzníky nad ňou */
  const objPick = q => { if (!OR) return false; let o = objAt(OR, [q.x, q.y], RR() * 0.4); if (o && P.lhide.has(o.id[0] === 'S' ? LY_ST : LY_VZ)) o = null; const id = o ? o.id : null; if (id !== (P.osel || null)) { P.osel = id; objRedraw(); } if (!o) return false; status(q, null, ' · ' + objInfo(o)); return true; };
  const pomInfo = p => `pomúrnica · ${f0(p.L0 + p.ea + p.eb)} mm · ${p.w1}${p.n2 > 1 ? ' × 2' : ''} mm${p.ea || p.eb ? ' · ' + (p.ea + p.eb > 0 ? '+' : '') + f0(p.ea + p.eb) + ' oproti pôvodnej' : ''}`;
  let mvE = null, mvR = 0; svg.addEventListener('pointermove', ev => { mvE = ev; if (!mvR) mvR = requestAnimationFrame(() => { mvR = 0; const e = mvE; mvE = null; if (e) onMove(e); }); });
  const onMove = ev => { const p = W(ev); if (!drag && !win && !P.add && P.tool === 'sel') hvSet(symAt(p)); else if (HV >= 0 && !drag) hvSet(-1);
    if (win) { const cr = p.x < win.s.x, x0 = Math.min(p.x, win.s.x), x1 = Math.max(p.x, win.s.x), y0 = Math.min(p.y, win.s.y), y1 = Math.max(p.y, win.s.y); win.p = p;
      ov.innerHTML = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${cr ? 'rgba(111,207,127,.10)' : 'rgba(90,160,255,.10)'}" stroke="${cr ? '#6FCF7F' : '#5AA0FF'}" ${cr ? 'stroke-dasharray="6 4"' : ''} ${NS}/>`; return; }
    if (pdrag) { const d = (p.x - pdrag.q.x) * pdrag.E.u[0] + (p.y - pdrag.q.y) * pdrag.E.u[1], st2 = ev.shiftKey ? 1 : 10, v = Math.round((pdrag.v0 + d) / st2) * st2;
      if (!pdrag.moved && Math.abs(d) < 3) return; if (!pdrag.moved) { snap0(); pdrag.moved = true; } pe(pdrag.p.i)[pdrag.E.e] = v; pomRedraw(); const p2 = pomList().find(x => x.i === pdrag.p.i); if (p2) status(p, null, ' · ' + pomInfo(p2)); return; }
    if (drag) { const dx = p.x - drag.p.x, dy = p.y - drag.p.y; if (!drag.moved && Math.hypot(dx, dy) < 20) return; if (!drag.moved) { snap0(); drag.moved = true; }
      drag.orig.forEach(([k, x, y]) => { P.syms[k].x = x + dx; P.syms[k].y = y + dy; }); drag.ol.forEach(([k, l]) => { P.lines[k] = {a: {x: l.a.x + dx, y: l.a.y + dy}, b: {x: l.b.x + dx, y: l.b.y + dy}}; }); if ((drag.ot || []).length) { drag.ot.forEach(([i, x, y]) => { P.D.ents[i].x = x + dx; P.D.ents[i].y = y + dy; }); svg.querySelectorAll(':scope > text').forEach(t => t.remove()); svg.insertAdjacentHTML('beforeend', textSvg(P.D)); dselSync(); } svg.querySelector('.p2-sy').innerHTML = symsSvg(); drawOwn(); return; }
    if (ev.pointerType === 'touch') return; hov = pick(ev, p); const {q, c} = hov;
    const pl = hov.pl, gr = pl && !P.addR && !P.addM ? pl.r : (P.addR || 0), gm = pl && !P.addR && !P.addM ? pl.m : !!P.addM; hov.gr = gr; hov.gm = gm;
    ov.innerHTML = plDots() + (P.add ? `<g class="p2-ghost${pl ? ' on' : ''}" transform="${symT({x: q.x, y: q.y, r: gr, m: gm})}">${symDraw(P.add)}</g>` : '') + (c && (P.tool !== 'sel' || P.add || drag) ? snapMark(c, RR()) : '') +      /* 12. 12. používateľ: pri voľnom prechádzaní myšou (výber) žiadne značky chytania – len pri kreslení, kladení a posúvaní */ (P.tool === 'dim' && dimA && dimB ? dimSvg({a: dimA, b: dimB, c: q, m: dimMode(ev, q)}, DTH, ' pv') : '') + (from && (P.tool === 'line' || P.tool === 'meas' || (P.tool === 'dim' && !dimB)) ? (P.tool !== 'line' ? measSvg(from, q) : `<line x1="${from.x}" y1="${from.y}" x2="${q.x}" y2="${q.y}" stroke="#7FC8FF" stroke-dasharray="5 4" ${NS}/>` + tx((from.x + q.x) / 2, (from.y + q.y) / 2, f0(Math.hypot(q.x - from.x, q.y - from.y)))) : '');
    if (P.tool === 'sel' && !P.add) hover(entAt(p)); status(q, c, P.add ? ` · pokladám ${P.add}${hov.pl ? ' → ' + (KIND_N[hov.pl.f] || 'miesto') : ' – mimo miesta'} · klik = položiť, Ctrl + klik = na všetky také miesta, Alt = voľne, R / M = otočiť, Esc = koniec` : (HV >= 0 && P.syms[HV] && (P.syms[HV].why || P.syms[HV].ob) ? ` · ${P.syms[HV].n}${P.syms[HV].why ? ': ' + P.syms[HV].why : ''}${obTxt(P.syms[HV])}` : selInfo())); };      /* 12. 12.: pri symbole z miesta – čo spája a prečo */
  svg.addEventListener('pointerleave', () => { ov.innerHTML = ''; });
  /* pravé tlačidlo (3. 12. používateľ): počas príkazu = ukončiť (pokladanie symbolov, čiara, kóta, meranie); keď nič nebeží = zopakovať posledný príkaz (ako v CADe) */
  svg.addEventListener('contextmenu', ev => { ev.preventDefault();
    if (from || dimA || P.add || P.tool !== 'sel') { if (P.add) { P.lastCmd = {add: P.add}; if (P.newTy) { P.add = null; endNew(); } } else if (P.tool !== 'sel') P.lastCmd = {tool: P.tool}; from = null; dimA = dimB = null; ov.innerHTML = ''; P.add = null; setTool('sel'); status(hov ? hov.q : {x: 0, y: 0}, null, P.lastCmd ? ' · pravé tlačidlo = zopakovať ' + (P.lastCmd.add || ({line: 'čiaru', dim: 'kótu', meas: 'meranie'})[P.lastCmd.tool]) : ''); return; }
    if (P.lastCmd) { if (P.lastCmd.add) { P.add = P.lastCmd.add; P.ptab = 'ty'; redraw(); } else setTool(P.lastCmd.tool); } });
  svg.addEventListener('pointerdown', ev => { if (P.ro && ev.button === 0) { objPick(W(ev)); return; } if (P.ro || ev.button !== 0) return; const p = W(ev), h = pick(ev, p), q = h.q, gi = P.add || P.tool !== 'sel' ? -1 : symAt(p), g = gi >= 0 ? svg.querySelector(`.p2-s[data-i="${gi}"]`) : null;
    if (ev.pointerType === 'touch' && !P.add && P.tool === 'sel' && !g) return;
    if (P.add) { snap0(); const pl = h.pl, r0 = pl && !P.addR && !P.addM ? pl.r : (P.addR || 0), m0 = pl && !P.addR && !P.addM ? pl.m : !!P.addM;
      if ((ev.ctrlKey || ev.metaKey) && pl) { let n = 0; placesFor(P.add).filter(o => o.f === pl.f).forEach(o => { if (P.syms.some(z => z.n === P.add && Math.hypot(z.x - o.x, z.y - o.y) < 60)) return; P.syms.push({n: P.add, x: o.x, y: o.y, r: P.addR || o.r, m: P.addM || o.m}); n++; }); status(q, null, ` · položené na ${n} miest`); }      /* na všetky rovnaké miesta */
      else P.syms.push({n: P.add, x: q.x, y: q.y, r: r0, m: m0});
      P.sel = new Set(); changed(); redraw(); return; }      /* 12. 12. používateľ: položený spoj neostane označený */
    if (P.tool === 'mp') {      /* PREVZATIE VLASTNOSTÍ (4. 12.): 1. klik = vzor, ďalšie kliky = čiary dostanú typ vzoru */
      const li = P.llock && P.llock.has(LY_OWN) ? -1 : P.lines.findIndex(l => distSeg(p, l) < RR() * 0.6), ei = li >= 0 ? null : entAt(p), e = ei != null ? P.D.ents[ei] : null;
      if (li < 0 && (!e || e.t === 'TEXT' || e.t === 'MTEXT' || e.t === 'INSERT')) { status(q, null, ' · klikni na čiaru'); return; }
      const st = li >= 0 ? (P.lines[li].st || 'ln') : ((P.est && P.est[ei]) || e.role || 'stena');
      if (!P.mpSrc) { P.mpSrc = st; status(q, null, ' · vlastnosti prevzaté (' + (ST_N[st] || st) + ') – klikni na čiary, ktoré sa majú zmeniť'); return; }
      snap0(); if (li >= 0) P.lines[li].st = P.mpSrc; else { P.est = P.est || {}; P.est[ei] = P.mpSrc; } changed(); hideSync(); drawOwn(); status(q, null, ' · zmenené na ' + (ST_N[P.mpSrc] || P.mpSrc)); return; }
    if (P.tool === 'line') { if (from && Math.hypot(q.x - from.x, q.y - from.y) > 1) { snap0(); P.lines.push({a: from, b: q}); changed(); reidx(); drawOwn(); } from = q; return; }      /* čiara za čiarou, Esc / pravé tlačidlo = koniec */
    if (P.tool === 'dim') { if (!dimA) { dimA = q; from = q; } else if (!dimB) { dimB = q; from = null; } else { snap0(); P.dims.push({a: dimA, b: dimB, c: q, m: dimMode(ev, q)}); dimA = dimB = null; ov.innerHTML = ''; changed(); drawOwn(); } return; }
    if (P.tool === 'meas') { if (!from) { from = q; P.meas = null; drawOwn(); } else { P.meas = {a: from, b: q}; from = null; ov.innerHTML = ''; drawOwn(); } return; }
    if (!g && pomOk()) { const hd = pomHd(p); if (hd) { pdrag = {p: hd.p, E: hd.E, q: p, v0: +(pe(hd.p.i)[hd.E.e]) || (hd.E.e === 'a' ? hd.p.ja : hd.p.jb) || 0, moved: false};      /* koniec spojený v rohu: ťahá sa plynulo od spojenej polohy */ svg.setPointerCapture(ev.pointerId); status(p, null, ' · ' + pomInfo(hd.p) + ' · ťahaj koniec'); return; }
      const pp = pomAt(p); if (pp) { if (ev.shiftKey) P.psel.delete(pp.i); else P.psel.add(pp.i); pomRedraw(); status(p, null, ' · ' + pomInfo(pp)); return; } }
    // VÝBER AKO V AUTOCADE (3. 12.): klik = pridať do výberu, Shift + klik = odobrať, ťahať z prázdneho miesta = okno (zľava doprava celé vnútri, sprava doľava stačí dotyk), Esc = zrušiť
    const li = g || (P.llock && P.llock.has(LY_OWN)) ? -1 : P.lines.findIndex(l => distSeg(p, l) < RR() * 0.6), ki = g || li >= 0 || P.lhide.has(LY_DIM) || (P.llock && P.llock.has(LY_DIM)) ? -1 : P.dims.findIndex(d => { const G2 = dimGeo(d); return distSeg(p, {a: G2.P1, b: G2.P2}) < RR() * 0.8; }), ei = g || li >= 0 || ki >= 0 ? null : entAt(p), rem = ev.shiftKey;
    if (ki >= 0) { rem ? P.ksel.delete(ki) : P.ksel.add(ki); drawOwn(); status(q, null, ' · kóta ' + f0(dimGeo(P.dims[ki]).L) + ' mm'); return; }
    if (g || li >= 0) { const set = g ? P.sel : P.lsel, i = g ? +g.dataset.i : li; if (rem) { set.delete(i); redraw(); drawOwn(); status(q, null, selInfo()); return; } set.add(i);
      drag = {p, moved: false, orig: [...P.sel].map(k => [k, P.syms[k].x, P.syms[k].y]), ol: [...P.lsel].map(k => [k, P.lines[k]]), ot: [...P.dsel].filter(i => P.D.ents[i] && P.D.ents[i].ox != null).map(i => [i, P.D.ents[i].x, P.D.ents[i].y])}; svg.setPointerCapture(ev.pointerId); redraw(); drawOwn(); status(q, null, selInfo()); ev.stopPropagation(); return; }
    if (ei != null) { rem ? P.dsel.delete(ei) : P.dsel.add(ei); dselSync(); status(q, null, selInfo());
      const isT = i => { const e = P.D.ents[i]; return e && (e.t === 'TEXT' || e.t === 'MTEXT'); };
      if (!rem && isT(ei)) { drag = {p, moved: false, orig: [...P.sel].map(k => [k, P.syms[k].x, P.syms[k].y]), ol: [...P.lsel].map(k => [k, P.lines[k]]), ot: [...P.dsel].filter(isT).map(i => [i, P.D.ents[i].x, P.D.ents[i].y])}; svg.setPointerCapture(ev.pointerId); }      /* popis sa dá potiahnuť */
      return; }
    win = {s: p, p, rem}; svg.setPointerCapture(ev.pointerId); });
  svg.addEventListener('dblclick', ev => { if (!pomOk()) return; const hd = pomHd(W(ev)); if (!hd || !(hd.E.e in (P.pome.m[hd.p.i] || {}))) return; snap0(); delete pe(hd.p.i)[hd.E.e]; pdrag = null; pomCommit(); status(W(ev), null, ' · koniec pomúrnice podľa spojenia rohu'); });      /* 13. 12.: dvojklik na koniec = zrušiť ručnú úpravu konca */
  svg.addEventListener('pointerup', ev => {
    if (pdrag) { const d = pdrag; pdrag = null; if (d.moved) { pomCommit(); } return; }
    if (win) { const w = win; win = null; ov.innerHTML = ''; const px = Math.hypot(w.p.x - w.s.x, w.p.y - w.s.y) / mmpx();
      if (px < 5) { if (!w.rem) { P.sel = new Set(); P.lsel = new Set(); P.dsel = new Set(); P.ksel = new Set(); if (P.psel && P.psel.size) { P.psel = new Set(); pomRedraw(); } dselSync(); redraw(); drawOwn(); } if (objPick(w.p)) return;      /* 13. 12.: klik vedľa zruší aj výber pomúrnice (body koncov) */ status(w.p, null, selInfo()); return; }      /* klik na stenu / väzník = údaje objektu */
      const cr = w.p.x < w.s.x, r = {x0: Math.min(w.p.x, w.s.x), x1: Math.max(w.p.x, w.s.x), y0: Math.min(w.p.y, w.s.y), y1: Math.max(w.p.y, w.s.y)}, put = (set, k, ok) => { if (ok) w.rem ? set.delete(k) : set.add(k); };
      const lk = n => P.llock && P.llock.has(n); if (!lk(LY_SYM)) P.syms.forEach((q, i) => put(P.sel, i, q.x >= r.x0 && q.x <= r.x1 && q.y >= r.y0 && q.y <= r.y1));
      if (!lk(LY_OWN)) P.lines.forEach((l, i) => put(P.lsel, i, cr ? segTouchRect(l, r) : segInRect(l, r)));
      if (!P.lhide.has(LY_DIM) && !lk(LY_DIM)) P.dims.forEach((d, i) => { const G2 = dimGeo(d), sg = {a: G2.P1, b: G2.P2}; put(P.ksel, i, cr ? segTouchRect(sg, r) : segInRect(sg, r)); });
      BYE.forEach((S, k) => !LK(k) && put(P.dsel, k, cr ? S.some(z => segTouchRect(z, r)) : S.every(z => segInRect(z, r))));
      dselSync(); redraw(); drawOwn(); status(w.p, null, selInfo()); return; }
    if (drag && drag.moved) { (drag.ot || []).forEach(([i]) => { P.tmov[i] = [P.D.ents[i].x, P.D.ents[i].y]; }); changed(); reidx(); } drag = null; });
  /* koniec kladenia nového detailu: nič položené = zahodiť, inak otvoriť okno Spoje s jeho zložením */
  function endNew() { const id = P.newTy; if (!id) return; P.newTy = null; const used = P.syms.some(z => z.n === id);
    if (!used) { if (P.ptys && P.ptys[id]) { delete P.ptys[id]; setProjTy(P.ptys); save(); } else if (/^I\d\d$/.test(id)) { const t = spLib(true).ty[id]; if (t && !(t.it || []).length) delType(id); } return; }
    try { window.dispatchEvent(new CustomEvent('vz-spoje', {detail: {sel: id}})); } catch (e) { /* nič */ } }
  const act = k => { if (k === 'esc' && P.psel && P.psel.size) { P.psel = new Set(); pomRedraw(); } if (k === 'esc' && P.osel) { P.osel = null; objRedraw(); }
    if (k === 'del' && P.psel && P.psel.size && pomOk()) { snap0(); P.psel.forEach(i => { pe(i).del = 1; }); P.psel = new Set(); pomCommit(); return; }
    if (k === 'esc') { if (from || dimA) { from = null; dimA = dimB = null; ov.innerHTML = ''; return; } P.add = null; endNew(); P.sel = new Set(); P.lsel = new Set(); P.dsel = new Set(); P.ksel = new Set(); dselSync(); P.meas = null; setTool('sel'); drawOwn(); return; }
    if (k === 'all') { P.sel = new Set(visIdx()); redraw(); return; }      /* Ctrl+A = všetky symboly (pri filtri len viditeľné) */
    if (k === 'line' || k === 'meas' || k === 'dim' || k === 'mp') { setTool(P.tool === k ? 'sel' : k); return; }
    if (k === 'ortho' || k === 'snapOn') { P[k] = !P[k]; syncTools(); return; }
    if (P.add && (k === 'rot' || k === 'rotb' || k === 'mir')) { if (k === 'mir') P.addM = !P.addM; else P.addR = ((P.addR || 0) + (k === 'rot' ? 90 : 270)) % 360; if (hov) { const g2 = ov.querySelector('.p2-ghost'); if (g2) g2.setAttribute('transform', symT({x: hov.q.x, y: hov.q.y, r: P.addR, m: P.addM})); } return; }      /* otočenie ešte pred položením */
    if (k === 'redo') { if (!P.redo || !P.redo.length) return; P.undo.push(JSON.stringify({pm: P.pome ? P.pome.m : null, t: P.tmov, s: P.syms, l: P.lines, k: P.dims, m: P.mode, h: [...P.hide], e: P.est || {}})); const u = JSON.parse(P.redo.pop()); pomUndo(u); if (u.t) { P.tmov = u.t; tmovApply(); hideSync(); } P.syms = u.s; P.lines = u.l || []; P.dims = u.k || []; if (u.m) P.mode = u.m; if (u.h) { P.hide = new Set(u.h); hideSync(); } if (u.e) { P.est = u.e; hideSync(); } P.sel = new Set(); P.lsel = new Set(); P.dsel = new Set(); save(); reidx(); dselSync(); redraw(); drawOwn(); return; }
    if (k === 'undo') { if (!P.undo.length) return; (P.redo = P.redo || []).push(JSON.stringify({pm: P.pome ? P.pome.m : null, t: P.tmov, s: P.syms, l: P.lines, k: P.dims, m: P.mode, h: [...P.hide], e: P.est || {}})); const u = JSON.parse(P.undo.pop()); pomUndo(u); if (u.t) { P.tmov = u.t; tmovApply(); hideSync(); } if (Array.isArray(u)) P.syms = u; else { P.syms = u.s; P.lines = u.l || []; P.dims = u.k || P.dims || []; if (u.m) P.mode = u.m; if (u.h) { P.hide = new Set(u.h); hideSync(); } if (u.e) { P.est = u.e; hideSync(); } } P.sel = new Set(); P.lsel = new Set(); P.dsel = new Set(); save(); reidx(); dselSync(); redraw(); drawOwn(); return; }
    if (!P.sel.size && !P.lsel.size && !(k === 'del' && (P.dsel.size || P.ksel.size))) return; snap0();
    if (k === 'del') { P.syms = P.syms.filter((_, i) => !P.sel.has(i)); P.lines = P.lines.filter((_, i) => !P.lsel.has(i)); P.dims = P.dims.filter((_, i) => !P.ksel.has(i)); P.ksel = new Set(); const dx = P.dsel.size, lx = P.lsel.size; P.dsel.forEach(ei => P.hide.add(ei)); P.sel = new Set(); P.lsel = new Set(); P.dsel = new Set(); if (dx) hideSync(); if (dx || lx) reidx(); }      /* 8. 12.: pri mazaní len symbolov sa výkres a index prichytávania neprestavujú (zbytočne to brzdilo) */      /* čiary výkresu sa skryjú (pôvodný DXF ostáva, Ctrl+Z vráti) */
    else P.sel.forEach(i => { const s = P.syms[i]; if (k === 'rot') s.r = ((s.r || 0) + 90) % 360; else if (k === 'rotb') s.r = ((s.r || 0) + 270) % 360; else if (k === 'mir') s.m = !s.m; });
    changed(); redraw(); drawOwn(); };
  box.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => act(b.dataset.tool === 'sel' ? 'esc' : b.dataset.tool));
  box.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => act(b.dataset.tg));
  box.querySelectorAll('.p2-tools').forEach(x => ['pointerdown', 'wheel'].forEach(t => x.addEventListener(t, ev => ev.stopPropagation(), {passive: true})));
  if (box._p2k) document.removeEventListener('keydown', box._p2k);
  box._p2k = ev => { if (!box.isConnected) { document.removeEventListener('keydown', box._p2k); return; } if (P.ro || /INPUT|TEXTAREA/.test((ev.target || {}).tagName || '')) return; const k = ev.key.toLowerCase();
    const a = k === 'delete' || k === 'backspace' ? 'del' : k === 'r' ? (ev.shiftKey ? 'rotb' : 'rot') : k === 'm' ? 'mir' : k === 'escape' ? 'esc' : (ev.ctrlKey || ev.metaKey) && (k === 'y' || (k === 'z' && ev.shiftKey)) ? 'redo' : (ev.ctrlKey || ev.metaKey) && k === 'z' ? 'undo' : k === 'l' && !ev.ctrlKey ? 'line' : k === 'd' && !ev.ctrlKey ? 'meas' : k === 'k' && !ev.ctrlKey ? 'dim' : k === 'f8' ? 'ortho' : k === 'f3' ? 'snapOn' : (ev.ctrlKey || ev.metaKey) && k === 'a' ? 'all' : null; if (a) { ev.preventDefault(); act(a); } };
  document.addEventListener('keydown', box._p2k);
  const wireSide = () => { const sd = box.querySelector('.p2-side');
    const wireAdd = () => sd.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { let n = b.dataset.add;
      /* 12. 12. používateľ: predloha = nový detail projektu s ďalším číslom; kladie sa, kým nedám Esc / pravý klik – potom hneď okno na zloženie */
      if (n === '@std') { const L = spLib(true); let k = 10; while (L.ty['I' + String(k).padStart(2, '0')]) k++; n = 'I' + String(k).padStart(2, '0'); saveType({id: n, g: 'I', kd: '*', it: [], sk: 'vlastný detail'}, false); P.newTy = n; P.add = n; redraw(); return; }
      if (n[0] === '@') { endNew(); const ht = n.slice(1), k = Math.max(0, ...Object.values(P.ptys || {}).map(t => t.num || 0)) + 1, id = 'P' + String(k).padStart(2, '0'); P.ptys = P.ptys || {}; P.ptys[id] = {id, g: 'H', kd: '*', it: [], sk: 'detail projektu ' + k, ht, num: k}; setProjTy(P.ptys); save(); P.newTy = id; P.add = id; redraw(); return; }
      if (P.sel.size && !P.add) { snap0(); P.sel.forEach(i => { P.syms[i].n = n; }); changed(); } else P.add = P.add === n ? null : n; redraw(); });      /* označené + klik na symbol = zmena typu */
    wireAdd();
    sd.querySelectorAll('[data-sk]').forEach(i => { if (P.ro) i.disabled = true; i.onkeydown = ev => ev.stopPropagation(); i.onchange = () => { const v = i.value.trim(); P.sklad = P.sklad || {}; if (v === '') delete P.sklad[i.dataset.sk]; else P.sklad[i.dataset.sk] = /^\d+$/.test(v) ? +v : v; i.classList.toggle('low', /^\d+$/.test(v) && +v < +i.placeholder); save(); }; });
    { const pf = sd.querySelector('[data-pf]'); if (pf) { pf.onkeydown = ev => ev.stopPropagation(); pf.oninput = () => { P.pf = pf.value; sd.querySelector('.p2-lib .lst').innerHTML = libRowsHtml({f: P.pf, on: P.add, cnt: counts(), onlyUsed: !!P.pu}); wireAdd(); }; } }
    { const pu = sd.querySelector('[data-pu]'); if (pu) pu.onclick = () => { P.pu = !P.pu; redraw(); }; }
    sd.querySelectorAll('[data-ptab]').forEach(b => b.onclick = () => { P.ptab = b.dataset.ptab; redraw(); });
    box.querySelectorAll('.p2-tb3 [data-pb], .p2-tb4 [data-pb]').forEach(b => b.onclick = () => { const k = b.dataset.pb; if (k === 'lib') { if (P.pclosed) { P.pclosed = false; P.pcmp = false; } else if (!P.pcmp) P.pcmp = true; else { P.pclosed = true; P.pcmp = false; } try { localStorage.setItem('lnsm_p2cmp', P.pclosed ? '2' : P.pcmp ? '1' : ''); } catch (e) { /* nič */ } if (P.pcmp) P.ptab = 'ty'; redraw(); }      /* 13. 12.: rozbalená → len symboly → skrytá → rozbalená (2D aj 3D) */      /* 12. 12.: panel s popisom ⇄ len symboly */ else if (k === 'sum') { P.sum = !P.sum; redraw(); }      /* 12. 12. používateľ: vedľa A malá tabuľka zaťažení z Pamiru (krytina rozhoduje o kotvách A01) */       /* 12. 12.: úzky súhrn vpravo (variant 06) */ else if (k === 'auto') { snap0(); const g = genAuto(), old = P.syms.slice(); let n = 0; g.syms.forEach(q => { if (q.key) { if (P.syms.some(z => z.key === q.key && z.n === q.n)) return; } else { const L = q.n === 'B03' ? old : P.syms; if (L.some(z => FAM(z.n) === FAM(q.n) && Math.hypot(z.x - q.x, z.y - q.y) < 200)) return; } P.syms.push(q); n++; });      /* 12. 12.: spoj z miesta = „už tam je“ len ten istý kľúč miesta a detail; kotvy (bez miesta) ako predtým */      /* 12. 12.: B03 (námetok N na nárožáku PN) sa porovnáva len s tým, čo už bolo nakreslené – dva väzníky N1 z oboch strán nárožia sú ~150 mm od seba a každý má svoj spoj; ostatné ako predtým (inak kopa cez seba pri vrchole nárožných krokiev) */ changed(); redraw(); box.querySelector('.p2-st').innerHTML = `<span class="ms">${n ? `Pridané automaticky: ${n} detailov (kde už detail bol, nepridal sa nový)` : 'Automaticky: nič nové – všade už detail je'}</span>`; }
      else if (k === 'sym') { P.lhide.has('Symboly spojov') ? P.lhide.delete('Symboly spojov') : P.lhide.add('Symboly spojov'); svg.querySelector('.p2-sy').style.display = P.lhide.has('Symboly spojov') ? 'none' : ''; reidx(); save(); redraw(); } else act(k); });
    { const sa = sd.querySelector('[data-selall]'); if (sa) sa.onclick = ev => { ev.stopPropagation(); P.sel = new Set(P.syms.map((_, i) => i)); redraw(); }; }
    sd.querySelectorAll('[data-cnt2]').forEach(b => b.onclick = ev => { ev.stopPropagation(); P.sel = new Set(P.syms.map((q, i) => q.n === b.dataset.cnt2 ? i : -1).filter(i => i >= 0)); redraw(); });
    sd.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { const m = b.dataset.mode;
      if (m === 'man') { if (P.mode === 'man' && !P.syms.length) return; if (P.syms.length && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Zmazať symboly?'; setTimeout(() => { b.dataset.sure = ''; b.textContent = 'Ručne'; }, 3000); return; } snap0(); P.syms = []; P.mode = 'man'; P.sel = new Set(); }
      else { if (P.mode !== 'man' && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Navrhnúť znova?'; setTimeout(() => { b.dataset.sure = ''; b.textContent = 'Automaticky'; }, 3000); return; } snap0(); const g = genAuto(); P.syms = g.syms; P.mode = 'auto'; P.sel = new Set(); P.src = g.n3 ? 'návrh (2D + 3D)' : 'návrh'; }
      changed(); redraw(); });      /* Ctrl+Z vráti predchádzajúce symboly */
    { const f = sd.querySelector('[data-flt]'); if (f) f.onclick = () => { P.fmode = !P.fmode; P.filt = new Set(); P.sel = new Set(); redraw(); }; }      /* filter: zapnúť / zrušiť */
    { const a = sd.querySelector('[data-selall]'); if (a) a.onclick = () => { const V = visIdx(); P.sel = P.sel && P.sel.size === V.length && V.length ? new Set() : new Set(V); redraw(); }; }      /* 8. 12.: tlačidlo vybrať všetko */
    sd.querySelectorAll('[data-cnt]').forEach(b => b.onmousedown = ev => { if (ev.shiftKey) ev.preventDefault(); });      /* Shift + klik nesmie označiť text (fialový záblesk, 8. 12.) */
    sd.querySelectorAll('[data-cnt]').forEach(b => b.onclick = ev => { const ws = window.getSelection && window.getSelection(); if (ws) ws.removeAllRanges();
      if (P.fmode) { const n = b.dataset.cnt; P.filt = P.filt || new Set(); if (ev.shiftKey) { P.filt.has(n) ? P.filt.delete(n) : P.filt.add(n); } else P.filt = P.filt.size === 1 && P.filt.has(n) ? new Set() : new Set([n]); P.sel = new Set(); redraw(); return; }      /* filter: klik = len tento blok, Shift = pridať / odobrať */ const I = P.syms.map((s, i) => s.n === b.dataset.cnt ? i : -1).filter(i => i >= 0); if (ev.shiftKey) I.forEach(i => P.sel.add(i)); else P.sel = new Set(I); redraw(); }); };      /* Shift = pridať ďalší detail k výberu */
  box.querySelector('.p2-tb3').innerHTML = P._top || ''; { const t4 = box.querySelector('.p2-tb4'); if (t4) t4.innerHTML = P._bot || ''; } wireSide(); ['pointerdown', 'wheel'].forEach(t => box.querySelectorAll('.p2-side, .p2-tb3, .p2-sumw').forEach(x => x.addEventListener(t, ev => ev.stopPropagation(), {passive: true})));
  /* lišta Navrhnúť znova / Stiahnuť DXF zrušená (3. 12. používateľ: „toto daj preč“) */
}
function wireFile(box, panZoom) {
  const go = async f => { if (!f) return; try { load(dxfDecode(await f.arrayBuffer()), f.name); save(); render(box, panZoom); } catch (e) { alert('DXF sa nedá načítať: ' + e.message); } };
  box.querySelectorAll('input[type=file]').forEach(i => i.onchange = () => go(i.files[0]));
  if (!box._p2d) { box._p2d = 1; box.addEventListener('dragover', ev => { ev.preventDefault(); }); box.addEventListener('drop', ev => { ev.preventDefault(); const f = [...(ev.dataTransfer.files || [])].find(x => /\.dxf$/i.test(x.name)); go(f); }); }
}

// MIESTA PRE DETAIL (3. 12. používateľ: „chytať hocijaké body je katastrofa – vymyslieť pohodlné vkladanie blokov“):
// detail sa prichytáva len na miesta, kam taký detail patrí (podľa pravidiel 2D: uloženie na pomúrnici, napájací na nárožnom, krokva × väzník…), s otočením z pravidla
const FAM = t => /^D0[1-4,6]$/.test(t) || t === 'D02' ? 'D' : t === 'D05' ? 'D05' : /^B0[35]$/.test(t) ? 'B03' : t === 'B02' ? 'B02' : /^B0[14]$/.test(t) ? 'B01' : t[0];
const KIND_N = {D: 'uloženie na pomúrnici', D05: 'napájací na väzníku – spodný pás', B03: 'napájací na nárožnom', B02: 'napájací na väzníku – horný pás', B01: 'nárožie / nárožná krokva', E: 'krokva × väzník', A: 'kotva pomúrnice', G: 'stret osí'};
function places() { if (P._pl && P._pl.D === P.D) return P._pl.v; const R = autoSymbols(P.D), {lines} = pieces(P.D), gen = [];
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.k === '?' || b.k === '?') continue; const r = {x: a.b.x - a.a.x, y: a.b.y - a.a.y}, q2 = {x: b.b.x - b.a.x, y: b.b.y - b.a.y}, den = r.x * q2.y - r.y * q2.x; if (Math.abs(den) < 1e-6) continue; const q = {x: b.a.x - a.a.x, y: b.a.y - a.a.y}, t = (q.x * q2.y - q.y * q2.x) / den, u = (q.x * r.y - q.y * r.x) / den; if (t > -0.03 && t < 1.03 && u > -0.03 && u < 1.03) gen.push({x: a.a.x + r.x * t, y: a.a.y + r.y * t, r: 0, m: false, f: 'G'}); }
  const v = R.map(q => ({x: q.x, y: q.y, r: q.r || 0, m: !!q.m, f: FAM(q.n)})).concat(gen); P._pl = {D: P.D, v}; return v; }
const placesFor = t => { const f = FAM(t), all = places(), own = all.filter(q => q.f === f); return own.length ? own : all.filter(q => q.f === 'G'); };
// ---------------------------------------------------------------- VÝKRES (3. 12. používateľ: „vedľa 2D daj Výkres“): pôdorys so symbolmi na liste A3 – mierka, legenda detailov, rohová rozpiska, tlač / PDF
const MIERKY = [20, 25, 50, 75, 100, 125, 150, 200, 250];
export async function plan2dSheet(box, {zk, dxf, meta = {}, panZoom}) { await ensure(zk, dxf);
  if (!P.D) { box.innerHTML = '<div class="vzk-empty">Výkres nie je – chýba pôdorys DXF.</div>'; return; }
  P.lhide = P.lhide || new Set(); P.hide = P.hide || new Set(); const A4 = P.fmt === 'A4', W = A4 ? 297 : 420, H = A4 ? 210 : 297, M = 5, LEG = A4 ? 58 : 74, RZ = 34;      /* presný formát na šírku, mm (4. 12.: A3 alebo A4) */
  const [x0, y0, x1, y1] = (() => { const L = pieces(P.D).lines.filter(l => l.mk), B = bbox(P.D); if (L.length < 3) return B; let a = 1e18, b = 1e18, c = -1e18, e = -1e18; L.forEach(l => [l.a, l.b].forEach(q => { a = Math.min(a, q.x); b = Math.min(b, q.y); c = Math.max(c, q.x); e = Math.max(e, q.y); })); const m = 1200; return [Math.max(B[0], a - m), Math.max(B[1], b - m), Math.min(B[2], c + m), Math.min(B[3], e + m)]; })(), aw = W - 2 * M - LEG - 6, ah = H - 2 * M - 8, sc = MIERKY.find(k => (x1 - x0) / k <= aw && (y1 - y0) / k <= ah) || Math.ceil(Math.max((x1 - x0) / aw, (y1 - y0) / ah) / 50) * 50;
  const ox = M + 4 + (aw - (x1 - x0) / sc) / 2, oy = M + 4 + (ah - (y1 - y0) / sc) / 2, k = 1 / sc;
  const C = counts(), K = Object.keys(C).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true}));
  const dimsH = (() => { const T = P.D.ents.filter(e => e.t === 'TEXT' && e.h > 0).map(e => e.h).sort((a, b) => a - b); return T.length ? T[Math.floor(T.length / 2)] : 120; })();
  const draw = `<g transform="translate(${ox.toFixed(2)} ${(oy + (y1 - y0) / sc).toFixed(2)}) scale(${k} ${-k}) translate(${-x0} ${-y0})" class="vk-dw" style="--mm:${(1 / k).toFixed(3)}"><g class="p2-geo">${geomSvg(P.D, P.hide)}</g>${P.lhide.has('Moje čiary') ? '' : (P.lines || []).map(l => `<line class="p2-ln" x1="${l.a.x}" y1="${l.a.y}" x2="${l.b.x}" y2="${l.b.y}" ${NS}/>`).join('')}${P.lhide.has('Kóty') ? '' : (P.dims || []).map(d => dimSvg(d, dimsH)).join('')}${P.lhide.has('Symboly spojov') ? '' : P.syms.map(q => `<g transform="${symT(q)}">${symDraw(q.n)}</g>`).join('')}</g>`;
  const texts = `<g transform="translate(${ox.toFixed(2)} ${(oy + (y1 - y0) / sc).toFixed(2)}) scale(${k}) translate(${-x0} ${y0})">${textSvg(P.D)}</g>`;
  const lx = W - M - LEG, legend = `<g class="vk-leg"><text x="${lx + 3}" y="${M + 8}" class="h">Legenda detailov</text>${K.map((n, i) => { const y = M + 16 + i * 13; return `<g transform="translate(${lx + 8} ${y + 2}) scale(${0.045} ${-0.045})">${symDraw(n)}</g><text x="${lx + 16}" y="${y}" class="c">${esc(n)}</text><text x="${lx + 30}" y="${y}" class="n">${C[n]}×</text><text x="${lx + 16}" y="${y + 4.2}" class="d">${esc((tyName(n) || '').slice(0, 44))}</text>`; }).join('')}</g>`;
  /* rohová rozpiska – dohodnutý vzor 33 (30. 11., ako vo Výstupoch): bez rámu, text zarovnaný vpravo, hrubá zvislá čiara, logo a číslo výkresu */
  const ry = H - M - 18, d = new Date().toLocaleDateString('sk-SK'), xl = W - M - 28, st = [meta.TextValue0, meta.TextValue1].filter(Boolean).join(' · ');
  const rozp = `<g class="vk-rz2"><rect x="${xl - 104}" y="${ry - 1}" width="${W - M - xl + 104 - 0.5}" height="18" fill="#fff"/><text x="${xl - 4}" y="${ry + 4.5}" text-anchor="end" class="t">Výkres spojov – kovanie a spojovací materiál</text><text x="${xl - 4}" y="${ry + 8.6}" text-anchor="end" class="s">${esc(st)}</text>
    <text x="${xl - 4}" y="${ry + 13.4}" text-anchor="end" class="p">${[esc(zk || ''), 'M 1:' + sc, A4 ? 'A4' : 'A3', d, 'rev. 0'].join(' — ')}</text><line x1="${xl}" y1="${ry}" x2="${xl}" y2="${ry + 15}" class="v"/><image href="${LOGO}" x="${xl + 3}" y="${ry}" width="20" height="6"/><text x="${xl + 3}" y="${ry + 14.6}" class="n">SP-01</text></g>`;
  const svg = `<svg class="vk-sheet" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm"><defs><clipPath id="vk-cl"><rect x="${M + 1}" y="${M + 1}" width="${lx - M - 2}" height="${H - 2 * M - 2}"/></clipPath></defs><rect width="${W}" height="${H}" fill="#fff"/><rect x="${M}" y="${M}" width="${W - 2 * M}" height="${H - 2 * M}" class="vk-fr"/><line x1="${lx}" y1="${M}" x2="${lx}" y2="${ry - 4}" class="vk-fr"/><g clip-path="url(#vk-cl)">${draw}${texts}</g>${legend}${rozp}</svg>`;
  /* obrazovka ako v CADe (4. 12.): list papiera na tmavom pozadí, približuje sa celý list; tlač = presný formát bez okolia */
  const PAD = Math.round(W * 0.06), scr = svg.replace(/^<svg class="vk-sheet"([^>]*?) viewBox="[^"]*" width="[^"]*" height="[^"]*">/, `<svg class="vk-sheet vk-scr"$1 viewBox="${-PAD} ${-PAD} ${W + 2 * PAD} ${H + 2 * PAD}" preserveAspectRatio="xMidYMid meet"><rect x="1.2" y="1.6" width="${W}" height="${H}" fill="rgba(0,0,0,.45)"/>`);
  box.innerHTML = `<div class="vk"><div class="vk-tb"><span>Výkres spojov · M 1:${sc}</span><span class="vk-fmt">${["A3", "A4"].map(f => `<button data-fmt="${f}" class="${(A4 ? "A4" : "A3") === f ? "on" : ""}">${f}</button>`).join("")}</span><span class="fill"></span><button data-vkp class="pri">Tlačiť / PDF</button></div><div class="vk-pv">${scr}</div></div>`;
  box.querySelectorAll('[data-fmt]').forEach(b => b.onclick = () => { P.fmt = b.dataset.fmt; save(); plan2dSheet(box, {zk, dxf, meta, panZoom}); });
  if (panZoom) { const sv = box.querySelector('.vk-sheet'); if (sv) panZoom(sv, [-PAD, -PAD, W + 2 * PAD, H + 2 * PAD]); }      /* 4. 12.: približovanie vo Výkrese (koliesko / 2 prsty, dvojklik stredným = celý list) */
  box.querySelector('[data-vkp]').onclick = () => { const w = window.open('', '_blank'); if (!w) return; const css = [...document.querySelectorAll('style,link[rel=stylesheet]')].map(n => n.outerHTML).join('');
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(zk || '')} – výkres spojov</title>${css}<style>*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}@page{size:${A4 ? 'A4' : 'A3'} landscape;margin:0}html,body{margin:0;background:#fff}.vk-sheet{display:block;width:${W}mm;height:${H}mm}</style></head><body>${svg}</body></html>`); w.document.close(); setTimeout(() => { w.focus(); w.print(); }, 500); };
}
