// ================================================================== VÄZNÍK – zákazka z exportu Pamir (.ifc + .dxf + .json)
// Program robí len: načítanie 3 podkladov → 2D pôdorys so symbolmi (pravidlá 2D) → Výkres A3 → 3D náhľad → Spojovací (Sklad, Montáž).
// Staré časti (.pmr, MXF, výrobné PDF, statika, výkres väzníka, kontrola, výstupy) sú v vaznik-src/archiv/ – len na čítanie, nie sú súčasťou programu.
import {preOf, grpHid} from './skupiny.js';
import * as THREE from 'three';



import {createNav} from './nav3d.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {toWorld} from '../apps/vazniky/geom3d.js';
import {solidGeo, solidEdges, plateGeoW, plateGeoT, chimneysOf} from '../apps/vazniky/layer3d.js';
import {BR_KINDS, braceKind, braceAxes, braceHits} from './zavetrenie.js';
import {contacts, platesOf, zavApply, POME, lowBlocked} from './spoje.js';
import {navrh2d, whoEnds} from './navrh2d.js';
import {pomSpoj, stenyRohy, stenySev} from './steny2d.js';
import {objAt, objInfo, stenyObj, vaznikyObj, polyD, segDist} from './objekty.js';
import {EMPTY_D, drwMerge, drwTool, roofEdges, impWalls, impCheck} from './kreslenie.js';
import {natFromIfc, natSet, natPack, natUnpack, natSpan, natRoof} from './natyp.js';
import {SPS, spView, spInit, spLoad, spLayer3d, spPalette, thumbOf, spSaveStat, spUndo, spRedo} from './spui.js';
import {lib as spLib} from './spkat.js';
import {call} from '../tectum/api.js';
import {dxfDecode} from './dxf2d.js';

import {pfxDialog} from './predpony.js';
import {wheelKind} from './wheel.js';
import {diskOk, diskInfo, diskPick, diskClear, diskDir, diskJobs, diskFind, diskBuf} from './disk.js';
import {diagInit, diagKey, diagChanged, diagSrc} from './diag.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
const LS = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* nič */ } };


// stav karty (ostáva pri prepínaní kariet; dáta zákazky sa nemenia)
const PAR = (() => { try { return window.VZHOST || null; } catch (e) { return null; } })();      /* 12. 12.: samostatný Väzník – zákazky, rola, predpony zo servera (tectum/host.js), nie z Tectumu */
const ROLE = (() => { try { return PAR && PAR.vazRole ? PAR.vazRole() : 'pro'; } catch (e) { return 'view'; } })();
const VZ = {top: LS('lnsm_vzk_top') === '1', work: ROLE === 'pro',      /* projektant vždy v pracovnom režime – prepínač Prehliadač zrušený (3. 12. používateľ: „prehliadač daj preč, nech iba pracovný priestor“) */  pick: false, zk: LS('lnsm_vzk'), busy: false, msg: '', find: null, used: {}, R: null, sel: null, view: '3d',      /* po načítaní vždy Spoje (1. 12.) */ err: '', brOn: (() => { try { return JSON.parse(LS('lnsm_vzk_br') || '{}') || {}; } catch (e) { return {}; } })()};
SPS.on = true;      /* režim Strecha zrušený – 3D je vždy Spoje */
// druh zavetrenia (raz na načítanú strechu)
const BKC = new WeakMap(), brKind = (R, q) => { if (!BKC.has(q)) BKC.set(q, braceKind(R, q)); return BKC.get(q); };
let HOST = null, V3 = null;

async function api(body, bin) {
  const r = await call('/vaz', {method: 'POST', body: JSON.stringify(body)});
  if (bin && r.ok && (r.headers.get('Content-Type') || '').startsWith('application/octet-stream')) return r.arrayBuffer();
  const d = await r.json().catch(() => ({error: 'neplatná odpoveď servera (' + r.status + ')'}));
  if (d.error) throw Object.assign(new Error(d.error), {st: r.status}); return d;
}
async function devUp(zk, L) { for (const f of L.filter(Boolean)) { try { const key = 'lnsm_devup|' + zk + '|' + f.rel; if (LS(key) === String(f.t || '')) continue; const u8 = new Uint8Array(await fileBuf(f.p)); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    await api({op: 'dev_put', zk, rel: f.rel, data: btoa(s)}); LSset(key, String(f.t || '')); } catch (e) { console.warn('kópia podkladov na server', f && f.rel, e); } } }
const fileBuf = p => p && typeof p === 'object' && p.getFile ? diskBuf(p) : api({op: 'file', p, id: ((VZ.find && VZ.find.files || []).find(f => f.p === p) || {}).id}, true);      /* 4. 12.: aj podľa ID súboru v OneDrive */      /* p = handle súboru z vlastného priečinka projektov */
spInit(b => api(b));

// ------------------------------------------------------------------ výber súborov zákazky
/* 11. 12. používateľ: „načítavame už iba 3 podklady“ – export Pamiru: <ZK>.ifc (3D), <ZK>*.dxf (pôdorys so zavetrením), <ZK>.json (prierezy, druhy prútov, steny).
   Starý postup (.pmr, MXF, výrobné PDF, TrussList, výkres krovu, materiál, uložená kópia modelu) je v archiv/ – v programe nie je. */
function pickJob(F, zk) { const fs = F.files || [], newest = A => A.slice().sort((a, b) => b.t - a.t)[0] || null, nm = f => f.rel.split('/').pop().normalize('NFC').toUpperCase(), dir = f => f.rel.split('/').slice(0, -1).join('/'), mine = (f, ext) => nm(f).startsWith(zk) && nm(f).endsWith(ext);
  const I = fs.filter(f => mine(f, '.IFC')), ifc = newest(I.filter(f => nm(f) === zk + '.IFC')) || newest(I); if (!ifc) return {};
  const here = f => dir(f) === dir(ifc), D = fs.filter(f => mine(f, '.DXF') && !/(^|\/)laser\//i.test(f.rel)), J = fs.filter(f => mine(f, '.JSON')), B = fs.filter(f => mine(f, '.BVX'));
  return {ifc, pd: newest(D.filter(f => here(f) && nm(f) === zk + '.DXF')) || newest(D.filter(here)) || newest(D), pj: newest(J.filter(f => here(f) && nm(f) === zk + '.JSON')) || newest(J), bvx: newest(B.filter(f => here(f) && nm(f) === zk + '.BVX')) || newest(B)}; }      /* 12. 12.: .BVX (súbor pre pílu) – nepovinný, na kontrolu reziva */

// šírky prvkov v pôdoryse z exportu Pamiru (JSON): {P1: 140, GL1: 120} – hrúbka prierezu (prvé číslo „140 x 240“) pásu prvku (4. 12.: P a G s hrúbkami)
function loadsOf(J) { try { let G = null; (J && J.ProjectData || []).forEach(t => { if (!G && t.GeneralData) G = t.GeneralData[0]; }); if (!G) return null; const n = k => { const v = parseFloat(G[k]); return isFinite(v) ? v : null; };
  return {roof: n('DEAD_LOAD_ROOF'), ceil: n('DEAD_LOAD_CEILING'), snow: n('SNOW_LOAD'), wind: n('WIND_LOAD'), sz: G.SNOW_ZONE || '', wz: G.WIND_ZONE || ''}; } catch (e) { return null; } }      /* zaťaženia z exportu Pamiru, N/m² */
function pamirWidths(J) { const out = {}; try { (J.ProjectData || []).forEach(t => (t.TIMBER_TABLE || []).forEach(r => { const f = String(r.FRAME || '').toUpperCase(), w = +r.THICKNESS || 0; if (!f || !w) return;
  const pas = /pás|chord/i.test(r.TYPE || ''); if (!out[f] || (pas && !out[f].pas) || (pas === out[f].pas && w > out[f].w)) out[f] = {w, pas}; })); } catch (e) { /* nič */ }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.w])); }
// hlavička z názvu priečinka (25ZK046_SK_BD_Margaréta-Bajč → „BD Margaréta“ · „Bajč“)
function jobTitle(F) { const parts = String(F.name || '').split('_'), rest = parts.slice(3).join(' ').trim(), i = rest.lastIndexOf('-'), nm = (parts[2] ? parts[2] + ' ' : '') + (i > 0 ? rest.slice(0, i) : rest), place = i > 0 ? rest.slice(i + 1) : '';
  return {name: nm.trim(), place: place.trim()}; }
// priebeh načítania – kroky s vlastným stavom (čaká / beží / hotovo / preskočené / chyba) a celkové percentá
const STEPS = [['find', 'Hľadám zákazku'], ['ifc', '3D model (.ifc)'], ['pd', 'Pôdorys (.dxf)'], ['build', 'Stavba modelu a kontrola pomúrnice'], ['sp', 'Spoje zákazky'], ['3d', 'Príprava 3D']];
function stepsInit() { VZ.steps = STEPS.map(([k, n]) => ({k, n, st: 'wait', t: '', f: 0})); VZ.t0 = Date.now(); VZ.pT = 0; }
/* 14. 12. používateľ: čiara načítania plynulo, bez skokov a zastavení – dĺžka každého kroku podľa toho, ako dlho trval naposledy (pamätá sa v prehliadači);
   čiara sa hýbe animáciou mimo hlavného výpočtu (transform), takže ide plynulo aj počas ťažkých krokov (stavba modelu, 3D) */
const LD0 = {find: 500, ifc: 2000, pd: 600, build: 2000, sp: 1200, '3d': 2500};
const ldMs = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('lnsm_ld') || '{}') || {}; } catch (e) { o = {}; } return Object.assign({}, LD0, o); };
function ldSave() { const M = ldMs(), S = VZ.steps || []; S.forEach(s => { if (s.ms > 0) M[s.k] = Math.round(M[s.k] * 0.4 + s.ms * 0.6); }); try { localStorage.setItem('lnsm_ld', JSON.stringify(M)); } catch (e) { /* nič */ } }
function curP() { const el = HOST && HOST.querySelector('.vp2 .vpf'); if (!el) return VZ.pT || 0; const m = getComputedStyle(el).transform; const a = m && m.startsWith('matrix(') ? parseFloat(m.slice(7)) : NaN; return isFinite(a) ? a : VZ.pT || 0; }
function progTo(el, f, ms) { if (!el) return; void el.offsetWidth;      /* nový prvok: najprv zobraziť východzí stav, potom animovať */ el.style.transition = ms ? `transform ${ms}ms cubic-bezier(.25,.6,.45,1)` : 'none'; el.style.transform = `scaleX(${Math.max(0, Math.min(1, f)).toFixed(4)})`; }
function step(k, st, t, f) { const s = (VZ.steps || []).find(x => x.k === k); if (!s) return; if (st === 'run' && s.st !== 'run') s.t0 = performance.now(); if ((st === 'ok' || st === 'skip') && s.t0) s.ms = performance.now() - s.t0; if (st) s.st = st; if (t != null) s.t = t; s.f = f != null ? f : st === 'ok' || st === 'skip' ? 1 : s.f; prog(); }

function progHtml() { const S = VZ.steps || []; VZ.pT = curP(); setTimeout(progAnim, 30);      /* prekreslenie: čiara pokračuje z miesta, kde bola */      /* LNholz (3. 12.): číslo zákazky, tenká vínová čiara, pod ňou práve bežiaci krok – bez zelených bodiek */
  return `${pickBg()}<div class="vzk-prog vp2"><span class="vpz">${esc(VZ.zk)}</span><div class="vpb"><i class="vpf" style="width:100%;transform-origin:0 50%;transform:scaleX(${(VZ.pT || 0).toFixed(4)})"></i>${S.map((s, k) => `<i class="vpd ${s.st}"></i>`).join('')}</div><span class="vpt">${esc(stepLab())}</span></div>`; }
function stepLab() { const S = VZ.steps || [], r = S.find(x => x.st === 'run') || S.find(x => x.st === 'wait'); return r ? r.n : 'Hotovo'; }
function prog() { const el = HOST && HOST.querySelector('.vzk-prog'); if (!el) return; const S = VZ.steps || [], dots = el.querySelectorAll('.vpd');      /* plynulé načítanie: prvky sa neprekresľujú, čiara sa dopĺňa plynulo (používateľ 30. 11.) */
  if (dots.length !== S.length) { const w = el.closest('.ws-empty'); if (w) w.innerHTML = progHtml(); progAnim(); return; } dots.forEach((d, k) => { d.className = 'vpd ' + S[k].st; }); const t = el.querySelector('.vpt'); if (t) t.textContent = stepLab(); progAnim(); }
function progAnim() { const el = HOST && HOST.querySelector('.vp2 .vpf'), S = VZ.steps || []; if (!el || !S.length) return; const M = ldMs(), W = S.map(s => s.st === 'skip' ? 0 : M[s.k] || 500), tot = W.reduce((a, b) => a + b, 0) || 1;
  const ri = S.findIndex(x => x.st === 'run'), end = k => W.slice(0, k + 1).reduce((a, b) => a + b, 0) / tot;
  if (ri < 0) { const all = S.every(x => x.st !== 'wait' && x.st !== 'run'); const f = all ? 1 : end(S.findIndex(x => x.st === 'wait') - 1); if (f > VZ.pT) { VZ.pT = f; progTo(el, f, 250); } return; }
  const f = end(ri) - (W[ri] / tot) * 0.04, left = Math.max(300, (W[ri] || 500) * 1.15 - (performance.now() - (S[ri].t0 || performance.now())));      /* do konca kroku, trochu pred jeho koncom – spomalí, nezastaví */
  if (f > VZ.pT + 1e-4) { VZ.pT = f; progTo(el, f, left); } }
/* latky zavetrenia v pôdoryse → 2D ich čiary presunie do hladiny Zavetrenie (11. 12.) */
function zavSeg() { const B = VZ.R && VZ.R.pmr && VZ.R.pmr.layout && VZ.R.pmr.layout.braces; if (!VZ.pd || !B || !B.length) return; const col = q => { try { const K = BR_KINDS.find(x => x.k === brKind(VZ.R, q)); return K ? K.css : '#2F6FD0'; } catch (e) { return '#2F6FD0'; } }, Q = B.filter(q => q.a && q.b && !q.del);
  VZ.pd.zav = {seg: Q.map(q => [q.a.slice(0, 2), q.b.slice(0, 2)]), col: Q.map(col), names: [...new Set(B.map(q => q.n).filter(Boolean))], ncol: Object.fromEntries(Q.filter(q => q.n).map(q => [q.n, col(q)]))}; }      /* farba = druh zavetrenia ako v 3D */
/* 15. 12. používateľ: „začať čistý nový projekt bez toho, aby som musel načítavať väzníky“ – projekt bez podkladov Pamiru; zoznam v prehliadači, na serveri SP.newp (iné zariadenie ho otvorí tiež) */
function newpAll() { try { return JSON.parse(localStorage.getItem('lnsm_newp') || '{}') || {}; } catch (e) { return {}; } }
function newpAdd(zk, name) { const A = newpAll(); A[zk] = {name, t: Date.now()}; try { localStorage.setItem('lnsm_newp', JSON.stringify(A)); } catch (e) { /* nič */ } }
async function newpSrv(zk) { try { await spLoad(zk); return !!(SPS.SP && SPS.SP.newp); } catch (e) { return false; } }
async function newpOpen(zk) { const NP = newpAll()[zk] || {}; ['find', 'ifc', 'pd'].forEach(k => step(k, 'skip', 'nový projekt – bez podkladov'));
  step('build', 'run'); const {buildRoofIfc} = await import('./ifcroof.js');
  Object.assign(VZ, {find: null, used: {}, pjson: null, bvx: null, pd: null, load: null}); VZ.R = buildRoofIfc(EMPTY_D(), null, {name: NP.name || ''}); VZ.R.newp = true; VZ.R._bld = buildRoofIfc; step('build', 'ok', 'prázdny projekt');
  step('sp', 'run'); await spLoad(zk); if (VZ.zk !== zk) return; const SP = SPS.SP; if (!SP.newp) { SP.newp = {name: NP.name || '', t: NP.t || Date.now()}; spSaveStat(); } else if (!NP.t) newpAdd(zk, SP.newp.name || '');
  VZ.R.meta.TextValue0 = SP.newp.name || ''; VZ.R.wcor = SP.wcor; drwMerge(VZ.R, SP.drw, buildRoofIfc); SPS.z2d = null; step('sp', 'ok');
  Object.assign(SPS, {ana: true, anaZoff: true, anaN: false, anaSPoff: true, anaL: false});      /* 3D = vždy statický priestor (ako po prepnutí na väzník) */
  Object.assign(VZ, {warn: [], sel: null, view: '3d', pn: null, pick: false, busy: false}); draw(); }
/* 19. 12. používateľ: „nech z toho vzniknú moje prvky… a od toho momentu nech je .dxf, ifc aj všetko ostatné zbytočné“ (NATIV.md):
   zákazka s SP.nat = model len z prvkov appky (SP.drw) + typy väzníkov (vt_load); podklady sa nečítajú. */
const PJ_KEEP = ['GeneralData', 'FRAMES_TABLE', 'TIMBER_TABLE', 'CONNECTORS_TABLE', 'WALLS_TABLE', 'ROOFING_DATA_TABLE', 'SURFACES_TABLE', 'BRACING_TABLE'];
const pjSmall = pj => pj && pj.ProjectData ? {ProjectData: pj.ProjectData.map(t => Object.fromEntries(Object.entries(t).filter(([k]) => PJ_KEEP.includes(k)))).filter(t => Object.keys(t).length)} : null;
function natBuildR(NV, buildRoofIfc) { natSet(NV.typy); Object.assign(VZ, {find: null, used: {}, pjson: NV.pj || null, bvx: null, pd: null});
  const D0 = Object.assign(EMPTY_D(), {braces: NV.braces || [], supports: NV.supports || [], loose: NV.loose || [], proj: NV.proj || '', site: NV.site || '', app: NV.app || ''});
  VZ.R = buildRoofIfc(D0, NV.pj || null, {name: NV.name || '', place: NV.place || ''}); VZ.R._bld = buildRoofIfc; VZ.R._pj = NV.pj || null; VZ.R.nat = 1; return VZ.R; }
async function natConvert(zk, D, buildRoofIfc) { const SP = SPS.SP, R = VZ.R, r4 = v => Math.round(v * 1e4) / 1e4;
  const N = natFromIfc(D), keep = (SP.drw || []).filter(d => d.imp == null && !d.itr), lv = (SP.lvl && SP.lvl[0] && SP.lvl[0].id) || 1; let id = Math.max(0, ...keep.map(d => +d.id || 0));
  const WS = (R.pmr && R.pmr.layout && R.pmr.layout.walls) || [], W = impWalls(WS, chimneysOf(WS), id, true); W.forEach(d => { d.lv = lv; id = Math.max(id, d.id); });
  const RF0 = [], TR = N.inst.map(it => { const T = N.typy[it.tid], L = natSpan(T), A = it.M.o.map(r4); return {id: ++id, itr: 1, tid: it.tid, mark: it.mark, A, B: [r4(A[0] + it.M.x[0] * L), r4(A[1] + it.M.x[1] * L), A[2]], lv}; });
  const RFn = natRoof(D); if (RFn) RF0.push({id: ++id, roof: 1, P: RFn.P, F3: RFn.F3, lv});      /* strecha appky s rovinami ako z Pamiru */
  const NV = {v: 1, typy: N.typy, pj: pjSmall(VZ.pjson), braces: D.braces || [], supports: D.supports || [], loose: D.loose || [], proj: D.proj || '', site: D.site || '', app: D.app || '', name: (R.meta && R.meta.TextValue0) || '', place: (R.meta && R.meta.TextValue1) || '', at: new Date().toISOString()};
  const r = await api({op: 'vt_save', zk, z: await natPack(NV)}); if (!r || !r.ok) throw new Error('Typy prvkov sa nepodarilo uložiť' + (r && r.msg ? ': ' + r.msg : ''));
  SP.drw = keep.concat(W, RF0, TR); SP.nat = 1; ['impW', 'impWi', 'sup', 'chk', 'memb', 'pom'].forEach(k => { delete SP[k]; }); SP.list = []; POME.m = {}; SPS.forceEmpty = true; spSaveStat();      /* používateľ: ručné úpravy spojov a statiky na prvkoch z importu sa strácajú – spoje sa spravia nanovo zo symbolov 2D */
  return natBuildR(NV, buildRoofIfc); }
export async function vzkLoad(zk) {
  zk = String(zk || '').replace(/\s+/g, '').toUpperCase(); if (!zk || VZ.busy) return;
  Object.assign(VZ, {zk, busy: true, pDisp: 0, err: '', msg: '', sel: null, find: null, used: {}, R: null, pd: null}); stepsInit(); LSset('lnsm_vzk', zk); draw();
  const warn = [];
  try {
    if (newpAll()[zk]) { await newpOpen(zk); return; }
    let NV = null, Dimp = null, BRI = null; try { await spLoad(zk); if (SPS.SP && SPS.SP.nat) { const r = await api({op: 'vt_load', zk}); if (r && r.data) NV = await natUnpack(r.data); else throw new Error('Typy prvkov zákazky (väzníky) sa nenašli na serveri.'); } } catch (e) { if (SPS.SP && SPS.SP.nat) throw e; console.warn('prvky appky', e); }      /* zákazka premenená na prvky appky – podklady netreba */
    if (NV) { ['find', 'ifc', 'pd'].forEach(k => step(k, 'skip', 'prvky appky – podklady netreba')); step('build', 'run'); await new Promise(r => setTimeout(r, 50)); const {buildRoofIfc} = await import('./ifcroof.js'); BRI = buildRoofIfc; natBuildR(NV, buildRoofIfc); step('build', 'ok', Object.keys(NV.typy || {}).length + ' typov väzníkov · prvky appky'); }
    else {
    /* 11. 12.: nastavený vlastný priečinok projektov má vždy prednosť – aj pri automatickom otvorení poslednej zákazky; bez povolenia sa nepadá na server, ale požiada o prístup */
    if (!VZ.dk || VZ.dk.src === undefined) { try { VZ.dk = Object.assign(VZ.dk || {}, {src: await diskInfo('src')}); } catch (e) { /* nič */ } }
    VZ.dkAsk = false; if (VZ.dk && VZ.dk.src && VZ.dk.src.perm !== 'granted') { let ok = null; try { ok = await diskDir('src', true); } catch (e) { ok = null; } if (!ok) { VZ.dkAsk = true; throw new Error('Priečinok projektov (' + VZ.dk.src.name + ') treba po spustení prehliadača povoliť.'); } VZ.dk.src.perm = 'granted'; }
    step('find', 'run', VZ.dk && VZ.dk.src ? 'môj priečinok projektov' : ''); const F = VZ.dk && VZ.dk.src ? await diskFind(zk) : await api({op: 'find', zk}); if (!F.ok) { if (await newpSrv(zk)) { await newpOpen(zk); return; } throw new Error(F.msg || 'Zákazka sa nenašla.'); }
    const U = pickJob(F, zk); VZ.find = F; VZ.used = U; if (!U.ifc && await newpSrv(zk)) { await newpOpen(zk); return; } if (!U.ifc) throw new Error('V priečinku ' + F.name + ' chýba export strechy: ' + zk + '.ifc (+ .dxf a .json). Program načítava len tieto tri podklady.');
    step('find', 'ok', F.name + ' · ' + (F.files || []).length + ' súborov');
    if (VZ.dk && VZ.dk.src && ROLE === 'pro') devUp(zk, [U.ifc, U.pd, U.pj]);      /* 14. 12.: kópia podkladov na server – aby zákazku otvoril aj telefón (len zmenené súbory, na pozadí) */
    VZ.pjson = null; const SRCF = []; if (U.pj) { try { const bj = await fileBuf(U.pj.p); SRCF.push({name: 'e.json', buf: bj}); VZ.pjson = JSON.parse(new TextDecoder().decode(bj)); } catch (e) { console.warn('JSON Pamiru', e); } } else warn.push('Pri ' + U.ifc.rel.split('/').pop() + ' chýba ' + zk + '.json – druhy prútov (pás / výplň) sú odhadom.');
    VZ.bvx = null; if (U.bvx) { try { const {readBvx} = await import('./rezivo.js'); VZ.bvx = Object.assign(readBvx(new TextDecoder().decode(await fileBuf(U.bvx.p))), {name: U.bvx.rel.split('/').pop(), t: U.bvx.t}); } catch (e) { console.warn('BVX', e); } }
    step('ifc', 'run', U.ifc.rel); await new Promise(r => setTimeout(r, 50)); const [{readIfc}, {buildRoofIfc}] = await Promise.all([import('./ifc.js'), import('./ifcroof.js')]); const bI = await fileBuf(U.ifc.p); SRCF.push({name: zk + '.ifc', buf: bI}); const D = readIfc(bI); Dimp = D; BRI = buildRoofIfc; step('ifc', 'ok', U.ifc.rel + ' · ' + D.asm.length + ' kusov');
    if (VZ.zk !== zk) return;
    if (U.pd) { step('pd', 'run', U.pd.rel); try { const bD = await fileBuf(U.pd.p); SRCF.push({name: 'e.dxf', buf: bD}); VZ.pd = {text: dxfDecode(bD), name: U.pd.rel.split('/').pop()}; if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson); step('pd', 'ok', U.pd.rel); } catch (e) { VZ.pd = null; warn.push('Pôdorys DXF: ' + e.message); step('pd', 'err', e.message); } } else step('pd', 'skip', 'nenájdený – ulož aj ' + zk + '.dxf');
    try { diagSrc(zk, SRCF); } catch (e) { /* nič */ }      /* 19. 12.: podklady aj do diagnostiky */
    step('build', 'run'); await new Promise(r => setTimeout(r, 50));      /* čiara sa rozbehne pred ťažkým krokom */ const T = jobTitle(F); VZ.R = buildRoofIfc(D, VZ.pjson, {name: T.name, place: T.place, dxf: VZ.pd && VZ.pd.text}); VZ.R._bld = buildRoofIfc; if (VZ.R.pom && !VZ.R.pom.ok) warn.push(VZ.R.pom.co + ': ' + VZ.R.pom.det);
    try { if (VZ.R.pmr && VZ.R.pmr.layout) VZ.sevN = stenySev(VZ.R.pmr.layout.walls || []); } catch (e) { console.warn('švy stien', e); }      /* 13. 12.: šikmý šev v priamke a drobné odskoky z Pamiru */
    try { if (VZ.R.pmr && VZ.R.pmr.layout) VZ.pomN = pomSpoj(VZ.R.pmr.layout.walls || []); } catch (e) { console.warn("spoje pomúrnic", e); VZ.pomN = String(e && e.stack); }      /* 13. 12.: rohy pomúrnic (L, T, pokos) raz v modeli – 2D aj 3D kreslia tú istú pomúrnicu */
    if (VZ.pd && !VZ.R.stub) VZ.pd.R = VZ.R;      /* 13. 12.: steny a väzníky ako objekty – 2D kreslí z modelu */
    if (VZ.pd && VZ.R.pmr && VZ.R.pmr.layout) VZ.pd.walls = (VZ.R.pmr.layout.walls || []).filter(w => w.poly && w.poly.length >= 3).map(w => ({poly: w.poly, zt: w.zt, typ: w.typ || '', name: w.name || ''}));      /* 13. 12.: obrysy stien pre opravu kresby stien v 2D */
    step('build', 'ok', VZ.R.types.length + ' typov · ' + VZ.R.sol.length + ' ks · ' + VZ.R.pmr.layout.braces.length + ' latiek zavetrenia');
    }
    step('sp', 'run'); await spLoad(zk);
    if (SPS.SP && VZ.R && !VZ.R.nat && !VZ.R.stub && Dimp && !SPS.ro && !SPS.SP.nat && LS('vz_natoff') !== '1') {      /* vz_natoff = len na porovnávacie testy (model z importu) */ step('sp', 'run', 'premena na prvky appky'); await new Promise(r => setTimeout(r, 40)); try { await natConvert(zk, Dimp, BRI); } catch (e) { console.warn('premena na prvky appky', e); warn.push('Premena na prvky appky: ' + e.message); } }      /* 19. 12. používateľ: jednorazová premena (aj starých zákaziek) */
    if (SPS.SP && SPS.SP.drw && SPS.SP.drw.length) { VZ.R.wcor = SPS.SP.wcor; drwMerge(VZ.R, SPS.SP.drw, BRI); }      /* 15. 12.: nakreslené prvky aj v zákazke z Pamiru – rovnaký model */ VZ.pomSt = JSON.stringify(POME.m); try { const m2 = await P2D; if (VZ.R && !VZ.R.stub) { await m2.plan2dReady({zk, dxf: VZ.pd || {text: '', name: '', R: VZ.R, gen: 1}}); SPS.z2d = () => m2.plan2dSyms(); } else SPS.z2d = null; } catch (e) { console.warn('2D symboly', e); SPS.z2d = null; }      /* 13. 12.: spoje v 3D zo symbolov v 2D */ VZ.load = loadsOf(VZ.pjson); if (VZ.R) VZ.R.load = VZ.load;      /* 14. 12.: Segment – krytina pre kotvy */ if (VZ.load && VZ.load.roof != null && SPS.SP) SPS.SP.kryt = VZ.load.roof > 450 ? 't' : 'l';      /* 12. 12. používateľ: krytina z Pamiru (DEAD_LOAD_ROOF) – nad 0,45 kN/m² ťažká → kotvy A01 v každom druhom poli */ try { zavApply(VZ.R); } catch (e) { console.warn('zavetrenie', e); } if (SPS.err) { warn.push(SPS.err); step('sp', 'err', SPS.err); } else step('sp', 'ok', (SPS.SP.list || []).length + ' spojov');
    VZ.warn = warn; VZ.sel = null; VZ.view = 'plan'; VZ.top = true; VZ.pn = null; VZ.pick = false;      /* po načítaní najprv 2D (19. 12.: 2D = model zhora) */
    if (VZ.R && !VZ.R.stub) { step('3d', 'run'); await new Promise(r => setTimeout(r, 40)); if (VZ.zk === zk) pre3dBuild(); if (V3 && !SPS.ana && HOST && HOST._anaSet) { step('3d', 'run', 'statika'); await new Promise(r => setTimeout(r, 40)); try { HOST._anaSet(true); } catch (e) { console.warn('statika', e); } } step('3d', 'ok'); ldSave(); }      /* 19. 12. používateľ: „načítanie stojí, ako keby sa nič nedialo“ – 3D aj statika sa postavia počas kroku Príprava 3D (pri view = '3d' sa pre3dBuild preskočil a všetko sa stavalo až po skrytí načítania) */
    VZ.view = '3d';      /* 14. 12. používateľ: načítanie môže trvať dlhšie – 3D sa postaví ešte počas načítania, 2D sa otvorí, až keď je hotové aj 3D */
  } catch (e) { console.error(e); VZ.err = e.message || String(e); VZ.msg = ''; const s = (VZ.steps || []).find(x => x.st === 'run'); if (s) { s.st = 'err'; s.t = VZ.err; } }
  if (VZ.zk !== zk) return; zavSeg(); VZ.busy = false; draw();
}

