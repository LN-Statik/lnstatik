/* APP – NAČÍTANIE ZÁKAZKY: výber súborov (vlastný priečinok / server), tri cesty načítania (prvky appky · jednorazová premena importu · nový projekt), spoločné dokončenie (2D, zaťaženie, zavetrenie, 3D, statika). */
import {BR_KINDS} from '../model/zavetrenie.js';
import {spLoad, SPS, spSaveStat} from '../spoje/stav.js';
import {EMPTY_D, drwMerge, impWalls} from '../model/prvky.js';
import {natSet, natFromIfc, natSpan, natRoof, natPack, natUnpack} from '../model/natyp.js';
import {chimneysOf} from '../3d/layer3d.js';
import {POME, zavApply} from '../spoje/spoje.js';
import {diskInfo, diskDir, diskFind} from './disk.js';
import {dxfDecode} from '../2d/dxf2d.js';
import {diagSrc} from './diag.js';
import {stenySev, pomSpoj} from '../2d/steny2d.js';
import {VZ, HOST, pickBg, esc, brKind, draw, api, ROLE, devUp, fileBuf, LSset, P2D, pre3dBuild, V3} from './vaznik.js';
// ------------------------------------------------------------------ výber súborov zákazky
/* 11. 12. používateľ: „načítavame už iba 3 podklady“ – export Pamiru: <ZK>.ifc (3D), <ZK>*.dxf (pôdorys so zavetrením), <ZK>.json (prierezy, druhy prútov, steny).
   Starý postup (.pmr, MXF, výrobné PDF, TrussList, výkres krovu, materiál, uložená kópia modelu) bol zmazaný (história gitu). */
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

