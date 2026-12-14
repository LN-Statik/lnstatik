// ================================================================== SPOJE – modelovanie spojov priamo v 3D (karta Väzník)
// Používateľ 10. 11. 2026: „Spoje ako gombík v 3D; pridávanie musí ísť veľmi presne; kotva do pomúrnice; presné vzdialenosti; THT extrémne presne;
// prioritne typy spojov – vytvoriť nový typ z existujúcich prostriedkov a ten používať (katalóg štandardných detailov, neskôr automatické generovanie);
// typy prehľadne (hneď vidím, čo pridávam a načo); podložky a matice nie samostatne, ale ako doplnok ku kotve / tyči / skrutke (aj platňa, 2 podložky, 2 matice);
// vidieť hĺbku klincov a vzdialenosti od okrajov; úchopové body (stred, uzol…) navyše k voľnému kladeniu; jemné štruktúry, žiadne veľké popisy“.
// PROSTRIEDOK: kurzor priamo na ploche prvku (prút väzníka, pomúrnica, zavetrenie), prichytenie na stred plochy, uzol (styčníková doska), miesto stretu s iným prvkom,
//   konce; záznam {id, pr, el {t m / p / b}, f plocha, c1, c2 (mm na ploche), a1, a2 sklon °, rot °, e zapustenie, rr, acc [{pr, n}] doplnky, kl klince na rameno, g {t, key} z typu}.
// TYP SPOJA: recept z databázy; kusy s presnou polohou v ráme miesta spoja (spgeo.js), katalógové bez polohy sa rozložia samé. Kusy → „Uložiť ako typ spoja“,
//   typ → „Upraviť kusy v 3D“ (rozloží na kusy, po úprave „Uložiť späť do typu“).
import {objRef} from './objekty.js';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
import {detailCalc, setFax} from './ec5.js';
import {useOf, noteUse, LIB_HIDE} from './spkat.js';
import {zat, zatSave, ZCOL, ZTYP} from './statzat.js';
import {getRules, saveRules, lib, typeList, GROUPS, KD, symSvg, symSvgT, symOf, SYM_SHAPES, SYM_FILLS, SYM_MARKS, SYM_COL, saveType, delType, resetType, isSeedType, savePr, delPr, PR_KINDS, PR_GROUPS, skOf, skStock, skCatOf, symFam, htOf, setJobTy, jobTy, SYM_HT, SYM_FAM, SYM_WHERE, symSet, setSymSet, CATS, catOf} from './spkat.js';
import {sklad, skladAdd} from '../rozhranie/zadanie.js';
import {situacie} from './miesta.js';
import {contacts, sameKey, toWorldGeo, MAT, vypis, platesOf, POME, ZAVE, trussOver, ccClear} from './spoje.js';
import {SIT_HU} from './osad2d.js';
import {xlName, savePr as savePr2, delPr as delPr2} from './spkat.js';
import {zavTool} from './zavedit.js';
import {pomTool} from './pomedit.js';
import {SPP} from './spravidla.js';
import {typeCenter, cOf, pieceShape, placeShape, typeShapes, typePc, pcResolve, pcFromWorld, ACC_KINDS, ROD_KINDS, tyLevels, tyHalf, tyItemsByLevel, uhNails, withEdges, isKPL4, KPL4_HOLES} from './spgeo.js';
import {solidGeo} from '../apps/vazniky/layer3d.js';
import {toWorld} from '../apps/vazniky/geom3d.js';
import {braceKind, braceAxes} from './zavetrenie.js';
import {edit3d, rowsOf, rowCount, RODS} from './spedit3d.js';
import {LOGO} from './logo.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
export const spView = () => { const v = SPS.mod ? (SPS.viewM || 'pri') : (SPS.view || 'plne'); return v === 'kon' ? 'plne' : v; };      /* 14. 12. používateľ: Kontrola zrušená – len Plné a Priesvitné */
export const SPS = {zk: '', SP: {v: 1, list: []}, on: false, T: null, P: null, sel: null, msel: [], tab: 'ty', flt: '', err: '', xray: false};
/* 14. 12.: farby čiar statiky podľa druhu prvku (predpona) + názov do legendy */
/* 14. 12. používateľ: „zaťaženia sprav ikonkami“ */
const ANAIC = {pt: '<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5v9M6 7.5l3 3 3-3"/><path d="M2 14h14"/><circle cx="9" cy="14" r="1.4" fill="currentColor" stroke="none"/></svg>', ln: '<svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2h16"/><path d="M4 2v8M2.6 8.6 4 10l1.4-1.4M10 2v8M8.6 8.6 10 10l1.4-1.4M16 2v8M14.6 8.6 16 10l1.4-1.4"/><path d="M1.5 13.5h17" stroke-width="1.6"/></svg>', del: '<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1.5v8M3.5 7 6 9.5 8.5 7"/><path d="M2 13.5h8"/><path d="M12 5l4.5 4.5M16.5 5 12 9.5" stroke="#E06A6A"/></svg>'};
export const ANA_EL = {V: 0xE8B464, N: 0x35D07F, PN: 0xFF5C5C, K: 0xA07CFF, NK: 0xFFD83A, UK: 0x22D3EE, W: 0xFF5FD2, O: 0xB8C4D0, T: 0xA3E635, GL: 0xD6C7A8, _: 0xE2E8F0};      /* 14. 12.: sýtejšie – nesplývajú so zaťažením */
const ANA_ELN = {V: 'väzník', N: 'námetok', PN: 'nárožák', K: 'krokva', NK: 'nárožná krokva', UK: 'úžlabová krokva', W: 'zavetrovací väzník', O: 'okapová fošňa', T: 'plochý väzník', GL: 'štítový rebrík'};
let SAVE_T = 0, API = null;
export function spInit(api) { API = api; }
// Tectum: spoje sa ukladajú na server k zákazke s verziou (rev) – nič sa neprepíše naslepo:
//  • ak sa načítanie nepodarí, ukladanie je zablokované (prázdny zoznam nesmie prepísať uložené spoje);
//  • server pri každom uložení odloží predchádzajúcu verziu do histórie a odmietne uloženie, ak medzitým spoje zmenil niekto iný;
//  • kým server uloženie nepotvrdí, drží sa záloha v prehliadači a ukladanie sa opakuje.
const BK = zk => 'lnsvz_bk_' + zk, bkGet = zk => { try { return JSON.parse(localStorage.getItem(BK(zk)) || 'null'); } catch (e) { return null; } }, bkSet = (zk, v) => { try { if (v) localStorage.setItem(BK(zk), JSON.stringify(v)); else localStorage.removeItem(BK(zk)); } catch (e) { /* plné úložisko */ } };
export async function spLoad(zk) { Object.assign(SPS, {zk, SP: {v: 1, list: []}, sel: null, msel: [], err: '', rev: 0, ok: false, auto: false}); UNDO.length = REDO.length = 0; LAST = null;
  try { const d = await API({op: 'sp_load', zk}); if (d && d.data && Array.isArray(d.data.list)) SPS.SP = d.data; SPS.rev = d.rev || 0; SPS.ok = true; SPS.n0 = (SPS.SP.list || []).length; setFax(SPS.SP.stat && SPS.SP.stat.fax); POME.m = (SPS.SP && SPS.SP.pom) || {}; { const z = SPS.SP.zav || {}; ZAVE.mv = z.mv || {}; ZAVE.del = z.del || {}; ZAVE.add = z.add || []; }      /* úpravy pomúrnice zákazky */
    const bk = bkGet(zk); if (bk && bk.SP && Array.isArray(bk.SP.list) && !bk.SP.list.length && (SPS.SP.list || []).length) bkSet(zk, null);      /* 13. 12.: prázdna záloha nikdy neprepíše uložené spoje */
    else if (bk && bk.rev === SPS.rev && Array.isArray(bk.SP && bk.SP.list) && JSON.stringify(bk.SP) !== JSON.stringify(SPS.SP)) { SPS.SP = bk.SP; spStatus('Obnovené neuložené zmeny z tohto zariadenia'); spSave(); }
    { const seen = new Set(), L0 = SPS.SP.list || [], L1 = L0.filter(x => { if (!x.t || !x.key) return true; const k = x.key + '|' + x.t + '|' + JSON.stringify(x.dp || null) + '|' + (x.lv || ''); if (seen.has(k)) return false; seen.add(k); return true; }); const L2 = L1.filter(x => !(x.t === 'D02' && /^vv:/.test(x.key || '')));      /* D02 (uhoľníky na pomúrnici) do námetku nepatrí – tam len THT (používateľ 30. 11.) */ if (!SPP.vv.longer.B03) L2.forEach(x => { if (x.t === 'B05' && x.auto) x.t = 'B03'; });      /* automatické B05 späť na B03 (dlhší variant vypnutý 1. 12.) */
    { const seenT = new Set(); for (let i = L2.length - 1; i >= 0; i--) { const x = L2[i], kk = x.key + '|' + x.t + '|' + (x.lv || '') + (x.nm ? '|' + JSON.stringify(x.dp || null) : '');      /* spoje zo Segmentu (nm) sú na jednom mieste viackrát s iným posunom */ if (x.t && seenT.has(kk)) L2.splice(i, 1); else seenT.add(kk); } }
    { const lg = SPP.vv.longer, has = new Set(L2.map(x => x.key + '|' + x.t)); const L3 = L2.filter(x => !(x.t && lg[x.t] && has.has(x.key + '|' + lg[x.t]))); L2.length = 0; L3.forEach(x => L2.push(x)); }      // B03 aj B05 na jednom mieste → ostane dlhší (1. 12.)
    if (L2.length < L0.length) { SPS.SP.list = L2; SPS.dedup = L0.length - L2.length; } }      /* rovnaký spoj dvakrát na tom istom mieste (25WW22: A01) → jeden */
    LAST = JSON.stringify(SPS.SP.list || []); jobVersions();
  } catch (e) { SPS.err = 'Spoje sa nepodarilo načítať: ' + e.message + ' – úpravy sa neuložia, kým sa načítanie nepodarí.'; } }
let SAVE_N = 0, SAVE_BUSY = false, LAST = null;
// zákazka ostáva na verzii detailu, s ktorou bola navrhnutá; novšie verzie v databáze sa ponúknu na aktualizáciu
function jobVersions() { const snap = SPS.SP.tys || {}, base = lib(true), m = {}; SPS.outdated = [];
  Object.entries(snap).forEach(([id, v]) => { const b = base.ty[id]; if (b && (b.ver || 1) > (v.ver || 1) && SPS.SP.list.some(s => s.t === id)) { m[id] = v; SPS.outdated.push(id); } }); setJobTy(m); }
export function spUpdateTypes(ids) { const m = Object.assign({}, jobTy()); (ids || Object.keys(m)).forEach(id => { delete m[id]; }); setJobTy(m); SPS.outdated = Object.keys(m); spSave(); }
// krok späť / dopredu (v rámci otvorenej zákazky)
const UNDO = [], REDO = [];
function track() { const cur = JSON.stringify(SPS.SP.list || []); if (LAST != null && LAST !== cur) { UNDO.push(LAST); if (UNDO.length > 80) UNDO.shift(); REDO.length = 0; } LAST = cur; }
export function spUndo() { if (!UNDO.length) return false; REDO.push(JSON.stringify(SPS.SP.list)); const v = UNDO.pop(); SPS.SP.list = JSON.parse(v); LAST = v; SPS.sel = null; SPS.msel = []; spSaveRaw(); return true; }
export function spRedo() { if (!REDO.length) return false; UNDO.push(JSON.stringify(SPS.SP.list)); const v = REDO.pop(); SPS.SP.list = JSON.parse(v); LAST = v; SPS.sel = null; SPS.msel = []; spSaveRaw(); return true; }
export const spCan = () => ({u: UNDO.length, r: REDO.length});
function spStatus(t, bad) { SPS.st = t; SPS.stBad = !!bad; try { window.dispatchEvent(new CustomEvent('lnsvz-status', {detail: {t, bad: !!bad}})); } catch (e) { /* nič */ } }
function spSave() { track(); spSaveRaw(); }
function spSaveRaw() { if (SPS.ro) return; if (Object.keys(POME.m).length) SPS.SP.pom = POME.m; else delete SPS.SP.pom; if (Object.keys(ZAVE.mv).length || Object.keys(ZAVE.del).length || ZAVE.add.length) SPS.SP.zav = {mv: ZAVE.mv, del: ZAVE.del, add: ZAVE.add}; else delete SPS.SP.zav; if (!SPS.ok) { spStatus('Spoje sa nenačítali – zmena sa neuloží', true); return; }
  try { const Lb = lib(), m = {}; const ids = new Set(); (SPS.SP.list || []).forEach(e => { if (e.pr) ids.add(e.pr); (e.acc || []).forEach(a => ids.add(a.pr)); if (e.t && Lb.ty[e.t]) Lb.ty[e.t].it.forEach(q => ids.add(q.pr)); }); ids.forEach(id => { const x = skOf(Lb.pr[id]); if (x) m[id] = x.c; }); try { noteUse([...ids], SPS.zk); } catch (e) { /* nič */ } SPS.SP.skmap = m; const tys = {}; new Set((SPS.SP.list || []).map(e => e.t).filter(Boolean)).forEach(id => { const t = Lb.ty[id]; if (t) { const c = JSON.parse(JSON.stringify(t)); delete c.hist; delete c.job; delete c.newer; delete c.own; tys[id] = c; } }); SPS.SP.tys = tys; } catch (e) { /* bez skladu */ }
  const force = !!SPS.forceEmpty && !(SPS.SP.list || []).length; SPS.forceEmpty = false;
  if (!(SPS.SP.list || []).length && SPS.n0 > 5 && !force) { console.warn('spoje: prázdny zoznam sa neukladá (načítaných ' + SPS.n0 + ')', new Error().stack); return; }      /* 13. 12.: poistka – zmazanie všetkých spojov naraz sa neukladá ani nezálohuje */
  bkSet(SPS.zk, {rev: SPS.rev, SP: SPS.SP, t: Date.now()}); spStatus('Ukladám…'); clearTimeout(SAVE_T);
  SAVE_T = setTimeout(async function go() { if (SAVE_BUSY) { SAVE_T = setTimeout(go, 300); return; } const n = ++SAVE_N, zk = SPS.zk; SAVE_BUSY = true;
    try { const r = await API(Object.assign({op: 'sp_save', zk, data: SPS.SP, rev: SPS.rev}, force ? {force: true} : {}));      /* prázdne len keď spoje v 3D vyprázdnil prázdny pôdorys (zámerne) */ if (zk !== SPS.zk) return; SPS.rev = r.rev || SPS.rev + 1; if (n === SAVE_N) { bkSet(zk, null); spStatus('Uložené'); } SPS.err = ''; }
    catch (e) { if (/zmenil|409/.test(e.message) || e.st >= 400 && e.st < 500 && e.st !== 408 && e.st !== 429) { if (/zmenil/.test(e.message)) SPS.ok = false; SPS.err = e.message; spStatus('Neuložené: ' + e.message, true); return; }      /* 13. 12.: chyba, ktorú opakovanie nevyrieši – povedať prečo, neskúšať donekonečna */
      SPS.err = 'Spoje sa zatiaľ neuložili (' + e.message + ') – skúšam znova, zmeny sú zálohované v tomto zariadení.'; spStatus('Neuložené (' + e.message + ') – skúšam znova', true); SAVE_T = setTimeout(go, 5000); } finally { SAVE_BUSY = false; } }, 400); }
const uid = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const symIco = (g, sz = 18) => `<svg width="${sz}" height="${sz}" viewBox="-10 -10 20 20">${symSvg(g, 0, 0, 7)}</svg>`;
const SYMBB = new Map(), SYMWH = new Map();
function symBox(ty) { const k = ty.id + '|' + JSON.stringify(ty.sym || {}); if (SYMBB.has(k)) return SYMBB.get(k); let v = '-12 -12 24 24';
  try { const ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg'); sv.setAttribute('width', '0'); sv.setAttribute('height', '0'); sv.style.cssText = 'position:absolute;left:-99px;visibility:hidden'; sv.innerHTML = '<g>' + symSvgT(ty, 0, 0, 7.5, null, true).replace(/<circle[^>]*fill-opacity="\.001"[^>]*\/>/g, '') + '</g>'; document.body.appendChild(sv);
    const b = sv.firstChild.getBBox(); sv.remove(); if (b.width > 0.5) { SYMWH.set(k, (b.width + b.height) / 4); const m = Math.max(b.width, b.height) / 2 * 1.16 + 0.6, cx = b.x + b.width / 2, cy = b.y + b.height / 2; v = `${(cx - m).toFixed(2)} ${(cy - m).toFixed(2)} ${(2 * m).toFixed(2)} ${(2 * m).toFixed(2)}`; } } catch (e) { /* nič */ }
  SYMBB.set(k, v); return v; }
// symbol v knižnici na tmavom podklade: na celú plochu, „biela“ výplň = prázdna (len obrys), tmavé farby čiar zosvetlené – plný vs. prázdny symbol je hneď vidno
const DARKC = {'#2F8F46': '#5DBB72', '#474C99': '#A9AEF5', '#A3A6CF': '#4F54A8', '#99329F': '#DE84E3', '#D59BDB': '#83378A', '#1C6FD8': '#5AA2FF'};
export const symIcoP = (ty, sz = 30) => `<svg width="${sz}" height="${sz}" viewBox="${symBox(ty)}">${symSvgT(ty, 0, 0, 7.5, null, true)}</svg>`;      // na papier: pôvodné farby, symbol na celú plochu
// polovičný rozmer symbolu pri r = 7.5 (bez okraja) – na zjednotenie veľkosti značiek na výkrese
export function symHalf(ty) { const v = symBox(ty).split(' ').map(Number), k = ty.id + '|' + JSON.stringify(ty.sym || {}), mx = Math.max(1, (v[2] / 2 - 0.6) / 1.16); return Math.max(mx * 0.8, SYMWH.get(k) || mx); }      /* priemer šírky a výšky – úzky symbol (B03) nie je drobný */
export const symIcoL = (ty, sz = 30) => `<svg width="${sz}" height="${sz}" viewBox="${symBox(ty)}">${symSvgT(ty, 0, 0, 7.5, null, true).replace(/fill="#fff" fill-opacity="\.9"/g, 'fill="none"').replace(/fill="#fff"(?! fill-opacity="\.001")/g, 'fill="none"').replace(/#[0-9A-Fa-f]{6}/g, c => DARKC[c.toUpperCase()] || c)}</svg>`;
export const symIcoT = (ty, sz = 22) => `<svg width="${sz}" height="${sz}" viewBox="-12 -12 24 24">${symSvgT(ty, 0, 0, 7.5, null, sz < 30)}</svg>`;
const itemsTxt = (ty, Lb) => (ty.it || []).map(q => q.n + '× ' + ((Lb.pr[q.pr] || {}).sk || q.pr)).join(' + ');

// ------------------------------------------------------------------ vektory
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const rotAx = (v, k, ang) => { const c = Math.cos(ang), s = Math.sin(ang), kv = cross(k, v), kd = dot(k, v); return [0, 1, 2].map(i => v[i] * c + kv[i] * s + k[i] * kd * (1 - c)); };

// ------------------------------------------------------------------ RÁM PRVKU (mm): O počiatok, U pozdĺž, V naprieč, N tretia os; B = rozsah [[u0,u1],[v0,v1],[n0,n1]]
const ELC = new WeakMap();
export function elFrame(R, el) {
  let M = ELC.get(R); if (!M) { M = {}; ELC.set(R, M); } const key = JSON.stringify(el); if (M[key] !== undefined) return M[key];
  let F = null;
  if (el.t === 'm') { const S = R.sol[el.k], m = S && S.members[el.mi]; if (m) { const Vw = m.V.map(v => toWorld(S, v));
    let A, B; if (m.axis) { A = toWorld(S, [m.axis[0], m.axis[1], 0]); B = toWorld(S, [m.axis[2], m.axis[3], 0]); } else { let bi = [0, 1], bl = 0; Vw.forEach((p, i) => Vw.forEach((q, j) => { const l = Math.hypot(...sub(q, p)); if (l > bl) { bl = l; bi = [i, j]; } })); A = Vw[bi[0]]; B = Vw[bi[1]]; }
    const N0 = S.lie ? S.lie.N : [S.n[0], S.n[1], 0]; const U = norm(sub(B, A)), V = norm(cross(N0, U)), N = norm(cross(U, V));
    F = {O: A, U, V, N, Vw, nm: `${S.tm} · prút ${m.label}`}; } }
  else if (el.t === 'p') { const p = platesOf(R).find(q => q.i === el.i); if (p) { const U = norm([p.B[0] - p.A[0], p.B[1] - p.A[1], 0]), N = [0, 0, 1], V = norm(cross(N, U)), L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]), O = [p.A[0], p.A[1], p.top - (p.ph || 45)];
    F = {O, U, V, N, Vw: [[0, -p.hw, 0], [L, p.hw, p.ph || 45]].map(([u, v, n]) => add(add(add(O, mul(U, u)), mul(V, v)), mul(N, n))), nm: 'pomúrnica'}; } }
  else if (el.t === 'b') { const q = (R.pmr.layout.braces || [])[el.i]; if (q && !q.del) { const A = braceAxes(q, braceKind(R, q)), L = Math.hypot(...sub(q.b, q.a));
    F = {O: q.a, U: A.X, V: A.H, N: A.T, Vw: [[0, -A.h / 2, -A.t / 2], [L, A.h / 2, A.t / 2]].map(([u, v, n]) => add(add(add(q.a, mul(A.X, u)), mul(A.H, v)), mul(A.T, n))), nm: 'zavetrenie'}; } }
  if (F) { const loc = p => { const d = sub(p, F.O); return [dot(d, F.U), dot(d, F.V), dot(d, F.N)]; }, L = F.Vw.map(loc); F.B = [0, 1, 2].map(i => [Math.min(...L.map(q => q[i])), Math.max(...L.map(q => q[i]))]); F.loc = loc; F.w = q => add(add(add(F.O, mul(F.U, q[0])), mul(F.V, q[1])), mul(F.N, q[2])); F.wd = q => add(add(mul(F.U, q[0]), mul(F.V, q[1])), mul(F.N, q[2])); }
  M[key] = F; return F;
}
const AX = {U: 0, V: 1, N: 2}, FACE_AX = {U: ['V', 'N'], V: ['U', 'N'], N: ['U', 'V']};
const axVec = (k, s = 1) => { const v = [0, 0, 0]; v[AX[k]] = s; return v; };
export const AXN = {U: 'pozdĺž', V: 'naprieč', N: 'hrúbka'};
export function pieceLocal(F, s) {
  const fa = s.f[0], sg = s.f[1] === '+' ? 1 : -1, [k1, k2] = FACE_AX[fa], nOut = axVec(fa, sg), e1 = axVec(k1), e2 = axVec(k2);
  const lev = sg > 0 ? F.B[AX[fa]][1] : F.B[AX[fa]][0], p = [0, 0, 0]; p[AX[fa]] = lev - sg * (s.e || 0); p[AX[k1]] = s.c1; p[AX[k2]] = s.c2;
  let d = mul(nOut, -1), r = s.rr ? mul(e2, s.rr) : e2; const a1 = (s.a1 || 0) * Math.PI / 180, a2 = (s.a2 || 0) * Math.PI / 180;
  if (a1) { d = rotAx(d, e2, a1); r = rotAx(r, e2, a1); } if (a2) { d = rotAx(d, e1, -a2); r = rotAx(r, e1, -a2); } if (s.rot) r = rotAx(r, d, s.rot * Math.PI / 180);
  return {p, d: norm(d), r: norm(r), nOut, e1, e2, k1, k2};
}
// kus → svet (mm): P, D, R
function pieceWorld(R, s) { const F = elFrame(R, s.el); if (!F) return null; const q = pieceLocal(F, s); return {P: F.w(q.p), D: norm(F.wd(q.d)), R: norm(F.wd(q.r)), F, q}; }
function pieceGeos(R, s, L, hi) { const pr = L.pr[s.pr], w = pr && pieceWorld(R, s); if (!w) return null; return placeShape(pieceShape(pr, hi ? Object.assign({}, s, {hi: 1}) : s, L), w.P, w.D, w.R); }

// ------------------------------------------------------------------ NÁHĽAD TYPU (obrázok detailu do palety): vzorové prvky podľa druhu miesta + kusy typu
const THC = new Map(); let THR = null;
function sampleOf(kd) {
  const c = {at: [0, 0, 0], X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], w2: 22.5, hB: 120, hw: 72.5, kd: kd === '*' ? 'ul' : kd};
  const W = [];      // drevo: [x0,x1,y0,y1,z0,z1] mm
  if (c.kd === 'vv') { c.hw = 22.5; c.zT = 300; c.hT = 120; W.push([0, 45, -260, 260, -80, 460], [-380, 0, -22.5, 22.5, 0, 120], [-380, 0, -22.5, 22.5, 300, 420]); }
  else if (c.kd === 'zv') { c.hB = 30; c.hw = 40; W.push([-300, 300, -22.5, 22.5, -60, 60], [-300, 300, -52.5, -22.5, -40, 40]); }
  else W.push([-72.5, 72.5, -280, 280, -45, 0], [-320, 320, -22.5, 22.5, 0, 120]);
  return {c, W};
}
// okolie pre odrazy na pozinku aj v obrázkoch detailov (rovnaký vzhľad ako v 3D)
const ENVT = new Map(); function envFor(sc, rr) { try { if (!rr) return; if (!ENVT.has(rr)) { const pm = new THREE.PMREMGenerator(rr); ENVT.set(rr, pm.fromScene(new RoomEnvironment(), 0.04).texture); pm.dispose(); } sc.environment = ENVT.get(rr); sc.environmentIntensity = 0.6; } catch (e) { /* bez okolia */ } }
// náhľady detailov sa kreslia až po zobrazení panela (po kúsku), aby klik do 3D nečakal (predtým aj 1–2 s)
const THQ = []; let THQt = 0;
export function thumbHtml(ty, L) { const key = ty.id + '|' + JSON.stringify(ty.pc || ty.it) + '|' + ty.kd; if (THC.has(key)) { const u = THC.get(key); return u ? `<img src="${u}" alt="">` : ''; }
  if (!THQ.some(q => q.key === key)) THQ.push({key, ty, L}); if (!THQt) THQt = setTimeout(thumbRun, 60); return `<img data-thk="${esc(key)}" alt="">`; }
function thumbRun() { THQt = 0; const t0 = performance.now(); while (THQ.length && performance.now() - t0 < 40) { const q = THQ.shift(), u = thumbOf(q.ty, q.L); document.querySelectorAll('img[data-thk]').forEach(im => { if (im.dataset.thk === q.key && u) { im.src = u; im.removeAttribute('data-thk'); } }); } if (THQ.length) THQt = setTimeout(thumbRun, 30); }
export function thumbOf(ty, L) {
  const key = ty.id + '|' + JSON.stringify(ty.pc || ty.it) + '|' + ty.kd; if (THC.has(key)) return THC.get(key);
  try {
    if (!THR) { THR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); THR.setPixelRatio(2); THR.setSize(150, 104, false); }
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.4); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, THR);
    const {c, W} = sampleOf(ty.kd), wm = new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.8, transparent: true, opacity: 0.55, depthWrite: false}), em = new THREE.LineBasicMaterial({color: 0x6B5A3A, transparent: true, opacity: 0.55});
    W.forEach(b => { const g = new THREE.BoxGeometry((b[1] - b[0]) / 1000, (b[3] - b[2]) / 1000, (b[5] - b[4]) / 1000); g.translate((b[0] + b[1]) / 2000, (b[2] + b[3]) / 2000, (b[4] + b[5]) / 2000);
      if (c.kd === 'zv' && b === W[1]) { g.rotateY(-0.5); } const me = new THREE.Mesh(g, wm); me.renderOrder = 2; sc.add(me); sc.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), em)); });
    const mats = {}; typeShapes(ty, c, L, true).forEach(o => { if (/^mark/.test(o.m)) return; const m = mats[o.m] || (mats[o.m] = (MAT[o.m] || MAT.zinc)()); const me = new THREE.Mesh(o.g, m); me.renderOrder = 1; sc.add(me); });
    const cam = new THREE.PerspectiveCamera(30, 150 / 104, 0.01, 20); cam.up.set(0, 0, 1); cam.position.set(c.kd === 'vv' ? -0.55 : -0.33, -0.7, c.kd === 'vv' ? 0.6 : 0.34); cam.lookAt(c.kd === 'vv' ? -0.08 : 0, 0, c.kd === 'vv' ? 0.2 : 0.035);
    THR.setClearColor(0x000000, 0); THR.render(sc, cam); const url = THR.domElement.toDataURL('image/png');
    sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); wm.dispose(); em.dispose();
    THC.set(key, url); return url;
  } catch (e) { THC.set(key, ''); return ''; }
}

// ------------------------------------------------------------------ KARTA PROSTRIEDKU (používateľ 30. 11.): presné prostriedky podľa výrobcu – obrázok, tvar v 3D a výkres
// z tých istých rozmerov (zhodné), a všeobecné (vlastné) – kreslené parametricky z rozmerov, ktoré zadáš
const PIC = new Map(); let PIR = null;
export function pieceImg(pr, L, w = 360, h = 260) { const k = JSON.stringify(pr) + '|' + w + 'x' + h, k0 = k; if (PIC.has(k)) return PIC.get(k);
  try { if (!PIR) { PIR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); PIR.setPixelRatio(2); } PIR.setSize(w, h, false);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.5); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, PIR);
    const o = {hi: 1}; if (pr.k === 'uhol' || pr.k === 'spojka') o.kl = 0; const mats = {}, bb = new THREE.Box3();
    const rod = w <= 140 && ROD_KINDS.has(pr.k);      // malý náhľad tyčového kusu (skrutka, kotva…): naležato cez celú šírku, hlava natočená k divákovi – rozoznateľné aj v zozname
    pieceShape(pr, o, L).forEach(q => { if (/^mark|^edge/.test(q.m)) { if (q.m === 'edge') return; } const m = mats[q.m] || (mats[q.m] = (MAT[q.m] || MAT.zinc)()); const g = q.g.clone().scale(0.001, 0.001, 0.001); if (rod) { g.rotateY(Math.PI / 2); g.rotateY(-0.5); g.rotateZ(0.18); } const me = new THREE.Mesh(g, m); sc.add(me); g.computeBoundingBox(); bb.union(g.boundingBox); });
    if (rod) { const c = bb.getCenter(new THREE.Vector3()), S = bb.getSize(new THREE.Vector3()), k = Math.max(S.x / w, S.y / h) * 1.08, cam = new THREE.OrthographicCamera(-w / 2 * k, w / 2 * k, h / 2 * k, -h / 2 * k, -10, 10); cam.position.set(c.x, c.y, c.z + 2); cam.lookAt(c);
      PIR.setClearColor(0xffffff, 0); PIR.render(sc, cam); const url = PIR.domElement.toDataURL('image/png'); sc.traverse(x => { if (x.geometry) x.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); PIC.set(k0, url); return url; }
    const c = bb.getCenter(new THREE.Vector3()), R = Math.max(0.01, bb.getSize(new THREE.Vector3()).length() * 0.62), cam = new THREE.PerspectiveCamera(26, w / h, 0.0005, 5); cam.up.set(0, 1, 0);
    const d = R / Math.tan(13 * Math.PI / 180); cam.position.set(c.x + d * 0.55, c.y + d * 0.45, c.z - d * 0.7); cam.lookAt(c);
    PIR.setClearColor(0xffffff, 0); PIR.render(sc, cam); const url = PIR.domElement.toDataURL('image/png'); sc.traverse(x => { if (x.geometry) x.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); PIC.set(k, url); return url;
  } catch (e) { PIC.set(k, ''); return ''; } }
// technický výkres prostriedku (SVG, mm) – rovnaké rozmery ako 3D
export function pieceSvg(pr) { const fm = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK'), L = [], T = [], ink = '#1F2328', dimc = '#1F5FA8', fs = 3.2;
  const dimH = (x1, x2, y, t) => `<g stroke="${dimc}" stroke-width="0.25"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y - 1.5}" x2="${x1}" y2="${y + 1.5}"/><line x1="${x2}" y1="${y - 1.5}" x2="${x2}" y2="${y + 1.5}"/></g><text x="${(x1 + x2) / 2}" y="${y - 1}" font-size="${fs}" fill="${dimc}" text-anchor="middle">${t}</text>`;
  const dimV = (y1, y2, x, t) => `<g stroke="${dimc}" stroke-width="0.25"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x - 1.5}" y1="${y1}" x2="${x + 1.5}" y2="${y1}"/><line x1="${x - 1.5}" y1="${y2}" x2="${x + 1.5}" y2="${y2}"/></g><text x="${x - 1.2}" y="${(y1 + y2) / 2}" font-size="${fs}" fill="${dimc}" text-anchor="middle" transform="rotate(-90 ${x - 1.2} ${(y1 + y2) / 2})">${t}</text>`;
  let W0 = 120, H0 = 90;
  if (pr.k === 'uhol') { const a = pr.a || 70, b = pr.b || 70, w = pr.w || 55, t = pr.t || 2, kp = isKPL4(pr), H = kp ? KPL4_HOLES : [[-w * 0.3, a * 0.7, 5], [w * 0.3, a * 0.7, 5], [-w * 0.3, a * 0.4, 5], [w * 0.3, a * 0.4, 5]], c5 = kp ? 5 : 0;
    // pohľad na rameno (šírka w × výška a) s otvormi + bočný profil L
    const ox = 14, oy = 12, P = [[-w / 2, 0], [w / 2, 0], [w / 2, a - c5], [w / 2 - c5, a], [-w / 2 + c5, a], [-w / 2, a - c5]].map(([x, y]) => `${ox + w / 2 + x},${oy + a - y}`).join(' ');
    L.push(`<polygon points="${P}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`); H.forEach(([x, y, d]) => L.push(`<circle cx="${ox + w / 2 + x}" cy="${oy + a - y}" r="${d / 2}" fill="#fff" stroke="${ink}" stroke-width="0.3"/>`));
    if (kp) L.push(`<path d="M${ox + w / 2 - 10},${oy + a} Q${ox + w / 2},${oy + a - 26} ${ox + w / 2 + 10},${oy + a}" fill="none" stroke="${ink}" stroke-width="0.25" stroke-dasharray="1 0.8"/>`);
    L.push(dimH(ox, ox + w, oy + a + 7, fm(w)), dimV(oy, oy + a, ox - 5, fm(a)));
    const px = ox + w + 22, py = oy, R = 2; L.push(`<path d="M${px},${py} L${px},${py + a - R - t} Q${px},${py + a} ${px + R + t},${py + a} L${px + b},${py + a} L${px + b},${py + a - t} L${px + R + t},${py + a - t} Q${px + t},${py + a - t} ${px + t},${py + a - R - t} L${px + t},${py} Z" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    L.push(dimH(px, px + b, py + a + 7, fm(b)), `<text x="${px + t + 2}" y="${py + 6}" font-size="${fs}" fill="${dimc}">t = ${fm(t)}</text>`);
    T.push(['a × b × w × t', `${fm(a)} × ${fm(b)} × ${fm(w)} × ${fm(t)}`]); if (kp) T.push(['otvory / rameno', '10× Ø5 + 1× Ø11'], ['klince (ETA)', 'ANCHOR Ø4 × 50, 8 / rameno']); W0 = px + b + 10; H0 = oy + a + 14; }
  else if (['kotva', 'tht', 'skr', 'klin', 'tyc'].includes(pr.k)) { const d = pr.d || 8, l = pr.l || 100, s = Math.min(1, 150 / l), ox = 10, oy = 22, r = d / 2 * s * 1.6;
    const Lg = pr.k === 'kotva' && pr.pbk ? Math.min(l - ({6: 25, 8: 38, 10: 55, 12: 67, 16: 85}[d] || 6.4 * d - 10), 100) : pr.k === 'tht' ? Math.min(l * 0.6, Math.max(50, l * 0.45)) : pr.k === 'klin' ? l * 0.55 : l;
    const X = v => ox + v * s; L.push(`<rect x="${X(0)}" y="${oy - r}" width="${l * s}" height="${2 * r}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    for (let x = 0; x < Lg; x += Math.max(1.2, d * 0.18) / s * s * 2.2) L.push(`<line x1="${X(x)}" y1="${oy - r}" x2="${X(x) + 1}" y2="${oy + r}" stroke="${ink}" stroke-width="0.15"/>`);
    if (pr.k === 'tht') L.push(`<rect x="${X(0) - 2}" y="${oy - r * 2.4}" width="2" height="${r * 4.8}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    if (pr.k === 'klin') L.push(`<rect x="${X(0) - 1}" y="${oy - r * 2.1}" width="1" height="${r * 4.2}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    if (pr.k === 'kotva' && pr.pbk) L.push(`<rect x="${X(l) - 1.95 * d * s}" y="${oy - r - 0.6}" width="${1.9 * d * s}" height="${2 * r + 1.2}" fill="none" stroke="${ink}" stroke-width="0.3" stroke-dasharray="1 0.6"/>`);
    L.push(dimH(X(0), X(l), oy + r + 9, 'L = ' + fm(l)), Lg < l ? dimH(X(0), X(Lg), oy - r - 6, 'Lg = ' + fm(Lg)) : '', `<text x="${X(l) + 3}" y="${oy + 1}" font-size="${fs}" fill="${dimc}">Ø${fm(d)}</text>`);
    T.push(['Ø × L', `${fm(d)} × ${fm(l)}`]); if (pr.k === 'kotva' && pr.pbk) T.push(['hĺbka v betóne (ETA)', `${({6: 35, 8: 48, 10: 65, 12: 77, 16: 95}[d] || '')} mm`], ['vrták', `Ø${d}`], ['uťahovací moment', `${({6: 7.5, 8: 15, 10: 30, 12: 50, 16: 100}[d] || '')} Nm`]); W0 = X(l) + 20; H0 = oy + r + 16; }
  else if (pr.k === 'pod') { const D = pr.w || (pr.d || 12) * 3, d = (pr.d || 12) + 1.5, t = pr.t || 2, cx = 10 + D / 2, cy = 10 + D / 2;
    L.push(`<circle cx="${cx}" cy="${cy}" r="${D / 2}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/><circle cx="${cx}" cy="${cy}" r="${d / 2}" fill="#fff" stroke="${ink}" stroke-width="0.3"/>`, dimH(10, 10 + D, 10 + D + 7, 'Ø' + fm(D)), `<rect x="${20 + D}" y="${cy - D / 2}" width="${t}" height="${D}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`, `<text x="${24 + D + t}" y="${cy}" font-size="${fs}" fill="${dimc}">t = ${fm(t)}</text>`);
    T.push(['Ø D / d / t', `${fm(D)} / ${fm(d)} / ${fm(t)}`]); W0 = 40 + D + t; H0 = 22 + D; }
  else T.push(['rozmery', ['d', 'l', 'a', 'b', 'w', 'h', 't'].filter(k => pr[k] != null).map(k => k + ' ' + fm(+pr[k])).join(', ') || '–']);
  return {svg: L.length ? `<svg viewBox="0 0 ${W0.toFixed(0)} ${H0.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="Geist,Arial,sans-serif">${L.join('')}</svg>` : '', rows: T}; }
const PTQ = []; let PTQt = 0;
const VEC_K = new Set(['tht', 'klin', 'skr', 'kotva', 'tyc', 'hmoz']);
function vecThumb(p, L) {      /* spojovací prostriedok ako vektor v jednej mierke pre celý druh – dĺžka a hrúbka sa dajú porovnať na prvý pohľad */
  const G = Object.values(L.pr || {}).filter(q => q.k === p.k), lm = Math.max(1, ...G.map(q => +q.l || 0)), dm = Math.max(1, ...G.map(q => +q.d || 0)), d = +p.d || dm * 0.6, l = +p.l || lm * 0.6;
  const x0 = 12, len = Math.max(10, 78 * l / lm), th = 1.5 + 6 * Math.pow(d / dm, 2), cy = 20, col = p.k === 'tht' ? '#E7C76B' : p.k === 'klin' ? '#C9CED6' : p.k === 'hmoz' ? '#9AA3AD' : '#B9C0C8', dk = p.k === 'tht' ? '#9C7F2E' : '#6E7680';
  let o = '', head = '', thr = 0, tip = p.k === 'tht' || p.k === 'klin';
  if (p.k === 'tht') { head = `<rect x="${x0 - 2.6}" y="${cy - th * 1.25}" width="3" height="${th * 2.5}" rx="1.2" fill="${col}" stroke="${dk}" stroke-width=".7"/>`; thr = 0.55; }
  else if (p.k === 'klin') head = `<rect x="${x0 - 1.8}" y="${cy - th * 1.1}" width="2" height="${th * 2.2}" rx=".8" fill="${col}" stroke="${dk}" stroke-width=".6"/>`;
  else if (p.k === 'skr') { head = `<rect x="${x0 - th * 0.9}" y="${cy - th * 0.95}" width="${th * 0.9}" height="${th * 1.9}" rx=".6" fill="${col}" stroke="${dk}" stroke-width=".7"/>`; thr = 0.35; }
  else if (p.k === 'kotva') { head = `<rect x="${x0 - th * 0.8}" y="${cy - th * 0.9}" width="${th * 0.8}" height="${th * 1.8}" rx=".6" fill="${col}" stroke="${dk}" stroke-width=".7"/><rect x="${x0 + len * 0.35}" y="${cy - th * 0.68}" width="${len * 0.6}" height="${th * 1.36}" rx="1" fill="#8E969F" stroke="${dk}" stroke-width=".6"/>`; thr = 0.3; }
  else if (p.k === 'tyc') thr = 1;
  o += `<rect x="${x0}" y="${cy - th / 2}" width="${len - (tip ? th * 0.9 : 0)}" height="${th}" fill="${col}" stroke="${dk}" stroke-width=".7"/>`;
  if (tip) o += `<path d="M${x0 + len - th * 0.9 - 0.3} ${cy - th / 2}L${x0 + len} ${cy}L${x0 + len - th * 0.9 - 0.3} ${cy + th / 2}z" fill="${col}" stroke="${dk}" stroke-width=".7" stroke-linejoin="round"/>`;
  if (thr) { const a = x0 + len * (1 - thr), b = x0 + len - (tip ? th : 0), st = Math.max(1.6, th * 0.45); for (let x = a; x < b; x += st) o += `<path d="M${x.toFixed(1)} ${(cy + th / 2).toFixed(1)}l${(st * 0.7).toFixed(1)} ${(-th).toFixed(1)}" stroke="${dk}" stroke-width=".55"/>`; }
  return `<svg class="pth vec" viewBox="0 0 96 40" width="96" height="40">${o}${head}</svg>`; }
export function pieceThumb(p, L) { if (VEC_K.has(p.k) && (p.d || p.l)) return vecThumb(p, L); const k = JSON.stringify(p) + '|96x56'; if (PIC.has(k)) { const u = PIC.get(k); return u ? `<img class="pth" src="${u}" alt="">` : '<i class="pth"></i>'; } if (!PTQ.some(q => q.k === k)) PTQ.push({k, p, L}); if (!PTQt) PTQt = setTimeout(ptRun, 60); return `<img class="pth" data-ptk="${esc(k)}" alt="">`; }
function ptRun() { PTQt = 0; const t0 = performance.now(); while (PTQ.length && performance.now() - t0 < 40) { const q = PTQ.shift(), u = pieceImg(q.p, q.L, 96, 56); document.querySelectorAll('img[data-ptk]').forEach(im => { if (im.dataset.ptk === q.k && u) { im.src = u; im.removeAttribute('data-ptk'); } }); } if (PTQ.length) PTQt = setTimeout(ptRun, 30); }
export const prVyr = p => p && (p.vyr || (isKPL4(p) || p.pbk ? 'DOMAX' : '')) || '';

// výkres detailu (A4): veľký obrázok detailu na vzorovom uzle – 3D, bok, čelo, zhora; drevo priesvitné, prostriedky plné
let DIR = null;
export function detailImg(ty, L, kd, view, w, h, jpg) {
  try {
    if (!DIR) { DIR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); }
    DIR.setPixelRatio(jpg ? 1.25 : 2); DIR.setSize(w, h, false);      /* montáž: 700 px na šírku stačí na tlač karty */
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.4); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, DIR);
    const {c, W} = sampleOf(kd || ty.kd), wm = new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.8, transparent: true, opacity: 0.42, depthWrite: false}), em = new THREE.LineBasicMaterial({color: 0x5A4A2E, transparent: true, opacity: 0.8});
    const bb = new THREE.Box3();
    W.forEach(b => { const g = new THREE.BoxGeometry((b[1] - b[0]) / 1000, (b[3] - b[2]) / 1000, (b[5] - b[4]) / 1000); g.translate((b[0] + b[1]) / 2000, (b[2] + b[3]) / 2000, (b[4] + b[5]) / 2000);
      if (c.kd === 'zv' && b === W[1]) { g.rotateY(-0.5); } const me = new THREE.Mesh(g, wm); me.renderOrder = 2; sc.add(me); sc.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), em)); g.computeBoundingBox(); bb.union(g.boundingBox); });
    const mats = {}, pb = new THREE.Box3(); typeShapes(ty, c, L, true).forEach(o => { if (/^mark/.test(o.m)) return; const m = mats[o.m] || (mats[o.m] = (MAT[o.m] || MAT.zinc)()); const me = new THREE.Mesh(o.g, m); me.renderOrder = 1; sc.add(me); o.g.computeBoundingBox(); pb.union(o.g.boundingBox); });
    const ctr = (pb.isEmpty() ? bb : pb).getCenter(new THREE.Vector3()), R0 = Math.max(0.18, (pb.isEmpty() ? bb : pb).getSize(new THREE.Vector3()).length() * 0.9);
    let cam;
    if (view === '3d') { cam = new THREE.PerspectiveCamera(28, w / h, 0.01, 20); cam.up.set(0, 0, 1); const d = R0 * 2.6; cam.position.set(ctr.x - d * 0.55, ctr.y - d * 0.75, ctr.z + d * 0.5); cam.lookAt(ctr); }
    else { const a = w / h, s = R0 * 0.75; cam = new THREE.OrthographicCamera(-s * a, s * a, s, -s, 0.01, 20); const dir = view === 'bok' ? [0, -1, 0] : view === 'celo' ? [-1, 0, 0] : [0, 0, 1]; cam.up.set(...(view === 'zhora' ? [0, 1, 0] : [0, 0, 1])); cam.position.set(ctr.x + dir[0] * 3, ctr.y + dir[1] * 3, ctr.z + dir[2] * 3); cam.lookAt(ctr); }
    DIR.setClearColor(0xffffff, jpg ? 1 : 0); DIR.render(sc, cam); const url = jpg ? DIR.domElement.toDataURL('image/jpeg', 0.9) : DIR.domElement.toDataURL('image/png');      /* JPEG na bielom: niekoľkonásobne rýchlejšie ako PNG (montáž) */
    sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); wm.dispose(); em.dispose();
    return url;
  } catch (e) { return ''; }
}
export function spUsedKd(R, t) { const C = contacts(R), by = Object.fromEntries(C.map(c => [c.key, c])), s = SPS.SP.list.find(x => x.t === t && by[x.key]); return s ? by[s.key].kd : null; }
export function spRezy() { return SPS.SP.rezy || (SPS.SP.rezy = []); }
export function spRezSave() { spSave(); }
export function spSaveStat() { spSave(); }
// ------------------------------------------------------------------ 3D VRSTVA SPOJOV
const SYMTX = new Map();
export function spLayer3d(ctx) {
  const {R, G, cam, dom, need} = ctx, C = contacts(R), byKey = Object.fromEntries(C.map(c => [c.key, c])); const SIT = situacie(R, C);
  // ROVNAKÉ ULOŽENIE DVAKRÁT: väzník na rohu pomúrnice má dve miesta ul (jedno na každej pomúrnici, tá istá poloha) – rovnaký detail len raz,
  // inak 2× D02 = 4 uholníky, dva vedľa seba na jednom líci (1. 12.). Pri načítaní sa duplicita odstráni.
  { const keep = [], seen = []; let n = 0; (SPS.SP.list || []).forEach(sp => { const c = sp.t && byKey[sp.key]; if (c && c.kd === 'ul' && seen.some(o => o.t === sp.t && o.k === c.k && Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1]) < 250)) { n++; return; } if (c) seen.push({t: sp.t, k: c.k, at: c.at}); keep.push(sp); });
    if (n) { SPS.SP.list = keep; SPS.dedup = (SPS.dedup || 0) + n; } }
  const grp = new THREE.Group(); G.add(grp); const ghost = new THREE.Group(); G.add(ghost); const hov = new THREE.Group(); G.add(hov); const anaG = new THREE.Group(); G.add(anaG); [grp, ghost, hov, anaG].forEach(o => { o.userData.spl = 1; });      /* spl = vrstva spojov / statiky – pri statike sa skrýva len model */
  let pickSp = [];
  // plochy na kladenie: prúty väzníkov (každý zvlášť), pomúrnice, zavetrenie – neviditeľné telesá s presnými stenami
  const pickEl = [], pm = new THREE.MeshBasicMaterial({visible: false, side: THREE.DoubleSide}), W = (S, v) => { const w = toWorld(S, v); return [w[0] / 1000, w[1] / 1000, w[2] / 1000]; };
  R.sol.forEach((S, k) => S.members.forEach((m, mi) => { const g = solidGeo(m, S, W, 0), me = new THREE.Mesh(g, pm); me.userData.el = {t: 'm', k, mi}; pickEl.push(me); }));
  const boxMesh = (F, el) => { const g = new THREE.BoxGeometry((F.B[0][1] - F.B[0][0]) / 1000, (F.B[1][1] - F.B[1][0]) / 1000, (F.B[2][1] - F.B[2][0]) / 1000), c = F.w([(F.B[0][0] + F.B[0][1]) / 2, (F.B[1][0] + F.B[1][1]) / 2, (F.B[2][0] + F.B[2][1]) / 2]);
    const mx = new THREE.Matrix4().makeBasis(new THREE.Vector3(...F.U), new THREE.Vector3(...F.V), new THREE.Vector3(...F.N)); mx.setPosition(c[0] / 1000, c[1] / 1000, c[2] / 1000); g.applyMatrix4(mx); const me = new THREE.Mesh(g, pm); me.userData.el = el; pickEl.push(me); };
  // pomúrnica na výber a kontrolu dosadnutia = skutočný štvoruholník (šikmé konce na rohoch), nie obdĺžnik z osi – obdĺžnik presahoval roh a uholníky „sedeli“ vo vzduchu (1. 12.)
  const quadMesh = (Q, z0, z1, el) => { const v = [], ix = []; Q.forEach(p => v.push(p[0] / 1000, p[1] / 1000, z0 / 1000)); Q.forEach(p => v.push(p[0] / 1000, p[1] / 1000, z1 / 1000));
    [[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6]].forEach(t => ix.push(...t)); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; ix.push(i, j, 4 + j, i, 4 + j, 4 + i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); const me = new THREE.Mesh(g, pm); me.userData.el = el; pickEl.push(me); };
  platesOf(R).forEach(p => { if (p.quad) { p.pieces.forEach(q => quadMesh(q.quad, p.top - (p.ph || 45), p.top, {t: 'p', i: p.i})); return; } const F = elFrame(R, {t: 'p', i: p.i}); if (F) boxMesh(F, {t: 'p', i: p.i}); });
  // KROKVA NA VÄZNÍKU – strana spojky musí byť voľná: ak je pri boku krokvy iný prvok (napr. námetok tesne vedľa), plech by bol medzi dvoma prvkami → druhá strana (1. 12.)
  { const rcK = new THREE.Raycaster(), insideW = P => { rcK.set(new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcK.far = 5; const cnt = {}; rcK.intersectObjects(pickEl, false).forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
    C.filter(c => c.kd === 'kv').forEach(c => { const Fk = elFrame(R, {t: 'm', k: c.k, mi: 0}); if (!Fk) return; const Yk = norm(cross([0, 0, 1], c.X));
      const free = sK => { const kOut = mul(Fk.N, Math.sign(dot(Fk.N, Yk)) * sK || 1), lk = Fk.loc(c.at); lk[2] = dot(kOut, Fk.N) > 0 ? Fk.B[2][1] : Fk.B[2][0]; const E0 = Fk.w(lk); E0[2] = c.at[2]; return [40, 90, 140].every(h => !insideW(add(add(E0, mul(kOut, 8)), [0, 0, h]))); };
      const want = c.lr === 'L' ? 1 : -1; c.lrFree = [free(want), free(-want)]; if (!c.lrFree[0] && c.lrFree[1]) { c.lrBlocked = c.lr; c.lr = c.lr === 'L' ? 'P' : 'L'; } }); }
  (R.pmr.layout.braces || []).forEach((q, i) => { if (q.del) return; const F = elFrame(R, {t: 'b', i}); if (F && F.B[0][1] - F.B[0][0] >= 100) boxMesh(F, {t: 'b', i}); });
  pickEl.forEach(m => m.updateMatrixWorld(true));
  const L = () => lib();
  // veľkosť symbolov podľa vzdialenosti (používateľ 30. 11.): z diaľky malé, bližšie väčšie, pri samotnom spoji zmiznú (vidno skutočné kusy) → nezakrývajú
  const symUpd = () => { let ch = false; const cp = cam.position; grp.children.forEach(o => { if (!o.isSprite || !o.userData.sym) return; const d = o.position.distanceTo(cp), base = d > 25 ? 0.0095 : d > 12 ? 0.0095 + (25 - d) / 13 * 0.0035 : d > 4 ? 0.013 + (12 - d) / 8 * 0.005 : 0.018, kk = base * (o.userData.k0 || 1), op = d < 0.9 ? 0 : d < 1.6 ? (d - 0.9) / 0.7 : 1;
      if (Math.abs(o.scale.x - kk) > 1e-4 || Math.abs(o.material.opacity - op) > 0.01) { o.scale.set(kk, kk, 1); o.material.opacity = op; ch = true;       } }); if (ch) need(); };
  if (ctx.onPost) ctx.onPost(symUpd);
  const clear = g => g.children.slice().forEach(o => { g.remove(o); if (o.isGroup) { clear(o); return; } if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.material && !(o.material.userData && o.material.userData.shared)) o.material.dispose(); });
  // pamäť hotových (zlúčených) tvarov spojov: pri prekreslení sa nepočítajú znova, len sa použijú (kľúč = záznam spoja + detail + knižnica)
  const GCACHE = new Map(), LIBID = new WeakMap(); let libN = 0; const libId = Lb => { if (!LIBID.has(Lb)) LIBID.set(Lb, ++libN); return LIBID.get(Lb); };
  const addCached = (e, id) => addMerged(e, id, false, true);
  const isSel = id => SPS.sel === id || SPS.msel.includes(id);
  const FAINT = () => new THREE.MeshStandardMaterial({color: 0x9aa3ab, transparent: true, opacity: 0.12, depthWrite: false});
  // zdieľané materiály (nový materiál na každý kus = zbytočná práca grafiky pri každom prekreslení)
  const SMAT = {}, smat = m => { if (!SMAT[m]) { SMAT[m] = m === 'faint' ? FAINT() : m === 'edge' ? new THREE.LineBasicMaterial({color: 0x39424A, transparent: true, opacity: 0.6}) : m === 'edgeS' ? new THREE.LineBasicMaterial({color: 0x6A2C00, transparent: true, opacity: 0.6}) : (MAT[m] || MAT.zinc)(); SMAT[m].userData.shared = 1; } return SMAT[m]; };
  // zlúčenie kusov spoja podľa materiálu (bez pridania do scény) – používa prekreslenie aj príprava detailov vopred
  const mergeShapes = (shapes, sel, fa) => { const by = {}, EG = [], out = {parts: [], edge: null}; shapes.forEach(o => { if (o.m === 'edge') { if (!fa) EG.push(o.g); return; } const mk = /^mark/.test(o.m); if (mk && (sel || fa)) return; const k = sel ? 'hl' : fa ? 'faint' : o.m; (by[k] = by[k] || []).push(o.g); });
    Object.entries(by).forEach(([m, gs]) => { gs.forEach(x => { ['uv', 'uv1', 'uv2'].forEach(a => { if (x.attributes[a] && !(a === 'uv' && m.startsWith('mark'))) x.deleteAttribute(a); }); if (!x.index) x.setIndex([...Array(x.attributes.position.count).keys()]); }); const g = mergeGeometries(gs, false); gs.forEach(x => x.dispose()); if (g) out.parts.push({m, g}); });
    if (EG.length) { EG.forEach(x => { ['normal', 'uv'].forEach(a => { if (x.attributes[a]) x.deleteAttribute(a); }); }); out.edge = mergeGeometries(EG.map(x => x.index ? x.toNonIndexed() : x), false); } return out; };
  /* 14. 12. používateľ: v zobrazení Spojovací má kovanie farbu svojho detailu (ako symbol v zozname) – nájdeš, čo kde je */
  let CURCOL = null; const CMAT = {}, colMat = c => CMAT[c] || (CMAT[c] = new THREE.MeshStandardMaterial({color: new THREE.Color(c).offsetHSL(0, 0.1, 0.12), emissive: new THREE.Color(c).offsetHSL(0, 0.1, 0.05).multiplyScalar(0.45),      /* jasnejšie a jemne svieti – vynikne na svetlom aj tmavom */ roughness: 0.45, metalness: 0.15, depthTest: false, transparent: true})), METK = new Set(['zinc', 'steel', 'nail', 'yz', 'brass', 'chem']);
  const addMerged = (M, id, sel, keep) => { M.parts.forEach(({m, g}) => { const me = new THREE.Mesh(g, CURCOL && METK.has(m) ? colMat(CURCOL) : smat(m)); me.userData.spid = id; if (spView() === 'pri' && !SPS.mod && METK.has(m)) me.renderOrder = 10; if (keep) me.userData.keep = 1; grp.add(me); pickSp.push(me); });
    if (M.edge) { const eg = new THREE.LineSegments(M.edge, smat(sel ? 'edgeS' : 'edge')); eg.raycast = () => {}; eg.renderOrder = 2; eg.userData.spid = id; if (keep) eg.userData.keep = 1; grp.add(eg); } };
  const addShapes = (shapes, id, sel, ck) => { const fa = !sel && FOC && !FOC.has(id), M = mergeShapes(shapes, sel, fa), cache = ck && !sel; addMerged(M, id, sel, cache); if (cache) { if (GCACHE.size > 3000) GCACHE.clear(); GCACHE.set(ck, M); } };
  // spoj ako symbol (ako na montážnom pôdoryse): stále rovnako veľký na obrazovke, nad miestom spoja; skutočné kusy len pri vybratom spoji alebo s voľbou „3D detail“
  const symTex = (ty, col) => { const k = (ty ? ty.id : '?') + '|' + col + '|' + JSON.stringify(ty && ty.sym || 0); if (SYMTX.has(k)) return SYMTX.get(k);
    const cv = document.createElement('canvas'); cv.width = cv.height = 96; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; SYMTX.set(k, t);
    const im = new Image(); im.onload = () => { const g = cv.getContext('2d'); g.clearRect(0, 0, 96, 96); g.fillStyle = 'rgba(255,255,255,.0)'; g.drawImage(im, 0, 0, 96, 96); t.needsUpdate = true; need(); };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-12 -12 24 24"><circle r="10.5" fill="#fff" fill-opacity=".6"/>${symSvgT(ty, 0, 0, 7.5, col || null)}</svg>`); return t; };
  // symbol spoja námetku: na osi námetku v pevnej vzdialenosti od OSI hostiteľa (nárožáka) – rohové dvojice sú tak zhora súmerné (používateľ 30. 11.)
  const vvSymP = c => { const H = R.sol[+c.key.split(':')[3]], z = c.at[2] + (c.hB || 120); let t = 0;
    if (H && H.P0 && H.u) { const ux = H.u[0], uy = H.u[1], dx = -c.X[0], dy = -c.X[1], den = dx * uy - dy * ux; if (Math.abs(den) > 1e-3) { const rx = H.P0[0] - c.at[0], ry = H.P0[1] - c.at[1]; t = (rx * uy - ry * ux) / den; } }
    // len rohová dvojica sa meria od osi hostiteľa (súmernosť); ostatné 230 mm od konca námetku. Vždy 150–400 mm od miesta spoja – nikdy „mimo spoja“ (1. 12.)
    let d = vvPartner(c) && Math.abs(t) < 400 ? t + SPP.sym.vvFromHostAxis : SPP.sym.vvFromEnd; d = Math.max(SPP.sym.vvMin, Math.min(SPP.sym.vvMax, d)); return [c.at[0] - c.X[0] * d, c.at[1] - c.X[1] * d, z]; };
  const addSym = (ty, c, id, sel, n, ckey) => { const m = new THREE.SpriteMaterial({map: symTex(ty, sel ? '#B8475E' : ''), depthTest: false, transparent: true, sizeAttenuation: false}); const sp = new THREE.Sprite(m);
    const cE = c.kd === 'vv' && byKey[c.key] && (byKey[c.key].earP || []).length && /^vv\|(pn|nk)$/.test(KIND(c)) ? byKey[c.key].earP : null;      /* symbol tam, kde sú skrutky cez uško (2. 12.) */
    const ce = cE ? [0, 1, 2].map(i => cE.reduce((a, e) => a + e.P[i], 0) / cE.length + (i === 2 ? 120 : 0)) : c.kd === 'zw' ? c.at : c.kd === 'vv' ? vvSymP(c) : ty && ty.it ? typeCenter(ty, c, L()) : c.at;      /* vv: symbol vždy na námetku 230 mm od konca nad spodným pásom – rovnako pri všetkých (používateľ 30. 11.: „symboly všeliako osadené“) */
    const up = !cE && c.kd === 'vv' && byKey[c.key] && byKey[c.key].zT != null && ty && htOf(ty) === 'h' ? byKey[c.key].zT - (c.at[2] || 0) : 0;      /* spoj len pri hornom páse (krokvová spojka E03, 2× THT hore): symbol pri hornom páse, nie dole (3. 12., 25ZK055) */
    const z = (c.kd === 'ul' ? (c.at[2] || 0) + 150 : (ce[2] != null ? ce[2] : (c.at[2] || 0)) + 85) + (up ? up : (n || 0) * 90);      /* na pomúrnici všetky symboly v rovnakej výške nad pomúrnicou (používateľ 30. 11.) */ sp.position.set(ce[0] / 1000, ce[1] / 1000, z / 1000); sp.userData.k0 = sel ? 1.6 : 1; sp.scale.set(.022, .022, 1); sp.renderOrder = 10; sp.userData.spid = id; sp.userData.sym = 1; /* tesne nad svojím spojom (nie pri susednom) */ if (ckey) { sp.userData.ckey = ckey; sp.userData.k0 = 0.7; } grp.add(sp); pickSp.push(sp); };
  const EMPTY = {id: '?', g: 'I', sym: {shape: 'dia', fill: 'line', mark: '', col: '#9AA3AB'}};
  const nearMod = P => { const M = SPS.mod; return !!M && Math.abs(P[0] - M.P[0]) < 950 && Math.abs(P[1] - M.P[1]) < 950 && Math.abs(P[2] - M.P[2]) < 1300; };
  // vybraté drevené prvky (spájajú sa) – nepriehľadné, ostatné drevo v modelári priesvitné
  const wsg = new THREE.Group(); G.add(wsg); wsg.userData.spl = 1; const WOODM = () => new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1});
  const HLM = () => new THREE.MeshStandardMaterial({color: 0x8DB4E2, emissive: 0x0A2A5A, roughness: 0.6, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1});
  // ZAOSTRENIE (používateľ: „vyselektujem detail – čo nesúvisí, veľmi slabo; čo súvisí, dobre rozoznateľné“): prvky, ktoré vybraný detail / uzol / prvok spája
  function focusEls() { if (SPS.mod || SPS.P || SPS.T) return null; const out = [], push = e => { if (e && !out.some(x => JSON.stringify(x) === JSON.stringify(e))) out.push(e); };
    const ofC = c => { if (!c) return; cMembers(c).forEach(([k, mi]) => { if (mi != null) push({t: 'm', k, mi}); }); const p = c.key.split(':'); if (c.kd === 'ul') push({t: 'p', i: +p[2]}); if (c.kd === 'zv') push({t: 'b', i: +p[1]}); };
    const sel = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel);
    if (sel && sel.t) ofC(byKey[sel.key]); else if (sel && sel.pr) { push(sel.el); if (sel.nd) push(sel.nd); }
    else if (SPS.msel.length) SPS.msel.forEach(id => { const x = SPS.SP.list.find(y => y.id === id); if (!x) return; if (x.t) ofC(byKey[x.key]); else { push(x.el); if (x.nd) push(x.nd); } });
    else if (SPS.node) ofC(byKey[SPS.node]); else if (SPS.elSel) { push(SPS.elSel); elContacts(SPS.elSel).forEach(ofC); }
    return out.length ? out : null; }
  let FOCUS = false, ANAON = false; SPS._anaRe = () => { if (ANAON && ctx.anaHide) ctx.anaHide(true); };
  // MODELÁR: drevo uzla ako v LNS Model – polopriehľadné drevo s hranami (spájané prvky modré hrany), kovanie cez neho vidno
  const WOODT = () => spView() === 'plne' ? new THREE.MeshStandardMaterial({color: 0xD9BC86, roughness: 0.8, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1}) : new THREE.MeshStandardMaterial({color: 0xD9BC86, roughness: 0.8, transparent: true, opacity: spView() === 'kon' ? 0.28 : 0.42, depthWrite: false, side: THREE.DoubleSide});
  /* 14. 12. používateľ: ANALYTICKÝ MODEL (statika, zatiaľ len zobrazenie) – prvok ako osi prútov (z exportu IFC), uzly a podpery; model ostáva, vybraný prvok sa ukáže analyticky */
  /* 14. 12. používateľ: ANALYTICKÝ MODEL ako v SCIA – prúty = tenké čiary s rovnakou hrúbkou na obrazovke (pásy hrubšie), uzly = body, podpery = ihlan s podložkou, popisy N1… / B1… (voľba).
     Uzol: koniec osi prúta sa po vlastnej osi predĺži / skráti na os prúta, ktorého sa dotýka (pás len na pás); konce bližšie ako 60 mm = jeden uzol, ležiaci na osi pásu. Spojovací materiál sa nekreslí. */
  /* 14. 12. používateľ: mierky – veľkosť uzla, podpery, popisov a vykreslených vnútorných síl (zatiaľ bez výpočtu) si nastaví sám; pamätá sa v prehliadači */
  const anaSc = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('lnsm_ana_sc') || '{}'); } catch (e) { /* nič */ } return Object.assign({n: 1, b: 1, p: 1, t: 1, f: 1, z: 1}, o); };
  const ANA = {pas: 0x7FB4FF, vyp: 0xAEB8C3, uz: 0x15171A, uzF: 0xFFFFFF, po: 0x2E9E5B, tx: '#E8ECF1'};      /* tmavé pozadie statiky */
  let ADOT = null; const anaDot = () => { if (ADOT) return ADOT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fillStyle = '#fff'; x.fill(); ADOT = new THREE.CanvasTexture(c); return ADOT; };
  const TXC = new Map(); const txtSpr = (t, col) => { const kk = t + '|' + col + '|' + anaSc().t; if (TXC.has(kk)) { const o = TXC.get(kk), sp = new THREE.Sprite(o.m); sp.scale.copy(o.s); sp.renderOrder = 9; return sp; } const c = document.createElement('canvas'), x = c.getContext('2d'), f = '600 34px Inter, Segoe UI, Arial'; x.font = f; const w = Math.ceil(x.measureText(t).width) + 18; c.width = w; c.height = 48; x.font = f; x.textBaseline = 'middle';
    x.lineWidth = 8; x.strokeStyle = 'rgba(22,24,27,.9)'; x.lineJoin = 'round'; x.strokeText(t, 9, 25); x.fillStyle = col; x.fillText(t, 9, 25);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), depthTest: false, transparent: true, sizeAttenuation: false})); const h = 0.014 * anaSc().t; sp.scale.set(h * w / 48, h, 1); sp.renderOrder = 9; sp.material.userData.shared = 1; TXC.set(kk, {m: sp.material, s: sp.scale.clone()}); return sp; };
  /* 14. 12. používateľ: „ak sa prepnem do väzníka, už nemám vidieť drevené prvky a textúry – tvar strechy ako v statickom programe“: drevo, steny a pomúrnica sa skryjú,
     celá strecha = analytický model; predvolené Rúrky (svetlosivé prúty, guľky v uzloch – ako ukážka), voľba Čiary; vybraný prvok modro. Geometria uzlov sa počíta raz na zákazku. */
  let ANAD = null, ANAK = '';
  /* 14. 12. používateľ: „daj tie čiary farebne podľa prvkov“ – farba podľa druhu prvku (predpona); bez modrej (výber) a bez oranžovej */
  const anaPre = tm => (String(tm || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase();
  function anaData() { if (ANAD && ANAD.R === R) return ANAD.v; const v = [];
    const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const lineX = (P, d, Q, e) => { const w = sub3(P, Q), a = dot3(d, d), b = dot3(d, e), c = dot3(e, e), dd = dot3(d, w), ee = dot3(e, w), den = a * c - b * b; if (Math.abs(den) < 1e-9) return null; const t = (b * ee - c * dd) / den; return [P[0] + d[0] * t, P[1] + d[1] * t, P[2] + d[2] * t]; };
    const onLine = (p, A, B) => { const d = sub3(B, A), t = dot3(sub3(p, A), d) / (dot3(d, d) || 1); return [A[0] + d[0] * t, A[1] + d[1] * t, A[2] + d[2] * t]; };
    const segD = (p, A, B) => { const d = sub3(B, A), L2 = dot3(d, d) || 1, t = Math.max(0, Math.min(1, dot3(sub3(p, A), d) / L2)); return dist(p, [A[0] + d[0] * t, A[1] + d[1] * t, A[2] + d[2] * t]); };
    const axP = a => a && a.length === 4 ? [[a[0], a[1]], [a[2], a[3]]] : a && a.length === 2 ? a : null;      /* os z IFC: [x0, y0, x1, y1] v rovine prvku */
    R.sol.forEach((S, k) => { if (!S) return;
      const M = (S.members || []).filter(m => axP(m.axis)).map(m => { const q = axP(m.axis), A = toWorld(S, [q[0][0], q[0][1], 0]), B = toWorld(S, [q[1][0], q[1][1], 0]); return {m, A, B, A0: A, B0: B, d: sub3(B, A), pas: /Horn|Doln/.test(m.kind || '') || S.members.length === 1, h: (m.mxq && m.mxq.h) || 120}; });
      /* uzly (14. 12., 3. verzia – „spájanie pri hornom páse nie je dobre“): koniec pásu → priesečník s osou druhého pásu; koniec výplne → kolmý priemet na os najbližšieho pásu (do výšky prierezu);
         potom konce do 150 mm = jeden uzol, ktorý leží na osi pásu (systémové čiary sa stretnú v jednom bode ako v statických programoch) – 150 mm OVERIŤ pri výpočte */
      M.forEach((x, i) => ['A0', 'B0'].forEach((e, ei) => { const key = ei ? 'B' : 'A';
        if (x.pas) { let best = null; M.forEach((y, j) => { if (j === i || !y.pas) return; const dd = segD(x[e], y.A0, y.B0); if (dd > Math.max(x.h, y.h) * 0.75 + 20) return; const X = lineX(x[e], x.d, y.A0, y.d); if (!X || dist(X, x[e]) > Math.max(x.h, y.h) * 1.5 + 50) return; if (!best || dd < best.dd) best = {X, dd}; }); if (best) x[key] = best.X; return; }
        let best = null; M.forEach(y => { if (!y.pas) return; const dd = segD(x[e], y.A0, y.B0); if (dd > y.h * 0.75 + 40) return; if (!best || dd < best.dd) best = {y, dd}; }); if (best) { x[key] = onLine(x[e], best.y.A0, best.y.B0); x['ch' + key] = best.y; } }));
      const E = []; M.forEach(x => ['A', 'B'].forEach(e => E.push({x, e, p: x[e], ch: x.pas ? x : x['ch' + e]}))); const par = E.map((_, i) => i), fd = i => par[i] === i ? i : (par[i] = fd(par[i]));
      E.forEach((a, i) => E.forEach((b, j) => { if (j > i && dist(a.p, b.p) < 150) par[fd(i)] = fd(j); }));
      const G = {}; E.forEach((a, i) => (G[fd(i)] = G[fd(i)] || []).push(a)); const N = [];
      Object.values(G).forEach(L => { let c = [0, 1, 2].map(t => L.reduce((s, a) => s + a.p[t], 0) / L.length); const cnt = new Map(); L.forEach(a => { if (a.ch) cnt.set(a.ch, (cnt.get(a.ch) || 0) + 1); });
        const ch = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0]; if (ch) c = onLine(c, ch[0].A0, ch[0].B0); L.forEach(a => { a.x[a.e] = c; }); N.push(c); });
      v.push({k, tm: S.tm, pre: anaPre(S.tm), M: M.map(x => ({A: x.A, B: x.B, pas: x.pas, mi: S.members.indexOf(x.m), kd: x.m.kind || '', one: S.members.length === 1})), N}); });
    ANAD = {R, v}; SPS._anaPres = [...new Set(v.map(e => e.pre))].sort((a, b) => Object.keys(ANA_EL).indexOf(a) - Object.keys(ANA_EL).indexOf(b)); return v; }
  /* 14. 12. používateľ: ZAŤAŽENIE na modeli – aktívny stav: plošné podľa druhu prvku (šípky na hornom / dolnom páse / celom prvku) + ručné bodové a spojité; farba podľa druhu stavu */
  function zatDraw(g, D) { const Z = zat(R); if (!Z) return; const c = Z.cases.find(x => x.id === Z.act); if (!c) return; const col = ZCOL[c.typ] || 0xD0D4DA, sz = anaSc().z || 1, L = [];
    /* šípka = čiara + hrot z dvoch krátkych čiar (14. 12.: „kvapôčky preč, na čiaru smer šípky“); hrot v rovine šípky a prúta (side) */
    const arrow = (P, dir, len, side) => { if (!(len > 0)) return; const T = [P[0] - dir[0] * len * 1000, P[1] - dir[1] * len * 1000, P[2] - dir[2] * len * 1000]; L.push(T[0] / 1000, T[1] / 1000, T[2] / 1000, P[0] / 1000, P[1] / 1000, P[2] / 1000);
      let sd = side || [1, 0, 0]; const dp = sd[0] * dir[0] + sd[1] * dir[1] + sd[2] * dir[2]; sd = [sd[0] - dir[0] * dp, sd[1] - dir[1] * dp, sd[2] - dir[2] * dp]; let sl = Math.hypot(...sd); if (sl < 1e-6) { sd = [dir[1], -dir[0], 0]; sl = Math.hypot(...sd) || 1; } sd = sd.map(v => v / sl);
      const h = Math.min(90, len * 1000 * 0.3), w = h * 0.45; [1, -1].forEach(sg => { const Q = [P[0] - dir[0] * h + sd[0] * w * sg, P[1] - dir[1] * h + sd[1] * w * sg, P[2] - dir[2] * h + sd[2] * w * sg]; L.push(Q[0] / 1000, Q[1] / 1000, Q[2] / 1000, P[0] / 1000, P[1] / 1000, P[2] / 1000); }); };
    const down = [0, 0, -1], perp = (A, B) => { const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d) || 1, u = d.map(v => v / l), n = [-u[2] * u[0], -u[2] * u[1], 1 - u[2] * u[2]], nl = Math.hypot(...n); return nl < 1e-6 ? down : n.map(v => -v / nl); };      /* kolmo na prút vo zvislej rovine, do strechy */
    /* 14. 12. používateľ (obrázok výsledkov väzníka): spojité zaťaženie = priesvitná plocha nad prútom s obrysom a šípkami vnútri, hodnota pri ploche */
    const BQ = [], BL = [], LBL = [], selK0 = SPS.elSel && SPS.elSel.t === 'm' ? SPS.elSel.k : null, selE = selK0 != null ? D.find(x => x.k === selK0) : null;
    /* 14. 12. používateľ: zobrazenie zaťaženia – Všetky / Druh (podľa druhu prvku) / Prvok (len vybraný); bez výberu všetky, alebo druh zvolený v legende */
    const zm = SPS.anaZm || 'sel', zTyp = zm === 'typ' ? (selE ? selE.pre : SPS.anaZtp || null) : null, vis = e => zm === 'all' ? true : zm === 'typ' ? (!zTyp || e.pre === zTyp) : selK0 == null || e.k === selK0, dense = zm === 'sel' ? selK0 != null : zm === 'typ' ? !!zTyp : false, selK = dense ? (selK0 != null ? selK0 : -2) : null;
    const along = (x0, q, dirF, txt, k, a0, a1) => { const Lx = Math.hypot(x0.B[0] - x0.A[0], x0.B[1] - x0.A[1], x0.B[2] - x0.A[2]) || 1, f0 = Math.max(0, Math.min(1, (+a0 || 0) / Lx)), f1 = a1 != null && a1 !== '' ? Math.max(f0, Math.min(1, +a1 / Lx)) : 1, lp = t => [0, 1, 2].map(i => x0.A[i] + (x0.B[i] - x0.A[i]) * t), x = {A: lp(f0), B: lp(f1)}, L0 = Math.hypot(x.B[0] - x.A[0], x.B[1] - x.A[1], x.B[2] - x.A[2]), n = Math.max(2, Math.round(L0 / (dense ? 500 : 1500)) + 1), dir = dirF(x);
      const tg = [x.B[0] - x.A[0], x.B[1] - x.A[1], x.B[2] - x.A[2]]; for (let i = 0; i < n; i++) { const t = i / (n - 1); arrow([x.A[0] + (x.B[0] - x.A[0]) * t, x.A[1] + (x.B[1] - x.A[1]) * t, x.A[2] + (x.B[2] - x.A[2]) * t], dir, q, tg); }
      const o = dir.map(v => -v * q * 1000), A2 = [x.A[0] + o[0], x.A[1] + o[1], x.A[2] + o[2]], B2 = [x.B[0] + o[0], x.B[1] + o[1], x.B[2] + o[2]], m = a => a.map(v => v / 1000);
      BQ.push(...m(x.A), ...m(x.B), ...m(B2), ...m(x.A), ...m(B2), ...m(A2)); BL.push(...m(A2), ...m(B2));
      if (txt && (SPS.anaL || (dense && zm === 'sel' && k === selK0))) LBL.push([[(A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2, (A2[2] + B2[2]) / 2 + 60], txt]); };
    const dirOf = t => x => t === 'l' || c.typ === 'W' ? perp(x.A, x.B) : down;
    if (c.on && SPS.anaZp !== false) { const qq = c.q != null ? Math.max(0.05, Math.min(1.2, c.q * 0.35)) * sz : 0.12 * sz;
      const tq = c.q != null ? String(c.q).replace('.', ',') + ' kN/m²' : 'vlastná tiaž'; D.forEach(e => { const w = c.on[e.pre]; if (!w || !vis(e)) return; let first = true; e.M.forEach(x => { if (w === 'h' && !(x.one || /Horn/.test(x.kd))) return; if (w === 'd' && !(x.one || /Doln/.test(x.kd))) return; along(x, qq, dirOf('g'), first ? tq : null, e.k); first = false; }); }); }
    (Z.loads || []).filter(l => l.lc === c.id && (() => { const e = D.find(x => x.k === l.k); return e && vis(e); })()).forEach(l => { const e = D.find(x => x.k === l.k); if (!e) return;
      if (l.id === SPS.anaLd) return;      /* vybraté zaťaženie sa kreslí modro nižšie */
      if (l.kind === 'pt' && l.P) arrow(l.P, l.dir === 'l' ? perp(e.M[0].A, e.M[0].B) : down, Math.max(0.08, Math.min(1.5, Math.abs(l.F) * 0.15)) * sz);
      if (l.kind === 'ln') { const x = e.M.find(m => m.mi === l.mi); if (x) along(x, Math.max(0.05, Math.min(1.2, Math.abs(l.q) * 0.35)) * sz, dirOf(l.dir), String(l.q).replace('.', ',') + ' kN/m', l.k === selK ? l.k : (SPS.anaL ? l.k : -1), l.a0, l.a1); }
      if (l.kind === 'pt' && l.P) LBL.push([[l.P[0], l.P[1], l.P[2] + Math.max(0.08, Math.min(1.5, Math.abs(l.F) * 0.15)) * sz * 1000 + 80], String(l.F).replace('.', ',') + ' kN']); });
    function flush(cc, hi) {
      if (L.length) { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(L, 3)); const ls = new THREE.LineSegments(ge, new THREE.LineBasicMaterial({color: cc, transparent: true, opacity: hi ? 1 : 0.75, depthTest: false})); ls.renderOrder = hi ? 8 : 7; ls.raycast = () => {}; g.add(ls); }
      if (BQ.length) { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(BQ, 3)); const me = new THREE.Mesh(ge, new THREE.MeshBasicMaterial({color: cc, transparent: true, opacity: hi ? 0.3 : dense ? 0.2 : 0.09, side: THREE.DoubleSide, depthWrite: false, depthTest: false})); me.renderOrder = 6; me.raycast = () => {}; g.add(me); }
      if (BL.length) { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(BL, 3)); const ls = new THREE.LineSegments(ge, new THREE.LineBasicMaterial({color: cc, transparent: true, opacity: hi ? 0.9 : dense ? 0.5 : 0.35, depthTest: false})); ls.renderOrder = 7; ls.raycast = () => {}; g.add(ls); } }
    flush(col);
    /* vybraté ručné zaťaženie – modro, vždy s hodnotou (14. 12.: „chytať zaťaženie, upraviť hodnotu, dĺžku pôsobenia“) */
    { const l = (Z.loads || []).find(x => x.id === SPS.anaLd && x.lc === c.id), e = l && D.find(x => x.k === l.k); if (l && e) { BQ.length = 0; BL.length = 0; L.length = 0; const n0 = LBL.length;
        if (l.kind === 'pt' && l.P) { arrow(l.P, l.dir === 'l' ? perp(e.M[0].A, e.M[0].B) : down, Math.max(0.08, Math.min(1.5, Math.abs(l.F) * 0.15)) * sz); LBL.push([[l.P[0], l.P[1], l.P[2] + Math.max(0.08, Math.min(1.5, Math.abs(l.F) * 0.15)) * sz * 1000 + 80], String(l.F).replace('.', ',') + ' kN']); }
        if (l.kind === 'ln') { const x = e.M.find(m => m.mi === l.mi); if (x) { SPS._ldL = Math.hypot(x.B[0] - x.A[0], x.B[1] - x.A[1], x.B[2] - x.A[2]); along(x, Math.max(0.05, Math.min(1.2, Math.abs(l.q) * 0.35)) * sz, dirOf(l.dir), String(l.q).replace('.', ',') + ' kN/m', -3, l.a0, l.a1); } }
        flush(0x5B9BFF, true); } }
    LBL.forEach(([P, t]) => { const sp = txtSpr(t, '#' + col.toString(16).padStart(6, '0')); sp.position.set(P[0] / 1000, P[1] / 1000, P[2] / 1000); sp.renderOrder = 9; sp.raycast = () => {}; g.add(sp); });
  }
  /* klik nástrojom zaťaženia: bodová sila → najbližší uzol prvku, spojité → prút, zmazať → ručné zaťaženie na prvku */
  /* výber ručného zaťaženia klikom (bez nástroja): najbližšie zaťaženie aktívneho stavu k lúču – body pozdĺž pôsobenia aj na hornej hrane plochy */
  function zatPick(rc) { const Z = zat(R); if (!Z) return null; const D = anaData(), sz = anaSc().z || 1, ray = rc.ray, dc = cam.position.distanceTo(ctx.ctl && ctx.ctl.target ? ctx.ctl.target : new THREE.Vector3()), thr = Math.max(0.06, dc * 0.012); let best = null;
    const test = (P, id) => { const v = new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), d = ray.distanceToPoint(v); if (d < thr && (!best || d < best.d)) best = {d, id}; };
    (Z.loads || []).filter(l => l.lc === Z.act).forEach(l => { const e = D.find(x => x.k === l.k); if (!e) return;
      if (l.kind === 'pt' && l.P) { const len = Math.max(0.08, Math.min(1.5, Math.abs(l.F) * 0.15)) * sz * 1000; for (let i = 0; i <= 4; i++) test([l.P[0], l.P[1], l.P[2] + len * i / 4], l.id); }
      if (l.kind === 'ln') { const x = e.M.find(m => m.mi === l.mi); if (!x) return; const Lx = Math.hypot(x.B[0] - x.A[0], x.B[1] - x.A[1], x.B[2] - x.A[2]) || 1, f0 = Math.max(0, Math.min(1, (+l.a0 || 0) / Lx)), f1 = l.a1 != null && l.a1 !== '' ? Math.max(f0, Math.min(1, +l.a1 / Lx)) : 1, h = Math.max(0.05, Math.min(1.2, Math.abs(l.q) * 0.35)) * sz * 1000;
        for (let i = 0; i <= 10; i++) { const t = f0 + (f1 - f0) * i / 10, P = [0, 1, 2].map(j => x.A[j] + (x.B[j] - x.A[j]) * t); test(P, l.id); test([P[0], P[1], P[2] + h * 0.5], l.id); test([P[0], P[1], P[2] + h], l.id); } } });
    return best && best.id; }
  function zatClick(rc) { const hw = rc.intersectObjects(pickEl, false)[0]; if (!hw) return true; const el = hw.object.userData.el; if (!el || el.t !== 'm') return true; const Z = zat(R), D = anaData(), e = D.find(x => x.k === el.k); if (!Z || !e) return true;
    const P = [hw.point.x * 1000, hw.point.y * 1000, hw.point.z * 1000], val = SPS.anaVal != null ? SPS.anaVal : 1, dir = SPS.anaDir || 'g', T = SPS.anaTool;
    if (T === 'pt') { let n = null, bd = 1e9; e.N.forEach(q => { const d = Math.hypot(q[0] - P[0], q[1] - P[1], q[2] - P[2]); if (d < bd) { bd = d; n = q; } }); if (n) Z.loads.push({id: uid(), lc: Z.act, kind: 'pt', k: e.k, tm: e.tm, P: n.map(v => Math.round(v)), F: val, dir}); }
    else if (T === 'ln') Z.loads.push({id: uid(), lc: Z.act, kind: 'ln', k: e.k, tm: e.tm, mi: el.mi, q: val, dir});
    else if (T === 'del') Z.loads = Z.loads.filter(l => !(l.lc === Z.act && l.k === e.k && (l.kind === 'pt' || l.mi === el.mi)));
    zatSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
  function anaDraw(g, sel) { const D = anaData(), Z = anaSc(), tube = SPS.anaV !== 'lin', V = a => new THREE.Vector3(a[0] / 1000, a[1] / 1000, a[2] / 1000), pr = Math.min(1.5, window.devicePixelRatio || 1), res = new THREE.Vector2(dom.clientWidth || 1200, dom.clientHeight || 800);
    const add = (gg, me, ro) => { me.renderOrder = ro || 0; me.raycast = () => {}; gg.add(me); return me; };
    const cylG = (A, B, r) => { const a = V(A), b = V(B), d = b.clone().sub(a), L = d.length(); if (L < 1e-4) return null; const ge = new THREE.CylinderGeometry(r, r, L, 12, 1, true); const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)); ge.applyMatrix4(m); return ge; };
    const sphG = (P, r) => { const ge = new THREE.SphereGeometry(r, 14, 10); ge.translate(P[0] / 1000, P[1] / 1000, P[2] / 1000); return ge; };
    const merge = L => { L = L.filter(Boolean).map(ge => ge.index ? ge.toNonIndexed() : ge); if (!L.length) return null; const m = mergeGeometries(L.map(ge => { const o = new THREE.BufferGeometry(); o.setAttribute('position', ge.getAttribute('position')); o.setAttribute('normal', ge.getAttribute('normal')); return o; })); return m; };
    const rP = 0.032 * Z.b, rV = 0.023 * Z.b, rN = 0.04 * Z.n, mat = col => new THREE.MeshStandardMaterial({color: col, roughness: 0.38, metalness: 0.08, envMapIntensity: 0.9});
    /* celá strecha (bez výberu) – v pamäti, kým sa nezmení spôsob alebo mierka */
    /* 14. 12. používateľ: „ak sa pozerám len na jeden prvok, ostatné slabo; ak len na typ prvku, ostatné slabo“ – podľa voľby zobrazenia (Prvok / Druh / Všetky) */
    const zm = SPS.anaZm || 'sel', selE = sel != null ? D.find(x => x.k === sel) : null, zTyp = zm === 'typ' ? (selE ? selE.pre : SPS.anaZtp || null) : null;
    const hiOf = zm === 'sel' ? (selE ? e => e.k === sel : null) : zm === 'typ' ? (zTyp ? e => e.pre === zTyp : null) : null, hiSig = zm === 'sel' ? (selE ? 'k' + sel : '') : zm === 'typ' ? 't' + (zTyp || '') : '';
    const key = [tube ? 't' : 'l', SPS.anaLc, Z.b, Z.n, SPS.anaN !== false, !SPS.anaNG, res.x, res.y, hiSig].join('|');
    if (ANAK !== key) { clear(anaG); ANAK = key;
      if (tube) {      /* 14. 12. používateľ: „nie rúrky, ale rezivo ako väzníky – v štýle vzoru“: skutočné prvky, jednotná svetlosivá bez textúr, mäkké tieňovanie, tenké tmavšie hrany */
        const L = [], Ld = [], HK = hiOf ? new Set(D.filter(hiOf).map(e => e.k)) : null; pickEl.forEach(src => { const el = src.userData.el; if (!el || el.t !== 'm') return; src.updateMatrixWorld(); const ge = src.geometry.clone(); ge.applyMatrix4(src.matrixWorld); (HK && !HK.has(el.k) ? Ld : L).push(ge); });
        const nrm = ge => { const n = ge.index ? ge.toNonIndexed() : ge; n.computeVertexNormals(); return n; }; if (Ld.length) { const gd = merge(Ld.map(nrm)); if (gd) { const md = mat(0xD8B98C); md.transparent = true; md.opacity = 0.14; md.depthWrite = false; add(anaG, new THREE.Mesh(gd, md)); } }
        const geP = merge(L.map(nrm)); if (geP) { add(anaG, new THREE.Mesh(geP, mat(0xD8B98C)));      /* 14. 12. používateľ: „daj tomu farbu dreva“ – bez textúry */
          const eg = new THREE.EdgesGeometry(geP, 30); add(anaG, new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: 0x5A4630, transparent: true, opacity: 0.4}))); } }
      else {
        const ln = (arr, col, w) => { if (!arr.length) return; const ge = new LineSegmentsGeometry(); ge.setPositions(arr); const m = new LineMaterial({color: col, linewidth: w * pr, transparent: true, opacity: 0.95}); m.resolution.copy(res); add(anaG, new LineSegments2(ge, m)); };
        const BY = {}, BD = []; D.forEach(e => { const c = SPS.anaLc || ANA_EL[e.pre] || ANA_EL._; if (hiOf && !hiOf(e)) { e.M.forEach(x => BD.push(...V(x.A).toArray(), ...V(x.B).toArray())); return; } (BY[c] = BY[c] || [[], []]); e.M.forEach(x => BY[c][x.pas ? 0 : 1].push(...V(x.A).toArray(), ...V(x.B).toArray())); });
        if (BD.length) { const ge = new LineSegmentsGeometry(); ge.setPositions(BD); const m = new LineMaterial({color: 0x8A919A, linewidth: 1.2 * pr, transparent: true, opacity: 0.22}); m.resolution.copy(res); add(anaG, new LineSegments2(ge, m)); } Object.entries(BY).forEach(([c, [P2, Q2]]) => { ln(P2, +c, 3 * Z.b); ln(Q2, +c, 2.4 * Z.b); });      /* farba podľa druhu prvku */      /* 14. 12. používateľ: štandard ako pri označení (hrubšie čiary + uzly), tyrkysová – nesplýva s mriežkou ani s modrým výberom */
        if (SPS.anaN !== false) { const pos = new Float32Array(D.filter(e => !hiOf || hiOf(e)).flatMap(e => e.N.flatMap(n => [n[0] / 1000, n[1] / 1000, n[2] / 1000]))), mk = (col, sz) => { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(pos, 3)); add(anaG, new THREE.Points(ge, new THREE.PointsMaterial({color: col, size: sz * pr, sizeAttenuation: false, map: anaDot(), alphaTest: 0.4, transparent: true}))); };
          mk(0x2A2116, 8 * Z.n); mk(0xFFFFFF, 4.5 * Z.n); } } }
      /* mriežka podlahy (1 m) pod strechou – orientácia v priestore ako v modelári */
      { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, z0 = 1e9; D.forEach(e => e.N.forEach(n => { x0 = Math.min(x0, n[0]); y0 = Math.min(y0, n[1]); x1 = Math.max(x1, n[0]); y1 = Math.max(y1, n[1]); z0 = Math.min(z0, n[2]); }));
        if (x0 < 1e9 && !SPS.anaNG) {      /* 14. 12. používateľ: mriežka v globálnom počiatku 0,0,0 (výška väzníka sa ráta od 0) – stred v 0,0, rovina z = 0, štvorce 1 m od počiatku; osi X / Y / Z v počiatku */
          /* 14. 12. používateľ: „v nule je spodok steny“ – rovina mriežky = spodok stien (najčastejší zb stien, ako pri kreslení stien v 3D) */
          const zbs = ((R.pmr && R.pmr.layout && R.pmr.layout.walls) || []).map(w => w.zb).filter(v => v != null), z0g = (zbs.length ? zbs.sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : 0) / 1000;
          const ext = Math.max(Math.abs(x0), Math.abs(x1), Math.abs(y0), Math.abs(y1)) / 1000, sz = Math.max(10, Math.ceil(ext * 1.15) * 2), gr = new THREE.GridHelper(sz, sz, 0x4A4D52, 0x34363A); gr.rotation.x = Math.PI / 2; gr.position.set(0, 0, z0g); gr.material.transparent = true; gr.material.opacity = 0.4;      /* 14. 12.: „sieťku menej výraznú“ */ gr.userData.nodim = 1; add(anaG, gr);
          [[1, 0, 0, 0xE0605A], [0, 1, 0, 0x7BC86C], [0, 0, 1, 0x5B9BFF]].forEach(([a, b, c, col]) => { const ge = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, z0g + 0.001), new THREE.Vector3(a, b, z0g + c + 0.001)]); add(anaG, new THREE.Line(ge, new THREE.LineBasicMaterial({color: col})), 1).userData.nodim = 1; }); } }
    anaG.visible = true;
    /* vybraný prvok – modro navrchu, popisy N… / B… */
    /* 14. 12. používateľ: „zapol som popisy a nič nevyšlo“ – Popisy = názov každého prvku nad jeho stredom (pri vybranom navyše N… / B…) */
    if (SPS.anaL) D.forEach(x => { if (x.k === sel || !x.N.length) return; let c = [0, 0, 0], zt = -1e9; x.N.forEach(n => { c = c.map((v, i) => v + n[i]); zt = Math.max(zt, n[2]); }); c = c.map(v => v / x.N.length); c[2] = zt + 120;
      const sp = txtSpr(String(x.tm), '#' + (ANA_EL[x.pre] || ANA_EL._).toString(16).padStart(6, '0')); sp.position.copy(V(c)); add(g, sp, 9); });
    try { zatDraw(g, D); } catch (er) { console.warn('zaťaženie', er); }
    const e = sel != null ? D.find(x => x.k === sel) : null; SPS._anaSel = e ? {pre: e.pre, tm: e.tm} : null; if (!e) return;
    if (tube) { const L = []; pickEl.forEach(src => { const el = src.userData.el; if (!el || el.t !== 'm' || el.k !== sel) return; src.updateMatrixWorld(); const ge = src.geometry.clone(); ge.applyMatrix4(src.matrixWorld); const n = ge.index ? ge.toNonIndexed() : ge; n.computeVertexNormals(); L.push(n); });
      const geP = merge(L); if (geP) { const mb = mat(0x4C8DFF); mb.polygonOffset = true; mb.polygonOffsetFactor = -2; mb.polygonOffsetUnits = -2; add(g, new THREE.Mesh(geP, mb), 5); } }
    else { const P = []; e.M.forEach(x => P.push(...V(x.A).toArray(), ...V(x.B).toArray())); const ge = new LineSegmentsGeometry(); ge.setPositions(P); const m = new LineMaterial({color: 0x2F86FF, linewidth: 4.2 * pr * Z.b, depthTest: false, transparent: true}); m.resolution.copy(res); add(g, new LineSegments2(ge, m), 10);      /* 14. 12.: výraznejšia modrá – hneď vidno, čo je prút */
      { const pos = new Float32Array(e.N.flatMap(n => [n[0] / 1000, n[1] / 1000, n[2] / 1000])), mk = (col, sz, ro) => { const ge2 = new THREE.BufferGeometry(); ge2.setAttribute('position', new THREE.BufferAttribute(pos, 3)); add(g, new THREE.Points(ge2, new THREE.PointsMaterial({color: col, size: sz * pr, sizeAttenuation: false, map: anaDot(), alphaTest: 0.4, transparent: true, depthTest: false})), ro); }; mk(0x0E1A33, 10 * Z.n, 11); mk(0xFFFFFF, 5.5 * Z.n, 12); } }
    if (SPS.anaL) { e.N.forEach((n, i) => { const sp = txtSpr('N' + (i + 1), '#E8ECF1'); sp.center.set(-0.15, -0.3); sp.position.copy(V(n)); add(g, sp, 9); });
      e.M.forEach((x, i) => { const sp = txtSpr('B' + (i + 1), x.pas ? '#9CC3FF' : '#B8C2CC'); sp.position.copy(V([(x.A[0] + x.B[0]) / 2, (x.A[1] + x.B[1]) / 2, (x.A[2] + x.B[2]) / 2])); add(g, sp, 9); }); } }
  function wsDraw() { clear(wsg); grp.visible = !(SPS.ana && !SPS.mod);      /* 14. 12.: v analytickom zobrazení bez spojovacieho materiálu */
    if (SPS.ana && !SPS.mod && !SPS.tyV) { if (!ANAON) { ANAON = true; ctx.anaHide && ctx.anaHide(true); } anaDraw(wsg, SPS.elSel && SPS.elSel.t === 'm' ? SPS.elSel.k : null); return; }
    if (ANAON) { ANAON = false; anaG.visible = false; ctx.anaHide && ctx.anaHide(false); } const W0 = (SPS.wsel || []).length ? SPS.wsel : SPS.elSel && !SPS.mod ? [SPS.elSel] : [], isW = el => W0.some(e => JSON.stringify(e) === JSON.stringify(el));
    const FE = SPS.tyV ? null : focusEls(); if (FE) {      /* kontrola typu: bez zvýraznenia dreva – variant 5 (tmavosivé drevo, modré kovanie) */ if (!FOCUS && ctx.xray) { ctx.xray(true, 0.05); FOCUS = true; } const sk = new Set(FE.map(e => JSON.stringify(e)));
      pickEl.forEach(src => { const k = JSON.stringify(src.userData.el); if (!sk.has(k)) return; const sel0 = SPS.elSel && JSON.stringify(SPS.elSel) === k, me = new THREE.Mesh(src.geometry.clone(), new THREE.MeshStandardMaterial({color: sel0 ? 0x8DB4E2 : 0xD9BC86, roughness: 0.8, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide})); me.applyMatrix4(src.matrixWorld); me.renderOrder = 3; me.raycast = () => {}; wsg.add(me);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(src.geometry, 25), new THREE.LineBasicMaterial({color: sel0 ? 0x3B8FF0 : 0xB08A4C})); e.applyMatrix4(src.matrixWorld); e.raycast = () => {}; wsg.add(e); }); return; }
    if (FOCUS && ctx.xray) { FOCUS = false; ctx.xray(!SPS.tyV && spView() !== 'plne', SPS.mod ? 0.06 : undefined); }
    if (SPS.mod) { const M = SPS.mod, c = new THREE.Vector3(M.P[0] / 1000, M.P[1] / 1000, M.P[2] / 1000 + 0.05), bx = new THREE.Box3(c.clone().subScalar(0.95), c.clone().addScalar(0.95)); bx.min.z = c.z - 0.85; bx.max.z = c.z + 1.3;
      pickEl.forEach(src => { const bb = new THREE.Box3().setFromObject(src); if (!bb.intersectsBox(bx)) return; const w = isW(src.userData.el), me = new THREE.Mesh(src.geometry.clone(), WOODT()); me.applyMatrix4(src.matrixWorld); me.renderOrder = 3; me.raycast = () => {}; wsg.add(me);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(src.geometry, 25), new THREE.LineBasicMaterial({color: w ? 0x3B8FF0 : 0x9C7A44, transparent: true, opacity: w ? 1 : 0.85})); e.applyMatrix4(src.matrixWorld); e.raycast = () => {}; wsg.add(e); }); return; }
    W0.forEach((el, i) => { const src = pickEl.find(m => JSON.stringify(m.userData.el) === JSON.stringify(el)); if (!src) return; const me = new THREE.Mesh(src.geometry.clone(), HLM()); me.applyMatrix4(src.matrixWorld); me.userData.wi = i; me.raycast = () => {}; wsg.add(me); }); }
  const elName = el => { const F = elFrame(R, el); return F ? F.nm : '?'; };
  // stretnutie vybratých prvkov: miesto spoja (ak ho program pozná) alebo stred prieniku ich obálok
  function meetOf(els) { if (!els || els.length < 2) return null; const ks = els.filter(e => e.t === 'm').map(e => e.k), ps = els.filter(e => e.t === 'p').map(e => e.i);
    let c = C.find(q => q.kd === 'ul' && ks.includes(q.k) && ps.some(i => q.key === `ul:${q.k}:${i}`)) || C.find(q => q.kd === 'vv' && ks.length > 1 && ks.includes(q.k) && ks.some(k2 => k2 !== q.k && R.sol[k2] && R.sol[k2].tm === q.host));
    const B = els.map(e => { const m = pickEl.find(x => JSON.stringify(x.userData.el) === JSON.stringify(e)); return m ? new THREE.Box3().setFromObject(m) : null; }).filter(Boolean); if (B.length < 2) return null;
    let P; if (c) P = c.at.slice(); else { const I = B[0].clone().expandByScalar(0.06); for (let i = 1; i < B.length; i++) I.intersect(B[i].clone().expandByScalar(0.06)); if (I.isEmpty()) { const a = B[0].getCenter(new THREE.Vector3()), b = B[1].clampPoint(a, new THREE.Vector3()), a2 = B[0].clampPoint(b, new THREE.Vector3()); P = [(a2.x + b.x) * 500, (a2.y + b.y) * 500, (a2.z + b.z) * 500]; } else { const q = I.getCenter(new THREE.Vector3()); P = [q.x * 1000, q.y * 1000, q.z * 1000]; } }
    const F = elFrame(R, els[0]); let X = F ? [F.U[0], F.U[1], 0] : [1, 0, 0]; const l = Math.hypot(X[0], X[1]); X = l > 0.2 ? [X[0] / l, X[1] / l, 0] : [1, 0, 0]; const Y = [-X[1], X[0], 0];
    return {P, X, Y, key: c ? c.key : null, els: els.slice()}; }
  let FOC = null;      // id spojov, ktoré súvisia s vybraným (ostatné kovanie slabo)
  function focIds() { const FE = focusEls(); if (!FE) return null; const keys = new Set(), ids = new Set(); const sel = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel);
    if (sel) ids.add(sel.id); SPS.msel.forEach(i => ids.add(i)); if (SPS.node) keys.add(SPS.node); if (SPS.elSel && !sel && !SPS.msel.length && !SPS.node) elContacts(SPS.elSel).forEach(c => keys.add(c.key)); if (sel && sel.t) keys.add(sel.key);
    SPS.SP.list.forEach(x => { if (x.t && keys.has(x.key)) ids.add(x.id); }); return ids; }
  // DETAIL PODĽA VZDIALENOSTI (používateľ 30. 11.: „spojovacie sa nevykresľujú detailne“): spoje bližšie než ~3 m od kamery (max. 40 najbližších) v plnom detaile
  // (otvory, prolis, závity, krúžky klincov), ďalšie zjednodušene – celá strecha ostane plynulá aj na iPade; po zastavení kamery sa prepočíta
  const LOD_R = 3.2, LOD_N = 40; let HI = new Set(), lodT = 0;
  const posOf = s => { if (s.pr) { const w = pieceWorld(R, s); return w && w.P; } const c = byKey[s.key]; return c && c.at; };
  const lodSet = () => { const cp = cam.position, L2 = []; SPS.SP.list.forEach(s => { const P = posOf(s); if (!P) return; const d = Math.hypot(P[0] / 1000 - cp.x, P[1] / 1000 - cp.y, P[2] / 1000 - cp.z); if (d < LOD_R) L2.push([d, s.id]); });
    return new Set(L2.sort((a, b) => a[0] - b[0]).slice(0, LOD_N).map(x => x[1])); };
  // plynulá zmena detailu: prekreslia sa len spoje, ktoré prešli hranicou, po niekoľkých na snímku (bez zaseknutia celej scény)
  let lodQ = [], lodRaf = 0;
  const isoHas = s => { if (!SPS.isoK) return true; if (!s.key) return false; const p = s.key.split(':'), k = p[0] === 'zv' ? +p[2] : +p[1]; return SPS.isoK.has(k) || (p[0] === 'vv' && SPS.isoK.has(+p[3])); };      /* vybraný väzník: len jeho spoje (aj pri dokresľovaní detailu – 1. 12.: po otočení kamery sa vracal všetok materiál) */
  const lodStep = () => { lodRaf = 0; const Lb = L(), t0 = performance.now(); while (lodQ.length && performance.now() - t0 < 7) { const id = lodQ.shift(), s = SPS.SP.list.find(x => x.id === id); grp.children.filter(o => o.userData && o.userData.spid === id && !o.userData.sym).forEach(o => { grp.remove(o); if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.material && !(o.material.userData && o.material.userData.shared)) o.material.dispose(); }); pickSp = pickSp.filter(m => m.userData.spid !== id || m.userData.sym); if (s && isoHas(s) && (!SPS.tyV || tyIn(s.t))) spAdd(s, Lb, false); }
    need(); if (lodQ.length) lodRaf = requestAnimationFrame(lodStep); };
  if (ctx.ctl && ctx.ctl.addEventListener) ctx.ctl.addEventListener('change', () => { clearTimeout(lodT); lodT = setTimeout(() => { if (SPS.mod || !SPS.on) return; const n = lodSet(); const ch = [...n].filter(i => !HI.has(i)).concat([...HI].filter(i => !n.has(i))); if (!ch.length) return; HI = n; FOC = focIds();
      ch.sort((a, b) => (n.has(b) ? 1 : 0) - (n.has(a) ? 1 : 0)); lodQ = [...new Set(ch.concat(lodQ))]; if (!lodRaf) lodRaf = requestAnimationFrame(lodStep); }, 120); });
  function spAdd(s, Lb, withSym, stack = {}) { const sel = isSel(s.id) && !SPS.tyV;      /* pohľad na jeden typ: kovanie v skutočných farbách, nie oranžová hmota */
      if (s.pr) { if (SPS.mod) { const w = pieceWorld(R, s); if (!w || !nearMod(w.P)) return; } const hiS = !!SPS.mod || sel || HI.has(s.id), gs = (hiS ? withEdges : f => f())(() => rowsOf(s).flatMap(x => pieceGeos(R, x, Lb, hiS) || [])); if (gs.length) addShapes(gs, s.id, sel); return; }
      const c = cOf(s, byKey[s.key]); let ty = Lb.ty[s.t]; if (!c || !ty) return; const sk = s.key + (s.dp && Math.hypot(s.dp[0], s.dp[1]) > 60 ? '|' + Math.round(s.dp[0] / 80) + ',' + Math.round(s.dp[1] / 80) : ''), n = stack[sk] = (stack[sk] || 0) + 1;      /* posunutý spoj (kotva v poli) má vlastný symbol – nestohuje sa nad iný spoj väzníka */
      if (s.lv) ty = tyHalf(ty, Lb, c.kd, s.lv);
      if (SPS.mod) { if (nearMod(c.at)) addShapes(withEdges(() => typeShapesFit(ty, c, Lb, true)), s.id, sel); return; }
      const hid = SPS.hideG && SPS.hideG.includes(ty.g) && !sel; if (hid) return; const hiT = sel || HI.has(s.id), fa = FOC && !FOC.has(s.id), ck = s.id + '|' + (hiT ? 1 : 0) + (fa ? 'f' : '') + '|' + libId(Lb) + '|' + JSON.stringify(s);
      CURCOL = spView() === 'pri' && !SPS.mod && !SPS.tyV && !sel ? symOf(ty).col : null;
      if (!sel && GCACHE.has(ck)) addCached(GCACHE.get(ck), s.id); else addShapes((hiT ? withEdges : f => f())(() => typeShapesFit(ty, c, Lb, hiT)), s.id, sel, ck); if (withSym && !SPS.nosym) addSym(ty, c, s.id, sel, n - 1); }
  // PRÍPRAVA DETAILOV VOPRED (používateľ 30. 11.: „pri približovaní to seká pri prekresľovaní“): plné tvary všetkých spojov sa spočítajú v pokoji,
  // po kúsku, keď nič nerobíš → priblíženie k spoju už len vymení hotové tvary (žiadne počítanie v tej chvíli)
  let warmT = 0, warmI = 0; const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, {timeout: 400}) : setTimeout(() => f({timeRemaining: () => 8}), 60));
  const warmHi = dl => { if (SPS.mod || !SPS.on) { warmT = 0; return; } const Lb = L(), LST = SPS.SP.list, t0 = performance.now(), budget = Math.min(10, (dl && dl.timeRemaining ? dl.timeRemaining() : 8));
    while (warmI < LST.length && performance.now() - t0 < budget) { const s = LST[warmI++]; if (s.pr || !s.t || isSel(s.id)) continue; const c0 = byKey[s.key], c = c0 && cOf(s, c0); let ty = Lb.ty[s.t]; if (!c || !ty) continue; if (s.lv) ty = tyHalf(ty, Lb, c.kd, s.lv);
      const ck = s.id + '|1|' + libId(Lb) + '|' + JSON.stringify(s); if (GCACHE.has(ck)) continue; try { GCACHE.set(ck, mergeShapes(withEdges(() => typeShapesFit(ty, c, Lb, true)), false, false)); } catch (e) { /* nič */ } }
    warmT = warmI < LST.length ? idle(warmHi) : 0; };
  const warmStart = () => { warmI = 0; if (!warmT) warmT = idle(warmHi); };
  // shadery všetkých materiálov kovania vopred (inak sa prekladajú pri prvom priblížení = zaseknutie)
  let matsWarm = false; const warmMats = () => { if (matsWarm || !ctx.compile) return; matsWarm = true; const tg = new THREE.Group(), gq = new THREE.BoxGeometry(0.001, 0.001, 0.001), gl = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0.001, 0, 0)]);
    ['zinc', 'steel', 'nail', 'yz', 'brass', 'chem', 'dark', 'hl', 'bad', 'faint', 'markA', 'markB', 'markC'].forEach(m => { const me = new THREE.Mesh(gq, smat(m)); me.position.copy(cam.position); tg.add(me); }); ['edge', 'edgeS'].forEach(m => tg.add(new THREE.LineSegments(gl, smat(m))));
    G.add(tg); ctx.compile(); G.remove(tg); gq.dispose(); gl.dispose(); };
  // KONTROLA: chybné spoje v celej streche označené červenou značkou „!“ (viditeľnou aj z diaľky, cez konštrukciu) – používateľ 30. 11.: „kde v streche ten spoj je?“
  let BADTX = null;
  const badTex = () => { if (BADTX) return BADTX; const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    g.fillStyle = 'rgba(226,59,47,.25)'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#E23B2F'; g.beginPath(); g.arc(64, 64, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold 56px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 64, 67); BADTX = new THREE.CanvasTexture(cv); BADTX.colorSpace = THREE.SRGBColorSpace; return BADTX; };
  function badMarks() { const keys = new Set(); plateCheck().forEach(x => { if (!x.ok) keys.add(x.key); });
    keys.forEach(k => { const c = byKey[k]; if (!c) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: badTex(), depthTest: false, transparent: true, sizeAttenuation: false})); sp.position.set(c.at[0] / 1000, c.at[1] / 1000, (c.at[2] || 0) / 1000 + 0.35); sp.scale.set(.034, .034, 1); sp.renderOrder = 20; sp.userData.badKey = k; grp.add(sp); }); }
  const MC0 = {}; const metalGlow = () => { const on = spView() !== 'plne' || !!SPS.tyV, ty = !!SPS.tyV; ['zinc', 'steel', 'nail', 'yz', 'brass'].forEach(k => { const m = smat(k); if (!m || !m.emissive) return; if (!(k in MC0)) MC0[k] = m.color.getHex();
    const pl = ty && k === 'zinc'; m.color.setHex(pl ? 0x4FA3FF : ty ? 0xAEB6BD : MC0[k]); const top = spView() === 'pri' && !SPS.mod && !ty; m.depthTest = !top; m.transparent = top; m.opacity = 1;      /* 14. 12. používateľ: v priesvitnom spojovací materiál vždy navrchu (vidno ho cez krov) */      /* plech modrý, spojovacie v prirodzenej farbe – vidno ich cez priesvitné drevo okolo spoja (1. 12.) */      /* kontrola typu: plech modrý normálne, spojovacie (klince, THT, kotvy) svetlomodré a cez drevo – vidno ich aj v dreve (1. 12.) */      /* kovanie normálne s drevom (cez drevo bolo neprehľadné – 1. 12.); malé miesta nájdeš podľa bodu */ m.emissive.set(ty ? (k === 'zinc' ? 0x185FA5 : 0x000000) : on ? (k === 'nail' ? 0x33404E : k === 'yz' ? 0x4A3E10 : 0x4C4C46) : 0x000000);      /* 14. 12.: v priesvitnom kovanie výraznejšie */ m.needsUpdate = true; }); };      /* kontrola typu: kovanie modré (variant 5, 1. 12.) */      /* priesvitné / kontrola: kovanie jemne svieti – vidno ho cez drevo aj z diaľky */
  // KONTROLA JEDNÉHO TYPU (1. 12.): každé miesto očíslované (poradie = Predch./Ďalší), zelené = kontrola v poriadku, červené = problém; aktuálne miesto väčšie
  // krokvová spojka ľavá + pravá = jedna rodina: pri kontrole jednej sa ukážu obe (striedajú sa – 1. 12.: „chýbajú krokvové spojky“)
  const tyFam = t => { const Lb = L(), lr = id => { const ty = Lb.ty[id], it = ty && (ty.it || []).find(i => (Lb.pr[i.pr] || {}).k === 'spojka'); return it ? (Lb.pr[it.pr].lr || null) : null; }, me = lr(t); if (!me) return [t];
    const n = (Lb.ty[t].it || []).length; return [t].concat(Object.keys(Lb.ty).filter(id => id !== t && lr(id) && lr(id) !== me && (Lb.ty[id].it || []).length === n && SPS.SP.list.some(x => x.t === id))); };
  const tyIn = t => !!SPS.tyV && tyFam(SPS.tyV).includes(t);
  const tyList = () => SPS.SP.list.filter(x => tyIn(x.t)).map(x => { const c0 = byKey[x.key]; if (!c0) return {}; const c = Object.assign({}, cOf(x, c0), {key: x.key, kvSide: c0.kvSide}), ty = L().ty[x.t]; let P = null; try { if (ty && c.kd === 'ul') { const Q = platesFitAll(ty, c).map(q => pcResolve(q, c).P); if (Q.length) P = [0, 1, 2].map(i => Q.reduce((a, p) => a + p[i], 0) / Q.length); } if (!P && ty) P = typeCenter(ty, c, L()); } catch (e) { /* stred spoja nie */ }      /* pomúrnica: skutočne osadené uholníky (aj oba z jednej strany) */ return {s: x, c, P}; }).filter(o => o.c)      /* poloha skutočného spoja (kotva posunutá do poľa) */.sort((a, b) => a.c.at[1] - b.c.at[1] || a.c.at[0] - b.c.at[0]);
  const tyView = o => { const c = o.c, PC = o.P, X = c.X || [1, 0, 0], off = PC ? [PC[0] - c.at[0], PC[1] - c.at[1]] : [0, 0], oL = Math.hypot(off[0], off[1]), Pn = oL > 15 ? [off[0] / oL, off[1] / oL, 0] : [-X[1], X[0], 0];
    const dir = c.kvSide ? [-c.kvSide[0] + X[0] * 0.35, -c.kvSide[1] + X[1] * 0.35, 0.55] : [Pn[0] - X[0] * 0.4, Pn[1] - X[1] * 0.4, 0.6], zc = c.kd === 'kv' ? c.at[2] + 40 : c.kd === 'ul' ? c.at[2] + 60 : c.at[2] + 80;
    return {P: PC && oL < 600 ? [PC[0], PC[1], Math.max(PC[2], c.at[2] + 30)] : [c.at[0], c.at[1], zc], dir}; };      /* stred a smer pohľadu na kovanie jedného miesta */
  const TYT = new Map(), tyTex = (n, bad, cur) => { const k = n + '|' + bad + '|' + cur; if (TYT.has(k)) return TYT.get(k); const cv = document.createElement('canvas'); cv.width = cv.height = 96; const g = cv.getContext('2d');
    g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.fillStyle = bad ? '#A32D2D' : '#3B6D11'; g.fill(); g.lineWidth = cur ? 8 : 4; g.strokeStyle = '#FFFFFF'; g.stroke(); g.fillStyle = '#FFFFFF'; g.font = '600 38px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 48, 50);
    const t = new THREE.CanvasTexture(cv); TYT.set(k, t); return t; };
  let DOT = null; const dotTex = () => { if (DOT) return DOT; const cv = document.createElement('canvas'); cv.width = cv.height = 48; const g = cv.getContext('2d'); g.beginPath(); g.arc(24, 24, 22, 0, 7); g.fillStyle = '#4FA3FF'; g.fill();      /* plný bod bez okraja (variant B, 1. 12.) */ DOT = new THREE.CanvasTexture(cv); return DOT; };
  const TYD = []; let tydHook = false;      /* bod zblízka nezavadzia (1. 12.): pod 2,5 m od kamery sa skryje */
  function tyLabels() { TYD.length = 0; if (!tydHook && ctx.onPost) { tydHook = true; ctx.onPost(() => { TYD.forEach(sp => { if (!sp.parent) return; const v = ctx.cam.position.distanceTo(sp.position) > 3; if (sp.visible !== v) { sp.visible = v; (sp.userData.ms || []).forEach(me => { me.visible = !v; }); ctx.need && ctx.need(); }      /* z diaľky len bod, zblízka len spoj */ }); }); }
    const BX = new Map(); grp.children.forEach(me => { if (!me.isMesh || !me.userData.spid) return; me.geometry.computeBoundingBox(); const b = me.geometry.boundingBox.clone().applyMatrix4(me.matrixWorld); if (BX.has(me.userData.spid)) BX.get(me.userData.spid).union(b); else BX.set(me.userData.spid, b); });      /* bod presne nad nakresleným kovaním (1. 12.: „bodky úplne mimo spojov“) */
    let bad = new Set(); try { plateCheck().forEach(x => { if (!x.ok) bad.add(x.key); }); } catch (e) { /* bez kontroly */ }
    /* priesvitné len prúty, cez ktoré naozaj idú skrutky / klince / plech (2. 12.: „spoje nie sú v diagonále, priesvitná diagonála, kde nič nie je“) – body z geometrie kovania */
    try { const SP = [], v = new THREE.Vector3(), M = new THREE.Matrix4(); grp.children.forEach(me => { if (!me.isMesh || !me.userData.spid) return; const pa = me.geometry.attributes.position, n = me.isInstancedMesh ? me.count : 1, st = Math.max(1, Math.floor(pa.count / 40));
        for (let k = 0; k < n; k++) { if (me.isInstancedMesh) me.getMatrixAt(k, M); for (let j = 0; j < pa.count; j += st) { v.fromBufferAttribute(pa, j); if (me.isInstancedMesh) v.applyMatrix4(M); v.applyMatrix4(me.matrixWorld); SP.push([v.x, v.y, v.z]); } } });
      ctx.tintPts && ctx.tintPts(SP); } catch (e) { /* bez priesvitnosti */ }
    tyList().forEach((o, i) => { const cur = i === SPS.tyI, ok0 = SPS.tyI < 0 && !bad.has(o.s.key); const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: ok0 ? dotTex() : tyTex(i + 1, bad.has(o.s.key), cur), depthTest: false, transparent: true, sizeAttenuation: false})); const z = o.c.kd === 'kv' ? 180 : (o.c.zT != null ? o.c.zT + 150 : 200);
      const bx = BX.get(o.s.id); if (bx) { const C = bx.getCenter(new THREE.Vector3()); sp.position.set(C.x, C.y, bx.max.z + (ok0 ? 0.03 : 0.08)); } else sp.position.set(o.c.at[0] / 1000, o.c.at[1] / 1000, (o.c.at[2] + z) / 1000); if (ok0) { sp.userData.tyDot = 1; sp.userData.ms = grp.children.filter(me => me.isMesh && me.userData.spid === o.s.id); TYD.push(sp); } const k0 = ok0 ? 0.007 : cur ? 0.034 : 0.024;      /* menšie značky (1. 12.: „bubliny sú veľké“) */ sp.scale.set(k0, k0, 1);      /* v poriadku = malý modrý bod (vidno aj z diaľky), problém = červené číslo */ sp.renderOrder = 1000; grp.add(sp); }); }
  function rebuild() { try { sync2d(); } catch (e) { console.warn('spoje z 2D', e); } setTimeout(() => { warmMats(); warmStart(); }, 300); clear(grp); metalGlow(); pickSp = []; FOC = focIds(); wsDraw(); const Lb = L(), stack = {}, have = new Set(); HI = SPS.mod ? new Set() : lodSet();
    SPS.SP.list.forEach(s => { if (s.t && s.key) have.add(s.key); });
    if (SPS.tyV && !SPS.msel.length) { SPS.tyV = null; metalGlow(); if (ctx.clip) ctx.clip(null); if (ctx.tint) ctx.tint(false); if (ctx.xray && !SPS.mod) ctx.xray(spView() !== 'plne'); }
    const tyOk = s => !SPS.tyV || tyIn(s.t);      /* POHĽAD NA JEDEN TYP (1. 12.): ostatné spoje sa nekreslia vôbec */
    SPS.SP.list.forEach(s => { if (isoHas(s) && tyOk(s)) spAdd(s, Lb, !SPS.tyV, stack); });      /* pri kontrole typu namiesto symbolov čísla */
    if (SPS.tyV) tyLabels();
    if (spView() === 'kon' && !SPS.mod) badMarks();
    if (E) { if (SPS.msel.length > 1) E.selectMany(SPS.SP.list.filter(x => SPS.msel.includes(x.id) && x.pr)); else E.select(SPS.sel && !SPS.msel.length ? SPS.SP.list.find(x => x.id === SPS.sel) : null); } kDraw(); nodeDraw(); need(); }
  // údaj pri kurzore (malé písmo)
  const tip = document.createElement('div'); tip.className = 'vzk-sptip'; tip.style.display = 'none'; dom.parentNode.appendChild(tip);
  const showTip = (ev, html) => { if (!html || !ev) { tip.style.display = 'none'; return; } const r = dom.parentNode.getBoundingClientRect(); tip.innerHTML = html; tip.style.display = ''; tip.style.left = (ev.clientX - r.left + 14) + 'px'; tip.style.top = (ev.clientY - r.top + 12) + 'px'; };
  const ray = ev => { const r = dom.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam); return rc; };
  // NÁSTROJ POMÚRNICA (1. 12.): predĺžiť / skrátiť / rozrezať priamo v 3D
  /* po úprave pomúrnice zahodiť len výsledky miest na zmenenej pomúrnici (celé zahodenie = 5 s pri vypnutí režimu, 1. 12.); miesta spojov sa prepočítajú pri vypnutí režimu */
  let POMS = JSON.parse(JSON.stringify(POME.m || {})), POMDIRTY = false;
  const pomInval = () => { const ks = new Set([...Object.keys(POMS), ...Object.keys(POME.m)]), ch = new Set(); ks.forEach(k => { if (JSON.stringify(POMS[k] || null) !== JSON.stringify(POME.m[k] || null)) ch.add(+k); }); POMS = JSON.parse(JSON.stringify(POME.m)); if (!ch.size) return;
    const onP = key => /^ul:/.test(key) && ch.has(+key.split('|')[0].split(':')[2]); [...UFA.keys()].forEach(k => { if (onP(k)) UFA.delete(k); }); for (let j = UPL.length - 1; j >= 0; j--) if (onP(UPL[j].key)) UPL.splice(j, 1); [...UWIDE.keys()].forEach(k => { if (onP(k)) UWIDE.delete(k); }); PCC = null; POMDIRTY = true; };
  const pomContacts = () => { if (!POMDIRTY) return; POMDIRTY = false; ccClear(R); const N = contacts(R); C.splice(0, C.length, ...N); Object.keys(byKey).forEach(k => delete byKey[k]); N.forEach(c => { byKey[c.key] = c; }); };
  const POMT = pomTool({R, G: ctx.G, cam, dom, ray, need, save: () => spSave(), changed: () => { ctx.changed && ctx.changed(); }, mode: on => { if (!on) pomContacts(); grp.visible = !on; if (ctx.pomMode) ctx.pomMode(on); if (!on && ctx.xray) ctx.xray(spView() !== 'plne'); },
    rebuildPom: lenChg => { if (ctx.rebuildPom) ctx.rebuildPom(); if (lenChg !== false) try { pomInval(); } catch (e) { /* cache */ } },
    trussAt: p => trussOver(R, p)});
  if (ctx.onPost) ctx.onPost(() => POMT.post());
  /* ZAVETRENIE – kreslenie a úpravy v 3D (2. 12.); miesta spojov sa prepočítajú pri vypnutí režimu */
  let ZAVDIRTY = false;
  const ZAVT = zavTool({R, G, cam, dom, need, memRole: id => ctx.memRole ? ctx.memRole(id) : null, memInfo: id => ctx.memInfo ? ctx.memInfo(id) : null, memAll: () => ctx.memAll ? ctx.memAll() : [], schema: r => ctx.zavSchema && ctx.zavSchema(r), ray: ev => { const r = dom.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam); return rc; },
    save: () => spSave(), changed: () => { if (ctx.changed) ctx.changed(); }, rebuild: () => { ZAVDIRTY = true; if (ctx.rebuildBr) ctx.rebuildBr(); },
    mode: on => { if (!on && ZAVDIRTY) { ZAVDIRTY = false; ccClear(R); const N = contacts(R); C.splice(0, C.length, ...N); Object.keys(byKey).forEach(k => delete byKey[k]); N.forEach(c => { byKey[c.key] = c; }); PCC = null; } grp.visible = !on; if (ctx.zavMode) ctx.zavMode(on); if (!on) ctx.xray(spView() !== 'plne'); }});
  if (ctx.onPost) ctx.onPost(() => ZAVT.post());
  // úchopové body pozdĺž plochy: stred, uzly (styčníkové dosky), miesta stretu s inými prvkami (± ich líce), konce
  function snapsAlong(el, F, k1) { const out = [], ax = AX[k1], B1 = F.B[ax]; out.push([(B1[0] + B1[1]) / 2, 'stred'], [B1[0], 'začiatok'], [B1[1], 'koniec']);
    if (el.t === 'm' && k1 === 'U') { const S = R.sol[el.k], Fr = R.byMark[S.tm];
      (S.plates || Fr && Fr.plates || []).forEach(p => { if (!p.at) return; const u = F.loc(toWorld(S, [p.at[0], p.at[1], 0]))[0]; if (u > B1[0] - 5 && u < B1[1] + 5) out.push([u, 'uzol']); });
      C.forEach(c => { if (c.k !== el.k) return; const u = F.loc(c.at)[0]; if (u < B1[0] - 5 || u > B1[1] + 5) return; out.push([u, c.kd === 'ul' ? 'os pomúrnice' : c.kd === 'zv' ? 'zavetrenie' : 'styk']); if (c.kd === 'ul') { out.push([u - c.hw, 'líce pomúrnice'], [u + c.hw, 'líce pomúrnice']); } }); }
    if (el.t === 'p' && k1 === 'U') { const us = []; C.forEach(c => { if (c.kd !== 'ul' || !c.key.endsWith(':' + el.i)) return; const u = F.loc(c.at)[0]; us.push(u); out.push([u, 'os väzníka'], [u - c.w2, 'líce väzníka'], [u + c.w2, 'líce väzníka']); });
      us.sort((a, b) => a - b).forEach((u, i) => { if (i && u - us[i - 1] > 100) out.push([(u + us[i - 1]) / 2, 'stred medzi väzníkmi']); }); }
    return out; }
  // kus pod kurzorom: plocha prvku, prichytenie, údaj
  function hoverPiece(ev) { const prk = (L().pr[SPS.P] || {}).k, anch = prk === 'kotva' || prk === 'tyc' || prk === 'hmoz', rc = ray(ev), h = rc.intersectObjects(anch ? pickEl.filter(m => m.userData.el.t === 'p') : pickEl, false)[0]; if (anch && h && h.face && h.face.normal.clone().transformDirection(h.object.matrixWorld).z < 0.7) return null; if (!h) return null; const el = h.object.userData.el, F = elFrame(R, el); if (!F) return null;
    const Pw = [h.point.x * 1000, h.point.y * 1000, h.point.z * 1000], nw = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 0, 1), nv = [nw.x, nw.y, nw.z], ln = [dot(nv, F.U), dot(nv, F.V), dot(nv, F.N)];
    const ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), fa = 'UVN'[ai], f = fa + (ln[ai] > 0 ? '+' : '-'), [k1, k2] = FACE_AX[fa], lp = F.loc(Pw), pr = L().pr[SPS.P] || {};
    // PRICHYTENIE CITLIVO (používateľ: „nie že budem pol kilometra od stredu a hneď ma to hodí na stred – presné, citlivé“): tolerancia v pixeloch obrazovky,
    // mimo bodov krok podľa priblíženia (zblízka 1 mm, zďaleka 5 mm), Alt = bez prichytenia po 1 mm
    const pxmm = E.pxmm(Pw), thr = ev.shiftKey ? 8 / pxmm : -1, step = 1, B1 = F.B[AX[k1]], B2 = F.B[AX[k2]], snap = [];
    let c1 = Math.round(lp[AX[k1]] / step) * step, c2 = Math.round(lp[AX[k2]] / step) * step, rr = 1;
    { // KROK (používateľ: „mimo – po 5 mm, v tesnote po 1 mm“): zaokrúhľuje sa vzdialenosť od najbližšieho prvku okolo, takže kóty vychádzajú okrúhle
      const e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), Nw = norm(F.wd(axVec(f[0], f[1] === '+' ? 1 : -1))), Ar0 = E.around(Pw, [e1w, e2w], Nw, el);
      [0, 1].forEach(i => { const v = lp[AX[i ? k2 : k1]], pr2 = Ar0[i], h = [pr2[0], pr2[1]].filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (!h) return; const sg = h === pr2[0] ? -1 : 1, ref = v + sg * h.d, st = h.d < 60 ? 1 : 5;
        const nv = ref - sg * Math.max(0, Math.round(h.d / st) * st); if (i) c2 = Math.round(nv * 2) / 2; else c1 = Math.round(nv * 2) / 2; }); }
    if ((pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz') && el.t === 'p' && !ev.altKey) { c2 = Math.round((B2[0] + B2[1]) / 2 * 2) / 2; snap.push('stred pomúrnice (Alt = voľne)'); }
    if (ev.shiftKey) { // SHIFT = charakteristické miesta: uzly, osi a líca prvkov (snapsAlong), stred plochy, líca prvkov okolo (lúče) a stred medzi nimi, pri tyčiach aj 4d od okraja
      const e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), fa0 = f[0], sgn = f[1] === '+' ? 1 : -1, Nw = norm(F.wd(axVec(fa0, sgn))), Ar = E.around(Pw, [e1w, e2w], Nw, el), dd = pr.d || 0;
      const cand = [[], []]; snapsAlong(el, F, k1).forEach(([u, n]) => cand[0].push([u, n])); cand[1].push([(B2[0] + B2[1]) / 2, 'stred']);
      [0, 1].forEach(i => { const cur0 = lp[AX[i ? k2 : k1]], pr2 = Ar[i]; if (pr2[0]) cand[i].push([cur0 - pr2[0].d, 'líce: ' + pr2[0].nm]); if (pr2[1]) cand[i].push([cur0 + pr2[1].d, 'líce: ' + pr2[1].nm]); if (pr2[0] && pr2[1]) cand[i].push([cur0 + (pr2[1].d - pr2[0].d) / 2, 'stred medzi ' + pr2[0].nm + ' a ' + pr2[1].nm]);
        if (ROD_KINDS.has(pr.k) && dd) { const m = i === 0 ? 10 : 5, nm = i === 0 ? '10d od konca (EC5)' : '5d od okraja (EC5)'; if (pr2[0] && pr2[0].nm === 'okraj') cand[i].push([cur0 - pr2[0].d + m * dd, nm]); if (pr2[1] && pr2[1].nm === 'okraj') cand[i].push([cur0 + pr2[1].d - m * dd, nm]); } });
      [0, 1].forEach(i => { const v = lp[AX[i ? k2 : k1]]; let b = null; cand[i].forEach(([u, n]) => { const d = Math.abs(v - u); if (d < thr && (!b || d < b.d)) b = {u, n, d}; }); if (b) { if (i) c2 = Math.round(b.u * 2) / 2; else c1 = Math.round(b.u * 2) / 2; snap.push(b.n); } }); }
    let ec5 = null; if (ROD_KINDS.has(pr.k) && pr.d && !(pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz')) {      // STN EN 1995-1-1 tab. 8.2 (klince, skrutky d ≤ 6 ako klince): od konca a3 ≥ 10d, od okraja a4 ≥ 5d
      const d = pr.d, e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), Nw = norm(F.wd(axVec(f[0], f[1] === '+' ? 1 : -1))), Pf = F.w(Object.assign([0, 0, 0], {[AX[k1]]: c1, [AX[k2]]: c2, [AX[f[0]]]: lp[AX[f[0]]]})), Ar = E.around(Pf, [e1w, e2w], Nw, el);
      const own = h => h && h.nm === 'okraj' ? h.d : null, endD = Math.min(...[own(Ar[0][0]), own(Ar[0][1])].filter(v => v != null), 1e9), edgeD = Math.min(...[own(Ar[1][0]), own(Ar[1][1])].filter(v => v != null), 1e9);
      ec5 = {d, endD, edgeD, a3: 10 * d, a4: 5 * d, ok: endD >= 10 * d - 0.5 && edgeD >= 5 * d - 0.5, bad: endD < 3 * d || edgeD < 2.5 * d}; }
    let rot = 0, partner = null;
    if (pr.k === 'uhol' || pr.k === 'spojka') { const P2 = plateSnap(el, F, f, lp, pr, thr); if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; snap.push(P2.nm); } else { if (lp[AX[k2]] - B2[0] < B2[1] - lp[AX[k2]]) { c2 = B2[0]; rr = 1; } else { c2 = B2[1]; rr = -1; } snap.push('hrana'); } }
    else if (pr.k === 'strm') { let P2 = hangerSnap(el, F, f, lp, pr);
      if (!P2) { const B = beamToHost(el, F, lp); if (B) { const P3 = hangerSnap(B.el, B.F, B.f, B.lp, pr); if (P3) { const [h1, h2] = FACE_AX[B.f[0]]; return {el: B.el, F: B.F, f: B.f, c1: P3.c1, c2: P3.c2, rr: 1, rot: P3.rot, partner: P3.el, k1: h1, k2: h2, B1: B.F.B[AX[h1]], B2: B.F.B[AX[h2]], snap: [P3.nm]}; } } }
      if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; snap.push(P2.nm); } }
    let bend = null; if (pr.k === 'pas') { const P2 = plateSnap(el, F, f, lp, pr, thr); if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; bend = P2; snap.push(P2.nm); } else { if (lp[AX[k2]] - B2[0] < B2[1] - lp[AX[k2]]) { c2 = B2[0]; rr = 1; } else { c2 = B2[1]; rr = -1; } snap.push('hrana'); } }
    return {el, F, f, c1, c2, rr, rot, partner, bend, k1, k2, B1, B2, snap, ec5}; }
  // UHOĽNÍK / SPOJKA: rameno A leží na ploche, ohyb sa prichytí na líce susedného prvku (lúče po ploche ± oboch osí, prvý kolmý zásah do 350 mm),
  // rameno B dosadne na to líce; poloha pozdĺž ohybu = myš (stred plochy, uzly, líca), uhoľník celý na ploche
  const ray2 = new THREE.Raycaster();
  function plateSnap(el, F, f, lp, pr, thr) { const fa = f[0], sg = f[1] === '+' ? 1 : -1, ia = AX[fa], [k1, k2] = FACE_AX[fa], lev = sg > 0 ? F.B[ia][1] : F.B[ia][0], w = pr.w || 55, same = o => JSON.stringify(o.userData.el) === JSON.stringify(el);
    let best = null; [[k1, 1], [k1, -1], [k2, 1], [k2, -1]].forEach(([k, d]) => { const ik = AX[k], p0 = lp.slice(); p0[ia] = lev + sg * 1.5; const O = F.w(p0), dv = [0, 0, 0]; dv[ik] = d; const Dw = norm(F.wd(dv));
      ray2.set(new THREE.Vector3(O[0] / 1000, O[1] / 1000, O[2] / 1000), new THREE.Vector3(...Dw)); ray2.far = 0.35;
      const Dv = new THREE.Vector3(...Dw), h = ray2.intersectObjects(pickEl, false).find(x => !same(x.object) && x.face && x.distance > 0.0005 && x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(Dv) < -0.7); if (!h) return;
      const dist = h.distance * 1000; if (!best || dist < best.dist) best = {k, d, ik, dist, el: h.object.userData.el}; });
    if (!best) return null; const ok = best.k === k1 ? k2 : k1, io = AX[ok], Bo = F.B[io], c = lp.slice(); c[best.ik] = lp[best.ik] + best.d * best.dist;
    let v = lp[io]; const mid = (Bo[0] + Bo[1]) / 2; if (thr > 0 && Math.abs(v - mid) < thr) v = mid; else if (thr > 0 && ok === 'U') { let b2 = null; snapsAlong(el, F, 'U').forEach(([u]) => { const dd = Math.abs(v - u); if (dd < thr && (!b2 || dd < b2.dd)) b2 = {u, dd}; }); if (b2) v = b2.u; else v = Math.round(v); } else v = Math.round(v);
    if (Bo[1] - Bo[0] > w) v = Math.max(Bo[0] + w / 2, Math.min(Bo[1] - w / 2, v)); else v = mid; c[io] = v;
    const Rl = [0, 0, 0]; Rl[best.ik] = -best.d; const rot = bestRot(F, f, c, Rl, k1, k2);
    const dv = [0, 0, 0]; dv[best.ik] = best.d; const nO = [0, 0, 0]; nO[ia] = sg;
    return {c1: Math.round(c[AX[k1]] * 2) / 2, c2: Math.round(c[AX[k2]] * 2) / 2, rot, el: best.el, Pw: F.w(c), Dw: norm(F.wd(dv)), nOut: norm(F.wd(nO)), lenOn: best.d > 0 ? lp[best.ik] - F.B[best.ik][0] : F.B[best.ik][1] - lp[best.ik], nm: 'ohyb na líci: ' + elName(best.el).split(' · ').pop()}; }
  // natočenie rot (po 90°), pri ktorom smer R kusu = Rl (lokálne)
  function bestRot(F, f, c, Rl, k1, k2) { let br = 0, be = -2; [0, 90, 180, -90].forEach(r => { const q = pieceLocal(F, {f, c1: c[AX[k1]], c2: c[AX[k2]], rot: r}), e = dot(q.r, Rl); if (e > be) { be = e; br = r; } }); return br || undefined; }
  // bod (mm, svet) leží v inom prvku? (obálka prvku v jeho ráme – rýchle predvyradenie podľa Box3)
  // PRVKY V OKOLÍ (výkon 1. 12.: lúč cez všetky prúty strechy trval – načítanie sa „seklo“); guľa okolo každého prvku sa spočíta raz
  let PBS = null; const nearEls = (P, r) => { if (!PBS) PBS = pickEl.map(m => { m.geometry.computeBoundingSphere(); return m.geometry.boundingSphere; }); const v = new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), rr = r / 1000; return pickEl.filter((m, i) => PBS[i].center.distanceTo(v) < rr + PBS[i].radius); };
  let PBX = null; function inEl(P, skip) { if (!PBX) PBX = pickEl.map(m => new THREE.Box3().setFromObject(m)); const v = new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), sk = JSON.stringify(skip);
    const LST = NEARL || pickEl; for (let j = 0; j < LST.length; j++) { const i = NEARL ? pickEl.indexOf(LST[j]) : j; if (!PBX[i].containsPoint(v)) continue; const el = pickEl[i].userData.el; if (JSON.stringify(el) === sk) continue; const Fe = elFrame(R, el); if (!Fe) continue; const l = Fe.loc(P);
      if (l.every((x, j) => x >= Fe.B[j][0] - 0.5 && x <= Fe.B[j][1] + 0.5)) return el; } return null; }
  // ukázal na nosník → nájdi líce hostiteľa pri jeho konci (lúč osou nosníka z jeho stredu, prvý kolmý zásah do 600 mm)
  function beamToHost(el, F, lp) { const c = [lp[0], (F.B[1][0] + F.B[1][1]) / 2, (F.B[2][0] + F.B[2][1]) / 2], O = F.w(c); let best = null;
    [1, -1].forEach(d => { const Dw = norm(F.wd([d, 0, 0])), Dv = new THREE.Vector3(...Dw); ray2.set(new THREE.Vector3(O[0] / 1000, O[1] / 1000, O[2] / 1000), Dv); ray2.far = 0.6;
      ray2.intersectObjects(pickEl, false).forEach(h => { if (best && h.distance >= best.d) return; const e2 = h.object.userData.el; if (JSON.stringify(e2) === JSON.stringify(el) || !h.face) return; const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.dot(Dv) > -0.7) return; best = {d: h.distance, h, e2, n}; }); });
    if (!best) return null; const F2 = elFrame(R, best.e2); if (!F2) return null; const nv = [best.n.x, best.n.y, best.n.z], ln = [dot(nv, F2.U), dot(nv, F2.V), dot(nv, F2.N)], ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0);
    const P = [best.h.point.x * 1000, best.h.point.y * 1000, best.h.point.z * 1000]; return {el: best.e2, F: F2, f: 'UVN'[ai] + (ln[ai] > 0 ? '+' : '-'), lp: F2.loc(P)}; }
  // STRMEŇ: plocha = líce hostiteľa; nájde prvok, ktorý do plochy naráža (lúče von z plochy okolo myši) → stred strmeňa na jeho osi, dno na jeho spodku
  function hangerSnap(el, F, f, lp, pr) { const fa = f[0], sg = f[1] === '+' ? 1 : -1, ia = AX[fa], [k1, k2] = FACE_AX[fa], lev = sg > 0 ? F.B[ia][1] : F.B[ia][0], same = o => JSON.stringify(o.userData.el) === JSON.stringify(el), nOut = [0, 0, 0]; nOut[ia] = sg; const Nw = norm(F.wd(nOut));
    const hitAt = (u, v) => { const p0 = [0, 0, 0]; p0[AX[k1]] = u; p0[AX[k2]] = v; p0[ia] = lev + sg * 4; const e = inEl(F.w(p0), el), Fe = e && elFrame(R, e); return Fe && Math.abs(dot(Fe.U, Nw)) > 0.6 ? e : null; };
    let u0 = lp[AX[k1]], v0 = lp[AX[k2]], e0 = hitAt(u0, v0); if (!e0) { for (let r = 10; r <= 200 && !e0; r += 10) for (const [du, dv] of [[r, 0], [-r, 0], [0, r], [0, -r], [r, r], [-r, r], [r, -r], [-r, -r]]) { const e = hitAt(u0 + du, v0 + dv); if (e) { e0 = e; u0 += du; v0 += dv; break; } } } if (!e0) return null; const key = JSON.stringify(e0), isE = (u, v) => { const e = hitAt(u, v); return e && JSON.stringify(e) === key; };
    const span = (fx) => { let a = 0, b = 0; while (a > -400 && fx(a - 4)) a -= 4; while (b < 400 && fx(b + 4)) b += 4; return [a, b]; };
    const [ua, ub] = span(d => isE(u0 + d, v0)), [va, vb] = span(d => isE(u0, v0 + d)); const cu = u0 + (ua + ub) / 2, wU = ub - ua, wV = vb - va;
    // dno strmeňa = spodok prvku (os N, alebo kratší rozmer), šírka = druhý rozmer
    const vert = k2 === 'N' || (k1 !== 'N' && wV >= wU); const c = [0, 0, 0]; if (vert) { c[AX[k1]] = cu; c[AX[k2]] = v0 + va; } else { c[AX[k2]] = v0 + (va + vb) / 2; c[AX[k1]] = u0 + ua; }
    const Rl = [0, 0, 0]; Rl[AX[vert ? k2 : k1]] = 1; const rot = bestRot(F, f, c, Rl, k1, k2);
    return {c1: Math.round(c[AX[k1]] * 10) / 10, c2: Math.round(c[AX[k2]] * 10) / 10, rot, el: e0, nm: `strmeň na ${elName(e0).split(' · ').pop()} (${Math.round(vert ? wU : wV)} mm)`}; }
  function tipFor(o) { const pr = L().pr[SPS.P] || {}; return `<b>${esc(pr.sk || '')}</b>${o.snap.length ? ' · <span class="sn">' + esc(o.snap.join(', ')) + '</span>' : ''}<br>${esc(o.F.nm)} · ${AXN[o.k1]} ${fm(o.c1 - o.B1[0])} / ${fm(o.B1[1] - o.c1)} · ${AXN[o.k2]} ${fm(o.c2 - o.B2[0])} / ${fm(o.B2[1] - o.c2)}`; }
  function showGhost(o) { clear(ghost); if (!o || !o.s) { need(); return; } const s = o.s, gs = pieceGeos(R, s, L(), true); if (!gs) return;
    const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); gs.forEach(x => ghost.add(new THREE.Mesh(x.g, m)));
    const F = o.F, q = pieceLocal(F, s), P0 = F.w(q.p), e1 = norm(F.wd(q.e1)), e2 = norm(F.wd(q.e2)), A1 = o.B1, ln = 60;
    // tenký kríž na ploche + čiara po celej ploche v smere osi (vidno polohu voči koncom)
    const pts = [add(P0, mul(e2, -ln)), add(P0, mul(e2, ln)), F.w(Object.assign([...q.p], {[AX[q.k1]]: A1[0]})), F.w(Object.assign([...q.p], {[AX[q.k1]]: A1[1]}))].map(p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000));
    void e1; ghost.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: 0xB8475E, depthTest: false, transparent: true, opacity: 0.7}))); need(); }
  function hoverType(ev) { const ty = L().ty[SPS.T]; const rc = ray(ev), h = rc.intersectObjects(pickEl, false)[0]; if (!h) return null; const P = [h.point.x * 1000, h.point.y * 1000, h.point.z * 1000]; let best = null; const H = SPS.Thalf;
    C.forEach(c => { if (ty && ty.kd !== '*' && ty.kd !== c.kd) return;
      if (ty && ty.it && c.kd === 'vv' && tyLevels(ty, L(), c.kd)) {      // dvojúrovňový detail: spodná a horná časť sú samostatné ciele; po prvej časti len druhá úroveň toho istého námetku
        ['d', 'h'].forEach(lv => { if (lv === 'h' && c.zT == null) return; if (H && (lv === H.lv || c.k !== H.k)) return; const ref = typeCenter(tyHalf(ty, L(), c.kd, lv), c, L()), d = Math.hypot(...sub(P, ref)) - (H && c.key === H.key ? 150 : 0); if (d < 700 && (!best || d < best.d)) best = {c, d, lv}; }); return; }
      if (H) return; const ref = ty && ty.it ? typeCenter(ty, c, L()) : add(c.at, mul(c.Z, (c.hB || 100) / 2)), d = Math.hypot(...sub(P, ref)); if (d < 700 && (!best || d < best.d)) best = {c, d}; });
    if (!best) return null; if (!best.lv) return best.c; const o = Object.create(best.c); o._lv = best.lv; return o; }
  // TYP (DETAIL) VOĽNE: detail ide za myšou v rovine miesta spoja (na pomúrnici vodorovne, pri väzníku na väzníku po líci hostiteľa, pri zavetrení po páse),
  // kóty k prvkom okolo; SHIFT = presné miesto spoja, líca prvkov okolo a stred medzi nimi (+ stred pomúrnice)
  function typePlane(c) { const Z = [0, 0, 1]; if (c.kd === 'vv') return {axes: [c.Y, Z], N: mul(c.X, -1), ix: [1, 2]}; if (c.kd === 'zv') return {axes: [c.X, Z], N: c.Y, ix: [0, 2]}; return {axes: [c.X, c.Y], N: Z, ix: [0, 1]}; }
  function typeRef(s) { const c = byKey[s.key], ty = L().ty[s.t]; if (!c || !ty) return null; const T = typePlane(c); return Object.assign({P: typeCenter(ty, cOf(s, c), L())}, T); }
  function typeDp(ev, c) { const ty = L().ty[SPS.T]; if (!ty) return null; const T = typePlane(c), ce = typeCenter(ty, c, L()), ry = ray(ev).ray, pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...T.N), new THREE.Vector3(ce[0] / 1000, ce[1] / 1000, ce[2] / 1000)), hit = new THREE.Vector3();
    if (!ry.intersectPlane(pl, hit)) return null; const P = [hit.x * 1000, hit.y * 1000, hit.z * 1000], rel = sub(P, ce); let u = [dot(rel, T.axes[0]), dot(rel, T.axes[1])]; const sn = [];
    if (Math.hypot(u[0], u[1]) > 900) return null;
    { const Ar0 = E.around(P, T.axes, T.N, null), pm = E.pxmm(P); u = u.map((v, i) => { const pr2 = Ar0[i], h = [pr2[0], pr2[1]].filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (!h) return Math.round(v / 5) * 5; const sg = h === pr2[0] ? -1 : 1, ref = v + sg * h.d, st = h.d < 60 ? 1 : 5; return Math.round((ref - sg * Math.round(h.d / st) * st) * 2) / 2; }); }
    if (ev.shiftKey) { const tol = 8 / E.pxmm(P), Ar = E.around(P, T.axes, T.N, null);
      [0, 1].forEach(i => { const v = dot(rel, T.axes[i]), cand = [[0, 'presne miesto spoja']]; if (c.kd === 'ul' && i === 0) cand.push([-dot(sub(ce, c.at), c.X), 'stred pomúrnice']); const pr2 = Ar[i];
        if (pr2[0]) cand.push([v - pr2[0].d, 'líce: ' + pr2[0].nm]); if (pr2[1]) cand.push([v + pr2[1].d, 'líce: ' + pr2[1].nm]); if (pr2[0] && pr2[1]) cand.push([v + (pr2[1].d - pr2[0].d) / 2, 'stred medzi ' + pr2[0].nm + ' a ' + pr2[1].nm]);
        let b = null; cand.forEach(([x, n]) => { const d = Math.abs(v - x); if (d < tol && (!b || d < b.d)) b = {x, n, d}; }); if (b) { u[i] = Math.round(b.x * 2) / 2; sn.push(b.n); } }); }
    const Pf = add(ce, add(mul(T.axes[0], u[0]), mul(T.axes[1], u[1]))); E.clearAll(); E.aroundDims(Pf, T.axes, T.N, E.around(Pf, T.axes, T.N, null), false); E.infoAdd(`<b>${esc(SPS.T)}</b> · ${esc(c.kd === 'ul' ? c.tm + ' na pomúrnici' : c.kd === 'vv' ? c.tm + ' na ' + c.host : 'zavetrenie · ' + c.tm)}`); if (sn.length) E.infoAdd('<span class="sn">' + esc(sn.join(', ')) + '</span>');
    const dp = [0, 0, 0]; dp[T.ix[0]] += u[0]; dp[T.ix[1]] += u[1]; return Math.abs(u[0]) < 0.05 && Math.abs(u[1]) < 0.05 ? null : dp.map(v => Math.round(v * 10) / 10); }
  function showType(c, all) { clear(hov); clear(ghost); if (!c) { need(); return; } const ty = L().ty[SPS.T]; const list = all ? C.filter(o => sameKey(o) === sameKey(c)) : [c];
    const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6});
    list.slice(0, 60).forEach(o => typeShapesFit(c._lv && !all ? tyHalf(ty, L(), c.kd, c._lv) : ty, cOf(cur && cur.dp ? {dp: cur.dp} : null, o) || o, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m)))); need(); }
  let cur = null;
  function move(ev) {
    if (!SPS.on) return; if (POMT && POMT.move(ev)) return; if (ZAVT && ZAVT.move(ev)) return;
    if (SPS.P) { cur = hoverPiece(ev); if (cur) cur.s = E.hover(cur, SPS.P, ev.altKey); else E.hover(null); showGhost(cur); showTip(null, ''); dom.style.cursor = cur ? 'none' : 'crosshair'; return; }
    if (SPS.T) { const c = hoverType(ev); cur = c ? Object.assign(Object.create(c), {dp: c.kd === 'ul' || ev.altKey ? typeDp(ev, c) : null}) : null; if (!c) E.clear(); showType(c, ev.ctrlKey || ev.metaKey); if (!cur || !cur.dp && !ev.shiftKey) showTip(ev, c ? `<b>${esc(SPS.T)}</b> · ${esc(c.kd === 'ul' ? c.tm + ' na pomúrnici' : c.kd === 'vv' ? c.tm + ' na ' + c.host : 'zavetrenie · ' + c.tm)}${c._lv ? ' · <b>' + (c._lv === 'h' ? 'horná časť (horný pás)' : 'spodná časť (spodný pás)') + '</b>' + (SPS.Thalf ? ' – 2. klik' : ' – 1. klik, potom druhá časť') : ''}${ev.ctrlKey || ev.metaKey ? ' · všetky rovnaké (' + C.filter(o => sameKey(o) === sameKey(c)).length + ')' : ''}` : ''); dom.style.cursor = c ? 'copy' : 'crosshair'; return; }
    showTip(ev, ''); }
  function leave() { showTip(null, ''); if (SPS.P || SPS.T) clear(ghost); clear(hov); if (E && SPS.P) E.hover(null); need(); }      // náhľad štandardov (oranžový) pri pohybe ostáva
  // rovnaký detail na susednom mieste toho istého väzníka (roh dvoch pomúrnic – dve miesta tesne pri sebe) sa nekladie dvakrát (25WW22: prekryté uhoľníky)
  function dupNear(t, key) { const c = byKey[key]; if (!c) return false; return SPS.SP.list.some(s => s.t === t && s.key !== key && byKey[s.key] && byKey[s.key].k === c.k && byKey[s.key].kd === c.kd && Math.hypot(...sub(byKey[s.key].at, c.at)) < 250); }
  function placeType(c, all) {
    if (c._lv && !all) { const H = SPS.Thalf, other = c._lv === 'h' ? 'd' : 'h';
      if (H && H.key === c.key) { SPS.SP.list = SPS.SP.list.filter(x => x.id !== H.id); SPS.SP.list.push({id: uid(), t: SPS.T, key: c.key}); SPS.Thalf = null; spStatus(SPS.T + ' – položené hore aj dole'); }
      else { const id = uid(); SPS.SP.list.push({id, t: SPS.T, key: c.key, lv: c._lv}); if (H) { SPS.Thalf = null; spStatus(SPS.T + ' – druhá časť položená'); } else { SPS.Thalf = {lv: c._lv, key: c.key, k: c.k, id}; spStatus(`${SPS.T}: ${c._lv === 'h' ? 'horná' : 'spodná'} časť položená – teraz klikni ${other === 'h' ? 'hore (horný pás)' : 'dole (spodný pás)'} · Esc = nechať len túto časť`); } }
      E.clear(); spSave(); rebuild(); ctx.changed && ctx.changed(); return; }
    const list = all ? C.filter(o => sameKey(o) === sameKey(c)) : [c];
    const dp = cur && cur.dp; list.forEach(o => { if (!dp && (SPS.SP.list.some(s => s.key === o.key && s.t === SPS.T) || dupNear(SPS.T, o.key))) return; SPS.SP.list.push(Object.assign({id: uid(), t: SPS.T, key: o.key}, dp ? {dp} : {})); }); E.clear(); spSave(); rebuild(); ctx.changed && ctx.changed(); }
  function click(ev, rc) { if (SPS.ana && SPS.anaTool && !SPS.mod) return zatClick(rc); if (SPS.ana && !SPS.mod) { const id = zatPick(rc); if (id || SPS.anaLd) { SPS.anaLd = id || null; if (id) { rebuild(); ctx.changed && ctx.changed(); return true; } } } if (SPS.ro) return false;      /* prehliadač – bez úprav */ if (POMT && POMT.click(ev)) return true; if (ZAVT && ZAVT.click(ev)) return true;
    if (SPS.on && SPS.P) { const o = hoverPiece(ev); if (o && o.ec5 && o.ec5.bad && !ev.altKey) { spStatus(`Tu sa nedá: od ${o.ec5.endD < 3 * o.ec5.d ? 'konca ' + Math.round(o.ec5.endD) + ' mm (min. ' + o.ec5.a3 + ')' : 'okraja ' + Math.round(o.ec5.edgeD) + ' mm (min. ' + o.ec5.a4 + ')'} – Alt + klik = položiť aj tak`, true); return true; } if (o) { const h = E.hover(o, SPS.P, ev.altKey) || {pr: SPS.P}, pr = L().pr[h.pr] || {}, s = {id: uid(), pr: h.pr, el: o.el, f: o.f, c1: o.c1, c2: o.c2}; if (o.rr !== 1) s.rr = o.rr; if (o.rot) s.rot = o.rot; if (h.nd) s.nd = h.nd;
      if (pr.k === 'pas' && o.bend) { const Lt = pr.l || 300, L1 = Math.round(Math.max(40, Math.min(Lt - 40, Math.min(o.bend.lenOn || 150, 150)))); s.len = L1; s.nd = o.bend.el; const F2 = elFrame(R, o.bend.el);
        if (F2) { const nv = mul(o.bend.Dw, -1), ln = [dot(nv, F2.U), dot(nv, F2.V), dot(nv, F2.N)], ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), f2 = 'UVN'[ai] + (ln[ai] > 0 ? '+' : '-'), [h1, h2] = FACE_AX[f2[0]], c = F2.loc(o.bend.Pw), Rl = [dot(o.bend.nOut, F2.U), dot(o.bend.nOut, F2.V), dot(o.bend.nOut, F2.N)];
          const sub = {id: uid(), pr: h.pr, el: o.bend.el, f: f2, c1: Math.round(c[AX[h1]] * 10) / 10, c2: Math.round(c[AX[h2]] * 10) / 10, len: Lt - L1, sub: 1, nd: o.el, of: s.id}; const r2 = bestRot(F2, f2, c, Rl, h1, h2); if (r2) sub.rot = r2; SPS.SP.list.push(sub); } } if (!(ev.ctrlKey || ev.metaKey)) { SPS.P = null; dom.style.cursor = ''; E.hover(null); clear(ghost); toolView(); }
      // uhoľník oproti inému uhoľníku na tom istom mieste a tenké rezivo (klince by sa stretli) → odsadiť o 10 mm
      if (pr.k === 'uhol' || pr.k === 'spojka') { const opp = o.f[0] + (o.f[1] === '+' ? '-' : '+'), F = o.F, th = F.B[AX[o.f[0]]][1] - F.B[AX[o.f[0]]][0];
        if (th < 2 * 40 && SPS.SP.list.some(x => x.pr && JSON.stringify(x.el) === JSON.stringify(o.el) && x.f === opp && Math.abs(x.c1 - s.c1) < 12)) s.c1 += 10; }
      SPS.SP.list.push(s); SPS.sel = s.id; SPS.msel = []; spSave(); rebuild(); ctx.changed && ctx.changed(); } return true; }
    if (SPS.on && SPS.T) { const c = hoverType(ev); if (c) { cur = Object.assign(Object.create(c), {dp: c.kd === 'ul' || ev.altKey ? typeDp(ev, c) : null}); placeType(c, ev.ctrlKey || ev.metaKey); } return true; }
    const h = rc.intersectObjects(pickSp, false)[0];
    if (h) { const id = h.object.userData.spid, s = SPS.SP.list.find(x => x.id === id);
      if (s && s.t && !SPS.mod && !ev.shiftKey && SPS.node !== s.key) { SPS.node = s.key; SPS.sel = null; SPS.msel = []; SPS.on = true; rebuild(); ctx.changed && ctx.changed(); return true; }
      if (ev.shiftKey && s) { const L2 = new Set(SPS.msel); if (SPS.sel) L2.add(SPS.sel); L2.has(id) ? L2.delete(id) : L2.add(id); SPS.msel = [...L2]; SPS.sel = null; }
      else { SPS.sel = id; SPS.msel = []; }
      SPS.on = true; rebuild(); ctx.changed && ctx.changed(); return true; }
    // výber drevených prvkov, ktoré sa spájajú (klik = jeden, Shift + klik = pridať / odobrať) → Modelár spoja
    if (SPS.on && !SPS.mod && !ev.shiftKey) { const hw = rc.intersectObjects(pickEl, false)[0]; if (hw) { const el = hw.object.userData.el, same = SPS.elSel && JSON.stringify(SPS.elSel) === JSON.stringify(el); SPS.elSel = same ? null : el; SPS.elPick = el.t === 'm' ? (/Horn/.test(((R.sol[el.k] || {}).members || [])[el.mi] && R.sol[el.k].members[el.mi].kind || '') ? 'h' : /Doln/.test(((R.sol[el.k] || {}).members || [])[el.mi] && R.sol[el.k].members[el.mi].kind || '') ? 'd' : '') : ''; SPS.node = null; SPS.sel = null; SPS.msel = []; SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; } }
    if (SPS.on && !SPS.mod) { const hw = rc.intersectObjects(pickEl, false)[0]; if (hw) { const el = hw.object.userData.el, W0 = SPS.wsel || [], i = W0.findIndex(e => JSON.stringify(e) === JSON.stringify(el));
        SPS.wsel = ev.shiftKey ? (i >= 0 ? W0.filter((e, j) => j !== i) : W0.concat([el])) : (i >= 0 && W0.length === 1 ? [] : [el]); SPS.sel = null; SPS.msel = []; rebuild(); ctx.changed && ctx.changed(); return true; } }
    // klik mimo = zrušiť každý výber (kus, viac kusov, drevo, prvok, uzol) – používateľ: „ak kliknem mimo, neodznačia sa“
    if (SPS.sel || SPS.msel.length || SPS.elSel || SPS.node || SPS.hlKeys || (SPS.wsel || []).length && !SPS.mod) { SPS.sel = null; SPS.msel = []; SPS.elSel = null; SPS.node = null; SPS.hlKeys = null; SPS.hlKey = null; previewType(null, ''); if (!SPS.mod) SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return !!SPS.on; } return !!SPS.on; }
  function key(ev) { if (POMT && POMT.key(ev)) return true; if (ZAVT && ZAVT.key(ev)) return true;
    /* Tab = prepínanie 3D / Pôdorys (vaznik.js) – prepínanie viditeľnosti tabom zrušené 3. 12. */
    if (ev.key === 'Escape' && SPS.Thalf) { SPS.Thalf = null; spStatus('Ostala len jedna časť detailu (polovica sa počíta vo výpise ako ½).'); return true; }
    if (!SPS.ro && (ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z' || ev.key === 'y')) { const ok = (ev.key === 'y' || ev.shiftKey) ? spRedo() : spUndo(); if (ok) { rebuild(); ctx.changed && ctx.changed(); } return true; }
    if (ev.key === 'Escape' && SPS.elSel && !SPS.node && !SPS.P && !SPS.T && !SPS.sel) { SPS.elSel = null; SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && SPS.node && !SPS.P && !SPS.T && !SPS.sel) { SPS.node = null; clear(ghost); rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && !SPS.mod && (SPS.wsel || []).length && !SPS.P && !SPS.T) { SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && SPS.mod && !SPS.P && !SPS.T && !SPS.sel && !SPS.msel.length) { ctx.closeMod && ctx.closeMod(); return true; }
    if (ev.key === 'Escape') { if (SPS.P || SPS.T) { SPS.P = SPS.T = null; leave(); E.clear(); dom.style.cursor = ''; toolView(); ctx.changed && ctx.changed(); return true; } if (SPS.sel || SPS.msel.length) { SPS.sel = null; SPS.msel = []; rebuild(); ctx.changed && ctx.changed(); return true; } return false; }
    if (!SPS.ro && (ev.key === 'Delete' || ev.key === 'Backspace') && (SPS.sel || SPS.msel.length)) { const del = new Set([SPS.sel, ...SPS.msel]); SPS.SP.list = SPS.SP.list.filter(x => !del.has(x.id) && !del.has(x.of)); SPS.sel = null; SPS.msel = []; spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    if (SPS.msel.length > 1 && /^Arrow/.test(ev.key)) { const st = ev.shiftKey ? 10 : 1; SPS.SP.list.filter(x => SPS.msel.includes(x.id) && x.pr).forEach(x => { if (ev.key === 'ArrowLeft') x.c1 -= st; if (ev.key === 'ArrowRight') x.c1 += st; if (ev.key === 'ArrowUp') x.c2 += st; if (ev.key === 'ArrowDown') x.c2 -= st; }); spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    const s = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel); if (!s) return false;
    if (s.pr && /^Arrow/.test(ev.key)) { const st = ev.shiftKey ? 10 : 1; if (ev.key === 'ArrowLeft') s.c1 -= st; if (ev.key === 'ArrowRight') s.c1 += st; if (ev.key === 'ArrowUp') s.c2 += st; if (ev.key === 'ArrowDown') s.c2 -= st; spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    return false; }
  // svet (P, D, R) → kus na ploche prvku (hľadá plochu pod bodom proti osi D)
  function toElemPiece(P, D, Rr, extra) { const o = new THREE.Vector3((P[0] - D[0] * 4) / 1000, (P[1] - D[1] * 4) / 1000, (P[2] - D[2] * 4) / 1000), rc = new THREE.Raycaster(o, new THREE.Vector3(...D).normalize(), 0, 0.03);
    const h = rc.intersectObjects(pickEl, false)[0]; if (!h) return null; const el = h.object.userData.el, F = elFrame(R, el); if (!F) return null;
    const nw = h.face.normal.clone().transformDirection(h.object.matrixWorld), ln = [dot([nw.x, nw.y, nw.z], F.U), dot([nw.x, nw.y, nw.z], F.V), dot([nw.x, nw.y, nw.z], F.N)];
    const ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), fa = 'UVN'[ai], f = fa + (ln[ai] > 0 ? '+' : '-'), [k1, k2] = FACE_AX[fa], lp = F.loc(P);
    const s = Object.assign({id: uid(), el, f, c1: Math.round(lp[AX[k1]] * 10) / 10, c2: Math.round(lp[AX[k2]] * 10) / 10}, extra);
    // sklon a natočenie: nájsť uhly, pri ktorých sa os a smer kusu zhodujú
    const Dl = [dot(D, F.U), dot(D, F.V), dot(D, F.N)], Rl = [dot(Rr, F.U), dot(Rr, F.V), dot(Rr, F.N)]; let bestE = Infinity, bestA = [0, 0];
    for (let a1 = -85; a1 <= 85; a1 += 5) for (let a2 = -85; a2 <= 85; a2 += 5) { const q = pieceLocal(F, Object.assign({}, s, {a1, a2})), e = Math.hypot(...sub(q.d, Dl)); if (e < bestE) { bestE = e; bestA = [a1, a2]; } }
    for (let st = 2.5; st >= 0.1; st /= 2) { let imp = true; while (imp) { imp = false; for (const [x, y] of [[st, 0], [-st, 0], [0, st], [0, -st]]) { const t = [bestA[0] + x, bestA[1] + y], q = pieceLocal(F, Object.assign({}, s, {a1: t[0], a2: t[1]})), e = Math.hypot(...sub(q.d, Dl)); if (e < bestE - 1e-9) { bestE = e; bestA = t; imp = true; } } } }
    if (Math.abs(bestA[0]) > 0.05) s.a1 = Math.round(bestA[0] * 10) / 10; if (Math.abs(bestA[1]) > 0.05) s.a2 = Math.round(bestA[1] * 10) / 10;
    const q0 = pieceLocal(F, s), cr = cross(q0.r, Rl), ang = Math.atan2(dot(cr, q0.d), dot(q0.r, Rl)) * 180 / Math.PI; if (Math.abs(ang) > 0.5) s.rot = Math.round(ang * 10) / 10;
    return s; }
  // typ → kusy (na úpravu v 3D)
  function explode(id) { const s = SPS.SP.list.find(x => x.id === id), Lb = L(), ty = s && Lb.ty[s.t], c = s && cOf(s, byKey[s.key]); if (!ty || !c) return 0; const out = [];
    typePc(ty, Lb, c.kd).forEach(q => { let {P, D, R: Rr} = pcResolve(q, c); if (q.zvb && c.kd === 'zv') P = sub(P, mul(c.Y, c.hB || 30)); const extra = {pr: q.pr, g: {t: s.t, key: s.key}}; if (q.acc) extra.acc = q.acc; if (q.kl != null) extra.kl = q.kl; if (q.len) extra.len = q.len; if (q.sub) extra.sub = 1;
      const e = toElemPiece(P, D, Rr, extra); if (e) out.push(e); });
    if (!out.length) return 0; SPS.SP.list = SPS.SP.list.filter(x => x !== s).concat(out); SPS.sel = null; SPS.msel = out.map(x => x.id); spSave(); rebuild(); return out.length; }
  // vybraté kusy → typ spoja (poloha v ráme najbližšieho miesta spoja)
  function asType(ids) { const Lb = L(), P = SPS.SP.list.filter(x => ids.includes(x.id) && x.pr).flatMap(rowsOf), Wp = P.map(s => ({s, w: pieceWorld(R, s)})).filter(o => o.w); if (!Wp.length) return null;
    const cen = mul(Wp.reduce((a, o) => add(a, o.w.P), [0, 0, 0]), 1 / Wp.length); let best = null; C.forEach(c => { const d = Math.hypot(...sub(cen, c.at)); if (!best || d < best.d) best = {c, d}; }); if (!best || best.d > 900) return null;
    const c = best.c, pc = Wp.map(({s, w}) => pcFromWorld(w.P, w.D, w.R, c, Object.assign({pr: s.pr}, s.acc ? {acc: s.acc} : {}, s.kl != null ? {kl: s.kl} : {}, s.len ? {len: s.len} : {}, s.sub ? {sub: 1} : {})));
    const cnt = {}; P.forEach(s => { if (s.sub) return; cnt[s.pr] = (cnt[s.pr] || 0) + 1; (s.acc || []).forEach(a => { cnt[a.pr] = (cnt[a.pr] || 0) + (a.n || 1); }); const pr = Lb.pr[s.pr]; if (pr && (pr.k === 'uhol' || pr.k === 'spojka')) { const kl = s.kl != null ? s.kl : 4, kp = Object.values(Lb.pr).find(p => p.k === 'klin'); if (kp && kl) cnt[kp.id] = (cnt[kp.id] || 0) + kl * 2; } });
    return {c, pc, it: Object.entries(cnt).map(([pr, n]) => ({pr, n})), grp: P.find(s => s.g) && P.find(s => s.g).g}; }
  function commitType(ids, meta, bump) { const r = asType(ids); if (!r) return null; const old = lib(true).ty[meta.id]; const ty = Object.assign({}, bump && old ? old : {}, {id: meta.id, g: meta.g || meta.id[0] || 'I', kd: r.c.kd, sk: meta.sk || '', it: r.it, pc: r.pc}); ['cat', 'ht'].forEach(k => { if (meta[k]) ty[k] = meta[k]; else if (meta[k] === '') delete ty[k]; }); { const sb = subOf(r.c); if (sb && !(bump && old && old.sub === '')) ty.sub = sb;  } delete ty.hist; saveType(ty, bump); if (bump) spUpdateTypes([meta.id]);
    SPS.SP.list = SPS.SP.list.filter(x => !ids.includes(x.id)); SPS.SP.list.push({id: uid(), t: ty.id, key: r.c.key}); SPS.msel = []; SPS.sel = null; spSave(); rebuild(); return ty; }
  // otvoriť modelár pri spoji / kuse (dvojklik na spoj, tlačidlo Upraviť v modelári)
  function openAt(id) { const s = SPS.SP.list.find(x => x.id === id); if (!s || !ctx.openMod) return false; let P, X;
    if (s.pr) { const w = pieceWorld(R, s); if (!w) return false; P = w.P; const U = w.F.U, l = Math.hypot(U[0], U[1]); X = l > 0.2 ? [U[0] / l, U[1] / l, 0] : [1, 0, 0]; }
    else { const c = byKey[s.key]; if (!c) return false; P = c.at; X = c.X; }
    ctx.openMod({P, X, Y: [-X[1], X[0], 0], key: s.key || null, els: s.pr ? [s.el].concat(s.nd ? [s.nd] : []) : []}); SPS.sel = id; rebuild(); ctx.changed && ctx.changed(); return true; }
  // kus na protiľahlú plochu toho istého prvku (obojstranné uhoľníky, THT z oboch strán); tenký prvok → odsadiť o 10 mm, aby sa klince nestretli
  function mirror(id) { const s = SPS.SP.list.find(x => x.id === id); if (!s || !s.pr) return null; const F = elFrame(R, s.el); if (!F) return null; const q = pieceLocal(F, s), f2 = s.f[0] + (s.f[1] === '+' ? '-' : '+'), [k1, k2] = FACE_AX[s.f[0]];
    const c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.f = f2; delete c.rot; delete c.rr; const pr = L().pr[s.pr] || {}, th = F.B[AX[s.f[0]]][1] - F.B[AX[s.f[0]]][0];
    let br = 0, be = -2; [0, 90, 180, -90].forEach(r => [1, -1].forEach(rr => { const e = dot(pieceLocal(F, Object.assign({}, c, {rot: r, rr})).r, q.r); if (e > be + 1e-6) { be = e; br = [r, rr]; } })); if (br[0]) c.rot = br[0]; if (br[1] === -1) c.rr = -1;
    if ((pr.k === 'uhol' || pr.k === 'spojka' || ROD_KINDS.has(pr.k)) && th < 80) { const ax = Math.abs(q.r[AX[k1]]) > 0.7 ? 'c2' : 'c1'; c[ax] += 10; }
    SPS.SP.list.push(c); SPS.sel = c.id; spSave(); rebuild(); ctx.changed && ctx.changed(); return c; }
  // počas kladenia drevo, betón a styčníkové plechy priesvitné (ako v modelári); po skončení podľa zvoleného pohľadu
  function toolView() { if (!ctx.xray) return; const on = !!(SPS.P || SPS.T); if (on) ctx.xray(true, SPS.mod ? 0.06 : 0.3); else ctx.xray(spView() !== 'plne', SPS.mod ? 0.06 : undefined); }
  // pravé tlačidlo (bez ťahania) = koniec kladenia
  let rd = null; const rdn = ev => { if (ev.button === 2) rd = [ev.clientX, ev.clientY]; }, rup = ev => { if (ev.button !== 2 || !rd || SPS.ro) return; const mv = Math.hypot(ev.clientX - rd[0], ev.clientY - rd[1]); rd = null; if (mv > 4 || !(SPS.P || SPS.T)) return; SPS.P = SPS.T = null; leave(); E.clear(); dom.style.cursor = ''; toolView(); ctx.changed && ctx.changed(); };
  dom.addEventListener('pointerdown', rdn); dom.addEventListener('pointerup', rup); dom.addEventListener('contextmenu', ev => { if (SPS.P || SPS.T) ev.preventDefault(); });
  const dbl = ev => { if (!SPS.on || SPS.ro) return; const h = ray(ev).intersectObjects(pickSp, false)[0]; if (h && openAt(h.object.userData.spid)) { ev.preventDefault(); return; }
    if (!SPS.mod) { const c = hoverType(ev); if (c && ctx.openMod) { ctx.openMod({P: c.at, X: c.X, Y: c.Y, key: c.key, els: []}); } } };
  dom.addEventListener('dblclick', dbl);
  // ---------------------------------------------------------------- KONTROLA (pohľad Kontrola): časť prostriedku, ktorá kotví (v protikuse / v podklade), červeno + mm;
  // zoznam kusov v uzle s hĺbkou a stavom (EC5 8.3: skrutka / konvex ≥ 6d v protikuse, hladký klinec 8d; svorník musí prejsť a mať miesto na maticu; kotva ≥ 8d v podklade)
  const kgrp = new THREE.Group(); kgrp.renderOrder = 30; G.add(kgrp);
  function rodsHere() { const Lb = L(), out = [], near = P => !SPS.mod ? true : nearMod(P) && Math.hypot(...sub(P, SPS.mod.P)) < 900;
    SPS.SP.list.forEach(s => { if (s.pr) { const pr = Lb.pr[s.pr]; if (!pr || !ROD_KINDS.has(pr.k)) return; rowsOf(s).forEach(x => { const w = pieceWorld(R, x); if (w && near(w.P) && (SPS.mod || s.id === SPS.sel)) out.push({id: s.id, pr, P: w.P, D: w.D, el: s.el, nm: pr.sk}); }); return; }
      const c = cOf(s, byKey[s.key]), ty = Lb.ty[s.t]; if (!c || !ty || !(SPS.mod ? near(c.at) : s.id === SPS.sel)) return;
      typePc(s.lv ? tyHalf(ty, Lb, c.kd, s.lv) : ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || !ROD_KINDS.has(pr.k)) return; if (c.kd === 'vv' && pr.k === 'tht' && q.lv === 't' && c.zT == null) return; let {P, D} = pcResolve(q, c); { const f = c.kd === 'vv' && pr.k === 'tht' && q.lv ? vvScrew(c, q) : null; if (f) { P = f.P; D = f.D; } } if (q.zvb && c.kd === 'zv') P = sub(P, mul(c.Y, c.hB || 30)); out.push({id: s.id, pr, P, D: norm(D), el: null, nm: pr.sk + ' · ' + s.t}); }); });
    return out; }
  function checkOf(o) { const pr = o.pr, d = pr.d || 6, L0 = pr.k === 'tyc' ? Math.min(pr.l || 400, 400) : pr.l || 100, W = E.woodAlong(o.P, o.D, o.el); if (!W) return null;
    const anch = pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz', rest = L0 - W.th - (W.nx ? W.nx.gap : 0); let a0, a1, emb, need, ok, msg = '';
    if (anch) { a0 = W.th; a1 = L0; emb = L0 - W.th; need = Math.max(8 * d, 70); ok = emb >= need; msg = ok ? '' : `krátke kotvenie (min. ${Math.round(need)})`; }
    else if (pr.k === 'skr') { a0 = W.th; a1 = Math.min(L0, W.th + (W.nx ? W.nx.gap + W.nx.to : 0)); emb = W.nx ? W.nx.to : 0; const over = L0 - W.th - (W.nx ? W.nx.gap + W.nx.to : 0); need = Math.max(10, d * 1.4); ok = !!W.nx && over >= need; msg = !W.nx ? 'chýba protikus' : over < need ? `nevyjde na maticu (treba ${Math.round(need)}, je ${Math.round(over)})` : ''; }
    else { a0 = W.th + (W.nx ? W.nx.gap : 0); a1 = W.nx ? Math.min(L0, a0 + W.nx.to) : L0; emb = W.nx ? Math.max(0, Math.min(rest, W.nx.to)) : 0; need = (pr.k === 'klin' && !/konvex/i.test(pr.sk || '') ? 8 : 6) * d; const out = W.nx ? rest - W.nx.to : rest;
      ok = !!W.nx && emb >= need && out <= 0.5; msg = !W.nx ? (rest > 0.5 ? `bez protikusu, vyčnieva ${Math.round(rest)}` : 'bez protikusu') : out > 0.5 ? `vyčnieva ${Math.round(out)} mm` : emb < need ? `málo v protikuse (min. ${Math.round(need)})` : ''; }
    return {W, a0, a1, emb, need, ok, msg, own: W.th, nm: W.nx ? elName(W.nx.el) : anch ? 'podklad' : '—'}; }
  function kDraw() { clear(kgrp); if (spView() !== 'kon' || !SPS.on) return; const red = new THREE.MeshBasicMaterial({color: 0xE53935, transparent: true, opacity: 0.9, depthTest: false}), yel = new THREE.MeshBasicMaterial({color: 0xF2B233, transparent: true, opacity: 0.9, depthTest: false});
    rodsHere().slice(0, 160).forEach(o => { const k = checkOf(o); if (!k || k.a1 - k.a0 < 0.5) return; const r = (o.pr.d || 6) / 2 * 1.35 / 1000, A0 = add(o.P, mul(o.D, k.a0)), B0 = add(o.P, mul(o.D, k.a1)), Av = new THREE.Vector3(...A0).multiplyScalar(0.001), Bv = new THREE.Vector3(...B0).multiplyScalar(0.001), len = Av.distanceTo(Bv);
      const g = new THREE.CylinderGeometry(r, r, len, 10), m = new THREE.Mesh(g, k.ok ? red : yel); m.position.copy(Av.clone().lerp(Bv, 0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(Av).normalize()); m.renderOrder = 30; m.raycast = () => {}; kgrp.add(m);
      if (SPS.mod) E.label(Av.clone().lerp(Bv, 0.5), `${Math.round(k.emb)}${k.ok ? '' : ' ⚠'}`, 'dim kt' + (k.ok ? '' : ' bad'), 12, 0); }); }
  const checkList = () => rodsHere().map(o => Object.assign({o}, checkOf(o) || {})).filter(x => x.W);
  // KONTROLA PLECHOVÝCH KUSOV (uhoľník, krokvová spojka): rub plechu musí dosadať na drevo, líce nesmie byť v dreve,
  // plech nesmie prekrývať iný plech; pri uhoľníku na pomúrnici celé vodorovné rameno na pomúrnici (nie vo vzduchu za hranou)
  function plateArms(q, c, pr) { const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), t = pr.t || 2, w = pr.w || 55, pt = (x, y, z) => add(add(add(P, mul(Wn, x)), mul(Rn, y)), mul(Dn, z)), arms = [];
    if (pr.k === 'uhol') { const a = pr.a || 70, b = pr.b || 70; arms.push({n: 'zvislé rameno', S: [[-w / 2 + 4, 4], [w / 2 - 4, 4], [-w / 2 + 4, a - 4], [w / 2 - 4, a - 4]].map(([x, y]) => ({back: pt(x, y, 1.5), front: pt(x, y, -t - 1.5)}))});
      arms.push({n: 'vodorovné rameno', S: [[-w / 2 + 4, -4], [w / 2 - 4, -4], [-w / 2 + 4, -(b - 4)], [w / 2 - 4, -(b - 4)]].map(([x, z]) => ({back: pt(x, -1.5, z), front: pt(x, t + 1.5, z)}))}); }
    else { const a1 = (pr.a || 170) / 2, fx = q.fx || 1; arms.push({n: 'horný plech', S: [[4, 4], [w - 4, 4], [4, a1 - 4], [w - 4, a1 - 4]].map(([x, y]) => ({back: pt(fx * x, y, 1.5), front: pt(fx * x, y, -t - 1.5)}))});
      arms.push({n: 'spodný plech', S: [[-4, -4], [-(w - 4), -4], [-4, -(a1 - 4)], [-(w - 4), -(a1 - 4)]].map(([z, y]) => ({back: pt(-fx * 1.5, y, z), front: pt(fx * (t + 1.5), y, z)}))}); }
    return arms; }
  // STYČNÍKOVÉ PLECHY väzníkov (používateľ 30. 11.: „aby to nešlo cez styčníkový plech – brať hrúbky do úvahy“): obdĺžniky platní na lícach väzníkov vo svete (mm)
  const GPL = (() => { const out = []; try { R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || (F.members.length && F.members.every(m => m.sd))) return;
      (S.plates || F.plates || []).forEach(p => { if (!p.at || !p.l || !p.w) return; const a = (p.a || 0) * Math.PI / 180; [-1, 1].forEach(sd => { const c0 = [p.at[0], p.at[1], sd * ((S.w2 || 22.5) + 0.6)], W0 = toWorld(S, c0);
        const ax = d => norm(sub(toWorld(S, [c0[0] + d[0], c0[1] + d[1], c0[2] + d[2]]), W0)); out.push({c: W0, u: ax([Math.cos(a), Math.sin(a), 0]), v: ax([-Math.sin(a), Math.cos(a), 0]), n: ax([0, 0, sd]), hl: p.l / 2, hw: p.w / 2}); }); }); }); } catch (e) { /* bez platní */ }
    return out; })();
  const onGP = q => GPL.some(g => { const d = sub(q, g.c); return Math.abs(dot(d, g.n)) < 4 && Math.abs(dot(d, g.u)) < g.hl + 1 && Math.abs(dot(d, g.v)) < g.hw + 1; });
  const T_GP = 1.2;      // hrúbka styčníkového plechu (mm)
  // koľko bodov plechu kovania (zvislé rameno uhoľníka / plechy spojky) leží na styčníkovom plechu
  const gpOver = (q, c, pr) => { if (!GPL.length || !(pr.k === 'uhol' || pr.k === 'spojka')) return 0; const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), w = pr.w || 55, pt = (x, y) => add(add(P, mul(Wn, x)), mul(Rn, y));
    const ys = pr.k === 'uhol' ? [6, (pr.a || 70) / 2, (pr.a || 70) - 6] : [6, (pr.a || 170) / 4, (pr.a || 170) / 2 - 6], xs = pr.k === 'uhol' ? [-w / 2 + 4, 0, w / 2 - 4] : [4, w / 2, w - 4].map(x => x * (q.fx || 1));
    let n = 0; xs.forEach(x => ys.forEach(y => { if (onGP(pt(x, y))) n++; })); return n; };
  // DOSADNUTIE PLECHU LÚČOM (1. 12.: uholníky presahovali pomúrnicu – test bodov v obálke prvku púšťal body nad šikmo zrezaným rohom pomúrnice / väzníka):
  // mriežka 3×3 bodov na každom ramene, z vonkajšej strany plechu lúč k drevu – musí trafiť skutočný povrch do hrúbky plechu + 2 mm
  const rcA = new THREE.Raycaster(); const lerp3 = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  const armGrid = A => { const [p00, p10, p01, p11] = A.S, out = [], tl = (SPP.ul && SPP.ul.overTol) || 0, lu = Math.hypot(...sub(p10.back, p00.back)) || 1, lv = Math.hypot(...sub(p01.back, p00.back)) || 1, tu = Math.min(0.2, tl / lu), tv = Math.min(0.2, tl / lv);      /* body o toleranciu dnu od okraja (presah ≤ 2,5 mm je OK) */
    [tu, 0.5, 1 - tu].forEach(u => [tv, 0.5, 1 - tv].forEach(v => { out.push({back: lerp3(lerp3(p00.back, p10.back, u), lerp3(p01.back, p11.back, u), v), front: lerp3(lerp3(p00.front, p10.front, u), lerp3(p01.front, p11.front, u), v)}); })); return out; };
  const onWood = o => { const d = sub(o.back, o.front), L0 = Math.hypot(...d), D = mul(d, 1 / L0); rcA.set(new THREE.Vector3(o.front[0] / 1000, o.front[1] / 1000, o.front[2] / 1000), new THREE.Vector3(...D)); rcA.far = (L0 + 2) / 1000; return rcA.intersectObjects(NEARL || pickEl, false).length > 0; };
  let NEARL = null;      // nastaví platesFitAll / plateCheck pre jedno miesto
  const armAir = A => armGrid(A).filter(o => !onWood(o)).length;      // počet z 9 bodov ramena bez dreva pod sebou
  const armBad = arms => arms.reduce((n, A) => n + armAir(A) * 3 + A.S.filter(o => inEl(o.front)).length * 4, 0);
  // PREKRYTIE DVOCH PLECHOV podľa skutočných obdĺžnikov ramien (nie osovo zarovnaných kvádrov – tie sa pri šikmom väzníku prekrývali vždy → zlé polohy, 1. 12.)
  const armIn = (P, B) => { const [p00, p10, p01] = B.S, u = sub(p10.back, p00.back), v = sub(p01.back, p00.back), n = sub(B.S[0].front, B.S[0].back), lu = Math.hypot(...u), lv = Math.hypot(...v), ln = Math.hypot(...n), r = sub(P, p00.back);
    const a = dot(r, u) / lu, b = dot(r, v) / lv, c = dot(r, n) / ln; return a > -4 && a < lu + 4 && b > -4 && b < lv + 4 && c > -1.5 && c < ln + 1.5; };
  const armsOverlap = (X, Y) => X.some(A => armGrid(A).some(o => Y.some(B => armIn(o.back, B) || armIn(o.front, B)))) || Y.some(A => armGrid(A).some(o => X.some(B => armIn(o.back, B) || armIn(o.front, B))));
  // UHOĽNÍKY NA POMÚRNICI SPOLU (štandard D02 – používateľ 30. 11.): každý uhoľník hľadá polohu pozdĺž pásu a stranu tak, aby
  //  – celý dosadal (rub na drevo, líce nie v dreve), bol na stavbe prístupný (pred zvislým ramenom voľno na kladivo),
  //  – neprekrýval iný plech a klince z protiľahlých strán nešli cez seba (EN 1995-1-1 8.3.1.1(7): ak t − t_pen ≤ 4d, klince sa nesmú prekrývať → rozostup ≥ 10d pozdĺž alebo ≥ 5d naprieč)
  //  – ak sa z jednej strany nedá (chýba miesto / neprístupné), dá sa druhý uhoľník na tú istú voľnú stranu vedľa prvého
  const UFA = new Map();
  function nailsW(q, c, pr) { const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), np = Object.values(L().pr).find(p => p.k === 'klin') || {d: 4, l: 40}, N = uhNails(pr, q.kl != null ? q.kl : 4, np.d, q.nalt);
    return {A: N.A.map(([x, y]) => add(add(P, mul(Wn, x)), mul(Rn, y))), B: N.B.map(([x, y]) => add(add(add(P, mul(Wn, x)), mul(Dn, -y)), mul(Rn, -2))), D: Dn, W: Wn, np}; }
  // klince ramena na pomúrnici: od hrán pomúrnice min. 5d (EN 1995-1-1 tab. 8.2, nezaťažený okraj; spoj s oceľovým plechom – okraje bez redukcie)
  const edgeBad = nw => { const e = 5 * (nw.np.d || 4); return nw.B.filter(b => [nw.W, mul(nw.W, -1), nw.D, mul(nw.D, -1)].some(v => !inEl(add(b, mul(v, e))))).length; };
  // EN 1995-1-1 tab. 8.2 (klinec d < 5 mm, bez predvŕtania) + čl. 8.3.1.4: spoj oceľ–drevo → rozostupy × 0,7 (okrajové a koncové vzdialenosti bez zmeny).
  // a1 (pozdĺž vlákien pásu) = (5 + 5·|cos α|)·d, a2 (naprieč) = 5·d; α = uhol sily a vlákien – uhoľník D02 drží väzník proti nadvihnutiu (sila kolmo na pás) → α = 90°.
  // Klince z protiľahlých strán sa v páse prekrývajú (t − t_pen ≤ 4d, čl. 8.3.1.1(7)) → musia mať medzi sebou a1 pozdĺž ALEBO a2 naprieč.
  const ec5Sp = (d, alfa = 90) => ({a1: 0.7 * (5 + 5 * Math.abs(Math.cos(alfa * Math.PI / 180))) * d, a2: 0.7 * 5 * d});
  // stredová vzdialenosť dvoch uhoľníkov vedľa seba z tej istej strany (používateľ 30. 11.: „na stavbe ich dajú takmer k sebe“):
  // šírka + 2 mm vôľa, ale aspoň toľko, aby krajné klince susedných uhoľníkov mali rozostup a2 = 0,7 · 5d (KPL 4: klince na ±20 mm → 40 + 14 = 54 < 55 + 2)
  const sameCd = pr => { const w = pr.w || 55, nx = isKPL4(pr) ? 20 : w / 2 - 8, d = ((Object.values(L().pr).find(p => p.k === 'klin') || {}).d) || 4; return Math.max(w + 2, 2 * nx + ec5Sp(d).a2); };
  const UWIDE = new Map();      // miesto → potrebná šírka pomúrnice (keď sa uholník z druhej strany nezmestí)
  const UPL = [];      // už osadené plechy uholníkov (všetky miesta) – kontrola prekrytia so susedmi
  /* vonkajšia strana väzníka = strana, kde do 2,5 m nie je rovnobežný väzník; uholník na krátkej pomúrnici ide DNU – zvonka štítu ide OSB (2. 12.) */
  const outerSign = c => { let pos = 1e9, neg = 1e9; R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || F.brace || S.lie || Math.abs(S.u[0] * c.X[0] + S.u[1] * c.X[1]) < 0.97) return; const d = (S.P0[0] - c.at[0]) * c.Y[0] + (S.P0[1] - c.at[1]) * c.Y[1]; if (Math.abs(d) < 80 || Math.abs(d) > 2500) return; if (d > 0) pos = Math.min(pos, d); else neg = Math.min(neg, -d); }); return pos >= neg ? 1 : -1; };
  function platesFitAll(ty, c) { const Lb = L(); let Q = typePc(ty, Lb, c.kd); if (c.kd === 'ul' && KIND(c) === 'ul|k') { const UQ1 = Q.filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'); if (UQ1.length === 1) { const sg = -outerSign(c); Q = Q.map(q => (Lb.pr[q.pr] || {}).k === 'uhol' && ((q.rf || [])[1] === 'w+') !== (sg > 0) ? Object.assign({}, q, {rf: [q.rf[0], q.rf[1] === 'w+' ? 'w-' : 'w+', q.rf[2]], d: (q.d || [0, 0, 0]).map(v => -v)}) : q); } } const k = c.key + '|' + JSON.stringify(Q.map(q => [q.pr, q.rf, q.p])); if (UFA.has(k)) return UFA.get(k); const nl0 = NEARL; NEARL = nearEls(c.at, 400); const UPLn = UPL.filter(o => Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1]) < 700);
    const out = [], chosen = [], t = 2 * (c.w2 || 22.5);
    // stred dvojice na priesečníku osí väzníka a pomúrnice (x = 0 v ráme miesta – používateľ 30. 11.: „ide o statiku“); obojstranné odsadené o 5d, aby sa klince minuli
    const UQ = Q.filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'), stg = ec5Sp(((Object.values(Lb.pr).find(p => p.k === 'klin') || {}).d) || 4).a1, tgtOf = q => { const i = UQ.indexOf(q); return UQ.length === 2 ? (i ? 1 : -1) * 10 : UQ.length === 1 ? 0 : (q.p[0] || 0); };      /* protiľahlé uhoľníky o polovicu rozostupu klincov (20 mm) – klince jednej strany idú do stredu medzi klince druhej (používateľ 30. 11.) */
    // STRED NA OS POMÚRNICE (1. 12.: „uholníky bližšie k vnútornej hrane – prečo?“ – cieľ sa meral od bodu uloženia väzníka, nie od osi pomúrnice):
    // posun pozdĺž väzníka od c.at po priesečník s osou pomúrnice
    const axOff = (() => { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]); if (!P0) return 0; const u = [P0.B[0] - P0.A[0], P0.B[1] - P0.A[1]], X = [c.X[0], c.X[1]], den = X[0] * u[1] - X[1] * u[0]; if (Math.abs(den) < 1e-6) return 0;
      const r = [P0.A[0] - c.at[0], P0.A[1] - c.at[1]], t = (r[0] * u[1] - r[1] * u[0]) / den / Math.hypot(X[0], X[1]); return Math.abs(t) < 200 ? t : 0; })();
    const PL0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]), PLu = PL0 ? norm([PL0.B[0] - PL0.A[0], PL0.B[1] - PL0.A[1], 0]) : null, PLn = PLu ? [-PLu[1], PLu[0], 0] : null, PLs = PLn ? Math.abs(dot(PLn, [c.X[0], c.X[1], 0])) : 1;      /* PLs = sínus uhla väzník/pomúrnica (striedačka ±10 pozdĺž väzníka → naprieč pomúrnicou) */
    Q.forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'uhol' || c.kd !== 'ul') { out.push(q); return; } let best = null; const tg = tgtOf(q) + axOff;
      const flip = q2 => Object.assign({}, q2, {rf: [q2.rf[0], q2.rf[1] === 'w+' ? 'w-' : 'w+', q2.rf[2]], d: q2.d.map(v => -v)});
      (KIND(c) === 'ul|k' ? [q] : [q, flip(q)]).forEach((qs, fi) => { const XS = [];      /* krátka pomúrnica: strana je daná (vnútorná) */ for (let x = -180; x <= 180; x += 10) XS.push(x); let bx0 = null; const evalX = x => { let q2 = Object.assign({}, qs, {p: [tg + x, q.p[1] || 0, q.p[2] || 0]}); { const opp = chosen.find(ch => ch.q.rf && ch.q.rf[1] !== q2.rf[1]); q2.nalt = opp ? (opp.q.nalt ? 0 : 1) : 0; } if (gpOver(q2, c, pr)) { const dl = (q2.d && q2.d[1]) || 0; q2 = Object.assign({}, q2, {p: [q2.p[0], q2.p[1] - Math.sign(dl || 1) * (T_GP + 0.2), q2.p[2]], gp: 1}); }      // posun na styčníkový plech hodnotiť UŽ pri hľadaní (inak rameno po posune presahovalo – 1. 12.)
        const arms = plateArms(q2, c, pr);
        // CENTRICKY: meria sa skutočný stred uholníka (ramena na pomúrnici) pozdĺž väzníka voči osi pomúrnice (+ striedačka ±10), nie kotviaci bod kusu –
        // ten je na kraji uholníka, preto bola dvojica posunutá k vnútornej hrane (1. 12.)
        const AH = arms.find(A => /vodor/i.test(A.n || '')) || arms[arms.length - 1], AC = AH.S.map(o => o.back).reduce((a, b) => add(a, mul(b, 1 / AH.S.length)), [0, 0, 0]), cenX = dot(sub(AC, c.at), c.X);
        let sc = armBad(arms) * 1000 + Math.abs(cenX - tg) * 1.2 + fi * 900 + 0;      /* DVOJICA SPOLU: stred uholníka pozdĺž väzníka = priesečník s osou pomúrnice ± 10 mm (protiľahlé tesne pri sebe – používateľ 1. 12.: „takto ďaleko od seba určite nie“); celé rameno musí ležať na pomúrnici (armBad) */      /* styčníkový plech nevadí – konvexné klince sa cez plech nastreľujú (používateľ 30. 11.); presah mimo pomúrnice je neprípustný (používateľ 30. 11.: „niekde vytŕča“); čo najbližšie k stredu */      // mimo styčníkového plechu, ak sa dá      // štandard: jeden z jednej, druhý z druhej strany – na tú istú stranu len keď druhá strana naozaj nejde (nezmestí sa / zablokovaná)
        const Dq = norm(pcResolve(q2, c).D), acc = arms[0].S.filter(o => inEl(add(o.front, mul(Dq, -60)))).length; sc += acc >= 3 ? 1200 : acc * 40;      // prístup: 60 mm pred zvislým ramenom voľno; zablokovaná strana (≥ 3 rohy) = osadiť z druhej strany
        const box = new THREE.Box3(); arms.forEach(A => A.S.forEach(o => { box.expandByPoint(new THREE.Vector3(...o.back)); box.expandByPoint(new THREE.Vector3(...o.front)); }));
        const nw = nailsW(q2, c, pr), Pq = pcResolve(q2, c).P; sc += edgeBad(nw) * 250; if (UPLn.some(o => o.key !== c.key && armsOverlap(o.arms, arms))) sc += 5000;      // aj plechy susedných väzníkov (nárožie – dva väzníky tesne pri sebe, 1. 12.)
        chosen.forEach(ch => { if (armsOverlap(ch.arms, arms)) sc += 5000; if (dot(ch.nw.D, nw.D) > 0.5 && Math.abs(dot(sub(Pq, ch.P), c.X)) < sameCd(pr) - 0.1) sc += 5000;      // dva uhoľníky z tej istej strany: takmer k sebe (ako na stavbe), len aby susedné klince mali rozostup a podľa EC5 × 0,7
          if (dot(ch.nw.D, nw.D) < -0.5) { const pen = (nw.np.l || 40) - (pr.t || 2); if (t - pen <= 4 * (nw.np.d || 4)) { const X = c.X; nw.A.forEach(a => ch.nw.A.forEach(b => { const r = sub(a, b), dl = Math.abs(dot(r, X)), dz = Math.abs(r[2]); { const S = ec5Sp(nw.np.d || 4); if (dl < ec5Sp(nw.np.d || 4, 0).a1 - 0.1 && dz < S.a2 - 0.1) sc += SPP.ul.nailClashPen; } })); } } });
        if (!best || sc < best.sc) best = {sc, q: q2, box, nw, P: Pq, arms}; if (!bx0 || sc < bx0.sc) bx0 = {sc, x}; };
        XS.forEach(evalX); { const xb = bx0.x; for (let x = xb - 7.5; x <= xb + 7.5; x += 2.5) if (x !== xb) evalX(x); } });      /* hrubo po 10 mm, potom jemne ±7,5 mm po 2,5 (výkon, 1. 12.) */
      // posun na styčníkový plech je už v best.q (hodnotený pri hľadaní)      // nedá sa mimo → leží NA plechu (o jeho hrúbku ďalej od dreva), nie v ňom
      chosen.push(best); best.oi = out.length; out.push(best.q); UPL.push({key: c.key, at: c.at, arms: plateArms(best.q, c, pr)}); });
    // dva uhoľníky z TEJ ISTEJ strany (druhá strana sa nezmestí – spoj je navrhnutý na 2 ks): dvojica CENTROVANÁ na os pomúrnice / priesečník osí,
    // nie prvý v strede a druhý odsunutý ku kraju (používateľ 30. 11.: „uholníky stále zle osadené vzhľadom na pomúrnicu“)
    // OBA Z JEDNEJ STRANY = druhá strana sa na pomúrnicu nezmestí → treba ŠIRŠIU POMÚRNICU (používateľ 1. 12.: „takéto nie – dať najavo, že treba širšiu pomúrnicu“).
    // Potrebná šírka: o koľko by rameno uholníka z druhej strany presahovalo hranu pomúrnice (najlepšia poloha pozdĺž väzníka), zaokrúhlené na 10 mm.
    if (chosen.length === 2 && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]), pr0 = Lb.pr[chosen[0].q.pr];
      if (P0 && pr0) { const u = norm([P0.B[0] - P0.A[0], P0.B[1] - P0.A[1], 0]), nrm = [-u[1], u[0], 0], q0 = chosen[0].q, qf = Object.assign({}, q0, {rf: [q0.rf[0], q0.rf[1] === 'w+' ? 'w-' : 'w+', q0.rf[2]], d: q0.d.map(v => -v)}); let need = Infinity;
        for (let x = -130; x <= 130; x += 5) { const arms = plateArms(Object.assign({}, qf, {p: [x, qf.p[1] || 0, qf.p[2] || 0]}), c, pr0); let ov = 0; arms.forEach(A => A.S.forEach(o => { ov = Math.max(ov, Math.abs(dot(sub(o.back, [P0.A[0], P0.A[1], 0]), nrm)) - P0.hw - ((SPP.ul && SPP.ul.overTol) || 0)); })); need = Math.min(need, ov); }
        if (need > 0 && need < Infinity) UWIDE.set(c.key, {need: Math.ceil((2 * P0.hw + 2 * need + 4) / 10) * 10, now: Math.round(2 * P0.hw)});
        else {      /* na šírku sa zmestí → prekáža KONIEC POMÚRNICE (1. 12.: N6 – nechýbalo 5 mm na šírku, väzník je 70 mm od konca pomúrnice) */
          const ax = dot(sub([c.at[0], c.at[1], 0], [P0.A[0], P0.A[1], 0]), u), Lp = Math.hypot(P0.B[0] - P0.A[0], P0.B[1] - P0.A[1]), sn = Math.abs(dot(nrm, [c.X[0], c.X[1], 0])) || 1, room = Math.min(ax, Lp - ax) - (c.w2 || 22.5) / sn;
          const A1 = plateArms(qf, c, pr0), AH = A1.find(A => /vodor/i.test(A.n || '')) || A1[A1.length - 1], ext = AH.S.map(o => dot(sub(o.back, [c.at[0], c.at[1], 0]), u)), arm = Math.max(...ext) - Math.min(...ext);
          UWIDE.set(c.key, {end: true, room: Math.round(room), arm: Math.round(arm)}); } } }
    if (chosen.length === 2 && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const pr = Lb.pr[chosen[0].q.pr], X = c.X, cOf2 = ch => { const AH = ch.arms.find(A => /vodor/i.test(A.n || '')) || ch.arms[ch.arms.length - 1]; return dot(sub(AH.S.map(o => o.back).reduce((a, b) => add(a, mul(b, 1 / AH.S.length)), [0, 0, 0]), c.at), X); }, s0 = cOf2(chosen[0]), s1 = cOf2(chosen[1]), mid = (s0 + s1) / 2 - axOff;
      if (Math.abs(mid) > 2) { const qs = chosen.map(ch => Object.assign({}, ch.q, {p: [(ch.q.p[0] || 0) - mid, ch.q.p[1] || 0, ch.q.p[2] || 0]}));
        const ok = qs.every(q2 => armBad(plateArms(q2, c, pr)) === 0); if (window.__ullog) window.__ullog.push({k: c.key, mid: Math.round(mid), ok}); if (ok) qs.forEach((q2, i) => { out[chosen[i].oi] = q2; }); } }
    // DVOJICA SÚMERNE NAPRIEČ POMÚRNICOU (1. 12.: pri šikmom väzníku bol jeden uholník bližšie k hrane a druhý ďalej): obe sa posunú SPOLU pozdĺž väzníka tak,
    // aby priemer polôh ich ramien naprieč pomúrnicou bol na osi pomúrnice – vzájomná poloha (±10 mm) ostane. Pri kolmom väzníku sa nezmení nič.
    if (chosen.length === 2 && PLn) { const ctrN = qq => { const ar = plateArms(qq, c, Lb.pr[qq.pr]), AH = ar.find(A => /vodor/i.test(A.n || '')) || ar[ar.length - 1]; return dot(sub(AH.S.map(o => o.back).reduce((a2, b2) => add(a2, mul(b2, 1 / AH.S.length)), [0, 0, 0]), [PL0.A[0], PL0.A[1], 0]), PLn); };
      const m = (ctrN(out[chosen[0].oi]) + ctrN(out[chosen[1].oi])) / 2, k1 = dot([c.X[0], c.X[1], 0], PLn);
      if (Math.abs(m) > 2 && Math.abs(k1) > 0.05) { const dx = -m / k1; if (Math.abs(dx) < 150) { const qs = chosen.map(ch => { const q0 = out[ch.oi]; return Object.assign({}, q0, {p: [(q0.p[0] || 0) + dx, q0.p[1] || 0, q0.p[2] || 0]}); });
        if (qs.every(q2 => armBad(plateArms(q2, c, Lb.pr[q2.pr])) === 0)) qs.forEach((q2, i) => { out[chosen[i].oi] = q2; chosen[i].q = q2; }); } } }
    // JEDEN Z KAŽDEJ STRANY AJ PRI NÁROŽÁKU (3. 12., 25ZK055: „nedávaj ich dva vedľa seba – jedna na jednej, druhá na druhej bolo OK, len pozíciu zlepšiť“):
    // výber skončil na jednej strane (pri priesečníku druhá strana nevyšla) → skús druhý uholník na druhú stranu a dvojicu posunúť SPOLU pozdĺž väzníka tam, kde obe celé ležia na pomúrnici
    if (chosen.length === 2 && c.kd === 'ul' && KIND(c) !== 'ul|k' && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const q0 = out[chosen[0].oi], q1 = out[chosen[1].oi], pr0 = Lb.pr[q0.pr], lim = SPP.ul.fitRange || 200, st = SPP.ul.fitStep || 5;
      const q1f = Object.assign({}, q1, {rf: [q1.rf[0], q1.rf[1] === 'w+' ? 'w-' : 'w+', q1.rf[2]], d: (q1.d || [0, 0, 0]).map(v => -v), p: [(q0.p[0] || 0) + 1.25, q1.p[1] || 0, q1.p[2] || 0], nalt: q0.nalt ? 0 : 1});
      const at = (q, sh) => Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), okAt = sh => { const A0 = plateArms(at(q0, sh), c, pr0), A1 = plateArms(at(q1f, sh), c, pr0); return armBad(A0) === 0 && armBad(A1) === 0 && !armsOverlap(A0, A1) && !UPLn.some(o => o.key !== c.key && (armsOverlap(o.arms, A0) || armsOverlap(o.arms, A1))); };
      let best = null; for (let sh = -lim; sh <= lim; sh += st) if (okAt(sh) && (!best || Math.abs(sh) < Math.abs(best))) best = sh;
      if (best != null) { const n0 = at(q0, best), n1 = at(q1f, best); out[chosen[0].oi] = n0; out[chosen[1].oi] = n1; chosen[0].q = n0; chosen[1].q = n1; chosen[1].nw = nailsW(n1, c, pr0); UWIDE.delete(c.key); if (window.__ullog) window.__ullog.push({k: c.key, twoSides: best}); } }
    // NAJLEPŠIA POLOHA = STRED ROZSAHU, KDE CELÁ DVOJICA LEŽÍ NA POMÚRNICI (3. 12., 25ZK055 nárožák: „máš tam viac miesta, posuň smerom dnu, aby uholníky nevyčnievali“):
    // dvojica sa posunie SPOLU pozdĺž väzníka (vzájomná poloha ostane) do stredu súvislého rozsahu bez presahu; pri kolmom väzníku na rovnej pomúrnici je to os pomúrnice (nič sa nezmení),
    // pri šikmom väzníku cez roh pomúrnice sa dvojica posunie dnu – rezerva na obe strany, klince ďalej od hrán
    if (chosen.length === 2 && c.kd === 'ul') { const st = SPP.ul.fitStep || 5, lim = SPP.ul.fitRange || 200, qs0 = chosen.map(ch => out[ch.oi]), okAt = sh => qs0.every(q0 => { const q2 = Object.assign({}, q0, {p: [(q0.p[0] || 0) + sh, q0.p[1] || 0, q0.p[2] || 0]}), ar = plateArms(q2, c, Lb.pr[q2.pr]); return armBad(ar) === 0 && !UPLn.some(o => o.key !== c.key && armsOverlap(o.arms, ar)); });
      if (okAt(0)) { let a = 0, b = 0; while (a - st >= -lim && okAt(a - st)) a -= st; while (b + st <= lim && okAt(b + st)) b += st; const mid = Math.round((a + b) / 2 / 2.5) * 2.5;
        if (Math.abs(mid) >= 5) qs0.forEach((q0, i) => { const q2 = Object.assign({}, q0, {p: [(q0.p[0] || 0) + mid, q0.p[1] || 0, q0.p[2] || 0]}); out[chosen[i].oi] = q2; chosen[i].q = q2; });
        if (window.__ullog) window.__ullog.push({k: c.key, win: [a, b], mid}); } }
    if (window.__ullog) { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]); if (P0) { const u = norm([P0.B[0] - P0.A[0], P0.B[1] - P0.A[1], 0]), nn = [-u[1], u[0], 0]; window.__ullog.push({k: c.key, ty: ty.id, qk: Q.map(q => (Lb.pr[q.pr] || {}).k).join(','), nch: chosen.length, axOff: Math.round(axOff), off: chosen.map(ch => { const ar = plateArms(ch.q, c, Lb.pr[ch.q.pr]); const ctr = ar[1] ? ar[1].S.map(o => o.back).reduce((a, b) => add(a, mul(b, 0.25)), [0, 0, 0]) : ch.P; return Math.round(dot(sub(ctr, [P0.A[0], P0.A[1], 0]), nn)); })}); } }
    UFA.set(k, out); NEARL = nl0; return out; }
  // UHOĽNÍK NA POMÚRNICI: posun pozdĺž pásu, kým celé vodorovné rameno leží na pomúrnici (šikmé nárožné väzníky cez roh pomúrnice) – používateľ 30. 11. (25WW22)
  const UHC = new Map();
  function plateFit(q, c, pr) { if (!(pr.k === 'uhol' || pr.k === 'spojka') || c.kd !== 'ul') return q; const k = c.key + '|' + JSON.stringify(q.p) + '|' + q.rf + '|' + (q.d || []).join(','); if (UHC.has(k)) return UHC.get(k);
    let best = null; [0, 10, -10, 20, -20, 30, -30, 45, -45, 60, -60, 80, -80, 100, -100].forEach(dx => { const q2 = Object.assign({}, q, {p: [(q.p[0] || 0) + dx, q.p[1] || 0, q.p[2] || 0]}), sc = armBad(plateArms(q2, c, pr)) * 100 + Math.abs(dx); if (!best || sc < best.sc) best = {sc, q: q2}; });
    UHC.set(k, best.q); return best.q; }
  let PCC = null;      /* plateCheck je drahý (~0,4 s) – výsledok sa pamätá, kým sa nezmenia spoje ani knižnica (1. 12.: prepínanie kariet sa spomalilo) */
  function plateCheck(onlyKeys) { if (onlyKeys) return plateCheck0(onlyKeys); const sig = libId(L()) + '|' + JSON.stringify(SPS.SP.list); if (PCC && PCC.sig === sig) return PCC.v; const v = plateCheck0(); PCC = {sig, v}; return v; }
  function plateCheck0(onlyKeys) { const Lb = L(), out = [], placed = [];
    SPS.SP.list.forEach(s => { if (!s.t || onlyKeys && !onlyKeys.has(s.key)) return; const c0 = byKey[s.key], ty = Lb.ty[s.t]; if (!c0 || !ty || c0.kd === 'kv') return; const c = cOf(s, c0);
      const tyX = s.lv ? tyHalf(ty, Lb, c.kd, s.lv) : ty, QF = c.kd === 'ul' ? platesFitAll(tyX, c) : typePc(tyX, Lb, c.kd), NW = []; NEARL = nearEls(c.at, 400);
      QF.forEach((q, qi) => { const pr = Lb.pr[q.pr]; if (!pr || (pr.k !== 'uhol' && pr.k !== 'spojka')) return; if (c.kd === 'vv' && pr.k === 'uhol') q = vvUholQ(q, c, pr); if (c.kd === 'vv' && pr.k === 'spojka' && KIND(c) === 'vv|v') { q = spojkaVV(tyX, q, c, Lb, false).q; NEARL = nearEls(c.at, 400); }
        const arms = plateArms(q, c, pr);
        const msgs = []; { const w = UWIDE.get(c.key); if (w && qi === 0) msgs.push(w.end ? `druhý uholník sa z druhej strany nezmestí – väzník je blízko KONCA POMÚRNICE (od boku väzníka po koniec ${w.room} mm, rameno uholníka ${w.arm} mm); oba sú z jednej strany` : `druhý uholník sa z druhej strany nezmestí na pomúrnicu – treba ŠIRŠIU POMÚRNICU (aspoň ${w.need} mm, teraz ${w.now} mm)`); }
        arms.forEach(A => { const air = armAir(A), inw = A.S.filter(o => inEl(o.front)).length;
          if (air === 9) msgs.push(A.n + ' nedosadá na drevo (vo vzduchu)'); else if (air) msgs.push(A.n + ' presahuje hranu dreva (' + air + ' z 9 bodov vo vzduchu)');
          if (inw) msgs.push(A.n + ' je v dreve (prekrýva iný prvok)'); });
        const inf = q.gp ? ['zvislé rameno leží na styčníkovom plechu (podložené o 1,2 mm) – klince sa cez plech nastrelia'] : [];
        if (pr.k === 'uhol') { const Dq = norm(pcResolve(q, c).D), acc = arms[0].S.filter(o => inEl(add(o.front, mul(Dq, -60)))).length; if (acc > 1) msgs.push('zvislé rameno je na stavbe ťažko prístupné (do 60 mm pred ním je drevo)');
          const nw = nailsW(q, c, pr), tt = 2 * (c.w2 || 22.5), dn = nw.np.d || 4, pen = (nw.np.l || 40) - (pr.t || 2);
          if (pen < 6 * dn) msgs.push(`klinec kotví len ${Math.round(pen)} mm (min. 6d = ${6 * dn})`);
          { const eb = edgeBad(nw); if (eb) msgs.push(`${eb} ${eb === 1 ? 'klinec' : 'klince'} na pomúrnici bližšie k hrane než 5d = ${5 * dn} mm`); }
          NW.forEach(o => { if (dot(o.D, nw.D) > -0.5 || tt - pen > 4 * dn) return; const S = ec5Sp(dn), S0 = ec5Sp(dn, 0); let md = null;      /* EC5 8.3.1.1(7): t − t2 ≤ 4d → hroty sa v strede nesmú prekrývať → klince oboch strán ako jedna skupina: pozdĺž vlákien a1 = 0,7·10d alebo naprieč a2 = 0,7·5d (tab. 8.2, 8.3.1.4) */ nw.A.forEach(a2 => o.A.forEach(b2 => { const r = sub(a2, b2), dl = Math.abs(dot(r, c.X)), dz = Math.abs(r[2]); if (dl < S0.a1 - 0.1 && dz < S.a2 - 0.1 && (!md || dl < md.dl)) md = {dl, dz}; }));
            if (md) msgs.push(`klince z oboch strán sa v páse ${Math.round(tt)} mm stretávajú: hroty idú ${Math.round(tt - 2 * pen) < 0 ? 'cez seba o ' + Math.round(2 * pen - tt) + ' mm' : 'tesne'}, pozdĺž pásu ${Math.round(md.dl)} mm (treba ≥ ${Math.round(S0.a1)}) a výškovo ${Math.round(md.dz)} mm (treba ≥ ${Math.round(S.a2)}) – EC5 8.3.1.1(7)`); });
          NW.push(nw); }
        const box = new THREE.Box3(); arms.forEach(A => A.S.forEach(o => { box.expandByPoint(new THREE.Vector3(...o.back)); box.expandByPoint(new THREE.Vector3(...o.front)); }));
        const hit = placed.find(o => o.s !== s.id && armsOverlap(o.arms, arms)); if (hit) msgs.push('prekrýva sa s plechom ' + hit.t);
        placed.push({s: s.id, t: s.t, box, arms});
        out.push({id: s.id, t: s.t, key: s.key, nm: pr.sk + ' · ' + s.t + ' · ' + cDesc(c0), ok: !msgs.length, msg: msgs.concat(typeof inf !== 'undefined' ? inf : []).join('; ')}); }); });
    NEARL = null; return out; }
  // ---------------------------------------------------------------- DRUH UZLA (čo sa stretá) – podľa neho sa ponúkajú len vhodné detaily
  const subOf = c => SIT.sub(c);      /* miesta.js */
  function angOf(c) { const p = c.key.split(':'), A = R.sol[+p[1]], H = R.sol[+p[3]]; return A && H ? Math.round(Math.acos(Math.min(1, Math.abs(A.u[0] * H.u[0] + A.u[1] * H.u[1]))) * 180 / Math.PI) : 0; }
  function cDesc(c) { if (!c) return ''; const sb = subOf(c); if (c.kd === 'ul') return `${c.tm} na pomúrnici – ${sb === 'kon' ? 'koncová podpora' : 'stredná podpora'}`;
    if (c.kd === 'vv') return `${c.tm} na ${c.host} – ${sb === 'kolmo' ? 'námetok kolmo (klasický)' : `námetok šikmo na nárožnom (${angOf(c)}°)`}`; if (c.kd === 'zw') return c.sub === 'v' ? `zavetrovací väzník ${c.tm} – ${c.nT}× THT` : `${c.tm} pri ${c.host} – 1 THT`; return `zavetrenie na ${c.tm}`; }
  // detail nie je viazaný na druh uzla (používateľ: „dalo sa to použiť aj inde a malo to svoj zmysel“) – ponúka sa všetko, len kotvenie patrí na pomúrnicu
  const fits = (ty, c) => (ty.kd === '*' || ty.kd === c.kd || ty.kd !== 'ul' || c.kd === 'ul') && !(symFam(ty, L()) === 'kotva' && c.kd !== 'ul');
  const htFit = (ty, c) => { const h = htOf(ty); if (c.kd !== 'vv' && c.kd !== 'ul') return 0; const pick = c.kd === 'ul' ? 'd' : SPS.elPick; return pick && h ? (h === pick || h === 'hd' ? 1 : 0) : ty.kd === c.kd ? 0.5 : 0; };
  function nodeTypes(c) { const Lb = L(), sk = sameKey(c), used = {}; SPS.SP.list.forEach(s => { if (!s.t) return; const q = byKey[s.key]; if (q && sameKey(q) === sk) used[s.t] = (used[s.t] || 0) + 1; else if (q && subOf(q) === subOf(c) && q.kd === c.kd) used[s.t] = (used[s.t] || 0) + 0.01; });
    return typeList(Lb).filter(t => fits(t, c)).sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0) || htFit(b, c) - htFit(a, c) || (b.sub === subOf(c) ? 1 : 0) - (a.sub === subOf(c) ? 1 : 0) || a.id.localeCompare(b.id, 'sk', {numeric: true})).map(t => ({t, n: used[t.id] || 0})).reduce((acc, x, i, A) => { if (i) return acc;      // rozmanitosť: použité najprv, potom najlepší z každej skupiny (kotva, THT, uhoľník, …), až potom zvyšok (používateľ: „chýba detail uhoľníka“)
      const U = A.filter(o => o.n >= 1), seen = new Set(U.map(o => o.t.g)), cap = g => c.kd === 'ul' && g === 'D' ? 2 : 1, nG = {}, first = A.filter(o => o.n < 1 && !seen.has(o.t.g) && (nG[o.t.g] = (nG[o.t.g] || 0) + 1) <= cap(o.t.g)), rest = A.filter(o => !U.includes(o) && !first.includes(o)), GP = c.kd === 'ul' ? 'ADBHE' : c.kd === 'vv' ? 'BEDH' : c.kd === 'kv' ? 'EB' : 'FCB', gr = o => { const k = GP.indexOf(o.t.g); return k < 0 ? 9 : k; };
      first.sort((a, b) => gr(a) - gr(b)); return U.concat(first, rest); }, []); }
  // KOTVENIE POMÚRNICE (štandard A01 – používateľ 30. 11.): kotva v strede poľa (pole = medzera medzi dvoma väzníkmi na pomúrnici);
  // ľahká krytina (≤ 0,45 kN/m² na horný pás) = každé pole, ťažšia = každé druhé; za posledným väzníkom 300 mm od väzníka, najďalej po min. vzdialenosť od konca pomúrnice (a3 = max(7d, 80) mm)
  function genA01(heavy, tId) { const Lb = L(), ty = Lb.ty[tId || 'A01']; if (!ty) return []; const kp = ty.it.map(q => Lb.pr[q.pr]).find(p => p && (p.k === 'kotva' || p.k === 'tyc')) || {d: 12}, d = kp.d || 12, endMin = Math.max(7 * d, 80), out = [];
    plateRuns(platesOf(R)).forEach(p => { const D = [p.B[0] - p.A[0], p.B[1] - p.A[1]], Lp = Math.hypot(D[0], D[1]) || 1, e = [D[0] / Lp, D[1] / Lp];
      const T = C.filter(c => c.kd === 'ul' && p.ids.includes(+c.key.split(':')[2])).map(c => ({c, s: (c.at[0] - p.A[0]) * e[0] + (c.at[1] - p.A[1]) * e[1], h: (c.w2 || 22.5) / Math.max(0.3, Math.abs(c.X[0] * e[0] + c.X[1] * e[1]) < 0.99 ? Math.sqrt(1 - Math.pow(c.X[0] * e[0] + c.X[1] * e[1], 2)) : 1)})).sort((a, b) => a.s - b.s);
      if (!T.length) return; const nn = [-e[1], e[0]];
      // väzník položený POZDĹŽ pomúrnice (štítový / bočný – používateľ 30. 11.): kotva nie pod ním, ale vedľa neho na voľnej časti pomúrnice,
      // s rezervou na uhoľník z boku väzníka (rameno ~70 mm), aby kotva s ním nekolidovala
      const AL = []; R.sol.forEach(S => { if (Math.abs(S.u[0] * e[0] + S.u[1] * e[1]) < 0.97) return; let s0 = 1e9, s1 = -1e9, v0 = 1e9, v1 = -1e9, zb = 1e9;
        S.members.forEach(m => m.V.forEach(v => { const w = toWorld(S, v), rx = w[0] - p.A[0], ry = w[1] - p.A[1], ss = rx * e[0] + ry * e[1], vv = rx * nn[0] + ry * nn[1]; s0 = Math.min(s0, ss); s1 = Math.max(s1, ss); v0 = Math.min(v0, vv); v1 = Math.max(v1, vv); zb = Math.min(zb, w[2]); }));
        if (v1 < -p.hw - 5 || v0 > p.hw + 5 || Math.abs(zb - p.top) > 150 || s1 < 0 || s0 > Lp) return; AL.push({s0, s1, v0, v1}); });
      const wsh = ty.it.map(q => Lb.pr[q.pr]).find(p2 => p2 && p2.k === 'pod'), rW = ((wsh && wsh.w) || d * 4) / 2;
      const eSh = Math.max(0, Math.max(SPP.a01.edgeD * d, rW + 5) - rW - 5), lat = sv => { const F2 = AL.filter(f => sv > f.s0 - 30 && sv < f.s1 + 30); if (!F2.length) return {v: 0}; let free = [[-p.hw + eSh, p.hw - eSh]];      /* kotva najmenej SPP.a01.edgeD·d od okraja pomúrnice (2. 12.: „veľmi na kraji reziva“) */
        F2.forEach(f => { free = free.flatMap(([a2, b2]) => { const o = []; if (f.v0 - 3 > a2) o.push([a2, Math.min(b2, f.v0 - 3)]); if (f.v1 + 3 < b2) o.push([Math.max(a2, f.v1 + 3), b2]); return o.filter(x => x[1] - x[0] > 0); }); });
        let best = null; free.forEach(([a2, b2]) => { const w = b2 - a2; if (w < 2 * rW + 10) return; const nearT = F2.some(f => Math.abs(f.v1 + 3 - a2) < 1) ? a2 : F2.some(f => Math.abs(f.v0 - 3 - b2) < 1) ? b2 : null;
          let v, ok = true; if (nearT != null) { const want = nearT === a2 ? a2 + 75 + rW : b2 - 75 - rW; v = Math.max(a2 + rW + 5, Math.min(b2 - rW - 5, want)); ok = Math.abs(v - want) < 1; } else v = (a2 + b2) / 2;
          const sc = (ok ? 0 : 100) - w; if (!best || sc < best.sc) best = {sc, v, ok}; }); return best ? {v: best.v, side: true, ok: best.ok} : {v: 0, blocked: true}; };
      const at = (s, c, why) => { const L2 = lat(s); if (L2.blocked) return; const M = [p.A[0] + e[0] * s + nn[0] * L2.v, p.A[1] + e[1] * s + nn[1] * L2.v, p.top], P0 = typeCenter(ty, c, Lb), r = [M[0] - P0[0], M[1] - P0[1]]; out.push({key: c.key, dp: [Math.round((r[0] * c.X[0] + r[1] * c.X[1]) * 2) / 2, Math.round((r[0] * c.Y[0] + r[1] * c.Y[1]) * 2) / 2, 0], s, pi: p.i, why: why + (L2.side ? (L2.ok ? ' vedľa väzníka' : ' vedľa väzníka – málo miesta na uhoľník') : '')}); };
      const F = []; for (let i = 0; i + 1 < T.length; i++) { const a = T[i], b = T[i + 1]; if (b.s - a.s - a.h - b.h > 120) F.push({a, b, s: (a.s + b.s) / 2}); }      // pole = medzera väčšia než 120 mm (dvojitý väzník nie je pole)
      F.forEach((f, i) => { if (heavy && i % 2) return; at(f.s, f.a.c, 'pole'); });
      // konce pomúrnice za posledným väzníkom
      // keď za krajným väzníkom nie je miesto (pomúrnica končí tesne za ním), koniec pomúrnice sa ukotví dodatočnou kotvou v krajnom poli tesne pri väzníku
      // (cez uhoľník KPL 4 to nejde – jeho otvor Ø11 je pre M10, kotva M12 potrebuje Ø13); odstup = hrúbka väzníka + rameno uhoľníka 70 + podložka + 10 mm
      [[T[0], -1, T[0].s, T[1]], [T[T.length - 1], 1, Lp - T[T.length - 1].s, T[T.length - 2]]].forEach(([t, sg, over, nb]) => { const room = over - endMin; if (room >= t.h + 40) { at(t.s + sg * Math.min(300, room), t.c, 'koniec'); return; }
        if (!nb) return; const x = Math.max(150, t.h + 70 + rW + 10), sN = t.s - sg * x; if (Math.abs(nb.s - sN) < nb.h + 70 + rW + 10) return;
        if (out.some(o => o.pi === p.i && (Math.abs(o.s - sN) < 2 * rW + 60 || o.s > Math.min(nb.s, t.s) && o.s < Math.max(nb.s, t.s) && Math.abs(o.s - t.s) <= 700))) return;      /* krajné pole už má kotvu v strede do 700 mm od konca → stačí tá (používateľ 30. 11.: „prečo dve a nie na stred?“) */ at(sN, t.c, 'koniec – v krajnom poli pri väzníku'); }); });
    return out; }
  // náhľad (oranžový) má aj symbol – oranžovo, aby bolo vidno, kam pôjde nový spoj (používateľ 30. 11.: „chýbajú symboly“)
  function ghostSym(ty, c) { if (SPS.nosym) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: symTex(ty, '#B8475E'), depthTest: false, transparent: true, sizeAttenuation: false})); const ce = c.kd === 'vv' ? vvSymP(c) : ty && ty.it ? typeCenter(ty, c, L()) : c.at; sp.position.set(ce[0] / 1000, ce[1] / 1000, (c.kd === 'ul' ? (c.at[2] || 0) + 150 : (ce[2] != null ? ce[2] : c.at[2] || 0) + 85) / 1000); sp.scale.set(.015, .015, 1); sp.renderOrder = 11; ghost.add(sp); }
  function previewGen(t, list) { clear(ghost); const ty = L().ty[t]; if (!ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6});
    list.forEach(g => { const c = byKey[g.key]; if (c) { const cc = cOf({dp: g.dp}, c); typeShapesFit(ty, cc, L(), false).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, cc); } }); need(); }
  function previewTypes(ids, key) { clear(ghost); const c = byKey[key]; if (!c) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); ids.forEach(id => { const ty = L().ty[id]; if (ty) { typeShapesFit(ty, c, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, c); } }); need(); }
  KIND = SIT.kind;      /* 12. 12.: situácia miesta je v miesta.js – rovnaká pre 2D aj 3D */
  function previewType(id, key) { clear(ghost); const c = byKey[key], ty = L().ty[id]; if (!c || !ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); typeShapesFit(ty, c, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, c); need(); }
  // ---------------------------------------------------------------- PRVOK NAJPRV (používateľ: „kliknem na drevený prvok – ak označím námetok, ukážu sa len detaily pre námetok“)
  // THT V UZLE NÁMETKU NA SKUTOČNOM PRÚTE (montážny návod C01–C03): bok skutočného pásu z MXF, skutočný koniec pásu na tej strane (lúč), hlava 60 mm od konca,
  // šikmo 45° v pôdoryse k hostiteľovi; strana = tá, kde je pri konci viac dreva. Ostatné kusy podľa rámu miesta.
  const rcF = new THREE.Raycaster(), VVC = new Map(), VVS = new Map(), SEGS = [];      // SEGS = už umiestnené skrutky (aby sa z dvoch strán nekrížili)
  // PAMÄŤ POLÔH THT MEDZI NAČÍTANIAMI (výkon 1. 12.: hľadanie polôh pri načítaní trvalo desiatky sekúnd). Kľúč = zákazka + pravidlá (SPP) + geometria strechy;
  // zmena pravidiel, strechy alebo algoritmu ('alg5' – zvýšiť pri zmene vvScrew!) = nový výpočet. Jedna položka na zákazku (VELKOST.md: nič neukladať dvakrát), ~desiatky kB.
  const VVK = (() => { let h = 0; const t = 'alg17|' + JSON.stringify(SPP) + '|' + R.sol.map(S => S.tm + (S.P0 || []).map(v => Math.round(v)).join(',')).join(';'); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return 'lnsvz_vvc_' + (SPS.zk || '') + '_' + (h >>> 0).toString(36); })();
  try { Object.keys(localStorage).forEach(k => { if (k.startsWith('lnsvz_vvc_' + (SPS.zk || '') + '_') && k !== VVK) localStorage.removeItem(k); });
    const o = JSON.parse(localStorage.getItem(VVK) || 'null'); if (o) Object.entries(o).forEach(([ck, v]) => { VVC.set(ck, v); if (v) SEGS.push({ck, A: v.P, B: add(v.P, mul(v.D, v.l || 100)), d: v.d || 6}); }); } catch (e) { /* bez pamäte */ }
  let vvSaveT = 0; const vvSave = () => { clearTimeout(vvSaveT); vvSaveT = setTimeout(() => { try { const o = {}; VVC.forEach((v, k) => { o[k] = v && {P: v.P.map(x => Math.round(x * 10) / 10), D: v.D.map(x => Math.round(x * 1e5) / 1e5), R: v.R.map(x => Math.round(x * 1e5) / 1e5), sc: Math.round(v.sc || 0), l: v.l, d: v.d}; }); localStorage.setItem(VVK, JSON.stringify(o)); } catch (e) { /* plné úložisko */ } }, 2000); };
  function segDist(p1, q1, p2, q2) { const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r); let s0, t0; const c0 = dot(d1, r), b = dot(d1, d2), den = a * e - b * b;
    s0 = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c0 * e) / den)) : 0; t0 = (b * s0 + f) / e; if (t0 < 0) { t0 = 0; s0 = Math.min(1, Math.max(0, -c0 / a)); } else if (t0 > 1) { t0 = 1; s0 = Math.min(1, Math.max(0, (b - c0) / a)); }
    return Math.hypot(...sub(add(p1, mul(d1, s0)), add(p2, mul(d2, t0)))); }
  // PARTNER ROHOVÉHO NÁMETKU = zrkadlový námetok z DRUHEJ strany hostiteľa s podobným uhlom, najbližší.
  // Nie „prvý do 300 mm“ – pri PN sa v jednom mieste stretajú 4 námetky (N1, N2 z oboch strán) a prvý nájdený býval z tej istej strany / iný typ
  // → zlá striedačka aj strana (poučenie 30. 11.: dobré boli len miesta, kde sa stretajú presne dva námetky).
  const SIGC = new Map();      // SIGC = riešenie pre podpis uzla (rovnaký uzol = rovnaké skrutky)
  const vvPartner = c => SIT.partner(c);      /* miesta.js */
  // DIAGNOSTIKA: úplné prehľadanie polôh THT pre jedno miesto (všetky výšky, strany, odsadenia, uhly, sklony, dĺžky) – čo je fyzicky možné pri pravidlách
  function vvBrute(key, lv, Ls = [100, 120, 140, 160], offMin = 90) { const c = byKey[key]; if (!c) return null; const Z = [0, 0, 1], z0 = lv === 't' ? c.zT : 0; if (z0 == null) return null; const hh = lv === 't' ? (c.hT || 120) : (c.hB || 120);
    const mi = memberAt(c.k, add(add(c.at, mul(c.X, -120)), mul(Z, z0 + hh / 2))); if (mi == null) return null; const el = {t: 'm', k: c.k, mi}, F = elFrame(R, el), mesh = pickEl.find(m => m.userData.el.t === 'm' && m.userData.el.k === c.k && m.userData.el.mi === mi); if (!F || !mesh) return null;
    const s0 = dot(F.U, c.X) >= 0 ? 1 : -1, hostK = +c.key.split(':')[3], res = {}, d = 6, NB = nearEls(c.at, 900); let n = 0;
    for (let fz = 0.15; fz <= 0.851; fz += 0.05) { const lo = F.loc(add(add(c.at, mul(c.X, -150)), mul(Z, z0 + fz * hh))); if (lv === 't') lo[1] = F.B[1][0] + fz * (F.B[1][1] - F.B[1][0]);
      for (const sg of [1, -1]) { const l0 = lo.slice(); l0[2] = (sg > 0 ? F.B[2][1] : F.B[2][0]) - sg * 4; const Ow = F.w(l0); rcF.set(new THREE.Vector3(Ow[0] / 1000, Ow[1] / 1000, Ow[2] / 1000), new THREE.Vector3(...mul(F.U, s0))); rcF.far = 0.6; const h = rcF.intersectObject(mesh, false)[0]; if (!h) continue; const de = h.distance * 1000;
        for (let off = offMin; off <= 220; off += 10) { const l = lo.slice(); l[0] += s0 * (de - off); l[2] = sg > 0 ? F.B[2][1] : F.B[2][0]; const P = F.w(l);
          for (let ang = 10; ang <= 85; ang += 5) for (let tl = -45; tl <= 45; tl += 5) { const ar = ang * Math.PI / 180, tr = tl * Math.PI / 180, D0 = norm(add(mul(F.U, s0 * Math.cos(ar)), mul(F.N, -sg * Math.sin(ar)))), D = norm(add(mul(D0, Math.cos(tr)), mul(F.V, Math.sin(tr)))), W = E.woodAlong(P, D, el, NB); n++;
            if (!W || !W.nx || W.nx.el.t !== 'm' || W.nx.el.k !== hostK || W.nx.gap > SPP.vv.gapMax || (W.t0 || 0) > SPP.vv.headGapMax) continue;
            Ls.forEach(L0 => { const out = L0 - (W.th + W.nx.gap + W.nx.to), emb = Math.min(W.nx.to, L0 - W.th - W.nx.gap); if (out > -SPP.vv.tipCover) return; if (emb >= SPP.vv.embMinD * d) (res['ok' + L0] = res['ok' + L0] || []).push([P, add(P, mul(D, L0))]); const r = res[L0]; if (!r || emb > r.emb) res[L0] = {emb: Math.round(emb), fz: Math.round(fz * 100) / 100, sg, off, ang, tl, th: Math.round(W.th)}; }); } } } }
    return {n, res}; }
  function vvScrew(c, q) { const Z = [0, 0, 1], lv = q.lv || 'd', z0 = lv === 't' ? (c.zT != null ? c.zT : null) : 0; if (z0 == null) return null; const hh = lv === 't' ? (c.hT || 120) : (c.hB || 120); let fz = q.fz != null ? q.fz : 0.5;
    const mi = memberAt(c.k, add(add(c.at, mul(c.X, -120)), mul(Z, z0 + hh / 2))); if (mi == null) { if (window.__vvlog) window.__vvlog.push({k: c.key, lv, nomi: 1}); return null; } const el = {t: 'm', k: c.k, mi}, F = elFrame(R, el), mesh = pickEl.find(m => m.userData.el.t === 'm' && m.userData.el.k === c.k && m.userData.el.mi === mi); if (!F || !mesh) { if (window.__vvlog) window.__vvlog.push({k: c.key, lv, nomesh: 1}); return null; }
    const s0 = dot(F.U, c.X) >= 0 ? 1 : -1;
    const pr = L().pr[q.pr] || {}, Ls = pr.l || 100, d = pr.d || 6, ck = c.key + '|' + q.lv + '|' + (q.fz || 0) + '|' + q.pr; if (VVC.has(ck)) return VVC.get(ck);
    // HĽADANIE POLOHY BEZ VYČNIEVANIA: strana × výška v páse × odsadenie od konca × uhol v pôdoryse, skutočné drevo lúčom.
    // Pri nároží idú THT z jednej strany námetku do nárožáka (používateľ 30. 11.) – obe skrutky jedného pásu z tej istej strany, druhá sa posunie výškou.
    const hostK = +c.key.split(':')[3], sk = c.key + '|' + lv, side0 = VVS.get(sk); let best = null;
    // rohové námetky (dva námetky do jedného miesta nárožáka z oboch strán): 2 THT hore + 2 dole z jednej strany, druhý námetok to isté zrkadlovo (používateľ 30. 11.)
    const pa = vvPartner(c), hx = pa ? add(c.X, pa.X) : null, hOk = sg => !hx || dot(mul(F.N, sg), hx) >= 0;
    // rohové námetky NA STRIEDAČKU po výške (používateľ 30. 11.: „s jednej strany jedna, nad tým z druhej, potom zase z prvej…“): pri 2 skrutkách v páse 4 polohy 1/5…4/5 – námetok A 1. a 3., námetok B 2. a 4.
    if (pa && SPP.vv.cornerStagger) { const per = Math.abs(fz - 0.5) < 0.01 ? 1 : 2, k2 = per > 1 ? (fz < 0.5 ? 0 : 1) : 0, rk = c.key < pa.key ? 0 : 1; fz = SPP.vv.fzLo + (SPP.vv.fzHi - SPP.vv.fzLo) * (2 * k2 + rk) / Math.max(1, 2 * per - 1); }
    const FZ = pa && SPP.vv.cornerStagger ? [fz, fz - SPP.vv.cornerFzStep, fz + SPP.vv.cornerFzStep] : [...new Set([fz, fz - 0.1, fz + 0.1, fz - 0.2, fz + 0.2].map(v => Math.round(Math.min(0.8, Math.max(0.2, v)) * 100) / 100))];
    // horný pás je šikmý: výška v páse sa berie kolmo na os pásu (F.V), nie zvislo – inak sa 150 mm od konca ocitne nad/pod pásom a skrutka nemá kam ísť
    // BOČNÝ ODSTUP: 4 lúče rovnobežne s osou vo vzdialenosti d/2 + 1 mm – všetky musia skončiť v hostiteľovi aspoň 1 mm pod povrchom
    // (1. 12.: na nároží sa drevo zužuje, hrot vyšiel bočnou stenou, hoci po osi bol „v dreve“)
    const sideOk = (P, D) => { const a = Math.abs(D[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = norm(cross(D, a)), v = norm(cross(D, u)), r = d / 2 + SPP.vv.sideClear, HM = NV.filter(m => m.userData.el.t === 'm' && m.userData.el.k === hostK);
      // hrot posunutý o polomer do 4 strán musí ležať VNÚTRI hostiteľa: lúč z tohto bodu ďalej po osi pretne povrch hostiteľa nepárny počet krát a prvý raz najskôr po 1 mm
      return [u, mul(u, -1), v, mul(v, -1)].every(e => { const T = add(add(P, mul(D, Ls)), mul(e, r)); rcF.set(new THREE.Vector3(T[0] / 1000, T[1] / 1000, T[2] / 1000), new THREE.Vector3(...D)); rcF.far = 0.5; const H = rcF.intersectObjects(HM, false);
        const ok = H.length % 2 === 1 && H[0].distance * 1000 >= 1; if (!ok && window.__sidelog) window.__sidelog.push(c.key + ' hits=' + H.length + ' d0=' + (H[0] ? (H[0].distance * 1000).toFixed(1) : '-')); return ok; }); };
    const NV = nearEls(c.at, 500), SEGn = SEGS.filter(g => Math.hypot(g.A[0] - c.at[0], g.A[1] - c.at[1], g.A[2] - c.at[2]) < 600);      /* len skrutky v okolí (výkon) */
    const search = (OFFS, TILTS, FZS = FZ, A0 = SPP.vv.angMin, A1 = SPP.vv.angMax, AS = 5) => FZS.forEach(fz2 => { const lo = F.loc(add(add(c.at, mul(c.X, -150)), mul(Z, z0 + fz2 * hh))); lo[1] = F.B[1][0] + fz2 * (F.B[1][1] - F.B[1][0]);      /* OBA pásy rovnako: výška kolmo na os pásu v ráme prvku (1. 12.: dole bol iný princíp – svetová os z a výška hB, skrutky sa zbiehali) */
      const endOn = sg => { const l = lo.slice(); l[2] = (sg > 0 ? F.B[2][1] : F.B[2][0]) - sg * 4; const Ow = F.w(l), Dw = mul(F.U, s0); rcF.set(new THREE.Vector3(Ow[0] / 1000, Ow[1] / 1000, Ow[2] / 1000), new THREE.Vector3(...Dw)); rcF.far = 0.6; const h = rcF.intersectObject(mesh, false)[0]; return h ? h.distance * 1000 : null; };
      [1, -1].forEach(sg => { const de = endOn(sg); if (de == null) return; OFFS.forEach(off => { const l = lo.slice(); l[0] += s0 * (de - off); l[2] = sg > 0 ? F.B[2][1] : F.B[2][0]; const P = F.w(l);
        for (let ang = A0; ang <= A1; ang += AS) for (const tl of TILTS) { const ar = ang * Math.PI / 180, tr = tl * Math.PI / 180, D0 = norm(add(mul(F.U, s0 * Math.cos(ar)), mul(F.N, -sg * Math.sin(ar)))), D = tl ? norm(add(mul(D0, Math.cos(tr)), mul(F.V, Math.sin(tr)))) : D0, W = E.woodAlong(P, D, el, NV); if (!W) continue;
          const nx = W.nx, inHost = nx && nx.el.t === 'm' && nx.el.k === hostK, reach = W.th + (nx ? nx.gap + nx.to : 0), out = Ls - reach, emb = nx ? Math.min(nx.to, Ls - W.th - nx.gap) : 0;
          const B0 = add(P, mul(D, Ls)), clash = SEGn.some(g => g.ck !== ck && segDist(P, B0, g.A, g.B) < (g.ck.startsWith(c.key + '|') || (pa && g.ck.startsWith(pa.key + '|')) || +g.ck.split('|')[0].split(':')[3] === hostK ? SPP.vv.minGapD * d : (d + g.d) / 2 + 3));      // skrutky toho istého spoja / rohovej dvojice od seba aspoň 5d (nie dve tesne vedľa seba)
          const gap = nx ? nx.gap : 99, t0 = W.t0 || 0;      // gap = vzduch medzi námetkom a hostiteľom po osi skrutky, t0 = hlava nad drevom (vstup mimo dreva)
          const sc = (out > -SPP.vv.tipCover ? 1000 + (out + SPP.vv.tipCover) * 20 : 0) + (!nx ? 3000 : 0) + (clash ? 2500 : 0) + (nx && !inHost ? 1500 : 0) + (gap > SPP.vv.gapMax ? 1000 + gap * 50 : 0) + (t0 > SPP.vv.headGapMax ? 1000 + t0 * 50 : 0) + (emb < SPP.vv.embMinD * d ? 600 + (SPP.vv.embMinD * d - emb) * 5 : 0) + Math.abs(ang - SPP.vv.angPref) * 2 + Math.abs(tl) * SPP.vv.tiltPen + Math.abs(off - SPP.vv.offPref) * 1.5 + Math.abs(fz2 - fz) * 300 + (side0 != null && side0 !== sg ? SPP.vv.sidePen : 0) + (hOk(sg) ? 0 : SPP.vv.outerSidePen);
          let sc2 = sc; if (sc < 600 && (!best || sc < best.sc) && !sideOk(P, D)) sc2 += 1000;      /* bočné vytŕčanie hrotu (1. 12.) – len pre kandidáta, ktorý by vyhral (výkon) */
          if (!best || sc2 < best.sc) best = {sc: sc2, P, D, sg, out, off, fz2, ang, tl, emb, nx: !!nx, clash, inHost, gap: Math.round(gap * 10) / 10, t0: Math.round(t0 * 10) / 10, th: Math.round(W.th), side: side0 != null && side0 !== sg, hok: hOk(sg), de: Math.round(de)}; } }); }); });
    // 1. bežné hľadanie (vodorovne); 2. keď nič nevyhovuje pravidlám (sk. ≥ 600), rozšírené: viac odsadení a sklon skrutky vo výške pásu (poučenie 30. 11.: najprv preveriť všetky možnosti, až potom meniť skrutku)
    // ROVNAKÝ UZOL = ROVNAKÉ SKRUTKY (1. 12.: „pri každom rovnakom uzle sú inak“): podpis uzla = typ námetku > typ hostiteľa, úroveň, poloha skrutky v type, kus,
    // uhol námetku k hostiteľovi (po 5°), typ partnera. Prvé vyhovujúce riešenie sa zapamätá (odsadenie, uhol, sklon, výška) a pri ďalšom rovnakom uzle sa použije, ak vyhovuje.
    const sig = (() => { const H = R.sol[hostK]; const u = H && H.u ? H.u : [1, 0], a = Math.round(Math.acos(Math.min(1, Math.abs(u[0] * c.X[0] + u[1] * c.X[1]) / (Math.hypot(u[0], u[1]) || 1))) * 57.3 / 5) * 5;
      return [c.tm, c.host, lv, q.pr, a, pa ? pa.tm : '-'].join('|'); })();      /* bez roly A/B a bez poradia skrutky: oba námetky dvojice aj obe skrutky v páse rovnako (zrkadlovo), líšia sa len výškou (striedačka) */
    const rec = SIGC.get(sig); if (rec) { search([rec.off], [rec.tl || 0], FZ, rec.ang, rec.ang); if (best && best.sc >= 600 && rec.ok) best = null; }      /* aj nevyhovujúci uzol vyzerá všade rovnako (označí ho Kontrola) */
    if (!best) search(SPP.vv.offEnd, [0]);
    if (best && !SIGC.has(sig)) SIGC.set(sig, {off: best.off, ang: best.ang, tl: best.tl || 0, fz2: best.fz2, ok: best.sc < 600});
    if (SPP.vv.stages >= 2 && (!best || best.sc >= 600)) search(SPP.vv.offExt, SPP.vv.tilts);
    // 3. stále nič: celá výška pásu (striedačka je prednosť, nie bezpečnosť – kolízie a rozostup 5d stráži clash)
    if (SPP.vv.stages >= 3 && (!best || best.sc >= 600)) search(SPP.vv.offExt, SPP.vv.tiltsAll, SPP.vv.fzAll, 10, 85, 10);
    // 4. stále nič: jemná mriežka (len pre zostávajúce zlé miesta – je ich málo, výkon OK)
    if (SPP.vv.stages >= 4 && (!best || best.sc >= 600)) search(SPP.vv.offFine, SPP.vv.tiltsFine, SPP.vv.fzFine, 10, 85, 5);
    if (best && side0 == null) VVS.set(sk, best.sg);
    if (window.__vvlog) window.__vvlog.push({k: c.key, lv, pr: q.pr, pa: pa ? pa.key : null, tm: c.tm, host: c.host, cs: Math.round(Math.acos(Math.min(1, Math.abs(dot(F.U, [c.X[0], c.X[1], 0]) / Math.hypot(F.U[0], F.U[1], 1e-9)))) * 57.3), b: best && Object.assign({}, best, {P: undefined, D: undefined})});
    const res = best ? {P: best.P, D: best.D, R: norm(cross(best.D, cross(Z, best.D))), sc: best.sc, l: Ls, d} : null; if (res) SEGS.push({ck, A: res.P, B: add(res.P, mul(res.D, Ls)), d}); VVC.set(ck, res); vvSave(); return res;
    return {P, D, R: norm(cross(D, cross(Z, D))) }; }
  // KROKVOVÁ SPOJKA NA KRÍŽENÍ KROKVY S VÄZNÍKOM (kv): zvislá spoločná hrana v rohu medzi bokom krokvy a bokom horného pásu väzníka;
  // horný plech na boku krokvy (pozdĺž krokvy), spodný na boku pásu (pozdĺž väzníka). Ľavá = ľavý bok krokvy (pri pohľade v smere krokvy), pravá = pravý.
  // Plech ide na tú stranu väzníka, ktorá je k začiatku krokvy (zatiaľ jednotne – 1. 12.).
  // VÝBER NATOČENIA KOVANIA PODĽA DREVA (spojky): plech mimo dreva a s voľným priestorom z vonkajšej strany (nie medzi dvoma prvkami), klince v dreve
  const rcO = new THREE.Raycaster();
  function orientScore(sh, near) { const inside = P => { rcO.set(new THREE.Vector3(...P), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcO.far = 5; const cnt = {}; rcO.intersectObjects(near, false).forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
    let sc = 0; sh.forEach(o => { o.g.computeBoundingBox(); const b = o.g.boundingBox, P = [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2];
      if (o.m === 'zinc') { if (inside(P)) { sc -= 10; return; } const pa = o.g.attributes.position; if (pa && pa.count >= 3) { const A = new THREE.Vector3().fromBufferAttribute(pa, 0), B = new THREE.Vector3().fromBufferAttribute(pa, 1), Cc = new THREE.Vector3().fromBufferAttribute(pa, 2), n = B.sub(A).cross(Cc.sub(A)).normalize().multiplyScalar(0.006);
          const s1 = inside([P[0] + n.x, P[1] + n.y, P[2] + n.z]), s2 = inside([P[0] - n.x, P[1] - n.y, P[2] - n.z]); sc += s1 && s2 ? -8 : (s1 || s2) ? 2 : -2; } }      /* jedna strana drevo (dosadá), druhá voľná; obe drevo = medzi dvoma prvkami */
      else { const ex = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z); if (ex < 0.015) return; sc += inside(P) ? 1 : -3; } });      /* klinec: rozhoduje driek (hlava je vždy na plechu mimo dreva, hrot je krátky) */
    return sc; }
  // THT CEZ „UŠKO“ VALBOVÉHO NOSNÍKA (1. 12., fotky zo stavby): prvok väzníka hostK nad stykom vedľa cieľa → skrutky vodorovne kolmo na rovinu väzníka cez uško do cieľa
  // (nárožná krokva alebo horný pás nárožáka); záber v cieli ≥ 6d, hrot nevyjde, skrutky ≥ 5d od seba; null = uško nie je / nevyhovuje
  function earTHT(hostK, TF, at, uT0, nT0, w2, zLo, zHi, pr, n, zTar) { const inF = (F, P, m = 0) => { const l = F.loc(P); for (let j = 0; j < 3; j++) if (l[j] < F.B[j][0] + m || l[j] > F.B[j][1] - m) return false; return true; }, inT = (P, m) => TF.some(F => inF(F, P, m));
    const FT = pickEl.filter(me => me.userData.el.t === 'm' && me.userData.el.k === hostK).map(me => elFrame(R, me.userData.el)).filter(Boolean), uT = norm([uT0[0], uT0[1], 0]), nT = norm([nT0[0], nT0[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, cand = [];
    if (FT[0]) { const F0 = FT[0], l0 = F0.loc(at), mid = (F0.B[2][0] + F0.B[2][1]) / 2; at = sub(at, mul(F0.N, l0[2] - mid)); at = [at[0], at[1], at[2]]; }      /* miesto styku do strednej roviny väzníka (koniec spodného pásu býva pri líci) */
    for (let sx = -220; sx <= 220; sx += 10) for (let dz = zLo; dz <= zHi; dz += 10) { const Pm = add(at, add(mul(uT, sx), [0, 0, dz])); const ear = FT.find(F => inF(F, Pm, 3)); if (!ear || inT(Pm, 0)) continue;
      [-1, 1].forEach(sd => { const D = mul(nT, sd), P0 = add(Pm, mul(nT, -sd * w2)); let inK = 0; for (let q = 2; q <= L0; q += 2) { const Q = add(P0, mul(D, q)); if (!inF(ear, Q) && inT(Q, 2)) inK += 2; }
        if (inK >= 6 * dd && inT(add(P0, mul(D, L0 + 4)), 1)) cand.push({P: P0, D, sx, dz, sc: inK - Math.abs(dz - (zTar != null ? zTar : zLo + 40)) * 0.05}); }); }
    if (!cand.length) return null; cand.sort((x, y) => y.sc - x.sc); const pick = []; cand.forEach(q => { if (pick.length < n && pick.every(p2 => Math.hypot(p2.sx - q.sx, p2.dz - q.dz) >= 5 * dd)) pick.push(q); }); return pick; }
  function apexTHT(c, pr, n) { const hk = +c.key.split(':')[3], Pk = add(c.at, [0, 0, 40]), mk = memberAt(c.k, Pk), mt = memberAt(hk, add(c.at, [0, 0, -15])); if (mk == null || mt == null) return null;
    const Fk = elFrame(R, {t: 'm', k: c.k, mi: mk}), Ft = elFrame(R, {t: 'm', k: hk, mi: mt}); if (!Fk || !Ft) return null; const Ax = norm([c.X[0], c.X[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, ang = 60 * Math.PI / 180, out = [];
    const fit = (sg, a) => { const lk = Fk.loc(c.at); lk[2] = sg > 0 ? Fk.B[2][1] : Fk.B[2][0]; const S0 = Fk.w(lk), sd = Math.sign(dot(sub(S0, c.at), Fk.N)) || sg;
      const P = add([S0[0], S0[1], c.at[2] + 30], mul(Ax, a)), D = norm(add(mul(Fk.N, -sd * Math.cos(ang)), [0, 0, -Math.sin(ang)])); let m = 1e9;
      for (let q = 0.45; q <= 1.0001; q += 0.11) { const l = Ft.loc(add(P, mul(D, L0 * q))); for (let j = 0; j < 3; j++) m = Math.min(m, l[j] - Ft.B[j][0] - 6, Ft.B[j][1] - l[j] - 6); } return {P, D, m}; };
    for (let i = 0; i < n; i++) { const sg = i % 2 ? -1 : 1; let best = null; for (let a = -80; a <= 80; a += 5) { const f = fit(sg, a); if (!best || f.m > best.m) best = Object.assign(f, {a}); } if (!best || best.m < -6) return out.length ? out : null; out.push({P: best.P, D: best.D, R: norm(cross(best.D, Ax))}); }
    return out; }
  function kvShapes(ty, c, Lb, hi) { const out = [], Z = [0, 0, 1];
    // skutočné líca zo skutočnej geometrie prvkov (nie z w2 – krokva aj pás môžu byť hrubšie / viacvrstvové): F.N = normála roviny prvku, B[2] = hranice hrúbky
    const Fk = elFrame(R, {t: 'm', k: c.k, mi: 0}), mi = memberAt(c.hostK, add(c.at, [0, 0, -15])), Ft = mi != null ? elFrame(R, {t: 'm', k: c.hostK, mi}) : null; if (!Fk || !Ft) return out;
    (ty.it || []).forEach(it => { const pr = Lb.pr[it.pr]; if (pr && pr.k === 'tht') {      /* THT (nárožná krokva – valbový nosník, 1. 12.): z oboch bokov krokvy, 30 mm nad stykom, 60° dolu naprieč krokvou do horného pásu;
        poloha pozdĺž krokvy vybraná tak, aby celý driek pod stykom ostal v páse s najväčšou rezervou (pás ide šikmo pod krokvou), skrutky od seba ≥ 5d */
        const n = Math.min(it.n || 2, 4), Ax = norm([c.X[0], c.X[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, ang = 60 * Math.PI / 180, used = [];
        const fit = (sg, a) => { const lk = Fk.loc(c.at); lk[2] = sg > 0 ? Fk.B[2][1] : Fk.B[2][0]; const S0 = Fk.w(lk), sd = Math.sign(dot(sub(S0, c.at), Fk.N)) || sg;
          const P = add([S0[0], S0[1], c.at[2] + 30], mul(Ax, a)), D = norm(add(mul(Fk.N, -sd * Math.cos(ang)), [0, 0, -Math.sin(ang)])); let m = 1e9;
          for (let q = 0.45; q <= 1.0001; q += 0.11) { const l = Ft.loc(add(P, mul(D, L0 * q))); for (let j = 0; j < 3; j++) m = Math.min(m, l[j] - Ft.B[j][0] - 6, Ft.B[j][1] - l[j] - 6); }
          return {P, D, m}; };
        /* VALBOVÝ NOSNÍK S „UŠKOM“ (1. 12.): keď má väzník pri nárožnej krokve prvok nad stykom (uško), THT idú vodorovne cez uško (kolmo na rovinu väzníka) do nárožnej krokvy */
        { const ear = earTHT(c.hostK, [Fk], c.at, c.uT, c.nT, c.w2T || 22.5, 20, 220, pr, n); c.nkEar = ear ? ear.length : 0; if (ear) { ear.forEach(q => out.push(...placeShape(pieceShape(pr, {hi}, Lb), q.P, q.D, [0, 0, 1]))); return; } }
        for (let i = 0; i < n; i++) { const sg = i % 2 ? -1 : 1; let best = null; for (let a = -60; a <= 60; a += 5) { if (used.some(u => u.sg === sg && Math.abs(u.a - a) < 5 * dd)) continue; const f = fit(sg, a); if (used.some(u => u.sg !== sg && Math.abs(u.a - a) < 5 * dd)) f.m -= 50; if (!best || f.m > best.m) best = Object.assign(f, {a}); }
          used.push({a: best.a, sg}); (c.nkm = c.nkm || []).push(Math.round(best.m)); out.push(...placeShape(pieceShape(pr, {hi}, Lb), best.P, best.D, norm(cross(best.D, Ax)))); } return; }
      if (!pr || pr.k !== 'spojka') return; const lr = (c.lrBlocked && pr.lr === c.lrBlocked) ? c.lr : (pr.lr || c.lr || 'L'),      /* nikdy na stranu, kde je iný prvok */ Yk = norm(cross(Z, c.X)), sK = lr === 'L' ? 1 : -1;
      const kOut = mul(Fk.N, Math.sign(dot(Fk.N, Yk)) * sK || 1), lk = Fk.loc(c.at); lk[2] = dot(kOut, Fk.N) > 0 ? Fk.B[2][1] : Fk.B[2][0]; const E0 = add(Fk.w(lk), [0, 0, c.at[2] - Fk.w(lk)[2]]);
      const nT = norm(c.nT), fT = -(dot(c.X, nT) > 0 ? -1 : 1), tOut = mul(Ft.N, Math.sign(dot(Ft.N, nT)) * fT || 1), lt = Ft.loc(c.at); lt[2] = dot(tOut, Ft.N) > 0 ? Ft.B[2][1] : Ft.B[2][0]; const Pt = Ft.w(lt);
      const den = dot(c.X, tOut) || 1e-6, E = add(E0, mul(c.X, dot(sub(Pt, E0), tOut) / den));
      // tvar spojky: ktorá strana hrany je plech a kam idú klince, overiť priamo na dreve – zo 4 možností (D ±, fx ±) sa vyberie tá, kde sú klince v dreve a plechy mimo dreva
      // (1. 12.: dva pokusy „podľa výpočtu“ dali plech v dreve a klince von – teraz rozhoduje skutočná kontrola)
      const inside = P => { rcA.set(new THREE.Vector3(...P), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcA.far = 5; const H = rcA.intersectObjects(NEARL || pickEl, false), cnt = {}; H.forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
      const ctr = o => { o.g.computeBoundingBox(); const b = o.g.boundingBox; return [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2]; };
      const nl0 = NEARL; NEARL = nearEls(E, 500); let best = null; const KLN = (ty.it || []).reduce((n, x) => n + (Lb.pr[x.pr] && Lb.pr[x.pr].k === 'klin' ? (x.n || 1) : 0), 0) || 4;      /* klince podľa typu (LK: 20) */
      const npT = (ty.it || []).map(x => Lb.pr[x.pr]).find(p => p && p.k === 'klin');      /* klinec predpísaný v type (E03/E04: 8× Ø4×40) */
      const zEdge = (F, P, top) => { const l0 = F.loc(P), l1 = F.loc(add(P, [0, 0, 1])), dv = l1[1] - l0[1] || 1e-6, za = (F.B[1][0] - l0[1]) / dv, zb = (F.B[1][1] - l0[1]) / dv; return top ? Math.max(za, zb) : Math.min(za, zb); };      /* výška spodnej / hornej hrany prvku nad E v danom mieste (mm) */
      [[kOut, 1], [kOut, -1], [mul(kOut, -1), 1], [mul(kOut, -1), -1]].forEach(([D, fs]) => { const W = cross(Z, D), fx = (Math.sign(dot(W, tOut)) || 1) * fs;
        const eU = [10, 24.5].map(u => zEdge(Fk, add(E, mul(W, fx * u)), false)), eL = [10, 24.5].map(u => zEdge(Ft, add(E, mul(D, -u)), true));
        const sh = placeShape(pieceShape(pr, {hi, fx, kl: KLN, np: npT, eU, eL}, Lb), E, D, Z);
        const sc = orientScore(sh, NEARL); if (window.__kvlog) window.__kvlog.push({k: c.key, D: D.map(v => Math.round(v * 100) / 100), fs, sc, det: sh.map(o => (o.m || '?')[0] + (inside(ctr(o)) ? 'I' : 'o')).join('')}); if (!best || sc > best.sc) best = {sc, sh, D, fx, eU, eL}; }); c.kvSide = best ? best.D.map(v => Math.round(v * 100) / 100) : null;
      NEARL = nl0; for (let i = 0; i < (it.n || 1); i++) out.push(...(i ? placeShape(pieceShape(pr, {hi, fx: best.fx, kl: KLN, np: npT, eU: best.eU, eL: best.eL}, Lb), E, best.D, Z) : best.sh)); });
    return out; }
  // UHOLNÍK NÁMETOK – VALBOVÝ NOSNÍK (D05): strana, kde neprekryje uholníky D02 na pomúrnici do 0,5 m (1. 12.: N12 → V12 „prekrýva sa s plechom D02“)
  const VSIDE = new Map();
  function vvUholQ(q, c, pr) { if (!(KIND(c) === 'vv|v')) return q; const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)});
    if (!VSIDE.has(c.key)) { const Lb = L(), others = []; SPS.SP.list.forEach(s2 => { const c2 = byKey[s2.key], t2 = s2.t && Lb.ty[s2.t]; if (!c2 || !t2 || c2.kd !== 'ul' || Math.hypot(c2.at[0] - c.at[0], c2.at[1] - c.at[1]) > 500) return; platesFitAll(t2, c2).forEach(q2 => { const p2 = Lb.pr[q2.pr]; if (p2 && p2.k === 'uhol') others.push(plateArms(q2, c2, p2)); }); });
      const hit = qq => others.some(A => armsOverlap(A, plateArms(qq, c, pr))); VSIDE.set(c.key, hit(q) && !hit(fl(q))); }
    return VSIDE.get(c.key) ? fl(q) : q; }
  /* ZAVETROVACÍ VÄZNÍK W (2. 12., SPP.zw): zvislý – THT cez krajné zvislice do susedných V (hlava na vnútornom líci zvislice), 1 THT hore šikmo cez horný pás, KPL 4 dole z vnútornej strany;
     ležiaci – 1 THT na miesto (hlava a smer uložené v mieste: c.at, c.D) */
  function zwShapes(ty, c, Lb, hi) { const out = [], cc = byKey[c.key] || c, it = (ty.it || []).map(q => Lb.pr[q.pr]).filter(Boolean), pT = it.find(p => p.k === 'tht'), pU = it.find(p => p.k === 'uhol'), Z = SPP.zw, o0 = hi ? {hi: 1} : {};
    if (cc.sub !== 'v') { if (pT) out.push(...placeShape(pieceShape(pT, o0, Lb), cc.at, cc.D, Math.abs(cc.D[2]) > 0.9 ? cc.X : [0, 0, 1])); return out; }
    const S = R.sol[cc.k], c1 = S.c || 1, u = [S.u[0], S.u[1], 0], Y = cc.Y, wp = (x, z, y) => [S.P0[0] + u[0] * x * c1 + Y[0] * y, S.P0[1] + u[1] * x * c1 + Y[1] * y, S.z + z];
    cc.ends.forEach(e => { const Do = e.j ? u : mul(u, -1), xi = e.j ? e.post.x0 : e.post.x1;
      /* 2. 12.: skrutkovať z opačnej strany – hlava na vonkajšom líci susedného V, cez V do krajnej zvislice W */
      if (pT) for (let i = 0; i < e.nP; i++) { const z = e.post.z0 + (e.post.z1 - e.post.z0) * (i + 0.5) / e.nP; out.push(...placeShape(pieceShape(pT, o0, Lb), add(wp(e.x, z, 0), mul(Do, 2 * (e.hw2 || 22.5))), mul(Do, -1), [0, 0, 1])); }
      /* 2. 12.: horná THT nie šikmo, ale zvislo zhora nadol cez horný pás W do krajnej zvislice */
      if (pT && e.top && Z.top) out.push(...placeShape(pieceShape(pT, o0, Lb), wp((e.post.x0 + e.post.x1) / 2, e.top[1], 0), [0, 0, -1], u));
      if (pU) out.push(...placeShape(pieceShape(pU, Object.assign({kl: Z.kl}, o0), Lb), wp(e.x, e.post.z0 + 5 + 27.5, cc.sg * (cc.w2 || 22.5)), mul(Y, -cc.sg), mul(Do, -1))); });
    return out; }
  /* KROKVOVÁ SPOJKA PRI NÁMETKU NA VALBOVOM NOSNÍKU (3. 12., 25ZK055: plechy presahovali hranu dreva, klinec vytŕčal): zo 4 natočení a posunov pozdĺž námetku / zvisle
     tá poloha, kde oba plechy celé ležia na dreve (armBad = 0, rovnaký test ako Kontrola) a klince sú v dreve; tú istú polohu používa Kontrola */
  const SVV = new Map();
  function spojkaVV(ty, q2, c, Lb, hi) { const k = c.key + '|' + ty.id + '|' + JSON.stringify([q2.p, q2.rf, q2.d]) + (hi ? 'h' : ''); if (SVV.has(k)) return SVV.get(k); const pr = Lb.pr[q2.pr], near = nearEls(c.at, 500), nl0 = NEARL; NEARL = near;
    const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}); let best = null;
    [q2, fl(q2)].forEach(qa => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}); let bq = null;
      for (let dz = -100; dz <= 100; dz += 10) for (let dx = -80; dx <= 40; dx += 10) { const qc = Object.assign({}, qb, {p: [((qb.p && qb.p[0]) || 0) + dx, (qb.p && qb.p[1]) || 0, ((qb.p && qb.p[2]) || 0) + dz]}), bd = armBad(plateArms(qc, c, pr)), sc2 = bd * 100 + Math.abs(dz) * 0.2 + Math.abs(dx) * 0.2; if (!bq || sc2 < bq.sc) bq = {sc: sc2, q: qc, bd}; }
      const sh = typeShapes(Object.assign({}, ty, {pc: [bq.q]}), c, Lb, hi), sc = orientScore(sh, near) - bq.bd * 3; if (!best || sc > best.sc) best = {sc, sh, q: bq.q}; }));
    NEARL = nl0; SVV.set(k, best); return best; }
  function typeShapesFit(ty, c, Lb, hi) { if (c.kd === 'zw') return zwShapes(ty, c, Lb, hi); if (c.kd === 'kv') return kvShapes(ty, c, Lb, hi); if (c.kd === 'ul') return typeShapes(Object.assign({}, ty, {pc: platesFitAll(ty, c)}), c, Lb, hi);
    if (c.kd !== 'vv') return typeShapes(ty, c, Lb, hi); const out = [];
    const KK = KIND(c); typePc(ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr) return; if (pr.k === 'tht' && q.lv === 't' && c.zT == null && (KK === 'vv|knk' || KK === 'vv|nknk')) q = Object.assign({}, q, {lv: 'd', rf: [(q.rf || [])[0] || 0, (q.rf || [])[1] || 0, 0]});      /* krokva = jeden prvok: „horné“ THT do jej výšky */
      if (SPP.vv.skipTopIfNoChord && pr.k === 'tht' && q.lv === 't' && c.zT == null && KK !== 'vv|nk' && KK !== 'vv|pnv') return;      // námetok bez samostatného horného pásu (jeden prvok) → horné THT sa vynechajú, nevyčnievajú do vzduchu
      if (pr.k === 'tht' && KK === 'vv|pn' && q.lv === 'd' && (byKey[c.key] || c).zT != null) { const f2 = vvScrew(c, q); if (f2) { out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), f2.P, f2.D, f2.R)); return; } }      /* nárožák na valbovom väzníku = B03: 2 THT dole v páse ako námetok (3. 12., 25ZK055: „malo by tam byť THT aj dole“) */
      if (pr.k === 'tht' && (KK === 'vv|pn' || KK === 'vv|pnv' || KK === 'vv|nk')) {      /* nárožák: horné THT cez uško */ const cb = byKey[c.key] || c; if (!('earP' in cb)) { const c = cb; const hk = +c.key.split(':')[3], H = R.sol[hk], TF = pickEl.filter(me => me.userData.el.t === 'm' && me.userData.el.k === c.k).map(me => elFrame(R, me.userData.el)).filter(Boolean);
          c.earP = H ? earTHT(hk, TF, c.at, H.u, H.n, H.w2 || 22.5, c.zT != null ? Math.max(20, c.zT - 60) : 20, c.zT != null ? c.zT + 260 : 400, pr, 2, c.zT != null ? c.zT + (SPP.vv.earUp || 60) : null) : null; c.earI = 0; }
        if (cb.earP && cb.earP.length) { const e = cb.earP[(cb.earI++) % cb.earP.length]; out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), e.P, e.D, [0, 0, 1])); return; }
        if (KK === 'vv|pnv' || KK === 'vv|pn') {      /* VRCHOL bez uška (3. 12., 25ZK055: „pri vrchu dva symboly ani jedno THT“): ako nárožná krokva bez uška – z oboch bokov nárožáka 30 mm nad stykom, 60° dolu do horného pásu nosníka */
          if (!('apxP' in cb)) cb.apxP = apexTHT(cb, pr, 2); if (cb.apxP && cb.apxP.length) { const e = cb.apxP[(cb.apxI = (cb.apxI || 0) + 1) % cb.apxP.length]; out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), e.P, e.D, e.R)); return; } } }      /* nárožák: horné THT cez uško valbového väzníka */
      const f = pr.k === 'tht' && q.lv ? vvScrew(c, q) : null;
      if (pr.k === 'uhol') q = vvUholQ(q, c, pr);
      let q2 = q; if ((pr.k === 'uhol' || pr.k === 'spojka') && gpOver(q, c, pr)) { const D = norm(pcResolve(q, c).D), loc = [dot(D, c.X), dot(D, c.Y), dot(D, c.Z)]; q2 = Object.assign({}, q, {p: [0, 1, 2].map(i => (q.p[i] || 0) - loc[i] * (T_GP + 0.2)), gp: 1}); }      // spojka / uhoľník na styčníkovom plechu → o hrúbku plechu ďalej od dreva
      if (f) { out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), f.P, f.D, f.R)); return; }
      if (pr.k === 'uhol' && KK === 'vv|v') { const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}), near = nearEls(c.at, 500);      /* D05 pri námetku na valbovom nosníku: klince vytŕčali do vzduchu (3. 12., 25ZK055) – natočenie overené na dreve ako pri spojke; strana podľa vvUholQ má prednosť pri zhode */
        let best = null; [[q2, 0.5], [fl(q2), 0]].forEach(([qa, bon]) => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}), sh = typeShapes(Object.assign({}, ty, {pc: [qb]}), c, Lb, hi), sc = orientScore(sh, near) + bon; if (window.__d05log) window.__d05log.push({k: c.key, fs, bon, sc, n: sh.length}); if (!best || sc > best.sc) best = {sc, sh}; }));
        out.push(...best.sh); return; }
      if (pr.k === 'spojka') { const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}), near = nearEls(c.at, 500);      /* spojka pri námetku: natočenie overené na dreve (1. 12.) */
        if (KK === 'vv|v') { out.push(...spojkaVV(ty, q2, c, Lb, hi).sh); return; }
        let best = null; [q2, fl(q2)].forEach(qa => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}), sh = typeShapes(Object.assign({}, ty, {pc: [qb]}), c, Lb, hi), sc = orientScore(sh, near); if (!best || sc > best.sc) best = {sc, sh}; }));
        out.push(...best.sh); return; }
      out.push(...typeShapes(Object.assign({}, ty, {pc: [q2]}), c, Lb, hi)); });
    return out; }
  // ktorý prút väzníka k sa miesta spoja naozaj týka (bod tesne v dreve pri mieste spoja)
  const MAC = new Map();
  function memberAt(k, P) { let best = null; pickEl.forEach(m => { const e = m.userData.el; if (e.t !== 'm' || e.k !== k) return; const F = elFrame(R, e); if (!F) return; const l = F.loc(P); let d = 0; for (let j = 0; j < 3; j++) d = Math.max(d, F.B[j][0] - l[j], l[j] - F.B[j][1]); if (d < 25 && (!best || d < best.d)) best = {d, mi: e.mi}; }); return best ? best.mi : null; }
  function cMembers(c) { if (MAC.has(c.key)) return MAC.get(c.key); const Z = [0, 0, 1], o = []; const pt = (dx, dz) => add(add(c.at, mul(c.X, dx)), mul(Z, dz));
    if (c.kd === 'ul') o.push([c.k, memberAt(c.k, pt(0, Math.min(40, (c.hB || 80) / 2)))]);
    else if (c.kd === 'vv') { const dz = Math.min(25, (c.hB || 60) / 2), hk = +c.key.split(':')[3]; o.push([c.k, memberAt(c.k, pt(-25, dz))]); o.push([hk, memberAt(hk, pt(20, dz))]); if (c.zT != null) { const zt = c.zT + Math.min(25, (c.hT || 60) / 2); o.push([c.k, memberAt(c.k, pt(-70, zt))]); o.push([hk, memberAt(hk, pt(20, zt))]); } }
    else if (c.kd === 'kv') { o.push([c.k, memberAt(c.k, pt(0, 25))]); if (c.hostK != null) o.push([c.hostK, memberAt(c.hostK, pt(0, -15))]); }      /* krokva aj pás väzníka (1. 12.: pri výbere typu sa nezvýraznilo všetko, čo treba) */
    else if (c.kd === 'zw') { if (c.sub === 'v') { o.push([c.k, memberAt(c.k, add(c.at, [0, 0, -30]))]); (c.ends || []).forEach(e => o.push([e.host, null])); } else { o.push([c.hostK, memberAt(c.hostK, add(c.at, mul(c.D, c.w2 || 22)))]); o.push([c.k, memberAt(c.k, add(c.at, mul(c.D, (c.hd || 45) + 25)))]); } }
    else o.push([c.k, memberAt(c.k, c.at)]);
    MAC.set(c.key, o); return o; }
  function elContacts(el) { if (!el) return []; if (el.t === 'm') return C.filter(c => (c.k === el.k || (c.kd === 'vv' && +c.key.split(':')[3] === el.k)) && (SPS.elAll || cMembers(c).some(([k, mi]) => k === el.k && mi === el.mi)));
    if (el.t === 'p') return C.filter(c => c.kd === 'ul' && c.key.split(':')[2] === String(el.i)); if (el.t === 'b') return C.filter(c => c.kd === 'zv' && c.key.split(':')[1] === String(el.i)); return []; }
  function grpName(c, el) { const sb = subOf(c); if (c.kd === 'ul') return sb === 'kon' ? 'Uloženie na pomúrnici – koniec' : 'Uloženie na pomúrnici – stredná podpora';
    if (c.kd === 'vv') { const host = el && el.t === 'm' && +c.key.split(':')[3] === el.k; return host ? `Námetok ${c.tm} ${sb === 'kolmo' ? 'kolmo' : 'šikmo'} dosadá sem` : `Námetok na ${c.host} – ${sb === 'kolmo' ? 'kolmo (klasický)' : 'šikmo na nárožnom'}`; }
    if (c.kd === 'kv') return /^NK/i.test(c.tm || '') ? 'Nárožná krokva na valbovom väzníku' : 'Krokva na väzníku – krokvová spojka'; if (c.kd === 'zw') return c.sub === 'v' ? 'Zvislý zavetrovací väzník' : 'Šikmý zavetrovací väzník'; return 'Zavetrenie cez väzník'; }
  function elGroups(el) { const G2 = {}; elContacts(el).forEach(c => { const k = grpName(c, el) + '|' + c.kd + '|' + subOf(c); (G2[k] = G2[k] || {nm: grpName(c, el), list: []}).list.push(c); }); return Object.values(G2); }
  function previewKeys(id, keys) { clear(ghost); const ty = id && L().ty[id]; if (!ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); keys.forEach(k => { const c = byKey[k]; if (c) typeShapesFit(ty, c, L(), keys.length < 8).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); }); need(); }
  // značka vybraného uzla
  const nodeMark = new THREE.Group(); G.add(nodeMark);
  function nodeDraw() { clear(nodeMark);
    if (SPS.elSel && !SPS.node && !SPS.mod) return;      /* výber prvku: žiadne oranžové krúžky na miestach (2. 12.: „vyšli staré spoje… daj preč“) */
    const c = SPS.node && byKey[SPS.node]; if (!c) return; const g = new THREE.TorusGeometry(0.06, 0.003, 8, 40), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: 0xB8475E, depthTest: false, transparent: true})); m.position.set(c.at[0] / 1000, c.at[1] / 1000, c.at[2] / 1000 + 0.002); m.renderOrder = 40; nodeMark.add(m); }
  const hideSp = id => { grp.children.forEach(o => { if (o.userData.spid === id) o.visible = false; }); };
  const E = edit3d({R, G, cam, dom, ctl: ctx.ctl || {set enabled(v) {}}, pickEl, elFrame, pieceLocal, pieceGeos, snapsAlong, lib: L, need, save: () => spSave(), rebuild: () => rebuild(), changed: () => ctx.changed && ctx.changed(), hideSp, ghost, clear, elName, MAT, typeRef: s => typeRef(s)});
  if (ctx.onPost) ctx.onPost(() => E.post());
  rebuild();
  // spĺňa typ na tomto mieste všetky pravidlá THT? (záber, vytŕčanie, vzduch, hlava, kolízie) – pre automatické spoje
  function vvOk(key, tId) { const c = byKey[key], Lb = L(), ty = Lb.ty[tId]; if (!c || !ty || c.kd !== 'vv') return true; let ok = true;
    // skúška nesmie zanechať stopu: skrutky iného typu na tom istom mieste sa dočasne nerátajú, výsledok skúšky sa po nej zabudne
    const keepS = SEGS.slice(), pa = vvPartner(c), mine = g => g.ck.startsWith(c.key + '|') || (pa && g.ck.startsWith(pa.key + '|'));      // aj partner rohovej dvojice (dostane rovnaké rozhodnutie)
    for (let i = SEGS.length - 1; i >= 0; i--) if (mine(SEGS[i])) SEGS.splice(i, 1); const vk = [...VVC.keys()];
    typePc(ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'tht' || !q.lv) return; if (q.lv === 't' && c.zT == null) return; const r = vvScrew(c, q); if (!r || r.sc >= 600) ok = false; });
    SEGS.length = 0; keepS.forEach(g => SEGS.push(g)); [...VVC.keys()].forEach(k => { if (!vk.includes(k)) VVC.delete(k); }); return ok; }
  function ulBrute(key, tId = 'D02') { const c = byKey[key], Lb = L(), ty = Lb.ty[tId]; if (!c || !ty) return null; const out = [];
    typePc(ty, Lb, c.kd).forEach((q, qi) => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'uhol') return; const flip = q2 => Object.assign({}, q2, {rf: [q2.rf[0], q2.rf[1] === 'w+' ? 'w-' : 'w+', q2.rf[2]], d: q2.d.map(v => -v)});
      [q, flip(q)].forEach((qs, fi) => { let best = null; for (let x = -250; x <= 250; x += 5) { const q2 = Object.assign({}, qs, {p: [x, q.p[1] || 0, q.p[2] || 0]}), arms = plateArms(q2, c, pr), air = arms.map(armAir), inw = arms.reduce((n, A) => n + A.S.filter(o => inEl(o.front)).length, 0); const sc = (air[0] + air[1]) * 10 + inw * 10 + Math.abs(x) / 100;
        if (!best || sc < best.sc) best = {sc, x, air, inw}; } out.push({qi, strana: fi ? 'druhá' : 'pôvodná', ...best, w: pr.w, a: pr.a, b: pr.b}); }); });
    const ang = (() => { const p = platesOf(R).find(pp => pp.i === +key.split(':')[2]); if (!p) return null; const u = norm([p.B[0] - p.A[0], p.B[1] - p.A[1], 0]); return Math.round(Math.acos(Math.min(1, Math.abs(dot(u, [c.X[0], c.X[1], 0])))) * 57.3); })();
    return {ang, pomW: (() => { const p = platesOf(R).find(pp => pp.i === +key.split(':')[2]); return p ? 2 * p.hw : null; })(), out}; }
  // KROKVOVÁ SPOJKA na zablokovanej strane (uložený spoj spred kontroly strany – 1. 12.: „je to medzi prvkami, nevidno to“): ľavá ↔ pravá podľa voľnej strany
  try { const Lb = L(), lrT = t => { const ty = Lb.ty[t]; const it = ty && (ty.it || []).find(i => (Lb.pr[i.pr] || {}).k === 'spojka'); return it ? Lb.pr[it.pr].lr || null : null; }, twin = t => Object.keys(Lb.ty).find(t2 => t2 !== t && lrT(t2) && lrT(t2) !== lrT(t) && (Lb.ty[t2].it || []).length === (Lb.ty[t].it || []).length);
    SPS.SP.list.forEach(sp => { const c = byKey[sp.key]; if (!c || c.kd !== 'kv' || !sp.t || !c.lrBlocked || lrT(sp.t) !== c.lrBlocked) return; const t2 = twin(sp.t); if (t2) sp.t = t2; }); } catch (e) { /* bez zmeny */ }
  // UPRATANIE: automatické spoje na miestach, ktorých druh už nemá ten typ v pravidle (napr. B03 na PN2 → N11 – „tento spoj sme ešte nerobili“, 1. 12.); ručné ostanú
  try { const R0 = getRules(), before = SPS.SP.list.length, gone = new Set(); const pomT0 = new Set(ruleOf(R0, 'pom').t); SPS.SP.list = SPS.SP.list.filter(sp => { if (!sp.auto || !sp.t) return true; const c = byKey[sp.key]; if (!c || (c.kd !== 'vv' && c.kd !== 'kv' && c.kd !== 'ul') || (c.kd === 'ul' && pomT0.has(sp.t))) return true; const ok = ruleOf(R0, KIND(c)).t.includes(sp.t);      /* aj pomúrnica (krátka = 1 uholník, 2. 12.); kotvy A01 ostávajú */ if (!ok) gone.add(sp.key); return ok; });
    /* automatický spoj iného typu, než hovorí pravidlo, sa nahradí typom z pravidla (2. 12.: zmena B03 → B01 pri nárožáku miesta vyprázdnila); nárožák bez spoja dostane B01 */
    { const keys = new Set(SPS.SP.list.filter(x => x.t && x.key).map(x => x.key)); C.forEach(c => { if (keys.has(c.key)) return; if (gone.has(c.key) || (!SPS.SP.migPn && KIND(c) === 'vv|pn')) ruleOf(R0, KIND(c)).t.forEach(t => { SPS.SP.list.push({id: uid(), t, key: c.key, auto: 1}); SPS.dedup = (SPS.dedup || 0) + 1; }); }); SPS.SP.migPn = 1; }      /* jednorazovo – ručne zmazaný spoj sa už nevráti */
    if (SPS.SP.list.length < before) SPS.dedup = (SPS.dedup || 0) + before - SPS.SP.list.length; } catch (e) { /* bez upratania */ }
  /* 13. 12. používateľ: „3D detaily sa vkladajú podľa symbolov v 2D“ – každý 2D symbol s miestom (key) = spoj v 3D na tom mieste (z2d).
     Automatické spoje z pravidiel 3D (auto) sa zrušia; ručné úpravy v 3D (bez auto/z2d) ostanú a na ich mieste 2D nič nepridá. */
  let Z2S = null;
  /* 14. 12. používateľ („kotvy si prečo nepridal do 3D?“): symboly zo Segmentu (napr. kotvy pomúrnice A01) nemajú miesto spoja – priradia sa k najbližšiemu uloženiu väzníka
     na pomúrnici a posunú sa presne na miesto symbolu (bez posunu do stredu poľa) */
  const segTo3d = q => { let best = null, bd = 4000; Object.values(byKey).forEach(c => { if (c.kd !== 'ul' || !c.X || !c.Y) return; const d = Math.hypot(q.x - c.at[0], q.y - c.at[1]); if (d < bd) { bd = d; best = c; } }); if (!best) return null;
    const dx = q.x - best.at[0], dy = q.y - best.at[1], lx = Math.hypot(best.X[0], best.X[1]) || 1, ly = Math.hypot(best.Y[0], best.Y[1]) || 1;
    return {key: best.key, dp: [Math.round((dx * best.X[0] + dy * best.X[1]) / (lx * lx)), Math.round((dx * best.Y[0] + dy * best.Y[1]) / (ly * ly)), 0], nm: 1}; };
  function sync2d() { const S2 = SPS.z2d ? SPS.z2d() : null; if (!S2 || SPS.ro) return false;
    const W = S2.filter(q => q.key && byKey[q.key]).concat(S2.filter(q => q.key && !byKey[q.key] && /^sg:/.test(q.key)).map(q => { const m = segTo3d(q); return m ? Object.assign({}, q, m, {seg: 1}) : null; }).filter(Boolean));      /* 13. 12. používateľ: v 2D nič nie je → ani v 3D nič (staré automatické spoje preč); ručné spoje z 3D ostávajú */
    const t3 = q => { if (q.n !== 'E01') return q.n; const e = ruleOf(getRules(), KIND(byKey[q.key])).t.find(t => /^E0[34]$/.test(t)); return e || 'E01'; };      /* vo výkrese neutrálna E01, v 3D ľavá / pravá podľa voľnej strany */
    const want = W.map(q => q.key + '|' + t3(q) + (q.seg ? '|' + q.dp.join(',') : '')), sig = want.slice().sort().join(','); if (sig === Z2S) return false; Z2S = sig;
    const ws = new Set(want), man = new Set(SPS.SP.list.filter(sp => !sp.auto && !sp.z2d && sp.key).map(sp => sp.key)), n0 = JSON.stringify(SPS.SP.list);
    SPS.SP.list = SPS.SP.list.filter(sp => !(sp.auto && byKey[sp.key]) && !(sp.z2d && !ws.has(sp.key + '|' + sp.t + (sp.nm ? '|' + (sp.dp || []).join(',') : ''))));
    const have = new Set(SPS.SP.list.filter(sp => sp.z2d).map(sp => sp.key + '|' + sp.t + (sp.nm ? '|' + (sp.dp || []).join(',') : '')));
    W.forEach((q, i) => { const id = want[i]; if (have.has(id) || man.has(q.key)) return; have.add(id); let ob = q.ob; try { ob = ob || objRef(R, [q.x, q.y]); } catch (e) { ob = null; } SPS.SP.list.push(Object.assign({id: uid(), t: t3(q), key: q.key, z2d: 1}, q.seg ? {dp: q.dp, nm: 1} : {}, ob ? {ob} : {})); });      /* 13. 12.: spoj vie, ku ktorému väzníku a stene patrí */
    SPS.SP.migPn = 1; if (JSON.stringify(SPS.SP.list) === n0) return false; LAST = JSON.stringify(SPS.SP.list); if (!SPS.SP.list.length) SPS.forceEmpty = true; spSaveRaw(); return true; }      /* prevzatie z 2D nie je krok pre Ctrl+Z */
  try { if (sync2d()) setTimeout(() => { rebuild(); ctx.changed && ctx.changed(); }, 0); } catch (e) { console.warn('spoje z 2D', e); }      /* 13. 12.: 3D sa prekreslí hneď po prevzatí z 2D (inak ostali staré spoje na obrazovke) */
  /* 13. 12.: pomúrnica upravená v 2D – prestavať pomúrnice a miesta spojov v 3D */
  function pomSync() { try { if (ctx.rebuildPom) ctx.rebuildPom(); pomInval(); POMDIRTY = true; pomContacts(); rebuild(); } catch (e) { console.warn('pomúrnica z 2D', e); } }
  return {pomSync, dbgPc: (key, t) => { const c = byKey[key]; return {K: KIND(c), pL: c.pL, sg: outerSign(c), at: c.at, raw: typePc(L().ty[t], L(), c.kd).map(q => ({pr: q.pr, rf: q.rf, d: q.d})), fit: platesFitAll(L().ty[t], c).map(q => ({rf: q.rf, d: q.d, p: q.p}))}; }, dbgVV: (key, t) => { const c = byKey[key], ty = L().ty[t]; if (!c || !ty) return null; const res = []; typePc(ty, L(), c.kd).forEach(q => { const pr = L().pr[q.pr]; if (!pr || pr.k !== 'tht') return; const f = q.lv ? vvScrew(c, q) : null; res.push({lv: q.lv, ok: !!f, P: f ? f.P.map(Math.round) : null}); }); return {res, ear: (c.earP || []).length, at: c.at.map(Math.round), zT: c.zT}; }, kindOf: c => kindKey(c), pomt: POMT, zavt: ZAVT, grpVis: v => { grp.visible = v; need(); }, xrayRe: () => ctx.xray(spView() !== 'plne'), tyList, tyFam, tyView, tint: on => ctx.tint && ctx.tint(on), clip: (P, r) => ctx.clip && ctx.clip(P, r), uwide: () => [...UWIDE], chk: () => plateCheck(), ulDbg: (key, t) => { const c = byKey[key], Lb = L(), ty = Lb.ty[t]; if (!c || !ty) return null; NEARL = nearEls(c.at, 400); const F = platesFitAll(ty, c).filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'); const bad = sh => F.map(q => armBad(plateArms(Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), c, Lb.pr[q.pr]))); const scan = []; for (let sh = -200; sh <= 200; sh += 20) scan.push([sh, bad(sh)]); const q0 = F[0], q1 = F[1]; let flipScan = null; if (q0 && q1) { const q1f = Object.assign({}, q1, {rf: [q1.rf[0], q1.rf[1] === 'w+' ? 'w-' : 'w+', q1.rf[2]], d: (q1.d || [0, 0, 0]).map(v => -v), p: [(q0.p[0] || 0) + 1.25, q1.p[1] || 0, q1.p[2] || 0]}); flipScan = []; for (let sh = -200; sh <= 200; sh += 20) { const at = q => Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), A0 = plateArms(at(q0), c, Lb.pr[q0.pr]), A1 = plateArms(at(q1f), c, Lb.pr[q1.pr]); flipScan.push([sh, armBad(A0), armAir(A1[0]), armAir(A1[1] || A1[0]), A1.reduce((n, A) => n + A.S.filter(o => inEl(o.front)).length, 0), armsOverlap(A0, A1) ? 1 : 0]); } }
      return {now: bad(0), p: F.map(q => q.p[0]), scan, flipScan}; }, ulBrute, vvOk, vvBrute, vvSegs: () => SEGS, vvReset: () => { PCC = null; SVV.clear(); VSIDE.clear(); VVC.clear(); VVS.clear(); SEGS.length = 0; GCACHE.clear(); UFA.clear(); VVP.clear(); SIGC.clear(); UPL.length = 0; UWIDE.clear(); }, plateRuns: () => plateRuns(platesOf(R)), lib: () => L(), focus: (P, d, dir) => ctx.focus && ctx.focus(P, d, dir), openMod: M => ctx.openMod && ctx.openMod(M), closeMod: () => ctx.closeMod && ctx.closeMod(), meetOf, elName, rebuild, move, leave, click, key, explode, asType, commitType, setTool: (k, v) => { SPS.P = k === 'P' ? v : null; SPS.T = k === 'T' ? v : null; SPS.Thalf = null; SPS.sel = null; SPS.msel = []; leave(); toolView(); dom.style.cursor = v ? 'crosshair' : ''; rebuild(); }, C, byKey, R, E, previewTypes, previewGen, cDesc, genA01, platesFitAll, nailsW, dbg: {pickEl, hoverPiece, plateSnap, elFrame, ghost, cur: () => cur, hoverType, typeDp, move}, openAt, mirror, elContacts, checkList, plateCheck, dupNear, kDraw, subOf, cDesc, nodeTypes, previewType, elGroups, previewKeys, nodeDraw: () => { nodeDraw(); need(); }, looseNear: () => SPS.mod ? SPS.SP.list.filter(x => { if (!x.pr) return false; const w = pieceWorld(R, x); return w && nearMod(w.P) && Math.hypot(...sub(w.P, SPS.mod.P)) < 700; }) : [], dispose: () => { tip.remove(); E.dispose(); dom.removeEventListener('dblclick', dbl); }};
}

// ------------------------------------------------------------------ PALETA (vpravo v 3D, len keď sú Spoje zapnuté)
const KGROUP = [['tht', 'THT skrutky'], ['skr', 'Metrické skrutky (svorníky)'], ['klin', 'Klince'], ['kotva', 'Kotvy'], ['tyc', 'Závitové tyče'], ['hmoz', 'Hmoždinky'], ['uhol', 'Uhoľníky'], ['spojka', 'Krokvové spojky'], ['pas', 'Pásy'], ['strm', 'Strmene a závesy'], ['patka', 'Pätky']];
const KD_SHORT = {ul: 'na pomúrnici', vv: 'väzník na väzníku', zv: 'zavetrenie', '*': 'kdekoľvek'};
// ŠTANDARDNÉ SPOJE – situácie, pre ktoré sa detail kladie automaticky (pravidlá sa ukladajú pre celú firmu; prechádzame ich spolu jednu po druhej)
const RK = [['pom', 'Kotvenie pomúrnice do venca (A01)', 'kotva v strede poľa medzi väzníkmi – ľahká krytina (do 0,45 kN/m²) v každom poli, ťažšia v každom druhom; za krajným väzníkom 300 mm od neho (najďalej po min. vzdialenosť od konca pomúrnice); keď tam nie je miesto, kotva navyše v krajnom poli pri väzníku'], ['ul|e', 'Väzník na pomúrnici – koncová podpora', 'väzník kolmo na pomúrnicu, uloženie pri konci väzníka (do 600 mm)'], ['ul|m', 'Väzník na pomúrnici – stredná podpora', 'väzník kolmo na pomúrnicu, vnútorná podpera'],
  ['ul|k', 'Krátka pomúrnica (štítový väzník)', '1 uholník z vnútornej strany štítového väzníka – zvonka ide OSB doska'], ['ul|s', 'Šikmý väzník na pomúrnici (nárožný, úžľabný, roh)', 'väzník ide cez pomúrnicu šikmo – nárožné väzníky na rohu stavby'],
  ['vv|nknk', 'Nárožné krokvy vo vrchole', '2× THT Ø6×100 – nárožná krokva do nárožnej krokvy'], ['vv|knk', 'Krokva na nárožnej krokve', '2× THT Ø6×100 z boku krokvy do nárožnej krokvy'], ['vv|nk', 'Nárožná krokva opretá o valbový väzník', '2× THT Ø6×100 vodorovne cez uško valbového väzníka do nárožnej krokvy'], ['vv|pnv', 'Nárožáky vo vrchole na nosníku', '1 spoj na bod: 2× THT Ø6×100 z oboch bokov nárožáka 30 mm nad stykom, 60° dolu do horného pásu nosníka (3. 12.)'], ['vv|pn', 'Nárožák na valbovom väzníku', '4× THT Ø6×100 (B03): 2 dole v páse ako námetok, 2 hore vodorovne cez uško valbového väzníka do horného pásu nárožáka; vo vrchole bez uška 1 spoj – 2 THT z oboch bokov 60° dolu (3. 12.)'], ['kv|nk', 'Nárožná krokva na valbovom nosníku', '2× THT Ø6×100 z bokov nárožnej krokvy šikmo do horného pásu – nie krokvová spojka'], ['vv|v', 'Námetok na prvý valbový nosník', 'spodný pás: 1 uholník KPL 4 (proti preklopeniu); horný pás: krokvová spojka LK'], ['vv|k', 'Námetok kolmo na väzník', 'klasický námetok – kolmo na nosný väzník'], ['vv|s', 'Námetok šikmo na nárožný väzník', 'jeden námetok do miesta nárožáka'],
  ['vv|r', 'Rohové námetky z oboch strán', 'dva námetky do toho istého miesta nárožáka z oboch strán – 2 THT hore + 2 dole z jednej strany, to isté zrkadlovo'], ['kv', 'Krokva na väzníku', 'krokvová spojka striedavo – 1. väzník ľavá, 2. pravá, 3. ľavá… (pozdĺž krokvy)'], ['zv', 'Zavetrenie na väzníku', 'zavetrovací pás / lata cez väzník'],
  ['zw|v', 'Zvislý zavetrovací väzník W', 'dole 1 KPL 4 (2×4 klince) na každej krajnej zvislici z vnútornej strany W; THT Ø6×120 cez krajné zvislice do susedných väzníkov – 1 na 300 mm výšky (2–5) + 1 hore do horného pásu na každom konci; číslo detailu podľa počtu THT (F01, F02, F03); prvý W od štítu Ø6×180 (F04–F06) – OVERIŤ'],
  ['zw|s', 'Šikmý / vodorovný zavetrovací väzník W', '1 THT Ø6×120 v mieste, kde pás W prilieha k väzníku, najviac každý 1 m (F07); prvý W od štítu (pod OSB) Ø6×180 (F08) – OVERIŤ']];
let KIND = null;      // situácia miesta (nastaví vrstva – potrebuje geometriu väzníkov)
const kindKey = c => KIND ? KIND(c) : c.kd === 'ul' ? 'ul|' + (c.end ? 'e' : 'm') : c.kd;
// staré automatické pravidlá (text) sa ignorujú – štandardy začínajú prázdne a dopĺňame ich spolu jeden po druhom (používateľ 30. 11.)
// predvolené: A01 kotvenie pomúrnice, D02 = obojstranné uhoľníky pri každom uložení spodného pásu na pomúrnicu (používateľ 30. 11.)
export const ruleFor = k => ruleOf(getRules(), k);      /* 2D návrh (navrh2d.js) – rovnaké pravidlá ako 3D */
const ruleOf = (R0, k) => { const r = R0[k]; if (!r || typeof r !== 'object') return k === 'pom' ? {t: ['A01'], ok: false, note: ''} : k === 'ul|k' ? {t: ['D05'], ok: false, note: ''} : /^ul\|/.test(k) ? {t: ['D02'], ok: false, note: ''} : k === 'vv|r' ? {t: ['B03'], ok: false, note: ''} : k === 'vv|s' ? {t: ['B03'], ok: false, note: ''} :      /* 2. 12.: „chýba THT, nevie to rozoznať všade“ – samostatný námetok / krokva šikmo na nárožáku = ako rohové (THT) */ k === 'kv' ? {t: ['E03', 'E04'], ok: false, note: ''} : k === 'vv|v' ? {t: ['D05', 'E03'], ok: false, note: ''} :      /* dole KPL 4, hore krokvová spojka – námetok opretý o prvý valbový nosník (1. 12.) */ k === 'kv|nk' ? {t: ['B01'], ok: false, note: ''} : k === 'vv|pnv' ? {t: ['B01'], ok: false, note: ''} : k === 'vv|pnv2' ? {t: [], ok: false, note: ''} : k === 'vv|pn' ? {t: ['B03'], ok: false, note: ''} : k === 'vv|nk' ? {t: ['B01'], ok: false, note: ''} : k === 'vv|knk' ? {t: ['B01'], ok: false, note: ''} : k === 'vv|nknk' ? {t: ['B01'], ok: false, note: ''} : k === 'zw|v' ? {t: ['F01'], ok: false, note: ''} : k === 'zw|s' ? {t: ['F07'], ok: false, note: ''} : {t: [], ok: false, note: ''};      /* rohové námetky: B03 – 2 THT hore + 2 dole z jednej strany, druhý námetok zrkadlovo */ return {t: r.t || [], ok: !!r.ok, note: r.note || ''}; };
function coverage(layer) { const have = new Set(SPS.SP.list.filter(s => s.t && s.key).map(s => s.key)), miss = {}; layer.C.forEach(c => { if (!have.has(c.key)) { const k = kindKey(c); miss[k] = (miss[k] || 0) + 1; } });
  return {miss, n: Object.values(miss).reduce((a, b) => a + b, 0), all: layer.C.length}; }
/* W: predvolený detail z pravidla (F01 / F07) sa zmení podľa miesta – zvislý W: číslo podľa počtu THT (rank 0/1/2 → F01/F02/F03), prvý od štítu +3 (F04–F06); ležiaci prvý od štítu F08 */
export function zwTypeOf(c, t0) { if (c.sub === 'v' && t0 === 'F01') return 'F0' + (1 + (c.rank || 0)); if (c.sub === 's' && t0 === 'F07' && c.gab) return 'F08'; return t0; }
function autoApply(layer, rules, mode, only) { let add = 0, rep = 0; const R0 = rules;      // only = len jedna situácia (napr. 'vv|r' – rohové námetky)
  { const r = ruleOf(R0, 'pom'); if (r.t.length && layer.genA01 && (!only || only === 'pom')) { const t = r.t[0], heavy = SPS.SP.kryt === 't';
    if (mode === 'all') SPS.SP.list = SPS.SP.list.filter(s => s.t !== t); else if (mode === 'auto') SPS.SP.list = SPS.SP.list.filter(s => !(s.t === t && s.auto));
    const have = SPS.SP.list.filter(s => s.t === t).map(s => { const c = layer.byKey[s.key]; if (!c) return null; const cc = cOf(s, c), P = typeCenter(lib().ty[t], cc, lib()); return P; }).filter(Boolean);
    layer.genA01(heavy, t).forEach(g => { const c = layer.byKey[g.key], P = typeCenter(lib().ty[t], cOf({dp: g.dp}, c), lib()); if (have.some(h => Math.hypot(h[0] - P[0], h[1] - P[1]) < 150)) return; SPS.SP.list.push({id: uid(), t, key: g.key, dp: g.dp, auto: 1}); add++; }); } }
  const pomT = new Set(ruleOf(R0, 'pom').t);      // kotvy pomúrnice (A01) sú pripnuté k miestu väzníka, ale nie sú spojom väzníka
  layer.C.forEach(c => { if (only && kindKey(c) !== only) return; const r = ruleOf(R0, kindKey(c)); if (!r.t.length) return; const ex = SPS.SP.list.filter(s => s.t && s.key === c.key && !pomT.has(s.t));
    if (mode === 'empty' && ex.length) { if (kindKey(c) === 'vv|v' && ex.every(s => s.auto)) r.t.filter(t => !ex.some(s => s.t === t)).forEach(t => { SPS.SP.list.push({id: uid(), t, key: c.key, auto: 1}); add++; }); return; }      /* doplniť chýbajúci detail z pravidla (napr. LK hore k D05 dole) */ if (mode === 'auto' && ex.some(s => !s.auto)) return;      // ručne položené spoje sa nikdy neprepisujú v režime 'auto'
    if (ex.length) { SPS.SP.list = SPS.SP.list.filter(s => !(s.t && s.key === c.key && !pomT.has(s.t) && (mode === 'all' || s.auto))); rep++; } else add++;
    // krokva na väzníku: z ľavej a pravej spojky v pravidle sa dá tá, ktorá patrí na toto kríženie (striedavo pozdĺž krokvy)
    const lrOf = t => { const ty = lib().ty[t]; if (!ty) return null; const it = (ty.it || []).find(i => (lib().pr[i.pr] || {}).k === 'spojka'); return it ? (lib().pr[it.pr].lr || null) : null; };
    const TL = c.kd === 'kv' && r.t.some(t => lrOf(t)) ? r.t.filter(t => !lrOf(t) || lrOf(t) === c.lr) : r.t;
    TL.forEach(t0 => { let t = c.kd === 'zw' ? zwTypeOf(c, t0) : t0; const lt = SPP.vv.longer[t0];      // bezpečnosť: keď skrutky typu na mieste nespĺňajú pravidlá (záber…) a dlhší variant áno → dlhší (30. 11.: N2→PN, 6×100 nemá žiadnu vyhovujúcu polohu)
      if (lt && lib().ty[lt] && layer.vvOk && !layer.vvOk(c.key, t0) && layer.vvOk(c.key, lt)) t = lt;
      { const fam = new Set([t0, lt].filter(Boolean)); SPS.SP.list = SPS.SP.list.filter(x => !(x.key === c.key && x.auto && fam.has(x.t) && x.t !== t)); }      // nikdy dva varianty (B03 aj B05) na jednom mieste – 4 skrutky v jednom páse (1. 12.)
      if (layer.dupNear && layer.dupNear(t, c.key)) return; SPS.SP.list.push({id: uid(), t, key: c.key, auto: 1}); }); });
  spSave(); return {add, rep}; }
// ------------------------------------------------------------------ EDITOR ŠTANDARDNÝCH SPOJOV (v pravom paneli): situácie → detaily (aj viac naraz), stav „prejdené“, poznámka, príklad v 3D
// AUTOMATICKÉ SPOJE – stručne (používateľ 30. 11.: „nikto nemá čas čítať romány“): riadok = situácia · detail · počet · ✓; klik = pod ním detaily, príklady, schváliť
const RK_SHORT = {pom: 'Kotvenie pomúrnice', 'ul|e': 'Pomúrnica – koniec', 'ul|m': 'Pomúrnica – stred', 'ul|s': 'Pomúrnica – šikmý väzník', 'ul|k': 'Krátka pomúrnica', 'vv|v': 'Námetok – valbový nosník', 'kv|nk': 'Nárožná krokva – valbový', 'vv|pn': 'Nárožák – valbový', 'vv|nk': 'Nárožná krokva – opretá', 'vv|knk': 'Krokva – nárožná krokva', 'vv|nknk': 'Nárožné krokvy – vrchol', 'vv|k': 'Námetok kolmo', 'vv|s': 'Námetok šikmo', 'vv|r': 'Rohové námetky', kv: 'Krokva na väzníku', zv: 'Zavetrenie', 'zw|v': 'Zavetrovací väzník – zvislý', 'zw|s': 'Zavetrovací väzník – šikmý'};
function stdHtml(layer, Lb) { const R0 = getRules(), TL = typeList(Lb), cur = SPS.stdK || RK[0][0], kryt = SPS.SP.kryt === 't', cnt = k => layer.C.filter(c => kindKey(c) === k).length;
  const nOf = k => { const r = ruleOf(R0, k); return k === 'pom' ? layer.genA01(kryt, r.t[0] || 'A01').length : cnt(k); };
  const row = ([k]) => { const r = ruleOf(R0, k), on = k === cur && SPS.stdOpen !== false, m = nOf(k), ex = layer.C.filter(c => kindKey(c) === k), ei = Math.min(SPS.stdE || 0, Math.max(0, ex.length - 1));
    const sy = t => { const ty = Lb.ty[t]; return ty ? `<span class="si">${symIcoL(ty, 20)}</span>` : `<span class="si tx">${esc(t)}</span>`; };
    return `<div class="sr3${on ? ' on' : ''}${!m ? ' nil' : ''}"><button class="sh3" data-stdk="${k}"><span class="nm">${esc(RK_SHORT[k] || k)}</span><span class="sy">${r.t.length ? r.t.map(sy).join('') : '<i>—</i>'}</span><em>${m || '–'}</em></button>
      ${on ? `<div class="sb3"><div class="chs">${r.t.map((t, ti) => { const ty = Lb.ty[t]; return `<span class="chp" title="${esc(ty ? shortTxt(ty, Lb) : t)}">${sy(t)}<b>${esc(t)}</b><button data-stdx="${ti}" title="odobrať">✕</button></span>`; }).join('')}<button class="adb${SPS.stdAdd ? ' on' : ''}" data-stdplus title="pridať detail">＋</button>${k !== 'pom' && ex.length > 1 ? `<span class="exn"><button data-stde="-1" title="predchádzajúce miesto">‹</button>${ei + 1}/${ex.length}<button data-stde="1" title="ďalšie miesto">›</button></span>` : ''}</div>
        ${r.t.length && m ? `<button class="sgo3" data-stdgo="${k}" title="osadiť len túto situáciu">${cv.miss[k] ? `Osadiť len tieto (${cv.miss[k]})` : 'Prepočítať len tieto'}</button>` : ''}
        ${SPS.stdAdd ? `<div class="sgr">${TL.filter(t => !r.t.includes(t.id)).map(t => `<button data-stdadd2="${esc(t.id)}" title="${esc(t.id + ' · ' + shortTxt(t, Lb))}">${sy(t.id)}<span>${esc(t.id)}</span></button>`).join('')}</div>` : ''}</div>` : ''}</div>`; };
  const cv = coverage(layer);
  return `<div class="std2 std4"><div class="sth3"><b>Automatické spoje</b><span class="${cv.n ? 'miss' : 'ok'}">${cv.n ? `${cv.n} miest bez spoja` : 'všetko má spoj ✓'}</span></div>
    <div class="kr3"><button data-kr3="l" class="${!kryt ? 'on' : ''}">Ľahká krytina</button><button data-kr3="t" class="${kryt ? 'on' : ''}">Ťažká krytina</button></div>
    <div class="stab3">${RK.map(row).join('')}</div>
    <div class="sf3"><button class="pri" data-sp="autogo" data-am3="empty">${cv.n ? `Doplniť spoje (${cv.n})` : 'Doplniť spoje'}</button><button class="lnk" data-sp="autogo2" title="automatické spoje sa prepočítajú podľa pravidiel, ručné ostanú">Prepočítať automatické</button></div></div>`; }
// príklad situácie: plynulo k nemu v bežnom 3D (nie modelár – používateľ 30. 11.), oranžový náhľad detailov
function stdGo(layer, c) { if (SPS.mod) layer.closeMod(); if (layer.focus) layer.focus(c.at, 1.1); }
function stdWire(el, layer, redraw) { const R0 = getRules(), k = SPS.stdK || RK[0][0], r = ruleOf(R0, k), save = nr => { const all = getRules(); all[k] = nr; saveRules(all); SPS.stdSaved = k; clearTimeout(stdWire.t); stdWire.t = setTimeout(() => { SPS.stdSaved = null; const b = document.querySelector('.ssv'); if (b) b.remove(); }, 2600); };
  const ex = layer.C.filter(c => kindKey(c) === k), show = () => { const c = ex[Math.min(SPS.stdE || 0, ex.length - 1)]; if (!c) return; stdGo(layer, c); if (r.t.length) layer.previewTypes(r.t, c.key); };
  const q = s => el.querySelector(s);
  if (k === 'pom') { if (SPS.mod) layer.closeMod(); setTimeout(() => layer.previewGen(r.t[0] || 'A01', layer.genA01(SPS.SP.kryt === 't', r.t[0])), 30);
    el.querySelectorAll('input[name="kryt"]').forEach(x => x.onchange = () => { SPS.SP.kryt = x.value; spSave(); redraw(); }); }

  el.querySelectorAll('[data-stdk]').forEach(b => b.onclick = () => { SPS.stdAdd = false; if (SPS.stdK === b.dataset.stdk && SPS.stdOpen !== false) { SPS.stdOpen = false; redraw(); return; } SPS.stdOpen = true; SPS.stdK = b.dataset.stdk; SPS.stdE = 0; redraw(); setTimeout(() => { const c = layer.C.find(o => kindKey(o) === SPS.stdK); if (c) { stdGo(layer, c); const rr = ruleOf(getRules(), SPS.stdK); if (rr.t.length) layer.previewTypes(rr.t, c.key); } }, 30); });
  el.querySelectorAll('[data-stde]').forEach(b => b.onclick = () => { if (!ex.length) return; SPS.stdE = ((SPS.stdE || 0) + (+b.dataset.stde) + ex.length) % ex.length; redraw(); setTimeout(show, 30); });
  el.querySelectorAll('[data-stdx]').forEach(b => b.onclick = () => { const t = r.t.slice(); t.splice(+b.dataset.stdx, 1); save(Object.assign({}, r, {t, ok: false})); redraw(); setTimeout(show, 30); });
  { const a = q('[data-stdplus]'); if (a) a.onclick = () => { SPS.stdAdd = !SPS.stdAdd; redraw(); }; }
  el.querySelectorAll('[data-stdadd2]').forEach(b => b.onclick = () => { SPS.stdAdd = false; save(Object.assign({}, r, {t: r.t.concat([b.dataset.stdadd2]), ok: false})); redraw(); setTimeout(show, 30); });
  el.querySelectorAll('[data-kr3]').forEach(b => b.onclick = () => { SPS.SP.kryt = b.dataset.kr3; spSave(); redraw(); });
  { const n = q('[data-stdnote]'); if (n) n.onchange = () => save(Object.assign({}, r, {note: n.value})); }
  { const o = q('[data-stdok]'); if (o) o.onclick = () => { save(Object.assign({}, r, {ok: !r.ok})); redraw(); }; }
  el.querySelectorAll('[data-stdokk]').forEach(b => b.onclick = () => { const kk = b.dataset.stdokk, all = getRules(), rr = ruleOf(all, kk); all[kk] = Object.assign({}, rr, {ok: !rr.ok}); saveRules(all); redraw(); });
  { const nx = q('[data-stdnext]'); if (nx) nx.onclick = () => { const i = RK.findIndex(x => x[0] === k); SPS.stdK = RK[(i + 1) % RK.length][0]; SPS.stdE = 0; redraw(); setTimeout(() => { const c = layer.C.find(o => kindKey(o) === SPS.stdK); if (c) { stdGo(layer, c); const rr = ruleOf(getRules(), SPS.stdK); if (rr.t.length) layer.previewTypes(rr.t, c.key); } }, 30); }; }
  const goAuto = mode => {  const r2 = autoApply(layer, getRules(), mode); SPS.auto = false; SPS.tab = 'us'; SPS.msg = ''; layer.rebuild(); redraw();
    try { window.dispatchEvent(new CustomEvent('lnsvz-status', {detail: {t: `Štandardy: ${r2.add} nových miest${r2.rep ? ', ' + r2.rep + ' prepočítaných' : ''}`}})); } catch (e) { /* nič */ } };
  { const b = q('[data-stdgo]'); if (b) b.onclick = () => { const k = b.dataset.stdgo, r2 = autoApply(layer, getRules(), coverage(layer).miss[k] ? 'empty' : 'auto', k); layer.rebuild(); redraw();
    try { window.dispatchEvent(new CustomEvent('lnsvz-status', {detail: {t: `${RK_SHORT[k] || k}: ${r2.add} nových${r2.rep ? ', ' + r2.rep + ' prepočítaných' : ''}`}})); } catch (e) { /* nič */ } }; }
  q('[data-sp="autogo"]').onclick = () => goAuto('empty'); { const g2 = q('[data-sp="autogo2"]'); if (g2) g2.onclick = () => goAuto('auto'); }
}
// nadväzujúce pomúrnice v jednej línii (Pamir delí stenu na úseky) = jeden priebeh pri kotvení: pole cez spoj úsekov má kotvu v strede,
// na styku úsekov nie sú „koncové“ kotvy (používateľ 30. 11.: „prečo sú tu dve a nie na stred?“)
function plateRuns(PL) { const runs = PL.map(p => Object.assign({}, p, {ids: [p.i]})); let ch = true;
  const dir = p => { const dx = p.B[0] - p.A[0], dy = p.B[1] - p.A[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  while (ch) { ch = false; for (let i = 0; i < runs.length && !ch; i++) for (let j = i + 1; j < runs.length && !ch; j++) { const a = runs[i], b = runs[j], ea = dir(a), eb = dir(b);
    if (Math.abs(ea[0] * eb[0] + ea[1] * eb[1]) < 0.9995 || Math.abs(a.top - b.top) > 5 || Math.abs(a.hw - b.hw) > 3) continue;
    const off = q => Math.abs((q[0] - a.A[0]) * -ea[1] + (q[1] - a.A[1]) * ea[0]); if (off(b.A) > 8 || off(b.B) > 8) continue;
    const pr = q => (q[0] - a.A[0]) * ea[0] + (q[1] - a.A[1]) * ea[1], La = pr(a.B), sb = [pr(b.A), pr(b.B)], lo = Math.min(...sb), hi = Math.max(...sb);
    if (lo > La + 30 || hi < -30) continue;      // úseky sa musia dotýkať alebo prekrývať
    const s0 = Math.min(0, lo), s1 = Math.max(La, hi), P = s => [a.A[0] + ea[0] * s, a.A[1] + ea[1] * s];
    runs[i] = Object.assign({}, a, {A: P(s0), B: P(s1), ids: a.ids.concat(b.ids)}); runs.splice(j, 1); ch = true; } }
  return runs; }
// krátky popis typu do knižnice (používateľ 30. 11.: „2× THT Ø6,0-100 · SP – a koniec“): hlavné kusy, skrátené názvy
const shortName = p => String(p.sk || p.id).replace(/\s*\(.*?\)/g, '').replace(/\s+\d+×\d+×\d+×[\d,]+$/, '').replace(/^Rozperná kotva /, 'kotva ').replace(/^Uhoľník /, 'uhoľník ').replace(/^Podložka DIN 440 M12.*$/, 'podl. DIN 440').trim();
const KPRI = {uhol: 0, spojka: 0, strm: 0, pas: 1, kotva: 1, tyc: 1, hmoz: 2, chem: 2, skr: 2, tht: 3, klin: 5, pod: 6, mat: 7, plat: 6};
function shortTxt(t, Lb) { const it = (t.it || []).map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p).sort((a, b) => (KPRI[a.p.k] ?? 4) - (KPRI[b.p.k] ?? 4)); const main = it.filter(o => !['pod', 'mat'].includes(o.p.k)).slice(0, 1);
  return main.map(({q, p}) => q.n + '× ' + shortName(p)).join(' + ') || '–'; }
// knižnica – vzor 11 (používateľ 30. 11.): dva malé riadky „2× THT“ / „Ø6,0-100“ a piktogram polohy (horný / spodný pás / diagonála) namiesto skratiek SP/HP
function splitTxt(x) { const m = /^(\d+×\s*)(.*)$/.exec(x) || ['', '', x], w = m[2].split(/\s+/); let i = w.findIndex((q, j) => j > 0 && (/\d|Ø/.test(q) || /^[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ]{2,}$/.test(q))); if (i < 0) i = Math.min(1, w.length); return [m[1] + w.slice(0, i).join(' '), w.slice(i).join(' ')]; }
const POSN = {d: 'spodný pás', h: 'horný pás', hd: 'horný aj spodný pás', x: 'diagonála'};
function posIco(t) { const p = htOf(t), on = k => k ? 'var(--acc)' : '#4A4F57', top = p === 'h' || p === 'hd', bot = p === 'd' || p === 'hd', dg = p === 'x'; if (!p) return '<i></i>';
  return `<svg class="pti" width="22" height="14" viewBox="0 0 22 14"><title>${POSN[p] || ''}</title><line x1="1" y1="2" x2="21" y2="2" stroke="${on(top)}" stroke-width="${top ? 2.6 : 1.4}" stroke-linecap="round"/><line x1="1" y1="12" x2="21" y2="12" stroke="${on(bot)}" stroke-width="${bot ? 2.6 : 1.4}" stroke-linecap="round"/><line x1="6" y1="12" x2="16" y2="2" stroke="${on(dg)}" stroke-width="${dg ? 2.4 : 1.1}" stroke-linecap="round"/></svg>`; }
const posTag = t => ({d: 'SP', h: 'HP', hd: 'SP+HP', x: 'Diag'})[htOf(t)] || '';
// zoznam detailov ako knižnica v 3D (pre Pôdorys 2D – 3. 12. používateľ: „toto chcem“): skupiny, značka, „2× THT / Ø6,0-100“, poloha; data-add = kód
export function libRowsHtml({f = '', on = null, cnt = {}, onlyUsed = false} = {}) { const Lb = lib(), T = typeList(Lb).filter(t => !LIB_HIDE.has(t.id)); f = f.trim().toLowerCase();
  /* 12. 12. používateľ: v skupine Detail sú detaily projektu (1, 2, 3…) a tri predlohy na nový – obrys = horný pás, šrafa = spodný, pol = oba; v skupine I „+“ = nový vlastný štandardný detail */
  const TPL = [['@h', 'h', 'nový detail projektu – horný pás'], ['@d', 'd', 'nový detail projektu – spodný pás'], ['@hd', 'hd', 'nový detail projektu – oba pásy']];
  const tplRow = ([k, ht, ti]) => `<button class="sr tpl${on === k ? ' on' : ''}" data-add="${k}" title="${ti}"><span class="si">${symIcoL({id: 'T' + ht, tpl: true, ht}, 30)}</span><span class="t2"><b>Nový detail</b><small>${ht === 'h' ? 'horný pás' : ht === 'd' ? 'spodný pás' : 'oba pásy'}</small></span></button>`;
  return GROUPS.map(([g, gn]) => { const L2 = T.filter(t => t.g === g && (!onlyUsed || cnt[t.id]) && (!f || (t.id + ' ' + t.sk + ' ' + itemsTxt(t, Lb)).toLowerCase().includes(f)));
    const extra = g === 'H' && !onlyUsed && !f ? TPL.map(tplRow).join('') : g === 'I' && !onlyUsed && !f ? `<button class="sr tpl" data-add="@std" title="pridať vlastný štandardný detail (pre všetky zákazky)"><span class="si sadd">+</span><span class="t2"><b>Vlastný detail</b><small>štandardný</small></span></button>` : '';
    if (!L2.length && !extra) return '';
    return `<div class="gn">${esc(gn)}</div><div class="rows">` + L2.map(t => { const [k1, k2] = splitTxt(shortTxt(t, Lb));
      return `<button class="sr${on === t.id ? ' on' : ''}" data-add="${esc(t.id)}" title="${esc(t.id + ' · ' + itemsTxt(t, Lb) + (t.sk ? '\n' + t.sk : ''))}"><span class="si">${symIcoL(t, 30)}</span><span class="t2"><b>${esc(t.proj ? 'Detail ' + t.num : k1)}</b><small>${esc(t.proj && !(t.it || []).length ? 'bez zloženia' : k2)}${cnt[t.id] ? ' · ' + cnt[t.id] + '×' : ''}</small></span>${t.proj ? '' : posIco(t)}</button>`; }).join('') + extra + '</div>'; }).join('') || '<div class="nn">Nič sa nenašlo.</div>'; }
export function spPalette(box, layer, redraw, ctx = {}) {
  const old = box.querySelector('.vzk-sppal'); if (old) old.remove(); if (!SPS.on) return null;
  const Lb = lib(), T = typeList(Lb), el = document.createElement('div'); el.className = 'vzk-sppal' + (SPS.ana ? ' sp-isana' : '');      /* 14. 12. používateľ: v statike bez knižnice detailov */
  const cnt = {}; SPS.SP.list.forEach(s => { const k = s.t || s.pr; cnt[k] = (cnt[k] || 0) + (s.n || 1); });
  const kinds = new Set(layer.C.map(c => c.kd)), sel = SPS.sel && SPS.SP.list.find(s => s.id === SPS.sel), f = SPS.flt.trim().toLowerCase();
  let selH = '';
  const mTyped = SPS.msel.filter(id => (SPS.SP.list.find(x => x.id === id) || {}).t);
  if (SPS.msel.length && mTyped.length) { const cnt = {}; SPS.msel.forEach(id => { const x = SPS.SP.list.find(y => y.id === id); if (!x) return; const k = x.t || (Lb.pr[x.pr] || {}).sk || x.pr; cnt[k] = (cnt[k] || 0) + 1; });
    selH = `<div class="selp"><div class="tt"><b>Vybraté: ${SPS.msel.length}</b><span>${Object.entries(cnt).map(([k, n]) => esc(k) + ' ' + n + '×').join(' · ')}</span></div>
      ${SPS.tyV ? `<div class="rw tyn"><button data-tyn="-1" title="predchádzajúci">‹ Predch.</button><span>${SPS.tyI >= 0 ? (SPS.tyI + 1) + ' / ' : ''}${SPS.msel.length}</span><button data-tyn="1" title="ďalší">Ďalší ›</button></div>${(() => { if (SPS.tyI < 0) return '<div class="nn">Drevo tmavosivé, kovanie modré. Červené číslo = problém. „Ďalší ›“ = detail po jednom.</div>';
        const o = layer.tyList()[SPS.tyI]; if (!o) return ''; const c = o.c; let msg = ''; try { const pc = layer.plateCheck().filter(x => x.key === c.key && !x.ok); msg = pc.map(x => x.msg).join('; '); } catch (e) { /* bez kontroly */ }
        return `<div class="tyd${msg ? ' bad' : ''}"><b>č. ${SPS.tyI + 1} · ${esc(c.tm || '')}${c.host ? ' → ' + esc(c.host) : ''}</b><span>${esc(layer.cDesc ? layer.cDesc(c) : '')}</span><i>${msg ? esc(msg) : 'kontrola v poriadku'}</i></div><div class="rw"><button data-tyall>Späť na celú strechu</button></div>`; })()}` : ''}
      <div class="rw"><button class="dg" data-sp="mdel">Zmazať vybraté (${SPS.msel.length})</button><button data-sp="desel">Zrušiť výber</button></div><div class="nn">Shift + klik = pridať / odobrať · Delete = zmazať · Esc = zrušiť výber</div></div>`; }
  else if (SPS.msel.length) { const r = layer.asType(SPS.msel), g0 = r && r.grp, t0 = g0 && Lb.ty[g0.t], gsel = SPS.ng || (t0 ? t0.g : 'I'); let n = 1; while (Lb.ty[gsel + String(n).padStart(2, '0')]) n++; const code = gsel + String(n).padStart(2, '0');
    const prevTy = r ? Object.assign({id: t0 ? t0.id : code, g: gsel, kd: r.c.kd, it: r.it}, t0 && t0.ht ? {ht: t0.ht} : {}, SPS.nht != null ? {ht: SPS.nht} : {}) : null;
    selH = `<div class="selp"><div class="tt"><b>Detail z kusov: ${SPS.msel.length}</b><span>${r ? 'miesto: ' + esc(r.c.kd === 'ul' ? r.c.tm + ' na pomúrnici' : r.c.kd === 'vv' ? r.c.tm + ' na ' + r.c.host : 'zavetrenie · ' + r.c.tm) : 'kusy nie sú pri mieste spoja'}</span></div>
      ${r ? `<div class="dsave">${prevTy ? `<span class="symprev">${symIcoT(prevTy, 40)}</span>` : ''}<div class="nn">${esc(itemsTxt({it: r.it}, Lb))}</div></div>
      <label class="wl">Názov detailu<input data-nt="sk" value="${esc(t0 ? t0.sk : '')}" placeholder="napr. THT do pomúrnice z oboch strán"></label>
      <div class="g2"><label>Skupina<select data-nt="g">${GROUPS.map(([g, gn]) => `<option value="${g}"${gsel === g ? ' selected' : ''}>${g} – ${esc(gn)}</option>`).join('')}</select></label><label>Kategória<select data-nt="cat">${CATS.map(([k, cn]) => `<option value="${k}"${(t0 ? catOf(t0) : 'std') === k ? ' selected' : ''}>${esc(cn.split(' – ')[0])}</option>`).join('')}</select></label>
      <label>Poloha<select data-nt="ht">${SYM_HT.map(([k, hn]) => `<option value="${k}"${(SPS.nht != null ? SPS.nht : t0 ? t0.ht || '' : '') === k ? ' selected' : ''}>${esc(hn.split(' – ')[0])}</option>`).join('')}</select></label><label>Kód nového<input data-nt="id" value="${esc(code)}"></label></div>
      <div class="rw">${t0 ? `<button class="pri" data-sp="owtype">Prepísať ${esc(t0.id)} (verzia ${(t0.ver || 1) + 1})</button>` : ''}<button class="${t0 ? '' : 'pri'}" data-sp="mktype">Uložiť ako nový detail</button><button data-sp="desel">Zrušiť</button></div>
      <div class="nn">${t0 ? `Prepísanie platí pre nové zákazky a túto zákazku; staršie zákazky ostanú na verzii ${t0.ver || 1}, kým ich neaktualizuješ.` : 'Detail sa uloží do spoločnej databázy a kusy sa v tomto uzle nahradia spojom.'} Shift + klik = pridať / odobrať kus.</div>` : '<div class="nn">Kusy musia byť pri mieste spoja (uzol väzníka na pomúrnici, na väzníku alebo zavetrenie).</div>'}</div>`; }
  else if (!sel && SPS.elSel && !SPS.node && !SPS.mod) { const GR = layer.elGroups(SPS.elSel);
    selH = `<div class="selp nodep"><div class="tt"><b>${esc(layer.elName(SPS.elSel))}</b><span>${GR.length ? 'spoje podľa druhu – detail sa položí na všetky miesta skupiny' : 'tento prút nemá miesta spoja (uloženie, námetok, zavetrenie)'}</span></div>${SPS.elSel.t === 'm' ? `<label class="ck2"><input type="checkbox" data-eall${SPS.elAll ? ' checked' : ''}> celý väzník (všetky prúty)</label>` : ''}
      ${GR.map((g, gi) => { const keys = g.list.map(c => c.key), here = SPS.SP.list.filter(x => x.t && keys.includes(x.key)), cnt = {}; here.forEach(x => { cnt[x.t] = (cnt[x.t] || 0) + 1; }); const NT = layer.nodeTypes(g.list[0]);
        return `<div class="egr" data-egr="${gi}"><div class="eh"><b>${esc(g.nm)}</b><span>${g.list.length} ${g.list.length === 1 ? 'miesto' : g.list.length < 5 ? 'miesta' : 'miest'}</span></div>
          ${Object.keys(cnt).length ? `<div class="nh">Položené: ${Object.entries(cnt).map(([t, n]) => `<span class="chip">${symIcoT(Lb.ty[t], 18)} ${esc(t)} ${n}×<i data-edel="${gi}|${esc(t)}" title="odobrať z celej skupiny">✕</i></span>`).join('')}</div>` : ''}
          <div class="ntl">${NT.slice(0, SPS.egAll === gi ? 99 : 6).map(({t, n}) => `<button class="nt" data-edt="${gi}|${esc(t.id)}" title="${esc(itemsTxt(t, Lb))}">${thumbHtml(t, Lb)}<span class="ni">${symIcoT(t, 20)}<b>${esc(t.id)}</b>${n >= 1 ? `<em>${Math.round(n)}×</em>` : ''}</span><small>${esc(t.sk || itemsTxt(t, Lb))}</small></button>`).join('')}</div>
          <div class="rw">${NT.length > 6 && SPS.egAll !== gi ? `<button data-emore="${gi}">ďalšie (${NT.length - 6})</button>` : ''}<button data-enode="${esc(g.list[0].key)}">Jedno miesto…</button><button data-emod="${esc(g.list[0].key)}">Nový detail (modelár)</button></div></div>`; }).join('')}
      <div class="rw"><button data-ex>Zrušiť výber</button></div></div>`; }
  else if (!sel && SPS.node && layer.byKey[SPS.node] && !SPS.mod) { const c = layer.byKey[SPS.node], here = SPS.SP.list.filter(x => x.t && x.key === c.key), NT = layer.nodeTypes(c);
    selH = `<div class="selp nodep"><div class="tt"><b>${SPS.elSel ? '<a data-eback>‹ prvok</a> · ' : ''}Uzol</b><span>${esc(layer.cDesc(c))}</span></div>
      ${here.length ? `<div class="nh">V uzle: ${here.map(x => `<span class="chip" data-nsel="${esc(x.id)}">${symIcoT(Lb.ty[x.t], 18)} ${esc(x.t)}<i data-ndel="${esc(x.id)}" title="odobrať">✕</i></span>`).join('')}</div>` : '<div class="nn">V uzle zatiaľ nie je spoj.</div>'}
      <div class="nh">Vhodné detaily pre tento uzol (${NT.length}) – prejdi myšou = náhľad, klik = položiť</div>
      <div class="ntl">${NT.map(({t, n}) => `<button class="nt" data-ndt="${esc(t.id)}" title="${esc(itemsTxt(t, Lb))}">${thumbHtml(t, Lb)}<span class="ni">${symIcoT(t, 20)}<b>${esc(t.id)}</b>${n >= 1 ? `<em>${Math.round(n)}×</em>` : ''}</span><small>${esc(t.sk || itemsTxt(t, Lb))}</small></button>`).join('') || '<div class="nn">Pre tento druh uzla zatiaľ nie je detail – vytvor ho v modelári.</div>'}</div>
      <div class="rw"><button class="pri" data-nmod>Nový detail pre tento uzol (modelár)</button><button data-nx>Zrušiť výber</button></div></div>`; }
  else if (sel && sel.pr) { const F = elFrame(layer.R, sel.el), pr = Lb.pr[sel.pr] || {}; if (F) { const [k1, k2] = FACE_AX[sel.f[0]], B1 = F.B[AX[k1]], B2 = F.B[AX[k2]], th = F.B[AX[sel.f[0]]][1] - F.B[AX[sel.f[0]]][0];
    const fld = (k, lab, v) => `<label>${lab}<input data-spf="${k}" value="${fm(v, Math.abs(v % 1) > 0.05 ? 1 : 0)}"></label>`;
    const accOpt = (v) => Object.values(Lb.pr).filter(p => p.k === 'pod' || p.k === 'mat' || p.k === 'plat').filter(p => p.k === 'plat' || !pr.d || p.d === pr.d || p.id === v).map(p => `<option value="${esc(p.id)}"${p.id === v ? ' selected' : ''}>${esc(p.sk)}</option>`).join('');
    const pen = ROD_KINDS.has(pr.k) && pr.l ? (() => { const q = pieceLocal(F, sel), P0 = F.w(q.p), D = norm(F.wd(q.d)), W = layer.E.woodAlong(P0, D, sel.el); if (!W) return '';
      const ln = pr.k === 'tyc' ? Math.min(pr.l, 400) : pr.l, inOwn = Math.min(ln, W.th), rest = ln - W.th - (W.nx ? W.nx.gap : 0), inNx = W.nx ? Math.max(0, Math.min(rest, W.nx.to)) : 0, out = W.nx ? rest - W.nx.to : rest;
      const ok = !W.nx ? (pr.k === 'kotva' || pr.k === 'tyc' ? 1 : out <= 0) : pr.k === 'skr' ? out > 0 : out <= 0 && inNx >= Math.min(W.nx.to, 4 * (pr.d || 6));
      return `<div class="nn${ok ? '' : ' warn'}">dĺžka ${ln} mm · ${esc(F.nm.split(' · ').pop())} ${fm(inOwn)} mm${W.nx ? ` · ${esc(layer.elName(W.nx.el))} ${fm(inNx)} z ${fm(W.nx.to)} mm` : ''}${out > 0.5 && (pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz') ? ` · do podkladu ${fm(out)} mm` : out > 0.5 ? ` · <b>vyčnieva ${fm(out)} mm</b>` : W.nx && rest < W.nx.to ? ` · ostáva ${fm(W.nx.to - rest)} mm` : ''}</div>`; })() : '';
    selH = `<div class="selp"><div class="tt"><b>${esc(pr.sk || sel.pr)}</b><span>${esc(F.nm)}${sel.nd ? ' → ' + esc(layer.elName(sel.nd)) : ''}${sel.g ? ' · z typu ' + esc(sel.g.t) : ''}${rowCount(sel) > 1 ? ' · ' + rowCount(sel) + ' ks' : ''}</span></div>
      <div class="g2">${fld('o1', AXN[k1] + ' od začiatku', sel.c1 - B1[0])}${fld('k1', 'od konca', B1[1] - sel.c1)}${fld('o2', AXN[k2] + ' od hrany', sel.c2 - B2[0])}${fld('k2', 'od druhej hrany', B2[1] - sel.c2)}
      ${fld('rn1', 'rad pozdĺž ks', (sel.rn || [1])[0] || 1)}${fld('rs1', 'rozteč pozdĺž', (sel.rs || [40, 30])[0])}${fld('rn2', 'rad naprieč ks', (sel.rn || [1, 1])[1] || 1)}${fld('rs2', 'rozteč naprieč', (sel.rs || [40, 30])[1])}
      ${fld('a1', 'sklon pozdĺž °', sel.a1 || 0)}${fld('a2', 'sklon naprieč °', sel.a2 || 0)}${fld('rot', 'natočenie °', sel.rot || 0)}${fld('e', 'zapustenie mm', sel.e || 0)}</div>${pen}
      ${['kotva', 'tyc', 'skr', 'hmoz', 'tht'].includes(pr.k) ? `<div class="acc"><div class="ah">Doplnky <button data-acc="add">＋ doplnok</button></div>${(sel.acc || []).map((a, i) => `<div class="ar"><select data-acci="${i}" data-k="pr">${accOpt(a.pr)}</select><input data-acci="${i}" data-k="n" value="${a.n || 1}" size="2">×<button data-accdel="${i}">✕</button></div>`).join('') || '<div class="nn">podložka, matica, oceľová platňa – pri hlave</div>'}</div>` : ''}
      ${pr.k === 'uhol' || pr.k === 'spojka' ? `<div class="g2">${fld('kl', 'klince na rameno', sel.kl != null ? sel.kl : 4)}</div>` : ''}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${KGROUP.flatMap(([k]) => Object.values(Lb.pr).filter(p => p.k === k)).map(p => `<option value="${esc(p.id)}"${p.id === sel.pr ? ' selected' : ''}>${esc(p.sk)}</option>`).join('')}</select></label></div>
      <div class="rw"><button data-sp="mir" title="rovnaký kus na protiľahlú plochu prvku (obojstranne)">Na druhú stranu</button><button data-sp="dup" title="kópia o 30 mm ďalej">Kopírovať</button><button data-sp="del" class="dg">Zmazať</button><span class="nn">šípky 1 mm, Shift 10 mm · Shift + klik = viac kusov</span></div></div>`; } }
  else if (sel) { const c = layer.byKey[sel.key], ty = Lb.ty[sel.t]; selH = `<div class="selp"><div class="tt"><b>Spoj ${esc(sel.t)}</b><span>${esc(c ? (c.kd === 'ul' ? c.tm + ' na pomúrnici' : c.kd === 'vv' ? c.tm + ' na ' + c.host : 'zavetrenie · ' + c.tm) : 'miesto zaniklo')}${ty ? ' · ' + esc(ty.sk) : ''}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${T.map(t => `<option value="${esc(t.id)}"${t.id === sel.t ? ' selected' : ''}>${esc(t.id)} ${esc(t.sk)}</option>`).join('')}</select></label><label>× <input data-sp="n" value="${sel.n || 1}" size="2"></label></div>
      <div class="rw"><button class="pri" data-sp="expl" title="otvorí modelár uzla a rozloží spoj na kusy – posuň ich, pridaj, uber a ulož ako nový detail alebo prepíš pôvodný">Upraviť v modelári</button><button data-sp="del" class="dg">Zmazať</button></div><div class="rw"><button data-sela="${esc(sel.t)}">Vybrať všetky ${esc(sel.t)} (${SPS.SP.list.filter(x => x.t === sel.t).length})</button></div></div>`; }
  // POUŽITÉ SPOJE v zákazke: typ, koľko kusov; klik = označiť všetky naraz (potom Delete / zmena)
  const used = () => { const U = T.filter(t => cnt[t.id] && (!f || (t.id + ' ' + shortTxt(t, Lb)).toLowerCase().includes(f))); if (!U.length) return '<div class="nn">V zákazke zatiaľ nie sú žiadne spoje.</div>';
    const H = SPS.hideG || [], eye = '<svg viewBox="0 0 24 24" width="15" height="15"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
    return (SPS.tyV ? `<div class="ush tyv"><b>${esc(layer.tyFam(SPS.tyV).join(' + '))}</b><span>${SPS.tyI >= 0 ? (SPS.tyI + 1) + ' / ' : ''}${layer.tyFam(SPS.tyV).reduce((a, t) => a + (cnt[t] || 0), 0)}</span><button data-tyn="-1" title="predchádzajúci">‹</button><button data-tyn="1" title="ďalší">›</button></div>` : '') + `<div class="ush"><span>${U.reduce((a, t) => a + cnt[t.id], 0)} spojov · ${U.length} druhov</span><button data-sp="vypis" title="podrobný zoznam – tabuľka (Výpis)">Tabuľka</button></div><div class="rows">${U.map(t => `<div class="sr us${H.includes(t.g) ? ' hid' : ''}${SPS.tyV === t.id ? ' on' : ''}"><button class="ub" data-sela="${esc(t.id)}" title="${esc(t.id + ' · ' + shortTxt(t, Lb))} – klik = označiť všetky"><span class="si">${symIcoL(t, 28)}</span><b>${esc(t.id)}</b><em>${cnt[t.id]}×</em></button><button class="eye" data-hg="${esc(t.g)}" title="zobraziť / skryť v 3D (celá skupina)">${eye}</button></div>`).join('')}</div>`; };
  const prs = () => { const ALL = Object.values(Lb.pr).filter(p => !ACC_KINDS.has(p.k) && (!SPS.onlyUsed || cnt[p.id])), PR = ALL.filter(p => !f || (p.sk + ' ' + prVyr(p)).toLowerCase().includes(f)), row = p => `<button class="ty pr2${SPS.P === p.id ? ' on' : ''}" data-spp="${esc(p.id)}" title="${esc(p.sk)}">${pieceThumb(p, Lb)}<span>${esc(p.typ || shortName(p))}${prVyr(p) ? `<small>${esc(prVyr(p))}</small>` : ''}</span>${cnt[p.id] ? `<i>${cnt[p.id]}</i>` : ''}</button>`;
    const OP = SPS.prOpen || (SPS.prOpen = {}), grp = (key, n, L2) => { const op = f || OP[key] || L2.some(p => p.id === SPS.P), nu = L2.reduce((a, p) => a + (cnt[p.id] || 0), 0); return `<div class="pg${op ? ' op' : ''}"><button class="pgh" data-prg="${esc(key)}"><i class="cv"></i>${esc(n)}<small>${L2.length}</small>${nu ? `<em>${nu}</em>` : ''}</button>${op ? `<div class="pgl">${L2.map(row).join('')}</div>` : ''}</div>`; };
    const groups = (L, pre) => { const V = L.filter(p => prVyr(p)), O = L.filter(p => !prVyr(p)), vy = [...new Set(V.map(prVyr))].sort();
      return vy.map(v => grp(pre + 'v:' + v, v, V.filter(p => prVyr(p) === v))).join('') + KGROUP.map(([k, n]) => { const L2 = O.filter(p => p.k === k); return L2.length ? grp(pre + 'k:' + k, n, L2) : ''; }).join('') + (() => { const L2 = O.filter(p => !KGROUP.some(g => g[0] === p.k)); return L2.length ? grp(pre + 'k:ine', 'Ostatné', L2) : ''; })(); };
    const firm = p => !!skOf(p), nF = ALL.filter(firm).length, src = SPS.prSrc || (nF ? 'firm' : 'oth');      /* firemný sortiment = položky spárované so skladom firmy */
    const seg = `<div class="prsrc"><button data-prsrc="firm" class="${src === 'firm' ? 'on' : ''}">Firemný sortiment<small>${nF}</small></button><button data-prsrc="oth" class="${src === 'oth' ? 'on' : ''}">Ostatné<small>${ALL.length - nF}</small></button></div>`;
    if (src === 'firm') { const L = PR.filter(firm); return seg + (L.length ? groups(L, 'f:') : `<div class="nn">${nF ? 'Nič nenájdené.' : 'Žiadny prostriedok nie je spárovaný so skladom firmy. Spáruješ ho vo výpise (Sklad) alebo v úprave prostriedku.'}</div>`); }
    const L = PR.filter(p => !firm(p)), U = L.filter(p => useOf(p.id) || cnt[p.id]).sort((a, b) => useOf(b.id) - useOf(a.id)), N = L.filter(p => !(useOf(p.id) || cnt[p.id]));
    return seg + (U.length ? `<div class="gn gh2">Používané<small>v zákazkách</small></div>` + groups(U, 'u:') : '') + (N.length ? `<div class="gn gh2">Zatiaľ nepoužité</div>` + groups(N, 'n:') : ''); };
  if (SPS.tab === 'us') { SPS.tab = 'ty'; SPS.onlyUsed = true; }
  SPS.tab = SPS.mod ? 'pr' : 'ty';      /* „Použité“ je filter v knižnici (používateľ 30. 11.) */
  const scr = old ? [(old.querySelector('.sp-lib .lst') || {}).scrollTop || 0, (old.querySelector('.sp-ins') || {}).scrollTop || 0] : [0, 0];
  if (!SPS.ro) { try { SPS.libOpen = localStorage.getItem('lnsm_lib_cl') !== '1'; SPS.libCmp = localStorage.getItem('lnsm_lib_cmp') === '1'; } catch (e) { SPS.libOpen = true; } }      /* 13. 12. používateľ: knižnica rovnaká v 2D aj 3D (spoločné nastavenie) */
  const libOn = SPS.libOpen || SPS.P || SPS.T || SPS.tab === 'pr' && SPS.mod; SPS.auto = !!libOn && SPS.tab === 'au';
  const idle = !SPS.mod && !selH && !(SPS.wsel || []).length && spView() !== 'kon' && !(SPS.outdated || []).length && !SPS.msg;       /* 13. 12.: rozbalená → len symboly → skrytá (ako v 2D) */
  const roTy = SPS.ro ? (() => { const U2 = typeList(Lb).filter(t => cnt[t.id]); if (!U2.length) return ''; return `<div class="sp-roty"><div class="rth">Kontrola spojov</div>${U2.map(t => `<button data-sela="${esc(t.id)}" class="${SPS.tyV === t.id ? 'on' : ''}">${symIcoT(t, 20)}<b>${esc(t.id)}</b><span>${cnt[t.id]}×</span></button>`).join('')}</div>`; })() : '';      /* prehliadač: kontrola typu (variant 5) aj bez knižnice – 1. 12. */
  el.innerHTML = roTy + `<div class="sp-top"><button data-libx class="lbx" title="${libOn ? 'knižnica – skryť' : 'knižnica – zobraziť'}"><svg viewBox="0 0 20 20" width="13" height="13"><path d="${libOn ? 'M12 5l-5 5 5 5' : 'M8 5l5 5-5 5'}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button data-lib class="lt-b${libOn && !SPS.libCmp ? ' on' : ''}" title="${SPS.libCmp ? 'symboly s popisom' : 'len symboly'}"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 5h5v14H4zM10 5h4v14h-4zM15.5 5.6l3.8-1 3.2 13.6-3.8 1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
  <div class="sp-lib${libOn ? '' : ' closed'}${SPS.tab === 'au' ? ' au' : ''}${SPS.tab === 'ty' ? ' pl-side p2-side p2-3d cmp' + (SPS.libCmp ? '' : ' wide') : ''}">
    
    <div class="lst">${SPS.tab === 'au' ? stdHtml(layer, Lb) : `<div class="fltw"><input class="flt" data-sp="flt" placeholder="hľadať" value="${esc(SPS.flt)}"><button data-ousd class="${SPS.onlyUsed ? 'on' : ''}" title="${SPS.onlyUsed ? 'zobrazené len použité v zákazke – klik = všetky' : 'zobrazené všetky – klik = len použité v zákazke'}"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Použité</button></div>${SPS.tab === 'ty' ? (SPS.onlyUsed ? used() : `<section><div class="p2-lib"><div class="lst">${libRowsHtml({f: SPS.flt, on: SPS.T, cnt})}</div></div></section>`) : prs()}`}</div></div>
  <div class="sp-ins${idle ? ' idle' : ''}${spView() === 'kon' && !SPS.mod && !selH ? ' kon' : ''}"><div class="hd"><b>Spoje</b><span>${SPS.SP.list.length}</span>${(() => { const cv = coverage(layer); return `<span class="cvp ${cv.n ? 'miss' : 'ok'}" title="${cv.n ? cv.n + ' miest bez spoja' : 'všetky miesta majú spoj'}">${cv.n ? cv.n + ' bez spoja' : '✓ všetko'}</span>`; })()}</div>
    ${(SPS.outdated || []).length ? `<div class="outd">Novšia verzia v databáze: <b>${SPS.outdated.map(esc).join(', ')}</b> – zákazka je na pôvodnej. <button data-sp="upd">Aktualizovať</button></div>` : ''}
    ${SPS.msg ? `<div class="hint err">${esc(SPS.msg)}</div>` : ''}${selH}${spView() === 'kon' ? (() => { const Lc = layer.checkList(); if (!Lc.length) return `<div class="kchk"><div class="nn">${SPS.mod ? 'V uzle zatiaľ nie sú skrutky, klince ani kotvy.' : 'Dvojklik na spoj = kontrola skrutiek, klincov a kotiev v uzle.'}</div></div>`; const bad = Lc.filter(x => !x.ok).length;
      return `<div class="kchk"><div class="kh"><b>Kontrola kotvenia</b><span class="${bad ? 'bad' : 'ok'}">${bad ? bad + ' ⚠ z ' + Lc.length : 'všetko ✓ (' + Lc.length + ')'}</span></div><table><thead><tr><th>Kus</th><th class="r">v prvku</th><th class="r">kotví</th><th>do</th><th></th></tr></thead><tbody>${Lc.map(x => `<tr class="${x.ok ? '' : 'bad'}" data-kid="${esc(x.o.id)}"><td>${esc(x.o.nm)}</td><td class="r">${Math.round(x.own)}</td><td class="r">${Math.round(x.emb)}</td><td>${esc(String(x.nm).split(' · ').pop())}</td><td class="st">${x.ok ? '✓' : '⚠'}</td></tr>${x.ok ? '' : `<tr class="msg" data-kid="${esc(x.o.id)}"><td colspan="5">${esc(x.msg)}</td></tr>`}`).join('')}</tbody></table></div>`; })() : ''}${spView() === 'kon' ? (() => { const near = SPS.mod && SPS.mod.key ? new Set([SPS.mod.key]) : null, Pc = layer.plateCheck(near), bad = Pc.filter(x => !x.ok); if (!Pc.length) return '';
      return `<div class="kchk"><div class="kh"><b>Plechy (uhoľníky, spojky)</b><span class="${bad.length ? 'bad' : 'ok'}">${bad.length ? bad.length + ' ⚠ z ' + Pc.length : 'všetko ✓ (' + Pc.length + ')'}</span></div>${bad.length && !SPS.mod ? '<div class="nn">V 3D označené červeným <b style="color:#E23B2F">!</b> · klik na riadok = ukázať v streche, dvojklik = modelár</div>' : ''}${bad.length ? `<table><tbody>${bad.slice(0, 60).map(x => `<tr class="bad" data-pkey="${esc(x.key)}"><td>${esc(x.t)} · ${esc(x.nm.split(' · ').slice(2).join(' '))}</td></tr><tr class="msg" data-pkey="${esc(x.key)}"><td>${esc(x.msg)}</td></tr>`).join('')}</tbody></table>` : ''}</div>`; })() : ''}
    ${!SPS.mod && (SPS.wsel || []).length ? `<div class="modp"><div class="tt"><b>Vybraté drevo: ${SPS.wsel.length}</b><span>${SPS.wsel.map(e => esc(layer.elName(e))).join(' + ')}</span></div>
        ${SPS.wsel.length > 1 ? '<div class="rw"><button class="pri" data-mopen>Otvoriť modelár spoja</button><button data-mclr>Zrušiť výber</button></div>' : '<div class="nn">Shift + klik na druhý prvok, ktorý sa s ním spája (pomúrnica, iný väzník, zavetrenie).</div><div class="rw"><button data-mclr>Zrušiť výber</button></div>'}</div>` : ''}
    ${SPS.mod ? (() => { const c = SPS.mod.key ? layer.byKey[SPS.mod.key] : null; if (!c) return `<div class="modp"><div class="tt"><b>Modelár spoja</b><span>${(SPS.mod.els || []).map(e => esc(layer.elName(e))).join(' + ')}</span></div><div class="nn">Program tu nepozná miesto spoja – kusy (skrutky, uhoľníky, kotvy…) pridáš v záložke Prostriedky: ukáž na plochu dreva. Esc alebo ◀ Model = späť.</div></div>`; const here = SPS.SP.list.filter(x => x.t && x.key === c.key), sk = sameKey(c), same = layer.C.filter(q => q.key !== c.key && sameKey(q) === sk).length, TL = typeList(Lb).filter(t => t.kd === c.kd || t.kd === '*');
        const nm = c.kd === 'ul' ? c.tm + ' na pomúrnici' + (c.end ? ' – uloženie na konci' : ' – stredná podpora') : c.kd === 'vv' ? c.tm + ' na väzníku ' + c.host : 'zavetrenie na ' + c.tm;
        return `<div class="modp"><div class="tt"><b>Modelár spoja</b><span>${(SPS.mod.els || []).map(e => esc(layer.elName(e))).join(' + ') || esc(nm)}</span></div>
          ${here.length ? here.map(x => `<div class="mrow">${symIcoT(Lb.ty[x.t], 24)}<select data-mty="${esc(x.id)}">${TL.map(t => `<option value="${esc(t.id)}"${t.id === x.t ? ' selected' : ''}>${esc(t.id)} – ${esc(itemsTxt(t, Lb))}</option>`).join('')}</select><button data-mex="${esc(x.id)}" title="rozloží spoj na kusy – posuň, pridaj, uber a ulož späť do typu">Upraviť kusy</button><button data-mdel="${esc(x.id)}" class="dg" title="zmazať">✕</button></div>`).join('') : '<div class="nn">V uzle zatiaľ nie je spoj.</div>'}${(() => { let R = 0, any = false; here.forEach(x => { const E = Lb.ty[x.t] && detailCalc(Lb.ty[x.t], Lb); if (E) { R += E.Rd; any = true; } }); return any ? `<div class="nn ec5m">Zdvih (EC5): R<sub>1,d</sub> = <b>${(Math.round(R / 10) / 100).toLocaleString('sk-SK')} kN</b> · výpočet na liste Detail vo Výstupoch</div>` : ''; })()}
          <div class="mrow"><select data-madd><option value="">＋ pridať spoj…</option>${TL.map(t => `<option value="${esc(t.id)}">${esc(t.id)} – ${esc(itemsTxt(t, Lb))}</option>`).join('')}</select></div>
          ${same ? `<div class="rw"><button class="pri" data-msame>Použiť na všetky rovnaké uzly (${same})</button></div><div class="nn">Rovnaký uzol = rovnaký väzník a rovnaké uloženie. Spoje v nich sa nahradia týmto.</div>` : ''}
          <div class="nn">Kusy pridáš v záložke Prostriedky – ukáž na plochu dreva v uzle. Esc alebo ◀ Model = späť.</div>${(() => { const n = layer.looseNear().length; return n ? `<div class="rw"><button class="pri" data-mall>Kusy v uzle (${n}) → uložiť ako detail</button></div>` : ''; })()}</div>`; })() : ''}
    ${spView() !== 'kon' && (!SPS.mod && !selH && !(SPS.wsel || []).length || SPS.auto) ? `<div class="ovw"><div class="ovh">Prehľad strechy</div>${(() => { const cv = coverage(layer), cu = spCan(); return `<div class="aut"><div class="cov${cv.n ? ' miss' : ''}">${cv.n ? `Bez spoja: <b>${cv.n}</b> z ${cv.all} miest` : `Všetkých ${cv.all} miest má spoj`}</div>${(() => { const pb = layer.plateCheck().filter(x => !x.ok).length; return pb ? `<div class="cov miss">Plechy s chybou: <b>${pb}</b> <a data-vw="kon" style="cursor:pointer;text-decoration:underline">ukázať v Kontrole</a></div>` : ''; })()}
      <div class="rw"><button data-sp="auto" class="${SPS.auto ? 'on' : 'pri'}">Štandardné spoje…</button></div>
      </div>`; })()}</div><div class="hint">Klikni na drevený prvok – ukážu sa detaily, ktoré k nemu patria. Dvojklik na spoj alebo uzol = modelár spoja.</div>` : ''}
  </div>
  ${SPS.ana ? `<div class="sp-bar sp-ana"><span class="vw">${[['', 'Rezivo', 'skutočné prvky – jednotná sivá bez textúr'], ['lin', 'Čiary', 'analytický model – osi prútov a uzly']].map(([k, n, t]) => `<button data-anav="${k}" class="${(SPS.anaV === 'lin' ? 'lin' : '') === k ? 'on' : ''}" title="${t}">${n}</button>`).join('')}</span><i class="an-sep"></i><span class="vw">${[...(SPS.anaV === 'lin' ? [['N', 'Uzly', SPS.anaN !== false]] : []), ['L', 'Popisy', !!SPS.anaL]].map(([k, n, on]) => `<button data-anat="${k}" class="${on ? 'on' : ''}">${n}</button>`).join('')}</span><i class="an-sep"></i>${(() => { const Z = SPS.SP && SPS.SP.zat; if (!Z) return ''; const T = SPS.anaTool, un = T === 'pt' ? 'kN' : 'kN/m';
      return `<span class="vw an-z"><select data-anlc title="aktívny zaťažovací stav – zobrazuje sa a pridáva sa doň">${Z.cases.map(c => `<option value="${esc(c.id)}"${c.id === Z.act ? ' selected' : ''}>${esc(c.id + ' ' + c.n)}</option>`).join('')}</select>${[['all', 'Všetky', 'zaťaženie na všetkých prvkoch'], ['typ', 'Druh', 'len prvky druhu vybraného prvku (alebo klik na druh v legende)'], ['sel', 'Prvok', 'len vybraný prvok']].map(([k, n, t]) => `<button data-anzm="${k}" class="${(SPS.anaZm || 'sel') === k ? 'on' : ''}" title="${t}">${n}</button>`).join('')}<i class="an-sep an-sep2"></i>${[['pt', 'Bodová sila – klik na uzol'], ['ln', 'Spojité zaťaženie na prút – klik na prút'], ['del', 'Zmazať zaťaženie – klik na prvok (ručné zaťaženie v tomto stave)']].map(([k, t]) => `<button data-antl="${k}" class="an-ic${T === k ? ' on' : ''}" title="${t}" aria-label="${t}">${ANAIC[k]}</button>`).join('')}${T === 'pt' || T === 'ln' ? `<label class="an-v"><input data-anval inputmode="decimal" value="${String(SPS.anaVal != null ? SPS.anaVal : 1).replace('.', ',')}"><i>${un}</i></label><button data-andir="g" class="${(SPS.anaDir || 'g') === 'g' ? 'on' : ''}" title="zvislo nadol">↓</button><button data-andir="l" class="${SPS.anaDir === 'l' ? 'on' : ''}" title="kolmo na prút">⟂</button>` : ''}</span><i class="an-sep"></i>`; })()}<i class="an-sep"></i><span class="vw"><button data-analy class="${SPS.anaLyO ? 'on' : ''}" title="čo sa ukazuje okrem strechy">Vrstvy</button><button data-anasc class="${SPS.anaScO ? 'on' : ''}" title="mierky zobrazenia">Mierky</button></span>${SPS.anaLyO ? `<div class="an-sc an-ly">${[['HW', 'Steny a stĺpy'], ['HP', 'Pomúrnica'], ['NG', 'Mriežka']].map(([k, l]) => `<label class="an-lyr"><span>${l}</span><button class="sj-tg${SPS['ana' + k] ? '' : ' on'}" data-anly="${k}"></button></label>`).join('')}</div>` : ''}${SPS.anaScO ? (() => { const Z = (() => { try { return Object.assign({n: 1, b: 1, p: 1, t: 1, f: 1, z: 1}, JSON.parse(localStorage.getItem('lnsm_ana_sc') || '{}')); } catch (e) { return {n: 1, b: 1, p: 1, t: 1, f: 1, z: 1}; } })(); return `<div class="an-sc">${[['n', 'Uzol'], ['b', 'Prúty'], ['t', 'Popisy'], ['z', 'Zaťaženie'], ['f', 'Vnútorné sily']].map(([k, l]) => `<label><span>${l}</span><input type="range" min="0.25" max="4" step="0.05" value="${Z[k]}" data-ansc="${k}"><b>${Math.round(Z[k] * 100)} %</b></label>`).join('')}<small>vnútorné sily – mierka sa použije, keď pribudne výpočet</small><button data-anscr>pôvodné</button></div>`; })() : ''}${(() => { const Z = SPS.SP && SPS.SP.zat, l = Z && SPS.anaLd && Z.loads.find(x => x.id === SPS.anaLd); if (!l) return ''; const c = Z.cases.find(x => x.id === l.lc) || {}, n = v => v == null || v === '' ? '' : String(v).replace('.', ',');
      return `<div class="an-sc an-ld"><div class="an-ldh"><b>${l.kind === 'pt' ? 'Bodová sila' : 'Spojité zaťaženie'}</b><span>${esc(l.tm || '')}${l.kind === 'ln' ? ' · prút ' + (l.mi + 1) : ''} · ${esc(c.id + ' ' + (c.n || ''))}</span></div>
        <label><span>Hodnota</span><input data-ldf="${l.kind === 'pt' ? 'F' : 'q'}" inputmode="decimal" value="${n(l.kind === 'pt' ? l.F : l.q)}"><b>${l.kind === 'pt' ? 'kN' : 'kN/m'}</b></label>
        <label><span>Smer</span><div class="ro-seg"><button data-ldd="g" class="${(l.dir || 'g') === 'g' ? 'on' : ''}">↓ zvislo</button><button data-ldd="l" class="${l.dir === 'l' ? 'on' : ''}">⟂ kolmo na prút</button></div></label>
        ${l.kind === 'ln' ? `<label><span>Pôsobí od</span><input data-ldf="a0" inputmode="decimal" value="${n(l.a0 || 0)}"><b>mm</b></label><label><span>do</span><input data-ldf="a1" inputmode="decimal" value="${n(l.a1 != null ? l.a1 : SPS._ldL || '')}" placeholder="koniec"><b>mm${SPS._ldL ? ' z ' + Math.round(SPS._ldL) : ''}</b></label>` : ''}
        <div class="an-ldb"><button data-ldx>Zmazať</button><button data-ldc>Hotovo</button></div></div>`; })()}${SPS.anaV === 'lin' && (SPS._anaPres || []).length ? `<div class="an-leg">${SPS._anaPres.map(p => { const on = SPS._anaSel && SPS._anaSel.pre === p, off = SPS._anaSel && !on; const tOn = !SPS._anaSel && SPS.anaZm === 'typ' && SPS.anaZtp === p, tOff = !SPS._anaSel && SPS.anaZm === 'typ' && SPS.anaZtp && !tOn; return `<span data-anzt="${esc(p)}" class="${on || tOn ? 'on' : off || tOff ? 'off' : ''}"><i style="background:#${(ANA_EL[p] || ANA_EL._).toString(16).padStart(6, '0')}"></i>${esc(ANA_ELN[p] || p)}${on ? ' · ' + esc(SPS._anaSel.tm) : ''}</span>`; }).join('')}</div>` : ''}</div>` : `<div class="sp-bar" title="Tab = ďalšie zobrazenie"><span class="vw">${[['plne', 'Plné', 'drevo, plechy a betón plné – vidno len to, čo trčí'], ['pri', 'Spojovací', 'spojovací materiál vo farbe svojho detailu a vždy navrchu – krov, pomúrnica a steny pokojne sivé']].map(([k, n, t]) => `<button data-vw="${k}" class="${spView() === k ? 'on' : ''}" title="${t} · Tab = ďalšie">${n}</button>`).join('')}</span></div>`}`;
  box.appendChild(el); [...el.children].forEach(c => { c.addEventListener('pointerdown', ev => ev.stopPropagation()); c.addEventListener('wheel', ev => ev.stopPropagation(), {passive: true}); }); el.addEventListener('keydown', ev => ev.stopPropagation());
  { const tl = (v, c) => { SPS.libOpen = v; SPS.libCmp = !!c; try { localStorage.setItem('lnsm_lib_cl', v ? '' : '1'); localStorage.setItem('lnsm_lib_cmp', c ? '1' : ''); } catch (e) { /* nič */ } if (!v) { layer.setTool(null); layer.previewType(null, ''); } redraw(); }; const lb = el.querySelector('[data-lib]'), lx = el.querySelector('[data-libx]'); if (lb) lb.onclick = () => { if (!libOn) tl(true, SPS.libCmp); else tl(true, !SPS.libCmp); }; if (lx) lx.onclick = () => tl(!libOn, SPS.libCmp); }      /* 13. 12. používateľ: šípka = skryť / zobraziť celú, kniha = s popisom / len symboly */
  { const a = el.querySelector('.sp-lib .lst'), b = el.querySelector('.sp-ins'); if (a) a.scrollTop = scr[0]; if (b) b.scrollTop = scr[1]; }
  const q = s => el.querySelector(s), done = () => { spSave(); layer.rebuild(); redraw(); };
  { const of = q('[data-sp="off"]'); if (of) of.onclick = () => { SPS.on = false; layer.setTool(null); redraw(); }; }
  el.querySelectorAll('[data-hg]').forEach(b => b.onclick = () => { const H = SPS.hideG = SPS.hideG || [], g = b.dataset.hg, i = H.indexOf(g); if (i >= 0) H.splice(i, 1); else H.push(g); layer.rebuild(); redraw(); });
  { const ma = el.querySelector('[data-mall]'); if (ma) ma.onclick = () => { SPS.msel = layer.looseNear().map(x => x.id); SPS.sel = null; layer.rebuild(); redraw(); }; }
  const mo = el.querySelector('[data-mopen]'); if (mo) mo.onclick = () => { const M = layer.meetOf(SPS.wsel); const om = ctx.openMod || layer.openMod; if (M && om) om(M); else { SPS.msg = 'Vybraté prvky sa nestretávajú.'; redraw(); } };
  const mc = el.querySelector('[data-mclr]'); if (mc) mc.onclick = () => { SPS.wsel = []; layer.rebuild(); redraw(); };
  if (SPS.mod) { const c = SPS.mod.key ? layer.byKey[SPS.mod.key] : null;
    el.querySelectorAll('[data-mty]').forEach(x => x.onchange = () => { const sp = SPS.SP.list.find(y => y.id === x.dataset.mty); if (sp) { sp.t = x.value; delete sp.auto; done(); } });      // preuloženie: automatický spoj zmenený ručne = ručný (prepočet štandardov ho nezmení)
    el.querySelectorAll('[data-mdel]').forEach(x => x.onclick = () => { SPS.SP.list = SPS.SP.list.filter(y => y.id !== x.dataset.mdel); SPS.sel = null; done(); });
    el.querySelectorAll('[data-mex]').forEach(x => x.onclick = () => { SPS.sel = x.dataset.mex; const b = el.querySelector('[data-sp="expl"]'); if (layer.explode) { layer.explode(SPS.sel); layer.rebuild(); redraw(); } else if (b) b.click(); });
    const ad = el.querySelector('[data-madd]'); if (ad && c) ad.onchange = () => { if (!ad.value) return; SPS.SP.list.push({id: uid(), t: ad.value, key: c.key}); done(); };
    const ms = el.querySelector('[data-msame]'); if (ms && c) ms.onclick = () => { const sk = sameKey(c), here = SPS.SP.list.filter(x => x.t && x.key === c.key).map(x => ({t: x.t, n: x.n})); let k = 0;
      layer.C.forEach(q => { if (q.key === c.key || sameKey(q) !== sk) return; SPS.SP.list = SPS.SP.list.filter(x => !(x.t && x.key === q.key)); here.forEach(h => SPS.SP.list.push(Object.assign({id: uid(), t: h.t, key: q.key}, h.n > 1 ? {n: h.n} : {}))); k++; });
      done(); try { window.dispatchEvent(new CustomEvent('lnsvz-status', {detail: {t: 'Spoj použitý na ' + k + ' rovnakých uzlov'}})); } catch (e) { /* nič */ } }; }
  { const u = q('[data-sp="upd"]'); if (u) u.onclick = () => { spUpdateTypes(); layer.rebuild(); redraw(); }; }
  /* 13. 12. používateľ: stará časť lišty (typy / prostriedky / automatické / nastavenia / symboly) preč – symboly sú v spodnej lište, prostriedky sa ukážu v modelári samy */
  { const ou = el.querySelector('[data-ousd]'); if (ou) ou.onclick = () => { SPS.onlyUsed = !SPS.onlyUsed; redraw(); }; }
  el.querySelectorAll('[data-prsrc]').forEach(b => b.onclick = () => { SPS.prSrc = b.dataset.prsrc; redraw(); });
  el.querySelectorAll('[data-prg]').forEach(b => b.onclick = () => { const o = SPS.prOpen || (SPS.prOpen = {}); o[b.dataset.prg] = !o[b.dataset.prg]; redraw(); });
  { const v = q('[data-sp="vypis"]'); if (v) v.onclick = () => { try { window.dispatchEvent(new CustomEvent('lnsvz-mode', {detail: {m: 'sp'}})); } catch (e) { /* nič */ } }; }
  { const au = q('[data-sp="auto"]'); if (au) au.onclick = () => { const on = SPS.tab === 'au' && SPS.libOpen; SPS.tab = on ? 'ty' : 'au'; SPS.libOpen = true; SPS.auto = !on; if (on) layer.previewType(null, ''); redraw(); }; }
  /* 13. 12.: šípky späť / dopredu v lište nie sú (ako v 2D) – Ctrl+Z / Ctrl+Y */
  if (SPS.auto) stdWire(el, layer, redraw);
  if (SPS.elSel && !SPS.node) { const GR = layer.elGroups(SPS.elSel), K = gi => GR[+gi].list.map(c => c.key);
    el.querySelectorAll('[data-edt]').forEach(b => { const [gi, id] = b.dataset.edt.split('|'); b.onmouseenter = () => layer.previewKeys(id, K(gi)); b.onmouseleave = () => layer.previewKeys(null, []);
      b.onclick = () => { K(gi).forEach(k => { if (!SPS.SP.list.some(x => x.key === k && x.t === id) && !layer.dupNear(id, k)) SPS.SP.list.push({id: uid(), t: id, key: k}); }); layer.previewKeys(null, []); done(); }; });
    el.querySelectorAll('[data-edel]').forEach(x => x.onclick = () => { const [gi, t] = x.dataset.edel.split('|'), ks = K(gi); SPS.SP.list = SPS.SP.list.filter(s => !(s.t === t && ks.includes(s.key))); done(); });
    el.querySelectorAll('[data-emore]').forEach(b => b.onclick = () => { SPS.egAll = +b.dataset.emore; redraw(); });
    el.querySelectorAll('[data-egr]').forEach(d => { d.onmouseenter = () => { SPS.hlKeys = K(d.dataset.egr); SPS.hlKey = null; layer.nodeDraw(); }; });
    el.querySelectorAll('[data-enode]').forEach(b => b.onclick = () => { SPS.node = b.dataset.enode; layer.rebuild(); redraw(); });
    el.querySelectorAll('[data-emod]').forEach(b => b.onclick = () => { const c = layer.byKey[b.dataset.emod]; layer.openMod({P: c.at, X: c.X, Y: c.Y, key: c.key, els: []}); });
    const ea = el.querySelector('[data-eall]'); if (ea) ea.onchange = () => { SPS.elAll = ea.checked; layer.rebuild(); redraw(); };
    const ex = q('[data-ex]'); if (ex) ex.onclick = () => { SPS.elSel = null; layer.rebuild(); redraw(); }; }
  { const eb = el.querySelector('[data-eback]'); if (eb) eb.onclick = () => { SPS.node = null; layer.previewType(null, ''); layer.rebuild(); redraw(); }; }
  if (SPS.node && layer.byKey[SPS.node]) { const key = SPS.node;
    el.querySelectorAll('[data-ndt]').forEach(b => { b.onmouseenter = () => layer.previewType(b.dataset.ndt, key); b.onmouseleave = () => layer.previewType(null, key); b.onclick = () => { SPS.SP.list.push({id: uid(), t: b.dataset.ndt, key}); layer.previewType(null, key); done(); }; });
    el.querySelectorAll('[data-ndel]').forEach(x => x.onclick = ev => { ev.stopPropagation(); SPS.SP.list = SPS.SP.list.filter(s => s.id !== x.dataset.ndel); done(); });
    el.querySelectorAll('[data-nsel]').forEach(x => x.onclick = () => { SPS.sel = x.dataset.nsel; layer.rebuild(); redraw(); });
    const nm = q('[data-nmod]'); if (nm) nm.onclick = () => { const c = layer.byKey[key]; layer.openMod({P: c.at, X: c.X, Y: c.Y, key: c.key, els: []}); SPS.node = null; };
    const nx = q('[data-nx]'); if (nx) nx.onclick = () => { SPS.node = null; layer.previewType(null, key); layer.rebuild(); redraw(); }; }
  el.querySelectorAll('[data-pkey]').forEach(r => { r.title = 'klik = ukázať v streche · dvojklik = otvoriť modelár'; r.onclick = () => { const c = layer.byKey[r.dataset.pkey]; if (c && layer.focus) layer.focus(c.at, 2.6); }; r.ondblclick = () => { const c = layer.byKey[r.dataset.pkey]; if (c) layer.openMod({P: c.at, X: c.X, Y: c.Y, key: c.key, els: []}); }; });
  el.querySelectorAll('[data-kid]').forEach(r => r.onclick = () => { SPS.sel = r.dataset.kid; SPS.msel = []; layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-anav]').forEach(b => b.onclick = () => { SPS.anaV = b.dataset.anav || undefined; layer.rebuild(); redraw(); });
  { const b = el.querySelector('[data-anasc]'); if (b) b.onclick = () => { SPS.anaScO = !SPS.anaScO; SPS.anaLyO = false; redraw(); }; }
  { const b = el.querySelector('[data-analy]'); if (b) b.onclick = () => { SPS.anaLyO = !SPS.anaLyO; SPS.anaScO = false; redraw(); }; }
  el.querySelectorAll('[data-anly]').forEach(b => b.onclick = () => { const k = 'ana' + b.dataset.anly; SPS[k] = !SPS[k]; if (SPS._anaRe) SPS._anaRe(); layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-ansc]').forEach(x => { x.oninput = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('lnsm_ana_sc') || '{}'); } catch (e) { /* nič */ } o[x.dataset.ansc] = +x.value; try { localStorage.setItem('lnsm_ana_sc', JSON.stringify(o)); } catch (e) { /* nič */ } const bb = x.parentElement.querySelector('b'); if (bb) bb.textContent = Math.round(+x.value * 100) + ' %'; layer.rebuild(); }; });
  { const b = el.querySelector('[data-anscr]'); if (b) b.onclick = () => { try { localStorage.removeItem('lnsm_ana_sc'); } catch (e) { /* nič */ } layer.rebuild(); redraw(); }; }
  { const s0 = el.querySelector('[data-anlc]'); if (s0) { s0.onchange = () => { SPS.SP.zat.act = s0.value; spSave(); layer.rebuild(); redraw(); }; s0.onpointerdown = ev => ev.stopPropagation(); } }
  { const Z = SPS.SP && SPS.SP.zat, l = Z && SPS.anaLd && Z.loads.find(x => x.id === SPS.anaLd); if (l) { const upd = () => { spSave(); layer.rebuild(); redraw(); };
      el.querySelectorAll('[data-ldf]').forEach(x => { x.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }; x.onchange = () => { const v = parseFloat(String(x.value).replace(',', '.')), f = x.dataset.ldf; if (f === 'a1' && (x.value.trim() === '' || !isFinite(v))) delete l.a1; else if (isFinite(v)) l[f] = f === 'a0' || f === 'a1' ? Math.max(0, Math.round(v)) : v; upd(); }; });
      el.querySelectorAll('[data-ldd]').forEach(b => b.onclick = () => { l.dir = b.dataset.ldd; upd(); });
      const dx = el.querySelector('[data-ldx]'); if (dx) dx.onclick = () => { Z.loads = Z.loads.filter(x => x !== l); SPS.anaLd = null; upd(); };
      const dc = el.querySelector('[data-ldc]'); if (dc) dc.onclick = () => { SPS.anaLd = null; layer.rebuild(); redraw(); }; } }
  el.querySelectorAll('[data-anzm]').forEach(b => b.onclick = () => { SPS.anaZm = b.dataset.anzm; layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-anzt]').forEach(b => b.onclick = () => { SPS.anaZtp = SPS.anaZtp === b.dataset.anzt && SPS.anaZm === 'typ' ? null : b.dataset.anzt; SPS.anaZm = 'typ'; layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-antl]').forEach(b => b.onclick = () => { SPS.anaTool = SPS.anaTool === b.dataset.antl ? null : b.dataset.antl; redraw(); });
  el.querySelectorAll('[data-andir]').forEach(b => b.onclick = () => { SPS.anaDir = b.dataset.andir; redraw(); });
  { const x = el.querySelector('[data-anval]'); if (x) { x.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }; x.onchange = () => { const v = parseFloat(String(x.value).replace(',', '.')); if (isFinite(v)) SPS.anaVal = v; redraw(); }; } }
  el.querySelectorAll('[data-anat]').forEach(b => b.onclick = () => { const k = 'ana' + b.dataset.anat; SPS[k] = k === 'anaN' ? SPS[k] === false : !SPS[k]; layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-vw]').forEach(b => b.onclick = () => { if (SPS.mod) SPS.viewM = b.dataset.vw; else SPS.view = b.dataset.vw; SPS.xray = spView() !== 'plne'; ctx.xray && ctx.xray(SPS.xray, SPS.mod ? 0.06 : undefined); layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-sptab]').forEach(b => b.onclick = () => { const was = SPS.tab; SPS.tab = b.dataset.sptab; SPS.flt = ''; SPS.libOpen = true; if (was === 'au' && SPS.tab !== 'au') layer.previewType(null, ''); redraw(); });
  el.querySelectorAll('[data-spp]').forEach(b => b.onclick = () => { layer.setTool('P', SPS.P === b.dataset.spp ? null : b.dataset.spp); redraw(); });
  el.querySelectorAll('[data-sela]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ev.preventDefault(); const t = b.dataset.sela, same = SPS.tyV === t; layer.setTool(null); if (SPS.mod) layer.closeMod(); layer.clip(null);      /* „same“ pred setTool – ten maže výber (druhý klik = späť) */ SPS.msel = same ? [] : SPS.SP.list.filter(x => layer.tyFam(t).includes(x.t)).map(x => x.id); SPS.tyV = same ? null : t; SPS.tyI = -1; SPS.sel = null; SPS.elSel = null; SPS.node = null;
    SPS.msg = ''; if (ctx.xray) ctx.xray(same && spView() !== 'plne'); layer.tint(!same);      /* kontrola typu: plné tmavosivé drevo + modré kovanie (variant 5) */ layer.rebuild();
    if (!same) { const P = SPS.SP.list.filter(x => x.t === t).map(x => layer.byKey[x.key]).filter(Boolean).map(c => c.at); if (P.length) { const lo = [0, 1, 2].map(i => Math.min(...P.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...P.map(p => p[i]))), C = lo.map((v, i) => (v + hi[i]) / 2), r = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 1000; layer.focus(C, Math.max(2.5, r * 1.7), [0.15, -0.3, 0.94]); } }      /* prehľad: všetky miesta typu zhora (mierne šikmo), očíslované */
    redraw(); });
  const tyGo = i => { const L2 = layer.tyList(); if (!L2.length) return; SPS.tyI = (i + L2.length) % L2.length; const v = layer.tyView(L2[SPS.tyI]);
    layer.clip(v.P, 0.45); if (ctx.xray) ctx.xray(false); layer.focus(v.P, 0.9, v.dir); layer.rebuild(); redraw(); };      /* detail jedného miesta (výrez, plné drevo) */
  el.querySelectorAll('[data-tyn]').forEach(b => b.onclick = () => tyGo(SPS.tyI < 0 ? (+b.dataset.tyn > 0 ? 0 : -1) : SPS.tyI + +b.dataset.tyn));

  el.querySelectorAll('[data-tyall]').forEach(b => b.onclick = () => { layer.clip(null); SPS.tyI = -1; if (ctx.xray) ctx.xray(false); const P = layer.tyList().map(o => o.c.at); if (P.length) { const lo = [0, 1, 2].map(i => Math.min(...P.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...P.map(p => p[i]))), C = lo.map((v, i) => (v + hi[i]) / 2), r = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 1000; layer.focus(C, Math.max(2.5, r * 1.7), [0.15, -0.3, 0.94]); } layer.rebuild(); redraw(); });
  el.querySelectorAll('[data-spt]').forEach(b => b.onclick = () => { layer.setTool('T', SPS.T === b.dataset.spt ? null : b.dataset.spt); redraw(); });
  /* 13. 12. používateľ: „mal si tam dať to isté“ – rozmazanie pod popisom a značka polohy so šípkami ako v 2D */
  { const SD = el.querySelector('.sp-lib.p2-3d:not(.closed)'); if (SD) { const BK = document.createElement('div'), SB = document.createElement('div'); BK.className = 'p2-bk'; BK.hidden = !!SPS.libCmp; SB.className = 'p2-sb';
      SB.innerHTML = '<button class="p2-su" tabindex="-1"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M6 12l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><i></i><button class="p2-sd" tabindex="-1"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M6 8l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
      SD.after(BK, SB); const sync = () => { if (!SD.isConnected) return; Object.assign(BK.style, {left: SD.offsetLeft + 'px', top: SD.offsetTop + 'px', width: SD.offsetWidth + 'px', height: SD.offsetHeight + 'px'});
        const on = SD.scrollHeight > SD.clientHeight + 2; SB.hidden = !on; if (!on) return; Object.assign(SB.style, {left: SD.offsetLeft + 'px', top: SD.offsetTop + 'px', width: SD.offsetWidth + 'px', height: SD.offsetHeight + 'px'});
        const H = SD.offsetHeight, L = 28, pad = 22, max = SD.scrollHeight - SD.clientHeight, ln = SB.querySelector('i'); ln.style.height = L + 'px'; ln.style.top = (pad + (max > 0 ? SD.scrollTop / max : 0) * (H - 2 * pad - L)) + 'px';
        SB.classList.toggle('t', SD.scrollTop > 2); SB.classList.toggle('b', SD.scrollTop < SD.scrollHeight - H - 2); };
      SD.addEventListener('scroll', sync, {passive: true}); SB.querySelector('.p2-su').onclick = () => SD.scrollBy({top: -240, behavior: 'smooth'}); SB.querySelector('.p2-sd').onclick = () => SD.scrollBy({top: 240, behavior: 'smooth'}); setTimeout(sync, 30); } }
  /* 13. 12. používateľ: knižnica v 3D rovnaká ako v 2D (libRowsHtml) – predlohy detailov projektu sú len v 2D */
  el.querySelectorAll('.p2-3d .tpl').forEach(b => b.remove()); el.querySelectorAll('.p2-3d .rows').forEach(r => { if (r.children.length) return; const g = r.previousElementSibling; if (g && g.classList.contains('gn')) g.remove(); r.remove(); });      /* prázdna skupina (len predlohy) = žiadne čiary navyše */ el.querySelectorAll('.p2-3d [data-add]').forEach(b => b.onclick = () => { const id = b.dataset.add; layer.setTool('T', SPS.T === id ? null : id); redraw(); });
  const fl = q('[data-sp="flt"]'); if (fl) fl.oninput = () => { SPS.flt = fl.value; const pos = fl.selectionStart; redraw(); const f2 = box.querySelector('[data-sp="flt"]'); if (f2) { f2.focus(); f2.setSelectionRange(pos, pos); } };
  (q('[data-sp="db"]') || {}).onclick = () => spDbOpen(() => { layer.rebuild(); redraw(); });
  { const md = q('[data-sp="mdel"]'); if (md) md.onclick = () => { const del = new Set(SPS.msel); SPS.SP.list = SPS.SP.list.filter(x => !del.has(x.id) && !del.has(x.of)); SPS.msel = []; SPS.sel = null; done(); }; }
  if (SPS.msel.length && !mTyped.length) { const meta = id => ({id, g: q('[data-nt="g"]').value, sk: q('[data-nt="sk"]').value.trim(), cat: q('[data-nt="cat"]').value, ht: q('[data-nt="ht"]').value});
    const ng = q('[data-nt="g"]'); if (ng) ng.onchange = () => { SPS.ng = ng.value; redraw(); }; const nh = q('[data-nt="ht"]'); if (nh) nh.onchange = () => { SPS.nht = nh.value; redraw(); };
    const mk = q('[data-sp="mktype"]'); if (mk) mk.onclick = () => { const id = (q('[data-nt="id"]').value || '').trim().toUpperCase(); if (!id) return; if (Lb.ty[id] && !confirm(`Detail ${id} už existuje – prepísať?`)) return; const t = layer.commitType(SPS.msel, meta(id), !!Lb.ty[id]); if (t) { SPS.tab = 'ty'; SPS.ng = SPS.nht = null; spStatus('Detail ' + id + ' uložený'); } redraw(); };
    const ow = q('[data-sp="owtype"]'); if (ow) ow.onclick = () => { const r = layer.asType(SPS.msel), id = r && r.grp && r.grp.t; if (!id) return; const t = layer.commitType(SPS.msel, meta(id), true); if (t) { SPS.tab = 'ty'; SPS.ng = SPS.nht = null; spStatus('Detail ' + id + ' prepísaný – verzia ' + (t.ver || '')); } redraw(); };
    const ds = q('[data-sp="desel"]'); if (ds) ds.onclick = () => { SPS.msel = []; layer.rebuild(); redraw(); }; }
  { const ds = q('[data-sp="desel"]'); if (ds && mTyped.length) ds.onclick = () => { SPS.msel = []; layer.rebuild(); redraw(); }; }
  if (sel) { const dl = q('[data-sp="del"]'); if (dl) dl.onclick = () => { SPS.SP.list = SPS.SP.list.filter(s => s !== sel && s.of !== sel.id); SPS.sel = null; done(); };
    if (sel.pr) { const F = elFrame(layer.R, sel.el), [k1, k2] = FACE_AX[sel.f[0]], B1 = F.B[AX[k1]], B2 = F.B[AX[k2]], num = v => +String(v).replace(',', '.').replace(/\s/g, '');
      el.querySelectorAll('[data-spf]').forEach(inp => { inp.onkeydown = ev => { if (ev.key === 'Enter') inp.blur(); ev.stopPropagation(); }; inp.onchange = () => { const v = num(inp.value); if (!isFinite(v)) return redraw();
        ({o1: () => { sel.c1 = B1[0] + v; }, k1: () => { sel.c1 = B1[1] - v; }, o2: () => { sel.c2 = B2[0] + v; }, k2: () => { sel.c2 = B2[1] - v; }, a1: () => { sel.a1 = v || undefined; }, a2: () => { sel.a2 = v || undefined; }, rot: () => { sel.rot = v || undefined; }, e: () => { sel.e = v || undefined; }, kl: () => { sel.kl = Math.max(0, Math.round(v)); }, rn1: () => { const r = (sel.rn || [1, 1]).slice(); r[0] = Math.max(1, Math.min(40, Math.round(v))); sel.rn = r[0] > 1 || r[1] > 1 ? r : undefined; }, rn2: () => { const r = (sel.rn || [1, 1]).slice(); r[1] = Math.max(1, Math.min(20, Math.round(v))); sel.rn = r[0] > 1 || r[1] > 1 ? r : undefined; }, rs1: () => { const r = (sel.rs || [40, 30]).slice(); r[0] = v; sel.rs = r; }, rs2: () => { const r = (sel.rs || [40, 30]).slice(); r[1] = v; sel.rs = r; }})[inp.dataset.spf](); done(); }; });
      q('[data-sp="pr"]').onchange = e => { sel.pr = e.target.value; done(); };
      q('[data-sp="mir"]').onclick = () => { layer.mirror(sel.id); redraw(); };
      q('[data-sp="dup"]').onclick = () => { const c = JSON.parse(JSON.stringify(sel)); c.id = uid(); c.c1 += 30; SPS.SP.list.push(c); SPS.sel = c.id; done(); };
      const aa = q('[data-acc="add"]'); if (aa) aa.onclick = () => { const pr = Lb.pr[sel.pr] || {}, p = Object.values(Lb.pr).find(x => x.k === 'pod' && x.d === pr.d) || Object.values(Lb.pr).find(x => x.k === 'pod'); sel.acc = (sel.acc || []).concat([{pr: p.id, n: 1}]); done(); };
      el.querySelectorAll('[data-acci]').forEach(e => { e.onkeydown = ev => ev.stopPropagation(); e.onchange = () => { const a = sel.acc[+e.dataset.acci]; if (!a) return; if (e.dataset.k === 'n') a.n = Math.max(1, Math.min(4, Math.round(num(e.value) || 1))); else a.pr = e.value; done(); }; });
      el.querySelectorAll('[data-accdel]').forEach(b => b.onclick = () => { sel.acc.splice(+b.dataset.accdel, 1); if (!sel.acc.length) delete sel.acc; done(); }); }
    else { q('[data-sp="ty"]').onchange = e => { sel.t = e.target.value; done(); }; q('[data-sp="n"]').onchange = e => { const v = Math.max(1, Math.round(+String(e.target.value).replace(',', '.') || 1)); sel.n = v > 1 ? v : undefined; done(); };
      q('[data-sp="expl"]').onclick = () => { if (!SPS.mod) layer.openAt(sel.id); const n = layer.explode(sel.id); SPS.msg = n ? '' : 'Kusy tohto spoja sa nepodarilo priradiť k plochám prvkov.'; redraw(); }; } }
  return el;
}

// ------------------------------------------------------------------ pôdorys: symboly spojov (montážny výkres – schematické umiestnenie)
export function spPlanSvg(R, fs, k = 1) {
  const C = contacts(R), byKey = Object.fromEntries(C.map(c => [c.key, c])), Lb = lib(), out = [], used = {}, at = {};
  // ZNAČKY NA VÝKRESE (používateľ 30. 11.: „montážnik nech to nemusí lúštiť, ale nie príliš veľké“): každý symbol rovnako veľký (na papieri Ø ≈ 3,6 mm pri k = 2,6),
  // pri strete sa značka odsunie na voľné miesto a k miestu spoja vedie tenká odkazová čiara
  const H = fs * 0.2 * k, placed = [], lead = [];
  const free = (q, h) => placed.every(o => Math.hypot(o[0] - q[0], o[1] - q[1]) >= (o[2] + h) * 1.08);
  SPS.SP.list.forEach(s => { if (s.pr) return; const c = cOf(s, byKey[s.key]), ty = Lb.ty[s.t]; if (!c || !ty) return; const ce = typeCenter(ty, c, Lb), far = Math.hypot(ce[0] - c.at[0], ce[1] - c.at[1]) > 60;
    const p0 = far ? [ce[0], ce[1]] : [c.at[0], c.at[1]], anc = p0, Hs = H * (ty.g === 'A' ? 0.82 : 1);      /* značka priamo na mieste spoja (os väzníka × os pomúrnice); až keď tam niečo je, odsunie sa s odkazovou čiarou */
    let p = p0; if (!free(p, Hs)) { const ax = Math.atan2(c.X[1], c.X[0]); let ok = null; for (const d of [2.1, 3.0, 4.0, 5.2, 6.4]) { for (const a of [Math.PI, Math.PI / 2, -Math.PI / 2, Math.PI * 0.75, -Math.PI * 0.75, Math.PI / 4, -Math.PI / 4, 0]) { const q = [p0[0] + Math.cos(ax + a) * H * d, p0[1] + Math.sin(ax + a) * H * d]; if (free(q, Hs)) { ok = q; break; } } if (ok) break; } if (ok) { p = ok; lead.push([anc, p]); } }
    placed.push([p[0], p[1], Hs]); const rr = 7.5 * Hs / symHalf(ty);
    out.push(`<g class="sps" data-spid="${esc(s.id)}">${symSvgT(ty, p[0], -p[1], rr, k === 1 && SPS.sel === s.id ? '#B8475E' : null)}${s.n > 1 ? `<text x="${(p[0] + H * 1.1).toFixed(1)}" y="${(-p[1] - H * 0.9).toFixed(1)}" font-size="${(fs * 0.42).toFixed(0)}" fill="${symOf(ty).col}" stroke="#fff" stroke-width="${(fs * 0.1).toFixed(0)}" paint-order="stroke">×${s.n}</text>` : ''}<title>${esc(s.t + (ty.sk ? ' – ' + ty.sk : ''))}</title></g>`);
    used[s.t] = (used[s.t] || 0) + (s.n || 1); });
  if (lead.length) out.unshift(`<g class="spl" stroke="#5B6168" stroke-width="${(fs * 0.035 * k / 2.6 * 2.6).toFixed(1)}" fill="none">${lead.map(([a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, e = [b[0] - dx / l * H * 0.95, b[1] - dy / l * H * 0.95]; return `<line x1="${a[0].toFixed(1)}" y1="${(-a[1]).toFixed(1)}" x2="${e[0].toFixed(1)}" y2="${(-e[1]).toFixed(1)}"/><circle cx="${a[0].toFixed(1)}" cy="${(-a[1]).toFixed(1)}" r="${(H * 0.12).toFixed(1)}" fill="#5B6168" stroke="none"/>`; }).join('')}</g>`);
  return {svg: out.join(''), used};
}
export function spLegendHtml(used) { const Lb = lib(), K = Object.keys(used).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})); if (!K.length) return '';
  return `<div class="vzk-leg"><b>Spoje</b>${K.map(t => { const ty = Lb.ty[t]; return `<div>${symIcoT(ty, 18)}<b>${esc(t)}</b> ${used[t]}×<span>${esc(ty ? ty.it.map(q => q.n + '× ' + ((Lb.pr[q.pr] || {}).sk || q.pr)).join(' + ') : '')}</span></div>`; }).join('')}</div>`; }

// ------------------------------------------------------------------ výpis spojovacích prostriedkov (montáž / sklad)
const MIMG = new Map();      // obrázky detailov do výpisu pre montáž
const MIMG_PH = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', MQ = []; let MQt = 0, MIMG_SYNC = false;
export const mimgSync = v => { MIMG_SYNC = !!v; };      /* tlač: obrázky hneď (nie po kúsku) */
function mimgMake(k, ty, Lb, kd) { try { MIMG.set(k, detailImg(ty, Lb, kd, '3d', 560, 380, true)); } catch (e) { MIMG.set(k, ''); } }
/* obrázky detailov sa pamätajú aj po zatvorení (IndexedDB tohto prehliadača, najviac 120 obrázkov) – ďalšie otvorenie montáže bez kreslenia */
const MDB = (() => { let d = null; const op = () => d || (d = new Promise((res, rej) => { try { const r = indexedDB.open('lns-mimg', 1); r.onupgradeneeded = () => r.result.createObjectStore('i'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
  const tx = async (m, f) => { const db = await op(); return new Promise((res, rej) => { const t = db.transaction('i', m), st = t.objectStore('i'), q = f(st); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  return {get: k => tx('readonly', st => st.get(k)).then(v => v && v.u).catch(() => null), put: (k, u) => tx('readwrite', st => st.put({u, t: Date.now()}, k)).then(() => tx('readwrite', st => st.count())).then(n => { if (n > 120) return tx('readwrite', st => { const c = st.openCursor(); let i = 0; c.onsuccess = () => { const x = c.result; if (x && i++ < n - 120) { x.delete(); x.continue(); } }; }); }).catch(() => {})}; })();
const MVER = 'v1|';
async function mqRun() { MQt = 1; const t0 = performance.now(); while (MQ.length && performance.now() - t0 < 30) { const q = MQ.shift(); if (!MIMG.has(q.k)) { const c = await MDB.get(MVER + q.k); if (c) MIMG.set(q.k, c); else { mimgMake(q.k, q.ty, q.Lb, q.kd); const u0 = MIMG.get(q.k); if (u0) MDB.put(MVER + q.k, u0); } }
    const u = MIMG.get(q.k), tag = MIMG_PH + '#' + encodeURIComponent(q.k); document.querySelectorAll('img').forEach(im => { if (im.getAttribute('src') === tag) { if (u) im.src = u; else im.remove(); } }); }
  MQt = MQ.length ? setTimeout(mqRun, 16) : 0; }
/* karta a názov zo skladu pre prostriedok (spojka LK1 ľavá / LK2 pravá – vyberie sa zodpovedajúca karta) */
const skLine = (x, p) => { const S = String(x.sn || '').split(' | '), K = String(x.k || '').split('; '); let i = 0; if (p && p.lr) { const j = S.findIndex(s => p.lr === 'P' ? /LK ?2|\sP\s/.test(s) : /LK ?1|\sĽ\s/.test(s)); if (j >= 0) i = j; } return [K[i], S[i]].filter(Boolean).join(' · '); };
export function spSheets(R, LG, SP = SPS.SP, REZ = null, RO = false) {      /* RO = len náhľad (Tlač) – množstvá pre sklad sa nastavujú v okne Spoje */      /* SP = spoje (3D alebo symboly z 2D), REZ = množstvá do skladu s rezervou {id: ks} */
  const Lb = lib(), V = vypis(SP, Lb, R), gN = Object.fromEntries(PR_GROUPS);
  // výpis ako v SP_Gen (Excel): hlavička zákazky, Detail | Symbol | Počet | rozpis na 1 symbol (spojovací + podložka + matica ● kovanie), súpis podľa skupín; SK / HU
  const HU = LG === 'hu', T_ = HU ? {ti: 'Kötő- és rögzítőelemek kimutatása', zk: 'Projekt szám:', pj: 'Projekt:', ms: 'Helyszín:', dt: 'Keltezés:', d: 'Részlet', sy: 'Jel', n: 'Darab', rz: 'Egy jelhez tartozó kötő- és rögzítőelemek részletezése', su: 'Összesítő', g: {sp: 'Kötőelemek', kv: 'Vasalatok', pd: 'Alátétek', mt: 'Anyák', dp: 'Kiegészítők'}, it: 'Tétel', ks: 'db', ln: 'Egyenként elhelyezett', gas: 'Gáz'} :
    {ti: 'Výpis kovania a spojovacieho materiálu', zk: 'Číslo zákazky:', pj: 'Projekt:', ms: 'Miesto stavby:', dt: 'Vystavené dňa:', d: 'Detail', sy: 'Symbol', n: 'Počet', rz: 'Rozpis spojovacích prostriedkov na 1 symbol', su: 'Súpis materiálu', g: {sp: 'Spojovací materiál', kv: 'Kovanie', pd: 'Podložky', mt: 'Matice', dp: 'Doplnky'}, it: 'Položka', ks: 'ks', ln: 'jednotlivo položené', gas: 'Plyn'};
  const nm = p => HU && p.hu ? p.hu : p.sk, grp = p => ['uhol', 'spojka', 'strm', 'pas', 'patka'].includes(p.k) ? 'kv' : p.k === 'pod' ? 'pd' : p.k === 'mat' ? 'mt' : p.k === 'plat' ? 'dp' : 'sp', GO = {sp: 0, pd: 1, mt: 2, kv: 3, dp: 4};
  const rozpis1 = (ty, its) => { const it = its.map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p).sort((a, b) => GO[grp(a.p)] - GO[grp(b.p)]); let o = '';
    it.forEach(({q, p}, i) => { const g = grp(p), t = `${q.n}x ${esc(nm(p))}`; o += i ? (g === 'kv' ? '<i class="sep">●</i>' : '<i class="sep">+</i>') : ''; o += `<span class="${g}">${t}</span>`; }); return o || '–'; };
  const rozpis = ty => { const B = tyItemsByLevel(ty, Lb); if (!B) return rozpis1(ty, ty.it || []); const its = m => Object.entries(m || {}).map(([pr, n]) => ({pr, n}));      // detail s rôznymi kusmi dole a hore – rozpis po úrovniach
    return ['h', 'd', 'x'].filter(k => B[k]).map(k => `<div class="lvr"><em>${k === 'h' ? (HU ? 'felső öv' : 'horný pás') : k === 'd' ? (HU ? 'alsó öv' : 'spodný pás') : ''}</em>${rozpis1(ty, its(B[k]))}</div>`).join(''); };
  const meta = (R && R.meta) || {}, today = new Date().toLocaleDateString('sk-SK');
  const sup = {}; V.rows.forEach(r => { const g = grp(r.p); (sup[g] = sup[g] || []).push(r); });
  const head = ti => `<div class="spv-h"><div class="spv-ht"><h2>${ti}</h2><div class="spv-mg"><div><small>${T_.zk.replace(':', '')}</small><b>${esc(SPS.zk || '')}</b></div><div><small>${T_.pj.replace(':', '')}</small><span>${esc(meta.TextValue0 || '')}</span></div><div><small>${T_.ms.replace(':', '')}</small><span>${esc(meta.TextValue1 || '')}</span></div><div><small>${T_.dt.replace(':', '')}</small><span>${today}</span></div></div></div><img class="spv-logo" src="${LOGO}" alt="TECTUMNOVUM"></div>`;
  const foot = `<div class="spv-f"><span>${esc(SPS.zk || '')} · ${HU ? 'készült' : 'vygenerované'}</span><span>${today}</span></div>`;
  // VÝPIS PRE MONTÁŽ (používateľ 30. 11.: „chytí to do ruky a musí vidieť: toto je toto a idem na to“): karta na každý detail – obrázok, značka a kód ako na výkrese,
  // koľko miest, čo ide na JEDNO miesto (veľké počty), spolu na celú strechu; dole „čo si zobrať“ a podpisy
  const imgOf = ty => { const kd = spUsedKd(R, ty.id) || ty.kd, k = ty.id + '|' + JSON.stringify(ty.pc || ty.it) + '|' + kd; if (MIMG.has(k)) return MIMG.get(k); if (MIMG_SYNC) { mimgMake(k, ty, Lb, kd); return MIMG.get(k); }      /* 11. 12. („montáž sa otvára pomaly a seká“): obrázky detailov po kúsku, keď je list už zobrazený */
    if (!MQ.some(q => q.k === k)) MQ.push({k, ty, Lb, kd}); if (!MQt) MQt = setTimeout(mqRun, 30); return MIMG_PH + '#' + encodeURIComponent(k); };
  const itemsOf = ty => { const B = tyItemsByLevel(ty, Lb), rows = its => its.map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p).sort((a, b) => GO[grp(a.p)] - GO[grp(b.p)]);
    return B ? ['h', 'd', 'x'].filter(k => B[k]).map(k => ({lv: k === 'h' ? (HU ? 'felső öv' : 'horný pás') : k === 'd' ? (HU ? 'alsó öv' : 'spodný pás') : '', r: rows(Object.entries(B[k]).map(([pr, n]) => ({pr, n})))})) : [{lv: '', r: rows(ty.it || [])}]; };
  const card = r => { const ty = r.ty; if (!ty) return ''; const G2 = itemsOf(ty), im = imgOf(ty);
    return `<div class="mk"><div class="mk-l">${im ? `<img src="${im}" alt="">` : ''}</div><div class="mk-m"><div class="mk-h"><span class="mk-sy">${symIcoP(ty, 34)}</span><b class="mk-c">${esc(ty.id)}</b><span class="mk-n">${esc(ty.sk || '')}</span></div>
      <div class="mk-one"><small>${HU ? 'Egy helyre' : 'Na 1 miesto'}</small>${G2.map(g => `${g.lv ? `<em>${g.lv}</em>` : ''}${g.r.map(({q, p}) => `<div class="mk-i"><b>${q.n}×</b><span>${esc(nm(p))}</span></div>`).join('')}`).join('')}</div></div>
      <div class="mk-r"><div class="mk-k"><b>${r.n}</b><small>${HU ? 'hely' : r.n === 1 ? 'miesto' : r.n < 5 ? 'miesta' : 'miest'}</small></div><div class="mk-s"><small>${HU ? 'Összesen' : 'Spolu'}</small>${G2.flatMap(g => g.r).reduce((acc, {q, p}) => { const e = acc.find(x => x.p === p); if (e) e.n += q.n; else acc.push({p, n: q.n}); return acc; }, []).map(({p, n}) => `<div><b>${(n * r.n).toLocaleString('sk-SK')}</b> ${esc(nm(p))}</div>`).join('')}</div></div></div>`; };
  const rez = V.mont.filter(r => r.rez);
  const mkSheet = () => `<div class="spv-sheet mnt2" id="spv-sheet">${head(HU ? 'Szerelési kimutatás – kötő- és rögzítőelemek' : 'Výpis pre montáž – kovanie a spojovací materiál')}
    <p class="mk-how">${HU ? 'A rajzon lévő jel = a részlet helye. Kártyánként: mi kerül egy helyre, és hány hely van.' : 'Značka na montážnom výkrese = miesto detailu. Pri každom detaile: čo ide na jedno miesto a koľko takých miest je na streche.'}</p>
    <div class="mk-list">${V.mont.filter(r => !r.rez).map(card).join('') || '<p class="mk-how">–</p>'}</div>
    ${rez.length ? `<div class="mk-rez"><b>${HU ? 'Tartalék' : 'Rezerva'}</b> ${rez.map(r => `${r.n}× ${esc(r.t)} – ${HU ? 'a koszorúgerenda toldásaira' : 'na styky pomúrníc'} (Σ ${(r.rez.L / 1000).toFixed(1).replace('.', ',')} m / 5 m × 2)`).join(' · ')}</div>` : ''}
    ${V.loose.length ? `<div class="mk-rez"><b>${T_.ln}</b> ${V.loose.map(r => `${r.n}× ${esc(nm(r.p))}`).join(' · ')}</div>` : ''}
    <h3 class="mk-t">${HU ? 'Mit vigyél magaddal' : 'Čo si zobrať na stavbu'}</h3>
    <table class="spv-t skt mk-tot"><thead><tr><th>${T_.it}</th><th class="c">${T_.n}</th><th class="c">${HU ? 'Megvan' : 'Mám'}</th></tr></thead><tbody>${V.rows.map(r => `<tr><td><b>${esc(nm(r.p))}</b></td><td class="c n">${r.n.toLocaleString('sk-SK')} ${T_.ks}</td><td class="c"><i class="cb"></i></td></tr>`).join('')}${V.plyn ? `<tr><td><b>${T_.gas}</b><small>${V.konv} × konvex, 1 / 1250</small></td><td class="c n">${V.plyn} ${T_.ks}</td><td class="c"><i class="cb"></i></td></tr>` : ''}</tbody></table>
    <div class="sk-sig"><div><small>${HU ? 'Szerelést végezte' : 'Montáž vykonal'}</small></div><div><small>${HU ? 'Ellenőrizte' : 'Skontroloval'}</small></div><div><small>${HU ? 'Dátum' : 'Dátum'}</small></div></div>${foot}</div>`;
  // VÝPIS DO SKLADU (používateľ 30. 11.: „nech to vyzerá fakt dobre“): po skupinách, kód skladu, počet, políčko na odškrtnutie pri vydaní, súčty a podpisy
  const GRS = [...new Set(V.rows.map(r => r.p.g).concat(V.plyn ? ['dop'] : []))].sort((a, b) => ['sp', 'kv', 'dop', 'pod', 'mat'].indexOf(a) - ['sp', 'kv', 'dop', 'pod', 'mat'].indexOf(b)); let ix = 0;
  const plynRow = () => `<tr><td class="ix">${++ix}</td><td><b>${T_.gas}</b><small>${V.konv} × konvex, 1 náplň / 1250 ks</small></td><td class="c kd">–</td><td class="c n">${V.plyn}</td>${REZ ? `<td class="c rz">${RO ? (REZ.plyn != null ? REZ.plyn : '') : `<input data-rzpr="plyn" inputmode="numeric" value="${REZ.plyn != null ? REZ.plyn : ''}" placeholder="${V.plyn}">`}</td>` : ''}<td class="c">${T_.ks}</td><td class="c"><i class="cb"></i></td></tr>`;
  const nCol = REZ ? 7 : 6, skRows = GRS.map(g => { const R2 = V.rows.filter(r => r.p.g === g), nP = g === 'dop' && V.plyn ? 1 : 0; return `<tr class="gh"><td colspan="${nCol}">${esc(gN[g] || g)} <small>${R2.length + nP} ${HU ? 'tétel' : R2.length + nP === 1 ? 'položka' : R2.length + nP < 5 ? 'položky' : 'položiek'}</small></td></tr>` + R2.map(r => { const x = skOf(r.p); ix++; return `<tr><td class="ix">${ix}</td><td><b>${esc(nm(r.p))}</b>${(HU ? r.p.sk : r.p.hu) ? `<small>${esc(HU ? r.p.sk : r.p.hu)}</small>` : ''}</td><td class="c kd">${x ? esc(x.k ? x.k.split(';')[0] : x.c) : '–'}</td><td class="c n">${r.n}</td>${REZ ? `<td class="c rz"><input data-rzpr="${esc(r.p.id)}" inputmode="numeric" value="${REZ[r.p.id] != null ? REZ[r.p.id] : ''}" placeholder="${r.n}"></td>` : ''}<td class="c">${T_.ks}</td><td class="c"><i class="cb"></i></td></tr>`; }).join('') + (nP ? plynRow() : ''); }).join('');
  const tot = V.rows.reduce((a, r) => a + r.n, 0);
  const sklad2 = `<div class="spv-sheet sk2">${head(HU ? 'Raktári kimutatás – kötő- és rögzítőelemek' : 'Výpis do skladu – kovanie a spojovací materiál')}
    <div class="sk-kpi"><div><b>${ix}</b><small>${HU ? 'tétel' : 'položiek'}</small></div><div><b>${tot.toLocaleString('sk-SK')}</b><small>${HU ? 'db összesen' : 'ks spolu'}</small></div><div><b>${V.mont.reduce((a, r) => a + (r.rez ? 0 : r.n), 0)}</b><small>${HU ? 'részlet a tetőn' : 'detailov na streche'}</small></div></div>
    <table class="spv-t skt"><thead><tr><th class="ix">#</th><th>${T_.it}</th><th class="c">${HU ? 'Kód' : 'Kód skladu'}</th><th class="c">${REZ ? (HU ? 'Számítva' : 'Výpočet') : T_.n}</th>${REZ ? `<th class="c">${HU ? 'Tartalékkal' : 'S rezervou'}</th>` : ''}<th class="c">MJ</th><th class="c">${HU ? 'Kiadva' : 'Vydané'}</th></tr></thead><tbody>${skRows || `<tr><td colspan="${REZ ? 7 : 6}" class="c">–</td></tr>`}</tbody></table>
    <div class="sk-sig"><div><small>${HU ? 'Kiadta' : 'Vydal'}</small></div><div><small>${HU ? 'Átvette' : 'Prevzal'}</small></div><div><small>${HU ? 'Dátum' : 'Dátum'}</small></div></div>${foot}</div>`;
  // SORTIMENT (ako hárky A1_S…A4_S v Exceli): všetky prostriedky z katalógu po skupinách, SK a HU názov, kód skladu, použité v zákazke
  const usedN = Object.fromEntries(V.rows.map(r => [r.p.id, r.n])), PRS = Object.values(Lb.pr).filter(p => p && p.sk), GO2 = ['kov', 'sp', 'dop', 'pod', 'mat']; let jx = 0;
  const soRows = [...new Set(PRS.map(p => p.g))].sort((a, b) => (GO2.indexOf(a) + 9) % 99 - (GO2.indexOf(b) + 9) % 99).map(g => { const R2 = PRS.filter(p => p.g === g).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
    return `<tr class="gh"><td colspan="5">${esc(gN[g] || g)} <small>${R2.length}</small></td></tr>` + R2.map(p => { const x = skOf(p); return `<tr class="${usedN[p.id] ? 'us' : ''}"><td class="ix">${++jx}</td><td><b>${esc(p.sk)}</b><small>${esc(xlName(p) !== p.sk ? xlName(p) : '')}</small></td><td>${esc(p.hu || '–')}</td><td class="c kd">${x ? esc(x.c) : '–'}</td><td class="c n">${usedN[p.id] ? usedN[p.id].toLocaleString('sk-SK') : `<button class="so-del" data-sodel="${esc(p.id)}" title="odobrať zo sortimentu">✕</button>`}</td></tr>`; }).join(''); }).join('');
  const sortiment = `<div class="spv-sheet sk2">${head(HU ? 'Választék – kötő- és rögzítőelemek' : 'Sortiment – kovanie a spojovací materiál')}
    <table class="spv-t skt so"><thead><tr><th class="ix">#</th><th>Slovensky</th><th>Magyarul</th><th class="c">${HU ? 'Kód' : 'Kód skladu'}</th><th class="c">${HU ? 'Ebben' : 'V zákazke'}</th></tr></thead><tbody>${soRows}</tbody></table>
    <div class="so-add"><b>Pridať položku</b><select data-soa="g">${PR_GROUPS.map(([g, n]) => `<option value="${g}">${esc(n)}</option>`).join('')}</select><input data-soa="sk" placeholder="Slovensky (napr. Malý uholník | 05_21)"><input data-soa="hu" placeholder="Magyarul"><button data-soadd>Pridať</button></div>${foot}</div>`;
  // SKLAD AKO V EXCELI 1_SP_Gen (3. 12. používateľ: „takto mi vyzeral ten sklad“): Kovanie / Spojovací materiál / Doplnky; Č. | Označenie | výpočet (sivo) | Počet (zapíše sklad) | Poznámky | ✓
  const okC = '<svg viewBox="0 0 18 18" width="15" height="15"><circle cx="9" cy="9" r="8" fill="#fff"/><path d="M5 9.3l2.6 2.5L13 6.4" fill="none" stroke="#2F4A22" stroke-width="1.8"/></svg>';
  const SEC = [['kov', HU ? 'Vasalatok' : 'Kovanie'], ['sp', HU ? 'Kötőelemek' : 'Spojovací materiál'], ['dop', HU ? 'Kiegészítők' : 'Doplnky']], secOf = p => p.g === 'kov' ? 'kov' : p.g === 'sp' ? 'sp' : 'dop';
  const inp = (key, ph) => REZ ? (RO ? `<span class="rzv">${esc(REZ[key] != null ? String(REZ[key]) : '')}</span>` : `<input data-rzpr="${esc(key)}" value="${esc(REZ[key] != null ? String(REZ[key]) : '')}"${ph ? ` placeholder="${esc(ph)}"` : ''}>`) : '';
  const oldT = SEC.map(([k, nm2]) => { const R2 = V.rows.filter(r => secOf(r.p) === k).map(r => ({id: r.p.id, p: r.p, nm: xlName(r.p, HU), n: r.n, x: sklad().sort ? skOf(r.p) || {ok: 0} : null}));      /* 8. 12.: sortiment skladu – pod označením karta a názov zo skladu, alebo „sklad nevedie“ */ if (k === 'dop' && V.plyn) R2.push({id: 'plyn', nm: T_.gas, n: V.plyn}); if (!R2.length) return '';
    return `<h3>${nm2}</h3><table><thead><tr><th class="c">Č.</th><th>${HU ? 'Megnevezés' : 'Označenie'}</th><th class="ks"></th><th class="rz">${HU ? 'Darab' : 'Počet'}</th><th class="pz">${HU ? 'Megjegyzés' : 'Poznámky'}</th><th class="ok">${okC}</th></tr></thead><tbody>${R2.map((r, i) => `<tr><td class="c">${r.ix || i + 1}</td><td>${esc(r.nm)}${r.x ? (r.x.ok === 1 ? `<small class="sksn">${esc(skLine(r.x, r.p))}</small>` : `<small class="sksn skno">${HU ? 'nincs raktáron' : 'sklad nevedie'}</small>`) : ''}</td><td class="ks">${r.n.toLocaleString('sk-SK')}</td><td class="rz">${inp(r.id)}</td><td class="pz">${inp('pozn:' + r.id)}</td><td class="ok"></td></tr>`).join('')}</tbody></table>`; }).join('');
  const who = (() => { try { const A = (window.parent && window.parent.AUTH) || window.AUTH || {}; if (A.admin || A.owner) return 'LN';      /* 3. 12. používateľ: „ja ako administrátor budem LN“ */
    const u = typeof A.user === 'string' ? A.user : (A.me && (A.me.name || A.me.u)) || ''; return u ? String(u).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') : ''; } catch (e) { return ''; } })();
  const skladX = `<div class="spv-sheet skold sk3"><div class="so-h"><div><h2>${HU ? 'Vasalatok és kötőelemek kimutatása - raktár' : 'Výpis kovania a spojovacieho materiálu - sklad'}</h2><dl><dt>${HU ? 'Projekt szám:' : 'Číslo zákazky:'}</dt><dd>${esc(SPS.zk || '')}</dd><dt>Projekt:</dt><dd>${esc(meta.TextValue0 || '')}</dd><dt>${HU ? 'Helyszín:' : 'Miesto stavby:'}</dt><dd>${esc(meta.TextValue1 || '')}</dd></dl></div>
    <div class="so-r"><img src="${LOGO}" alt="TECTUMNOVUM"><dl class="r"><dt>${HU ? 'Kiállítva:' : 'Vystavené dňa:'}</dt><dd>${today}</dd><dt>${HU ? 'Kiadva:' : 'Vydané dňa:'}</dt><dd><span class="box">${inp('vydane')}</span></dd><dt>${HU ? 'Kiállította:' : 'Vystavil:'}</dt><dd><b>${esc(who)}</b></dd></dl></div></div>${oldT || '<p>–</p>'}<div class="so-f">1 | ${HU ? 'Oldal' : 'Strana'}</div></div>`;
  // MONTÁŽ AKO V EXCELI 1_SP_Gen (3. 12. používateľ: „a toto bola montáž“): Detail | Symbol | Počet | Rozpis spájacích prostriedkov pre jeden symbol („16x Konvex Ø4,0-40 ● 2x Malý uhoľník“)
  const its = ty => (ty.it || []).map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p), kvN = p => xlName(p, HU).replace(/\s*\|.*$/, '').replace('uholník', 'uhoľník');
  /* 14. 12.: rovnaká položka v rozpise len raz so súčtom (nie „3x THT + 1x THT + 1x THT“) */ const rozT = ty => { const I = (M => { its(ty).forEach(o => { const k = o.p.g + '|' + xlName(o.p, HU), e = M.get(k); if (e) e.q = Object.assign({}, e.q, {n: (+e.q.n || 0) + (+o.q.n || 0)}); else M.set(k, {q: o.q, p: o.p}); }); return [...M.values()]; })(new Map()), sp = I.filter(o => o.p.g !== 'kov').map(({q, p}) => `${q.n}x ${esc(xlName(p, HU))}`), kv = I.filter(o => o.p.g === 'kov').map(({q, p}) => `${q.n}x ${esc(kvN(p))}`);
    return sp.join('<i class="pl">+</i>') + (kv.length ? (sp.length ? '<i class="bl">●</i>' : '') + kv.join('<i class="pl">+</i>') : '') || '–'; };
  const mRows = V.mont.filter(r => r.ty && !r.rez).map(r => `<tr><td class="c dt">${esc(r.ty.id)}</td><td class="c sy">${symIcoP(r.ty, 26)}</td><td class="c n">${r.n} x</td><td class="gp"></td><td>${rozT(r.ty)}</td></tr>`).join('');
  const montX = `<div class="spv-sheet skold sk3 mt3"><div class="so-h"><div><h2>${HU ? 'Vasalatok és kötőelemek kimutatása - szerelés' : 'Výpis kovania a spojovacieho materiálu - montáž'}</h2><dl><dt>${HU ? 'Projekt szám:' : 'Číslo zákazky:'}</dt><dd>${esc(SPS.zk || '')}</dd><dt>Projekt:</dt><dd>${esc(meta.TextValue0 || '')}</dd><dt>${HU ? 'Helyszín:' : 'Miesto stavby:'}</dt><dd>${esc(meta.TextValue1 || '')}</dd></dl></div>
    <div class="so-r"><img src="${LOGO}" alt="TECTUMNOVUM"><dl class="r"><dt>${HU ? 'Kiállítva:' : 'Vystavené dňa:'}</dt><dd>${today}</dd><dt>${HU ? 'Kiállította:' : 'Vystavil:'}</dt><dd><b>${esc(who)}</b></dd></dl></div></div>
    <table><thead><tr><th class="c">${HU ? 'Részlet' : 'Detail'}</th><th class="c">${HU ? 'Jel' : 'Symbol'}</th><th class="c">${HU ? 'Darab' : 'Počet'}</th><th class="gp"></th><th class="c">${HU ? 'Egy jelhez tartozó kötőelemek részletezése' : 'Rozpis spájacích prostriedkov pre jeden symbol'}</th></tr></thead><tbody>${mRows || '<tr><td colspan="5" class="c">–</td></tr>'}</tbody></table><div class="so-f">1 | ${HU ? 'Oldal' : 'Strana'}</div></div>`;
  return {T_, get sheet() { return mkSheet(); }, sklad: sklad2, skladX, montX, sortiment, V, HU};      /* 11. 12.: starý list s kartami a 3D obrázkami (Výstupy, vypnuté) sa skladá len keď ho niekto naozaj otvorí – nič nebeží v pozadí */
}
// sortiment: pridať / odobrať položku (spoločná databáza prostriedkov – ako v 3D Prostriedky)
export function soEdit(a, v) { if (a === 'del') delPr2(v); else if (a === 'add') { const id = 'U-' + v.sk.normalize('NFD').replace(/[^A-Za-z0-9]+/g, '-').toUpperCase().slice(0, 24) + '-' + Date.now().toString(36).slice(-3); savePr2({id, sk: v.sk, hu: v.hu || '', g: v.g || 'sp', k: v.g === 'kov' ? 'uhol' : v.g === 'dop' ? 'plat' : 'tht', xl: v.sk}); } 
}

export function spVypisView(box, R, open3d) {
  const Lb = lib(), V = vypis(SPS.SP, Lb, R), C = contacts(R), keys = new Set(C.map(c => c.key)), lost = SPS.SP.list.filter(s => !s.pr && !keys.has(s.key)).length;
  const gN = Object.fromEntries(PR_GROUPS);
  let LG = 'sk'; try { LG = localStorage.getItem('lnsm_vzk_vlang') || 'sk'; } catch (e) { /* nič */ }
  const {T_, sheet, HU} = spSheets(R, LG);
  box.innerHTML = `<div class="vzk-chk vzk-spv spv">${!SPS.SP.list.length ? `<p class="spv-empty">Zatiaľ žiadne spoje – polož ich v režime <b>Spoje</b>.</p>` : ''}
    ${lost ? `<p class="err">${lost} spojov stratilo miesto (strecha sa zmenila) – v 3D sa nezobrazia, vo výpise ostávajú.</p>` : ''}
    <div class="spv-bar"><span class="seg"><button data-lg="sk" class="${HU ? '' : 'on'}">SK</button><button data-lg="hu" class="${HU ? 'on' : ''}">HU</button></span><button data-sp="print">Tlačiť / PDF</button><span class="fill"></span><button data-sp="db">Databáza spojov…</button>${open3d ? '<button data-sp="3d">Kladať spoje v 3D</button>' : ''}</div>
    ${sheet}
    <div class="spv-sk"><h3>Sklad firmy</h3>
    ${(() => { const has = (sklad().items || []).length, SO = sklad().sort; if (SO) { const no = V.rows.filter(r => { const x = skOf(r.p); return !x || x.ok !== 1; });      /* 8. 12.: sortiment zo skladu (.xls) – „vypisovať to, čo na sklade aj máme“ */
        return `<div class="skbar"><span class="${no.length ? 'skno' : 'skok'}">${no.length ? `${no.length} ${no.length === 1 ? 'položku sklad nevedie' : 'položky sklad nevedie'}: ${no.map(r => esc(r.p.sk)).join(', ')}` : 'Všetko je v sortimente skladu'}</span></div>`; }
      const un = V.rows.filter(r => !skOf(r.p)); const sh = V.rows.filter(r => { const x = skOf(r.p); return x && skStock(x.c) < r.n; });
      return has ? `<div class="skbar"><span class="${un.length ? 'skno' : 'skok'}">${un.length ? `${un.length} ${un.length === 1 ? 'položka nie je' : 'položky nie sú'} v sklade firmy` : 'Všetky položky sú spárované so skladom'}</span>${sh.length ? `<span class="skno">na sklade chýba ${sh.length} ${sh.length === 1 ? 'položka' : sh.length < 5 ? 'položky' : 'položiek'}</span>` : V.rows.length ? '<span class="skok">všetko je na sklade</span>' : ''}${un.length ? '<button data-sp="skadd">Pridať nespárované do skladu</button>' : ''}</div>` : '<p class="vzk-note">Sklad firmy sa nenačítal – položky sa spárujú podľa názvu pri prevzatí.</p>'; })()}
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Položka</th><th>Položka (HU)</th><th class="r">Počet</th><th>Sklad</th><th class="r">${sklad().sort ? 'Karta' : 'Na sklade'}</th></tr></thead><tbody>${V.rows.map(r => { const x = skOf(r.p), SO = sklad().sort, st = x ? skStock(x.c) : null; return `<tr><td>${esc(gN[r.p.g] || r.p.g)}</td><td>${esc(r.p.sk)}${SO && x && x.sn ? `<small class="sksn">${esc(skLine(x, r.p))}</small>` : ''}</td><td>${esc(r.p.hu || '')}</td><td class="r">${r.n}</td><td>${x ? `<span class="${SO && x.ok !== 1 ? 'skno' : 'skok'}" title="${esc(x.n)}">${esc(x.c)}</span>` : '<span class="skno">nespárované</span>'}</td>${SO ? `<td class="r ${x && x.ok === 1 ? '' : 'skno'}">${x && x.ok === 1 ? esc(x.k || '✓') : 'nevedieme'}</td>` : `<td class="r ${x && st < r.n ? 'skno' : ''}">${x ? st : '–'}</td>`}</tr>`; }).join('') || '<tr><td colspan="6">–</td></tr>'}
      ${V.plyn ? `<tr><td>Doplnky</td><td>Plyn (náplň na ${V.konv} konvexov, 1 náplň / 1250 ks)</td><td>Gáz</td><td class="r">${V.plyn}</td><td></td><td></td></tr>` : ''}</tbody></table></div></div>`;
  box.querySelectorAll('[data-lg]').forEach(b => b.onclick = () => { try { localStorage.setItem('lnsm_vzk_vlang', b.dataset.lg); } catch (e) { /* nič */ } spVypisView(box, R, open3d); });
  { const pb = box.querySelector('[data-sp="print"]'); if (pb) pb.onclick = () => { const w = window.open('', '_blank'); if (!w) return; const css = [...document.querySelectorAll('style')].map(x => x.textContent).join('\n');
    w.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${esc(T_.ti)} ${esc(SPS.zk || '')}</title><style>${css}</style><style>*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}@page{size:A4;margin:12mm}body{overflow:visible;display:block;background:#fff}.spv-sheet{box-shadow:none!important;margin:0!important;max-width:none!important}</style></head><body>${box.querySelector('#spv-sheet').outerHTML}<script>setTimeout(()=>print(),300)<\/script></body></html>`); w.document.close(); }; }
  box.querySelector('[data-sp="db"]').onclick = () => spDbOpen(() => spVypisView(box, R, open3d));
  { const b = box.querySelector('[data-sp="take"]'); if (b) b.onclick = () => { try { parent.postMessage({type: 'lnsvaz-take', zk: SPS.zk}, location.origin); } catch (e) { /* nič */ } }; }
  { const b = box.querySelector('[data-sp="skadd"]'); if (b) b.onclick = async () => { const un = V.rows.filter(r => !skOf(r.p)); b.disabled = true; b.textContent = 'Pridávam…';
    try { for (const r of un) { const p = r.p; const d = {}; if (p.d != null) d[['kotva', 'skr', 'tyc', 'hmoz'].includes(p.k) ? 'M' : 'd'] = p.d; ['l', 'a', 'b', 'w', 'h', 't'].forEach(k => { if (p[k] != null) d[k] = p[k]; });
        await skladAdd({n: p.sk, hu: p.hu || '', cat: skCatOf(p), u: 'ks', sh: {tht: 'vrut', klin: 'klinec', kotva: 'kotva', skr: 'skrutka', tyc: 'tyc', uhol: 'uholnik', strm: 'strmen', pas: 'pas', spojka: 'spojka', patka: 'patka', mat: 'matica', pod: 'podlozka'}[p.k] || '', d}); }
      spSaveRaw(); } catch (e) { alert('Pridanie do skladu zlyhalo: ' + e.message); } spVypisView(box, R, open3d); }; }
  const b3 = box.querySelector('[data-sp="3d"]'); if (b3) b3.onclick = open3d;
}

// ------------------------------------------------------------------ DATABÁZA SPOJOV (spoločná pre všetky zákazky – šablóna kancelárie)
let DBT = 'ty', DBE = null;
function symKeyHtml() { const ic = sym => `<svg width="30" height="30" viewBox="-12 -12 24 24">${symSvgT({id: 'Z99', sym}, 0, 0, 7.5)}</svg>`, set = symSet();
  return `<div class="symkey"><div class="row"><b>Sada symbolov:</b><button data-symset="nove" class="${set === 'nove' ? 'on' : ''}">Nová (odvodená z detailu)</button><button data-symset="orig" class="${set === 'orig' ? 'on' : ''}">Pôvodná (SP_Gen)</button></div>
    <div class="kg"><h4>Tvar = čo spája</h4>${Object.entries(SYM_WHERE).map(([k, n]) => `<div>${ic({shape: k, fill: 'line', col: '#9aa3ab'})}<span>${esc(n)}</span></div>`).join('')}</div>
    <div class="kg"><h4>Farba = čím</h4>${Object.entries(SYM_FAM).map(([k, [c, n]]) => `<div>${ic({shape: 'ring', fill: 'full', col: c})}<span>${esc(n)}</span></div>`).join('')}</div>
    <div class="kg"><h4>Výplň = kde (výška)</h4>${[['line', 'horný pás'], ['full', 'spodný pás'], ['half', 'oba pásy'], ['diag', 'diagonála / výplňový prút']].map(([f, n]) => `<div>${ic({shape: 'tri', fill: f, col: '#EA5A0C'})}<span>${esc(n)}</span></div>`).join('')}</div>
    <div class="kg"><h4>Značky</h4>${[['bars', 'z oboch strán prúta'], ['dbl', 'dva kusy nad sebou'], ['bars dbl', 'z oboch strán, po dvoch']].map(([m, n]) => `<div>${ic({shape: 'sq', fill: 'full', mark: m, col: '#5257A8'})}<span>${esc(n)}</span></div>`).join('')}</div></div>
    <p class="nn">Príklad: plný oranžový △ = THT skrutky pri spodnom páse do pomúrnice. Indigový □ s čiarkami = uhoľníky z oboch strán, väzník na väzníku. Ktorý presne detail to je, hovorí kód pri symbole.</p></div>`; }
export function spDbOpen(onClose) {
  let ov = document.getElementById('vzk-spdb'); if (ov) ov.remove(); ov = document.createElement('div'); ov.id = 'vzk-spdb'; ov.className = 'vzk-ov'; document.body.appendChild(ov);
  const close = () => { ov.remove(); DBE = null; onClose && onClose(); };
  const draw = () => { const Lb = lib(), T = typeList(Lb), PR = Object.values(Lb.pr).sort((a, b) => a.g.localeCompare(b.g) || a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
    const prOpt = v => PR.map(p => `<option value="${esc(p.id)}"${p.id === v ? ' selected' : ''}>${esc(p.sk)}</option>`).join('');
    let h = `<div class="vzk-dlg"><div class="hd"><b>Databáza spojov</b><span>spoločná pre všetky zákazky (šablóna kancelárie)</span><button data-db="x">✕</button></div>
      <div class="tabs"><button data-dbt="ty" class="${DBT === 'ty' ? 'on' : ''}">Typy spojov (${T.length})</button><button data-dbt="key" class="${DBT === 'key' ? 'on' : ''}">Kľúč symbolov</button><button data-dbt="pr" class="${DBT === 'pr' ? 'on' : ''}">Prostriedky (${PR.length})</button></div><div class="bd">`;
    if (DBT === 'key') h += symKeyHtml();
    else if (DBT === 'ty') {
      if (DBE) { const t = DBE; h += `<div class="ed"><div class="row"><label>Kód <input data-e="id" value="${esc(t.id)}" size="6"${t._old ? ' disabled' : ''}></label><label>Skupina <select data-e="g">${GROUPS.map(([g, n]) => `<option value="${g}"${t.g === g ? ' selected' : ''}>${g} – ${esc(n)}</option>`).join('')}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(KD).map(([k, n]) => `<option value="${k}"${t.kd === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>Platí pre <select data-e="sub">${[['', 'každý uzol tohto druhu'], ['kon', 'koncová podpora'], ['str', 'stredná podpora'], ['kolmo', 'námetok kolmo (klasický)'], ['sikmo', 'námetok šikmo (na nárožnom)']].filter(([k]) => !k || (t.kd === 'ul' ? /kon|str/.test(k) : t.kd === 'vv' ? /kolmo|sikmo/.test(k) : false)).map(([k, n]) => `<option value="${k}"${(t.sub || '') === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label>Kategória <select data-e="cat">${CATS.map(([k, n]) => `<option value="${k}"${catOf(t) === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>Poloha <select data-e="ht">${SYM_HT.map(([k, n]) => `<option value="${k}"${(t.ht || '') === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label class="ck2"><input type="checkbox" data-e="wd"${t.wd ? ' checked' : ''}> drevostavba</label></div><div class="row"><label>Symbol – tvar <select data-sy="shape"><option value="">automaticky</option>${SYM_SHAPES.map(([k, n]) => `<option value="${k}"${(t.sym || {}).shape === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>výplň <select data-sy="fill"><option value="">automaticky</option>${SYM_FILLS.map(([k, n]) => `<option value="${k}"${(t.sym || {}).fill === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>značka <select data-sy="mark"><option value="">automaticky</option>${SYM_MARKS.filter(([k]) => k).map(([k, n]) => `<option value="${k}"${(t.sym || {}).mark === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><span class="symprev">${symIcoT(t, 34)}</span>
          <label class="w">Popis <input data-e="sk" value="${esc(t.sk || '')}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Počet na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${t.it.map((q, i) => `<tr><td class="r"><input data-ei="${i}" data-k="n" value="${q.n}" size="3"></td><td><select data-ei="${i}" data-k="pr">${prOpt(q.pr)}</select></td><td><button data-eidel="${i}">✕</button></td></tr>`).join('')}</tbody></table>
          <div class="row"><button data-e="add">＋ prostriedok</button></div>
          <p class="nn">${t.pc && t.pc.length ? `Detail má ${t.pc.length} kusov s presnou polohou v 3D (verzia ${t.ver || 1}).` : 'Kusy zatiaľ bez presnej polohy – program ich rozloží sám. Presne: polož spoj v modelári, „Upraviť kusy“, uprav a ulož späť.'} Symbol sa odvodí sám z toho, čo detail spája, čím a kde leží; nastav len to, čo chceš inak.</p>
          <div class="row"><button class="pri" data-e="save">Uložiť</button><button data-e="cancel">Zrušiť</button>${t._old && isSeedType(t.id) && Lb.ty[t.id].own ? '<button data-e="reset">Pôvodné z katalógu</button>' : ''}${t._old ? '<button data-e="del" class="dg">Zmazať typ</button>' : ''}</div></div>`; }
      else h += `<div class="row"><button class="pri" data-db="newty">＋ Nový typ spoja</button><span class="nn">Klik na typ = upraviť. Zmena platí pre všetky zákazky.</span></div><table class="vzk-tab"><thead><tr><th>Kód</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>` +
        CATS.flatMap(([ck, cn]) => { const L2 = T.filter(t => catOf(t) === ck); return L2.length ? [`<tr class="cath"><td colspan="5">${esc(cn)} <span>${L2.length}</span></td></tr>`].concat(L2.map(t => `<tr data-dbty="${esc(t.id)}" class="ck"><td><b>${esc(t.id)}</b>${t.own ? ' <i class="own">upravené</i>' : ''}</td><td>${symIcoT(t, 22)}</td><td>${esc(t.sk || '')}</td><td>${esc(KD[t.kd] || '')}</td><td>${esc(t.it.map(q => q.n + '× ' + ((Lb.pr[q.pr] || {}).sk || q.pr)).join(' + '))}${t.pc && t.pc.length ? ' <i class="own">3D v' + (t.ver || 1) + '</i>' : ''}</td></tr>`)) : []; }).join('') + '</tbody></table>'; }
    else {
      if (DBE) { const p = DBE; h += `<div class="ed"><div class="row"><label class="w">Názov SK <input data-e="sk" value="${esc(p.sk || '')}"></label><label class="w">Názov HU <input data-e="hu" value="${esc(p.hu || '')}"></label></div>
          ${(() => { const D = pieceSvg(p), ex = isKPL4(p) || p.pbk, im = pieceImg(p, lib(), 300, 210); return `<div class="pcard"><div class="pci">${im ? `<img src="${im}" alt="">` : ''}</div><div class="pcd">${D.svg}</div><table class="pct">${D.rows.map(([a, b]) => `<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join('')}<tr><td>Výrobca</td><td><b>${esc(prVyr(p) || 'všeobecný')}</b>${ex ? ' · presný model' : ''}</td></tr></table></div>`; })()}
          <div class="row"><label>Výrobca <input data-e="vyr" value="${esc(p.vyr || '')}" placeholder="prázdne = všeobecný" size="10"></label><label>Typ výrobcu <input data-e="typ" value="${esc(p.typ || '')}" size="12"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${PR_GROUPS.map(([g, n]) => `<option value="${g}"${p.g === g ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>Tvar <select data-e="k">${PR_KINDS.map(([k, n]) => `<option value="${k}"${p.k === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
          ${['d', 'l', 'a', 'b', 'w', 'h', 't'].map(k => `<label>${({d: 'Ø d', l: 'dĺžka l', a: 'rameno a', b: 'rameno b', w: 'šírka w', h: 'výška h', t: 'hrúbka t'})[k]} <input data-e="${k}" data-live value="${p[k] != null ? Math.round(+p[k] * 100) / 100 : ''}" size="4"${isKPL4(p) || p.pbk ? ' disabled title="presný model výrobcu – rozmery podľa výkresu výrobcu"' : ''}></label>`).join('')}</div>
          <div class="row"><label class="w">Položka v sklade firmy <select data-e="skc"><option value="">${(() => { const a = skOf(Object.assign({}, p, {skc: ''})); return a ? 'automaticky: ' + esc(a.c + ' · ' + a.n) : '— nespárované —'; })()}</option>${(sklad().items || []).slice().sort((a, b) => String(a.cat).localeCompare(b.cat) || String(a.n).localeCompare(b.n, 'sk', {numeric: true})).map(x => `<option value="${esc(x.c)}"${p.skc === x.c ? ' selected' : ''}>${esc(x.c + ' · ' + x.n)}</option>`).join('')}</select></label></div>
          <div class="row"><button class="pri" data-e="save">Uložiť</button><button data-e="cancel">Zrušiť</button>${p._old ? '<button data-e="del" class="dg">Zmazať</button>' : ''}</div></div>`; }
      else h += `<div class="row"><button class="pri" data-db="newpr">＋ Nový prostriedok</button><span class="nn">Rozmery v mm – podľa nich sa kus kreslí v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>Názov</th><th>Názov HU</th><th>Tvar</th><th>Rozmery</th><th>Sklad</th></tr></thead><tbody>` +
        [['Podľa výrobcu', PR.filter(p => prVyr(p))], ['Všeobecné (vlastné)', PR.filter(p => !prVyr(p))]].filter(x => x[1].length).map(([nm2, L2]) => `<tr class="cath"><td colspan="6">${nm2} <span>${L2.length}</span></td></tr>` + L2.map(p => `<tr data-dbpr="${esc(p.id)}" class="ck"><td>${esc((PR_GROUPS.find(x => x[0] === p.g) || [0, p.g])[1])}</td><td>${pieceThumb(p, Lb)}${esc(p.sk)}${prVyr(p) ? ` <i class="own">${esc(prVyr(p))}</i>` : ''}${p.own ? ' <i class="own">upravené</i>' : ''}</td><td>${esc(p.hu || '')}</td><td>${esc((PR_KINDS.find(x => x[0] === p.k) || [0, p.k])[1])}</td><td>${['d', 'l', 'a', 'b', 'w', 'h', 't'].filter(k => p[k] != null).map(k => k + ' ' + (Math.round(+p[k] * 10) / 10).toLocaleString('sk-SK')).join(', ')}</td><td>${(() => { const x = skOf(p); return x ? `<span class="skok">${esc(x.c)}</span>` : '<span class="skno">nespárované</span>'; })()}</td></tr>`).join('')).join('') + '</tbody></table>'; }
    ov.innerHTML = h + '</div></div>'; bind(); };
  const val = (k) => { const e = ov.querySelector(`[data-e="${k}"]`); return e ? e.value : undefined; };
  const bind = () => {
    ov.querySelector('[data-db="x"]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    ov.querySelectorAll('[data-dbt]').forEach(b => b.onclick = () => { DBT = b.dataset.dbt; DBE = null; draw(); });
    ov.querySelectorAll('[data-symset]').forEach(b => b.onclick = () => { setSymSet(b.dataset.symset); draw(); });
    const nt = ov.querySelector('[data-db="newty"]'); if (nt) nt.onclick = () => { const Lb = lib(); let n = 1; while (Lb.ty['I' + String(n).padStart(2, '0')]) n++; DBE = {id: 'I' + String(n).padStart(2, '0'), g: 'I', kd: '*', sk: '', it: [{pr: 'THT8-120', n: 2}]}; draw(); };
    const np = ov.querySelector('[data-db="newpr"]'); if (np) np.onclick = () => { DBE = {id: 'P' + Date.now().toString(36).toUpperCase(), sk: '', hu: '', g: 'sp', k: 'tht', d: 8, l: 120}; draw(); };
    ov.querySelectorAll('[data-dbty]').forEach(r => r.onclick = () => { DBE = Object.assign(JSON.parse(JSON.stringify(lib().ty[r.dataset.dbty])), {_old: true}); draw(); });
    ov.querySelectorAll('[data-dbpr]').forEach(r => r.onclick = () => { DBE = Object.assign(JSON.parse(JSON.stringify(lib().pr[r.dataset.dbpr])), {_old: true}); draw(); });
    if (!DBE) return;
    const pull = () => { if (DBT === 'ty') { ['id', 'g', 'kd', 'sk'].forEach(k => { const v = val(k); if (v != null) DBE[k] = k === 'id' ? v.trim().toUpperCase() : v; }); { const sy = {}; ov.querySelectorAll('[data-sy]').forEach(x => { if (x.value) sy[x.dataset.sy] = x.value; }); if (ov.querySelector('[data-sy]')) { if (Object.keys(sy).length) DBE.sym = sy; else delete DBE.sym; } }
        { const sb = val('sub'); if (sb != null) { if (sb) DBE.sub = sb; else delete DBE.sub; } const c = val('cat'); if (c != null) DBE.cat = c; const h = val('ht'); if (h != null) { if (h) DBE.ht = h; else delete DBE.ht; } const w = ov.querySelector('[data-e="wd"]'); if (w) { if (w.checked) DBE.wd = 1; else delete DBE.wd; } }
        ov.querySelectorAll('[data-ei]').forEach(e => { const q = DBE.it[+e.dataset.ei]; if (!q) return; q[e.dataset.k] = e.dataset.k === 'n' ? Math.max(0, Math.round(+String(e.value).replace(',', '.') || 0)) : e.value; }); }
      else { ['sk', 'hu', 'g', 'k'].forEach(k => { DBE[k] = val(k); }); ['vyr', 'typ'].forEach(k => { const v = (val(k) || '').trim(); if (v) DBE[k] = v; else delete DBE[k]; }); { const v = val('skc'); if (v) DBE.skc = v; else delete DBE.skc; } ['d', 'l', 'a', 'b', 'w', 'h', 't'].forEach(k => { const v = String(val(k) || '').replace(',', '.').trim(); if (v === '') delete DBE[k]; else DBE[k] = +v; }); } };
    const on = (k, f) => { const e = ov.querySelector(`[data-e="${k}"]`); if (e) e.onclick = f; };
    on('cancel', () => { DBE = null; draw(); });
    ov.querySelectorAll('[data-live], [data-e="k"]').forEach(e => e.onchange = () => { pull(); draw(); });      // náhľad obrázka a výkresu sa prekreslí hneď
    ov.querySelectorAll('[data-sy],[data-e="ht"],[data-e="wd"],[data-e="kd"]').forEach(x => x.onchange = () => { pull(); draw(); });
    on('add', () => { pull(); DBE.it.push({pr: 'THT8-120', n: 1}); draw(); });
    ov.querySelectorAll('[data-eidel]').forEach(b => b.onclick = () => { pull(); DBE.it.splice(+b.dataset.eidel, 1); draw(); });
    on('save', () => { pull(); if (DBT === 'ty') { if (!DBE.id) return; const t = Object.assign({}, DBE); delete t._old; t.it = t.it.filter(q => q.pr && q.n > 0); saveType(t); } else { if (!DBE.sk) return; const p = Object.assign({}, DBE); delete p._old; savePr(p); } DBE = null; draw(); });
    on('del', () => { if (DBT === 'ty') delType(DBE.id); else delPr(DBE.id); DBE = null; draw(); });
    on('reset', () => { resetType(DBE.id); DBE = null; draw(); });
  };
  draw();
}
if (typeof window !== 'undefined') window.__vzkStd = {autoApply: (l, r, m) => autoApply(l, r, m), getRules: () => getRules(), kind: c => kindKey(c), rule: k => ruleOf(getRules(), k), rkName: k => RK_SHORT[k] || k, saveRules: r => saveRules(r), center: (t, c, dp) => { const ty = lib().ty[t]; return ty ? typeCenter(ty, cOf({dp}, c), lib()) : null; }};      /* stred detailu tak, ako sa kreslí v 3D (2D A: kotva v strede poľa, 8. 12.) */