// ------------------------------------------------------------------ stránka
export function vzkOpen(page) { HOST = page; draw(); }

const PODS = () => { const U = VZ.used || {}; if (U.ifc) return [[U.ifc, '3D model (.ifc)'], [U.pd, 'Pôdorys (.dxf)'], [U.pj, 'Export strechy (.json)'], [U.bvx, 'Píla (.BVX)']];      /* 11. 12.: export Pamiru – stačia tieto tri */ return [[U.pmr, 'Projekt (.pmr)'], [U.mxf, 'MXF – výroba'], [U.vv, 'Výrobný výkres'], [U.tl, 'TrussList'], [U.vk, 'Výkres krovu' + (U.vk && U.vk.kind && U.vk.kind !== 'výrobný' ? ' (' + U.vk.kind + ')' : '')], [U.v3d, '3D výkres'], [U.mat, 'Materiál .xlsx'], [U.laser && U.laser.length ? U.laser : null, 'Laser DXF' + (U.laser && U.laser.length ? ' (' + U.laser.length + ')' : '')]]; };
/* 12. 12.: podklady v poriadku = .ifc, .dxf, .json načítané a pomúrnica sedí (.BVX je nepovinný) */
const podOk = (U, R) => U.slice(0, 3).every(x => x[0]) && !(R && R.pom && !R.pom.ok) && !VZ.err;
let KB = null; const kBad = () => { if (KB && KB.R === VZ.R && KB.b === VZ.bvx) return KB.n; let n = 0; try { n = KMOD ? KMOD.nBad({R: VZ.R, pjson: VZ.pjson, bvx: VZ.bvx, used: VZ.used}) : 0; } catch (e) { n = 0; } KB = {R: VZ.R, b: VZ.bvx, n}; return n; };
let KMOD = null; import('./kontrola.js').then(m => { KMOD = m; if (VZ.R) draw(); });
function chips() {
  if (!VZ.find) return '';
  return PODS().map(([f, t]) => `<li class="${f ? 'ok' : ''}" title="${esc(f ? (Array.isArray(f) ? f.map(x => x.rel).join('\n') : f.rel) : 'nenájdené')}"><i>${f ? '✓' : '–'}</i>${esc(t)}</li>`).join('');
}
// pracovné prostredie: režimy podľa postupu práce (Strecha → Spoje → Pôdorys / Väzník → Výpis → Kontrola)

/* 11. 12. používateľ: „všetko staré daj preč, nech to nie je súčasťou programu“ – Väzník (výkres), Výpis, Výstupy, Kontrola, Statika, starý loader sú v archiv/ */

const P2D = import('./plan2d.js'); let P2M = null; P2D.then(m => { P2M = m; }).catch(() => {}); const lyLocked = n => { const L = P2M && P2M.plan2dLock ? P2M.plan2dLock() : null; return !!(L && L.has(n)); }; SPS._lyLocked = lyLocked;      /* hladiny zamknuté v 2D platia pre výber všade */      /* 2D sa načíta hneď pri štarte – prepnutie bez čakania */      /* 3. 12. používateľ: „tú statiku zatiaľ vypni“ – kód ostáva, len sa neponúka */
const MAIN = ['spoje', 'plan'];      /* modelový priestor: 2D · 3D (12. 12.: výkres len v Tlači) */
const modeOf = () => VZ.view === '3d' ? 'spoje' : VZ.view;
function syncMode() {
  const root = HOST && HOST.querySelector('.vzk'); if (!root) return; const m = modeOf();
  root.className = root.className.replace(/\bm-\w+/g, '').trim() + ' m-' + m;
  root.querySelectorAll('.ws-ver [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); 
}
/* 14. 12. používateľ: prepínač 2D / 3D sa rozsvieti hneď – najprv sa nakreslí len prepínač, plocha (2D / 3D) sa vymení až v ďalšom obraze */
/* 14. 12. používateľ: prepínač na 3 časti – 2D · 3D · väzník (statika = 3D s analytickým modelom) */
/* 17. 12. používateľ: dvojklik na prvok = rez; v hlavičke za prepínačom „› Rez V1“; prepnutie na 2D / 3D rez ukončí */
let REZ = null; function rezCrumb(nm) { REZ = nm || null; if (!HOST) return; const sg = HOST.querySelector('.ap-seg'); if (!sg) return; let el = sg.nextElementSibling; if (!el || !el.classList.contains('ap-rez')) { el = document.createElement('span'); el.className = 'ap-rez'; sg.after(el); }
  el.innerHTML = REZ ? `<i>›</i><b>Rez ${esc(REZ)}</b>` : ''; el.hidden = !REZ; sg.classList.toggle('rez', !!REZ); if (REZ) sg.querySelectorAll('button').forEach(x => x.classList.remove('on')); else { segMark(VZ.view === '3d' ? 'spoje' : 'plan'); if (VZ._drwAuto) VZ._drwAuto(); } }
function rezEnd() { if (!REZ) return false; try { if (SPS.anaEd && SPS._anaEdEnd) SPS._anaEdEnd(); if (VZ._rezEnd) VZ._rezEnd(); } catch (e) { console.warn('koniec rezu', e); } rezCrumb(null); return true; }
function segMark(m) { if (REZ) return; if (!HOST) return; if (m === 'spoje' && !SPS.ana && HOST._anaSet) HOST._anaSet(true); setTimeout(() => navRefresh(m), 0); HOST.querySelectorAll('.ap-seg [data-m]').forEach(x => x.classList.toggle('on', x.dataset.m === m && !(m === 'spoje' && SPS.ana))); const a = HOST.querySelector('.ap-seg [data-ana]'); if (a) a.classList.toggle('on', m === 'spoje' && !!SPS.ana && !VZ.top); const t2 = HOST.querySelector('.ap-seg [data-top]'); if (t2) t2.classList.toggle('on', m === 'spoje' && !!VZ.top); const vk = HOST.querySelector('.ap-vyk'); if (vk) vk.classList.toggle('on', m === 'plan'); }
let SEGT = 0; function segGo(m) { if (!HOST) return; segMark(m); const n = ++SEGT;
  requestAnimationFrame(() => requestAnimationFrame(() => { if (n === SEGT) setMode(m); })); }
function setMode(m) {
  const R = VZ.R; if (!R) return; if (m === 'strecha') m = 'spoje';
  if (!MAIN.includes(m)) m = 'plan';
  if (m === 'plan') { m = 'spoje'; VZ.top = true; LSset('lnsm_vzk_top', '1'); }      /* 19. 12. používateľ: Výkres zrušený – starý pôdorys sa už neotvára, 2D = model zhora */
  if (m === 'spoje' && VZ.view !== '3d' && fast3d()) { if (V3 && V3.top) V3.top(!!VZ.top); return; }
  if (m === 'spoje') { const was3 = VZ.view === '3d'; if (!was3) { SPS.nosym = true; const sb = HOST && HOST.querySelector('[data-sym2]'); if (sb) sb.classList.remove('on'); }      /* 14. 12. používateľ: pri prepnutí do 3D vždy bez označení detailov (rýchlejšie) – zapnúť sa dajú tlačidlom */ VZ.view = '3d'; VZ.lastMain = m; SPS.on = true; LSset('lnsm_vzk_v', 'spoje');
    if (was3 && V3) { syncMode(); if (VZ.pomSt !== JSON.stringify(POME.m)) { VZ.pomSt = JSON.stringify(POME.m); V3.spL.pomSync(); } V3.spL.rebuild(); V3.palDraw(); V3.sel(VZ.sel); return; } draw(); return; }      /* 13. 12.: pomúrnica upravená v 2D */
  if (VZ.view === '3d' && V3) VZ.rbSig = rbSig();      /* stav spojov pri odchode z 3D */
  if (m === 'plan' && VZ.view === '3d' && fast2d()) return;
  VZ.view = m; LSset('lnsm_vzk_v', m); draw();
}
/* 14. 12. používateľ („prepínanie do 3D stále brzdí“): 2D → 3D bez prekreslenia celej stránky – pripravené 3D sa len vymení s 2D plochou;
   2D sa skryje a zahodí až potom, keď sa nič nedeje (nie v tom istom okamihu) */
/* 14. 12. (meranie u používateľa: prepnutie 2D → 3D = 350 ms v programe, skoro celé prestavba spojov v 3D): spoje v 3D sa prestavia len vtedy, keď sa od posledného 3D niečo zmenilo – symboly v 2D, zoznam spojov, pomúrnica */
const LIBID = new WeakMap(); let LIBN = 0;
function rbSig() { let z = ''; try { z = (SPS.z2d ? SPS.z2d() || [] : []).map(q => (q.key || '') + '|' + (q.n || q.t || '') + '|' + Math.round(q.x || 0) + ',' + Math.round(q.y || 0)).join(';'); } catch (e) { z = String(Math.random()); }
  let li = ''; try { const L = spLib(); li = LIBID.get(L); if (!li) { li = String(++LIBN); LIBID.set(L, li); } } catch (e) { li = String(Math.random()); }      /* knižnica spojov (typy) zmenená = iný objekt */
  return li + '#' + z + '#' + JSON.stringify((SPS.SP && SPS.SP.list) || []) + '#' + !!SPS.nosym + '#' + (SPS.node || '') + '#' + JSON.stringify(POME.m); }
const drwSig = () => JSON.stringify((SPS.SP && SPS.SP.drw) || []);      /* 18. 12. používateľ: „zmena v hociakom prostredí – musia reagovať všetky časti (rez, 3D, 2D)“ – odložený 2D / 3D sa pri zmene modelu kreslí nanovo */
function fast2d() { const R = VZ.R, p2 = VZ.p2; if (!V3 || !V3.box || V3.R !== R || !p2 || !p2.isConnected || VZ.pn || VZ.pick || !HOST || VZ.p2pom !== JSON.stringify(POME.m) || VZ.p2drw !== drwSig()) return false;
  const main = HOST.querySelector('.ws-main'); if (!main || V3.box.parentElement !== main) return false;
  VZ.view = 'plan'; LSset('lnsm_vzk_v', 'plan');
  const h = document.createElement('div'); h.className = 'vz-park'; h.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;display:flex;flex-direction:column'; main.insertBefore(h, main.firstChild); V3.box.removeAttribute('id'); h.appendChild(V3.box);
  p2.id = 'vzk-view'; p2.style.display = ''; p2.style.zIndex = '1'; VZ.p2 = null;
  syncMode(); segMark('plan'); return true; }
function fast3d() { const R = VZ.R; if (!V3 || !V3.box || V3.R !== R || VZ.pn || VZ.pick || !HOST || VZ._3dDirty) return false;
  const main = HOST.querySelector('.ws-main'), cur = main && main.querySelector('#vzk-view'); if (!cur || cur === V3.box) return false;
  VZ.view = '3d'; VZ.lastMain = 'spoje'; SPS.on = true; LSset('lnsm_vzk_v', 'spoje'); SPS.nosym = true;
  const wrap = V3.box.parentElement; cur.style.display = 'none'; cur.style.zIndex = ''; cur.removeAttribute('id'); V3.box.id = 'vzk-view'; main.insertBefore(V3.box, cur); if (wrap && wrap.classList.contains('vz-park') && !wrap.children.length) wrap.remove();
  syncMode(); segMark('spoje'); if (VZ._drwAuto) VZ._drwAuto(); { const sb = HOST.querySelector('[data-sym2]'); if (sb) sb.classList.remove('on'); }
  if (V3.bg) V3.bg(); if (V3.drawNow) V3.drawNow(); if (V3.wake) V3.wake(); V3.need();      /* 19. 12.: pozadie statiky (tmavé) ešte pred prvým obrazom – inak svietilo svetlé pozadie z Výkresu */      /* 19. 12.: obraz hneď po presunutí plátna (bez prázdneho snímku) */ /* 14. 12.: najprv ukázať hotové 3D, obnovu (spoje, paleta) až po prvom obraze – prepnutie je okamžité */
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => { if (VZ.view !== '3d' || !V3) return; upd3d(); if (V3.pretty) { V3.pretty(true); V3.bg(bgCur()); } V3.need(); }, 0)));      /* až keď je 3D aj prepínač 2D / 3D nakreslený */
  VZ.p2 = cur; VZ.p2pom = JSON.stringify(POME.m); VZ.p2drw = drwSig();      /* 14. 12.: 2D sa nezahadzuje – pri návrate sa len odkryje (bez prebliknutia) */
  return true; }
// plocha strechy: roviny z Pamiru (pôdorys) a sklon každej roviny z horných pásov väzníkov, ktoré v nej ležia (medián) → m² v sklone = pôdorys / cos(sklon)
function roofArea(R) {
  if (R._ar !== undefined) return R._ar;
  { const S = []; try { (VZ.pjson && VZ.pjson.ProjectData || []).forEach(t => (t.SURFACES_TABLE || []).forEach(r => { if (+r.AREA > 0 && r.PITCH != null) S.push(r); })); } catch (e) { /* nič */ }      /* 4. 12.: plochy rovín z exportu Pamiru (JSON) – presnejšie ako obrysy v .pmr (tie bývajú zdvojené / prekryté) */
    if (S.length) { const faces = S.map(r => { const d = +r.PITCH || 0; return {a: r.AREA * Math.cos(d * Math.PI / 180), deg: d, s: +r.AREA}; }), D = [...new Set(faces.map(f => Math.round(f.deg * 2) / 2))];
      return (R._ar = {plan: faces.reduce((s, f) => s + f.a, 0), slope: faces.reduce((s, f) => s + f.s, 0), faces, deg: D.length === 1 ? String(D[0]).replace('.', ',') : ''}); } }
  return (R._ar = null);      /* plocha len zo SURFACES_TABLE v .json (starý výpočet z .pmr/MXF v archiv/) */
}
/* 13. 12. používateľ: Nastavenia → Údaje strechy (zaťaženia z dolnej lišty + ďalšie údaje zákazky) – riadky [názov, hodnota, poznámka] po skupinách */
function roofInfo() { const R = VZ.R; if (!R || R.stub) return null; const L = VZ.load || {}, ar = roofArea(R), m = R.meta || {}, f1 = (v, d = 1) => v.toLocaleString('sk-SK', {maximumFractionDigits: d, minimumFractionDigits: d}), kn = v => v == null ? '–' : f1(v / 1000, 2) + ' kN/m²';
  const T = R.types || [], F = Object.values(R.byMark || {}), P = ar && ar.faces.length ? ar.faces.map(f => f.deg).filter(v => v > 0) : F.map(x => x.pitch).filter(v => v > 0), mats = [...new Set(F.map(x => x.mat).filter(Boolean))], WS = (R.pmr && R.pmr.layout && R.pmr.layout.walls) || [];
  let zt = 0; try { zt = Math.max(0, ...vaznikyObj(R).map(v => v.zt)); } catch (e) { zt = 0; }
  const pm = R.pom || {}, pmL = pm.len3 || pm.lenD || pm.lenJ, pmV = pm.vol3 || pm.volD || pm.volJ;
  return [['Zákazka', [['Číslo', m.JobNo || VZ.zk || '–'], ['Miesto', m.TextValue1 || '–']]],
    ['Zaťaženia', [['Vlastná tiaž strechy', kn(L.roof), L.roof == null ? '' : L.roof > 450 ? 'ťažká krytina' : 'ľahká krytina'], ['Podhľad', kn(L.ceil)], ['Sneh', kn(L.snow), L.sz ? 'oblasť ' + L.sz : ''], ['Vietor', kn(L.wind), L.wz ? 'oblasť ' + L.wz : ''], ['Kotvy pomúrnice A01', L.roof > 450 ? 'každé druhé pole' : 'každé pole']]],
    ['Strecha', [['Plocha v pôdoryse', ar ? f1(ar.plan) + ' m²' : '–'], ['Plocha v sklone', ar ? f1(ar.slope) + ' m²' : '–', ar ? ar.faces.length + ' rovín' : ''], ['Sklon', P.length ? (Math.min(...P) === Math.max(...P) ? f1(P[0]) : f1(Math.min(...P)) + ' – ' + f1(Math.max(...P))) + '°' : '–'], ['Výška hrebeňa', zt ? f1(zt / 1000, 2) + ' m' : '–', 'nad vrchom steny']]],
    ['Konštrukcia', [['Väzníky', (R.sol || []).length + ' ks', T.length + ' typov'], ['Rezivo', mats.join(', ') || '–'], ['Steny', WS.length + ''], ['Pomúrnica', pmL ? f1(pmL / 1000, 2) + ' m' : '–', pmV ? f1(pmV / 1e9, 3) + ' m³' : '']]]]; }
window.addEventListener('lnsvz-mode', e => { if (e.detail && e.detail.m) setMode(e.detail.m); });
function roSync() { const ro = !VZ.work; SPS.ro = ro; if (ro) { SPS.P = SPS.T = null; SPS.sel = null; SPS.msel = []; SPS.libOpen = false; if (VZ.view !== '3d') VZ.view = '3d'; SPS.on = true; } }

/* výber zákazky v štýle prihlásenia (2. 12.): tmavé pozadie s jemnými vrstevnicami, karta, tlmená vínová */
let PKBG = ''; function pickBg() { if (!PKBG) { let o = ''; [[260, 220], [1200, 700]].forEach(([cx, cy]) => { for (let k = 0; k < 16; k++) { const p = []; for (let i = 0; i <= 360; i += 4) { const a = i * Math.PI / 180, r = 40 + k * 34 + 18 * Math.sin(a * 3 + k * .45) + 10 * Math.sin(a * 5 - k * .8); p.push((cx + r * Math.cos(a) * 1.3).toFixed(0) + ',' + (cy + r * Math.sin(a) * .85).toFixed(0)); } o += `<polygon points="${p.join(' ')}" stroke-opacity="${k % 5 ? .028 : .05}"/>`; } }); PKBG = `<div class="vz-pkbg" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">${o}</g></svg></div>`; } return PKBG; }
/* umiestnenia (2. 12.): vlastný priečinok projektov a výstupov na tomto počítači */
async function dkRefresh(ask) { const src = await diskInfo('src'), out = await diskInfo('out'); let jobs = null; if (src && (src.perm === 'granted' || ask)) { try { jobs = await diskJobs(ask); } catch (e) { console.warn('disk', e); } }
  VZ.dk = {src, out, jobs}; if (VZ.pick || !VZ.R) draw(); }
function dkHtml() { const D = VZ.dk || {}, row = (k, lab, sub) => { const x = D[k]; return `<div class="vz-dkr"><span class="vz-dki"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg></span><span class="vz-dkt"><b>${lab}</b><small>${x ? esc(x.name) + (x.perm === 'granted' ? '' : ' · treba potvrdiť prístup') : sub}</small></span>${x ? `<button data-dkp="${k}">Zmeniť</button><button class="vz-dkx" data-dkx="${k}" title="zrušiť" aria-label="zrušiť">×</button>` : `<button data-dkp="${k}">Vybrať priečinok</button>`}</div>`; };
  if (!diskOk()) return '<p class="vz-dkn">Vlastné priečinky projektov a výstupov fungujú v Chrome alebo Edge na počítači.</p>';
  return `<details class="vz-dk"${D.open ? ' open' : ''}><summary>Umiestnenia na tomto počítači</summary>${row('src', 'Projekty', 'nenastavené – zákazky sa berú zo servera')}${row('out', 'Výstupy', 'nenastavené')}<p class="vz-dkn">Priečinky ostávajú len v tomto prehliadači – na server sa nič neposiela. Z projektov sa len číta.</p></details>`; }
/* inštalácia appky LNholz (3. 12., používateľ): tlačidlo pri projektoch – nainštalovaná = nič sa nestane, inak nainštaluje (alebo krátky návod) */
const instApi = () => { try { return window.parent !== window && window.parent.INST ? window.parent.INST : window.INST || null; } catch (e) { return null; } };
function instHtml() { const I = instApi(); if (!I || !I.state || I.state() === 'installed') return '';      /* nenápadne (používateľ 3. 12.): malý sivý odkaz dole vpravo, v nainštalovanej appke sa neukáže */
  return `<button class="vz-instl" data-inst title="nainštalovať LNholz na tento počítač – otvorí sa z plochy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10M8 10l4 4 4-4M5 18h14"/></svg>Inštalovať appku</button>`; }
function pickHtml() { const qNo = !(VZ.dk || {}).src && /^\d{2}[A-Z]{2}\d{2,4}$/i.test((VZ.pq || '').trim()) ? (VZ.pq || '').trim().toUpperCase() : '';      /* 14. 12.: zadané číslo zákazky mimo zoznamu = otvoriť z OneDrive */
  const D = VZ.dk || {}, onDisk = !!D.src, L = onDisk ? (D.jobs || []) : (() => { try { return PAR && PAR.vazList ? PAR.vazList() : []; } catch (e) { return []; } })(), q = (VZ.pq || '').toLowerCase();
  { const NP = newpAll(), has = new Set(L.map(p => String(p.no).toUpperCase())); Object.keys(NP).forEach(no => { if (!has.has(no)) L.unshift({no, t: NP[no].name || '', c: 'nový projekt', rec: 0}); else { const x = L.find(p => String(p.no).toUpperCase() === no); if (x && !x.t) x.t = NP[no].name || ''; } }); }
  const F = L.filter(p => !q || [p.no, p.t, p.c, p.pl].join(' ').toLowerCase().includes(q)).slice(0, 200);
  const npF = ROLE === 'pro' ? (VZ.npOpen ? `<div class="vz-np"><input id="vz-npc" placeholder="označenie (napr. 26ZK200)" maxlength="24" autocomplete="off" spellcheck="false" value="${esc(VZ.npc || '')}"><input id="vz-npn" placeholder="názov – napr. Rodinný dom Novák" maxlength="80" autocomplete="off" value="${esc(VZ.npn || '')}"><button data-npgo>Vytvoriť</button><button data-npx class="vz-npx" title="zrušiť">×</button>${VZ.npErr ? `<small>${esc(VZ.npErr)}</small>` : ''}</div>` : '<button class="vz-npb" data-np title="začať prázdny projekt – strechu nakreslíš v 3D (bez podkladov)">+ Nový projekt</button>') : '';
  return `${pickBg()}<div class="vz-pick"><div class="vz-pkh"><h2>Otvoriť zákazku</h2><p>${D.src ? 'Z priečinka <b>' + esc(D.src.name) + '</b> na tomto počítači.' : 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.'}</p>${npF}</div><label class="vz-pqw"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="vz-pq" placeholder="hľadať – číslo, názov, klient, miesto" value="${esc(VZ.pq || '')}" autocomplete="off" spellcheck="false"></label>
    ${onDisk && !D.jobs ? `<button class="vz-dka" data-dka>Sprístupniť priečinok ${esc(D.src.name)}</button>` : L.length ? `<div class="vz-pl">${F.map(p => `<button data-pno="${esc(p.no)}"${p.rec ? ' class="rec"' : ''}><b>${esc(p.no)}</b><span>${esc(p.t || (p.rec ? 'naposledy otvorená' : '—'))}</span><small>${esc([p.rec && (p.c || p.pl || p.t) ? 'naposledy otvorená' : '', p.c, p.pl].filter(Boolean).join(' · '))}</small></button>`).join('')}${qNo && !F.some(p => String(p.no).toUpperCase() === qNo) ? `<button data-pno="${esc(qNo)}" class="rec"><b>${esc(qNo)}</b><span>Otvoriť z OneDrive</span><small>zákazka nie je v zozname – nájde sa v OneDrive</small></button>` : F.length ? '' : '<p class="nn">Nič nenájdené.</p>'}</div>` : (onDisk ? '<p class="nn">V priečinku sa nenašli zákazky (priečinky s číslom napr. 25ZK050).</p>' : '<p class="nn">Zadaj zákazkové číslo a Enter.</p>')}
    ${dkHtml()}${instHtml()}${VZ.R ? '<button class="vz-px" data-pkx>Zrušiť</button>' : '<button class="vz-px" data-pk0>Pokračovať bez zákazky</button>'}</div>`; }