export function progHtml() { const S = VZ.steps || []; VZ.pT = curP(); setTimeout(progAnim, 30);      /* prekreslenie: čiara pokračuje z miesta, kde bola */      /* LNholz (3. 12.): číslo zákazky, tenká vínová čiara, pod ňou práve bežiaci krok – bez zelených bodiek */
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
export function newpAll() { try { return JSON.parse(localStorage.getItem('lnsm_newp') || '{}') || {}; } catch (e) { return {}; } }
export function newpAdd(zk, name) { const A = newpAll(); A[zk] = {name, t: Date.now()}; try { localStorage.setItem('lnsm_newp', JSON.stringify(A)); } catch (e) { /* nič */ } }
async function newpSrv(zk) { try { await spLoad(zk); return !!(SPS.SP && SPS.SP.newp); } catch (e) { return false; } }
async function newpOpen(zk) { const NP = newpAll()[zk] || {}; ['find', 'ifc', 'pd'].forEach(k => step(k, 'skip', 'nový projekt – bez podkladov'));
  step('build', 'run'); const {buildRoofIfc} = await import('../model/ifcroof.js');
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
async function natConvert(zk, D, buildRoofIfc, save) { const SP = SPS.SP, R = VZ.R, r4 = v => Math.round(v * 1e4) / 1e4;
  const N = natFromIfc(D), keep = (SP.drw || []).filter(d => d.imp == null && !d.itr)      /* d.imp = stena zo starého importu – nahradí ju nová */, lv = (SP.lvl && SP.lvl[0] && SP.lvl[0].id) || 1; let id = Math.max(0, ...keep.map(d => +d.id || 0));
  const WS = (R.pmr && R.pmr.layout && R.pmr.layout.walls) || [], W = impWalls(WS, chimneysOf(WS), id); W.forEach(d => { d.lv = lv; id = Math.max(id, d.id); });
  const RF0 = [], TR = N.inst.map(it => { const T = N.typy[it.tid], L = natSpan(T), A = it.M.o.map(r4); return {id: ++id, itr: 1, tid: it.tid, mark: it.mark, A, B: [r4(A[0] + it.M.x[0] * L), r4(A[1] + it.M.x[1] * L), A[2]], lv}; });
  const RFn = natRoof(D); if (RFn) RF0.push({id: ++id, roof: 1, P: RFn.P, F3: RFn.F3, lv});      /* strecha appky s rovinami ako z Pamiru */
  const NV = {v: 1, typy: N.typy, pj: pjSmall(VZ.pjson), braces: D.braces || [], supports: D.supports || [], loose: D.loose || [], proj: D.proj || '', site: D.site || '', app: D.app || '', name: (R.meta && R.meta.TextValue0) || '', place: (R.meta && R.meta.TextValue1) || '', at: new Date().toISOString()};
  const r = save ? await api({op: 'vt_save', zk, z: await natPack(NV)}) : {ok: 1}; if (!r || !r.ok) throw new Error('Typy prvkov sa nepodarilo uložiť' + (r && r.msg ? ': ' + r.msg : ''));
  SP.drw = keep.concat(W, RF0, TR); SP.nat = 1; ['impW', 'impWi', 'sup', 'chk', 'memb', 'pom'].forEach(k => { delete SP[k]; }); SP.list = []; POME.m = {}; SPS.forceEmpty = true; if (save) spSaveStat();      /* používateľ: ručné úpravy spojov a statiky na prvkoch z importu sa strácajú – spoje sa spravia nanovo zo symbolov 2D */
  return natBuildR(NV, buildRoofIfc); }
/* ================================================================== NAČÍTANIE ZÁKAZKY
   A) prvky appky (SP.nat): spoje + prvky zo servera, typy väzníkov (vt_load) → model. Podklady sa nečítajú.
   B) ešte nepremenená zákazka: podklady (.ifc .json .dxf) → model importu → JEDNORAZOVÁ premena na prvky appky
      (pri „len čítanie“ sa premení len v pamäti, neuloží sa).
   C) nový projekt bez podkladov: newpOpen.
   Potom spoločne (loadFinish): nakreslené prvky → 2D → zaťaženie, zavetrenie → 3D a statika. */
async function natRead(zk) {      /* A: typy väzníkov zo servera; null = zákazka ešte nie je premenená */
  if (!SPS.SP || !SPS.SP.nat) return null;
  const r = await api({op: 'vt_load', zk}); if (!r || !r.data) throw new Error('Typy prvkov zákazky (väzníky) sa nenašli na serveri.');
  return natUnpack(r.data); }
async function natOpen(NV) {
  ['find', 'ifc', 'pd'].forEach(k => step(k, 'skip', 'prvky appky – podklady netreba')); step('build', 'run'); await new Promise(r => setTimeout(r, 50));
  const {buildRoofIfc} = await import('../model/ifcroof.js'); natBuildR(NV, buildRoofIfc);
  step('build', 'ok', Object.keys(NV.typy || {}).length + ' typov väzníkov · prvky appky'); return buildRoofIfc; }
async function impRead(zk, warn) {      /* B: podklady → model importu; vráti {D, BRI}, alebo null (otvoril sa nový projekt / iná zákazka) */
    /* 11. 12.: nastavený vlastný priečinok projektov má vždy prednosť – aj pri automatickom otvorení poslednej zákazky; bez povolenia sa nepadá na server, ale požiada o prístup */
    if (!VZ.dk || VZ.dk.src === undefined) { try { VZ.dk = Object.assign(VZ.dk || {}, {src: await diskInfo('src')}); } catch (e) { /* nič */ } }
    VZ.dkAsk = false; if (VZ.dk && VZ.dk.src && VZ.dk.src.perm !== 'granted') { let ok = null; try { ok = await diskDir('src', true); } catch (e) { ok = null; } if (!ok) { VZ.dkAsk = true; throw new Error('Priečinok projektov (' + VZ.dk.src.name + ') treba po spustení prehliadača povoliť.'); } VZ.dk.src.perm = 'granted'; }
    step('find', 'run', VZ.dk && VZ.dk.src ? 'môj priečinok projektov' : ''); const F = VZ.dk && VZ.dk.src ? await diskFind(zk) : await api({op: 'find', zk}); if (!F.ok) { if (await newpSrv(zk)) { await newpOpen(zk); return; } throw new Error(F.msg || 'Zákazka sa nenašla.'); }
    const U = pickJob(F, zk); VZ.find = F; VZ.used = U; if (!U.ifc && await newpSrv(zk)) { await newpOpen(zk); return; } if (!U.ifc) throw new Error('V priečinku ' + F.name + ' chýba export strechy: ' + zk + '.ifc (+ .dxf a .json). Program načítava len tieto tri podklady.');
    step('find', 'ok', F.name + ' · ' + (F.files || []).length + ' súborov');
    if (VZ.dk && VZ.dk.src && ROLE === 'pro') devUp(zk, [U.ifc, U.pd, U.pj]);      /* 14. 12.: kópia podkladov na server – aby zákazku otvoril aj telefón (len zmenené súbory, na pozadí) */
    VZ.pjson = null; const SRCF = []; if (U.pj) { try { const bj = await fileBuf(U.pj.p); SRCF.push({name: 'e.json', buf: bj}); VZ.pjson = JSON.parse(new TextDecoder().decode(bj)); } catch (e) { console.warn('JSON Pamiru', e); } } else warn.push('Pri ' + U.ifc.rel.split('/').pop() + ' chýba ' + zk + '.json – druhy prútov (pás / výplň) sú odhadom.');
    VZ.bvx = null; if (U.bvx) { try { const {readBvx} = await import('../vystupy/rezivo.js'); VZ.bvx = Object.assign(readBvx(new TextDecoder().decode(await fileBuf(U.bvx.p))), {name: U.bvx.rel.split('/').pop(), t: U.bvx.t}); } catch (e) { console.warn('BVX', e); } }
    step('ifc', 'run', U.ifc.rel); await new Promise(r => setTimeout(r, 50)); const [{readIfc}, {buildRoofIfc}] = await Promise.all([import('../model/ifc.js'), import('../model/ifcroof.js')]); const bI = await fileBuf(U.ifc.p); SRCF.push({name: zk + '.ifc', buf: bI}); const D = readIfc(bI); step('ifc', 'ok', U.ifc.rel + ' · ' + D.asm.length + ' kusov');
    if (VZ.zk !== zk) return;
    if (U.pd) { step('pd', 'run', U.pd.rel); try { const bD = await fileBuf(U.pd.p); SRCF.push({name: 'e.dxf', buf: bD}); VZ.pd = {text: dxfDecode(bD), name: U.pd.rel.split('/').pop()}; if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson); step('pd', 'ok', U.pd.rel); } catch (e) { VZ.pd = null; warn.push('Pôdorys DXF: ' + e.message); step('pd', 'err', e.message); } } else step('pd', 'skip', 'nenájdený – ulož aj ' + zk + '.dxf');
    try { diagSrc(zk, SRCF); } catch (e) { /* nič */ }      /* 19. 12.: podklady aj do diagnostiky */
    step('build', 'run'); await new Promise(r => setTimeout(r, 50));      /* čiara sa rozbehne pred ťažkým krokom */ const T = jobTitle(F); VZ.R = buildRoofIfc(D, VZ.pjson, {name: T.name, place: T.place, dxf: VZ.pd && VZ.pd.text}); VZ.R._bld = buildRoofIfc; if (VZ.R.pom && !VZ.R.pom.ok) warn.push(VZ.R.pom.co + ': ' + VZ.R.pom.det);
    try { if (VZ.R.pmr && VZ.R.pmr.layout) VZ.sevN = stenySev(VZ.R.pmr.layout.walls || []); } catch (e) { console.warn('švy stien', e); }      /* 13. 12.: šikmý šev v priamke a drobné odskoky z Pamiru */
    try { if (VZ.R.pmr && VZ.R.pmr.layout) VZ.pomN = pomSpoj(VZ.R.pmr.layout.walls || []); } catch (e) { console.warn("spoje pomúrnic", e); VZ.pomN = String(e && e.stack); }      /* 13. 12.: rohy pomúrnic (L, T, pokos) raz v modeli – 2D aj 3D kreslia tú istú pomúrnicu */
    if (VZ.pd && !VZ.R.stub) VZ.pd.R = VZ.R;      /* 13. 12.: steny a väzníky ako objekty – 2D kreslí z modelu */
    if (VZ.pd && VZ.R.pmr && VZ.R.pmr.layout) VZ.pd.walls = (VZ.R.pmr.layout.walls || []).filter(w => w.poly && w.poly.length >= 3).map(w => ({poly: w.poly, zt: w.zt, typ: w.typ || '', name: w.name || ''}));      /* 13. 12.: obrysy stien pre opravu kresby stien v 2D */
    step('build', 'ok', VZ.R.types.length + ' typov · ' + VZ.R.sol.length + ' ks · ' + VZ.R.pmr.layout.braces.length + ' latiek zavetrenia');
  return {D, BRI: buildRoofIfc}; }
export async function vzkLoad(zk) {
  zk = String(zk || '').replace(/\s+/g, '').toUpperCase(); if (!zk || VZ.busy) return;
  Object.assign(VZ, {zk, busy: true, pDisp: 0, err: '', msg: '', sel: null, find: null, used: {}, R: null, pd: null}); stepsInit(); LSset('lnsm_vzk', zk); draw();
  const warn = [];
  try {
    if (newpAll()[zk]) { await newpOpen(zk); return; }
    await spLoad(zk);
    const NV = await natRead(zk); let BRI;
    if (NV) BRI = await natOpen(NV);
    else {
      const I = await impRead(zk, warn); if (!I || VZ.zk !== zk) return; BRI = I.BRI;
      step('sp', 'run', 'premena na prvky appky'); await new Promise(r => setTimeout(r, 40));
      try { await natConvert(zk, I.D, BRI, !SPS.ro); } catch (e) { console.warn('premena na prvky appky', e); warn.push('Premena na prvky appky: ' + e.message); } }      /* 19. 12. používateľ: jednorazová premena (aj starých zákaziek) */
    step('sp', 'run'); await loadFinish(zk, BRI, warn);
  } catch (e) { console.error(e); VZ.err = e.message || String(e); VZ.msg = ''; const s = (VZ.steps || []).find(x => x.st === 'run'); if (s) { s.st = 'err'; s.t = VZ.err; } }
  if (VZ.zk !== zk) return; zavSeg(); VZ.busy = false; draw();
}
async function loadFinish(zk, BRI, warn) {
    if (SPS.SP && SPS.SP.drw && SPS.SP.drw.length) { VZ.R.wcor = SPS.SP.wcor; drwMerge(VZ.R, SPS.SP.drw, BRI); }      /* 15. 12.: nakreslené prvky aj v zákazke z Pamiru – rovnaký model */ VZ.pomSt = JSON.stringify(POME.m); try { const m2 = await P2D; if (VZ.R && !VZ.R.stub) { await m2.plan2dReady({zk, dxf: VZ.pd || {text: '', name: '', R: VZ.R, gen: 1}}); SPS.z2d = () => m2.plan2dSyms(); } else SPS.z2d = null; } catch (e) { console.warn('2D symboly', e); SPS.z2d = null; }      /* 13. 12.: spoje v 3D zo symbolov v 2D */ VZ.load = loadsOf(VZ.pjson); if (VZ.R) VZ.R.load = VZ.load;      /* 14. 12.: Segment – krytina pre kotvy */ if (VZ.load && VZ.load.roof != null && SPS.SP) SPS.SP.kryt = VZ.load.roof > 450 ? 't' : 'l';      /* 12. 12. používateľ: krytina z Pamiru (DEAD_LOAD_ROOF) – nad 0,45 kN/m² ťažká → kotvy A01 v každom druhom poli */ try { zavApply(VZ.R); } catch (e) { console.warn('zavetrenie', e); } if (SPS.err) { warn.push(SPS.err); step('sp', 'err', SPS.err); } else step('sp', 'ok', (SPS.SP.list || []).length + ' spojov');
    VZ.warn = warn; VZ.sel = null; VZ.view = 'plan'; VZ.top = true; VZ._ovlWait = true; VZ.pn = null; VZ.pick = false;      /* po načítaní najprv 2D (19. 12.: 2D = model zhora) */
    if (VZ.R && !VZ.R.stub) { step('3d', 'run'); await new Promise(r => setTimeout(r, 40)); if (VZ.zk === zk) pre3dBuild(); if (V3 && V3.renderer) { const cv = V3.renderer.domElement; cv.style.visibility = 'hidden'; setTimeout(() => { if (VZ._ovlWait) { cv.style.visibility = ''; VZ._ovlWait = false; } }, 4000); }      /* model sa ukáže až s výkresom 2D (symboly) – ovlOn */ if (V3 && !SPS.ana && HOST && HOST._anaSet) { step('3d', 'run', 'statika'); await new Promise(r => setTimeout(r, 40)); try { HOST._anaSet(true); } catch (e) { console.warn('statika', e); } } step('3d', 'ok'); ldSave(); }      /* 19. 12. používateľ: „načítanie stojí, ako keby sa nič nedialo“ – 3D aj statika sa postavia počas kroku Príprava 3D (pri view = '3d' sa pre3dBuild preskočil a všetko sa stavalo až po skrytí načítania) */
    VZ.view = '3d';      /* 14. 12. používateľ: načítanie môže trvať dlhšie – 3D sa postaví ešte počas načítania, 2D sa otvorí, až keď je hotové aj 3D */
}