function draw() {
  roSync();
  if (!HOST || !HOST.isConnected) return;
  const R = VZ.R, U = PODS(), m = R ? modeOf() : 'none';
  const ar = R ? roofArea(R) : null, f1 = v => v.toLocaleString('sk-SK', {maximumFractionDigits: 1, minimumFractionDigits: 1});
  const arH = R && ar && ar.plan > 1 ? `<div class="ws-ar" title="${esc(ar.faces.map((f, i) => 'rovina ' + (i + 1) + ': ' + f1(f.s) + ' m² · ' + f.deg.toFixed(1).replace('.', ',') + '°').join('\n'))}"><span class="ar-s" title="plocha strechy v sklone ${f1(ar.slope)} m²">${Math.round(ar.slope)}</span><i class="ar-d"></i><span class="ar-p" title="plocha strechy v pôdoryse ${f1(ar.plan)} m²">${Math.round(ar.plan)}</span><span class="ar-u">m²</span></div>`      /* 13. 12. používateľ (návrh 18): v sklone | v pôdoryse, celé m² */ : '';
  const ico = d => `<svg viewBox="0 0 24 24" width="17" height="17"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  /* 12. 12. používateľ (2. verzia): len dve miesta – výber zákazky a modelový priestor (2D / 3D). Ikona ✓ = podklady + kontrola.
     Hore v strede Spoje · Sklad · Protokoly, vpravo pri m² Tlač – otvárajú sa ako tabuľa nad modelom, nie ako zvlášť strana. */
  if (VZ.view === 'vyk' || VZ.view === 'plan') { VZ.view = '3d'; VZ.top = true; }      /* 19. 12.: Výkres zrušený */
  const PK = VZ.pick || (!R && !VZ.nojob), PN = R && !PK ? VZ.pn : null, nK = R ? kBad() : 0, pOk = podOk(U, R), allOk = pOk && !nK;
  const chk = VZ.find && ROLE === 'pro' ? `<div class="ws-podw"><button class="ws-pod2 ws-dot ${allOk ? 'ok' : 'bad'}" id="ws-pod" title="${allOk ? 'podklady a kontrola v poriadku' : 'podklady a kontrola – niečo treba overiť'}"><i></i></button>
      <div class="ws-pop ws-pop2" id="ws-pop"><div class="ws-poph">Podklady<small title="${esc(VZ.find.dir)}">${esc(VZ.find.name)}</small></div><ul class="ws-pods">${chips()}</ul>
        ${R ? `<div class="ws-poph ws-kh">Kontrola</div><div class="ws-kn" id="ws-kn"></div><div class="ws-popf"><button id="vzk-reload" title="Načítať zákazku znova z podkladov (.ifc, .dxf, .json)">Načítať znova z podkladov</button></div>` : ''}</div></div>` : '';
  const left = `<nav class="ap-tabs"><button class="ap-t ap-zk${PK ? ' on' : ''}" id="ap-zk" title="zákazky – výber a prepínanie">${VZ.zk ? esc(VZ.zk) : 'Zákazky'}</button>${chk}${R && !PK ? `<div class="ap-seg"><button data-top class="${m === 'spoje' && VZ.top ? 'on' : ''}" title="2D – model zhora, rovnaké kreslenie ako v 3D">2D</button><button data-ana class="ap-ana${SPS.ana && m === 'spoje' && !VZ.top ? ' on' : ''}" title="Statika – analytický model (vybraný prvok ako osi prútov, uzly, podpery)" aria-label="Statika"><svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 11.5L8 2.5l6.5 9z"/><path d="M4.7 7L8 11.5 11.3 7"/><circle cx="8" cy="2.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="1.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/></svg></button></div>` : ''}</nav>`;      /* 13. 12. používateľ: vľavo len logo, číslo zákazky (bez šípky) a bodka stavu */
  const pnB = ([k, n]) => k === '|' ? '<i class="ap-dsep ap-dsx"></i>' : `<button class="ap-p${PN === k ? ' on' : ''}" data-pn="${k}">${n}</button>`;
  /* 13. 12. používateľ (návrh A): spodný dok vsunutý do stredu hornej lišty – Spoje · Sklad · Protokoly ako záložky s bordovou čiarou, čiarka, Tlač; 2D / 3D vľavo vedľa bodky */
  const mid = R && !PK ? `<nav class="ap-mid ap-dock">${navItems(m).map(pnB).join('')}<i class="ap-dsep"></i><button class="ap-p ap-tl${PN === 'tla' ? ' on' : ''}" data-pn="tla" title="Tlač" aria-label="Tlač"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 1.8h5.5L12.5 5v9.2H4zM9.5 1.8V5h3" stroke="#9EA3AB"/><path d="M8.2 7.5v4.5M6.4 10.3l1.8 1.8 1.8-1.8" stroke="#C9445F"/></svg></button></nav>` : '';
  const tl = '';
  const head = `<header class="ws-hd ap-hd"><div class="ws-id ws-podw"><button class="ws-logo ws-lgb" id="ws-lgb" title="menu"><svg viewBox="15.7 0 59.8 40" height="13" width="19.4" style="display:block;overflow:visible"><defs><clipPath id="vzlc"><path d="M-10 -10 H200 V50 H-10 Z M53 44 L40.8 25 L200 25 L200 50 Z" clip-rule="evenodd"/></clipPath></defs><path clip-path="url(#vzlc)" d="M19.7 0 V28 Q19.7 36 27.7 36 H60" fill="none" stroke="#5E646B" stroke-width="8"/><path d="M35.5 28 V11 Q35.5 4 42 4 Q45 4 47 7 L64.5 32.5 Q67 36 70 36 Q71.5 36 71.5 33 V0" fill="none" stroke="#AA4256" stroke-width="8" stroke-linejoin="round"/></svg></button><div class="ws-pop ws-lgp" id="ws-lgp"><button id="ws-out">Odhlásiť sa</button></div></div>${left}${mid}<span class="ws-fill"></span>
    <div class="ws-st"><span class="vzk-msg">${esc(VZ.msg)}</span>${tl}${arH}<button class="ws-ib" id="ws-un" title="späť (Ctrl+Z)">${ico('M8 6L4 10l4 4M4 10h10a5 5 0 0 1 0 10h-3')}</button><button class="ws-ib" id="ws-re" title="dopredu (Ctrl+Y)">${ico('M16 6l4 4-4 4M20 10H10a5 5 0 0 0 0 10h3')}</button><i class="ws-isep"></i><button class="ws-ib" id="ws-rf" title="obnoviť – načítať najnovšiu verziu programu">${ico('M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7')}</button><button class="ws-fs" id="ws-fs" title="celá obrazovka – bez lišty prehliadača a Tectumu (znova = späť)"><svg viewBox="0 0 20 20" width="16" height="16"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>${ROLE === 'pro' ? `<button class="ws-ib" id="ws-set" title="nastavenia – rezivo (predpony prvkov, píla a výroba)">${ico('M18.7 10.5L21.1 10.8L21.1 13.2L18.7 13.5L17.8 15.7L19.3 17.6L17.6 19.3L15.7 17.8L13.5 18.7L13.2 21.1L10.8 21.1L10.5 18.7L8.3 17.8L6.4 19.3L4.7 17.6L6.2 15.7L5.3 13.5L2.9 13.2L2.9 10.8L5.3 10.5L6.2 8.3L4.7 6.4L6.4 4.7L8.3 6.2L10.5 5.3L10.8 2.9L13.2 2.9L13.5 5.3L15.7 6.2L17.6 4.7L19.3 6.4L17.8 8.3zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z')}</button>` : ''}</div><input id="vzk-zk" type="hidden" value="${esc(VZ.zk)}"><button id="vzk-go" hidden></button></header>`;
  let body = '';
  if (VZ.busy && VZ.steps) body = `<div class="ws-empty ws-ld">${progHtml()}</div>`;
  else if (VZ.err && !VZ.pick) body = `<div class="ws-empty err"><p>${esc(ROLE === 'pro' ? VZ.err : 'Zákazku sa nepodarilo otvoriť.')}</p>${VZ.dkAsk ? '<p><button class="ws-zkb" data-dkok>Povoliť prístup k priečinku</button></p>' : ''}<p><button class="ws-zkb" data-pk2>Vybrať inú zákazku</button></p>${VZ.steps ? progHtml() : ''}</div>`;
  else if (PK) body = `<div class="ws-empty">${pickHtml()}</div>`;
  else if (!R) body = `<div class="ws-empty ws-noj"><p>Žiadna zákazka nie je otvorená.</p><p><button class="ws-zkb" data-pk2>Otvoriť zákazku</button></p></div>`;      /* 14. 12. používateľ: spustiť appku aj bez zákazky */
  else body = `<div class="ws-body"><main class="ws-main"><div class="vzk-view" id="vzk-view"></div>${PN ? '<div class="ap-dim" id="ap-dim"></div>' : ''}${PN ? `<section class="ap-sheet pf-box ap-${PN}" id="ap-sheet"></section>` : ''}</main></div>`;
  if (V3 && V3.R !== R) disposeV3(); const park = V3 && V3.box ? V3.box : null; if (park) park.remove();      /* 3D sa pri prepnutí na Pôdorys / report nezahadzuje – späť do 3D je hneď */
  HOST.innerHTML = `<div class="vzk ws m-${m}${VZ.work ? "" : " ro"}">${head}${body}</div>`;
  if (park) { const nb = HOST.querySelector('#vzk-view'); if (VZ.view === '3d' && nb) { park.id = 'vzk-view'; nb.replaceWith(park); } else { park.removeAttribute('id'); const h = document.createElement('div'); h.className = 'vz-park'; const mn = HOST.querySelector('.ws-main'), nb2 = HOST.querySelector('#vzk-view');
    if (mn && nb2) { h.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;display:flex;flex-direction:column'; nb2.style.zIndex = '1'; mn.insertBefore(h, mn.firstChild); } else h.style.cssText = 'display:none'; h.appendChild(park); if (!h.parentNode) HOST.appendChild(h); } }      /* 14. 12.: odložené 3D leží hotové POD 2D plochou (zakryté) – prepnutie = len odkryť, bez čakania na grafiku */      /* 14. 12.: odložené 3D má veľkosť ako plocha – pri prepnutí sa plátno nemení */
  const zi = HOST.querySelector('#vzk-zk'); zi.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') vzkLoad(zi.value); };
  HOST.querySelector('#vzk-go').onclick = () => vzkLoad(zi.value);
  
  HOST.querySelector('#ws-rf').onclick = () => location.reload();
  /* 17. 12. používateľ: šípky späť / dopredu hore vedľa obnovenia – v reze statika, inak kreslenie */
  { const ur = f => () => { const D = V3 && V3.drw; if (SPS.anaEd || !D || !D.on) { if ((f ? spRedo : spUndo)()) { try { V3.spL.rebuild(); V3.palDraw && V3.palDraw(); } catch (e) { /* nič */ } } } else (f ? D.redo : D.undo)(); }; const u = HOST.querySelector('#ws-un'), r = HOST.querySelector('#ws-re'); if (u) u.onclick = ur(0); if (r) r.onclick = ur(1); }
  const rl = HOST.querySelector('#vzk-reload'); if (rl) rl.onclick = () => vzkLoad(VZ.zk, true);
  // CELÁ OBRAZOVKA (používateľ 30. 11.): Väzník je v Tectume v iframe – na celú obrazovku sa dá rám Väzníka (bez lišty prehliadača aj Tectumu); iPad = webkit
  { const fb = HOST.querySelector('#ws-fs'); if (fb) { const D = (() => { try { return window.frameElement ? window.parent.document : document; } catch (e) { return document; } })();
      const fsEl = () => D.fullscreenElement || D.webkitFullscreenElement, tgt = (() => { try { return window.frameElement || document.documentElement; } catch (e) { return document.documentElement; } })();
      const sync = () => fb.classList.toggle('on', !!fsEl()); sync(); ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => D.addEventListener(ev, sync));
      fb.onclick = () => { try { if (fsEl()) (D.exitFullscreen || D.webkitExitFullscreen).call(D); else { const r = tgt.requestFullscreen ? tgt.requestFullscreen({navigationUI: 'hide'}) : tgt.webkitRequestFullscreen && tgt.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => { const de = document.documentElement; (de.requestFullscreen || de.webkitRequestFullscreen).call(de); }); } } catch (e) { console.warn(e); } }; } }
  { const sb = HOST.querySelector('#ws-set'); if (sb) sb.onclick = () => pfxDialog(document.body, {roof: roofInfo}); }      /* 4. 12.: Nastavenia – dohodnuté predpony prvkov */
  { const pb = HOST.querySelector('#ws-pod'), pp = HOST.querySelector('#ws-pop'); if (pb && pp) { pb.onclick = ev => { ev.stopPropagation(); pp.classList.toggle('open'); }; pp.onclick = ev => ev.stopPropagation(); if (!HOST._popL) { HOST._popL = 1; HOST.addEventListener('click', () => { const q = HOST.querySelector('#ws-pop'); if (q) q.classList.remove('open'); }); } } }
  HOST.querySelectorAll('[data-wk]').forEach(b => b.onclick = () => { if ((b.dataset.wk === '1') === VZ.work) return; VZ.work = b.dataset.wk === '1'; if (V3 && V3.vwPick && VZ.work) V3.vwPick(null); VZ.noRb = true; draw(); VZ.noRb = false; });      /* prepnutie bez prestavby 3D – len hlavička, panely a farby (používateľ 30. 11.) */
  { const lb = HOST.querySelector('#ws-lgb'), lp = HOST.querySelector('#ws-lgp'); if (lb && lp) { lb.onclick = ev => { ev.stopPropagation(); lp.classList.toggle('open'); }; document.addEventListener('pointerdown', ev => { if (!lp.contains(ev.target) && ev.target !== lb && !lb.contains(ev.target)) lp.classList.remove('open'); }); } }
  { const o = HOST.querySelector('#ws-out'); if (o) o.onclick = () => { try { PAR && PAR.logout && PAR.logout(); } catch (e) { /* nič */ } }; }
  { const k = HOST.querySelector('#vzk-pk'); if (k) k.onclick = () => { VZ.pick = !VZ.pick; draw(); }; }
  { const k2 = HOST.querySelector('[data-pk2]'); if (k2) k2.onclick = () => { VZ.err = ''; VZ.pick = true; draw(); }; }
  { const b = HOST.querySelector('[data-np]'); if (b) b.onclick = () => { VZ.npOpen = true; VZ.npErr = ''; draw(); setTimeout(() => { const i = HOST.querySelector('#vz-npc'); if (i) i.focus(); }, 30); }; }
  { const x = HOST.querySelector('[data-npx]'); if (x) x.onclick = () => { VZ.npOpen = false; draw(); };
    const go = HOST.querySelector('[data-npgo]'); if (go) { const c = HOST.querySelector('#vz-npc'), n = HOST.querySelector('#vz-npn'); c.oninput = () => { VZ.npc = c.value; }; n.oninput = () => { VZ.npn = n.value; };
      const run = () => { const zk = String(c.value || '').replace(/\s+/g, '').toUpperCase(); if (!/^[0-9A-Z_-]{4,24}$/.test(zk)) { VZ.npErr = 'Označenie: aspoň 4 znaky – písmená, číslice, - alebo _.'; draw(); return; }
        newpAdd(zk, String(n.value || '').trim()); Object.assign(VZ, {npOpen: false, npc: '', npn: '', npErr: '', pick: false, pn: null}); try { PAR && PAR.vazPick && PAR.vazPick(zk); } catch (e) { /* nič */ } vzkLoad(zk); };
      go.onclick = run; [c, n].forEach(i => i.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') run(); if (ev.key === 'Escape') { VZ.npOpen = false; draw(); } })); } }
  { const k0 = HOST.querySelector('[data-pk0]'); if (k0) k0.onclick = () => { VZ.nojob = true; VZ.pick = false; VZ.err = ''; draw(); }; }
  { const k3 = HOST.querySelector('[data-dkok]'); if (k3) k3.onclick = async () => { try { if (await diskDir('src', true)) { VZ.dk.src.perm = 'granted'; VZ.err = ''; VZ.dkAsk = false; vzkLoad(VZ.zk); } } catch (e) { console.warn(e); } }; }      /* povolenie priečinka = klik používateľa */
  { const qi = HOST.querySelector('#vz-pq'); if (qi) { qi.oninput = () => { VZ.pq = qi.value; const t = document.createElement('div'); t.innerHTML = pickHtml(); const nl = t.querySelector('.vz-pl'), ol = HOST.querySelector('.vz-pl'); if (nl && ol) { ol.replaceWith(nl); nl.querySelectorAll('[data-pno]').forEach(bb => bb.onclick = () => { VZ.pick = false; try { PAR && PAR.vazPick && PAR.vazPick(bb.dataset.pno); } catch (e) { /* nič */ } vzkLoad(bb.dataset.pno); }); } }; qi.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') { if (!qi.value.trim()) return; const f = HOST.querySelector('[data-pno]'); const no = f ? f.dataset.pno : qi.value.trim(); if (no) { VZ.pick = false; try { PAR && PAR.vazPick && PAR.vazPick(no); } catch (e) { /* nič */ } vzkLoad(no); } } if (ev.key === 'Escape' && VZ.R) { VZ.pick = false; draw(); } if (ev.key === 'ArrowDown') { const f = HOST.querySelector('[data-pno]'); if (f) { ev.preventDefault(); f.focus(); } } };
    { const pk = HOST.querySelector('.vz-pick'); if (pk) pk.addEventListener('keydown', ev => { const b = ev.target.closest && ev.target.closest('[data-pno]'); if (!b) return; ev.stopPropagation(); const L = [...HOST.querySelectorAll('[data-pno]')], i = L.indexOf(b);      /* šípky: pohyb po zákazkách, hore z prvej = späť do hľadania */
      if (ev.key === 'ArrowDown' && L[i + 1]) { ev.preventDefault(); L[i + 1].focus(); } else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (L[i - 1]) L[i - 1].focus(); else { qi.focus(); const n = qi.value.length; qi.setSelectionRange(n, n); } } else if (ev.key === 'Escape') { qi.focus(); } }); } if (!qi.dataset.f) setTimeout(() => qi.focus(), 30); } }
  HOST.querySelectorAll('[data-pno]').forEach(b => b.onclick = () => { VZ.pick = false; VZ.pn = null; try { PAR && PAR.vazPick && PAR.vazPick(b.dataset.pno); } catch (e) { /* nič */ } vzkLoad(b.dataset.pno); });
  { const x = HOST.querySelector('[data-pkx]'); if (x) x.onclick = () => { VZ.pick = false; draw(); }; }
  if (HOST.querySelector('.vz-pick')) { if (!VZ.dk) { VZ.dk = {}; dkRefresh(false); }
    const dk = HOST.querySelector('.vz-dk'); if (dk) dk.ontoggle = () => { VZ.dk.open = dk.open; };
    HOST.querySelectorAll('[data-inst]').forEach(b => b.onclick = async () => { const I = instApi(); if (!I) return; await I.click(); setTimeout(() => { if (VZ.pick || !VZ.R) draw(); }, 1500); });
    HOST.querySelectorAll('[data-dkp]').forEach(b => b.onclick = async () => { try { await diskPick(b.dataset.dkp); VZ.dk.open = true; await dkRefresh(true); } catch (e) { if (e.name !== 'AbortError') alert(e.message); } });
    HOST.querySelectorAll('[data-dkx]').forEach(b => b.onclick = async () => { await diskClear(b.dataset.dkx); await dkRefresh(false); });
    { const a = HOST.querySelector('[data-dka]'); if (a) a.onclick = () => dkRefresh(true); } }
  { const z = HOST.querySelector('#ap-zk'); if (z) z.onclick = () => { if (!VZ.R) { if (VZ.nojob) { VZ.pick = !VZ.pick; draw(); } return; } VZ.pick = !VZ.pick; draw(); }; }
  if (!R) { disposeV3(); return; }
  /* 14. 12. používateľ: symbol statiky vedľa 3D – štandardne 3D; zapnutý = analytický model (vybraný prvok ako osi prútov), dole pomôcky statiky namiesto Plné / Spojovací */
  const anaSet = on => { if (!!SPS.ana === on) return; SPS.ana = on; if (on) { SPS.anaZoff = true; SPS.anaN = false; SPS.anaSPoff = true; SPS.anaL = false; }      /* 14. 12. používateľ: po otvorení statického modelu Zaťaženie, Uzly, Podpery a Popisy vypnuté */ if (V3) requestAnimationFrame(() => requestAnimationFrame(() => { try { V3.spL.rebuild(); V3.palDraw(); } catch (e) { console.warn(e); } }));      /* najprv prepnúť, až potom prestavať */ };
  HOST._anaSet = anaSet;      /* 14. 12.: 3D bez statiky už neexistuje – prechod do 3D zapne statický priestor */
  { const a = HOST.querySelector('[data-ana]'); if (a) { const go = ev => { ev.stopPropagation(); rezEnd(); VZ.top = false; LSset('lnsm_vzk_top', ''); if (V3 && V3.top) V3.top(false); if (modeOf() !== 'spoje') segGo('spoje'); anaSet(true); segMark('spoje'); }; a.onpointerdown = ev => { if (ev.button === 0) go(ev); }; a.onclick = ev => { if (ev.detail === 0) go(ev); else ev.stopPropagation(); }; } }      /* 14. 12.: pri stlačení, najprv prepnúť */
  { const t = HOST.querySelector('[data-top]'); if (t) { const go = ev => { ev.stopPropagation(); rezEnd(); VZ.top = true; LSset('lnsm_vzk_top', '1'); if (V3 && V3.top && modeOf() === 'spoje') V3.top(true); if (modeOf() !== 'spoje') segGo('spoje'); anaSet(true); segMark('spoje'); }; t.onpointerdown = ev => { if (ev.button === 0) go(ev); }; t.onclick = ev => { if (ev.detail === 0) go(ev); else ev.stopPropagation(); }; } }      /* 19. 12. používateľ: 2D = ten istý model zhora s tým istým panelom ako 3D */
  HOST.querySelectorAll('[data-m]').forEach(b => { b.onpointerdown = ev => { if (ev.button !== 0) return; rezEnd(); if (b.dataset.m === 'spoje' && SPS.ana) { anaSet(false); segMark('spoje'); } if (modeOf() !== b.dataset.m) segGo(b.dataset.m); }; b.onclick = ev => { if (ev.detail === 0 && modeOf() !== b.dataset.m) segGo(b.dataset.m); }; });      /* 14. 12. používateľ: prepnúť 2D / 3D hneď pri stlačení, nie až pri pustení tlačidla myši (klávesnica = click bez myši) */
  HOST.querySelectorAll('[data-pn]').forEach(b => b.onclick = () => { const n = VZ.pn === b.dataset.pn ? null : b.dataset.pn; if (n === 'skl') import('./skset.js').then(m => { m.skReset(); panelSet(n); }); else panelSet(n); });
  { const kn = HOST.querySelector('#ws-kn'); if (kn) import('./kontrola.js').then(k => k.kontrolaPop(kn, ctxOf())); }
  if (PK) return;
  drawView(); sheetDraw(); pre3d();
}
/* 14. 12. používateľ: „už keď sa načítava projekt, nech sa v pozadí načíta aj 3D“ – 3D sa postaví mimo obrazovky, kým je používateľ v 2D, a odloží sa; prvé prepnutie do 3D je potom hneď */
function pre3d() { const R = VZ.R; if (!R || R.stub || V3 || VZ.view === '3d' || VZ.pre3 === R) return; VZ.pre3 = R;
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(pre3dBuild, {timeout: 4000}) : pre3dBuild()), 1500); }      /* náhradne – ak sa 3D nepostavilo pri načítaní */
function pre3dBuild() { const R = VZ.R; VZ.pre3 = R; if (!R || R.stub || V3 || VZ.view === '3d' || !HOST || !HOST.isConnected) return; const vb = HOST.querySelector('#vzk-view'), r = vb ? vb.getBoundingClientRect() : {width: window.innerWidth, height: window.innerHeight - 48};
    const h = document.createElement('div'); h.className = 'vz-park'; h.style.cssText = `position:fixed;left:-20000px;top:0;width:${Math.max(400, r.width)}px;height:${Math.max(300, r.height)}px;overflow:hidden;pointer-events:none`;
    const box = document.createElement('div'); box.className = 'vzk-view'; box.id = 'vzk-view'; box.style.cssText = 'width:100%;height:100%'; h.appendChild(box); HOST.appendChild(h);
    const sv = VZ.view; SPS.nosym = true; try { view3d(box); if (V3 && V3.pretty) { V3.pretty(true); V3.bg(bgCur()); } VZ.rbSig = rbSig(); } catch (e) { console.error(e); disposeV3(); } VZ.view = sv;
    if (V3 && !SPS.ana && HOST._anaSet) setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(() => HOST._anaSet(true), {timeout: 3000}) : HOST._anaSet(true)), 300);      /* 14. 12. „prepnutie z 2D nie je plynulé“: 3D je len statika – pripraviť ju vopred, kým je otvorené 2D */
    h.style.visibility = 'hidden'; box.removeAttribute('id'); }      /* odložený ako pri prepnutí na Pôdorys – draw() ho pri 3D vloží späť */
/* 12. 12. používateľ: „pri zapnutí Spojov chvíľu trvá, kým sa strecha rozmaže“ – tabuľa sa len vloží nad model / odstráni; model (2D, 3D) sa neprekresľuje */
/* 14. 12. používateľ: v statike hore Projekt · Prvky · Zaťažovacie stavy · Kombinácie (namiesto Spoje · Sklad · Protokoly), Tlač ostáva */
const STAT_NAV = [['spr', 'Projekt'], ['spv', 'Prvky'], ['spx', 'Prierezy'], ['zat', 'Zaťažovacie stavy'], ['kom', 'Kombinácie']], BASE_NAV = [['spo', 'Spoje'], ['skl', 'Sklad'], ['pro', 'Protokoly']];
const navItems = () => [...STAT_NAV, ['|'], ...BASE_NAV];      /* 14. 12. používateľ: v 2D aj v statike rovnako – statika | spoje | tlač */      /* 14. 12. používateľ: v statike spolu – statika | spoje | report */
function navRefresh(m0) { if (!HOST) return; const nav = HOST.querySelector('.ap-mid'); if (!nav) return; const m = m0 || modeOf(), items = navItems(m);
  if (VZ.pn && VZ.pn !== 'tla' && !items.some(x => x[0] === VZ.pn)) panelSet(null);
  nav.querySelectorAll('.ap-p:not(.ap-tl), .ap-dsx').forEach(b => b.remove()); nav.insertAdjacentHTML('afterbegin', items.map(([k, n]) => k === '|' ? '<i class="ap-dsep ap-dsx"></i>' : `<button class="ap-p${VZ.pn === k ? ' on' : ''}" data-pn="${k}">${n}</button>`).join(''));
  nav.querySelectorAll('.ap-p:not(.ap-tl)').forEach(b => b.onclick = () => { const n = VZ.pn === b.dataset.pn ? null : b.dataset.pn; if (n === 'skl') import('./skset.js').then(mm => { mm.skReset(); panelSet(n); }); else panelSet(n); }); }
function panelSet(pn) { const was = VZ.pn, main = HOST && HOST.querySelector('.ws-main'); VZ.pn = pn; if (!main || !VZ.R || VZ.pick) { draw(); return; }
  HOST.querySelectorAll('[data-pn]').forEach(b => b.classList.toggle('on', b.dataset.pn === pn));
  let dm = main.querySelector('#ap-dim'), sh = main.querySelector('#ap-sheet');
  if (!pn) { if (dm) dm.remove(); if (sh) sh.remove(); if (was && was !== 'tla' && VZ.view !== '3d') setTimeout(() => { if (!VZ.pn) drawView(); }, 0); return; }      /* po Spojoch / Sklade / Protokoloch obnoviť pôdorys (počty, symboly); pohľad ostáva */
  if (!dm) { dm = document.createElement('div'); dm.className = 'ap-dim'; dm.id = 'ap-dim'; main.appendChild(dm); }
  if (!sh) { sh = document.createElement('section'); sh.id = 'ap-sheet'; main.appendChild(sh); } sh.className = `ap-sheet pf-box ap-${pn}`; sh.innerHTML = ''; sheetDraw(); }
const ctxOf = () => ({R: VZ.R, zk: VZ.zk, pd: VZ.pd, pjson: VZ.pjson, bvx: VZ.bvx, used: VZ.used, panZoom});
/* tabuľa nad modelom: Spoje · Sklad · Protokoly · Tlač – prekreslí sa len jej obsah, model pod ňou ostáva */
function sheetDraw() {
  const el = HOST.querySelector('#ap-sheet'); if (!el || !VZ.pn) return; const k = VZ.pn, cx = ctxOf(), redo = () => { if (VZ.pn === k) sheetDraw(); };
  const keep = f => { const sc = el.querySelector('.ap-scr'), y = sc ? sc.scrollTop : 0; f(); const s2 = el.querySelector('.ap-scr'); if (s2) s2.scrollTop = y; };
  if (k === 'spo') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close; import('./spojepanel.js').then(m => m.spojeView(el, cx, () => { if (VZ.pn === k) { const sc = el.querySelector('.ap-scr'), y = sc ? sc.scrollTop : 0; m.spojeView(el, cx, redo, close).then(() => { const s2 = el.querySelector('.ap-scr'); if (s2) s2.scrollTop = y; }); } }, close)); }      /* 12. 12.: okno v strede, model stmavený (variant 04) */
  /* 12. 12. používateľ: Sklad a Protokoly v rovnakom štýle ako Spoje – okno v strede, karty v hlavičke, model stmavený */
  else if (k === 'skl' || k === 'pro') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close;
    const shell = (title, tabs) => `<div class="sj-w"><header class="sj-h"><b>${title}</b>${tabs ? `<nav class="sj-tabs">${tabs}</nav>` : ''}<button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd" id="ap-bd"></div></div>`;
    if (k === 'skl') import('./skset.js').then(m => keep(() => { const h = m.skSetHtml(), i = h.indexOf('</nav>'), nav = h.slice(h.indexOf('>') + 1, i), body = h.slice(i + 6); el.innerHTML = shell('Sklad', nav); const bd = el.querySelector('#ap-bd'); bd.innerHTML = body; const sc = bd.querySelector('.sk-sec'); if (sc) sc.classList.add('ap-scr'); m.skSetWire(el, redo); el.querySelector('[data-jx]').onclick = close; }));
    else import('./protokoly.js').then(m => keep(() => { el.innerHTML = shell('Protokoly'); m.protView(el.querySelector('#ap-bd'), cx, redo); el.querySelector('[data-jx]').onclick = close; })); }
  else if (['spr', 'spv', 'spx', 'zat', 'kom'].includes(k)) { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close;      /* 14. 12.: statika – Projekt, Prvky, Zaťažovacie stavy, Kombinácie */
    import('./statzat.js').then(mm => { if (VZ.pn !== k) return; const f = {spr: mm.projView, spv: mm.prvkyView, spx: mm.prierezyView, zat: mm.zatView, kom: mm.kombView}[k]; f(el, VZ.R, () => { redo(); try { V3 && V3.spL.rebuild(); } catch (e) { /* nič */ } }, close); }); }
  else if (k === 'tla') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close; el.innerHTML = `<div class="sj-w"><header class="sj-h"><b>Tlač</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd" id="ap-bd"></div></div>`; el.querySelector('[data-jx]').onclick = close; if (SPS.ana) { el.querySelector('.sj-h b').textContent = 'Report statiky'; import('./statreport.js').then(m => m.repView(el.querySelector('#ap-bd'), VZ.R)); } else import('./tlac.js').then(m => m.tlacView(el.querySelector('#ap-bd'), cx)); }      /* 14. 12.: v statike report ako v SCIA – len statika */      /* 12. 12.: Tlač v rovnakom okne ako ostatné */
}
function select(mk, redraw) { if (!VZ.work && VZ.view === '3d' && V3 && V3.vwPick) { V3.vwPick(mk); return; }      /* prehliadač: klik na väzník = izolácia */
  return select0(mk, redraw); }
function select0(mk, redraw) { VZ.sel = mk; VZ.autoSel = false; if (redraw && VZ.view !== 'truss') { HOST.querySelectorAll('[data-mk]').forEach(tr => tr.classList.toggle('on', tr.dataset.mk === mk)); if (VZ.view === '3d' && V3) V3.sel(mk); else drawView(); } else draw(); }
function drawView() {
  const box = HOST.querySelector('#vzk-view'); if (!box) return;
  if (VZ.view === '3d') { if (!SPS.ana && HOST && HOST._anaSet) HOST._anaSet(true);      /* 19. 12.: 3D aj 2D vždy v statickom priestore (tmavé pozadie) – aj hneď po načítaní zákazky */ view3d(box); if (V3 && V3.pretty) { V3.pretty(true); V3.bg(bgCur()); } const c = VZ._cam3; VZ._cam3 = null; if (c && V3 && V3.cam && V3.ctl && !VZ.top) { V3.cam.position.copy(c.p); V3.ctl.target.copy(c.t); V3.ctl.update(); V3.need && V3.need(); } if (VZ.top && V3 && V3.top) V3.top(true); }      /* 3D nanovo po zmene v 2D – pohľad ostane */
  else planView(box);
}

// ------------------------------------------------------------------ 3D
// steny: v Pamire sú všetky nosné (aj stĺpy sa kreslia ako krátke steny), textúra steny nás nezaujíma – klasická biela omietka, len tvar (používateľ 10. 11.)
let PLASTER = null;
// steny (používateľ 30. 11.): normálna tlmená farba s jemnou štruktúrou murovaných tvárnic (500×250, väzba na polovicu) – matná, nekričí, väzníky ostávajú v popredí.
// UV z ExtrudeGeometry sú v metroch → 1 opakovanie textúry = 1 m steny
let CONC = null; function concreteMat() {      /* pohľadový betón: svetlosivý, jemné zrno, mierne škvrny, póriky – pokojný (1 dlaždica = 1 m) */
  if (!CONC) { const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N), D = im.data; let s = 99; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const P = Float32Array.from({length: 4096}, rnd), n2 = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), h = (a, b) => P[((a & 63) * 64 + (b & 63)) & 4095];
      return (h(xi, yi) * (1 - ux) + h(xi + 1, yi) * ux) * (1 - uy) + (h(xi, yi + 1) * (1 - ux) + h(xi + 1, yi + 1) * ux) * uy; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const blot = (n2(x / 64, y / 64) - 0.5) * 0.05 + (n2(x / 16, y / 16) - 0.5) * 0.025, k = 1 + blot + (rnd() - 0.5) * 0.05 - (rnd() < 0.0015 ? 0.18 : 0), o = (y * N + x) * 4;
      D[o] = 202 * k; D[o + 1] = 201 * k; D[o + 2] = 196 * k; D[o + 3] = 255; }
    g.putImageData(im, 0, 0);
    g.strokeStyle = 'rgba(120,118,112,.18)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 0.5); g.lineTo(N, 0.5); g.moveTo(0.5, 0); g.lineTo(0.5, N); g.stroke();      /* jemný styk debnenia */
    [[0.25, 0.25], [0.75, 0.75]].forEach(([a, b]) => { const rg = g.createRadialGradient(a * N, b * N, 0, a * N, b * N, 5); rg.addColorStop(0, 'rgba(90,88,84,.55)'); rg.addColorStop(0.6, 'rgba(110,108,104,.35)'); rg.addColorStop(1, 'rgba(110,108,104,0)'); g.fillStyle = rg; g.beginPath(); g.arc(a * N, b * N, 5, 0, 7); g.fill(); });      /* otvory po sponách debnenia */ CONC = new THREE.CanvasTexture(c); CONC.wrapS = CONC.wrapT = THREE.RepeatWrapping; CONC.anisotropy = 8; CONC.colorSpace = THREE.SRGBColorSpace; }
  return new THREE.MeshStandardMaterial({color: 0xFFFFFF, map: CONC, roughness: 0.92, metalness: 0, envMapIntensity: 0.3, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2});
}
/* 14. 12. používateľ: steny z pórobetónových tvárnic 600 × 250 mm (väzba na polovicu) – biele, jemne pórovité, tenké lepené škáry, každá tvárnica nepatrne iný odtieň.
   UV stien sú v metroch → 1 dlaždica = 2,4 × 1,0 m (4 tvárnice × 4 rady) */
let YTONG = null; function ytongTex() { if (YTONG) return YTONG; const W2 = 1600, H2 = 667, sc = W2 / 2400, cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; const g = cv.getContext('2d'), im = g.createImageData(W2, H2), D = im.data;
  let s = 77; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, BV = Array.from({length: 64}, rnd);
  for (let y = 0; y < H2; y++) { const r = Math.floor(y / (250 * sc)), off = (r % 2) * 300 * sc, jy = y % (250 * sc) < 1.3;
    for (let x = 0; x < W2; x++) { const bx = Math.floor((x + off) / (600 * sc)), jx = (x + off) % (600 * sc) < 1.3, k = 0.95 + (BV[(r * 8 + bx) & 63] - 0.5) * 0.03 + (rnd() - 0.5) * 0.06 - (jx || jy ? 0.07 : 0), o = (y * W2 + x) * 4;
      D[o] = 240 * k; D[o + 1] = 238 * k; D[o + 2] = 233 * k; D[o + 3] = 255; } }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < W2 * H2 * 0.03; i++) { g.fillStyle = `rgba(118,116,110,${0.08 + rnd() * 0.22})`; g.beginPath(); g.arc(rnd() * W2, rnd() * H2, 0.4 + rnd() * 0.9, 0, 7); g.fill(); }      /* póry */
  const c2 = document.createElement('canvas'); c2.width = W2; c2.height = H2; const g2 = c2.getContext('2d'); g2.filter = 'blur(0.45px)'; g2.drawImage(cv, 0, 0);
  const tx = new THREE.CanvasTexture(c2); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1 / 2.4, 1 / 1.0); tx.anisotropy = 8; tx.colorSpace = THREE.SRGBColorSpace; return (YTONG = tx); }
function plasterMat() {
  if (!PLASTER) { const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), bw = N / 2, bh = N / 4;
    x.fillStyle = '#c9c4bb'; x.fillRect(0, 0, N, N);
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) { const ox = (r % 2) * bw / 2, v = 208 + Math.floor(Math.random() * 12);      /* 14. 12.: pokojnejšie murivo – menší kontrast tehál a škár, oko ide na krov */ x.fillStyle = `rgb(${v},${v - 4},${v - 10})`; x.fillRect(q * bw + ox + 2, r * bh + 2, bw - 4, bh - 4); }
    const im = x.getImageData(0, 0, N, N); for (let i = 0; i < N * N; i++) { const n = (Math.random() + Math.random() - 1) * 7; im.data[i * 4] += n; im.data[i * 4 + 1] += n; im.data[i * 4 + 2] += n; } x.putImageData(im, 0, 0);
    x.strokeStyle = 'rgba(70,64,56,.3)'; x.lineWidth = 3; for (let r = 0; r <= 4; r++) { x.beginPath(); x.moveTo(0, r * bh); x.lineTo(N, r * bh); x.stroke(); }
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) { const X0 = q * bw + (r % 2) * bw / 2; x.beginPath(); x.moveTo(X0, r * bh); x.lineTo(X0, (r + 1) * bh); x.stroke(); }
    PLASTER = new THREE.CanvasTexture(c); PLASTER.wrapS = PLASTER.wrapT = THREE.RepeatWrapping; PLASTER.repeat.set(1, 1); PLASTER.anisotropy = 8; PLASTER.colorSpace = THREE.SRGBColorSpace; }
  const dk = document.documentElement.classList.contains('dk');      // tmavý režim: stredne tmavý teplý sivý (nie biela, nie čierna); svetlý: svetlý pieskový
  return new THREE.MeshStandardMaterial({color: 0xFFFFFF, map: ytongTex(),      /* 14. 12.: pórobetónové tvárnice */ roughness: 0.97, metalness: 0, envMapIntensity: 0.25, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2});
}
const TOUCHUI = typeof window !== 'undefined' && ((window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 1);
if (TOUCHUI && typeof document !== 'undefined') document.documentElement.classList.add('touch');
// styčníkové plechy (používateľ 30. 11.: „reálnejší tvar, bacha na hrúbku“): pozinkovaný plech 1,2 mm s radmi vylisovaných zubov – prelisy (tmavá štrbina + svetlá hrana zuba);
// UV platne sú v metroch → 1 dlaždica textúry = 40 × 40 mm
let GANG = null, GANGB = null;
// styčníkový plech (používateľ 30. 11.: „reálne“): pozinkovaný plech 1,2 mm s hustými radmi prelisov – štrbina po vyrazenom zube ~ 7 × 1,2 mm pozdĺž platne,
// rozostup 4 mm naprieč, rady striedavo posunuté; pri štrbine svetlá hrana a tieň; jemná zinková kresba. Reliéf aj cez bumpMap. Dlaždica = 16 × 16 mm.
function gangMat() {
  if (!GANG) { const N = 512, px = N / 16, mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; }, c = mk(), b = mk(), x = c.getContext('2d'), y = b.getContext('2d');
    x.fillStyle = '#C9D0D6'; x.fillRect(0, 0, N, N); y.fillStyle = '#FFFFFF'; y.fillRect(0, 0, N, N);
    for (let i = 0; i < 900; i++) { const r = (2 + Math.random() * 7) * px * 0.5, v = 196 + Math.floor(Math.random() * 26); x.fillStyle = `rgba(${v},${v + 4},${v + 8},.35)`; x.beginPath(); x.ellipse(Math.random() * N, Math.random() * N, r, r * (0.5 + Math.random() * 0.5), Math.random() * 3, 0, 7); x.fill(); }      // zinková kresba (kryštály)
    const L = 7 * px, W = 1.2 * px;
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) { const cy = (r + 0.5) * 4 * px, cx = q * 8 * px + (r % 2 ? 4 * px : 0) + 4 * px;
      [[x, '#3E454B'], [y, '#000000']].forEach(([g, col]) => { g.fillStyle = col; g.beginPath(); g.roundRect(cx - L / 2, cy - W / 2, L, W, W / 2); g.fill(); });
      x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(cx - L / 2, cy + W / 2, L, px * 0.35); x.fillStyle = 'rgba(40,46,52,.35)'; x.fillRect(cx - L / 2, cy - W / 2 - px * 0.4, L, px * 0.4);      // svetlá hrana zuba, tieň
      y.fillStyle = '#808080'; y.fillRect(cx - L / 2 - px * 0.3, cy - W / 2 - px * 0.5, L + px * 0.6, px * 0.5); }
    const T = cv => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1000 / 16, 1000 / 16); t.anisotropy = 8; return t; };
    GANG = T(c); GANG.colorSpace = THREE.SRGBColorSpace; GANGB = T(b); }
  return new THREE.MeshStandardMaterial({color: 0xFFFFFF, map: GANG, bumpMap: GANGB, bumpScale: 0.6, roughness: 0.42, metalness: 0.55, envMapIntensity: 0.85, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1});
}
/* 15. 12.: po kreslení – 3D znova z modelu (kamera ostane) */
function rebuild3d(fit) { if (!V3 || !V3.box) return; const b = V3.box, c = !fit && V3.cam && V3.ctl ? {p: V3.cam.position.clone(), t: V3.ctl.target.clone()} : null; disposeV3(); view3d(b); if (V3 && V3.pretty) { V3.pretty(true); V3.bg(bgCur()); }      /* pozadie a vzhľad ako po otvorení */ if (c && V3 && V3.cam) { V3.cam.position.copy(c.p); V3.ctl.target.copy(c.t); V3.ctl.update(); V3.need && V3.need(); } }
function disposeV3() { if (V3) { V3.dispose(); V3 = null; } }
// prievlak (stena so zvýšeným spodkom) v Pamire často pokračuje jedným kusom aj dovnútra domu (25WW22: prievlak terasy ide až k vnútornej stene) –
// časť, ktorá nadväzuje na plnú stenu, po prvú priečnu plnú stenu = plná stena; zvyšok ostáva prievlak (používateľ 30. 11.)
window.__beamSplit = (W, z) => beamSplit(W, z);
// farba pozadia 3D (malá ikonka pri Vrstvách): Auto = neutrálny grafit v práci / takmer čierna v prehliadači; 3 ďalšie predvoľby; vlastná farba (používateľ 30. 11.)
/* 14. 12. používateľ: v 3D len jedno pozadie, bez ikony na výber – pokojný neutrálny grafit (oči si oddýchnu, drevo aj kovanie na ňom dobre vidno) */
const BG3 = 0x1B1D21;
/* 14. 12. používateľ („reálne, ale úsporné na oči; priesvitné = hlavne vidieť spoje, krov rozumne, nie chaos“):
   PLNÉ – svetlé štúdio (jemný sivý prechod), čisté smrekové drevo s veľmi jemnou kresbou, hladká omietka (bez základovej dosky – používateľ ju nechce), zavetrenie ako drevené latky (farby druhov v režime zavetrenia), jemný opar do diaľky.
   PRIESVITNÉ – tmavé pozadie, krov plný v tmavej bridlicovej (pokojný, čitateľný – nič sa nevrství), spojovací materiál vždy navrchu, cez drevo. */
const WOOD3 = 0xFFF8EE, SOLID3 = 0xA9B88E,      /* krokvy, nárožné krokvy a iné prvky, ktoré nie sú väzníky (jeden prút bez styčníkových plechov) – zelenkavé ako impregnované drevo (používateľ 14. 12.: variant E) */ POM3 = 0xA98568, GHOST3 = 0x3A4049, BRW3 = 0xF2EEE6;
/* 14. 12. používateľ: zavetrenie farebné, ale rozumne – farba druhu stlmená smerom k drevu, s kresbou dreva (latky) */
const brCol = k => { const K = BR_KINDS.find(x => x.k === k); return K ? new THREE.Color(K.col).lerp(new THREE.Color(0xE6E3DD), 0.12).getHex() : BRW3; };
/* 14. 12. používateľ: výber pozadia (ikona pri Vrstvách) – platí pre Plné aj Spojovací */
const BG3P = [['svet', 'Svetlé', [['#E3E9F0', 0], ['#C2CBD5', 1]]], ['tmav', 'Tmavšie sivomodré', [['#C6CFD9', 0], ['#97A3B1', 1]]], ['zem', 'Obloha a zem', [['#DCE6F0', 0], ['#C9D3DD', 0.5], ['#B7B0A5', 0.75], ['#A49C90', 1]]],
  ['jedna', 'Jednofarebné', [['#D3DAE2', 0], ['#D3DAE2', 1]]], ['graf', 'Grafit', [['#2C3036', 0], ['#17191C', 1]]], ['cad', 'Ako v 2D (čierne)', [['#000000', 0], ['#000000', 1]]]];
const bgStops = () => { const v = LS('lnsm_vzk_bg3') || 'svet'; return (BG3P.find(x => x[0] === v) || BG3P[0])[2]; }, stopsCss = S => `linear-gradient(180deg,${S.map(([c, p]) => c + ' ' + Math.round(p * 100) + '%').join(',')})`;
const bgDark = () => { const c = new THREE.Color(bgStops()[0][0]); return c.r + c.g + c.b < 1.2; };
/* ZOBRAZENIE SPOJOVACÍ (14. 12. používateľ: „nie je to priesvitné; potrebujem vidieť aj steny a kotvy“): krov, pomúrnica, steny plné v pokojnej sivej („hlina“, svetlá alebo tmavá podľa pozadia), kovanie vo farbe detailu navrchu */
const CLAY = {l: {wood: 0xA4ABB4, edge: [0x6E7681, 0.45], pom: 0x9C8A72, wall: 0x969CA4, plate: 0x8C939C}, d: {wood: 0x4A515B, edge: [0x6B7684, 0.35], pom: 0x6E5C45, wall: 0x3A3E44, plate: 0x4A5058}};
const L3 = {pl: {bg: ['#E3E9F0', '#C2CBD5'], fog: 0xD0D7DF, edge: [0x7A6040, 0.3], wall: 0xF6F5F2, wallE: [0x8E959E, 0.55]},
  pri: {bg: ['#262A30', '#17191C'], edge: [0x6B7684, 0.35], pom: 0x6E5C45, plate: 0x4A5058, br: 0x4A515B}};

/* 14. 12. používateľ („textúra vyzerá ako tapeta“): smrek ako skutočné hobľované rezivo – dlhé jemné rovné vlákna s miernym zvlnením, široké svetlejšie a tmavšie pruhy
   letokruhov, jemný šum; bez vlnoviek a výrazných kresieb. Počíta sa raz po pixeloch (2048 × 256 = 1 dlaždica 2,4 m × 0,3 m). */
let WGRAIN = null; function woodGrain() { if (WGRAIN) return WGRAIN; const W2 = 4096, H2 = 512, cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; const g = cv.getContext('2d'), im = g.createImageData(W2, H2), D = im.data;
  let s = 12345; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, P = Float32Array.from({length: 8192}, rnd);
  const n1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = P[i & 8191], b = P[(i + 1) & 8191]; return a + (b - a) * u; };
  /* hobľovaný smrek: nepravidelné letokruhy (rôzne rozostupy a sila), dlhé oblúky vlákien, vlákna sa ohýbajú okolo sukov, póry, pozdĺž dĺžky jemne teplejšie / chladnejšie miesta;
     1 dlaždica = 4,8 m × 0,3 m (bez opakovania na bežnom prvku) */
  const K = [[900, 180, 14], [2600, 360, 10], [3500, 120, 8]];
  for (let y = 0; y < H2; y++) { const a1 = n1(y * 0.004) * 3, a2 = 0.4 + n1(y * 0.01 + 1);
    for (let x = 0; x < W2; x++) { const xf = x / W2 * 2; let dk = 0; for (const [kx, ky, r] of K) { const dd = Math.hypot((x - kx) / 3.2, y - ky); dk += (y - ky) / Math.max(dd, 1) * r * 2.2 * Math.exp(-((dd / (r * 3.5)) ** 2)); }
      const yy = y + (n1(xf * 3 + a1) - 0.5) * 40 * a2 + (n1(xf * 11 + y * 0.02) - 0.5) * 4 + dk;
      const ph = yy * 0.28 + n1(yy * 0.04) * 9 + n1(yy * 0.009 + 2) * 30, sn = Math.abs(Math.sin(ph)), ring = Math.pow(sn, 14), inten = 0.35 + 0.65 * n1(ph / Math.PI * 0.7 + 11);
      const k = 1 - ring * inten * 0.13 - sn * sn * sn * 0.02 + (n1(yy * 0.015 + 3) - 0.5) * 0.05 + (n1(x / W2 * 80 + yy * 1.6) - 0.5) * 0.03 - (rnd() < 0.003 ? 0.03 : 0) + (rnd() - 0.5) * 0.01,      /* 14. 12. používateľ: kresba menej výrazná */ tn = (n1(xf * 1.5 + 7) - 0.5) * 0.06, o = (y * W2 + x) * 4;
      D[o] = 226 * k * (1 + tn * 0.5); D[o + 1] = 196 * (k * 0.98 + 0.02); D[o + 2] = 146 * (k * 0.92 + 0.08) * (1 - tn); D[o + 3] = 255; } }
  g.putImageData(im, 0, 0);
  K.forEach(([kx, ky, r]) => { const rg = g.createRadialGradient(kx, ky, 0, kx, ky, r * 1.9); rg.addColorStop(0, 'rgba(110,68,32,.7)'); rg.addColorStop(0.45, 'rgba(145,98,52,.55)'); rg.addColorStop(0.8, 'rgba(175,128,75,.25)'); rg.addColorStop(1, 'rgba(165,115,62,0)'); g.save(); g.translate(kx, ky); g.scale(1.7, 1); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, r * 1.9, 0, 7); g.fill(); g.restore(); });      /* suky */
  const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1 / 4.8, 1 / 0.3); tx.anisotropy = 8; tx.colorSpace = THREE.SRGBColorSpace; return (WGRAIN = tx); }      /* drevo väzníkov (smrek KVH), pomúrnica (tmavšia, odlíši sa), priesvitné drevo (studený svetlý tieň) */
const bgCur = () => BG3;
function beamSplit(WS, zm) { const out = [], full = WS.map((w, i) => ({w, i})).filter(o => o.w.poly && o.w.poly.length >= 4 && !((o.w.zb != null ? o.w.zb : zm) > -1000));
  const inP = (P, x, y, g) => { const xs = P.map(q => q[0]), ys = P.map(q => q[1]); if (x < Math.min(...xs) - g || x > Math.max(...xs) + g || y < Math.min(...ys) - g || y > Math.max(...ys) + g) return false; let c = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) { const p = P[a], q = P[b]; if ((p[1] > y) !== (q[1] > y) && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) c = !c; } return c || g > 0 && P.some((p, k) => { const q = P[(k + 1) % P.length], dx = q[0] - p[0], dy = q[1] - p[1], L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / L2)); return Math.hypot(p[0] + dx * t - x, p[1] + dy * t - y) <= g; }); };
  WS.forEach((w, i) => { const P = w.poly, beam = P && P.length === 4 && (w.zb != null ? w.zb : zm) > -1000; if (!beam) { out.push([w, i]); return; }
    const S = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], E = [(P[3][0] + P[2][0]) / 2, (P[3][1] + P[2][1]) / 2], L = Math.hypot(E[0] - S[0], E[1] - S[1]); if (L < 300) { out.push([w, i]); return; }
    const d = [(E[0] - S[0]) / L, (E[1] - S[1]) / L], hw = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) / 2, at = t => [S[0] + d[0] * t, S[1] + d[1] * t];
    const longPar = Q => { const ts = Q.map(q => (q[0] - S[0]) * d[0] + (q[1] - S[1]) * d[1]), ls = Q.map(q => (q[0] - S[0]) * -d[1] + (q[1] - S[1]) * d[0]), a = Math.max(...ts) - Math.min(...ts), b = Math.max(...ls) - Math.min(...ls); return a > 1000 && a > 3 * b; };
    const touches = t => full.some(o => o.i !== i && longPar(o.w.poly) && inP(o.w.poly, ...at(t), 25));      /* nadväzuje na plnú stenu v tom istom smere (nie stĺp) */
    // priečne plné steny cez pás prievlaku → poloha (od, do) po osi
    const cross = full.filter(o => o.i !== i).map(o => { const Q = o.w.poly, ts = Q.map(q => (q[0] - S[0]) * d[0] + (q[1] - S[1]) * d[1]), ls = Q.map(q => (q[0] - S[0]) * -d[1] + (q[1] - S[1]) * d[0]);
      if (Math.min(...ls) > hw + 25 || Math.max(...ls) < -hw - 25) return null; const a = Math.min(...ts), b = Math.max(...ts); if (b - a > L * 0.9) return null; return [a, b]; }).filter(Boolean);
    let cut = null;
    if (touches(0)) { const c = cross.filter(([a]) => a > 150 && a < L - 150).sort((x, y) => x[0] - y[0])[0]; if (c) cut = {full: [0, Math.min(L, c[1])], beam: [Math.min(L, c[1]), L]}; }
    if (!cut && touches(L)) { const c = cross.filter(([, b]) => b < L - 150 && b > 150).sort((x, y) => y[1] - x[1])[0]; if (c) cut = {full: [Math.max(0, c[0]), L], beam: [0, Math.max(0, c[0])]}; }
    if (!cut) { out.push([w, i]); return; }
    const piece = ([a, b]) => { const f = t => t / L, l = (p, q, t) => [p[0] + (q[0] - p[0]) * f(t), p[1] + (q[1] - p[1]) * f(t)]; return [l(P[0], P[3], a), l(P[1], P[2], a), l(P[1], P[2], b), l(P[0], P[3], b)]; };
    if (cut.full[1] - cut.full[0] > 20) out.push([Object.assign({}, w, {poly: piece(cut.full), zb: zm}), i]);
    if (cut.beam[1] - cut.beam[0] > 20) out.push([Object.assign({}, w, {poly: piece(cut.beam)}), i]); });
  return out; }
/* obnova pripraveného 3D (výber, pomúrnica, spoje, paleta) – s meraním jednotlivých častí (časy v D – na ladenie) */
function upd3d() { const D = [], T = (n, f) => { const t0 = performance.now(); try { return f(); } finally { D.push([n, performance.now() - t0]); } };
  T('výber', () => V3.sel(VZ.sel));
  try { const ps = T('pomúrnica?', () => JSON.stringify(POME.m)); if (VZ.pomSt !== ps) { VZ.pomSt = ps; T('pomúrnica', () => V3.spL.pomSync()); VZ.rbSig = T('spoje?', rbSig); }
    else if (!VZ.noRb) { const s = T('spoje?', rbSig); if (s !== VZ.rbSig) { T('spoje', () => V3.spL.rebuild()); VZ.rbSig = T('spoje?', rbSig); } }
    T('paleta', () => V3.palDraw()); } catch (e) { console.error(e); } }
function view3d(box) {
  if (V3 && V3.box === box && !VZ._3dDirty) { if (V3.wake) V3.wake(); upd3d(); V3.need(); return; }      /* 18. 12. používateľ: „ak posuniem stenu v 2D, má sa to objaviť aj v 3D“ – po zmene modelu v 2D sa 3D postaví nanovo */
  if (V3 && V3.box === box && V3.cam && V3.ctl) VZ._cam3 = {p: V3.cam.position.clone(), t: V3.ctl.target.clone()}; VZ._3dDirty = false;      /* 13. 12.: pomúrnica upravená v 2D → 3D */
  disposeV3();
  const R = VZ.R, renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance'});      // d380: bez blikania tenkých plechov a hláv skrutiek na dreve
  renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));      /* 14. 12. („hrany rozmazané“): plátno v rozlíšení obrazovky (pri zväčšení vo Windows 125 – 150 % bolo rozmazané), najviac 1,5× – nech to nezaťaží */
  renderer.setClearColor(0x000000, 0); box.appendChild(renderer.domElement);      /* 14. 12.: pozadie kreslí prehliadač (plynulý prechod bez pruhov a čiarok) */
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.05, 2000); cam.up.set(0, 0, 1);
  /* 14. 12.: pozadie = prechod kreslený v grafike na celú plochu (každý bod zvlášť, s jemným rozptýlením) – bez čiarok a schodíkov, funguje na každom počítači */
  const BGU = {uC: {value: [0, 1, 2, 3].map(() => new THREE.Color())}, uP: {value: [0, 1, 1, 1]}, uN: {value: 2}, uH: {value: 1}};
  const bgq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({uniforms: BGU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform vec3 uC[4]; uniform float uP[4]; uniform int uN; uniform float uH; void main(){ float t = 1.0 - gl_FragCoord.y / uH; vec3 c = uC[0]; for (int i = 1; i < 4; i++) { if (i < uN) c = mix(c, uC[i], clamp((t - uP[i - 1]) / max(1e-4, uP[i] - uP[i - 1]), 0.0, 1.0)); } float d = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n gl_FragColor.rgb += d / 255.0; }'}));
  bgq.frustumCulled = false; bgq.renderOrder = -1e6; bgq.raycast = () => {}; bgq.userData.bgq = 1; scene.add(bgq);
  const bgQuad = S => { S.forEach(([c, p], i) => { BGU.uC.value[i].set(c); BGU.uP.value[i] = p; }); BGU.uN.value = S.length; try { need = true; } catch (e) { /* pred inicializáciou */ } };
  bgQuad(bgStops());
  // svetlo: čitateľné za každých podmienok (aj tablet na slnku) a pritom reálne – mäkké okolie (odrazy na pozinku), slnko na tvar a „čelovka“ od kamery, aby strana, na ktorú sa pozeráš, nebola nikdy v tme
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8d98a4, 1.15)); const sun = new THREE.DirectionalLight(0xfff6e8, 1.5); sun.position.set(-30, -40, 60); scene.add(sun);
  const head = new THREE.DirectionalLight(0xffffff, 0.45); scene.add(head, head.target);
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose(); } catch (e) {}
  const W = (S, v) => { const w = toWorld(S, v); return [w[0] / 1000, w[1] / 1000, w[2] / 1000]; }, G = new THREE.Group(); scene.add(G);
  const per = {}, perE = {}, perP = {}, MEM = [];
  /* 14. 12. používateľ: plné zobrazenie reálne a príjemné – smrekové drevo (KVH), každý väzník nepatrne iný odtieň (susedné sa dajú rozlíšiť), pomúrnica tmavšia */
  const hsh = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }, woodOf = mk => { const k = ((hsh(mk) % 1000) / 1000 - 0.5) * 0.07, F0 = R.byMark[mk], solid = F0 && (F0.members || []).length <= 1 && !(F0.plates || []).length, c = new THREE.Color(solid ? SOLID3 : WOOD3); c.offsetHSL(k * 0.12, k * 0.25, k * 0.45); return c.getHex(); };
  R.sol.forEach((S, si) => { const F = R.byMark[S.tm]; if (!F) return;
    ((SPS._edSol && SPS._edSol(S, si)) || S.members).forEach((m, i) => { const sg = solidGeo(m, S, W, i + si * 3),      /* 17. 12.: upravený väzník (rez) aj v 3D */ id = MEM.length, n = sg.attributes.position.count; sg.setAttribute('aMid', new THREE.BufferAttribute(new Float32Array(n).fill(id), 1));      /* číslo prútu – kontrola typu robí priesvitné celé prúty so spojom (2. 12.) */
      const ax = m.axis ? [W(S, [m.axis[0], m.axis[1], 0]), W(S, [m.axis[2], m.axis[3], 0])] : null; MEM.push({si, a: ax ? ax[0] : null, b: ax ? ax[1] : null, r: (m.depth || 100) / 2000, role: /Horn/.test(m.kind || '') ? 'hp' : /Doln|Spodn/.test(m.kind || '') ? 'sp' : 'dg'}); (per[S.tm] = per[S.tm] || []).push(sg); (perE[S.tm] = perE[S.tm] || []).push(solidEdges(m, S, W)); });
    const tn = F.members.length && F.members.every(m => m.sd), hd = tn ? Math.max(...F.members.map(m => m.depth)) / 2 : 0;
    (S.plates || F.plates || []).forEach(p => { if (!p.at) return; [-1, 1].forEach(sd => { const pg = tn ? plateGeoT(p, sd, S, W, hd) : plateGeoW(p, sd, S, W), id = MEM.length; pg.setAttribute('aMid', new THREE.BufferAttribute(new Float32Array(pg.attributes.position.count).fill(id), 1)); pg.computeBoundingBox(); MEM.push({si, box: pg.boundingBox.clone().expandByScalar(0.012)}); (perP[S.tm] = perP[S.tm] || []).push(pg); }); }); });      /* styčníkový plech pri spoji tiež priesvitný (2. 12.) */
  // rez na stavbe: priesvitná oranžová oblasť cez celú hrúbku väzníka
  const scG = []; R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || !F.site) return; F.site.forEach(Q => { const sh = new THREE.Shape(Q.map(p => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(sh, {depth: 2 * S.w2 + 6, bevelEnabled: false}), a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { const w = W(S, [a.getX(i), a.getY(i), a.getZ(i) - S.w2 - 3]); a.setXYZ(i, w[0], w[1], w[2]); } g.computeVertexNormals(); scG.push(g); }); });
  const meshes = [], mats = {};
  /* 14. 12. používateľ (stena sa nemá strácať v pozadí): tenký sivý obrys hrán steny */
  const wallEdgesJoin = WE => {      /* 19. 12. používateľ: „stenu oddeľuješ čiarou ako keby to bola pomúrnica – nerob to“: hrana, ktorá leží vnútri spojených stien (styk, roh, rovná plocha cez dve steny), sa nekreslí */
    const inP = (Q, x, y) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { if ((Q[i][1] > y) !== (Q[j][1] > y) && x < (Q[j][0] - Q[i][0]) * (y - Q[i][1]) / (Q[j][1] - Q[i][1]) + Q[i][0]) c = !c; } return c; };
    const ins = (x, y, z) => WE.some(w => z >= w.z0 - 1e-4 && z <= w.z1 + 1e-4 && inP(w.P, x, y)), e = 0.012;
    WE.forEach(({wm}) => { const eg = new THREE.EdgesGeometry(wm.geometry, 30), A = eg.attributes.position, K = [];
      for (let i = 0; i < A.count; i += 2) { const a = [A.getX(i), A.getY(i), A.getZ(i)], b = [A.getX(i + 1), A.getY(i + 1), A.getZ(i + 1)], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let drop = false;
        if (L > 1e-5) { const n = [-(b[1] - a[1]) / L * e, (b[0] - a[0]) / L * e]; drop = ins(m[0] + n[0], m[1] + n[1], m[2]) && ins(m[0] - n[0], m[1] - n[1], m[2]); }      /* vodorovná hrana: plocha steny na oboch stranách */
        else { const q = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => ins(a[0] + sx * e, a[1] + sy * e, m[2])), c = q.filter(Boolean).length; drop = c === 4 || (c === 2 && (q[0] === q[1] || q[1] === q[2])); }      /* zvislá hrana: len skutočný roh (1 alebo 3 štvrtiny vnútri) */
        if (!drop) K.push(...a, ...b); }
      eg.dispose(); if (!K.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(K, 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({color: L3.pl.wallE[0], transparent: true, opacity: L3.pl.wallE[1]})); l.userData.wallE = 1; if (wm.userData.wid) l.userData.wid = wm.userData.wid; l.raycast = () => {}; G.add(l); }); };
  
  Object.entries(per).forEach(([mk, L]) => { const g = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!g) return;
    const wc = woodOf(mk), mat = mats[mk] = new THREE.MeshStandardMaterial({color: wc, map: woodGrain(), roughness: 0.85, metalness: 0, envMapIntensity: 0.55, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1}); mat.userData.base = wc;
    const me = new THREE.Mesh(g, mat); me.userData.mk = mk; G.add(me); meshes.push(me);
    const E = perE[mk]; if (E && E.length) { const eg = mergeGeometries(E, false); E.forEach(q => q.dispose()); if (eg) { const ls = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: L3.pl.edge[0], transparent: true, opacity: L3.pl.edge[1]})); ls.userData.mkE = mk; G.add(ls); } }
    const P = perP[mk]; if (P && P.length) { const pg = mergeGeometries(P, false); P.forEach(q => q.dispose()); if (pg) { const pme = new THREE.Mesh(pg, gangMat()); pme.userData.plt = 1; G.add(pme); } } });
  if (scG.length) { const g = mergeGeometries(scG, false); scG.forEach(q => q.dispose()); G.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: 0xFF8A00, emissive: 0x6A3000, transparent: true, opacity: 0.55, depthWrite: false}))); }
  // steny a pomúrnice (ako layer3d.addWalls): v Pamire sú všetky steny nosné (aj stĺpy = krátke steny); pomúrnica podľa vrstvy steny (pl šírka, ph výška, gap medzera pod väzníkom),
  // staršie súbory bez vrstvy: na stene s prenosom zaťaženia pomúrnica 145 × 45 pod ±0; komín (malá skupina tenkých stien) nad strechu
  /* 15. 12. používateľ („zmazal som steny a ostali tam“): steny sa dajú prestavať samostatne – po každej zmene kreslenia */
  let WALLG = []; const buildWalls = () => { WALLG.forEach(o => { G.remove(o); if (o.geometry) o.geometry.dispose(); }); WALLG = []; const n0 = G.children.length, WE = [];      /* hrany stien sa kreslia až na konci – bez čiar medzi spojenými stenami */
  { const WS = R.pmr.layout.walls || [], CH = chimneysOf(WS), zbs = WS.map(w => w.zb).filter(v => v != null), zm = zbs.length ? zbs.sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : -3000;
    const ext = (P, z, h) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0] / 1000, p[1] / 1000))), {depth: h, bevelEnabled: false}); g.translate(0, 0, z); return g; };
    const zTop = Math.max(0, ...R.sol.flatMap(S => S.members.flatMap(m => m.V.map(v => W(S, v)[2]))));
    beamSplit(WS, zm).forEach(([w, i]) => { if (!w.poly || w.poly.length < 3) return; const zb = (w.zb != null ? w.zb : zm) / 1000;      /* stena so zvýšeným spodkom (Pamir zb −300) = nosník nad otvorom / medzi stĺpmi – tak to má byť (používateľ 30. 11.) */
      if (CH.has(i)) { G.add(new THREE.Mesh(ext(w.poly, zb, zTop + 0.5 - zb), new THREE.MeshStandardMaterial({color: 0x9C5E48, roughness: 0.95}))); return; }
      const lay = w.pl != null || w.gap != null, ph = lay ? (w.ph || 0) / 1000 : 0.045, wt = ((w.zt || 0) - (lay ? (w.gap || 0) : 0)) / 1000, mt = wt - (lay ? ph : 0.045);
      /* 14. 12. používateľ: kde je to jednoznačne stĺp alebo nosník (nie stena), betón – nosník = stena so zvýšeným spodkom, stĺp = pôdorys najviac 600 × 600 mm */
      const xs = w.poly.map(q => q[0]), ys = w.poly.map(q => q[1]), col = Math.max(...xs) - Math.min(...xs) <= 600 && Math.max(...ys) - Math.min(...ys) <= 600, beam = (!w.drw || w.imp != null) && w.zb != null && w.zb > zm + 50;      /* nakreslená stena vyššieho podlažia nie je nosník */
      if (w.timber) { const px = new THREE.Mesh(ext(w.poly, zb, Math.max(0.05, (w.zt || 0) / 1000 - zb)), new THREE.MeshBasicMaterial({transparent: true, opacity: 0.05, colorWrite: false, depthWrite: false})); px.userData.navProxy = 1; G.add(px); }      /* stĺpiková stena: neviditeľné teleso – koliesko sa zastaví na stene, nepreskočí medzi stĺpikmi */
      if (!w.timber) { const wm = new THREE.Mesh(ext(w.poly, zb, Math.max(0.05, mt - zb) - 0.001), col || beam ? concreteMat() : plasterMat()); wm.userData.wall = 1; if (w.drw) wm.userData.wid = 'W' + w.drw; if (col || beam) wm.userData.conc = 1; G.add(wm); WE.push({wm, P: w.poly.map(q => [q[0] / 1000, q[1] / 1000]), z0: zb, z1: Math.max(zb + 0.05, mt - 0.001)}); }
      });
    try { VZ.rohy = stenyRohy(WS.filter((w, i) => !CH.has(i) && !w.timber), zm); VZ.rohy.forEach(r => { const w = r.A, lay = w.pl != null || w.gap != null, mt = r.lintel ? r.top / 1000 : ((w.zt || 0) - (lay ? (w.gap || 0) + (w.ph || 0) : 45)) / 1000, zb = r.zb / 1000;      /* 13. 12.: chýbajúci štvorec v rohu dvoch stien */
      const wm = new THREE.Mesh(ext(r.poly, zb, Math.max(0.05, mt - zb) - 0.001), plasterMat()); wm.userData.wall = 1; G.add(wm); WE.push({wm, P: r.poly.map(q => [q[0] / 1000, q[1] / 1000]), z0: zb, z1: Math.max(zb + 0.05, mt - 0.001)}); }); } catch (e) { console.warn('rohy stien', e); } }
    wallEdgesJoin(WE);
  G.children.slice(n0).forEach(o => WALLG.push(o)); }; buildWalls();
  // POMÚRNICA zo spoločného tvaru (platesOf – aj s úpravami používateľa: predĺženie, rezy, zmazanie); dá sa prestavať samostatne bez celého 3D
  let POMG = []; const pomExt = (P, z, h) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0] / 1000, p[1] / 1000))), {depth: h, bevelEnabled: false}); g.translate(0, 0, z); return g; };
  const buildPom = () => { POMG.forEach(o => { G.remove(o); o.geometry.dispose(); }); POMG = []; const PG = [], CP = [];
    platesOf(R).forEach(p => { if (((R.pmr.layout.walls || [])[p.i] || {}).timber) return;      /* stĺpiková stena: horný prah je v ráme steny */ const h = (p.ph || 45) / 1000, z0 = p.top / 1000 - h; const pe = [(p.B[0] - p.A[0]), (p.B[1] - p.A[1])], pl = Math.hypot(pe[0], pe[1]) || 1, ue = [pe[0] / pl, pe[1] / pl]; p.pieces.forEach(q => { const pg = pomExt(q.quad, z0, h), ps = pg.attributes.position, uv = pg.attributes.uv; for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i); uv.setXY(i, x * ue[0] + y * ue[1], -x * ue[1] + y * ue[0] + z * 2); } PG.push(pg);      /* 14. 12.: kresba dreva po osi pomúrnice */ if (p.n2 > 1) { const a = [(q.quad[0][0] + q.quad[1][0]) / 2, (q.quad[0][1] + q.quad[1][1]) / 2], b = [(q.quad[2][0] + q.quad[3][0]) / 2, (q.quad[2][1] + q.quad[3][1]) / 2], zt = z0 + h + 0.0008; CP.push(new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt)); } });      /* dvojitá: škára v strede */ const L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1;      /* každý kus samostatne – medzi nimi môže byť medzera */
      p.cuts.forEach(([d, d1]) => { if (d1 - d > 1 || d <= 0 || d >= L) return; const u = [(p.B[0] - p.A[0]) / L, (p.B[1] - p.A[1]) / L], m = [p.A[0] + u[0] * d, p.A[1] + u[1] * d], a = [m[0] - u[1] * p.hw, m[1] + u[0] * p.hw], b = [m[0] + u[1] * p.hw, m[1] - u[0] * p.hw], zt = z0 + h + 0.0008;      /* styk na tupo (kusy sa dotýkajú) */
        CP.push(new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt), new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(a[0] / 1000, a[1] / 1000, z0), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, z0)); }); });
    if (PG.length) { const g = mergeGeometries(PG, false); PG.forEach(q => q.dispose()); if (g) { const pm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: POM3, map: woodGrain(), roughness: 0.85, envMapIntensity: 0.5})); pm.material.userData.base = POM3; pm.userData.pom = 1; G.add(pm); POMG.push(pm); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineBasicMaterial({color: 0x5A4630, transparent: true, opacity: 0.5})); G.add(ed); POMG.push(ed); } }
    if (CP.length) { const cl = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(CP), new THREE.LineBasicMaterial({color: 0x1A1208})); cl.userData.pomCut = 1; G.add(cl); POMG.push(cl); }      /* styk = tmavá čiara cez pomúrnicu */
    try { need = true; } catch (e) { /* pred inicializáciou */ } };
  buildPom();
  // REŽIM POMÚRNICE (1. 12.): väzníky a murivo stlmené, pomúrnice plné a svetlé – dobre vidno, s čím pracuješ
  const pomLook = o => { if (!o.isMesh || !o.userData.pom) return; const m = o.material; m.transparent = false; m.opacity = 1; m.depthWrite = true; m.color.set(POMON ? 0xF0C27A : POM3); if (m.emissive) m.emissive.set(POMON ? 0x3A2A10 : 0x000000); };      /* len nová pomúrnica – bez prekreslenia celej scény (rez / zmazanie trvali 5 s, 1. 12.) */
  /* REŽIM ZAVETRENIA (2. 12.): väzníky tmavé priesvitné ako pri pomúrnici, zavetrenie plné vo farbe druhu; spoje skryté */
  let ZAVON = false; const zavLook = () => { Object.values(BRG).forEach(g => g.traverse(o => { if (!o.isMesh) return; const m = o.material; if (o.userData.brk) { m.color.setHex(ZAVON ? BR_KINDS.find(K => K.k === o.userData.brk).col : SPS.xrayOn ? L3.pri.br : brCol(o.userData.brk)); m.map = null; m.needsUpdate = true; } m.transparent = false; m.opacity = 1; m.depthWrite = true; if (m.emissive) m.emissive.set(ZAVON ? 0x202020 : 0x000000); })); };
  /* REŽIM ZAVETRENIA – SCHÉMA (2. 12., schválené: návrh 4.4): väzníky ako osi prútov, prúty pre zvolený typ svetlé rúrky, ostatné tmavé čiary podľa pásu;
     drevo je skryté, ale lúč naň stále mieri (latka sa kladie na skutočnú plochu prútu) */
  let ZSG = null; const zavSchema = role => { if (ZSG) { G.remove(ZSG); ZSG.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); ZSG = null; } if (!role) return; ZSG = new THREE.Group(); ZSG.userData.zsg = 1;
    const DIM = {hp: 0x2F5A36, sp: 0x2A4A78, dg: 0x56524C}, by = {}, L = MEM.filter(m => m.a && m.role === role);
    MEM.forEach(m => { if (!m.a || m.role === role) return; (by[m.role] = by[m.role] || []).push(new THREE.Vector3(...m.a), new THREE.Vector3(...m.b)); });
    Object.entries(by).forEach(([r, P]) => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(P), new THREE.LineBasicMaterial({color: DIM[r] || 0x56524C})); l.raycast = () => {}; ZSG.add(l); });
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({color: 0xEDE9E0, roughness: 0.6}), L.length), M4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    L.forEach((m, i) => { const a = new THREE.Vector3(...m.a), b = new THREE.Vector3(...m.b), d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()); M4.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(l, 0.022, 0.022)); im.setMatrixAt(i, M4); }); im.raycast = () => {}; ZSG.add(im); G.add(ZSG); need = true; };
  const zavMode = on => { ZAVON = on; zavLook(); G.traverse(o => { if (o.isMesh && (o.userData.mk || o.userData.plt)) o.visible = !on; if (o.userData.mkE) o.visible = !on; }); if (!on) zavSchema(null);
    Object.entries(BRG).forEach(([k, g]) => { g.visible = on ? true : VZ.brOn[k] !== false; }); need = true; };
  let POMON = false; const pomMode = on => { POMON = on; try { TU.uN.value = 0; tint(on); } catch (e) { /* pred inicializáciou */ } G.traverse(o => { if (!o.isMesh) return; const m = o.material;      /* väzníky tmavosivé ako pri kontrole spojov, priesvitné (1. 12.) */
      if (on && !o.userData.pom && !o.userData.spid && (o.userData.mk || o.userData.plt)) { m.transparent = true; m.opacity = 0.4; m.depthWrite = false; m.needsUpdate = true; }
      if (o.userData.pom) { m.transparent = false; m.opacity = 1; m.depthWrite = true; m.color.set(on ? 0xF0C27A : POM3); if (m.emissive) m.emissive.set(on ? 0x3A2A10 : 0x000000); m.needsUpdate = true; }
      else if (o.userData.wall && on) { m.transparent = true; m.opacity = 0.45; m.depthWrite = true; m.needsUpdate = true; } }); try { need = true; } catch (e) { /* */ } };
  // zavetrenie (Pamir LayoutBrace): druh podľa polohy voči väzníkom, natočenie prierezu z Pamiru (spodný pás vždy naplocho), skupiny sa dajú vypnúť
  const BRG = {}; BR_KINDS.forEach(K => { const g = new THREE.Group(); g.visible = VZ.brOn[K.k] !== false; BRG[K.k] = g; G.add(g); });
  const buildBr = () => { Object.values(BRG).forEach(g => g.children.slice().forEach(o => { g.remove(o); o.geometry.dispose(); o.material.dispose(); }));      /* prestavba zavetrenia po úprave (2. 12.) */
  (R.pmr.layout.braces || []).forEach((q, bi) => { if (!q.a || !q.b || q.del) return; const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]); if (L < 100) return;
    const k = brKind(R, q), A = braceAxes(q, k), V = v => new THREE.Vector3(v[0], v[1], v[2]);
    const geo = new THREE.BoxGeometry(L / 1000, A.h / 1000, A.t / 1000), m4 = new THREE.Matrix4().makeBasis(V(A.X), V(A.H), V(A.T)); m4.setPosition((q.a[0] + q.b[0]) / 2000, (q.a[1] + q.b[1]) / 2000, (q.a[2] + q.b[2]) / 2000); geo.applyMatrix4(m4);
    const me = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: ZAVON ? BR_KINDS.find(K => K.k === k).col : brCol(k), map: null, roughness: 0.85})); me.userData.brk = k;      /* latky ako drevo; farby druhov v režime zavetrenia */      /* 14. 12.: farba druhu ostáva, o niečo tlmenejšia – príjemnejšie pre oči */ me.userData.br = 1; me.userData.bi = bi; BRG[k].add(me); }); if (ZAVON) zavLook(); }; buildBr();
  { const cnt = {}; (R.pmr.layout.braces || []).forEach(q => { if (q.del) return; const k = brKind(R, q); cnt[k] = (cnt[k] || 0) + 1; }); const KS = BR_KINDS.filter(K => cnt[K.k]);
    const bar = document.createElement('div'); bar.className = 'ws-tools';
    bar.innerHTML = `<button data-home title="celá strecha (Home)"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><span class="ws-bgw"><button data-bgc title="pozadie"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.3" r="1.2" fill="currentColor"/><circle cx="15" cy="7.6" r="1.2" fill="currentColor"/></svg></button><div class="ws-bgp"></div></span><button data-sym2 class="${SPS.nosym ? '' : 'on'}" title="označenia detailov – zobraziť / skryť">Symboly</button>${VZ.work ? `<button data-pomt title="režim pomúrnice – zapnúť / vypnúť (predĺžiť, skrátiť, rozrezať)"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M2.5 6.5h19v4h-19z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3.5 10.5v9h17v-9M3.5 15h17M8 10.5V15M15 10.5V15M11.5 15v4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button data-zavt title="režim zavetrenia – kresliť a upravovať zavetrenie"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M3 20L12 4l9 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-opacity=".55"/><path d="M3 20h18" stroke="currentColor" stroke-width="1.4" stroke-opacity=".55"/><path d="M5.5 15.5L17 9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>` : ''}${KS.length ? `<div class="ws-lyw"><button data-layall class="${KS.some(K => VZ.brOn[K.k] !== false) ? '' : 'off'}" title="zavetrenie – všetko vypnúť / zapnúť naraz"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.3" fill="currentColor"/><path class="eo" d="M3 17 17 3" stroke="currentColor" stroke-width="1.6"/></svg></button><button data-lay title="vrstvy – zavetrenie">Vrstvy</button><div class="ws-lay"><b>Zavetrenie</b>${KS.map(K => `<label><input type="checkbox" data-br="${K.k}"${VZ.brOn[K.k] !== false ? ' checked' : ''}><i style="background:${K.css}"></i>${K.n}<small>${cnt[K.k]}</small></label>`).join('')}</div></div>` : ''}`;
    const tkb = document.createElement('div'); tkb.className = 'ws-tools ws-touch'; if (TOUCHUI) { box.appendChild(tkb); tkb.addEventListener('pointerdown', ev => ev.stopPropagation()); } if (TOUCHUI) tkb.insertAdjacentHTML('beforeend', `<button data-tk="shift" class="ws-tk${(window.__vzkTouch || {}).shift ? ' on' : ''}" title="Viac naraz – pridávať do výberu a prichytávať (ako Shift)">⇧ Viac</button><button data-tk="Escape" class="ws-tk" title="Ukončiť kladenie / zrušiť výber (Esc)">Hotovo</button><button data-tk="Delete" class="ws-tk ws-tkdel" title="Zmazať vybrané (Delete)">Zmazať</button>`);
    box.appendChild(bar); bar.addEventListener('pointerdown', ev => ev.stopPropagation());
    tkb.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { const k = b.dataset.tk, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
      if (k === 'shift') { VT.shift = !VT.shift; b.classList.toggle('on', VT.shift); return; }
      window.dispatchEvent(new KeyboardEvent('keydown', {key: k, code: k, bubbles: true})); if (k === 'Escape' && VT.shift) { VT.shift = false; tkb.querySelector('[data-tk="shift"]').classList.remove('on'); } });
    { const bb = bar.querySelector('[data-bgc]'), bp = bar.querySelector('.ws-bgp'), cur = () => LS('lnsm_vzk_bg3') || 'svet';
      const paint = () => { bp.innerHTML = `<b>Pozadie</b><div class="bgs">${BG3P.map(([k, n, css]) => `<button data-bgv="${k}" class="${cur() === k ? 'on' : ''}" title="${n}"><i style="background:${stopsCss(css)}"></i><span>${n}</span></button>`).join('')}</div>`;
        bp.querySelectorAll('[data-bgv]').forEach(b => b.onclick = () => { LSset('lnsm_vzk_bg3', b.dataset.bgv); if (SPS.xrayOn && SPS.xrayOp == null) xray(true); else bgSet(); paint(); }); };      /* Spojovací: sivá „hlina“ svetlá / tmavá podľa pozadia */
      if (bb) { bb.onclick = ev => { ev.stopPropagation(); const op = !bp.classList.contains('open'); if (op) paint(); bp.classList.toggle('open', op); }; document.addEventListener('pointerdown', ev => { if (!ev.target.closest || !ev.target.closest('.ws-bgw')) bp.classList.remove('open'); }); } }
    { const sb = bar.querySelector('[data-sym2]'); if (sb) sb.onclick = () => { SPS.nosym = !SPS.nosym; sb.classList.toggle('on', !SPS.nosym); spL.rebuild(); need = true; }; }
    { const zb = bar.querySelector('[data-zavt]'), pb0 = bar.querySelector('[data-pomt]'); if (zb) zb.onclick = () => { const on = !spL.zavt.on(); if (on) { spL.setTool(null); if (spL.pomt.on()) { spL.pomt.setOn(false); if (pb0) pb0.classList.remove('on'); } } spL.zavt.setOn(on); zb.classList.toggle('on', spL.zavt.on()); need = true; }; }      /* režim zavetrenia (2. 12.) */
    { const pb = bar.querySelector('[data-pomt]'); if (pb) pb.onclick = () => { const on = !spL.pomt.on(); if (on) { spL.setTool(null); if (spL.zavt.on()) { spL.zavt.setOn(false); const zb = bar.querySelector('[data-zavt]'); if (zb) zb.classList.remove('on'); } } spL.pomt.setOn(on); pb.classList.toggle('on', spL.pomt.on()); need = true; }; }      /* režim pomúrnice vedľa Vrstiev (1. 12.) */
    const ly = bar.querySelector('[data-lay]'); if (ly) ly.onclick = () => bar.querySelector('.ws-lyw').classList.toggle('open');
    bar.querySelector('[data-home]').onclick = () => home();
    if (ROLE === 'pro') { bar.insertAdjacentHTML('afterbegin', `<button data-drw title="Kresliť prvky – prút, krokva, trám, väzník zo šablóny (ako v SCII)"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M3 17l1-4L14 3l3 3L7 16zM12 5l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`);
      const db = bar.querySelector('[data-drw]'); db.onclick = () => { const D = api3.drw; if (!D) return; if (D.on) D.close(); else { D.open(); } db.classList.toggle('on', D.on); }; if (VZ.R && VZ.R.newp && !(VZ.R.sol || []).length) setTimeout(() => { try { if (V3 && V3.box === box && V3.drw && !V3.drw.on) { V3.drw.open(); db.classList.add('on'); } } catch (e) { /* nič */ } }, 200); }      /* nový prázdny projekt: rovno kresliť */
    const syncAll = () => { const a = bar.querySelector('[data-layall]'); if (a) a.classList.toggle('off', !KS.some(K => VZ.brOn[K.k] !== false)); };
    bar.querySelectorAll('[data-br]').forEach(c => c.onchange = () => { VZ.brOn[c.dataset.br] = c.checked; LSset('lnsm_vzk_br', JSON.stringify(VZ.brOn)); BRG[c.dataset.br].visible = c.checked; syncAll(); need = true; });
    { const a = bar.querySelector('[data-layall]'); if (a) a.onclick = () => { const on = !KS.some(K => VZ.brOn[K.k] !== false); KS.forEach(K => { VZ.brOn[K.k] = on; BRG[K.k].visible = on; }); bar.querySelectorAll('[data-br]').forEach(c => { c.checked = on; }); LSset('lnsm_vzk_br', JSON.stringify(VZ.brOn)); syncAll(); need = true; }; } }
  const bb = new THREE.Box3().setFromObject(G); if (bb.isEmpty()) bb.set(new THREE.Vector3(-1, -1, 0), new THREE.Vector3(11, 9, 4));      /* 15. 12.: prázdny nový projekt – pohľad na plochu 12 × 10 m */ const c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3()).length();
  // PREHLIADAČ – „wau“ zobrazenie (používateľ 30. 11.): filmové tóny, mäkké tiene, tieň na zemi, jemný prechod pozadia; v pracovnom režime vypnuté (rýchlosť)
  // „Krajina“: obloha (prechod) + zem (tráva) + jemný opar do diaľky
  let PR = null; 
  const pretty = on => { on = !!on; if (on === !!PR) return;
    if (on) { const R = Math.max(5, sz);
      renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0; const hemi = scene.children.find(o => o.isHemisphereLight), hi = hemi ? hemi.intensity : 0, si = sun.intensity, sc0 = sun.color.getHex(); if (hemi) { hemi.intensity = 0.8; hemi.color.set(0xD9E4F5); hemi.groundColor.set(0xA7B0BE); } sun.intensity = 2.3; sun.color.set(0xFFE6C4); head.intensity = 0.15;      /* teplé svetlo, studené odvrátené strany */      /* 14. 12.: svetlo zboku – strany steny (a prvkov) majú zreteľne iný jas, bez tieňov */      /* 14. 12.: viac tvaru – strany prvkov sa od seba lepšie odlíšia (bez tieňov) */ sun.color.setHex(0xfff1e0); 
      
      const sp0 = sun.position.clone(); sun.position.copy(c).add(new THREE.Vector3(-0.28, -0.85, 0.6).normalize().multiplyScalar(R * 1.6)); sun.target.position.copy(c); scene.add(sun.target);
      const ms = [];      /* bez tieňov (používateľ 30. 11.: tieň je zbytočný) – kvalitu robí svetlo, tóny a pozadie */
      const gm = new THREE.Group(); scene.add(gm);
      const disc = new THREE.Group(); scene.add(disc);      /* bez kruhu a prechodu – v tmavých prechodoch boli vidno pruhy / šmuhy (používateľ 30. 11.) */
      const bg0 = scene.background;
      const ei = scene.environmentIntensity; scene.environmentIntensity = 0.45;
      PR = {ms, gm, disc, bg0, ei, sp0, hemi, hi, si, sc0}; }
    else { renderer.toneMapping = THREE.NoToneMapping; if (PR.hemi) PR.hemi.intensity = PR.hi; sun.intensity = PR.si; sun.color.setHex(PR.sc0); sun.position.copy(PR.sp0); PR.ms.forEach(([o, a, b]) => { o.castShadow = a; o.receiveShadow = b; });
      scene.remove(PR.gm); scene.remove(PR.disc); scene.background = PR.bg0; scene.environmentIntensity = PR.ei; PR = null; }
    scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.needsUpdate = true; }); }); need = true; };
  let navPen = false; const ctl = createNav({cam, dom: renderer.domElement, scene, renderer, isPen: () => navPen, sparse: () => !!SPS.ana}); ctl.target.copy(c);      // ovládanie kamery: nav3d.js
  /* 19. 12. používateľ („3D sa mi páči viac“, „jeden rovnaký panel pre 2D aj 3D“): 2D = ten istý priestor zhora – kamera kolmo nadol, bez otáčania, približovanie ako v reze (záber, nie kamera) */
  let topSv = null; const topSet = on => { if (on && topSv) { setTimeout(() => ovlOn(true), 0); return; } if (on) { if (!topSv) topSv = {p: cam.position.clone(), t: ctl.target.clone(), u: cam.up.clone(), fov: cam.fov, near: cam.near, far: cam.far}; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const ad = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };      /* záber podľa modelu teraz (nie pri otvorení 3D) */
      ((SPS.SP && SPS.SP.drw) || []).forEach(d => [d.A, d.B].concat(d.P || []).forEach(q => { if (q) ad(q[0] / 1000, q[1] / 1000); })); (((VZ.R || {}).pmr || {}).layout || {walls: []}).walls.forEach(w => (w.poly || []).forEach(q => ad(q[0] / 1000, q[1] / 1000)));
      const cx = x0 < x1 ? (x0 + x1) / 2 : c.x, cy = y0 < y1 ? (y0 + y1) / 2 : c.y, sp = x0 < x1 ? Math.max(x1 - x0, (y1 - y0) * 1.6, 3) : sz, D = sp * 1.15 / (2 * Math.tan(0.5 * Math.PI / 180)); cam.fov = 1; cam.up.set(0, 1, 0); ctl.target.set(cx, cy, c.z); cam.position.set(cx, cy, c.z + D); cam.near = Math.max(0.01, D - sz * 3); cam.far = D + sz * 6; cam.updateProjectionMatrix(); ctl.enableRotate = false; ctl.fovZoom = true; ctl.update(); need = true; box.classList.add('ws-top'); setTimeout(() => ovlOn(true), 0); }
    else if (topSv) { const v = topSv; topSv = null; cam.fov = v.fov; cam.near = v.near; cam.far = v.far; cam.up.copy(v.u); cam.position.copy(v.p); ctl.target.copy(v.t); cam.updateProjectionMatrix(); ctl.enableRotate = true; ctl.fovZoom = false; ctl.update(); need = true; box.classList.remove('ws-top'); ovlOn(false); } };
  const home = () => { if (SPS.mod) return; if (topSv) { topSv = Object.assign(topSv, {}); const k = topSv; topSv = null; topSet(true); topSv = k; return; } cam.up.set(0, 0, 1); ctl.target.copy(c); cam.position.set(c.x - sz * 0.55, c.y - sz * 0.85, c.z + sz * 0.55); cam.near = sz / 500; cam.far = sz * 20; cam.updateProjectionMatrix(); ctl.update(); need = true; };
  let need = true, alive = true; ctl.addEventListener('change', () => { need = true; }); home();
  /* 14. 12.: stmavnutie kútov (AO) skúšané a zrušené – po zastavení kamery „naskočilo“, robilo škvrny a čierny fľak (používateľ) */
  let lastWH = ''; const resize = () => { const r = box.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return; const wh = Math.round(r.width) + 'x' + Math.round(r.height); if (wh === lastWH) return; lastWH = wh;      /* 14. 12.: rovnaká veľkosť = bez nového plátna (prepnutie 2D → 3D bez zaseknutia) */ renderer.setSize(r.width, r.height, false); renderer.domElement.style.width = r.width + 'px'; renderer.domElement.style.height = r.height + 'px'; cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); BGU.uH.value = r.height * renderer.getPixelRatio(); need = true; };
  const ro = new ResizeObserver(resize); ro.observe(box); resize();
  /* 14. 12. používateľ („po čase sa to zasekne“): grafika môže stratiť kontext (málo pamäte grafickej karty) – nezamrznúť, po obnovení 3D postaviť znova; každý dotyk 3D prebudí kreslenie */
  renderer.domElement.addEventListener('webglcontextlost', ev => { ev.preventDefault(); console.warn('3D: grafika stratila kontext'); }, false);
  renderer.domElement.addEventListener('webglcontextrestored', () => { console.warn('3D: grafika obnovená – stavám 3D znova'); setTimeout(() => { if (V3 && V3.box === box) { const b = box; disposeV3(); if (VZ.view === '3d') view3d(b); } }, 50); }, false);
  box.addEventListener('pointerdown', () => { try { wake(); } catch (e) { /* pred inicializáciou */ } }, true); box.addEventListener('wheel', () => { try { wake(); } catch (e) { /* */ } }, {capture: true, passive: true});
  const posts = []; let ltid = 0; let fovR = 0; const loop = () => { ltid = 0; if (!alive) return; if (!box.isConnected) { api3.dispose(); return; } if (CAPS && need) capHide(); if (need && (cam.fov !== 35 || fovR !== 35)) { const fk = Math.tan(cam.fov * Math.PI / 360) / Math.tan(35 * Math.PI / 360); scene.traverse(o => { if (o.isSprite && o.material && o.material.sizeAttenuation === false) { const u = o.userData; if (!u.sb) u.sb = o.scale.clone(); o.scale.copy(u.sb).multiplyScalar(fk); } }); } fovR = cam.fov;      /* 17. 12.: popisy (sprite bez zmenšovania) rovnako veľké na obrazovke pri každom uhle kamery (rez = úzky záber) – bez prestavby */ if (need) { need = false; head.position.copy(cam.position); head.target.position.copy(ctl.target); const gH = []; SPS._top = !!topSv; if (topSv) scene.traverse(x => { if ((x.type === 'GridHelper' || (x.isSprite && x.userData.sym)) && x.visible) { x.visible = false; gH.push(x); } });      /* 19. 12. používateľ: „symbol navyše“ – v 2D sú symboly výkresu, 3D symboly spojov sa nekreslia */      /* 19. 12. používateľ: v 2D (zhora) bez siete – „po celej obrazovke alebo vôbec“ */ try { renderer.render(scene, cam); gH.forEach(x => { x.visible = true; }); if (topSv) ovlSync(); } catch (e) { console.error('3D', e); }      /* chyba v jednom obraze nesmie zastaviť 3D */ posts.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }
    if (VZ.view !== '3d' || !box.offsetParent) ltid = setTimeout(loop, 300); else requestAnimationFrame(loop); };
  const wake = () => { need = true; if (ltid) { clearTimeout(ltid); ltid = 0; requestAnimationFrame(loop); } };      /* 14. 12.: pri prepnutí do 3D kresliť hneď, nečakať na kontrolu skrytého 3D (až 300 ms) */      /* 12. 12. („appka žerie PC“): skrytý 3D (2D, tabule) nebeží 60× za sekundu – len kontrola 3× za s */
  // spoje: vrstva v 3D, paleta vpravo, kladenie / výber (spui.js)
  // MODELÁR SPOJA (princíp z LNS Model): v bežnom 3D len symboly / body uzlov; klik na uzol = v 3D ostane len okolie uzla (orezanie),
  // pohľady natočené podľa väzníka (Bok / Čelo / Zhora / 3D), skutočné kusy spoja, vpravo len nastavenia uzla; Esc alebo ◀ Model = späť
  let modSave = null, modBar = null;
  const V3v = a => new THREE.Vector3(a[0], a[1], a[2]);
  const modView = k => { const M = SPS.mod; if (!M) return; const P = V3v(M.P).multiplyScalar(1 / 1000).add(new THREE.Vector3(0, 0, 0.07)), X = V3v(M.X), Y = V3v(M.Y), Z = new THREE.Vector3(0, 0, 1), d = 0.85;
    const dir = k === 'bok' ? Y.clone().negate() : k === 'celo' ? X.clone().negate() : k === 'zhora' ? Z.clone() : X.clone().multiplyScalar(-0.55).add(Y.clone().multiplyScalar(-0.75)).add(Z.clone().multiplyScalar(0.6)).normalize();
    cam.up.copy(k === 'zhora' ? Y : Z); ctl.target.copy(P); cam.position.copy(P.clone().add(dir.multiplyScalar(d))); cam.near = 0.01; cam.far = 200; cam.updateProjectionMatrix(); ctl.update(); need = true;
    if (modBar) modBar.querySelectorAll('[data-mv]').forEach(b => b.classList.toggle('on', b.dataset.mv === k)); };
  // M = {P (mm), X, Y, key (miesto spoja alebo null), els (vybraté drevené prvky)}
  const openMod = M => { if (!M || SPS.ana) return;      /* 14. 12. používateľ: v statike bez modelára spoja */ if (!modSave) modSave = {p: cam.position.clone(), t: ctl.target.clone(), u: cam.up.clone(), n: cam.near, f: cam.far};
    SPS.mod = M; SPS.on = true; SPS.sel = null; SPS.msel = []; SPS.T = SPS.P = null; SPS.wsel = M.els || []; xray(spView() !== 'plne', 0.06);
    const X = V3v(M.X).normalize(), Y = V3v(M.Y).normalize(), Z = new THREE.Vector3(0, 0, 1), hx = 0.85, hy = 0.85, z0 = 0.8, z1 = 1.3, Pv = V3v(M.P.map(v => v / 1000));
    const pl = (n, h) => new THREE.Plane(n.clone(), -n.dot(Pv) + h); renderer.clippingPlanes = [pl(X, hx), pl(X.clone().negate(), hx), pl(Y, hy), pl(Y.clone().negate(), hy), pl(Z, z0), pl(Z.clone().negate(), z1)];
    if (!modBar) { modBar = document.createElement('div'); modBar.className = 'vzk-modbar'; box.appendChild(modBar); modBar.addEventListener('pointerdown', ev => ev.stopPropagation()); }
    modBar.innerHTML = `<button data-mx>◀ Model</button><b>Modelár spoja</b><span>${(M.els || []).map(e => esc(spL.elName(e))).join(' + ')}</span><i></i>${[['bok', 'Bok'], ['celo', 'Čelo'], ['zhora', 'Zhora'], ['3d', '3D']].map(([k, n]) => `<button data-mv="${k}">${n}</button>`).join('')}`;
    modBar.querySelector('[data-mx]').onclick = closeMod; modBar.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => modView(b.dataset.mv));
    modView('3d'); spL.rebuild(); palDraw(); };
  const closeMod = () => { SPS.mod = null; SPS.sel = null; SPS.wsel = []; renderer.clippingPlanes = []; xray(spView() !== 'plne'); if (modBar) { modBar.remove(); modBar = null; }
    if (modSave) { cam.position.copy(modSave.p); ctl.target.copy(modSave.t); cam.up.copy(modSave.u); cam.near = modSave.n; cam.far = modSave.f; cam.updateProjectionMatrix(); ctl.update(); modSave = null; }
    spL.rebuild(); palDraw(); need = true; };
  /* 17. 12. používateľ („napojil som sa na stenu a nie je to presné“): rovina rezu 3 cm za stredom väzníka, kamera 2° – takmer bez perspektívy */
  /* 17. 12. používateľ („ešte stále zle vidno steny“): v 2D reze väzníka sú steny a pomúrnica prerezané plnou plochou (stena sivá, pomúrnica teplá sivá) – rovina rezu tesne za väzníkom */
  let CAPS = null; const CAPH = new Set(), capHide = () => { if (CAPS) { G.children.forEach(ch => { const u = ch.userData; if ((u.wall || u.wallE || u.pom || u.pomCut || u.roofDrw || u.roofPmr) && ch.visible) { ch.visible = false; CAPH.add(ch); } }); scene.traverse(o => { if (o.type === 'GridHelper' && o.visible) { o.visible = false; CAPH.add(o); } }); } };      /* aj mriežka (z boku = sivé bodky, 17. 12.) */      /* 17. 12. používateľ („čiary a šrafy steny a pomúrnice nie sú presné“): v reze len plochy rezu – pôvodné telesá (s orezanými hranami) skryté */
  /* čiara strechy v reze priamo zo strešných rovín (bez prestavania 3D) */
  const roofSegs = L => { const n = L[0].normal, cp = (0.15 - L[0].constant) * 1000, out = []; (VZ.R.roofDrw || []).forEach(f => { const Q = (f.plan || []).map(q => [q[0], q[1], f.a * q[0] + f.b * q[1] + f.c]), X = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], sp = n.x * p[0] + n.y * p[1] + n.z * p[2] - cp, sq = n.x * q[0] + n.y * q[1] + n.z * q[2] - cp; if ((sp < 0) !== (sq < 0)) { const t = sp / (sp - sq); X.push(p.map((v, k) => v + (q[k] - v) * t)); } }); if (X.length >= 2) out.push([X[0], X[1]]); }); return out; };
  const secCaps = L => { if (CAPS) { scene.remove(CAPS); CAPS.traverse(c => { if (c.geometry) c.geometry.dispose(); }); CAPS = null; CAPH.forEach(ch => { ch.visible = true; }); CAPH.clear(); } SPS._caps = []; SPS._roofSeg = []; if (!L) return;
    SPS._caps = []; SPS._roofSeg = []; const n = L[0].normal.clone(), k = -L[0].constant + 0.12, up = new THREE.Vector3(0, 0, 1), u = new THREE.Vector3().crossVectors(n, up).normalize(); CAPS = new THREE.Group(); CAPS.userData.caps = 1;
    const mW = new THREE.MeshBasicMaterial({color: 0x5E646C, side: THREE.DoubleSide}), mP = new THREE.MeshBasicMaterial({color: 0x9C948A, side: THREE.DoubleSide}), mL = new THREE.LineBasicMaterial({color: 0xC4CAD1}), a = new THREE.Vector3(), b = new THREE.Vector3();
    G.children.forEach(ch => { const ud = ch.userData; if (!ch.isMesh || !ch.visible || !(ud.wall || ud.pom) || !ch.geometry || !ch.geometry.attributes.position) return; ch.updateMatrixWorld(); const P = ch.geometry.attributes.position, I = ch.geometry.index, cnt = I ? I.count : P.count;
      const vx = (i, v) => v.fromBufferAttribute(P, I ? I.getX(i) : i).applyMatrix4(ch.matrixWorld);
      /* 18. 12. používateľ („osadil som krokvu a v reze je medzera“): pomúrnica sa v reze kreslí ako jej obrys po celej šírke prvku (rezy cez obe líca aj os), nie len v jednej rovine
         za prvkom – keď pomúrnica nekríži prvok kolmo, prvok leží na hrane, ktorú by jeden rez neukázal */
      const SW = SPS.anaEd && VZ.R.sol && VZ.R.sol[SPS.anaEd.k], bw = Math.max(0.0225, ((SW && SW.w2) || 22.5) / 1000), kc = k + 0.03, KS = ud.pom ? [k, kc - bw, kc, kc + bw] : [k], GA = [];
      KS.forEach(kk => { const Q = [];
      for (let t = 0; t + 2 < cnt; t += 3) { const S = []; for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) { vx(t + i, a); vx(t + j, b); const da = n.dot(a) - kk, db = n.dot(b) - kk; if ((da > 0) === (db > 0) || da === db) continue; const p = a.clone().lerp(b, da / (da - db)); S.push([u.dot(p), p.z]); } if (S.length === 2) Q.push(S); }
      /* 17. 12. používateľ („tá spojená pomúrnica je čo?“): jedno teleso môže mať viac kusov (dve pomúrnice) – rez sa rozdelí na súvislé časti, každá zvlášť */
      const par = Q.map((_, i) => i), fd = i => par[i] === i ? i : (par[i] = fd(par[i])), key = p => Math.round(p[0] * 1000) + ',' + Math.round(p[1] * 1000), M = new Map();
      Q.forEach((sg, i) => sg.forEach(p => { const kk2 = key(p); if (M.has(kk2)) par[fd(i)] = fd(M.get(kk2)); else M.set(kk2, i); }));
      const GR = new Map(); Q.forEach((sg, i) => { const r = fd(i); if (!GR.has(r)) GR.set(r, []); GR.get(r).push(...sg); }); GR.forEach(Q2 => GA.push(Q2)); });
      /* kusy z rôznych rovín, ktoré sa prekrývajú (ten istý kus pomúrnice), sa spoja do jedného obrysu */
      const rg = Q2 => [Math.min(...Q2.map(p => p[0])), Math.max(...Q2.map(p => p[0]))], R2 = GA.map(rg), pr = GA.map((_, i) => i), f2 = i => pr[i] === i ? i : (pr[i] = f2(pr[i]));
      for (let i = 0; i < GA.length; i++) for (let j = i + 1; j < GA.length; j++) if (R2[i][0] <= R2[j][1] + 1e-4 && R2[j][0] <= R2[i][1] + 1e-4) pr[f2(i)] = f2(j);
      const GM = new Map(); GA.forEach((Q2, i) => { const r = f2(i); if (!GM.has(r)) GM.set(r, []); GM.get(r).push(...Q2); }); GM.forEach(Q2 => capOf(Q2, ud.pom)); });
    function capOf(Q, pom) {
      if (Q.length < 3) return; Q.sort((p, q) => p[0] - q[0] || p[1] - q[1]); const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]), lo = [], hi = [];      /* konvexný obal prierezu */
      Q.forEach(p => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); Q.slice().reverse().forEach(p => { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }); const H = lo.slice(0, -1).concat(hi.slice(0, -1)); if (H.length < 3) return;
      const w3 = p => n.clone().multiplyScalar(k).add(u.clone().multiplyScalar(p[0])).setZ(p[1]), V = H.map(w3), pos = []; if (!pom) { const zm = Math.max(...V.map(v => v.z)); V.forEach(v => { if (zm - v.z < 1e-5) v.z += 0.001; }); }      /* 17. 12. používateľ („pomúrnica nesedí presne na stene“): stena je v 3D o 1 mm nižšia (proti blikaniu) – v reze vrch steny presne pod pomúrnicu */ for (let i = 1; i + 1 < V.length; i++) pos.push(...V[0].toArray(), ...V[i].toArray(), ...V[i + 1].toArray());
      const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); CAPS.add(new THREE.Mesh(ge, pom ? mP : mW)); SPS._caps.push({poly: V.map(v => [v.x * 1000, v.y * 1000, v.z * 1000]), nm: pom ? 'pomúrnica' : 'stena'});      /* 17. 12. používateľ: „neviem sa chytiť steny“ – rez steny a pomúrnice aj na prichytenie úchopov */ const gl = new THREE.BufferGeometry().setFromPoints(V.concat([V[0]])); CAPS.add(new THREE.Line(gl, mL)); }
    /* 17. 12. používateľ: „strešnú rovinu daj výrazne“ – priesečník strešných rovín s rovinou rezu = výrazný pás (25 mm) */
    { const km = -L[0].constant + 0.15, RL = []; (VZ.R && VZ.R.roofDrw || []).forEach(f => { const Q = f.plan.map(p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, (f.a * p[0] + f.b * p[1] + f.c) / 1000)), X = [];
        Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], da = n.dot(p) - km, db = n.dot(q) - km; if ((da > 0) !== (db > 0) && da !== db) X.push(p.clone().lerp(q, da / (da - db))); }); if (X.length < 2) return;
        RL.push(...X[0].clone().add(n.clone().multiplyScalar(0.01)).toArray(), ...X[1].clone().add(n.clone().multiplyScalar(0.01)).toArray()); });
      for (let i = 0; i + 5 < RL.length; i += 6) SPS._roofSeg.push([RL.slice(i, i + 3).map(v => v * 1000), RL.slice(i + 3, i + 6).map(v => v * 1000)]); }      /* 17. 12. používateľ: „nepekná čiara, málo ostrá, farba sa stráca“ – strešná rovina sa kreslí vo vektorovej vrstve (uchopy.js deco), nie v 3D */
    scene.add(CAPS); capHide(); };      /* do scény (nie G) – statika skrýva / prestavuje deti G */
  let ANAM = null; const anaMats = () => ANAM || (ANAM = {w: new THREE.MeshStandardMaterial({color: 0x6B737D, roughness: 0.9, transparent: true, opacity: 0.32, depthWrite: false}), p: new THREE.MeshStandardMaterial({color: 0x9C948A, roughness: 0.8}), e: new THREE.LineBasicMaterial({color: 0xA9B0B8, transparent: true, opacity: 0.55})});
  const spL = spLayer3d({R, G, cam, ctl, xray: (on, op) => xray(on, op), anaHide: on => { const AW = anaMats(); box.classList.toggle('ws-ana', on);      /* 14. 12. používateľ: v statike bez nástrojov 3D vľavo dole */ G.children.forEach(ch => { const u = ch.userData, bud = ((u.wall || u.wallE) && !SPS.anaHW) || ((u.pom || u.pomCut) && !SPS.anaHP) || u.roofPmr;      /* 19. 12.: strešné roviny z Pamiru ostávajú aj v statike */ if (!u.spl) ch.visible = bud || !on; if (!on && ((u.mk != null && grpHid().has(preOf(u.mk))) || (u.mkE != null && grpHid().has(preOf(u.mkE))))) ch.visible = false;      /* 15. 12.: skryté skupiny aj v 3D */      /* Vrstvy statiky: anaHW steny, anaHP pomúrnica */
      /* 14. 12. používateľ: „chcem vidieť aj spodnú časť budovy – kam to budem podopierať“: steny a stĺpy pokojne priesvitné sivé s obrysom, pomúrnica plná teplá sivá */
      if (ch.isMesh && (u.wall || u.pom)) { if (on) { if (!u.matA) u.matA = ch.material; ch.material = u.pom ? AW.p : AW.w; } else if (u.matA) { ch.material = u.matA; delete u.matA; } }
      if (ch.isLineSegments && u.wallE) { if (on) { if (!u.matA) u.matA = ch.material; ch.material = AW.e; } else if (u.matA) { ch.material = u.matA; delete u.matA; } } }); try { bgSet(); } catch (e) { setTimeout(() => { try { bgSet(); } catch (e2) { /* nič */ } }, 0); } need = true; },      /* 15. 12. (chyba pri znovuotvorení v statike): pozadie až po dostavaní 3D */      /* 14. 12.: statika má vlastné tmavé pozadie */      /* 14. 12.: statika – bez dreva, stien a pomúrnice */ onPost: f => posts.push(f), dom: renderer.domElement, need: () => { need = true; }, changed: () => palDraw(), openMod: k => openMod(k), closeMod: () => closeMod(), focus: (P, d, dir) => focusAt(P, d, dir), rebuildBr: () => { buildBr(); need = true; }, memRole: id => (MEM[id] || {}).role, memInfo: id => MEM[id], memAll: () => MEM, zavSchema: r => zavSchema(r), zavMode: on => zavMode(on), rebuildPom: () => { buildPom(); if (POMON) POMG.forEach(pomLook); if (box.classList.contains('ws-ana')) { const AW = anaMats(); G.children.forEach(ch => { const u = ch.userData; if (ch.isMesh && u.pom && !u.matA) { u.matA = ch.material; ch.material = AW.p; } }); } },      /* 18. 12. používateľ: „z 2D do 3D sa zmení farba pomúrnice“ – nová pomúrnica v statike dostane farbu statiky */ pomMode: on => pomMode(on), tint: on => tint(on), tintPts: P => tintPts(P), rez: nm => { if (nm && DT.on) DT.close(); if (nm) VZ._geo0 = JSON.stringify((SPS.SP && SPS.SP.geo) || {}); rezCrumb(nm); if (!nm && ((VZ._geo0 != null && VZ._geo0 !== JSON.stringify((SPS.SP && SPS.SP.geo) || {})) || VZ._rezDirty)) { VZ._geo0 = null; VZ._rezDirty = false; setTimeout(() => { try { rebuild3d(); } catch (e) { console.warn('3D po úprave väzníka', e); } }, 0); } else if (!nm) VZ._geo0 = null; },      /* úprava v reze → po odchode 3D nanovo */ planes: L => {      /* úprava väzníka (statika) – kreslenie sa vždy zavrie */ renderer.clippingPlanes = L || []; secCaps(L && L.length === 2 ? L : null); need = true; }, clip: (P, r) => { if (SPS.mod) return; if (!P) { renderer.clippingPlanes = []; need = true; return; } const Pv = V3v(P.map(v => v / 1000)), pl = (n, h) => new THREE.Plane(n.clone(), -n.dot(Pv) + h), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
      renderer.clippingPlanes = [pl(X, r), pl(X.clone().negate(), r), pl(Y, r), pl(Y.clone().negate(), r), pl(Z, r * 0.7), pl(Z.clone().negate(), r * 1.2)]; need = true; },      /* detail jedného spoja: výrez ±r okolo miesta (1. 12.) */ compile: () => { try { renderer.compile(scene, cam); } catch (e) { /* nič */ } }});
  SPS.mod = null; SPS.wsel = [];
  // KONTROLA TYPU (1. 12., používateľ vybral variant 5): drevo tmavosivé, murivo a styčníkové plechy ešte tmavšie – modré kovanie vynikne
  // DREVO PRIESVITNÉ LEN OKOLO SPOJOV (1. 12.): shader – do 15 cm od stredu každého spoja vybraného typu drevo na 18 %, inde plné
  /* KONTROLA TYPU (2. 12.: „zostane všetko plné, priesvitné budú prvky, v ktorých je spoj – nie bubliny“): textúra príznakov prútov, tieňovač len číta príznak (rýchle) */
  const SELW = 1024, SELD = new Uint8Array(SELW * Math.max(1, Math.ceil(MEM.length / SELW))), SELT = new THREE.DataTexture(SELD, SELW, SELD.length / SELW, THREE.RedFormat, THREE.UnsignedByteType); SELT.needsUpdate = true;
  const TU = {uSelT: {value: SELT}, uN: {value: 0}, uMin: {value: 0.3}};
  const segD = (P, a, b) => { const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2] || 1, t = Math.max(0, Math.min(1, ((P[0] - a[0]) * ab[0] + (P[1] - a[1]) * ab[1] + (P[2] - a[2]) * ab[2]) / l2)); return Math.hypot(P[0] - a[0] - ab[0] * t, P[1] - a[1] - ab[1] * t, P[2] - a[2] - ab[2] * t); };
  let SELBR = new Set(), POMSEL = false; const inQ = (Q, p) => { let c = false; const x = p[0] * 1000, y = p[1] * 1000; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { if ((Q[i][1] > y) !== (Q[j][1] > y) && x < (Q[j][0] - Q[i][0]) * (y - Q[i][1]) / (Q[j][1] - Q[i][1]) + Q[i][0]) c = !c; } return c; };
  const tintPts = P => { SELD.fill(0); const pv = new THREE.Vector3(); MEM.forEach((m, id) => { if (m.box) { if (P.some(p => m.box.containsPoint(pv.set(p[0], p[1], p[2])))) SELD[id] = 255; return; } if (!m.a) return; const S = R.sol[m.si], w = (S.w2 || 30) / 1000 + 0.008, e = m.r + 0.01, lo = [0, 1, 2].map(i => Math.min(m.a[i], m.b[i]) - e), hi = [0, 1, 2].map(i => Math.max(m.a[i], m.b[i]) + e); if (!S.n) return;      /* bod kovania v prúte: do polovice výšky + 8 mm od osi a v hrúbke väzníka */
      if (P.some(p => p[0] > lo[0] && p[0] < hi[0] && p[1] > lo[1] && p[1] < hi[1] && p[2] > lo[2] && p[2] < hi[2] && Math.abs((p[0] - S.P0[0] / 1000) * S.n[0] + (p[1] - S.P0[1] / 1000) * S.n[1]) < w && segD(p, m.a, m.b) < m.r + 0.008)) SELD[id] = 255; }); SELT.needsUpdate = true;
    POMSEL = false; try { platesOf(R).forEach(pl => pl.pieces.forEach(q => { const z1 = pl.top / 1000, z0 = z1 - (pl.ph || 45) / 1000 - 0.008; if (P.some(p => p[2] > z0 && p[2] < z1 + 0.008 && inQ(q.quad, p))) POMSEL = true; })); } catch (e) {}      /* uholník ide aj do pomúrnice (2. 12.) – pomúrnica priesvitná */
    SELBR = new Set(); Object.values(BRG).forEach(g => g.children.forEach(o => { const q = (R.pmr.layout.braces || [])[o.userData.bi]; if (q && P.some(p => segD(p, q.a.map(v => v / 1000), q.b.map(v => v / 1000)) < (q.h || 80) / 2000 + 0.008)) SELBR.add(o); }));
    const WSEL = P.some(p => p[2] < -0.06);      /* kotva v stene (2. 12.: „nevidno, je v stene“) → múry priesvitné */
    G.traverse(o => { if (o.isMesh && o.userData.wall && TINT.has(o)) { const m = o.material; m.transparent = WSEL; m.opacity = WSEL ? 0.25 : 1; m.depthWrite = !WSEL; } if (o.isMesh && o.userData.pom && TINT.has(o)) { const m = o.material; m.transparent = POMSEL; m.opacity = POMSEL ? 0.3 : 1; m.depthWrite = !POMSEL; } if (o.isMesh && o.userData.br && TINT.has(o)) { const m = o.material, on = SELBR.has(o); m.transparent = on; m.opacity = on ? 0.25 : 1; m.depthWrite = !on; } }); need = true; };
  const TSHV = sh => { sh.uniforms.uSelT = TU.uSelT; sh.uniforms.uMin = TU.uMin;
    sh.vertexShader = 'attribute float aMid; uniform sampler2D uSelT; varying float vSel;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{ int id = int(aMid + 0.5); vSel = texelFetch(uSelT, ivec2(id % ' + SELW + ', id / ' + SELW + '), 0).r; }'); };
  const TSHF = (sh, body) => { sh.fragmentShader = 'varying float vSel; uniform float uMin;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', body + '\n#include <dithering_fragment>'); };
  const tintObc = sh => { TSHV(sh); TSHF(sh, 'if (vSel > 0.5) discard;'); };
  const ghostObc = sh => { TSHV(sh); TSHF(sh, 'if (vSel < 0.5) discard; gl_FragColor.a *= uMin;'); };
  const GHOST = [];
  const TINT = new Map(); const tint = on => { G.traverse(o => { if (!o.isMesh || o.userData.spid || !o.material || !o.material.color || (POMON && o.userData.pom) || (ZAVON && o.userData.br)) return;      /* v režime pomúrnice pomúrnica bez tieňovača */ const m = o.material;      /* všetko okrem kovania (aj zavetrenie, komín) */
      if (on) { if (!TINT.has(o)) TINT.set(o, {c: m.color.getHex(), map: m.map, vc: m.vertexColors, ic: o.instanceColor, obc: m.onBeforeCompile}); const wd = !!(o.userData.mk || o.userData.plt); m.onBeforeCompile = wd ? tintObc : (t0 => {}); m.customProgramCacheKey = () => wd ? 'tint3' : 'tint0';      /* diera len v dreve, murivo nie */ m.transparent = false; m.depthWrite = true; m.opacity = 1; m.color.set(o.userData.plt || o.userData.wall ? 0x333331 : 0x4A4A47); m.map = null; m.vertexColors = false; if (o.instanceColor) o.instanceColor = null; }
      else if (TINT.has(o)) { const t = TINT.get(o); m.color.setHex(t.c); m.map = t.map; m.vertexColors = t.vc; if (t.ic) o.instanceColor = t.ic; m.transparent = false; m.opacity = 1; m.depthWrite = true; m.onBeforeCompile = t.obc || (() => {}); m.customProgramCacheKey = () => 'n'; TINT.delete(o); }
      m.needsUpdate = true; });
    GHOST.forEach(g => { g.parent && g.parent.remove(g); g.material.dispose(); }); GHOST.length = 0;
    if (on) TINT.forEach((t, o) => { if (!o.userData.mk && !o.userData.plt) return; const gm = new THREE.MeshStandardMaterial({color: 0x5A5A55, roughness: 0.9, transparent: true, opacity: 1, depthWrite: false, side: THREE.DoubleSide}); gm.onBeforeCompile = ghostObc; gm.customProgramCacheKey = () => 'ghost3';
      const g = o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, gm, o.count) : new THREE.Mesh(o.geometry, gm); if (o.isInstancedMesh) g.instanceMatrix = o.instanceMatrix; g.matrixAutoUpdate = false; g.matrix.copy(o.matrix); g.renderOrder = 5; g.raycast = () => {}; o.parent.add(g); GHOST.push(g); });
    need = true; };
  // po priblížení drevo priesvitnejšie (1. 12.): ďaleko plné, zblízka do 25 %
   
  const xrayMats = () => Object.values(mats).concat(G.children.filter(o => o.isMesh && o.userData.pom).map(o => o.material));
  /* 14. 12. používateľ: PRIESVITNÉ (op neurčené) = krov plný, tmavý a pokojný, spojovacie navrchu; s op (modelár, nástroje) = priesvitné drevo ako doteraz */
  const bgSet = () => { const dk = !!SPS.xrayOn && SPS.xrayOp == null; scene.background = null; bgQuad(SPS.ana && modeOf() === 'spoje' ? [['#1A1C1E', 0], ['#141517', 0.55], ['#0E0F10', 1]] : bgStops());      /* 19. 12. používateľ vybral ukážku C (tmavšia sivá) – 2D aj 3D */ scene.fog = null;      /* opar zrušený – zjemňoval hrany v diaľke */ need = true; };
  const xray = (on, op) => { SPS.xrayOn = on ? (op != null ? op : 0.1) : 0; SPS.xrayOp = on ? op : null; const dk = on && op == null;
    const CL = bgDark() ? CLAY.d : CLAY.l;
    G.children.forEach(o => { if (o.isLineSegments && o.userData.mkE != null) { const m = o.material; m.color.setHex(dk ? CL.edge[0] : on ? 0x9AA5B2 : L3.pl.edge[0]); m.opacity = dk ? CL.edge[1] : on ? 0.13 : L3.pl.edge[1]; } });
    xrayMats().forEach(m => { const pom = !Object.values(mats).includes(m); if (m.userData.base != null && !(m.emissive && m.emissive.getHex())) m.color.setHex(dk ? (pom ? CL.pom : CL.wood) : on ? 0x9AA4B0 : m.userData.base);
      m.map = on ? null : woodGrain(); const tr = on && !dk; m.transparent = tr; m.opacity = tr ? (op != null ? op : 0.055) : 1; m.depthWrite = !tr; m.needsUpdate = true; });
    Object.values(BRG).forEach(g => g.children.forEach(o => { if (!o.material) return; const m = o.material, tr = on && !dk; if (o.userData.brk && !ZAVON) { m.color.setHex(dk ? new THREE.Color(brCol(o.userData.brk)).lerp(new THREE.Color(CL.wood), 0.72).getHex() : brCol(o.userData.brk)); m.map = null; } m.transparent = tr; m.opacity = tr ? Math.max(0.05, (op != null ? op : 0.18)) : 1; m.depthWrite = !tr; m.needsUpdate = true; }));
    G.children.filter(o => o.isMesh && (o.userData.plt || o.userData.wall || o.userData.slab)).forEach(o => { const m = o.material, deep = op != null && op <= 0.06;
      if (m.userData.map0 === undefined) m.userData.map0 = m.map || null;
      if (dk) { o.visible = true; m.map = null; m.color.setHex(o.userData.plt ? CL.plate : CL.wall); m.transparent = false; m.opacity = 1; m.depthWrite = true; m.needsUpdate = true; return; }
      o.visible = true; m.map = m.userData.map0; m.color.setHex(0xFFFFFF); m.transparent = on; m.opacity = on ? (deep ? 0.03 : o.userData.wall || o.userData.slab ? 0.07 : 0.08) : 1; m.depthWrite = !on; m.needsUpdate = true; });

    bgSet(); need = true; };
  const palDraw = () => { spPalette(box, spL, palDraw, {xray}); syncMode(); if (!SPS.on) spL.leave(); }; palDraw();
  // ---------------------------------------------------------------- OVLÁDANIE: myš · prsty (iPad) · pero (Apple Pencil)
  // prsty = pohyb kamery (1 prst otáča, 2 prsty posun + zoom), ťuk = výber, dvojťuk = otvoriť spoj;
  // pero = nástroj: hover pera ukazuje náhľad (iPad Pro), pero na displeji mieri (kamera sa nehýbe), zdvihnutie = klik na tom mieste
  const cv = renderer.domElement, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
  /* 15. 12. používateľ: kreslenie prvkov v 3D ako v SCII (kreslenie.js) – nakreslené sa uloží do SP.drw a prejde rovnakou stavbou modelu ako prvky z Pamiru */
  /* 15. 12. používateľ: „prečo je strešnú rovinu vidieť len s ceruzkou?“ – nakreslené strešné roviny sú vždy v 3D (polopriehľadné, výrazné hrany) */
  /* 19. 12. používateľ: „strešnú rovinu sa nauč robiť aj pre projekty z Pamiru“ – roviny z Pamiru (pôdorys plochy z IFC + rovina cez horné pásy) sa kreslia rovnako ako nakreslené */
  if (!R.stub && !R.nat) setTimeout(() => { if (!alive) return; let rg = null; try { rg = SPS._roofGeom ? SPS._roofGeom() : null; } catch (e) { console.warn('strešné roviny', e); rg = null; } const FP = rg ? rg.faces.filter(f => f.npts !== 99 && f.tri && f.tri.length).map(f => Object.assign({}, f, {vz: f.vz.slice()})) : [];      /* kópia – zdvihnutie roviny nemení geometriu pre statiku (vietor, sneh) */ if (FP.length) { const P = [], L = [];
    { const M = []; G.traverse(o => { if (o.isMesh && o.userData.mk != null) M.push(o); }); const PL = [], TOP = []; { const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(); M.forEach(o => { o.updateMatrixWorld(); const A = o.geometry.attributes.position, I = o.geometry.index, nT = I ? I.count / 3 : A.count / 3; for (let k = 0; k < nT; k++) { const i0 = I ? I.getX(3 * k) : 3 * k, i1 = I ? I.getX(3 * k + 1) : 3 * k + 1, i2 = I ? I.getX(3 * k + 2) : 3 * k + 2; a.fromBufferAttribute(A, i0).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(A, i1).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(A, i2).applyMatrix4(o.matrixWorld); u.subVectors(b, a); w.subVectors(c, a); u.cross(w); if (Math.abs(u.z) < 0.3 * u.length()) continue; TOP.push((a.x + b.x + c.x) / 3 * 1000, (a.y + b.y + c.y) / 3 * 1000, (a.z + b.z + c.z) / 3 * 1000); } }); }      /* ťažiská trojuholníkov plôch dreva (nie rohy – šikmo osadené nárožné pásy majú hranu vyššie než stred) – max. výška v pôdoryse = vrch dreva */
      /* 19. 12. používateľ: „strešná rovina má byť na hornej hrane väzníkov – väzníky nesmú pretŕčať, ani rovina nesmie byť nad nimi“: sklon každej plochy z podkladov (zodpovedá väzníkom), výška = najvyšší bod dreva v jej pôdoryse (150 mm od hrán plochy); voľné preloženie cez drevo zlyhalo na úzkych plochách (úžľabie) */
      const fit = P => { const n = P.length, m = [0, 1, 2].map(k => P.reduce((t, q) => t + q[k], 0) / n); let a = 0, b = 0, c = 0, d = 0, e = 0; P.forEach(q => { const dx = q[0] - m[0], dy = q[1] - m[1], dz = q[2] - m[2]; a += dx * dx; b += dx * dy; c += dy * dy; d += dx * dz; e += dy * dz; }); const det = a * c - b * b; if (Math.abs(det) < 1e-6) return null; const gx = (d * c - e * b) / det, gy = (e * a - d * b) / det; return (x, y) => m[2] + gx * (x - m[0]) + gy * (y - m[1]); };
      FP.forEach((f, fi) => { const Q = f.plan, n = Q.length; PL[fi] = null; if (n < 3 || !M.length) return; const xs = Q.map(q => q[0]), ys = Q.map(q => q[1]), bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys), H = [];
        for (let t = 0; t < TOP.length; t += 3) { const x = TOP[t], y = TOP[t + 1]; if (x < bx0 || x > bx1 || y < by0 || y > by1) continue; let inn = false; for (let p = 0, q = n - 1; p < n; q = p++) if ((Q[p][1] > y) !== (Q[q][1] > y) && x < (Q[q][0] - Q[p][0]) * (y - Q[p][1]) / (Q[q][1] - Q[p][1]) + Q[p][0]) inn = !inn; if (!inn) continue;
          let dm = 1e9; for (let p = 0, q = n - 1; p < n; q = p++) { const ex = Q[p][0] - Q[q][0], ey = Q[p][1] - Q[q][1], L2 = ex * ex + ey * ey || 1, tt = Math.max(0, Math.min(1, ((x - Q[q][0]) * ex + (y - Q[q][1]) * ey) / L2)); dm = Math.min(dm, Math.hypot(x - Q[q][0] - tt * ex, y - Q[q][1] - tt * ey)); } if (dm < 150) continue; H.push([x, y, TOP[t + 2]]); }
        if (H.length < 8) return; const p0 = fit(Q.map((q, k) => [q[0], q[1], f.vz[k]])); if (!p0) return; let pl = p0;
        { const sl = g => { const z0 = g(0, 0); return [g(1000, 0) - z0, g(0, 1000) - z0]; }, s0 = sl(p0);      /* sklon z vrchu dreva: horná vrstva bodov (do 25 mm pod najvyššou), preložená znova; prijme sa len pri malej zmene sklonu (do 4°) */
          for (let it = 0; it < 4; it++) { const r = H.map(q => q[2] - pl(q[0], q[1])), rs = r.slice().sort((a, b) => a - b), top = rs[Math.floor(rs.length * 0.97)], K = H.filter((q, k) => Math.abs(r[k] - top) < 25); if (K.length < 12) break; const p2 = fit(K); if (!p2) break; const s2 = sl(p2); if (Math.abs(Math.atan(Math.hypot(...s2) / 1000) - Math.atan(Math.hypot(...s0) / 1000)) > 0.07 || Math.hypot(s2[0] - s0[0], s2[1] - s0[1]) > 70) break; pl = p2; } }
        const up = Math.max(...H.map(q => q[2] - pl(q[0], q[1]))); PL[fi] = (x, y) => pl(x, y) + up; });
      const VK = {}; FP.forEach((f, fi) => { if (!PL[fi]) return; f.plan.forEach(q => { const k = Math.round(q[0]) + ',' + Math.round(q[1]); VK[k] = Math.max(VK[k] == null ? -1e9 : VK[k], PL[fi](q[0], q[1])); }); });      /* spoločný bod viacerých plôch = najvyššia z nich (nikde nič nepretŕča, hrany ostanú spojité) */
      FP.forEach((f, fi) => { if (!PL[fi]) return; f.vz = f.plan.map(q => VK[Math.round(q[0]) + ',' + Math.round(q[1])]); }); }
    FP.forEach(f => { const Q = f.plan.map((p, i) => [p[0] / 1000, p[1] / 1000, f.vz[i] / 1000]); f.tri.forEach(t => P.push(...Q[t[0]], ...Q[t[1]], ...Q[t[2]])); Q.forEach((a, i) => L.push(...a, ...Q[(i + 1) % Q.length])); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: 0x8fb3d9, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide})); m.userData.roofPmr = 1; m.raycast = () => {}; G.add(m);
    const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute(L, 3)); const ln = new THREE.LineSegments(gl, new THREE.LineBasicMaterial({color: 0xC9D9EA, transparent: true, opacity: 0.55, depthWrite: false})); ln.renderOrder = -2; m.renderOrder = -3; ln.userData.roofPmr = 1      /* 19. 12. používateľ: „strešná línia sa mi prekrýva s prvkami“ – hrany roviny pod prvkami (prvky sa kreslia navrch) */; G.add(ln); need = true; } }, 0);
  { const F = R.roofDrw || []; if (F.length) { const P = [], L = []; F.forEach(f => { const Q = f.plan.map(p => [p[0] / 1000, p[1] / 1000, (f.a * p[0] + f.b * p[1] + f.c) / 1000]); THREE.ShapeUtils.triangulateShape(Q.map(q => new THREE.Vector2(q[0], q[1])), []).forEach(t => P.push(...Q[t[0]], ...Q[t[1]], ...Q[t[2]]));      /* 19. 12.: nekonvexná plocha (L) – správne trojuholníky, nie vejár */ }); roofEdges(F).forEach(([a, b]) => L.push(...a.map(v => v / 1000), ...b.map(v => v / 1000)));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: 0x8fb3d9, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide})); m.userData.roofDrw = 1; m.raycast = () => {}; G.add(m);
    const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute(L, 3)); const ln = new THREE.LineSegments(gl, new THREE.LineBasicMaterial({color: 0xC9D9EA, transparent: true, opacity: 0.55, depthWrite: false})); ln.renderOrder = -2; m.renderOrder = -3; ln.userData.roofDrw = 1; G.add(ln); } }
  const DT = drwTool({THREE, scene, cam, ctl, renderer, dom: cv, box, R: () => VZ.R, SP: () => SPS.SP, need: () => { need = true; }, locked: d => lyLocked(d.wall ? 'Steny' : d.roof ? 'Strecha' : 'Väzníky'),
    rez: nm => rezCrumb(nm), rezEnd: () => { if (SPS.anaEd && SPS._anaEdEnd) { SPS._anaEdEnd(); rezCrumb(null); } },
    edF: id => { const out = []; let any = false; (VZ.R.sol || []).forEach((S, si) => { if (S.drw !== id) return; const L = SPS._edSol && SPS._edSol(S, si); if (L) any = true; (L || S.members || []).forEach(m => { if (m.V && m.F) out.push({f: m.F.map(fc => fc.idx.map(i => toWorld(S, m.V[i])))}); }); }); return any ? out : null; },      /* 17. 12. používateľ („väzník pri označení je ale celý?“): vybraný väzník aj s úpravami z rezu */
    trussEd: d => { if (!box.classList.contains('ws-ana') || !SPS._anaEdStart || !SPS._anaData) return false; const m = [(d.A[0] + d.B[0]) / 2, (d.A[1] + d.B[1]) / 2], C = SPS._anaData().filter(e => e.tm === d.mark && e.N && e.N.length).map(e => ({e, r: Math.hypot(e.N.reduce((s, n) => s + n[0], 0) / e.N.length - m[0], e.N.reduce((s, n) => s + n[1], 0) / e.N.length - m[1])})).sort((a, b) => a.r - b.r);
      if (!C.length) return false; if (DT.on) DT.close(); if (SPS.anaEd && SPS._anaEdEnd && SPS.anaEd.k !== C[0].e.k) SPS._anaEdEnd(); SPS.elSel = {t: 'm', k: C[0].e.k}; SPS._anaEdStart(C[0].e.k); return true; },      /* 17. 12. používateľ: dvojklik na väzník = úprava väzníka ako predtým (ako 2D rez) */
    live: () => box.classList.contains('ws-ana'),
    hide: (set, on) => { G.children.forEach(ch => { if (ch.userData.roofDrw) ch.visible = !on; }); if (box.classList.contains('ws-ana')) return; if (!on) { api3.grpApply(); G.children.forEach(ch => { if (ch.userData.wid) ch.visible = true; }); return; } G.children.forEach(ch => { const u = ch.userData, k = u.mk != null ? u.mk : u.mkE != null ? u.mkE : u.wid; if (k != null && set.has(k)) ch.visible = false; }); need = true; },
    onChange: L => { if (!SPS.SP) return; SPS.SP.drw = L; spSaveStat(); diagChanged(); if (OVL) { clearTimeout(OVL.rt); OVL.rt = setTimeout(() => { if (OVL && OVL.el.isConnected) {  ovlOn(false); ovlOn(true); } }, 400); }      /* 19. 12.: zmena modelu v 2D – výkres nad ním si prepočíta miesta spojov */ VZ.R.wcor = SPS.SP.wcor; drwMerge(VZ.R, L); try { if (V3 && V3.walls) V3.walls(box.classList.contains('ws-ana') ? null : new Set(L.filter(d => d.wall).map(d => 'W' + d.id))); } catch (e) { console.warn('steny po kreslení', e); } if (box.classList.contains('ws-ana')) { try { spL.rebuild(); } catch (e) { console.warn('statika po kreslení', e); } need = true; if (SPS.anaEd) { VZ._rezDirty = true; try { const L2 = renderer.clippingPlanes; if (L2 && L2.length === 2) SPS._roofSeg = roofSegs(L2); } catch (e) { console.warn('strecha v reze', e); } }      /* 18. 12. používateľ („pomaly a seklo to“): v reze sa 3D neprestavuje – čiara strechy sa dopočíta, 3D až po odchode z rezu */ } },      /* 18. 12.: zmena v reze (strecha, prvok) – 3D aj čiary rezu nanovo, pohľad ostane */      /* v statike sa model prekreslí hneď z toho istého R */
    onExit: (ch, fit) => { if (ch && alive) setTimeout(() => rebuild3d(fit), 0); }});
  ctl.addEventListener('change', () => { if (DT.on) DT.redraw(); }); VZ._rezEnd = () => { if (DT.secEnd) DT.secEnd(); };
  box.addEventListener('dblclick', ev => { if (ev.target !== cv || SPS.mod || SPS.anaEd) return;      /* 18. 12. používateľ: dvojklik do prázdna v reze prepínal na iný rez – v reze dvojklik rieši len rez (prvky v ňom) */ if (DT.dbl(ev)) { ev.stopPropagation(); ev.preventDefault(); } }, true);      /* dvojklik na stĺpikovú stenu = úprava steny */
  window.addEventListener('pointerup', ev => { if (DT.drag && ev.target !== cv) { DT.drop(ev); ctl.enabled = true; } }, true);      /* pustenie myši mimo plátna – kamera sa nesmie zaseknúť */      /* úchopy a značky kreslenia idú s kamerou */
  const sh = ev => !VT.shift || ev.shiftKey ? ev : new PointerEvent(ev.type, {clientX: ev.clientX, clientY: ev.clientY, pointerType: ev.pointerType, pointerId: ev.pointerId, button: ev.button, buttons: ev.buttons, shiftKey: true, altKey: ev.altKey, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey});
  let hovE = null, hovR = 0; cv.addEventListener('pointermove', ev => { if (topSv && !ev.buttons) ovlMove(ev); if (ev.pointerType === 'touch') return; if (ev.pointerType === 'mouse' && ev.buttons && !(SPS.P || SPS.T) && !DT.drag && !VZ._win) { hovE = null; if (DT.on && DT.camDrag && ctl.dragging()) DT.camDrag(ev); return; }      /* pri ťahaní kamery žiadne hľadanie pod kurzorom (bolo to drahé a trhalo) */
    hovE = sh(ev); if (!hovR) hovR = requestAnimationFrame(() => { hovR = 0; if (hovE) { if (VZ._win) { if (DT.on) DT.move(hovE); if (DT.tipOff) DT.tipOff(); } else if (DT.on) DT.move(hovE); else spL.move(hovE); } hovE = null; });      /* 19. 12.: počas ťahania okna bez popisu prvku pod myšou */ });      /* najviac raz za snímok */
  cv.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse' || (ev.pointerType === 'pen' && !ev.buttons)) { spL.leave(); if (DT.on && DT.curOff) DT.curOff(); } });      /* 19. 12.: riadok bol omylom v komentári – nitkový kríž ostal stáť, keď myš prešla na 2D symboly (používateľ: „symbol navyše“) */
  const kd = ev => { if (!box.isConnected) return; if (VZ.view !== '3d' && !((ev.ctrlKey || ev.metaKey) && (ev.altKey || ev.shiftKey) && ev.code === 'KeyD')) return;      /* 18. 12.: skryté 3D (počas 2D) neberie klávesy – Ctrl+Z / Delete / Esc patria 2D (inak by Ctrl+Z vrátil dva kroky) */ if (ev.target && (/INPUT|TEXTAREA/.test(ev.target.tagName) || (ev.target.tagName === 'SELECT' && !/^(Delete|Escape)$/.test(ev.key)))) return;      /* 16. 12. používateľ: „delete nejde“ – po výbere v zozname ostal kurzor v ňom */ if (!DT.on && (ev.ctrlKey || ev.metaKey) && /^[fF]$/.test(ev.key) && !SPS.mod) { DT.open(); const db2 = document.querySelector('[data-drw]'); if (db2) db2.classList.add('on'); }      /* 16. 12. používateľ: Ctrl+F = označiť všetky drevené prvky (aj keď ceruzka nie je zapnutá) */ if ((ev.ctrlKey || ev.metaKey) && (ev.altKey || ev.shiftKey) && ev.code === 'KeyD' && diskOk()) { ev.preventDefault(); diagKey(); return; }      /* 18. 12.: priečinok diagnostiky pre Claude (v Chrome / Edge) */
      if ((ev.ctrlKey || ev.metaKey) && (ev.altKey || ev.shiftKey) && ev.code === 'KeyD' && SPS.SP) {      /* podľa klávesy, nie znaku – Ctrl+Alt na slovenskej klávesnici = AltGr (Đ) */ ev.preventDefault(); const SP0 = SPS.SP, R0 = VZ.R || {}, txt = JSON.stringify({v: 1, zk: VZ.zk, drw: SP0.drw || [], wcor: SP0.wcor || null, lvl: SP0.lvl || null, zat: SP0.zat || null, sup: SP0.sup || null, geo: SP0.geo || null, pmr: R0.pmr && R0.pmr.layout ? {walls: R0.pmr.layout.walls, opt: R0.pmr.layout.opt || null} : null});
      /* 18. 12.: Ctrl+Alt+D = nakreslené prvky (len geometria, bez mien) do schránky – na presné preverenie chyby na tej istej zákazke */
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type: 'application/json'})); a.download = (VZ.zk || 'zakazka') + '-kreslenie.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); } catch (e) { /* nič */ }      /* aj ako súbor do Stiahnutých */
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => alert('Údaje kreslenia sú v schránke aj v Stiahnutých (' + (VZ.zk || '') + '-kreslenie.json).'), () => alert('Údaje kreslenia sú v Stiahnutých (' + (VZ.zk || '') + '-kreslenie.json).')); return; }
      if (ev.key === 'Escape' && SPS._selClear) SPS._selClear(); if (ev.key === 'Escape' && P2M && P2M.plan2dSelClear) P2M.plan2dSelClear();      /* 19. 12. používateľ: „výber oknami ako v CADe“ – Esc zruší výber prvkov */
      if (DT.on) { if (DT.key(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); return; } }      /* 17. 12.: kreslenie je v 3D stále zapnuté – nespracované klávesy idú ďalej (statika) */ if (ev.key === 'Home') { home(); ev.preventDefault(); return; } if (spL.key(ev)) ev.preventDefault(); }; window.addEventListener('keydown', kd);
  let d0 = null, pen = null, nT = 0, multi = false, lastTap = null;
  box.addEventListener('pointerdown', ev => { if (ev.target !== cv) return; if (ev.pointerType === 'pen') { pen = ev.pointerId; navPen = true; } }, true);      // pero nikdy neotáča kamerou
  const penEnd = ev => { if (ev.pointerId !== pen) return; pen = null; navPen = false; };
  window.addEventListener('pointerup', penEnd, true); window.addEventListener('pointercancel', penEnd, true);
  box.addEventListener('pointerdown', ev => { if (ev.target === cv) { const ae = document.activeElement; if (ae && ae !== document.body && box.contains(ae) && /INPUT|SELECT|TEXTAREA|BUTTON/.test(ae.tagName)) ae.blur(); }      /* klik do modelu = klávesy idú do modelu (Delete, Esc…) */
    if (ev.target === cv && DT.on && ev.button === 0 && DT.grab(ev)) { ctl.enabled = false; ev.stopImmediatePropagation(); d0 = [ev.clientX, ev.clientY, ev.button, ev.pointerType]; } }, true);      /* 16. 12. používateľ: „klikol som na bodku steny a neťahalo sa to“ – ťahanie konca chytí myš skôr než otáčanie pohľadu */
  cv.addEventListener('pointerdown', ev => { if (ev.pointerType === 'touch') { nT++; if (nT > 1) multi = true; } d0 = [ev.clientX, ev.clientY, ev.button, ev.pointerType]; if (ev.pointerType === 'pen') spL.move(sh(ev)); });
  cv.addEventListener('contextmenu', ev => { if (DT.on) ev.preventDefault(); });
  /* 19. 12. používateľ: VÝBER OKNOM v 2D (zhora) ako v CADe – ťah z prázdneho miesta ľavým tlačidlom; zľava doprava celé vnútri (plný rámik), sprava doľava dotyk (čiarkovaný) */
  ctl.leftWin = () => !!topSv && Math.abs(cam.up.y - 1) < 1e-6 && DT.on && DT.curTool && DT.curTool() === 'vyber';
  let WN = null; cv.addEventListener('pointerdown', ev => { if (ev.button !== 0 || ev.pointerType === 'touch' || !ctl.leftWin() || DT.drag) return; WN = {x: ev.clientX, y: ev.clientY, el: null}; });
  window.addEventListener('pointermove', ev => { if (!WN) return; if (!(ev.buttons & 1)) { if (WN.el) WN.el.remove(); WN = null; VZ._win = false; return; } const dx = ev.clientX - WN.x, dy = ev.clientY - WN.y; if (!WN.el && Math.hypot(dx, dy) < 6) return;
    if (!WN.el) { WN.el = document.createElement('div'); WN.el.className = 'vz-win'; box.appendChild(WN.el); VZ._win = true; if (DT.tipOff) DT.tipOff(); } const br = box.getBoundingClientRect(); WN.el.classList.toggle('cr', dx < 0); Object.assign(WN.el.style, {left: (Math.min(ev.clientX, WN.x) - br.left) + 'px', top: (Math.min(ev.clientY, WN.y) - br.top) + 'px', width: Math.abs(dx) + 'px', height: Math.abs(dy) + 'px'}); });
  window.addEventListener('pointerup', ev => { VZ._win = false; if (!WN) return; const w = WN; WN = null; if (!w.el) return; w.el.remove(); const x0 = Math.min(ev.clientX, w.x), x1 = Math.max(ev.clientX, w.x), y0 = Math.min(ev.clientY, w.y), y1 = Math.max(ev.clientY, w.y); try { DT.selRect(x0, y0, x1, y1, ev.clientX < w.x, ev.shiftKey); } catch (e) { console.warn('výber oknom', e); } try { if (SPS._wselRect && !VZ.R.stub) SPS._wselRect(cv.getBoundingClientRect(), x0, y0, x1, y1, ev.clientX < w.x, ev.shiftKey); } catch (e) { console.warn('výber oknom – prvky', e); } try { if (VZ.top && P2M && P2M.plan2dWin) P2M.plan2dWin(x0, y0, x1, y1, ev.clientX < w.x, ev.shiftKey); } catch (e) { console.warn('výber oknom – symboly', e); } }, true);
  cv.addEventListener('pointercancel', ev => { if (ev.pointerType === 'touch') { nT = Math.max(0, nT - 1); if (!nT) multi = false; } d0 = null; });
  cv.addEventListener('pointerup', ev => { if (DT.drag) { DT.drop(ev); ctl.enabled = true; d0 = null; return; }
    if (DT.on && ev.button === 2 && d0 && d0[2] === 2 && Math.hypot(ev.clientX - d0[0], ev.clientY - d0[1]) < 5) { DT.key({key: 'Escape', rmb: 1}); d0 = null; return; }      /* 15. 12. používateľ: pravé tlačidlo ukončí funkciu (ako Esc); ťahanie pravým ostáva kamera */
    const tch = ev.pointerType === 'touch'; let wasMulti = false; if (tch) { nT = Math.max(0, nT - 1); wasMulti = multi; if (!nT) multi = false; }
    const lim = ev.pointerType === 'pen' ? 1e9 : tch ? 12 : 7;      /* 18. 12. používateľ („neviem odznačiť“): klik s malým pohybom myši je stále klik */
    if (!d0 || d0[2] !== 0 || wasMulti || Math.hypot(ev.clientX - d0[0], ev.clientY - d0[1]) > lim) { d0 = null; return; } d0 = null;
    const e2 = sh(ev); if (ev.pointerType !== 'mouse') spL.move(e2);      // bez hoveru: najprv náhľad na mieste ťuku, potom klik
    if (ev.pointerType !== 'mouse') { const t = performance.now(); if (lastTap && t - lastTap.t < 340 && Math.hypot(ev.clientX - lastTap.x, ev.clientY - lastTap.y) < 28) { lastTap = null; cv.dispatchEvent(new MouseEvent('dblclick', {clientX: ev.clientX, clientY: ev.clientY, bubbles: true})); return; } lastTap = {t, x: ev.clientX, y: ev.clientY}; }
    if (SPS.anaEd && DT.on) { try { DT.close(); } catch (e) { /* nič */ } }      /* 18. 12. používateľ („kliknem mimo a neodznačí sa“): v reze klik vždy patrí rezu – kreslenie sa zavrie */
    if (VZ.top && P2M && P2M.plan2dSelClear && !ev.shiftKey) P2M.plan2dSelClear();      /* 19. 12.: klik do modelu zruší výber symbolov (ako v CADe) */ if (DT.on) { DT.move(e2); if (DT.click(e2) !== 'dalej') return; }
    const r = cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam);
    const WM = []; G.traverse(o => { if (o.isMesh && o.userData.wall && o.visible) WM.push(o); }); const h = rc.intersectObjects(meshes.concat(WM), false)[0]; try { obCard(h ? obHit(h) : null); } catch (e2x) { console.warn('údaje objektu', e2x); }      /* údaje objektu aj v režime spojov */
    if (spL.click(e2, rc)) { if (ev.pointerType === 'touch') spL.leave(); return; } select(h && h.object.userData.mk != null ? h.object.userData.mk : null, true); });
  /* 13. 12.: klik na väzník / stenu ukáže údaje objektu (ten istý objekt ako v 2D) */
  const obHit = h => { const q = [h.point.x * 1000, h.point.y * 1000], mk = h.object.userData.mk; if (mk != null) { let b = null; vaznikyObj(R).forEach(v => { if (v.mark !== mk) return; const d = segDist(q, v.A, v.B); if (!b || d < b.d) b = {v, d}; }); return b && b.v; }
    let b = null; stenyObj(R).forEach(s => { const d = polyD(q, s.poly) + (s.pri && h.point.z * 1000 < s.zb ? 1e6 : 0); if (!b || d < b.d) b = {s, d}; }); return b && b.s; };
  const obCard = o => { let c = box.querySelector('.ob-card'); if (SPS.ana) o = null;      /* 14. 12. používateľ: v analytickom modeli bez popisu prvku */ if (!o) { if (c) c.remove(); return; } if (!c) { c = document.createElement('div'); c.className = 'ob-card'; box.appendChild(c); } c.textContent = objInfo(o); };
  const obEsc = ev => { if (ev.key === 'Escape') obCard(null); }; window.addEventListener('keydown', obEsc);
  // plynulý presun pohľadu k bodu (príklady v štandardoch) – bez modelára, smer pohľadu ostáva
  let fa = 0; const Vv = (x, y, z) => new THREE.Vector3(x, y, z); const focusAt = (Pmm, dist = 1.1, dir0) => { const P = Vv(Pmm[0] / 1000, Pmm[1] / 1000, Pmm[2] / 1000), dir = dir0 ? Vv(dir0[0], dir0[1], dir0[2]).normalize() : cam.position.clone().sub(ctl.target).normalize(), c1 = P.clone().add(dir.multiplyScalar(dist)), t0 = ctl.target.clone(), c0 = cam.position.clone(), st = performance.now(); cancelAnimationFrame(fa);
    const step = () => { const u = Math.min(1, (performance.now() - st) / 450), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; ctl.target.lerpVectors(t0, P, e); cam.position.lerpVectors(c0, c1, e); cam.near = 0.01; cam.updateProjectionMatrix(); ctl.update(); need = true; if (u < 1) fa = requestAnimationFrame(step); }; step(); };
  let selLast;      /* rovnaký výber = žiadna zmena materiálov (bez sekania pri prepínaní) */
  box.style.background = '#141517';      /* 19. 12. používateľ: „prebliknutie z výkresu na 2D“ – priehľadné plátno po presunutí v stránke ukázalo na chvíľu svetlé pozadie pod ním */
  const api3 = {box, scene, cam, renderer, top: topSet, drawNow: () => { const gH = []; try { if (topSv) scene.traverse(x => { if ((x.type === 'GridHelper' || (x.isSprite && x.userData.sym)) && x.visible) { x.visible = false; gH.push(x); } }); renderer.render(scene, cam); } catch (e) { /* nič */ } gH.forEach(x => { x.visible = true; }); },      /* 19. 12.: aj okamžité prekreslenie v 2D bez 3D symbolov spojov a siete (inak sa „symbol navyše“ vracal) */ need: () => { need = true; }, wake: () => wake(),
    sel: mk => { if (!VZ.work) mk = null; if (mk === selLast) { need = true; return; } selLast = mk;      /* prehliadač: výber = izolácia, nie modré zvýraznenie */ Object.entries(mats).forEach(([k, m]) => { const on = mk === k; m.color.set(on ? 0x8DB4E2 : (spView() !== 'plne' ? GHOST3 : m.userData.base || WOOD3)); m.emissive.set(on ? 0x0A2A5A : 0x000000); m.transparent = !!mk && !on; m.opacity = mk && !on ? 0.5 : 1; m.depthWrite = !(mk && !on); m.needsUpdate = true; }); if (spView() !== 'plne') xray(true, SPS.mod ? 0.06 : undefined);      /* priesvitné ostane priesvitné aj po zrušení výberu */ need = true; },
    palDraw, dispose: () => { alive = false; if (DT.on) DT.close(); spL.dispose(); window.removeEventListener('keydown', kd); window.removeEventListener('keydown', obEsc); ro.disconnect(); ctl.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.remove(); if (V3 === api3) V3 = null; }};
  api3.iso = (mk, fly) => iso(mk, fly);
  // PREHLIADAČ: vybraný typ väzníka ostane, ostatné len jemné prerušované obrysy; čísla kusov; kamera na ne (používateľ 30. 11.)
  let ISO = null; const dashM = new THREE.LineDashedMaterial({color: 0x8C95A1, dashSize: 0.07, gapSize: 0.06, transparent: true, opacity: 0.32, depthWrite: false});
  const isoOff = () => { if (!ISO) return; ISO.restore.forEach(f => f()); if (SPS.isoK) { SPS.isoK = null; spL.rebuild(); } ISO.labels.forEach(l => { G.remove(l); l.material.map.dispose(); l.material.dispose(); }); ISO = null; need = true; };
  const numLbl = (n) => { const cv = document.createElement('canvas'), z = 64; cv.width = cv.height = z; const g = cv.getContext('2d'); g.fillStyle = '#5DA831'; g.beginPath(); g.arc(z / 2, z / 2, z / 2 - 2, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 30px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), z / 2, z / 2 + 2);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: t, depthTest: false, transparent: true, sizeAttenuation: false})); sp.scale.set(0.025, 0.025, 1); sp.renderOrder = 40; return sp; };
  const iso = (mk, fly) => { isoOff(); if (!mk) return; const restore = [], labels = [];
    G.traverse(o => { const ud = o.userData;
      if (o.isMesh && ud.mk != null && ud.mk !== mk) { o.visible = false; restore.push(() => { o.visible = true; }); }
      else if (o.isLineSegments && ud.mkE != null && ud.mkE !== mk) { if (!ud.ld) { o.computeLineDistances(); ud.ld = 1; } const m0 = o.material; o.material = dashM; restore.push(() => { o.material = m0; }); }
      else if (o.isMesh && (ud.plt || ud.wall || ud.pom)) { if (ud.plt) { o.visible = false; restore.push(() => { o.visible = true; }); } else { const m = o.material, s0 = [m.transparent, m.opacity, m.depthWrite]; m.transparent = true; m.opacity = 0.12; m.depthWrite = false; m.needsUpdate = true; restore.push(() => { [m.transparent, m.opacity, m.depthWrite] = s0; m.needsUpdate = true; }); } } });
    Object.values(BRG).forEach(g => { const v = g.visible; g.visible = false; restore.push(() => { g.visible = v; }); });
    const box3 = new THREE.Box3(); R.sol.filter(S => S.tm === mk).forEach((S, k) => { const pts = []; (S.members || []).forEach(m => m.V.forEach(v => pts.push(W(S, v)))); if (!pts.length) return; const lo = [0, 1, 2].map(i => Math.min(...pts.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...pts.map(p => p[i])));
      box3.expandByPoint(Vv(...lo)); box3.expandByPoint(Vv(...hi)); const l = numLbl(k + 1); l.position.set((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2] + 0.35); G.add(l); labels.push(l); });
    // súvisiace väzníky (zavesené na vybranom / vybraný zavesený na nich): tlmená modrosivá – v pozornosti, ale nerušia
    const K = new Set(R.sol.map((S, k) => S.tm === mk ? k : -1).filter(k => k >= 0)), rel = new Set();
    contacts(R).forEach(c => { if (c.kd !== 'vv') return; const p = c.key.split(':'), a = +p[1], h = +p[3]; if (K.has(h) && !K.has(a)) rel.add(a); if (K.has(a) && !K.has(h)) rel.add(h); });
    if (rel.size) { const gs = []; rel.forEach(k => { const S = R.sol[k]; (S.members || []).forEach((m, i) => gs.push(solidGeo(m, S, W, i))); }); const g = gs.length ? mergeGeometries(gs, false) : null; gs.forEach(q => q.dispose());
      if (g) { const rm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: 0x9FB3C8, roughness: 0.85, transparent: true, opacity: 0.5, depthWrite: false})); rm.userData.rel = 1; G.add(rm); restore.push(() => { G.remove(rm); rm.geometry.dispose(); rm.material.dispose(); }); } }
    SPS.isoK = K; spL.rebuild();      /* spojovací materiál len pri vybraných väzníkoch */
    ISO = {mk, restore, labels, rel: rel.size};
    if (fly && !box3.isEmpty()) { const cc = box3.getCenter(Vv(0, 0, 0)), r = Math.max(2.5, box3.getSize(Vv(0, 0, 0)).length() * 0.62), dir = cam.position.clone().sub(ctl.target).normalize(), c1 = cc.clone().add(dir.multiplyScalar(r / Math.tan(cam.fov * Math.PI / 360))), t0 = ctl.target.clone(), c0 = cam.position.clone(), st = performance.now(); cancelAnimationFrame(fa);
      const step = () => { const u = Math.min(1, (performance.now() - st) / 600), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; ctl.target.lerpVectors(t0, cc, e); cam.position.lerpVectors(c0, c1, e); ctl.update(); need = true; if (u < 1) fa = requestAnimationFrame(step); }; step(); }
    need = true; };
  // hľadanie väzníka + prepínač symbolov (len prehliadač)
  { const T = R.types.slice().sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true})), fw = document.createElement('div'); fw.className = 'vw-find';
    fw.innerHTML = `<div class="vfi"><svg viewBox="0 0 24 24" width="15" height="15"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input placeholder="Hľadať väzník – napr. N1" autocomplete="off" spellcheck="false"><button class="vfx" title="zrušiť výber (Esc)" hidden>✕</button></div><div class="vfl" hidden></div><div class="vfs" hidden></div>`;
    box.appendChild(fw); ['pointerdown', 'wheel', 'keydown'].forEach(t => fw.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
    const inp = fw.querySelector('input'), lst = fw.querySelector('.vfl'), sum = fw.querySelector('.vfs'), x = fw.querySelector('.vfx');
    const show = mk => { const t = T.find(q => q.mark === mk); inp.value = mk || ''; x.hidden = !mk; lst.hidden = true; sum.hidden = !t; if (t) sum.innerHTML = `<b>${esc(t.mark)}</b><span>${t.count} ${t.count === 1 ? 'kus' : t.count < 5 ? 'kusy' : 'kusov'}</span><span>${fm(t.span)} × ${fm(t.height)} mm</span>${ISO && ISO.rel ? `<span class="vrel"><i></i>súvisí ${ISO.rel}</span>` : ''}`; };
    const pick = mk => { VZ.sel = mk; iso(mk, true); show(mk); };
    const fill = () => { const q = inp.value.trim().toLowerCase(), L = T.filter(t => !q || t.mark.toLowerCase().includes(q)); lst.innerHTML = L.map(t => `<button data-fm="${esc(t.mark)}"><b>${esc(t.mark)}</b><small>×${t.count}</small></button>`).join('') || '<p>Nič nenájdené</p>'; lst.hidden = false; lst.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => pick(b.dataset.fm)); };
    inp.onfocus = fill; inp.oninput = fill; inp.onblur = () => setTimeout(() => { lst.hidden = true; }, 150);
    inp.onkeydown = ev => { if (ev.key === 'Enter') { const q = inp.value.trim().toLowerCase(), t = T.find(t => t.mark.toLowerCase() === q) || T.find(t => t.mark.toLowerCase().includes(q)); if (t) { pick(t.mark); inp.blur(); } } if (ev.key === 'Escape') { pick(null); inp.blur(); } };
    x.onclick = () => pick(null);
    window.addEventListener('keydown', ev => { if (ev.key === 'Escape' && ISO && box.isConnected && !SPS.mod) pick(null); });
    api3.vwPick = pick; }
  api3.solidCol = hex => { Object.entries(mats).forEach(([mk, m]) => { const F0 = R.byMark[mk]; if (F0 && (F0.members || []).length <= 1 && !(F0.plates || []).length) { m.color.setHex(hex); m.userData.base = hex; } }); need = true; };      /* testy – ukážky farieb */
  api3.grpApply = () => { if (box.classList.contains('ws-ana')) return; G.children.forEach(ch => { const u = ch.userData; if (u.mk != null) ch.visible = !grpHid().has(preOf(u.mk)); else if (u.mkE != null) ch.visible = !grpHid().has(preOf(u.mkE)); }); need = true; };      /* 15. 12.: skupiny z 2D / statiky platia aj v 3D */
  api3.grpApply();
  /* 18. 12. diagnostika pre Claude – čo sa robí (pohľad, kamera, krok) a celý stav zákazky; zapisuje sa len do priečinka, ktorý vybral používateľ */
  diagInit({ctx: () => { const q = s2 => { const e2 = document.querySelector(s2); return e2 ? e2.textContent.replace(/\s+/g, ' ').trim().slice(0, 160) : ''; }, c = ctl && ctl.target;
      return {zk: VZ.zk, pohlad: [VZ.view, SPS.ana ? 'statika' : '', SPS.anaEd ? 'rez statiky ' + (SPS.anaEd.tm || '') + ' (' + (SPS.anaV || '') + ')' : '', REZ ? 'rez: ' + REZ : '', DT.on ? 'kreslenie' : '', SPS.mod ? 'modelár' : ''].filter(Boolean).join(' · '),
        tip: q('.dw-tip') || q('.uc-sn'), st: SPS.st || '', vyber: q('.dw-bar .dw-n') || (SPS.anaMem ? 'prút ' + SPS.anaMem.mi : '') || ((SPS.wsel || []).length ? 'okno ' + new Set(SPS.wsel.map(e => e.k)).size + ' prvkov' : '') || (SPS.elSel ? 'prvok ' + ((R => R && R.sol && R.sol[SPS.elSel.k] && R.sol[SPS.elSel.k].tm) (VZ.R) || SPS.elSel.k) : '') || '',      /* 19. 12.: diagnostika vidí aj výber prvkov modelu */
        kam: {p: cam.position.toArray().map(v => Math.round(v * 1e4) / 1e4), t: c ? c.toArray().map(v => Math.round(v * 1e4) / 1e4) : null, fov: Math.round(cam.fov * 1e6) / 1e6, w: renderer.domElement.clientWidth, h: renderer.domElement.clientHeight}}; },
    state: () => { const SP0 = SPS.SP || {}, R0 = VZ.R || {}; return {sp: SP0, pmr: R0.pmr && R0.pmr.layout ? {walls: R0.pmr.layout.walls, opt: R0.pmr.layout.opt || null} : null}; }});
  api3.R = R; api3.braceHits = braceHits; api3.braceKind = braceKind; api3.THREE = THREE; api3.TU = TU; api3.MEM = MEM; api3.SELD = SELD; api3.SELT = SELT; api3.G = G; api3.tint = on => tint(on);      /* testy a ukážky (bez vplyvu na aplikáciu) */ api3.pretty = on => pretty(on); api3.bg = () => bgSet(); api3.focus = focusAt; api3.spL = spL; api3.openMod = openMod; api3.closeMod = closeMod; api3.modView = modView; api3.ctl = ctl; api3.scene = scene; api3.drw = DT; api3.impCheck = () => impCheck((SPS.SP && SPS.SP.drw) || []); SPS._drwEl = mk => DT.elem ? DT.elem(mk) : null; SPS._drwEnds = (mk, dA, dB) => DT.ends && DT.ends(mk, dA, dB); SPS._drwProp = (mk, k, v) => DT.prop && DT.prop(mk, k, v); SPS._lvLines = mk => DT.lvLines ? DT.lvLines(mk) : []; VZ._drwAuto = () => setTimeout(() => { if (ROLE !== 'pro' || !alive || !box.isConnected || VZ.view !== '3d' || SPS.anaEd || SPS.mod || DT.on || !SPS.SP) return; try { DT.open(); } catch (e) { console.warn('kreslenie', e); } }, 0);      /* 17. 12. používateľ: „ceruzku odstráň – pokým budem v 3D, budem mať vždy prístupné spodné funkcie pre kreslenie“ */; api3.walls = hideSet => { buildWalls(); buildPom(); if (box.classList.contains('ws-ana')) { const AW = anaMats(); WALLG.concat(POMG).forEach(ch => { const u = ch.userData; if (ch.isMesh && (u.wall || u.pom)) { u.matA = ch.material; ch.material = u.pom ? AW.p : AW.w; } if (ch.isLineSegments && u.wallE) { u.matA = ch.material; ch.material = AW.e; } ch.visible = ((u.wall || u.wallE) && !SPS.anaHW) || ((u.pom || u.pomCut) && !SPS.anaHP); }); }      /* v statike rovnaký vzhľad ako po otvorení */ if (hideSet) WALLG.forEach(o => { if (o.userData.wid && hideSet.has(o.userData.wid)) o.visible = false; }); need = true; }; window.__vzk = api3; window.__sps = SPS; window.__vz = VZ; box.querySelectorAll('.uc-ov').forEach(x => x.remove());      /* 17. 12. používateľ („vyšiel som z rezu a ostalo to modré“): žiadne úchopy zo starého 3D */ if (VZ._drwAuto) setTimeout(() => VZ._drwAuto(), 60); if (SPS.anaEd && SPS._anaEdStart) { const k0 = SPS.anaEd.k; setTimeout(() => { try { if (SPS.anaEd && SPS.anaEd.k === k0 && R.sol[k0]) SPS._anaEdStart(k0); else if (SPS.anaEd && SPS._anaEdEnd) SPS._anaEdEnd(); } catch (e) { console.warn('rez po prestavaní 3D', e); } }, 0); }      /* 17. 12. používateľ („prečo ma to po dvojkliku hodilo do takejto pozície“): 3D sa prestavalo (zavretie kreslenia) – rez väzníka sa obnoví (kamera, orez, steny) */ window.__vzkThumb = (ty) => thumbOf(ty, spLib()); V3 = api3; api3.sel(VZ.sel); loop();
}

// ------------------------------------------------------------------ REZ ako stavebný výkres krovu (2D, vektorovo): prerezané prvky šrafované (drevo krížom, murivo šikmo),
// za rezom pohľad na väzníky a steny (bližšie prekrývajú vzdialenejšie), výškové kóty a kóty stien; čiara rezu a smer pohľadu z pôdorysu

// ------------------------------------------------------------------ REZ: skrytá 3D scéna, ortografický pohľad orezaný zvislou rovinou rezu → obrázok na výkres
/* úloha až po chvíli nečinnosti (myš, koliesko, klávesy) – ťažká práca nepreruší posúvanie výkresu hneď po načítaní */
// ------------------------------------------------------------------ SVG pomôcky (mm, os y hore → v SVG dole)


// zoom kolieskom k bodu, posun stredným tlačidlom (ľavé = výber), dvojklik kolieskom = celé
let PLVB = null;      /* 12. 12. používateľ: „nemeň mi pozíciu zobrazenia“ – pohľad pôdorysu prežije prekreslenie (otvorenie Spojov, Skladu, Tlače…) */
function panZoom(svg, vb0) {
  const keep = svg.classList.contains('p2-svg'), kk = VZ.zk + '|' + vb0.join(',');
  const keep2 = keep && VZ._p2keep && PLVB && PLVB.k.startsWith(VZ.zk + '|'); VZ._p2keep = false;      /* 18. 12.: prekreslenie po zmene modelu v 2D – pohľad ostane, aj keď sa zmenil rozsah */
  let vb = keep && PLVB && (PLVB.k === kk || keep2) ? PLVB.vb.slice() : vb0.slice(), vbR = 0, mvT = 0; const set = () => { if (keep) PLVB = {k: kk, vb: vb.slice()}; const H = document.documentElement; if (!mvT) H.classList.add('vz-mv'); clearTimeout(mvT); mvT = setTimeout(() => { mvT = 0; H.classList.remove('vz-mv'); }, 180); if (!vbR) vbR = requestAnimationFrame(() => { vbR = 0; svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); svg.dispatchEvent(new Event('p2zoom')); }); };      /* 12. 12. (záťaž PC): výkres sa prekreslí najviac raz za snímku, nie pri každej udalosti myši */
  const pt = ev => { const r = svg.getBoundingClientRect(), s = Math.max(vb[2] / r.width, vb[3] / r.height), ox = (r.width * s - vb[2]) / 2, oy = (r.height * s - vb[3]) / 2; return [vb[0] - ox + (ev.clientX - r.left) * s, vb[1] - oy + (ev.clientY - r.top) * s, s]; };
  svg.addEventListener('wheel', ev => { ev.preventDefault(); const [x, y, s] = pt(ev), wk = wheelKind(ev);
    if (wk === 'pan') { vb = [vb[0] + ev.deltaX * s, vb[1] + ev.deltaY * s, vb[2], vb[3]]; set(); return; }      /* touchpad: 2 prsty = posun */
    const dy = ev.deltaY * (wk === 'pinch' ? 4 : 1), k = Math.exp((dy > 0 ? 1 : -1) * Math.min(0.35, Math.abs(dy) / 400)); vb = [x - (x - vb[0]) * k, y - (y - vb[1]) * k, vb[2] * k, vb[3] * k]; set(); }, {passive: false});
  let drag = null, midT = 0; svg.addEventListener('pointerdown', ev => { if (ev.button !== 1) return; ev.preventDefault(); const t = performance.now(); if (t - midT < 400) { vb = vb0.slice(); set(); midT = 0; return; } midT = t; drag = {x: ev.clientX, y: ev.clientY, vb: vb.slice(), s: pt(ev)[2]}; svg.setPointerCapture(ev.pointerId); });
  svg.addEventListener('pointermove', ev => { if (!drag) return; vb = [drag.vb[0] - (ev.clientX - drag.x) * drag.s, drag.vb[1] - (ev.clientY - drag.y) * drag.s, vb[2], vb[3]]; set(); });
  svg.addEventListener('pointerup', () => { drag = null; }); set();
  // prsty: 1 prst posun, 2 prsty zoom + posun, dvojťuk = celé (pero ostáva na výber)
  svg.style.touchAction = 'none'; const T = new Map(); let g0 = null, tap = 0;
  const g = () => { const a = [...T.values()]; if (!a.length) return null; const cx = a.reduce((s, p) => s + p.x, 0) / a.length, cy = a.reduce((s, p) => s + p.y, 0) / a.length, d = a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0; return {cx, cy, d, n: a.length}; };
  const start = () => { const q = g(); g0 = q && Object.assign(q, {vb: vb.slice(), p: pt({clientX: q.cx, clientY: q.cy})}); };
  svg.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'touch') return; T.set(ev.pointerId, {x: ev.clientX, y: ev.clientY}); svg.setPointerCapture(ev.pointerId); start();
    if (T.size === 1) { const t = performance.now(); if (t - tap < 320) { vb = vb0.slice(); set(); tap = 0; } else tap = t; } });
  svg.addEventListener('pointermove', ev => { if (!T.has(ev.pointerId)) return; T.set(ev.pointerId, {x: ev.clientX, y: ev.clientY}); const q = g(); if (!q || !g0 || q.n !== g0.n) return;
    const k = q.n > 1 && q.d > 10 && g0.d > 10 ? g0.d / q.d : 1, s0 = g0.p[2], w = g0.vb[2] * k, h = g0.vb[3] * k;
    vb = [g0.p[0] - (g0.p[0] - g0.vb[0]) * k - (q.cx - g0.cx) * s0 * k, g0.p[1] - (g0.p[1] - g0.vb[1]) * k - (q.cy - g0.cy) * s0 * k, w, h]; set(); });
  const end = ev => { if (!T.has(ev.pointerId)) return; T.delete(ev.pointerId); start(); }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
}
// ------------------------------------------------------------------ PÔDORYS (rozmiestnenie väzníkov ako Tectum: väzníky tmavo, štítové rebríky žlto, kóty zelené)
// POREZOVÝ PLÁN STUŽENIA (používateľ 30. 11.): rezivo na stuženie je vždy 6 m; kusy sa rozložia na 6 m laty s najmenším odpadom (najlepšie zaradenie od najdlhších,
// potom výmeny dvojíc medzi latami), kusy sa číslujú podľa laty – rovnaké číslo je na výkrese stuženia, „ako lego“. Kus dlhší ako lata sa delí na rovnaké časti (nadpojiť na väzníku).
let P2H = null;      /* posledný vykreslený 2D – ostane viditeľný, kým nie je hotový nový */
function plan2dOpen(box) { const h = document.createElement('div'); h.className = 'p2-host'; if (P2H && !box.contains(P2H)) box.replaceChildren(P2H);      /* vykreslí sa bokom a vymení naraz – bez prázdneho prebliknutia */
  P2D.then(m => m.plan2dView(h, p2opts({zk: VZ.zk, panZoom, dxf: VZ.R ? (VZ.pd || {text: '', name: '', R: VZ.R, gen: 1}) : null, ro: !!VZ.R && !VZ.work, load: VZ.load, navrh: VZ.R && !VZ.R.stub ? () => navrh2d(VZ.R) : null, plates: VZ.R && !VZ.R.stub ? () => platesOf(VZ.R) : null, pome: POME, pomSave: () => { spSaveStat(); }, drwList: () => (SPS.SP && SPS.SP.drw) || [], drwOp: (op, ids, dv) => { const D = window.__vzk && window.__vzk.drw, n = D && D.planOp ? D.planOp(op, ids, dv) : 0; if (n) plan2dAfter(); return n; }, drwUndo: () => { const D = window.__vzk && window.__vzk.drw; try { if (D && D.undo) { D.undo(); plan2dAfter(); return true; } } catch (e) { /* nič */ } return false; }})))      /* 18. 12.: výber oknom v pôdoryse – zmazať / posunúť / kopírovať nakreslené prvky */.then(() => { if (!box.isConnected) return; box.replaceChildren(h); P2H = h; });
}
function planView(box) { ovlOn(false); plan2dOpen(box); }
const p2opts = o => o;
/* 19. 12. používateľ: VÝKRES NAD 2D (krok 2) – ten istý výkres (symboly, čiary, kóty, hladiny, náhľady, knižnica spojov) leží nad modelom zhora;
   pohľad riadi kamera 3D (koliesko, stredné tlačidlo), výkres ju len nasleduje – symboly majú svoju veľkosť v mm, pri oddialení sa zmenšia */
let OVL = null;
function ovlSync() { if (!OVL || !OVL.svg || !V3 || !V3.cam) return; const top = Math.abs(V3.cam.up.y - 1) < 1e-6; OVL.el.style.display = top ? '' : 'none'; if (!top) return;      /* v reze výkres zhora skrytý */ const cam = V3.cam, cv = V3.renderer.domElement, r = cv.getBoundingClientRect(); if (!r.width || !r.height) return; const D = cam.position.z - V3.ctl.target.z, h = 2 * D * Math.tan(cam.fov * Math.PI / 360) * 1000, w = h * r.width / r.height, cx = cam.position.x * 1000, cy = cam.position.y * 1000;
  const sr = OVL.svg.getBoundingClientRect(), dx = (sr.left + sr.width / 2 - r.left - r.width / 2) * w / r.width, dy = (sr.top + sr.height / 2 - r.top - r.height / 2) * h / r.height, k = Math.max(sr.width / r.width, sr.height / r.height) || 1;
  OVL.svg.setAttribute('viewBox', `${(cx + dx - w * k / 2).toFixed(2)} ${(-cy + dy - h * k / 2).toFixed(2)} ${(w * k).toFixed(2)} ${(h * k).toFixed(2)}`); }
function ovlPanZoom(svg) { if (!OVL) return; OVL.svg = svg; const cv = V3.renderer.domElement, fw = (t, ev) => { try { cv.dispatchEvent(new PointerEvent(t, ev)); } catch (e) { /* nič */ } };
  svg.addEventListener('wheel', ev => { ev.preventDefault(); ev.stopPropagation(); cv.dispatchEvent(new WheelEvent('wheel', ev)); }, {passive: false});
  let nav = false; svg.addEventListener('pointerdown', ev => { if (ev.button !== 1) return; nav = true; ev.preventDefault(); ev.stopImmediatePropagation(); fw('pointerdown', ev); }, true);
  svg.addEventListener('pointermove', ev => { if (nav) { ev.stopImmediatePropagation(); fw('pointermove', ev); } }, true);
  svg.addEventListener('pointerup', ev => { if (nav) { nav = false; ev.stopImmediatePropagation(); fw('pointerup', ev); } }, true);
  svg.style.pointerEvents = 'none'; ovlSync(); requestAnimationFrame(ovlSync); }
function ovlOn(on) { if (!on || !V3 || !V3.box || !VZ.R) { if (OVL) { OVL.el.remove(); OVL = null; } return; } if (OVL && OVL.el.isConnected && OVL.el.parentNode === V3.box) return; if (OVL) OVL.el.remove();
  const el = document.createElement('div'); el.className = 'vz-ovl'; const h = document.createElement('div'); h.className = 'p2-host'; el.appendChild(h); V3.box.appendChild(el); OVL = {el, h, svg: null}; const my = OVL;
  const D = () => window.__vzk && window.__vzk.drw;
  P2D.then(m => { if (OVL !== my) return; m.plan2dView(h, p2opts({zk: VZ.zk, panZoom: ovlPanZoom, dxf: VZ.pd || {text: '', name: '', R: VZ.R, gen: 1}, ro: !VZ.work, load: VZ.load, navrh: !VZ.R.stub ? () => navrh2d(VZ.R) : null, plates: !VZ.R.stub ? () => platesOf(VZ.R) : null, pome: POME, pomSave: () => { spSaveStat(); }, drwList: () => (SPS.SP && SPS.SP.drw) || [],
    ovl: {tool: () => { const d = D(); return d && d.curTool ? d.curTool() : 'vyber'; }, toVyber: () => { const d = D(); if (d && d.toVyber) d.toVyber(); }}})); OVL.m = m; }); }
function ovlMove(ev) { if (!OVL || !OVL.svg || !OVL.m || !OVL.m.plan2dWant) return; OVL.svg.style.pointerEvents = OVL.m.plan2dWant(ev) ? 'auto' : 'none'; }
/* 18. 12. používateľ („posunul som – strecha a šrafa tam ostala“, „má to fungovať dokopy“): zmena modelu v 2D → celý pôdorys nanovo (šrafa stien, obrys strechy) a 3D sa postaví nanovo pri prepnutí */
function plan2dAfter() { VZ._3dDirty = true; setTimeout(() => { VZ._p2keep = true; if (VZ.view !== '3d' && P2H && P2H.isConnected && P2H.parentNode) plan2dOpen(P2H.parentNode); }, 0); }      /* 2D = pôdorys z DXF so symbolmi */

// ------------------------------------------------------------------ KONTROLA proti výrobným podkladom
/* REPORT nad modelom (Spojovací · Rezivo · Plechy) nahradila karta Tlač (12. 12.) – pôvodný kód v archiv/src/vaznik/vaznik_pred_kartami.js */
/* 12. 12. používateľ: po položení vlastného detailu sa neotvorí celé okno Spoje – len malá pomocná tabuľka na zadanie prostriedkov (nad modelom) */
window.addEventListener('vz-spoje', ev => { const id = ev.detail && ev.detail.sel; if (!id || !HOST) return; const main = HOST.querySelector('.ws-main'); if (!main) return;
  let q = HOST.querySelector('#sj-quick'); if (q) q.remove(); q = document.createElement('div'); q.id = 'sj-quick'; q.className = 'sj-quick'; main.appendChild(q);
  const close = () => { q.remove(); document.removeEventListener('pointerdown', out, true); try { window.dispatchEvent(new Event('vz-2d-redraw')); } catch (e) { /* nič */ } };
  const out = e => { if (!q.contains(e.target)) close(); }; setTimeout(() => document.addEventListener('pointerdown', out, true), 50);
  import('./spojepanel.js').then(m => m.spojeQuick(q, ctxOf(), id, close)); });
window.addEventListener('keydown', ev => { if (ev.key === 'Escape' && VZ.pn && !(ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName))) { ev.preventDefault(); ev.stopPropagation(); panelSet(null); } }, true);      /* Esc zavrie tabuľu */
/* 15. 12. používateľ: Tab už neprepína 2D ⇄ 3D – pri kreslení prepína pracovnú rovinu (kreslenie.js) */
// pre testy
if (typeof window !== 'undefined') window.__vaz = {VZ, SPS, v3: () => V3, load: vzkLoad, view: v => { VZ.view = v; draw(); }, select: mk => select(mk, false)};
try { window.__obj = (x, y) => { const o = objAt(VZ.R, [x, y]); return o && objInfo(o); }; window.__navrh2d = () => navrh2d(VZ.R); window.__who = () => contacts(VZ.R).map(c => [c.tm, c.kd === 'ul' ? 'POM' + c.pi : c.host, (c.at || []).slice(0, 2).map(Math.round), whoEnds(VZ.R, c)]); window.__contacts = () => contacts(VZ.R).map(c => ({key: c.key, kd: c.kd, tm: c.tm, host: c.host, sP: c.sP, ax: c.ax, axJ: c.axJ, end: c.end, at: c.at, lb: lowBlocked(VZ.R, c), endS: c.endS})); window.__walls = () => (VZ.R.pmr.layout.walls || []).map(w => (w.poly || []).map(p => p.map(Math.round))); window.__plates = () => platesOf(VZ.R).filter(Boolean).map(p => ({i: p.i, A: p.A.map(Math.round), B: p.B.map(Math.round), hw: p.hw, q: p.pieces.map(x => x.quad.map(v => v.map(Math.round)))})); } catch (e) { /* test */ }
