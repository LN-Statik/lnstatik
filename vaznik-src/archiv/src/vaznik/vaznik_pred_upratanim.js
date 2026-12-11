// ================================================================== KARTA VÄZNÍK (hlavička vedľa modelu) – väzníkový krov MiTek Pamir zo zákazky
// používateľ 10. 11. 2026: „zadám zákazkové číslo → nájde priečinok → natiahne strechu z toho, čo tam je (.pmr + výrobné podklady);
// v prvom rade musíme byť schopní natiahnuť strechu dobre“. Ďalej (neskôr): ručne pridať spojovací materiál a výpis spojovacích prostriedkov.
// Kroky: 1) server nájde priečinok zákazky v umiestneniach projektov (store.vaz_op) – 05_Statika/**.pmr, 06_Výroba (MXF, výrobný výkres, TrussList…)
//        2) .pmr → tvar a rozmiestnenie (apps/vazniky/pamir.js + geom3d.js), MXF → mená prútov a úkosy, výrobný výkres → kontrola dĺžok, uhlov, dosiek
//        3) zobrazenie: 3D, pôdorys (rozmiestnenie, značky, rozostupy), väzník (prúty, úkosy, dosky, dĺžky), kontrola proti výrobným podkladom
import * as THREE from 'three';
import {createNav} from './nav3d.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {readPamir, compactPamir} from '../apps/vazniky/pamir.js';
import {toWorld, planOf} from '../apps/vazniky/geom3d.js';
import {solidGeo, solidEdges, plateGeoW, plateGeoT, chimneysOf} from '../apps/vazniky/layer3d.js';
import {parseMxf} from './mxf.js';
import {parseVyroba, parseTrussList, pdfPages} from './vyroba.js';
import {parseVk, vkPages, parsePlr} from './vkrov.js';
import {parseMat} from './matxl.js';
import {buildRoof} from './model.js';
import {TYPY, typOf} from './typy.js';
import {BR_KINDS, braceKind, braceAxes, braceHits} from './zavetrenie.js';
import {statUI} from './statui.js';
import {__tm} from './statika.js';
import {contacts, platesOf, zavApply} from './spoje.js';
import {SPS, spView, spInit, spLoad, spLayer3d, spPalette, spPlanSvg, spLegendHtml, spVypisView, thumbOf, spRezy, symIcoT} from './spui.js';
import {lib as spLib2} from './spkat.js';
import {vystupyView} from './vystupy.js';
import {lib as spLib} from './spkat.js';
import {lib as pdfLib} from '../podklady/pdfimport.js';
import {call} from '../tectum/api.js';
import {printSheets, dxf as dxfOut} from './vykres.js';
import {dxfDecode, parseDxf} from './dxf2d.js';
import {pieces} from './osad2d.js';
import {pfxDialog} from './predpony.js';
import {wheelKind} from './wheel.js';
import {SNAP_V, fpOf, fpSame, summary, diff, pack, unpack} from './kopia.js';
import {diskOk, diskInfo, diskPick, diskClear, diskDir, diskJobs, diskFind, diskBuf} from './disk.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const fmL = v => typeof v === 'string' ? v.split('/').map(x => fm(+x)).join(' / ') : fm(v);
const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
const LS = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* nič */ } };
const BLUE = '#1F5FA8', WOOD = '#E9CF97', WOOD_L = '#F4E6C2', WOOD_D = '#3A2E1E', GREEN = '#2E7D4F', RED = '#C62828', ORANGE = '#E07B00';

// stav karty (ostáva pri prepínaní kariet; dáta zákazky sa nemenia)
const PAR = (() => { try { return window.parent !== window && window.parent.SKLD ? window.parent.SKLD : null; } catch (e) { return null; } })();      /* Tectum (rodič): zoznam zákaziek, rola, samostatný režim */
const ROLE = (() => { try { return PAR && PAR.vazRole ? PAR.vazRole() : 'pro'; } catch (e) { return 'view'; } })();
const VZ = {work: ROLE === 'pro',      /* projektant vždy v pracovnom režime – prepínač Prehliadač zrušený (3. 12. používateľ: „prehliadač daj preč, nech iba pracovný priestor“) */  pick: false, zk: LS('lnsm_vzk'), busy: false, msg: '', find: null, used: {}, R: null, sel: null, view: '3d',      /* po načítaní vždy Spoje (1. 12.) */ err: '', brOn: (() => { try { return JSON.parse(LS('lnsm_vzk_br') || '{}') || {}; } catch (e) { return {}; } })()};
SPS.on = true;      /* režim Strecha zrušený – 3D je vždy Spoje */
// druh zavetrenia (raz na načítanú strechu)
const BKC = new WeakMap(), brKind = (R, q) => { if (!BKC.has(q)) BKC.set(q, braceKind(R, q)); return BKC.get(q); };
let HOST = null, V3 = null;

async function api(body, bin) {
  const r = await call('/vaz', {method: 'POST', body: JSON.stringify(body)});
  if (bin && r.ok && (r.headers.get('Content-Type') || '').startsWith('application/octet-stream')) return r.arrayBuffer();
  const d = await r.json().catch(() => ({error: 'neplatná odpoveď servera (' + r.status + ')'}));
  if (d.error) throw new Error(d.error); return d;
}
const fileBuf = p => p && typeof p === 'object' && p.getFile ? diskBuf(p) : api({op: 'file', p, id: ((VZ.find && VZ.find.files || []).find(f => f.p === p) || {}).id}, true);      /* 4. 12.: aj podľa ID súboru v OneDrive */      /* p = handle súboru z vlastného priečinka projektov */
spInit(b => api(b));

// ------------------------------------------------------------------ výber súborov zákazky
/* výkres krovu (3. 12.): pevný zdroj – výrobný (06_Výroba: „Výkres krovu“, HU „Tetőrajz“), inak na odsúhlasenie (05_Statika/10: „Návrh krovu … odsúhlasenie“, „Jóváhagyási terv“),
   inak návrh k ponuke (02_CP: „Návrh krovu k CP“, „Ajánlati terv“). Nie „Tvar strechy“ / „Tetőalak“ (len obrys) ani „Felmérés“ / „Pôdorys zamerania“. */
function vkPick(fs, low, newest, inStat, inVyr) {
  const pdf = fs.filter(f => /\.pdf$/i.test(f.rel)), nm = f => low(f).split('/').pop();
  const P = [pdf.filter(f => inVyr(f) && /v[ýy]kres krovu|tet[őo]rajz/.test(nm(f))), pdf.filter(f => inStat(f) && /n[áa]vrh krovu|j[óo]v[áa]hagy[áa]si terv|v[ýy]kres krovu|tet[őo]rajz/.test(nm(f))),
    pdf.filter(f => /n[áa]vrh krovu|aj[áa]nlati terv/.test(nm(f)))];
  for (let i = 0; i < P.length; i++) if (P[i].length) { const f = newest(P[i]); return {...f, kind: ['výrobný', 'na odsúhlasenie', 'návrh k ponuke'][i]}; }
  return null;
}
function pickFiles(F, zk) {
  const fs = F.files || [], low = f => f.rel.toLowerCase(), newest = A => A.slice().sort((a, b) => b.t - a.t)[0] || null;
  const inStat = f => /(^|\/)0?5[_ ]/.test(f.rel), inVyr = f => /(^|\/)0?6[_ ]/.test(f.rel);
  let pmr = fs.filter(f => /\.pmr$/i.test(f.rel)); const pS = pmr.filter(inStat); if (pS.length) pmr = pS; const pP = pmr.filter(f => /pamir/i.test(f.rel)); if (pP.length) pmr = pP;
  const pZ = pmr.filter(f => f.rel.split('/').pop().toUpperCase().replace(/\.PMR$/, '') === zk); const pmrF = pZ.length ? newest(pZ) : newest(pmr);
  const V = fs.filter(inVyr), pdf = V.filter(f => /\.pdf$/i.test(f.rel));
  const draft = pmrF && !inStat(pmrF) ? (/(^|\/)0?2[_ ]/.test(pmrF.rel) ? 'návrhu cenovej ponuky (02_CP)' : 'mimo 05_Statika') : '';      /* 25ZK055 (3. 12.): v 05_Statika nebol .pmr – vzal sa návrh z 02_CP a strecha nesedela s výrobou */
  return {pmr: pmrF, pmrDraft: draft, pmrAll: pmr, mxf: (() => { const M = V.filter(f => /\.mxf$/i.test(f.rel)), Z = M.filter(f => f.rel.split('/').pop().toUpperCase() === zk + '.MXF'); return newest(Z.length ? Z : M); })(),      /* 4. 12. (26ZK071): v Píla/ sú aj čiastkové 26ZK071_1/_2.mxf – celé MXF = presne <ZK>.mxf */ vv: newest(pdf.filter(f => /vyrob|výrob/i.test(f.rel.split('/').pop()))),
    tl: newest(pdf.filter(f => /trusslist/i.test(low(f)) && !/montaz/i.test(low(f)))), tlm: newest(pdf.filter(f => /trusslist.*montaz/i.test(low(f)))),
    vk: vkPick(fs, low, newest, inStat, inVyr), v3d: newest(pdf.filter(f => /3d v[ýy]kres/i.test(f.rel))), plr: newest(pdf.filter(f => /plr/i.test(f.rel.split('/').pop()))),
    mat: newest(V.filter(f => /material.*\.xlsx$/i.test(low(f)))), laser: V.filter(f => /laser\/.*\.dxf$/i.test(low(f))), pd: pdPick(fs, zk, newest, inStat, inVyr),
    pj: newest(fs.filter(f => /^JSON\//i.test(f.rel) && f.rel.split('/').pop().toUpperCase() === zk + '.JSON')) || newest(fs.filter(f => /^JSON\//i.test(f.rel)))};      /* export Pamiru (1_Projekty/JSON) – prierezy prvkov */
}
/* 11. 12. používateľ: „primárne nech pracuje s .ifc, .dxf a .json“ – export Pamiru do jedného priečinka: <ZK>.ifc (3D), <ZK>*.dxf (pôdorys so zavetrením), <ZK>.json */
function pickIfc(F, zk, U) { const fs = F.files || [], newest = A => A.slice().sort((a, b) => b.t - a.t)[0] || null, nm = f => f.rel.split('/').pop().normalize('NFC').toUpperCase(), dir = f => f.rel.split('/').slice(0, -1).join('/'), mine = (f, ext) => nm(f).startsWith(zk) && nm(f).endsWith(ext);
  const I = fs.filter(f => mine(f, '.IFC')), ifc = newest(I.filter(f => nm(f) === zk + '.IFC')) || newest(I); if (!ifc) return U;
  const here = f => dir(f) === dir(ifc), D = fs.filter(f => mine(f, '.DXF') && !/(^|\/)laser\//i.test(f.rel)), J = fs.filter(f => mine(f, '.JSON'));
  return Object.assign({}, U, {ifc, pd: newest(D.filter(f => here(f) && nm(f) === zk + '.DXF')) || newest(D.filter(here)) || U.pd || newest(D), pj: newest(J.filter(f => here(f) && nm(f) === zk + '.JSON')) || U.pj || newest(J)}); }

// šírky prvkov v pôdoryse z exportu Pamiru (JSON): {P1: 140, GL1: 120} – hrúbka prierezu (prvé číslo „140 x 240“) pásu prvku (4. 12.: P a G s hrúbkami)
function pamirWidths(J) { const out = {}; try { (J.ProjectData || []).forEach(t => (t.TIMBER_TABLE || []).forEach(r => { const f = String(r.FRAME || '').toUpperCase(), w = +r.THICKNESS || 0; if (!f || !w) return;
  const pas = /pás|chord/i.test(r.TYPE || ''); if (!out[f] || (pas && !out[f].pas) || (pas === out[f].pas && w > out[f].w)) out[f] = {w, pas}; })); } catch (e) { /* nič */ }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.w])); }
// model bez Pamiru (DXF_ONLY): hlavička z názvu priečinka (25ZK046_SK_BD_Margaréta-Bajč → „BD Margaréta“ · „Bajč“), plocha v pôdoryse z obrysu kusov v DXF
function stubRoof(F, zk, pd) { const parts = String(F.name || '').split('_'), rest = parts.slice(3).join(' ').trim(), i = rest.lastIndexOf('-'), nm = (parts[2] ? parts[2] + ' ' : '') + (i > 0 ? rest.slice(0, i) : rest), place = i > 0 ? rest.slice(i + 1) : '';
  let area = 0; try { const D = parseDxf(pd.text), P = []; pieces(D).lines.filter(l => l.mk && l.k !== '?').forEach(l => { P.push([l.a.x, l.a.y], [l.b.x, l.b.y]); });      /* obrys z osí označených kusov (bez kót a poznámok) */
    if (P.length > 2) { P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; P.forEach(q => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }); [...P].reverse().forEach(q => { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }); const H = lo.slice(0, -1).concat(up.slice(0, -1)); for (let k = 0; k < H.length; k++) { const a = H[k], b = H[(k + 1) % H.length]; area += a[0] * b[1] - b[0] * a[1]; } area = Math.abs(area) / 2e6; } } catch (e) { area = 0; }
  return {stub: true, job: F.name, types: [], chk: {}, meta: {TextValue0: nm.trim(), TextValue1: place.trim()}, sol: [], walls: [], area2d: area}; }
/* pôdorys DXF z Pamiru (3. 12. používateľ: „generovaný pôdorys je vždy .dxf a je určite dobre“ – podklad pre spoje v 2D):
   <ZK>.dxf v 06_Výroba (aj v laser/) alebo 05_Statika; inak iný .dxf mimo laser/ (laser/ = dosky jednotlivých väzníkov) */
function pdPick(fs, zk, newest, inStat, inVyr) { const D = fs.filter(f => /\.dxf$/i.test(f.rel) && (inVyr(f) || inStat(f))), nm = f => f.rel.split('/').pop().replace(/\.dxf$/i, '').normalize('NFC').toUpperCase();
  const pod = D.filter(f => /^PODLA[ŽZ][ÍI]/.test(nm(f)) && !/(^|\/)laser\//i.test(f.rel)); if (pod.length) return newest(pod.filter(f => / 1$/.test(nm(f)))) || newest(pod);      /* 4. 12.: hlavný podklad = Podlaží 1.dxf (pôdorys Pamiru: steny, pomúrnica, osi prvkov, strecha) */
  const z = D.filter(f => nm(f) === zk || nm(f).startsWith(zk + ' ') || nm(f).startsWith(zk + '_')); if (z.length) return newest(z);
  return newest(D.filter(f => !/(^|\/)laser\//i.test(f.rel) && !/^(V|N|K|NK|PN|W|G|GL|T|O)\d/i.test(nm(f)))); }
// priebeh načítania – kroky s vlastným stavom (čaká / beží / hotovo / preskočené / chyba) a celkové percentá
const STEPS = [['find', 'Hľadám zákazku v OneDrive'], ['copy', 'Uložená kópia modelu'], ['ifc', '3D model z Pamiru (.ifc)'], ['pmr', 'Pamir (.pmr) – tvar a rozmiestnenie'], ['mxf', 'MXF – presné tvary prútov'], ['vv', 'Výrobný výkres – dĺžky a počty'], ['tl', 'TrussList – počty kusov'], ['vk', 'Výkres krovu – polohy, prierezy, stuženie'], ['plr', 'PLR výkres – tvary vyrobených väzníkov'], ['mat', 'Výkaz materiálu – počty variantov'], ['pd', 'Pôdorys (.dxf) – podklad pre spoje'], ['build', 'Stavba modelu a kontrola'], ['sp', 'Spoje zákazky'], ['save', 'Ukladám kópiu modelu']];
function stepsInit() { VZ.steps = STEPS.map(([k, n]) => ({k, n, st: 'wait', t: '', f: 0})); VZ.t0 = Date.now(); }
function step(k, st, t, f) { const s = (VZ.steps || []).find(x => x.k === k); if (!s) return; if (st) s.st = st; if (t != null) s.t = t; s.f = f != null ? f : st === 'ok' || st === 'skip' ? 1 : s.f; prog(); }
function pct() { const S = VZ.steps || []; return S.length ? Math.round(S.reduce((a, s) => a + (s.st === 'ok' || s.st === 'skip' || s.st === 'err' ? 1 : s.st === 'run' ? Math.min(.95, s.f || .15) : 0), 0) / S.length * 100) : 0; }
function progHtml() { const S = VZ.steps || [];      /* LNholz (3. 12.): číslo zákazky, tenká vínová čiara, pod ňou práve bežiaci krok – bez zelených bodiek */
  return `${pickBg()}<div class="vzk-prog vp2"><span class="vpz">${esc(VZ.zk)}</span><div class="vpb"><i class="vpf" style="width:${(VZ.pDisp || 0).toFixed(2)}%"></i>${S.map((s, k) => `<i class="vpd ${s.st}"></i>`).join('')}</div><span class="vpt">${esc(stepLab())}</span></div>`; }
function stepLab() { const S = VZ.steps || [], r = S.find(x => x.st === 'run') || S.find(x => x.st === 'wait'); return r ? r.n : 'Hotovo'; }
function prog() { const el = HOST && HOST.querySelector('.vzk-prog'); if (!el) return; const S = VZ.steps || [], dots = el.querySelectorAll('.vpd');      /* plynulé načítanie: prvky sa neprekresľujú, čiara sa dopĺňa plynulo (používateľ 30. 11.) */
  if (dots.length !== S.length) { const w = el.closest('.ws-empty'); if (w) w.innerHTML = progHtml(); return; } dots.forEach((d, k) => { d.className = 'vpd ' + S[k].st; }); const t = el.querySelector('.vpt'); if (t) t.textContent = stepLab(); progAnim(); }
let PA = 0; function progAnim() { if (PA) return; const tick = () => { PA = 0; const el = HOST && HOST.querySelector('.vp2 .vpf'); if (!el || !VZ.busy) { VZ.pDisp = 0; return; } const S = VZ.steps || [], n = S.length || 1, ri = S.findIndex(x => x.st === 'run' || x.st === 'wait');
    const done = S.filter(x => x.st === 'ok' || x.st === 'skip' || x.st === 'err').length / n * 100, cap = ri < 0 ? 100 : Math.min(100, (ri + 1) / n * 100 - 1.5), goal = Math.max(pct(), done);
    let d = VZ.pDisp || 0; d += d < goal ? Math.max(0.15, (goal - d) * 0.09) : (d < cap ? 0.06 : 0); d = Math.min(d, Math.max(goal, cap)); VZ.pDisp = d; el.style.width = d.toFixed(2) + '%'; PA = requestAnimationFrame(tick); }; PA = requestAnimationFrame(tick); }
/* latky zavetrenia v pôdoryse → 2D ich čiary presunie do hladiny Zavetrenie (11. 12.) */
function zavSeg() { const B = VZ.R && VZ.R.pmr && VZ.R.pmr.layout && VZ.R.pmr.layout.braces; if (!VZ.pd || !B || !B.length) return; const col = q => { try { const K = BR_KINDS.find(x => x.k === brKind(VZ.R, q)); return K ? K.css : '#2F6FD0'; } catch (e) { return '#2F6FD0'; } }, Q = B.filter(q => q.a && q.b && !q.del);
  VZ.pd.zav = {seg: Q.map(q => [q.a.slice(0, 2), q.b.slice(0, 2)]), col: Q.map(col), names: [...new Set(B.map(q => q.n).filter(Boolean))], ncol: Object.fromEntries(Q.filter(q => q.n).map(q => [q.n, col(q)]))}; }      /* farba = druh zavetrenia ako v 3D */
export async function vzkLoad(zk, force) {
  zk = String(zk || '').replace(/\s+/g, '').toUpperCase(); if (!zk || VZ.busy) return;
  /* plynulé prepnutie (3. 12. používateľ: „preblisklo to“): pri DXF_ONLY ostane zobrazená predchádzajúca strecha, kým sa nová nenačíta; priebeh sa ukáže, len keď načítanie trvá dlhšie */
  const keepView = DXF_ONLY && !!VZ.R && !force; Object.assign(VZ, {zk, busy: true, bg: false, pDisp: 0, err: '', msg: '', sel: null, find: null, used: {}, diff: null, fromCopy: false, snapAt: ''}); if (!keepView) VZ.R = null; stepsInit(); LSset('lnsm_vzk', zk);
  if (keepView) { const t0 = setTimeout(() => { if (VZ.busy && VZ.zk === zk) { VZ.R = null; draw(); } }, 700); VZ._kt = t0; } else draw();
  try {
    /* 11. 12. („umiestnenie je nastavené na 5 zákaziek, prečo hľadáš inde“): nastavený vlastný priečinok projektov má vždy prednosť – aj pri automatickom otvorení poslednej zákazky; bez povolenia sa NEPADÁ na server, ale požiada o prístup */
    if (!VZ.dk || VZ.dk.src === undefined) { try { VZ.dk = Object.assign(VZ.dk || {}, {src: await diskInfo('src')}); } catch (e) { /* nič */ } }
    VZ.dkAsk = false; if (VZ.dk && VZ.dk.src && VZ.dk.src.perm !== 'granted') { let ok = null; try { ok = await diskDir('src', true); } catch (e) { ok = null; } if (!ok) { VZ.dkAsk = true; throw new Error('Priečinok projektov (' + VZ.dk.src.name + ') treba po spustení prehliadača povoliť.'); } VZ.dk.src.perm = 'granted'; }
    step('find', 'run', VZ.dk && VZ.dk.src ? 'môj priečinok projektov' : ''); const F = VZ.dk && VZ.dk.src ? await diskFind(zk) : await api({op: 'find', zk}); if (!F.ok) throw new Error(F.msg || 'Zákazka sa nenašla.');
    const U = pickIfc(F, zk, pickFiles(F, zk)); VZ.find = F; VZ.used = U; if (IFC_ONLY && !U.ifc) throw new Error('V priečinku ' + F.name + ' chýba export Pamiru: ' + zk + '.ifc (+ .dxf a .json). Program načítava už len tieto tri podklady.'); if (!U.pmr && !U.ifc && !DXF_ONLY) throw new Error('V priečinku ' + F.name + ' sa nenašiel projekt Pamiru (.pmr v 05_Statika).');
    step('find', 'ok', F.name + ' · ' + (F.files || []).length + ' súborov');
    VZ.pjson = null; if (U.pj) { try { VZ.pjson = JSON.parse(new TextDecoder().decode(await fileBuf(U.pj.p))); } catch (e) { console.warn('JSON Pamiru', e); } }      /* export Pamiru (1_Projekty/JSON): prierezy prvkov, strešné roviny */
    if (DXF_ONLY) {      /* len pôdorys DXF: rýchle načítanie, model sa nestavia */
      ['copy', 'ifc', 'pmr', 'mxf', 'vv', 'tl', 'vk', 'plr', 'mat', 'build', 'save'].forEach(k => step(k, 'skip', 'vypnuté – načítava sa len DXF'));
      if (!U.pd) { const fs = F.files || [], vyr = fs.filter(f => /(^|\/)0?6[_ ]/.test(f.rel)).length, pmr = fs.some(f => /(^|\/)0?5[_ ]/.test(f.rel) && /\.pmr$/i.test(f.rel));      /* 4. 12.: zrozumiteľná príčina */
        throw new Error(!vyr ? 'Zákazka ' + zk + ' ešte nie je vo výrobe – priečinok 06_Výroba je prázdny' + (pmr ? ' (Pamir v 05_Statika už je, chýba export Podlaží 1.dxf).' : ' a v 05_Statika nie je ani projekt Pamiru.') : 'V 06_Výroba zákazky ' + zk + ' chýba pôdorys z Pamiru – ulož ho ako Podlaží 1.dxf.'); }
      step('pd', 'run', U.pd.rel); VZ.pd = {text: dxfDecode(await fileBuf(U.pd.p)), name: U.pd.rel.split('/').pop()}; step('pd', 'ok', U.pd.rel);
      if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson);
      VZ.R = stubRoof(F, zk, VZ.pd); VZ.warn = [];
      step('sp', 'run'); try { await spLoad(zk); step('sp', 'ok'); } catch (e) { step('sp', 'skip', e.message); }
      VZ.sel = null; VZ.view = 'plan'; VZ.planK = '2d'; VZ.busy = false; clearTimeout(VZ._kt); await P2D; draw(); return; }
    const tok = VZ.tok = (VZ.tok || 0) + 1;      /* novšie načítanie (iná zákazka) preruší toto */
    if (U.pd && !force && !U.ifc) {      /* 11. 12.: pri .ifc nie – model je hotový za ~0,3 s a 2D sa ukáže až so zavetrením v jeho hladine (inak „záblesk“ čiar) */ /* 8. 12. („načítanie trvá po novom dlho“): 2D z Podlažia hneď, model (.pmr, MXF, PDF) sa dočíta na pozadí */
      step('pd', 'run', U.pd.rel); try { VZ.pd = {text: dxfDecode(await fileBuf(U.pd.p)), name: U.pd.rel.split('/').pop()}; if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson); step('pd', 'ok', U.pd.rel);
        VZ.R = stubRoof(F, zk, VZ.pd); VZ.R.loading = true; VZ.warn = []; try { await spLoad(zk); } catch (e) { /* spoje sa načítajú znova s modelom */ }
        VZ.sel = null; VZ.view = 'plan'; VZ.planK = '2d'; VZ.busy = false; VZ.bg = true; clearTimeout(VZ._kt); await P2D; draw(); } catch (e) { VZ.pd = null; step('pd', 'err', e.message); } }
    if (U.ifc) {      /* 11. 12.: model z IFC (presne ako v Pamire) – .pmr, MXF ani výrobné PDF sa nečítajú */
      ['copy', 'pmr', 'mxf', 'vv', 'tl', 'vk', 'plr', 'mat', 'save'].forEach(k => step(k, 'skip', 'netreba – model z .ifc'));
      step('ifc', 'run', U.ifc.rel); const warn = []; const [{readIfc}, {buildRoofIfc}] = await Promise.all([import('./ifc.js'), import('./ifcroof.js')]); const D = readIfc(await fileBuf(U.ifc.p)); step('ifc', 'ok', U.ifc.rel + ' · ' + D.asm.length + ' kusov');
      if (VZ.tok !== tok) return;
      if (VZ.pd && VZ.bg) step('pd', 'ok', U.pd.rel); else if (U.pd) { step('pd', 'run', U.pd.rel); try { VZ.pd = {text: dxfDecode(await fileBuf(U.pd.p)), name: U.pd.rel.split('/').pop()}; if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson); step('pd', 'ok', U.pd.rel); } catch (e) { VZ.pd = null; warn.push('Pôdorys DXF: ' + e.message); step('pd', 'err', e.message); } } else { VZ.pd = null; step('pd', 'skip', 'nenájdený – pri .ifc ulož aj ' + zk + '.dxf'); }
      if (!VZ.pjson) warn.push('Pri ' + U.ifc.rel.split('/').pop() + ' chýba ' + zk + '.json z Pamiru – druhy prútov (pás / výplň) sú odhadom.');
      step('build', 'run'); const st = stubRoof(F, zk, VZ.pd || {text: ''}); VZ.R = buildRoofIfc(D, VZ.pjson, {name: st.meta.TextValue0, place: st.meta.TextValue1, dxf: VZ.pd && VZ.pd.text}); if (VZ.R.pom && !VZ.R.pom.ok) warn.push(VZ.R.pom.co + ': ' + VZ.R.pom.det); VZ.warn = warn;
      step('build', 'ok', VZ.R.types.length + ' typov · ' + VZ.R.sol.length + ' ks · ' + VZ.R.pmr.layout.braces.length + ' latiek zavetrenia');
      step('sp', 'run'); await spLoad(zk); try { zavApply(VZ.R); } catch (e) { console.warn('zavetrenie', e); } if (SPS.err) { warn.push(SPS.err); step('sp', 'err', SPS.err); } else step('sp', 'ok', (SPS.SP.list || []).length + ' spojov');
      if (!VZ.bg) { VZ.sel = null; VZ.view = 'plan'; if (VZ.pd) VZ.planK = '2d'; }
    } else {
    step('ifc', 'skip', 'nenájdené – model z .pmr'); const fp = fpOf(U); let snap = null;
    step('copy', 'run'); if (!F.local) try { const r = await api({op: 'model_get', dir: F.dir}, true); if (r instanceof ArrayBuffer) snap = await unpack(r); } catch (e) { console.warn('kópia', e); }
    const warn = []; let pmr, mxf = null, vyr = null, tl = null, vk = null, mat = null, plr = null;
    if (snap && snap.v === SNAP_V && fpSame(snap.fp, fp) && !force) {
      step('copy', 'ok', 'podklady sa nezmenili – model z kópie (' + String(snap.at || '').slice(0, 16).replace('T', ' ') + ')'); ({pmr, mxf, vyr, tl, vk = null, mat = null, plr = null} = snap); VZ.fromCopy = true; VZ.snapAt = snap.at;
      ['pmr', 'mxf', 'vv', 'tl', 'vk', 'mat', 'plr'].forEach(k => step(k, 'skip', U[k] ? 'z kópie' : 'nenájdené'));
    } else {
      step('copy', 'ok', snap ? (force ? 'načítavam znova z podkladov' : 'podklady sa zmenili – načítavam znova') : 'zatiaľ nie je – vytvorím ju');
      step('pmr', 'run', U.pmr.rel); pmr = compactPamir(await readPamir(await fileBuf(U.pmr.p), t => { const m = /(\d+)\s*\/\s*(\d+)/.exec(t); step('pmr', null, U.pmr.rel + ' · ' + t, m ? +m[1] / +m[2] : null); })); step('pmr', 'ok', U.pmr.rel);
      if (U.mxf) { step('mxf', 'run', U.mxf.rel); try { mxf = parseMxf(new TextDecoder('utf-8').decode(await fileBuf(U.mxf.p))); step('mxf', 'ok', U.mxf.rel + ' · ' + (mxf.inst || []).length + ' kusov'); } catch (e) { warn.push('MXF: ' + e.message); step('mxf', 'err', e.message); } } else step('mxf', 'skip', 'nenájdené – tvary z .pmr');
      if (U.vv || U.tl) { const L = await pdfLib();
        if (U.vv) { step('vv', 'run', U.vv.rel); try { vyr = parseVyroba(await pdfPages(L, await fileBuf(U.vv.p))); step('vv', 'ok', U.vv.rel); } catch (e) { warn.push('výrobný výkres: ' + e.message); step('vv', 'err', e.message); } } else step('vv', 'skip', 'nenájdený');
        if (U.tl) { step('tl', 'run', U.tl.rel); try { tl = parseTrussList(await pdfPages(L, await fileBuf(U.tl.p))); step('tl', 'ok', U.tl.rel); } catch (e) { warn.push('TrussList: ' + e.message); step('tl', 'err', e.message); } } else step('tl', 'skip', 'nenájdený');
      } else { step('vv', 'skip', 'nenájdený'); step('tl', 'skip', 'nenájdený'); }
      if (U.vk) { step('vk', 'run', U.vk.rel); try { vk = parseVk(await vkPages(await pdfLib(), await fileBuf(U.vk.p))); if (vk) vk.kind = U.vk.kind; step('vk', 'ok', U.vk.rel + (vk ? ' · ' + vk.labels.length + ' popisov' : '')); } catch (e) { warn.push('výkres krovu: ' + e.message); step('vk', 'err', e.message); } } else step('vk', 'skip', 'nenájdený');
      if (U.plr) { step('plr', 'run', U.plr.rel); try { plr = parsePlr(await pdfPages(await pdfLib(), await fileBuf(U.plr.p))); step('plr', 'ok', U.plr.rel + ' · ' + plr.length + ' variantov'); } catch (e) { warn.push('PLR výkres: ' + e.message); step('plr', 'err', e.message); } } else step('plr', 'skip', 'nenájdený');
      if (U.mat) { step('mat', 'run', U.mat.rel); try { mat = await parseMat(await fileBuf(U.mat.p)); step('mat', 'ok', U.mat.rel + ' · ' + mat.trusses.length + ' väzníkov'); } catch (e) { warn.push('výkaz materiálu: ' + e.message); step('mat', 'err', e.message); } } else step('mat', 'skip', 'nenájdený');
    }
    if (U.pmrDraft) warn.unshift('Projekt Pamiru (.pmr) nie je v 05_Statika – použil som ' + U.pmr.rel + ' z ' + U.pmrDraft + '. Strecha sa môže líšiť od výroby. Ulož výrobný .pmr do 05_Statika/01_Pamir.');
    if (VZ.tok !== tok) return;      /* medzitým sa otvorila iná zákazka */
    if (VZ.pd && VZ.bg) step('pd', 'ok', U.pd.rel); else { VZ.pd = null; } if (U.pd && !(VZ.pd && VZ.bg)) { step('pd', 'run', U.pd.rel); try { VZ.pd = {text: dxfDecode(await fileBuf(U.pd.p)), name: U.pd.rel.split('/').pop()}; step('pd', 'ok', U.pd.rel); if (VZ.pjson) VZ.pd.wid = pamirWidths(VZ.pjson); } catch (e) { warn.push('Pôdorys DXF: ' + e.message); step('pd', 'err', e.message); } } else step('pd', 'skip', 'nenájdený – ulož pôdorys z Pamiru (Podlaží 1.dxf) do 06_Výroba');
    step('build', 'run'); const keep = VZ.fromCopy ? null : JSON.stringify({pmr, mxf, vyr, tl, vk, mat, plr});
    VZ.R = buildRoof({pmr, mxf, vyr, tl, vk, mat, plr}); VZ.warn = warn; const sum = summary(VZ.R);
    const nOk = VZ.R.types.filter(t => VZ.R.chk[t.mark].ok).length; step('build', 'ok', VZ.R.types.length + ' typov · ' + VZ.R.types.reduce((a, t) => a + t.count, 0) + ' ks · kontrola ' + nOk + '/' + VZ.R.types.length);
    if (snap && !VZ.fromCopy && snap.sum) { const d = diff(snap.sum, sum); VZ.diff = {list: d, at: snap.at, forced: !!force && fpSame(snap.fp, fp)}; }
    step('sp', 'run'); await spLoad(zk); try { zavApply(VZ.R); } catch (e) { console.warn('zavetrenie', e); } if (SPS.err) { warn.push(SPS.err); step('sp', 'err', SPS.err); } else step('sp', 'ok', (SPS.SP.list || []).length + ' spojov');
    if (F.local) step('save', 'skip', 'priečinok projektov sa len číta'); else if (!VZ.fromCopy) { step('save', 'run'); try { const data = await pack({v: SNAP_V, at: new Date().toISOString(), zk, fp, sum, ...JSON.parse(keep)}); await api({op: 'model_put', dir: F.dir, data, same: !!(snap && fpSame(snap.fp, fp))}); step('save', 'ok', '05_Statika/Tectum/model.json.gz'); VZ.snapAt = new Date().toISOString(); }
      catch (e) { step('save', 'err', e.message); warn.push('Kópiu modelu sa nepodarilo uložiť: ' + e.message); } }
    else step('save', 'skip', 'netreba – kópia je aktuálna');
    if (!VZ.bg) { VZ.sel = null; VZ.view = 'plan'; if (VZ.pd) VZ.planK = '2d'; }      /* 3. 12. používateľ: po načítaní strechy najprv 2D (pri načítaní na pozadí ostane pohľad, ktorý si medzitým zvolil) */
    }
  } catch (e) { console.error(e); VZ.err = e.message || String(e); VZ.msg = ''; const s = (VZ.steps || []).find(x => x.st === 'run'); if (s) { s.st = 'err'; s.t = VZ.err; } }
  if (VZ.zk !== zk) return; zavSeg(); VZ.busy = false; VZ.bg = false; draw();
  if (VZ.R && !VZ.R.stub && VZ.view !== '3d') { const pre = () => { try { if (VZ.zk === zk && !V3) offScene(); } catch (e) { /* nič */ } }; if (A3D_ON) idleRun(pre, 2500); }      /* 11. 12. („pri obnovení to sekne“): skrytá 3D scéna až keď 2,5 s nič nerobíš – nie hneď po načítaní */      /* skrytá 3D scéna vopred – tlačidlo A potom hneď */
}

// ------------------------------------------------------------------ stránka
export function vzkOpen(page) { HOST = page; draw(); }
function status() { const el = HOST && HOST.querySelector('.vzk-msg'); if (el) el.textContent = VZ.msg; }
const PODS = () => { const U = VZ.used || {}; if (U.ifc) return [[U.ifc, '3D model (.ifc)'], [U.pd, 'Pôdorys (.dxf)'], [U.pj, 'Export Pamiru (.json)']];      /* 11. 12.: export Pamiru – stačia tieto tri */ return [[U.pmr, 'Projekt Pamiru (.pmr)'], [U.mxf, 'MXF – výroba'], [U.vv, 'Výrobný výkres'], [U.tl, 'TrussList'], [U.vk, 'Výkres krovu' + (U.vk && U.vk.kind && U.vk.kind !== 'výrobný' ? ' (' + U.vk.kind + ')' : '')], [U.v3d, '3D výkres'], [U.mat, 'Materiál .xlsx'], [U.laser && U.laser.length ? U.laser : null, 'Laser DXF' + (U.laser && U.laser.length ? ' (' + U.laser.length + ')' : '')]]; };
function chips() {
  if (!VZ.find) return '';
  return PODS().map(([f, t]) => `<li class="${f ? 'ok' : ''}" title="${esc(f ? (Array.isArray(f) ? f.map(x => x.rel).join('\n') : f.rel) : 'nenájdené')}"><i>${f ? '✓' : '–'}</i>${esc(t)}</li>`).join('');
}
// pracovné prostredie: režimy podľa postupu práce (Strecha → Spoje → Pôdorys / Väzník → Výpis → Kontrola)
const MODES = [['spoje', '3D', 'model a spoje v 3D (pomôcka)'], ['plan', '2D', 'pôdorys so symbolmi spojov (z DXF)'], ['vyk', 'Výkres', 'výkres spojov na A3 – tlač / PDF'], ['truss', 'Väzník', 'výkres jedného väzníka'], ['sp', 'Výpis', 'výpis spojovacích prostriedkov a párovanie so skladom'], ['out', 'Výstupy', 'montážny výkres, rezy, detaily na A4, výpisy – na tlač / PDF'], ['chk', 'Kontrola', 'kontrola modelu s výrobnými podkladmi'], ['stat', 'Statika', 'predbežné overenie: vlastná tiaž, sneh, vietor, kombinácie, reakcie a zdvih na podperách']];
/* 3. 12. používateľ: „Väzník, Výpis, Výstupy, Kontrola aj 3D zatiaľ kompletne preč – ale tak, aby sa to dalo vrátiť“: kód ostáva, len sa neponúka (true = vrátiť) */
const V3D_ON = true, REP_ON = false, DXF_ONLY = false;      /* 4. 12. používateľ: „vráť mi sem časť 3D“ – plné načítanie (Pamir, MXF, PDF) + pôdorys DXF */      /* DXF_ONLY (3. 12.): z podkladov sa načíta len pôdorys .dxf – Pamir, MXF, výrobné PDF… sú teraz zbytočné */
const STAT_ON = false, A3D_ON = false, IFC_ONLY = true;      /* IFC_ONLY (11. 12. používateľ: „načítavame už iba 3 podklady“): .ifc + .dxf + .json, starý postup (.pmr, MXF, PDF) sa nepoužíva */      /* A3D_ON: tlačidlo A aj s pravidlami z 3D (11. 12. vypnuté) */
const P2D = import('./plan2d.js');      /* 2D sa načíta hneď pri štarte – prepnutie bez čakania */      /* 3. 12. používateľ: „tú statiku zatiaľ vypni“ – kód ostáva, len sa neponúka */
const MAIN = ['spoje', 'plan', 'stat', 'vyk'], REP = [['spoj', 'Spojovací'], ['truss', 'Väzník'], ['sp', 'Výpis'], ['out', 'Výstupy'], ['chk', 'Kontrola']];      /* report (používateľ 30. 11.): Väzník, Výpis, Výstupy, Kontrola nie sú v hlavnej lište, ale v reporte vpravo hore */
const modeOf = () => VZ.view === '3d' ? (VZ.stat ? 'stat' : 'spoje') : VZ.view;      /* režim Strecha zrušený (používateľ 30. 11.) – 3D je vždy Spoje */
function syncMode() {
  const root = HOST && HOST.querySelector('.vzk'); if (!root) return; const m = modeOf();
  root.className = root.className.replace(/\bm-\w+/g, '').trim() + ' m-' + m;
  root.querySelectorAll('.ws-ver [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); const vk = root.querySelector('.ws-ver .vk'); if (vk) vk.classList.toggle('r', m === 'stat');
}
let STUI = null;
function statOpen() { if (!V3 || !VZ.stat) return; if (STUI) STUI.dispose(); STUI = statUI(V3, VZ.R); }
function statClose() { if (STUI) { STUI.dispose(); STUI = null; } }
function setMode(m) {
  const R = VZ.R; if (!R) return; if (!V3D_ON && (m === 'spoje' || m === 'strecha')) m = 'plan';      /* 3D zatiaľ vypnuté */
  if (m === 'strecha') m = 'spoje';
  if (REP.some(x => x[0] === m)) { repOpen(m); return; }      /* report = A4 list nad modelom (používateľ 30. 11.) */
  if (m === 'spoje' || m === 'stat') VZ.lastMain = m; else if (!MAIN.includes(m)) VZ.lastRep = m;
  if (m === 'stat' && !STAT_ON) m = 'spoje';
  if (m === 'stat') { const was3 = VZ.view === '3d'; VZ.view = '3d'; VZ.stat = true; SPS.on = false; SPS.P = SPS.T = null; SPS.sel = null; SPS.msel = []; SPS.node = null; SPS.elSel = null; if (SPS.mod && V3) V3.closeMod && V3.closeMod(); if (SPS.nosym0 == null) { SPS.nosym0 = !!SPS.nosym; SPS.nosym = true; }
    if (was3 && V3) { syncMode(); V3.spL.rebuild(); V3.palDraw(); statOpen(); return; } draw(); return; }
  if (VZ.stat) { VZ.stat = false; statClose(); if (SPS.nosym0 != null) { SPS.nosym = SPS.nosym0; SPS.nosym0 = null; } }
  if (m === 'strecha' || m === 'spoje') { const was3 = VZ.view === '3d'; VZ.view = '3d'; SPS.on = m === 'spoje'; if (!SPS.on) { SPS.P = SPS.T = null; SPS.sel = null; SPS.msel = []; SPS.elSel = null; SPS.node = null; SPS.wsel = []; SPS.hlKeys = null; if (SPS.mod && V3) V3.closeMod && V3.closeMod(); } LSset('lnsm_vzk_v', m === 'spoje' ? 'spoje' : '3d');
    if (VZ.autoSel) { VZ.sel = null; VZ.autoSel = false; }
    if (was3 && V3) { syncMode(); V3.spL.rebuild(); V3.palDraw(); V3.sel(VZ.sel); return; } draw(); return; }
  VZ.view = m; LSset('lnsm_vzk_v', m); if (m === 'truss' && !VZ.sel) { VZ.sel = R.types[0].mark; VZ.autoSel = true; } draw();
}
// plocha strechy: roviny z Pamiru (pôdorys) a sklon každej roviny z horných pásov väzníkov, ktoré v nej ležia (medián) → m² v sklone = pôdorys / cos(sklon)
function roofArea(R) {
  if (R._ar !== undefined) return R._ar;
  { const S = []; try { (VZ.pjson && VZ.pjson.ProjectData || []).forEach(t => (t.SURFACES_TABLE || []).forEach(r => { if (+r.AREA > 0 && r.PITCH != null) S.push(r); })); } catch (e) { /* nič */ }      /* 4. 12.: plochy rovín z exportu Pamiru (JSON) – presnejšie ako obrysy v .pmr (tie bývajú zdvojené / prekryté) */
    if (S.length) { const faces = S.map(r => { const d = +r.PITCH || 0; return {a: r.AREA * Math.cos(d * Math.PI / 180), deg: d, s: +r.AREA}; }), D = [...new Set(faces.map(f => Math.round(f.deg * 2) / 2))];
      return (R._ar = {plan: faces.reduce((s, f) => s + f.a, 0), slope: faces.reduce((s, f) => s + f.s, 0), faces, deg: D.length === 1 ? String(D[0]).replace('.', ',') : ''}); } }
  if (R.stub) return (R._ar = R.area2d ? {plan: R.area2d, slope: R.area2d, faces: [], deg: 0} : null);      /* DXF_ONLY: plocha z obrysu v DXF */ const F0 = (R.pmr && R.pmr.layout && R.pmr.layout.rfaces) || [], F = []; if (!F0.length) return (R._ar = null);
  /* 4. 12. (26ZK171: 478 m² namiesto ~214, 26ZK054: 167 namiesto 146): .pmr má niektoré strešné roviny dvakrát – rovnaký ťažisko a plocha = tá istá rovina */
  F0.forEach(P => { const A = Math.abs(P.reduce((s, p, k) => { const q = P[(k + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length;
    if (!F.some(Q => Math.abs(Q._a - A) <= Math.max(A, Q._a) * 0.01 && Math.hypot(Q._cx - cx, Q._cy - cy) < 50)) F.push(Object.assign(P.slice(), {_a: A, _cx: cx, _cy: cy})); });
  const inP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const seg = []; (R.sol || []).forEach(t => { const M = t.mx; if (!M) return; (t.members || []).forEach(m => { if (!/Horný/.test(m.kind) || !m.axis) return; const W = (x, y) => [M.o[0] + M.ex[0] * x + M.ey[0] * y, M.o[1] + M.ex[1] * x + M.ey[1] * y, M.o[2] + M.ex[2] * x + M.ey[2] * y];
    const a = W(m.axis[0], m.axis[1]), b = W(m.axis[2], m.axis[3]), run = Math.hypot(b[0] - a[0], b[1] - a[1]); if (run < 300) return; seg.push({x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, t: Math.abs(b[2] - a[2]) / run, w: run}); }); });
  /* bez MXF (3. 12., 25ZK048: v hlavičke 189 m² v sklone = pôdorys): sklon z horných pásov rámu .pmr, poloha = stred kusu v pôdoryse */
  if (!seg.length) (R.sol || []).forEach(S => { const F = R.byMark && R.byMark[S.tm]; if (!F || S.lie) return; const P = []; (S.members || []).forEach(m => (m.V || []).forEach(v => P.push(toWorld(S, v)))); if (!P.length) return;
    const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length;
    F.members.forEach(m => { if (!/Horn/.test(m.kind || '')) return; const [x1, y1, x2, y2] = m.c, run = Math.abs(x2 - x1); if (run < 300) return; const t = Math.abs(y2 - y1) / run; if (t > 0.01 && t < 3) seg.push({x: cx, y: cy, t, w: run}); }); });
  const all = seg.map(q => q.t).sort((a, b) => a - b), med = v => v.length ? v.sort((a, b) => a - b)[v.length >> 1] : null, t0 = med(all.slice()) || 0;
  const faces = F.map(P => { const A = Math.abs(P.reduce((s, p, k) => { const q = P[(k + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2e6; const t = med(seg.filter(q => inP(P, q.x, q.y)).map(q => q.t)); const tt = t == null ? t0 : t; return {a: A, deg: Math.atan(tt) * 180 / Math.PI, s: A * Math.sqrt(1 + tt * tt)}; });
  const plan = faces.reduce((s, f) => s + f.a, 0), slope = faces.reduce((s, f) => s + f.s, 0), D = [...new Set(faces.map(f => Math.round(f.deg * 2) / 2))];
  return (R._ar = {plan, slope, faces, deg: D.length === 1 ? String(D[0]).replace('.', ',') : ''});
}
window.addEventListener('lnsvz-mode', e => { if (e.detail && e.detail.m) setMode(e.detail.m); });
function roSync() { const ro = !VZ.work; SPS.ro = ro; if (ro) { SPS.P = SPS.T = null; SPS.sel = null; SPS.msel = []; SPS.libOpen = false; if (VZ.stat) { VZ.stat = false; statClose(); } if (VZ.view !== '3d') VZ.view = '3d'; SPS.on = true; } }
export function vzkPick() { VZ.pick = true; draw(); }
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
function pickHtml() { const D = VZ.dk || {}, onDisk = !!D.src, L = onDisk ? (D.jobs || []) : (() => { try { return PAR && PAR.vazList ? PAR.vazList() : []; } catch (e) { return []; } })(), q = (VZ.pq || '').toLowerCase();
  const F = L.filter(p => !q || [p.no, p.t, p.c, p.pl].join(' ').toLowerCase().includes(q)).slice(0, 200);
  return `${pickBg()}<div class="vz-pick"><div class="vz-pkh"><h2>Otvoriť zákazku</h2><p>${D.src ? 'Z priečinka <b>' + esc(D.src.name) + '</b> na tomto počítači.' : 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.'}</p></div><label class="vz-pqw"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="vz-pq" placeholder="hľadať – číslo, názov, klient, miesto" value="${esc(VZ.pq || '')}" autocomplete="off" spellcheck="false"></label>
    ${onDisk && !D.jobs ? `<button class="vz-dka" data-dka>Sprístupniť priečinok ${esc(D.src.name)}</button>` : L.length ? `<div class="vz-pl">${F.map(p => `<button data-pno="${esc(p.no)}"><b>${esc(p.no)}</b><span>${esc(p.t || '—')}</span><small>${esc([p.c, p.pl].filter(Boolean).join(' · '))}</small></button>`).join('') || '<p class="nn">Nič nenájdené.</p>'}</div>` : (onDisk ? '<p class="nn">V priečinku sa nenašli zákazky (priečinky s číslom napr. 25ZK050).</p>' : '<p class="nn">Zadaj zákazkové číslo a Enter.</p>')}
    ${dkHtml()}${instHtml()}${VZ.R ? '<button class="vz-px" data-pkx>Zrušiť</button>' : ''}</div>`; }
function draw() {
  roSync();
  try { const pb = window.parent !== window && window.parent.document.querySelector('#vazov .vz-bar'); if (pb) pb.remove(); } catch (e) { /* staršia verzia Tectumu v pamäti – jej lišta sa odstráni, aby bola hore len jedna */ }
  if (!HOST || !HOST.isConnected) return;
  const R = VZ.R, U = PODS(), nU = U.filter(x => x[0]).length, m = R ? modeOf() : 'none';
  const ar = R ? roofArea(R) : null, inFr = window.parent !== window, f1 = v => v.toLocaleString('sk-SK', {maximumFractionDigits: 1, minimumFractionDigits: 1});
  const pj = R ? `<div class="ws-pj"${ROLE === 'pro' ? ` title="${esc((VZ.find ? VZ.find.name : R.job) + ' · Pamir ' + String(R.meta.ProgramVersionName || '').split(' ')[0])}"` : ''}><b>${esc(R.meta.TextValue0 || '')}${R.meta.TextValue1 ? ' · ' + esc(R.meta.TextValue1) : ''}</b></div>` : '';
  const arH = R && ar && ar.plan > 1 ? `<div class="ws-ar" title="${esc(ar.faces.map((f, i) => 'rovina ' + (i + 1) + ': ' + f1(f.s) + ' m² · ' + f.deg.toFixed(1).replace('.', ',') + '°').join('\n'))}"><span title="plocha strechy v pôdoryse"><b>${f1(ar.plan)}</b> m² pôdorys</span></div>`      /* 3. 12. používateľ: len m² pôdorysne */ : '';
  const C = R && R.chk, nOk = R ? R.types.filter(t => C[t.mark].ok).length : 0, chkBad = R && nOk < R.types.length;
  const isRep = REP.some(x => x[0] === m);
  const wk = '';      /* prepínač Prehliadač / Pracovný zrušený (3. 12.) – projektant je vždy v pracovnom režime */
  const modes = !R || !VZ.work ? `<span class="ws-fill"></span>${wk}` : isRep
    ? `<nav class="ws-modes ws-rep">${REP.map(([k, n]) => `<button data-m="${k}" class="${m === k ? 'on' : ''}">${n}${k === 'chk' && chkBad ? '<i class="dot bad"></i>' : ''}</button>`).join('')}<button data-m="${VZ.lastMain || 'spoje'}" class="rpx" title="zavrieť report – späť do modelu">✕</button></nav>`
    : `<div class="ws-wk ws-vw" title="Tab = prepnúť 2D / Výkres / 3D">${[['plan', '2D'], ['vyk', 'Výkres'], ...(V3D_ON ? [['spoje', '3D']] : []), ...(STAT_ON ? [['stat', 'Statika']] : [])].map(([k, n]) => `<button data-m="${k}" class="${m === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;      /* 3. 12. používateľ: 3D a Pôdorys v tvare ako Prehliadač / Pracovný, Tab = prepnúť */
  const repB = R ? `<button class="ws-repf${isRep ? ' on' : ''}" id="ws-rep" title="report – väzník, výpis, výstupy, kontrola${m === 'stat' ? ', podklady statiky' : ''}"><svg viewBox="0 0 24 24" width="17" height="17"><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>${chkBad ? '<i class="dot bad"></i>' : ''}</button>` : '';
  const solo = (() => { try { return PAR && PAR.vazSolo ? PAR.vazSolo() : null; } catch (e) { return null; } })();
  const ico = d => `<svg viewBox="0 0 24 24" width="17" height="17"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const head = `<header class="ws-hd"><div class="ws-id">${inFr ? (solo && !solo.admin ? `<button class="ws-ib" id="ws-out" title="odhlásiť sa">${ico('M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10')}</button>` : `<button class="ws-ib" id="ws-back" title="${solo ? 'späť – nastavenia' : 'späť do Tectumu'}">${ico('M15 5l-7 7 7 7')}</button>`) : ''}<span class="ws-logo" aria-hidden="true"><svg viewBox="15.7 0 59.8 40" height="13" width="19.4" style="display:block;overflow:visible"><defs><clipPath id="vzlc"><path d="M-10 -10 H200 V50 H-10 Z M53 44 L40.8 25 L200 25 L200 50 Z" clip-rule="evenodd"/></clipPath></defs><path clip-path="url(#vzlc)" d="M19.7 0 V28 Q19.7 36 27.7 36 H60" fill="none" stroke="#5E646B" stroke-width="8"/><path d="M35.5 28 V11 Q35.5 4 42 4 Q45 4 47 7 L64.5 32.5 Q67 36 70 36 Q71.5 36 71.5 33 V0" fill="none" stroke="#AA4256" stroke-width="8" stroke-linejoin="round"/></svg></span>
      ${PAR && PAR.vazList ? `${R || VZ.err ? '' : '<!--'}<button class="ws-zkb" id="vzk-pk" title="iná zákazka">${esc(VZ.zk || 'Zákazka')}<svg viewBox="0 0 20 20" width="12" height="12"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>${R || VZ.err ? '' : '-->'}<input id="vzk-zk" type="hidden" value="${esc(VZ.zk)}"><button id="vzk-go" hidden></button>` : `<label class="ws-zk${R ? ' set' : ''}" title="zákazkové číslo – prepíš a Enter = iná zákazka"><input id="vzk-zk" value="${esc(VZ.zk)}" placeholder="25ZK004" autocomplete="off" spellcheck="false"><button id="vzk-go"${VZ.busy ? ' disabled' : ''} title="načítať zákazku (Enter)">${VZ.busy ? '…' : 'Načítať'}</button></label>`}${pj}</div>
    ${modes}${R && VZ.work ? wk : ''}
    <div class="ws-st"><span class="vzk-msg">${esc(VZ.msg)}</span>${arH}<button class="ws-ib" id="ws-rf" title="obnoviť – načítať najnovšiu verziu programu">${ico('M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7')}</button><button class="ws-fs" id="ws-fs" title="celá obrazovka – bez lišty prehliadača a Tectumu (znova = späť)"><svg viewBox="0 0 20 20" width="16" height="16"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>${VZ.find && ROLE === 'pro' ? `<div class="ws-podw"><button class="ws-pod${(VZ.diff && VZ.diff.list.length) || (R && R.pom && !R.pom.ok) ? ' ch' : ''}" id="ws-pod" title="výrobné podklady zákazky">Podklady <b>${nU}/${U.length}</b></button>
      <div class="ws-pop" id="ws-pop"><div class="ws-poph">Podklady zákazky<small title="${esc(VZ.find.dir)}">${esc(VZ.find.name)}</small></div><ul class="ws-pods">${chips()}</ul>${R && R.pom ? `<div class="ws-pom ${R.pom.ok ? 'ok' : 'bad'}"><b>${R.pom.ok ? '✓' : '✗'} Pomúrnica</b> <span>${esc(R.pom.det)}</span></div>` : ''}
        ${R ? `<div class="ws-popf">${VZ.fromCopy ? `<span>Model z uloženej kópie · ${esc(String(VZ.snapAt || '').slice(0, 16).replace('T', ' '))}</span>` : VZ.snapAt ? '<span>Kópia modelu uložená v 05_Statika/Tectum</span>' : ''}<button id="vzk-reload" title="Načítať znova z .pmr, MXF a PDF a porovnať s kópiou">Načítať znova z podkladov</button></div>` : ''}</div></div>` : ''}${ROLE === 'pro' ? `<button class="ws-ib" id="ws-set" title="nastavenia – predpony prvkov (skratky)">${ico('M18.7 10.5L21.1 10.8L21.1 13.2L18.7 13.5L17.8 15.7L19.3 17.6L17.6 19.3L15.7 17.8L13.5 18.7L13.2 21.1L10.8 21.1L10.5 18.7L8.3 17.8L6.4 19.3L4.7 17.6L6.2 15.7L5.3 13.5L2.9 13.2L2.9 10.8L5.3 10.5L6.2 8.3L4.7 6.4L6.4 4.7L8.3 6.2L10.5 5.3L10.8 2.9L13.2 2.9L13.5 5.3L15.7 6.2L17.6 4.7L19.3 6.4L17.8 8.3zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z')}</button>` : ''}</div></header>`;
  let body = '';
  if (VZ.pick || (!R && !VZ.busy && !VZ.err && PAR && PAR.vazList)) body = `<div class="ws-empty">${pickHtml()}</div>`;
  else if (VZ.err) body = `<div class="ws-empty err"><p>${esc(ROLE === 'pro' ? VZ.err : 'Zákazku sa nepodarilo otvoriť.')}</p>${VZ.dkAsk ? '<p><button class="ws-zkb" data-dkok>Povoliť prístup k priečinku</button></p>' : ''}${PAR && PAR.vazList ? '<p><button class="ws-zkb" data-pk2>Vybrať inú zákazku</button></p>' : ''}${VZ.steps ? progHtml() : ''}</div>`;
  else if (!R && VZ.busy && VZ.steps) body = `<div class="ws-empty ws-ld">${progHtml()}</div>`;
  else if (!R && VZ.d2 && !VZ.busy) body = `<div class="ws-body"><main class="ws-main"><div class="vzk-view p2-solo" id="vzk-view"></div><button class="p2-x" data-p2x title="zavrieť pôdorys z DXF">✕</button></main></div>`;
  else if (!R) body = `<div class="ws-empty"><h2>${VZ.busy ? 'Načítavam zákazku…' : 'Otvor zákazku'}</h2>${VZ.busy ? '' : '<p>Zadaj zákazkové číslo hore a stlač <b>Načítať</b>. Program nájde priečinok zákazky v OneDrive, načíta projekt Pamiru (05_Statika) a výrobné podklady (06_Výroba) a postaví strechu.</p><p><button class="ws-zkb" data-p2o>Pôdorys z DXF</button> – len 2D: symboly spojov, úpravy a počty, bez 3D.</p>'}</div>`;
  else {
    const list = R.types.map(t => { const c = C[t.mark]; return `<tr data-mk="${esc(t.mark)}" class="${VZ.sel === t.mark ? 'on' : ''}"><td><b>${esc(t.mark)}</b></td><td class="r">${t.count}</td><td class="r">${fm(t.span)}</td><td class="r">${fm(t.height)}</td>
      <td class="st ${c.ok ? 'ok' : 'bad'}" title="${esc(c.ok ? 'sedí s výrobnými podkladmi' : 'nesedí – pozri Kontrolu')}">${c.ok ? '✓' : '✗'}</td></tr>`; }).join('');
    const nPc = R.types.reduce((a, t) => a + t.count, 0);
    body = `<div class="ws-body"><aside class="ws-side vzk-side">
        <div class="ws-sh"><b>Väzníky</b><span>${nPc} ks · ${R.types.length} typov</span></div>
        ${VZ.diff ? `<div class="vzk-diff${VZ.diff.list.length ? ' ch' : ''}"><b>${VZ.diff.list.length ? (VZ.diff.forced ? 'Načítané znova – zmeny oproti kópii' : 'Podklady sa zmenili – zmeny v modeli') : VZ.diff.forced ? 'Načítané znova – model sa zhoduje s uloženou kópiou' : 'Podklady sa zmenili, model je rovnaký'}</b>${VZ.diff.list.length ? `<ul>${VZ.diff.list.slice(0, 40).map(t => `<li>${esc(t)}</li>`).join('')}</ul>${VZ.diff.list.length > 40 ? `<small>… a ďalších ${VZ.diff.list.length - 40}</small>` : ''}<small>Skontroluj spoje na zmenených väzníkoch.</small>` : ''}</div>` : ''}
        <div class="ws-lw"><table class="vzk-list"><thead><tr><th>Typ</th><th class="r">ks</th><th class="r">dĺžka</th><th class="r">výška</th><th title="kontrola s výrobnými podkladmi">✓</th></tr></thead><tbody>${list}</tbody></table></div>
        <div class="ws-sf ${chkBad ? 'bad' : 'ok'}">${chkBad ? `Nesedí s podkladmi: <b>${R.types.length - nOk}</b> z ${R.types.length} typov` : `Všetkých ${R.types.length} typov sedí s výrobnými podkladmi`}${(VZ.warn || []).length ? '<br><span class="err">' + VZ.warn.map(esc).join('<br>') + '</span>' : ''}</div></aside>
      <main class="ws-main"><div class="vzk-view" id="vzk-view"></div>${repB}${VZ.diff && VZ.diff.list.length ? `<div class="vzk-diff fl ch"><b>${VZ.diff.forced ? 'Načítané znova – zmeny oproti kópii' : 'Podklady sa zmenili – zmeny v modeli'}</b><ul>${VZ.diff.list.slice(0, 12).map(t => `<li>${esc(t)}</li>`).join('')}</ul><button data-dfx>OK</button></div>` : ''}${m === 'truss' ? `<div class="vz-chips">${R.types.map(t => `<button data-vk="${esc(t.mark)}" class="${VZ.sel === t.mark ? 'on' : ''}${C[t.mark].ok ? '' : ' bad'}" title="${esc(t.mark + ' · ' + t.count + ' ks · ' + fm(t.span) + ' × ' + fm(t.height) + ' mm')}">${esc(t.mark)}${t.count > 1 ? `<small>×${t.count}</small>` : ''}</button>`).join('')}</div>` : ''}</main></div>`;
  }
  if (V3 && V3.R !== R) disposeV3(); const park = V3 && V3.box ? V3.box : null; if (park) park.remove();      /* 3D sa pri prepnutí na Pôdorys / report nezahadzuje – späť do 3D je hneď */
  HOST.innerHTML = `<div class="vzk ws m-${m}${VZ.work ? "" : " ro"}">${head}${body}</div>`;
  if (park) { const nb = HOST.querySelector('#vzk-view'); if (VZ.view === '3d' && nb) nb.replaceWith(park); else { const h = document.createElement('div'); h.className = 'vz-park'; h.style.display = 'none'; h.appendChild(park); HOST.appendChild(h); } }
  const zi = HOST.querySelector('#vzk-zk'); zi.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') vzkLoad(zi.value); };
  HOST.querySelector('#vzk-go').onclick = () => vzkLoad(zi.value);
  { const bk = HOST.querySelector('#ws-back'); if (bk) bk.onclick = () => { try { window.parent.SKLD.vazClose(); } catch (e) { history.back(); } }; }
  HOST.querySelector('#ws-rf').onclick = () => { try { if (inFr && window.parent.SKLD && window.parent.SKLD.vazReload) { window.parent.SKLD.vazReload(); return; } } catch (e) { /* nič */ } location.reload(); };
  const rl = HOST.querySelector('#vzk-reload'); if (rl) rl.onclick = () => vzkLoad(VZ.zk, true);
  // CELÁ OBRAZOVKA (používateľ 30. 11.): Väzník je v Tectume v iframe – na celú obrazovku sa dá rám Väzníka (bez lišty prehliadača aj Tectumu); iPad = webkit
  { const fb = HOST.querySelector('#ws-fs'); if (fb) { const D = (() => { try { return window.frameElement ? window.parent.document : document; } catch (e) { return document; } })();
      const fsEl = () => D.fullscreenElement || D.webkitFullscreenElement, tgt = (() => { try { return window.frameElement || document.documentElement; } catch (e) { return document.documentElement; } })();
      const sync = () => fb.classList.toggle('on', !!fsEl()); sync(); ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => D.addEventListener(ev, sync));
      fb.onclick = () => { try { if (fsEl()) (D.exitFullscreen || D.webkitExitFullscreen).call(D); else { const r = tgt.requestFullscreen ? tgt.requestFullscreen({navigationUI: 'hide'}) : tgt.webkitRequestFullscreen && tgt.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => { const de = document.documentElement; (de.requestFullscreen || de.webkitRequestFullscreen).call(de); }); } } catch (e) { console.warn(e); } }; } }
  { const sb = HOST.querySelector('#ws-set'); if (sb) sb.onclick = () => pfxDialog(document.body); }      /* 4. 12.: Nastavenia – dohodnuté predpony prvkov */
  { const pb = HOST.querySelector('#ws-pod'), pp = HOST.querySelector('#ws-pop'); if (pb && pp) { pb.onclick = ev => { ev.stopPropagation(); pp.classList.toggle('open'); }; pp.onclick = ev => ev.stopPropagation(); if (!HOST._popL) { HOST._popL = 1; HOST.addEventListener('click', () => { const q = HOST.querySelector('#ws-pop'); if (q) q.classList.remove('open'); }); } } }
  HOST.querySelectorAll('[data-wk]').forEach(b => b.onclick = () => { if ((b.dataset.wk === '1') === VZ.work) return; VZ.work = b.dataset.wk === '1'; if (!VZ.work && VZ.rep) repClose(); if (V3 && V3.vwPick && VZ.work) V3.vwPick(null); VZ.noRb = true; draw(); VZ.noRb = false; });      /* prepnutie bez prestavby 3D – len hlavička, panely a farby (používateľ 30. 11.) */
  { const o = HOST.querySelector('#ws-out'); if (o) o.onclick = () => { try { window.parent.AUTH.logout(); } catch (e) { /* nič */ } }; }
  { const k = HOST.querySelector('#vzk-pk'); if (k) k.onclick = () => { VZ.pick = !VZ.pick; draw(); }; }
  { const k2 = HOST.querySelector('[data-pk2]'); if (k2) k2.onclick = () => { VZ.err = ''; VZ.pick = true; draw(); }; }
  { const k3 = HOST.querySelector('[data-dkok]'); if (k3) k3.onclick = async () => { try { if (await diskDir('src', true)) { VZ.dk.src.perm = 'granted'; VZ.err = ''; VZ.dkAsk = false; vzkLoad(VZ.zk); } } catch (e) { console.warn(e); } }; }      /* povolenie priečinka = klik používateľa */
  { const qi = HOST.querySelector('#vz-pq'); if (qi) { qi.oninput = () => { VZ.pq = qi.value; const t = document.createElement('div'); t.innerHTML = pickHtml(); const nl = t.querySelector('.vz-pl'), ol = HOST.querySelector('.vz-pl'); if (nl && ol) { ol.replaceWith(nl); nl.querySelectorAll('[data-pno]').forEach(bb => bb.onclick = () => { VZ.pick = false; try { PAR && PAR.vazPick && PAR.vazPick(bb.dataset.pno); } catch (e) { /* nič */ } vzkLoad(bb.dataset.pno); }); } }; qi.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') { if (!qi.value.trim()) return; const f = HOST.querySelector('[data-pno]'); const no = f ? f.dataset.pno : qi.value.trim(); if (no) { VZ.pick = false; try { PAR && PAR.vazPick && PAR.vazPick(no); } catch (e) { /* nič */ } vzkLoad(no); } } if (ev.key === 'Escape' && VZ.R) { VZ.pick = false; draw(); } if (ev.key === 'ArrowDown') { const f = HOST.querySelector('[data-pno]'); if (f) { ev.preventDefault(); f.focus(); } } };
    { const pk = HOST.querySelector('.vz-pick'); if (pk) pk.addEventListener('keydown', ev => { const b = ev.target.closest && ev.target.closest('[data-pno]'); if (!b) return; ev.stopPropagation(); const L = [...HOST.querySelectorAll('[data-pno]')], i = L.indexOf(b);      /* šípky: pohyb po zákazkách, hore z prvej = späť do hľadania */
      if (ev.key === 'ArrowDown' && L[i + 1]) { ev.preventDefault(); L[i + 1].focus(); } else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (L[i - 1]) L[i - 1].focus(); else { qi.focus(); const n = qi.value.length; qi.setSelectionRange(n, n); } } else if (ev.key === 'Escape') { qi.focus(); } }); } if (!qi.dataset.f) setTimeout(() => qi.focus(), 30); } }
  HOST.querySelectorAll('[data-pno]').forEach(b => b.onclick = () => { VZ.pick = false; try { PAR && PAR.vazPick && PAR.vazPick(b.dataset.pno); } catch (e) { /* nič */ } vzkLoad(b.dataset.pno); });
  { const x = HOST.querySelector('[data-pkx]'); if (x) x.onclick = () => { VZ.pick = false; draw(); }; }
  if (HOST.querySelector('.vz-pick')) { if (!VZ.dk) { VZ.dk = {}; dkRefresh(false); }
    const dk = HOST.querySelector('.vz-dk'); if (dk) dk.ontoggle = () => { VZ.dk.open = dk.open; };
    HOST.querySelectorAll('[data-inst]').forEach(b => b.onclick = async () => { const I = instApi(); if (!I) return; await I.click(); setTimeout(() => { if (VZ.pick || !VZ.R) draw(); }, 1500); });
    HOST.querySelectorAll('[data-dkp]').forEach(b => b.onclick = async () => { try { await diskPick(b.dataset.dkp); VZ.dk.open = true; await dkRefresh(true); } catch (e) { if (e.name !== 'AbortError') alert(e.message); } });
    HOST.querySelectorAll('[data-dkx]').forEach(b => b.onclick = async () => { await diskClear(b.dataset.dkx); await dkRefresh(false); });
    { const a = HOST.querySelector('[data-dka]'); if (a) a.onclick = () => dkRefresh(true); } }
  { const d2 = HOST.querySelector('[data-p2o]'); if (d2) d2.onclick = () => { VZ.d2 = true; draw(); }; }
  if (!R && VZ.d2) { disposeV3(); const v = HOST.querySelector('#vzk-view'); if (v) { plan2dOpen(v, false); const x = HOST.querySelector('[data-p2x]'); if (x) x.onclick = () => { VZ.d2 = false; draw(); }; } return; }
  if (!R) { disposeV3(); return; }
  HOST.querySelectorAll('[data-mk]').forEach(tr => tr.onclick = () => select(tr.dataset.mk === VZ.sel ? null : tr.dataset.mk, true));
  HOST.querySelectorAll('[data-vk]').forEach(b => b.onclick = () => select(b.dataset.vk, false));
  if (VZ.rep) repOpen(VZ.rep);
  { const dx = HOST.querySelector('[data-dfx]'); if (dx) dx.onclick = () => { VZ.diff = null; dx.parentNode.remove(); }; }
  HOST.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setMode(b.dataset.m));
  const rb = HOST.querySelector('#ws-rep'); if (rb) rb.onclick = () => { if (VZ.rep) { repClose(); return; } if (modeOf() === 'stat' && STUI && STUI.open) { STUI.open(); return; } repOpen(VZ.lastRep || 'spoj'); };
  if (VZ.view === 'truss' && !VZ.sel) { VZ.sel = R.types[0].mark; VZ.autoSel = true; }      // výber len pre zobrazenie Väzník – v 3D sa nezvýrazní (používateľ: „tento väzník nebol modrý“)
  drawView();
}
function select(mk, redraw) { if (!VZ.work && VZ.view === '3d' && V3 && V3.vwPick) { V3.vwPick(mk); return; }      /* prehliadač: klik na väzník = izolácia */
  return select0(mk, redraw); }
function select0(mk, redraw) { VZ.sel = mk; VZ.autoSel = false; if (redraw && VZ.view !== 'truss') { HOST.querySelectorAll('[data-mk]').forEach(tr => tr.classList.toggle('on', tr.dataset.mk === mk)); if (VZ.view === '3d' && V3) V3.sel(mk); else drawView(); } else draw(); }
function drawView() {
  const box = HOST.querySelector('#vzk-view'); if (!box) return;
  if (VZ.view !== '3d') statClose();
  if (VZ.view !== 'out' && OFF && OFF.R !== VZ.R) offDispose();      /* skrytá 3D scéna (pravidlá pre 2D A) ostáva, kým je ten istý model – predtým sa stavala pri každom A znova (8. 12.: „vloženie trvá dlho“) */
  if (VZ.R && VZ.R.stub && VZ.bg && !['plan', 'vyk'].includes(VZ.view)) { box.innerHTML = `<div class="ws-empty"><p>Model strechy sa ešte načítava (${esc(stepLab())}) – 2D a Výkres sú už k dispozícii.</p></div>`; return; }      /* načítanie na pozadí (8. 12.) */
  if (VZ.view === '3d') { view3d(box); if (VZ.stat) statOpen(); if (V3 && V3.pretty) { V3.pretty(true); V3.bg(bgCur()); } }      /* pracovný režim: neutrálna grafitová (verné farby, pokojný kontrast) */      /* pekné zobrazenie aj v pracovnom režime – je ľahké (bez tieňov) */
  else if (VZ.view === 'plan') planView(box);
  else if (VZ.view === 'vyk') import('./plan2d.js').then(m => m.plan2dSheet(box, {zk: VZ.zk, dxf: VZ.pd, meta: (VZ.R && VZ.R.meta) || {}, panZoom}));      /* Výkres: pôdorys so symbolmi na A3 */
  else if (VZ.view === 'truss') trussView(box);
  else if (VZ.view === 'sp') spVypisView(box, VZ.R, () => setMode('spoje'));
  else if (VZ.view === 'out') vystupyView(box, {R: VZ.R, zk: VZ.zk, meta: VZ.R.meta, plan: planBuild, cut: () => bracePlan(VZ.R), rezImg, rezSvg, types: VZ.R.types});
  else chkView(box);
}

// ------------------------------------------------------------------ 3D
// steny: v Pamire sú všetky nosné (aj stĺpy sa kreslia ako krátke steny), textúra steny nás nezaujíma – klasická biela omietka, len tvar (používateľ 10. 11.)
let PLASTER = null;
// steny (používateľ 30. 11.): normálna tlmená farba s jemnou štruktúrou murovaných tvárnic (500×250, väzba na polovicu) – matná, nekričí, väzníky ostávajú v popredí.
// UV z ExtrudeGeometry sú v metroch → 1 opakovanie textúry = 1 m steny
function plasterMat() {
  if (!PLASTER) { const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), bw = N / 2, bh = N / 4;
    x.fillStyle = '#c9c4bb'; x.fillRect(0, 0, N, N);
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) { const ox = (r % 2) * bw / 2, v = 205 + Math.floor(Math.random() * 22); x.fillStyle = `rgb(${v},${v - 4},${v - 10})`; x.fillRect(q * bw + ox + 2, r * bh + 2, bw - 4, bh - 4); }
    const im = x.getImageData(0, 0, N, N); for (let i = 0; i < N * N; i++) { const n = (Math.random() + Math.random() - 1) * 7; im.data[i * 4] += n; im.data[i * 4 + 1] += n; im.data[i * 4 + 2] += n; } x.putImageData(im, 0, 0);
    x.strokeStyle = 'rgba(70,64,56,.55)'; x.lineWidth = 3; for (let r = 0; r <= 4; r++) { x.beginPath(); x.moveTo(0, r * bh); x.lineTo(N, r * bh); x.stroke(); }
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) { const X0 = q * bw + (r % 2) * bw / 2; x.beginPath(); x.moveTo(X0, r * bh); x.lineTo(X0, (r + 1) * bh); x.stroke(); }
    PLASTER = new THREE.CanvasTexture(c); PLASTER.wrapS = PLASTER.wrapT = THREE.RepeatWrapping; PLASTER.repeat.set(1, 1); PLASTER.anisotropy = 8; PLASTER.colorSpace = THREE.SRGBColorSpace; }
  const dk = document.documentElement.classList.contains('dk');      // tmavý režim: stredne tmavý teplý sivý (nie biela, nie čierna); svetlý: svetlý pieskový
  return new THREE.MeshStandardMaterial({color: dk ? 0x8F8A82 : 0xE6E1D8, map: PLASTER, roughness: 0.97, metalness: 0, envMapIntensity: 0.25, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2});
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
function disposeV3() { statClose(); if (V3) { V3.dispose(); V3 = null; } }
// prievlak (stena so zvýšeným spodkom) v Pamire často pokračuje jedným kusom aj dovnútra domu (25WW22: prievlak terasy ide až k vnútornej stene) –
// časť, ktorá nadväzuje na plnú stenu, po prvú priečnu plnú stenu = plná stena; zvyšok ostáva prievlak (používateľ 30. 11.)
window.__beamSplit = (W, z) => beamSplit(W, z);
// farba pozadia 3D (malá ikonka pri Vrstvách): Auto = neutrálny grafit v práci / takmer čierna v prehliadači; 3 ďalšie predvoľby; vlastná farba (používateľ 30. 11.)
const BG_PRE = [['auto', 'Auto', null], ['graf', 'Grafit', '#1E2124'], ['cier', 'Takmer čierna', '#111317'], ['bri', 'Bridlica', '#1F2733'], ['tep', 'Teplá tmavá', '#24201C'], ['svet', 'Svetlá', '#D6D9DD'], ['land', 'Krajina', null]];
const bgCur = () => { const v = LS('lnsm_vzk_bg') || 'auto', p = BG_PRE.find(x => x[0] === v); if (v === 'land') return 'land'; if (p) return p[2] ? parseInt(p[2].slice(1), 16) : (VZ.work ? 0x1A1A1D : 0x0F0F11); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : 0x1A1A1D;      /* LNholz 3. 12.: Auto = neutrálny grafit bez modrého nádychu */ };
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
function view3d(box) {
  if (V3 && V3.box === box) { V3.sel(VZ.sel); try { if (!VZ.noRb) V3.spL.rebuild(); V3.palDraw(); } catch (e) { console.error(e); } V3.need(); return; }
  disposeV3();
  const R = VZ.R, renderer = new THREE.WebGLRenderer({antialias: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance'});      // d380: bez blikania tenkých plechov a hláv skrutiek na dreve renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(document.documentElement.classList.contains('dk') ? 0x0B0C0E : 0xEFEEEA); box.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.05, 2000); cam.up.set(0, 0, 1);
  // svetlo: čitateľné za každých podmienok (aj tablet na slnku) a pritom reálne – mäkké okolie (odrazy na pozinku), slnko na tvar a „čelovka“ od kamery, aby strana, na ktorú sa pozeráš, nebola nikdy v tme
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8d98a4, 1.15)); const sun = new THREE.DirectionalLight(0xfff6e8, 1.5); sun.position.set(-30, -40, 60); scene.add(sun);
  const head = new THREE.DirectionalLight(0xffffff, 0.45); scene.add(head, head.target);
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose(); } catch (e) {}
  const W = (S, v) => { const w = toWorld(S, v); return [w[0] / 1000, w[1] / 1000, w[2] / 1000]; }, G = new THREE.Group(); scene.add(G);
  const per = {}, perE = {}, perP = {}, MEM = [];
  R.sol.forEach((S, si) => { const F = R.byMark[S.tm]; if (!F) return;
    S.members.forEach((m, i) => { const sg = solidGeo(m, S, W, i + si * 3), id = MEM.length, n = sg.attributes.position.count; sg.setAttribute('aMid', new THREE.BufferAttribute(new Float32Array(n).fill(id), 1));      /* číslo prútu – kontrola typu robí priesvitné celé prúty so spojom (2. 12.) */
      const ax = m.axis ? [W(S, [m.axis[0], m.axis[1], 0]), W(S, [m.axis[2], m.axis[3], 0])] : null; MEM.push({si, a: ax ? ax[0] : null, b: ax ? ax[1] : null, r: (m.depth || 100) / 2000, role: /Horn/.test(m.kind || '') ? 'hp' : /Doln|Spodn/.test(m.kind || '') ? 'sp' : 'dg'}); (per[S.tm] = per[S.tm] || []).push(sg); (perE[S.tm] = perE[S.tm] || []).push(solidEdges(m, S, W)); });
    const tn = F.members.length && F.members.every(m => m.sd), hd = tn ? Math.max(...F.members.map(m => m.depth)) / 2 : 0;
    (S.plates || F.plates || []).forEach(p => { if (!p.at) return; [-1, 1].forEach(sd => { const pg = tn ? plateGeoT(p, sd, S, W, hd) : plateGeoW(p, sd, S, W), id = MEM.length; pg.setAttribute('aMid', new THREE.BufferAttribute(new Float32Array(pg.attributes.position.count).fill(id), 1)); pg.computeBoundingBox(); MEM.push({si, box: pg.boundingBox.clone().expandByScalar(0.012)}); (perP[S.tm] = perP[S.tm] || []).push(pg); }); }); });      /* styčníkový plech pri spoji tiež priesvitný (2. 12.) */
  // rez na stavbe: priesvitná oranžová oblasť cez celú hrúbku väzníka
  const scG = []; R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || !F.site) return; F.site.forEach(Q => { const sh = new THREE.Shape(Q.map(p => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(sh, {depth: 2 * S.w2 + 6, bevelEnabled: false}), a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { const w = W(S, [a.getX(i), a.getY(i), a.getZ(i) - S.w2 - 3]); a.setXYZ(i, w[0], w[1], w[2]); } g.computeVertexNormals(); scG.push(g); }); });
  const meshes = [], mats = {};
  Object.entries(per).forEach(([mk, L]) => { const g = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!g) return;
    const mat = mats[mk] = new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.78, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1});
    const me = new THREE.Mesh(g, mat); me.userData.mk = mk; G.add(me); meshes.push(me);
    const E = perE[mk]; if (E && E.length) { const eg = mergeGeometries(E, false); E.forEach(q => q.dispose()); if (eg) { const ls = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: 0x4A3A24, transparent: true, opacity: 0.45})); ls.userData.mkE = mk; G.add(ls); } }
    const P = perP[mk]; if (P && P.length) { const pg = mergeGeometries(P, false); P.forEach(q => q.dispose()); if (pg) { const pme = new THREE.Mesh(pg, gangMat()); pme.userData.plt = 1; G.add(pme); } } });
  if (scG.length) { const g = mergeGeometries(scG, false); scG.forEach(q => q.dispose()); G.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: 0xFF8A00, emissive: 0x6A3000, transparent: true, opacity: 0.55, depthWrite: false}))); }
  // steny a pomúrnice (ako layer3d.addWalls): v Pamire sú všetky steny nosné (aj stĺpy = krátke steny); pomúrnica podľa vrstvy steny (pl šírka, ph výška, gap medzera pod väzníkom),
  // staršie súbory bez vrstvy: na stene s prenosom zaťaženia pomúrnica 145 × 45 pod ±0; komín (malá skupina tenkých stien) nad strechu
  { const WS = R.pmr.layout.walls || [], CH = chimneysOf(WS), zbs = WS.map(w => w.zb).filter(v => v != null), zm = zbs.length ? zbs.sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : -3000;
    const ext = (P, z, h) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0] / 1000, p[1] / 1000))), {depth: h, bevelEnabled: false}); g.translate(0, 0, z); return g; };
    const zTop = Math.max(0, ...R.sol.flatMap(S => S.members.flatMap(m => m.V.map(v => W(S, v)[2])))), PG = [];
    beamSplit(WS, zm).forEach(([w, i]) => { if (!w.poly || w.poly.length < 3) return; const zb = (w.zb != null ? w.zb : zm) / 1000;      /* stena so zvýšeným spodkom (Pamir zb −300) = nosník nad otvorom / medzi stĺpmi – tak to má byť (používateľ 30. 11.) */
      if (CH.has(i)) { G.add(new THREE.Mesh(ext(w.poly, zb, zTop + 0.5 - zb), new THREE.MeshStandardMaterial({color: 0xB55A3C, roughness: 0.9}))); return; }
      const lay = w.pl != null || w.gap != null, ph = lay ? (w.ph || 0) / 1000 : 0.045, wt = ((w.zt || 0) - (lay ? (w.gap || 0) : 0)) / 1000, mt = wt - (lay ? ph : 0.045);
      { const wm = new THREE.Mesh(ext(w.poly, zb, Math.max(0.05, mt - zb) - 0.001), plasterMat()); wm.userData.wall = 1; G.add(wm); }
      }); }
  // POMÚRNICA zo spoločného tvaru (platesOf – aj s úpravami používateľa: predĺženie, rezy, zmazanie); dá sa prestavať samostatne bez celého 3D
  let POMG = []; const pomExt = (P, z, h) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0] / 1000, p[1] / 1000))), {depth: h, bevelEnabled: false}); g.translate(0, 0, z); return g; };
  const buildPom = () => { POMG.forEach(o => { G.remove(o); o.geometry.dispose(); }); POMG = []; const PG = [], CP = [];
    platesOf(R).forEach(p => { const h = (p.ph || 45) / 1000, z0 = p.top / 1000 - h; p.pieces.forEach(q => { PG.push(pomExt(q.quad, z0, h)); if (p.n2 > 1) { const a = [(q.quad[0][0] + q.quad[1][0]) / 2, (q.quad[0][1] + q.quad[1][1]) / 2], b = [(q.quad[2][0] + q.quad[3][0]) / 2, (q.quad[2][1] + q.quad[3][1]) / 2], zt = z0 + h + 0.0008; CP.push(new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt)); } });      /* dvojitá: škára v strede */ const L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1;      /* každý kus samostatne – medzi nimi môže byť medzera */
      p.cuts.forEach(([d, d1]) => { if (d1 - d > 1 || d <= 0 || d >= L) return; const u = [(p.B[0] - p.A[0]) / L, (p.B[1] - p.A[1]) / L], m = [p.A[0] + u[0] * d, p.A[1] + u[1] * d], a = [m[0] - u[1] * p.hw, m[1] + u[0] * p.hw], b = [m[0] + u[1] * p.hw, m[1] - u[0] * p.hw], zt = z0 + h + 0.0008;      /* styk na tupo (kusy sa dotýkajú) */
        CP.push(new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt), new THREE.Vector3(a[0] / 1000, a[1] / 1000, zt), new THREE.Vector3(a[0] / 1000, a[1] / 1000, z0), new THREE.Vector3(b[0] / 1000, b[1] / 1000, zt), new THREE.Vector3(b[0] / 1000, b[1] / 1000, z0)); }); });
    if (PG.length) { const g = mergeGeometries(PG, false); PG.forEach(q => q.dispose()); if (g) { const pm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: 0xC9A66B, roughness: 0.8})); pm.userData.pom = 1; G.add(pm); POMG.push(pm); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineBasicMaterial({color: 0x5A4630, transparent: true, opacity: 0.5})); G.add(ed); POMG.push(ed); } }
    if (CP.length) { const cl = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(CP), new THREE.LineBasicMaterial({color: 0x1A1208})); cl.userData.pomCut = 1; G.add(cl); POMG.push(cl); }      /* styk = tmavá čiara cez pomúrnicu */
    try { need = true; } catch (e) { /* pred inicializáciou */ } };
  buildPom();
  // REŽIM POMÚRNICE (1. 12.): väzníky a murivo stlmené, pomúrnice plné a svetlé – dobre vidno, s čím pracuješ
  const pomLook = o => { if (!o.isMesh || !o.userData.pom) return; const m = o.material; m.transparent = false; m.opacity = 1; m.depthWrite = true; m.color.set(POMON ? 0xF0C27A : 0xC9A66B); if (m.emissive) m.emissive.set(POMON ? 0x3A2A10 : 0x000000); };      /* len nová pomúrnica – bez prekreslenia celej scény (rez / zmazanie trvali 5 s, 1. 12.) */
  /* REŽIM ZAVETRENIA (2. 12.): väzníky tmavé priesvitné ako pri pomúrnici, zavetrenie plné vo farbe druhu; spoje skryté */
  let ZAVON = false; const zavLook = () => { Object.values(BRG).forEach(g => g.traverse(o => { if (!o.isMesh) return; const m = o.material; m.transparent = false; m.opacity = 1; m.depthWrite = true; if (m.emissive) m.emissive.set(ZAVON ? 0x202020 : 0x000000); })); };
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
      if (o.userData.pom) { m.transparent = false; m.opacity = 1; m.depthWrite = true; m.color.set(on ? 0xF0C27A : 0xC9A66B); if (m.emissive) m.emissive.set(on ? 0x3A2A10 : 0x000000); m.needsUpdate = true; }
      else if (o.userData.wall && on) { m.transparent = true; m.opacity = 0.45; m.depthWrite = true; m.needsUpdate = true; } }); try { need = true; } catch (e) { /* */ } };
  // zavetrenie (Pamir LayoutBrace): druh podľa polohy voči väzníkom, natočenie prierezu z Pamiru (spodný pás vždy naplocho), skupiny sa dajú vypnúť
  const BRG = {}; BR_KINDS.forEach(K => { const g = new THREE.Group(); g.visible = VZ.brOn[K.k] !== false; BRG[K.k] = g; G.add(g); });
  const buildBr = () => { Object.values(BRG).forEach(g => g.children.slice().forEach(o => { g.remove(o); o.geometry.dispose(); o.material.dispose(); }));      /* prestavba zavetrenia po úprave (2. 12.) */
  (R.pmr.layout.braces || []).forEach((q, bi) => { if (!q.a || !q.b || q.del) return; const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]); if (L < 100) return;
    const k = brKind(R, q), A = braceAxes(q, k), V = v => new THREE.Vector3(v[0], v[1], v[2]);
    const geo = new THREE.BoxGeometry(L / 1000, A.h / 1000, A.t / 1000), m4 = new THREE.Matrix4().makeBasis(V(A.X), V(A.H), V(A.T)); m4.setPosition((q.a[0] + q.b[0]) / 2000, (q.a[1] + q.b[1]) / 2000, (q.a[2] + q.b[2]) / 2000); geo.applyMatrix4(m4);
    const me = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: BR_KINDS.find(K => K.k === k).col, roughness: 0.7})); me.userData.br = 1; me.userData.bi = bi; BRG[k].add(me); }); if (ZAVON) zavLook(); }; buildBr();
  { const cnt = {}; (R.pmr.layout.braces || []).forEach(q => { if (q.del) return; const k = brKind(R, q); cnt[k] = (cnt[k] || 0) + 1; }); const KS = BR_KINDS.filter(K => cnt[K.k]);
    const bar = document.createElement('div'); bar.className = 'ws-tools';
    bar.innerHTML = `<button data-home title="celá strecha (Home)"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><span class="ws-bgw"><button data-bgc title="farba pozadia"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.3" r="1.2" fill="currentColor"/><circle cx="15" cy="7.6" r="1.2" fill="currentColor"/></svg></button><div class="ws-bgp"></div></span><button data-sym2 class="${SPS.nosym ? '' : 'on'}" title="označenia detailov – zobraziť / skryť">Symboly</button>${VZ.work ? `<button data-pomt title="režim pomúrnice – zapnúť / vypnúť (predĺžiť, skrátiť, rozrezať)"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M2.5 6.5h19v4h-19z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3.5 10.5v9h17v-9M3.5 15h17M8 10.5V15M15 10.5V15M11.5 15v4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button data-zavt title="režim zavetrenia – kresliť a upravovať zavetrenie"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M3 20L12 4l9 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-opacity=".55"/><path d="M3 20h18" stroke="currentColor" stroke-width="1.4" stroke-opacity=".55"/><path d="M5.5 15.5L17 9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>` : ''}${KS.length ? `<div class="ws-lyw"><button data-layall class="${KS.some(K => VZ.brOn[K.k] !== false) ? '' : 'off'}" title="zavetrenie – všetko vypnúť / zapnúť naraz"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.3" fill="currentColor"/><path class="eo" d="M3 17 17 3" stroke="currentColor" stroke-width="1.6"/></svg></button><button data-lay title="vrstvy – zavetrenie">Vrstvy</button><div class="ws-lay"><b>Zavetrenie</b>${KS.map(K => `<label><input type="checkbox" data-br="${K.k}"${VZ.brOn[K.k] !== false ? ' checked' : ''}><i style="background:${K.css}"></i>${K.n}<small>${cnt[K.k]}</small></label>`).join('')}</div></div>` : ''}`;
    const tkb = document.createElement('div'); tkb.className = 'ws-tools ws-touch'; if (TOUCHUI) { box.appendChild(tkb); tkb.addEventListener('pointerdown', ev => ev.stopPropagation()); } if (TOUCHUI) tkb.insertAdjacentHTML('beforeend', `<button data-tk="shift" class="ws-tk${(window.__vzkTouch || {}).shift ? ' on' : ''}" title="Viac naraz – pridávať do výberu a prichytávať (ako Shift)">⇧ Viac</button><button data-tk="Escape" class="ws-tk" title="Ukončiť kladenie / zrušiť výber (Esc)">Hotovo</button><button data-tk="Delete" class="ws-tk ws-tkdel" title="Zmazať vybrané (Delete)">Zmazať</button>`);
    box.appendChild(bar); bar.addEventListener('pointerdown', ev => ev.stopPropagation());
    tkb.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { const k = b.dataset.tk, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
      if (k === 'shift') { VT.shift = !VT.shift; b.classList.toggle('on', VT.shift); return; }
      window.dispatchEvent(new KeyboardEvent('keydown', {key: k, code: k, bubbles: true})); if (k === 'Escape' && VT.shift) { VT.shift = false; tkb.querySelector('[data-tk="shift"]').classList.remove('on'); } });
    { const sb = bar.querySelector('[data-sym2]'); if (sb) sb.onclick = () => { SPS.nosym = !SPS.nosym; sb.classList.toggle('on', !SPS.nosym); spL.rebuild(); need = true; }; }
    { const bb = bar.querySelector('[data-bgc]'), bp = bar.querySelector('.ws-bgp'), cur = () => LS('lnsm_vzk_bg') || 'auto';
      const paint = () => { const v = cur(), cust = /^#/.test(v) ? v : '#3A4048'; bp.innerHTML = `<b>Pozadie</b><div class="bgs">${BG_PRE.map(([k, n, h]) => `<button data-bgv="${k}" class="${v === k ? 'on' : ''}" title="${n}"><i style="background:${h || 'linear-gradient(135deg,#1E2124 50%,#111317 50%)'}"></i><span>${n}</span></button>`).join('')}</div><label class="bgx${/^#/.test(v) ? ' on' : ''}"><input type="color" value="${cust}"><span>Vlastná farba</span></label>`;
        bp.querySelectorAll('[data-bgv]').forEach(b => b.onclick = () => { LSset('lnsm_vzk_bg', b.dataset.bgv); if (V3) V3.bg(bgCur()); paint(); });
        const ci = bp.querySelector('input[type=color]'); ci.oninput = () => { LSset('lnsm_vzk_bg', ci.value); if (V3) V3.bg(bgCur()); bp.querySelectorAll('.on').forEach(x => x.classList.remove('on')); ci.parentNode.classList.add('on'); }; };
      bb.onclick = ev => { ev.stopPropagation(); const op = !bp.classList.contains('open'); if (op) paint(); bp.classList.toggle('open', op); };
      document.addEventListener('pointerdown', ev => { if (!ev.target.closest || !ev.target.closest('.ws-bgw')) bp.classList.remove('open'); }); }
    { const zb = bar.querySelector('[data-zavt]'), pb0 = bar.querySelector('[data-pomt]'); if (zb) zb.onclick = () => { const on = !spL.zavt.on(); if (on) { spL.setTool(null); if (spL.pomt.on()) { spL.pomt.setOn(false); if (pb0) pb0.classList.remove('on'); } } spL.zavt.setOn(on); zb.classList.toggle('on', spL.zavt.on()); need = true; }; }      /* režim zavetrenia (2. 12.) */
    { const pb = bar.querySelector('[data-pomt]'); if (pb) pb.onclick = () => { const on = !spL.pomt.on(); if (on) { spL.setTool(null); if (spL.zavt.on()) { spL.zavt.setOn(false); const zb = bar.querySelector('[data-zavt]'); if (zb) zb.classList.remove('on'); } } spL.pomt.setOn(on); pb.classList.toggle('on', spL.pomt.on()); need = true; }; }      /* režim pomúrnice vedľa Vrstiev (1. 12.) */
    const ly = bar.querySelector('[data-lay]'); if (ly) ly.onclick = () => bar.querySelector('.ws-lyw').classList.toggle('open');
    bar.querySelector('[data-home]').onclick = () => home();
    const syncAll = () => { const a = bar.querySelector('[data-layall]'); if (a) a.classList.toggle('off', !KS.some(K => VZ.brOn[K.k] !== false)); };
    bar.querySelectorAll('[data-br]').forEach(c => c.onchange = () => { VZ.brOn[c.dataset.br] = c.checked; LSset('lnsm_vzk_br', JSON.stringify(VZ.brOn)); BRG[c.dataset.br].visible = c.checked; syncAll(); need = true; });
    { const a = bar.querySelector('[data-layall]'); if (a) a.onclick = () => { const on = !KS.some(K => VZ.brOn[K.k] !== false); KS.forEach(K => { VZ.brOn[K.k] = on; BRG[K.k].visible = on; }); bar.querySelectorAll('[data-br]').forEach(c => { c.checked = on; }); LSset('lnsm_vzk_br', JSON.stringify(VZ.brOn)); syncAll(); need = true; }; } }
  const bb = new THREE.Box3().setFromObject(G), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3()).length();
  // PREHLIADAČ – „wau“ zobrazenie (používateľ 30. 11.): filmové tóny, mäkké tiene, tieň na zemi, jemný prechod pozadia; v pracovnom režime vypnuté (rýchlosť)
  // „Krajina“: obloha (prechod) + zem (tráva) + jemný opar do diaľky
  let LAND = null; const landSet = on => { if (!!LAND === on) return; if (on) { const R0 = Math.max(10, sz), zmin = bb.min.z;
      const sky = cvTex(8, 512, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#5E95D0'); l.addColorStop(0.55, '#A9CBEA'); l.addColorStop(1, '#E4EEF6'); g.fillStyle = l; g.fillRect(0, 0, w, h); });
      const gr = new THREE.Mesh(new THREE.CircleGeometry(R0 * 30, 64), new THREE.MeshStandardMaterial({color: 0x6F8F4A, roughness: 1, metalness: 0})); gr.position.set(c.x, c.y, zmin - 0.01); scene.add(gr);
      const fog0 = scene.fog; scene.fog = new THREE.Fog(0xDCE8F2, R0 * 2.5, R0 * 14); scene.background = sky; LAND = {sky, gr, fog0}; }
    else { scene.remove(LAND.gr); LAND.gr.geometry.dispose(); LAND.gr.material.dispose(); LAND.sky.dispose(); scene.fog = LAND.fog0; LAND = null; } };
  let PR = null; const cvTex = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const pretty = on => { on = !!on; if (on === !!PR) return;
    if (on) { const R = Math.max(5, sz), zmin = bb.min.z;
      renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0; const hemi = scene.children.find(o => o.isHemisphereLight), hi = hemi ? hemi.intensity : 0, si = sun.intensity, sc0 = sun.color.getHex(); if (hemi) hemi.intensity = 0.95; sun.intensity = 1.9; sun.color.setHex(0xfff1e0); 
      
      const sp0 = sun.position.clone(); sun.position.copy(c).add(new THREE.Vector3(-0.42, -0.62, 0.95).normalize().multiplyScalar(R * 1.6)); sun.target.position.copy(c); scene.add(sun.target);
      const ms = [];      /* bez tieňov (používateľ 30. 11.: tieň je zbytočný) – kvalitu robí svetlo, tóny a pozadie */
      const gm = new THREE.Group(); scene.add(gm);
      const disc = new THREE.Group(); scene.add(disc);      /* bez kruhu a prechodu – v tmavých prechodoch boli vidno pruhy / šmuhy (používateľ 30. 11.) */
      const bg0 = scene.background; scene.background = new THREE.Color(0x111317);
      const ei = scene.environmentIntensity; scene.environmentIntensity = 0.45;
      PR = {ms, gm, disc, bg0, ei, sp0, hemi, hi, si, sc0}; }
    else { renderer.toneMapping = THREE.NoToneMapping; if (PR.hemi) PR.hemi.intensity = PR.hi; sun.intensity = PR.si; sun.color.setHex(PR.sc0); sun.position.copy(PR.sp0); PR.ms.forEach(([o, a, b]) => { o.castShadow = a; o.receiveShadow = b; });
      scene.remove(PR.gm); scene.remove(PR.disc); scene.background = PR.bg0; scene.environmentIntensity = PR.ei; PR = null; }
    scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.needsUpdate = true; }); }); need = true; };
  let navPen = false; const ctl = createNav({cam, dom: renderer.domElement, scene, renderer, isPen: () => navPen}); ctl.target.copy(c);      // ovládanie kamery: nav3d.js
  const home = () => { if (SPS.mod) return; cam.up.set(0, 0, 1); ctl.target.copy(c); cam.position.set(c.x - sz * 0.55, c.y - sz * 0.85, c.z + sz * 0.55); cam.near = sz / 500; cam.far = sz * 20; cam.updateProjectionMatrix(); ctl.update(); need = true; };
  let need = true, alive = true; ctl.addEventListener('change', () => { need = true; }); home();
  const resize = () => { const r = box.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return; renderer.setSize(r.width, r.height, false); renderer.domElement.style.width = r.width + 'px'; renderer.domElement.style.height = r.height + 'px'; cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); need = true; };
  const ro = new ResizeObserver(resize); ro.observe(box); resize();
  const posts = []; const loop = () => { if (!alive) return; if (!box.isConnected) { api3.dispose(); return; } if (need) { need = false; head.position.copy(cam.position); head.target.position.copy(ctl.target); renderer.render(scene, cam); posts.forEach(f => { try { f(); } catch (e) { console.error(e); } }); } requestAnimationFrame(loop); };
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
  const openMod = M => { if (!M) return; if (!modSave) modSave = {p: cam.position.clone(), t: ctl.target.clone(), u: cam.up.clone(), n: cam.near, f: cam.far};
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
  const spL = spLayer3d({R, G, cam, ctl, xray: (on, op) => xray(on, op), onPost: f => posts.push(f), dom: renderer.domElement, need: () => { need = true; }, changed: () => palDraw(), openMod: k => openMod(k), closeMod: () => closeMod(), focus: (P, d, dir) => focusAt(P, d, dir), rebuildBr: () => { BPC.delete(R); buildBr(); need = true; }, memRole: id => (MEM[id] || {}).role, memInfo: id => MEM[id], memAll: () => MEM, zavSchema: r => zavSchema(r), zavMode: on => zavMode(on), rebuildPom: () => { buildPom(); if (POMON) POMG.forEach(pomLook); }, pomMode: on => pomMode(on), tint: on => tint(on), tintPts: P => tintPts(P), clip: (P, r) => { if (SPS.mod) return; if (!P) { renderer.clippingPlanes = []; need = true; return; } const Pv = V3v(P.map(v => v / 1000)), pl = (n, h) => new THREE.Plane(n.clone(), -n.dot(Pv) + h), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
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
    tfOp = -1; need = true; };
  // po priblížení drevo priesvitnejšie (1. 12.): ďaleko plné, zblízka do 25 %
  let tfOp = -1; const tintFade = () => { const d = cam.position.distanceTo(ctl.target), op = Math.max(0.18, Math.min(1, (d - 0.8) / 4)), q = Math.round(op * 20) / 20; if (q === tfOp) return; tfOp = q;
    TINT.forEach((t, o) => { const m = o.material; const tr = q < 0.99; if (m.transparent !== tr || m.opacity !== q) { m.transparent = tr; m.opacity = q; m.depthWrite = !tr; m.needsUpdate = true; } }); };
  const xrayMats = () => Object.values(mats).concat(G.children.filter(o => o.isMesh && o.userData.pom).map(o => o.material));
  const xray = (on, op) => { SPS.xrayOn = on ? (op != null ? op : 0.12) : 0; xrayMats().forEach(m => { m.transparent = on; m.opacity = on ? (op != null ? op : 0.12) : 1;      /* priesvitné: drevo slabšie, aby spoje vynikli (1. 12.) */ m.depthWrite = !on; m.needsUpdate = true; });
    Object.values(BRG).forEach(g => g.children.forEach(o => { if (!o.material) return; const m = o.material; m.transparent = on; m.opacity = on ? Math.max(0.05, (op != null ? op : 0.3)) : 1; m.depthWrite = !on; m.needsUpdate = true; }));
    G.children.filter(o => o.isMesh && (o.userData.plt || o.userData.wall)).forEach(o => { const m = o.material, deep = op != null && op <= 0.06; m.transparent = on; m.opacity = on ? (deep ? 0.03 : o.userData.wall ? 0.07 : 0.08) : 1;      /* priesvitné: styčníkové plechy a murivo takmer preč – spoje vyniknú; kontrola typu = skoro neviditeľné (1. 12.) */ m.depthWrite = !on; m.needsUpdate = true; }); need = true; };
  const palDraw = () => { spPalette(box, spL, palDraw, {xray}); syncMode(); if (!SPS.on) spL.leave(); }; palDraw();
  // ---------------------------------------------------------------- OVLÁDANIE: myš · prsty (iPad) · pero (Apple Pencil)
  // prsty = pohyb kamery (1 prst otáča, 2 prsty posun + zoom), ťuk = výber, dvojťuk = otvoriť spoj;
  // pero = nástroj: hover pera ukazuje náhľad (iPad Pro), pero na displeji mieri (kamera sa nehýbe), zdvihnutie = klik na tom mieste
  const cv = renderer.domElement, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
  const sh = ev => !VT.shift || ev.shiftKey ? ev : new PointerEvent(ev.type, {clientX: ev.clientX, clientY: ev.clientY, pointerType: ev.pointerType, pointerId: ev.pointerId, button: ev.button, buttons: ev.buttons, shiftKey: true, altKey: ev.altKey, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey});
  let hovE = null, hovR = 0; cv.addEventListener('pointermove', ev => { if (ev.pointerType === 'touch') return; if (ev.pointerType === 'mouse' && ev.buttons && !(SPS.P || SPS.T)) { hovE = null; return; }      /* pri ťahaní kamery žiadne hľadanie pod kurzorom (bolo to drahé a trhalo) */
    hovE = sh(ev); if (!hovR) hovR = requestAnimationFrame(() => { hovR = 0; if (hovE) spL.move(hovE); hovE = null; }); });      // najviac raz za snímok cv.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse' || (ev.pointerType === 'pen' && !ev.buttons)) spL.leave(); });
  const kd = ev => { if (!box.isConnected) return; if (ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return; if (ev.key === 'Home') { home(); ev.preventDefault(); return; } if (spL.key(ev)) ev.preventDefault(); }; window.addEventListener('keydown', kd);
  let d0 = null, pen = null, nT = 0, multi = false, lastTap = null;
  box.addEventListener('pointerdown', ev => { if (ev.target !== cv) return; if (ev.pointerType === 'pen') { pen = ev.pointerId; navPen = true; } }, true);      // pero nikdy neotáča kamerou
  const penEnd = ev => { if (ev.pointerId !== pen) return; pen = null; navPen = false; };
  window.addEventListener('pointerup', penEnd, true); window.addEventListener('pointercancel', penEnd, true);
  cv.addEventListener('pointerdown', ev => { if (ev.pointerType === 'touch') { nT++; if (nT > 1) multi = true; } d0 = [ev.clientX, ev.clientY, ev.button, ev.pointerType]; if (ev.pointerType === 'pen') spL.move(sh(ev)); });
  cv.addEventListener('pointercancel', ev => { if (ev.pointerType === 'touch') { nT = Math.max(0, nT - 1); if (!nT) multi = false; } d0 = null; });
  cv.addEventListener('pointerup', ev => { const tch = ev.pointerType === 'touch'; let wasMulti = false; if (tch) { nT = Math.max(0, nT - 1); wasMulti = multi; if (!nT) multi = false; }
    const lim = ev.pointerType === 'pen' ? 1e9 : tch ? 12 : 4;
    if (!d0 || d0[2] !== 0 || wasMulti || Math.hypot(ev.clientX - d0[0], ev.clientY - d0[1]) > lim) { d0 = null; return; } d0 = null;
    const e2 = sh(ev); if (ev.pointerType !== 'mouse') spL.move(e2);      // bez hoveru: najprv náhľad na mieste ťuku, potom klik
    if (ev.pointerType !== 'mouse') { const t = performance.now(); if (lastTap && t - lastTap.t < 340 && Math.hypot(ev.clientX - lastTap.x, ev.clientY - lastTap.y) < 28) { lastTap = null; cv.dispatchEvent(new MouseEvent('dblclick', {clientX: ev.clientX, clientY: ev.clientY, bubbles: true})); return; } lastTap = {t, x: ev.clientX, y: ev.clientY}; }
    const r = cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam);
    if (spL.click(e2, rc)) { if (ev.pointerType === 'touch') spL.leave(); return; } const h = rc.intersectObjects(meshes, false)[0]; select(h ? h.object.userData.mk : null, true); });
  // plynulý presun pohľadu k bodu (príklady v štandardoch) – bez modelára, smer pohľadu ostáva
  let fa = 0; const Vv = (x, y, z) => new THREE.Vector3(x, y, z); const focusAt = (Pmm, dist = 1.1, dir0) => { const P = Vv(Pmm[0] / 1000, Pmm[1] / 1000, Pmm[2] / 1000), dir = dir0 ? Vv(dir0[0], dir0[1], dir0[2]).normalize() : cam.position.clone().sub(ctl.target).normalize(), c1 = P.clone().add(dir.multiplyScalar(dist)), t0 = ctl.target.clone(), c0 = cam.position.clone(), st = performance.now(); cancelAnimationFrame(fa);
    const step = () => { const u = Math.min(1, (performance.now() - st) / 450), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; ctl.target.lerpVectors(t0, P, e); cam.position.lerpVectors(c0, c1, e); cam.near = 0.01; cam.updateProjectionMatrix(); ctl.update(); need = true; if (u < 1) fa = requestAnimationFrame(step); }; step(); };
  let selLast;      /* rovnaký výber = žiadna zmena materiálov (bez sekania pri prepínaní) */
  const api3 = {box, scene, cam, renderer, need: () => { need = true; },
    sel: mk => { if (!VZ.work) mk = null; if (mk === selLast) { need = true; return; } selLast = mk;      /* prehliadač: výber = izolácia, nie modré zvýraznenie */ Object.entries(mats).forEach(([k, m]) => { const on = mk === k; m.color.set(on ? 0x8DB4E2 : 0xE2C690); m.emissive.set(on ? 0x0A2A5A : 0x000000); m.transparent = !!mk && !on; m.opacity = mk && !on ? 0.5 : 1; m.depthWrite = !(mk && !on); m.needsUpdate = true; }); if (spView() !== 'plne') xray(true, SPS.mod ? 0.06 : undefined);      /* priesvitné ostane priesvitné aj po zrušení výberu */ need = true; },
    palDraw, dispose: () => { alive = false; spL.dispose(); window.removeEventListener('keydown', kd); ro.disconnect(); ctl.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.remove(); if (V3 === api3) V3 = null; }};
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
  api3.R = R; api3.braceHits = braceHits; api3.braceKind = braceKind; api3.THREE = THREE; api3.TU = TU; api3.MEM = MEM; api3.SELD = SELD; api3.SELT = SELT; api3.G = G; api3.tint = on => tint(on);      /* testy a ukážky (bez vplyvu na aplikáciu) */ api3.pretty = on => pretty(on); api3.bg = hex => { if (!PR) return; landSet(hex === 'land'); if (hex !== 'land') scene.background = new THREE.Color(hex); need = true; }; api3.focus = focusAt; api3.spL = spL; api3.openMod = openMod; api3.closeMod = closeMod; api3.modView = modView; api3.ctl = ctl; api3.scene = scene; window.__vzk = api3; window.__sps = SPS; window.__vz = VZ; window.__tm = __tm; window.__vzkThumb = (ty) => thumbOf(ty, spLib()); V3 = api3; api3.sel(VZ.sel); loop();
}

// ------------------------------------------------------------------ REZ ako stavebný výkres krovu (2D, vektorovo): prerezané prvky šrafované (drevo krížom, murivo šikmo),
// za rezom pohľad na väzníky a steny (bližšie prekrývajú vzdialenejšie), výškové kóty a kóty stien; čiara rezu a smer pohľadu z pôdorysu
const hull2 = P => { const Q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (Q.length < 3) return Q; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  Q.forEach(p => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); for (let k = Q.length - 1; k >= 0; k--) { const p = Q[k]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); };
function rezSvg(z) {
  const R = VZ.R, L = Math.hypot(z.b[0] - z.a[0], z.b[1] - z.a[1]) || 1, u = [(z.b[0] - z.a[0]) / L, (z.b[1] - z.a[1]) / L], sg = z.flip ? -1 : 1, N = [-u[1] * sg, u[0] * sg];
  const S_ = p => (p[0] - z.a[0]) * u[0] + (p[1] - z.a[1]) * u[1], T_ = p => (p[0] - z.a[0]) * N[0] + (p[1] - z.a[1]) * N[1], DEPTH = 6000;
  const cut = [], view = [], wallsC = [], wallsV = [];
  R.sol.forEach(S => S.members.forEach(m => { const W = m.V.map(v => toWorld(S, v)), T = W.map(T_), s2 = W.map(p => [S_(p), p[2]]);
    const tmin = Math.min(...T), tmax = Math.max(...T);
    if (tmin < 0 && tmax > 0) { const P = []; for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { if ((T[i] < 0) === (T[j] < 0)) continue; const k = T[i] / (T[i] - T[j]); P.push([s2[i][0] + (s2[j][0] - s2[i][0]) * k, s2[i][1] + (s2[j][1] - s2[i][1]) * k]); }
      const H = hull2(P); if (H.length > 2) cut.push(H); }
    else if (tmin >= 0 && tmin < DEPTH) { const H = hull2(s2); if (H.length > 2) view.push({H, t: (tmin + tmax) / 2}); } }));
  (R.pmr.layout.walls || []).forEach(w => { if (!w.poly || w.poly.length < 3) return; const zb = w.zb != null ? w.zb : -3000, lay = w.pl != null || w.gap != null, ph = lay ? (w.ph || 0) : 45, wt = (w.zt || 0) - (lay ? (w.gap || 0) : 0), mt = wt - ph;
    const T = w.poly.map(T_), sP = w.poly.map(S_);
    if (Math.min(...T) < 0 && Math.max(...T) > 0) { const X = []; for (let i = 0; i < w.poly.length; i++) { const j = (i + 1) % w.poly.length; if ((T[i] < 0) !== (T[j] < 0)) { const k = T[i] / (T[i] - T[j]); X.push(sP[i] + (sP[j] - sP[i]) * k); } }
      X.sort((a, b) => a - b); for (let k = 0; k + 1 < X.length; k += 2) wallsC.push({s0: X[k], s1: X[k + 1], zb, mt, ph: (lay ? (w.pl > 1 && !w.tp && ph > 0) : w.sup) ? ph : 0, pl: lay ? w.pl : 145}); }
    else if (Math.min(...T) >= 0 && Math.min(...T) < DEPTH) wallsV.push({s0: Math.min(...sP), s1: Math.max(...sP), zb, mt, t: Math.min(...T)}); });
  const all = cut.flat().concat(view.flatMap(v => v.H)).concat(wallsC.flatMap(w => [[w.s0, w.zb], [w.s1, w.mt + w.ph]]));
  if (!all.length) return null;
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), zMin = Math.max(Math.min(...ys), Math.max(...ys) - 6000), y1 = Math.max(...ys), fs = Math.max(110, (x1 - x0) / 80);
  const pad = fs * 6, vb = [x0 - pad, -y1 - pad * 0.8, (x1 - x0) + pad * 2, (y1 - zMin) + pad * 1.8], P = q => `${q[0].toFixed(1)},${(-q[1]).toFixed(1)}`, out = [];
  out.push(`<defs><pattern id="rz-mur" width="${fs * 0.5}" height="${fs * 0.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${fs * 0.5}" stroke="#1F2328" stroke-width="${fs * 0.03}"/></pattern></defs>`);
  // pohľad: steny za rezom, potom väzníky od najvzdialenejších
  wallsV.sort((a, b) => b.t - a.t).forEach(w => out.push(`<rect x="${w.s0.toFixed(1)}" y="${(-w.mt).toFixed(1)}" width="${(w.s1 - w.s0).toFixed(1)}" height="${(w.mt - Math.max(w.zb, zMin)).toFixed(1)}" fill="#F1F2F3" stroke="#9AA0A6" stroke-width="0.6" vector-effect="non-scaling-stroke"/>`));
  view.sort((a, b) => b.t - a.t).forEach(v => { const f = Math.min(1, v.t / DEPTH); out.push(`<polygon points="${v.H.map(P).join(' ')}" fill="#FFFFFF" stroke="${f < 0.25 ? '#3A2E1E' : f < 0.6 ? '#7D6A4E' : '#B3A58E'}" stroke-width="${f < 0.25 ? 0.9 : 0.6}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`); });
  // rez: murivo + pomúrnica, drevo (krížik)
  wallsC.forEach(w => { const zb = Math.max(w.zb, zMin); out.push(`<rect x="${w.s0.toFixed(1)}" y="${(-w.mt).toFixed(1)}" width="${(w.s1 - w.s0).toFixed(1)}" height="${(w.mt - zb).toFixed(1)}" fill="url(#rz-mur)" stroke="#1F2328" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`);
    if (w.ph > 0) { const c = (w.s0 + w.s1) / 2, h = (w.pl || 145) / 2, A = [c - h, w.mt], B = [c + h, w.mt + w.ph]; out.push(`<rect x="${A[0].toFixed(1)}" y="${(-B[1]).toFixed(1)}" width="${(B[0] - A[0]).toFixed(1)}" height="${w.ph.toFixed(1)}" fill="#F1E3C2" stroke="#1F2328" stroke-width="1.4" vector-effect="non-scaling-stroke"/><path d="M${P(A)}L${P(B)}M${P([A[0], B[1]])}L${P([B[0], A[1]])}" stroke="#1F2328" stroke-width="0.7" vector-effect="non-scaling-stroke"/>`); } });
  cut.forEach(H => { const xs2 = H.map(p => p[0]), ys2 = H.map(p => p[1]), A = [Math.min(...xs2), Math.min(...ys2)], B = [Math.max(...xs2), Math.max(...ys2)];
    out.push(`<polygon points="${H.map(P).join(' ')}" fill="#F1E3C2" stroke="#1F2328" stroke-width="1.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${(B[0] - A[0]) < 400 && (B[1] - A[1]) < 400 ? `<path d="M${P(A)}L${P(B)}M${P([A[0], B[1]])}L${P([B[0], A[1]])}" stroke="#1F2328" stroke-width="0.6" vector-effect="non-scaling-stroke"/>` : ''}`); });
  // výškové kóty: koruna muriva / spodok väzníkov a hrebeň
  const lv = (zv, t) => { const X = x1 + fs * 2.2, y = -zv, tt = (zv >= 0 ? '+' : '') + (zv / 1000).toFixed(3).replace('.', ','); return `<line x1="${(x0 - fs).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(X + fs * 3.2).toFixed(1)}" y2="${y.toFixed(1)}" stroke="#1F5FA8" stroke-width="0.5" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/><polygon points="${X},${y} ${X - fs * 0.45},${y - fs * 0.6} ${X + fs * 0.45},${y - fs * 0.6}" fill="none" stroke="#1F5FA8" stroke-width="1" vector-effect="non-scaling-stroke"/><text x="${(X + fs * 0.7).toFixed(1)}" y="${(y - fs * 0.25).toFixed(1)}" font-size="${(fs * 0.9).toFixed(0)}" fill="#1F5FA8" font-family="Geist, Arial, sans-serif">${tt}</text><text x="${(X + fs * 0.7).toFixed(1)}" y="${(y + fs * 0.9).toFixed(1)}" font-size="${(fs * 0.62).toFixed(0)}" fill="#5A6570" font-family="Geist, Arial, sans-serif">${t}</text>`; };
  const tops = wallsC.map(w => w.mt + w.ph), zw = tops.length ? Math.max(...tops) : null;
  if (zw != null) out.push(lv(zw, 'spodok väzníkov'));
  out.push(lv(y1, 'hrebeň'));
  if (wallsC.length) { const ss = [...new Set(wallsC.flatMap(w => [Math.round(w.s0), Math.round(w.s1)]))].sort((a, b) => a - b), yb = Math.max(zMin, Math.min(...wallsC.map(w => w.zb))) - fs * 2;
    for (let k = 0; k + 1 < ss.length; k++) out.push(dim([ss[k + 1], yb], [ss[k], yb], 0, fs * 0.85, '#1F5FA8'));
    if (ss.length > 2) out.push(dim([ss[ss.length - 1], yb - fs * 2.2], [ss[0], yb - fs * 2.2], 0, fs * 0.9, '#1F5FA8')); vb[3] += fs * 3; }
  return {inner: out.join(''), vb};
}

// ------------------------------------------------------------------ REZ: skrytá 3D scéna, ortografický pohľad orezaný zvislou rovinou rezu → obrázok na výkres
let OFF = null;
function offDispose() { if (OFF) { try { OFF.v3.dispose(); } catch (e) { /* nič */ } OFF.box.remove(); OFF = null; } }
/* úloha až po chvíli nečinnosti (myš, koliesko, klávesy) – ťažká práca nepreruší posúvanie výkresu hneď po načítaní */
function idleRun(f, ms) { let t = 0; const ev = ['pointermove', 'pointerdown', 'wheel', 'keydown'], arm = () => { clearTimeout(t); t = setTimeout(go, ms); }, go = () => { ev.forEach(e => removeEventListener(e, arm, true)); (window.requestIdleCallback || setTimeout)(f, {timeout: 1000}); };
  ev.forEach(e => addEventListener(e, arm, {capture: true, passive: true})); arm(); }
function offScene() {
  if (OFF && OFF.box.isConnected && OFF.R === VZ.R) return OFF; if (OFF) offDispose();
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-30000px;top:0;width:64px;height:64px;visibility:hidden'; document.body.appendChild(box);
  const keepOn = SPS.on, keepNo = SPS.nosym; SPS.on = false; SPS.nosym = true; const keepV = V3; V3 = null; view3d(box); const v3 = V3; V3 = keepV; if (keepV) window.__vzk = keepV; SPS.on = keepOn; SPS.nosym = keepNo;
  OFF = {box, v3, R: VZ.R}; return OFF;
}
// automatické spoje z 3D (pravidlá, ktoré sa učili v 3D) → body pre 2D: na kópii zoznamu, spoje zákazky sa nemenia (3. 12. používateľ: „aplikuj tú časť symbolov“)
function auto3d() { try { let A = V3 && V3.spL ? V3 : null; if (!A) A = offScene().v3; const L = A && A.spL, std = window.__vzkStd; if (!L || !std) return null;
    const keep = SPS.SP.list; SPS.SP.list = keep.slice();
    try { std.autoApply(L, std.getRules(), 'all'); return SPS.SP.list.filter(x => x.t).map(x => { const c = L.byKey[x.key]; if (!c) return null; const d = x.dp || [0, 0], X = c.X || [1, 0, 0], Y = c.Y || [0, 1, 0], K = x.t[0] === 'A' && std.center ? std.center(x.t, c, x.dp) : null;      /* kotva: skutočný stred v 3D (v poli), nie bod väzníka + posun (8. 12.: „píšeš stred poľa a nedávaš na stred poľa“) */
      return {t: x.t, x: K ? K[0] : c.at[0] + X[0] * d[0] + Y[0] * d[1], y: K ? K[1] : c.at[1] + X[1] * d[0] + Y[1] * d[1], key: x.key + (x.dp ? '|' + Math.round(d[0]) + ',' + Math.round(d[1]) : ''), kd: c.kd}; }).filter(Boolean); }      /* posun v poli (kotva A01: dp) */
    finally { SPS.SP.list = keep; } } catch (e) { console.warn('auto3d', e); return null; } }
function rezImg(z, W, H) {
  try {
    const O = offScene(), {scene, renderer} = O.v3, a = [z.a[0] / 1000, z.a[1] / 1000], b = [z.b[0] / 1000, z.b[1] / 1000], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], sg = z.flip ? -1 : 1, N = new THREE.Vector3(-u[1] * sg, u[0] * sg, 0);
    const P0 = new THREE.Vector3(a[0], a[1], 0), plane = new THREE.Plane(N.clone(), -N.dot(P0));
    const hid = []; scene.traverse(o => { if ((o.isSprite || o.isPoints) && o.visible) { o.visible = false; hid.push(o); } });
    const bb = new THREE.Box3(); scene.traverse(o => { if (o.isMesh && o.visible && o.geometry) { o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); bb.union(g); } });
    const C8 = []; [bb.min.x, bb.max.x].forEach(x => [bb.min.y, bb.max.y].forEach(y => C8.push([x, y])));
    const ss = C8.map(p => (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]), s0 = Math.max(Math.min(...ss), -1), s1 = Math.min(Math.max(...ss), L + 1), z0 = bb.min.z, z1 = bb.max.z;
    const sm = (s0 + s1) / 2, zm = (z0 + z1) / 2, hw0 = (s1 - s0) / 2 * 1.06, hh0 = (z1 - z0) / 2 * 1.12, asp = W / H, hw = Math.max(hw0, hh0 * asp), hh = hw / asp;
    const cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 0.01, 1000), c = new THREE.Vector3(a[0] + u[0] * sm, a[1] + u[1] * sm, zm);
    cam.up.set(0, 0, 1); cam.position.copy(c.clone().addScaledVector(N, -200)); cam.lookAt(c); cam.updateProjectionMatrix();
    renderer.setSize(W, H, false); renderer.clippingPlanes = [plane]; renderer.setClearColor(0xffffff, 1); renderer.render(scene, cam);
    const url = renderer.domElement.toDataURL('image/png');
    renderer.clippingPlanes = []; renderer.setClearColor(document.documentElement.classList.contains('dk') ? 0x0B0C0E : 0xEFEEEA); hid.forEach(o => { o.visible = true; });
    return url;
  } catch (e) { console.error(e); return ''; }
}

// ------------------------------------------------------------------ SVG pomôcky (mm, os y hore → v SVG dole)
const P = p => `${(+p[0]).toFixed(1)},${(-p[1]).toFixed(1)}`, poly = (Q, a) => `<polygon points="${Q.map(P).join(' ')}" ${a}/>`;
const NS = 'vector-effect="non-scaling-stroke"';
// zoom kolieskom k bodu, posun stredným tlačidlom (ľavé = výber), dvojklik kolieskom = celé
function panZoom(svg, vb0) {
  let vb = vb0.slice(); const set = () => svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' '));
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
const fitBox = (pts, pad) => { const xs = pts.map(p => p[0]), ys = pts.map(p => -p[1]), x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad; return [x0, y0, Math.max(...xs) + pad - x0, Math.max(...ys) + pad - y0]; };
// kóta: body a, b (mm), odsadenie off kolmo (+ vľavo od a→b), text v mm
function dim(a, b, off, fs, col = GREEN, txt) {
  const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]); if (L < 1) return ''; const u = [d[0] / L, d[1] / L], n = [-u[1], u[0]], A = [a[0] + n[0] * off, a[1] + n[1] * off], B = [b[0] + n[0] * off, b[1] + n[1] * off];
  const t = fs * 0.35, tk = q => `<line x1="${(q[0] - (u[0] + n[0]) * t).toFixed(1)}" y1="${(-(q[1] - (u[1] + n[1]) * t)).toFixed(1)}" x2="${(q[0] + (u[0] + n[0]) * t).toFixed(1)}" y2="${(-(q[1] + (u[1] + n[1]) * t)).toFixed(1)}" stroke="${col}" ${NS}/>`;
  let ang = Math.atan2(-u[1], u[0]) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180; const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  return `<g class="dm"><line x1="${A[0].toFixed(1)}" y1="${(-A[1]).toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${(-B[1]).toFixed(1)}" stroke="${col}" ${NS}/>${tk(A)}${tk(B)}
    <line x1="${a[0].toFixed(1)}" y1="${(-a[1]).toFixed(1)}" x2="${(A[0] + n[0] * t).toFixed(1)}" y2="${(-(A[1] + n[1] * t)).toFixed(1)}" stroke="${col}" stroke-opacity=".5" ${NS}/><line x1="${b[0].toFixed(1)}" y1="${(-b[1]).toFixed(1)}" x2="${(B[0] + n[0] * t).toFixed(1)}" y2="${(-(B[1] + n[1] * t)).toFixed(1)}" stroke="${col}" stroke-opacity=".5" ${NS}/>
    <text x="${M[0].toFixed(1)}" y="${(-M[1]).toFixed(1)}" dy="-0.3em" font-size="${fs}" fill="${col}" text-anchor="middle" transform="rotate(${ang.toFixed(2)} ${M[0].toFixed(1)} ${(-M[1]).toFixed(1)})">${esc(txt != null ? txt : fm(L))}</text></g>`;
}

// ------------------------------------------------------------------ PÔDORYS (rozmiestnenie väzníkov ako Tectum: väzníky tmavo, štítové rebríky žlto, kóty zelené)
// POREZOVÝ PLÁN STUŽENIA (používateľ 30. 11.): rezivo na stuženie je vždy 6 m; kusy sa rozložia na 6 m laty s najmenším odpadom (najlepšie zaradenie od najdlhších,
// potom výmeny dvojíc medzi latami), kusy sa číslujú podľa laty – rovnaké číslo je na výkrese stuženia, „ako lego“. Kus dlhší ako lata sa delí na rovnaké časti (nadpojiť na väzníku).
const STOCK = 6000, KERF = 4, BPC = new WeakMap();
export function bracePlan(R) {
  if (BPC.has(R)) return BPC.get(R); const parts = [];
  (R.pmr.layout.braces || []).forEach((q, qi) => { if (!q.a || !q.b || q.del) return; const k = brKind(R, q), ln = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], (q.b[2] || 0) - (q.a[2] || 0)), prof = q.w && q.h ? Math.round(Math.min(q.w, q.h)) + '×' + Math.round(Math.max(q.w, q.h)) : '–';
    const n = Math.ceil(ln / (STOCK - 10)); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, P = t => [q.a[0] + (q.b[0] - q.a[0]) * t, q.a[1] + (q.b[1] - q.a[1]) * t];
      parts.push({qi, k, prof, len: Math.ceil(ln / n / 10) * 10, a: P(a), b: P(b), sub: n > 1 ? String.fromCharCode(97 + i) : '', split: n > 1}); } });
  const bars = [], byProf = {}; parts.forEach(p => (byProf[p.prof] = byProf[p.prof] || []).push(p));
  Object.keys(byProf).sort().forEach(pf => { const L = byProf[pf].slice().sort((a, b) => b.len - a.len), B = [], rest = b => STOCK - b.it.reduce((s, x) => s + x.len + KERF, 0);
    L.forEach(p => { let best = null; B.forEach(b => { const r = rest(b) - p.len; if (r >= 0 && (!best || r < best.r)) best = {b, r}; }); if (best) best.b.it.push(p); else B.push({prof: pf, it: [p]}); });
    // zlepšenie: presun kusu z najprázdnejšej laty inam, aby sa lata uvoľnila
    for (let pass = 0; pass < 3; pass++) { B.sort((a, b) => rest(b) - rest(a)); const e = B[0]; if (!e || B.length < 2) break; const left = []; e.it.forEach(p => { const t = B.slice(1).filter(b => rest(b) - p.len >= 0).sort((a, b) => rest(a) - rest(b))[0]; if (t) t.it.push(p); else left.push(p); }); if (left.length) { e.it = left; break; } B.shift(); }
    B.forEach(b => b.it.sort((x, y) => y.len - x.len)); B.sort((a, b) => b.it[0].len - a.it[0].len); B.forEach(b => bars.push(b)); });
  let no = 0; bars.forEach((b, i) => { b.nr = i + 1; b.it.forEach(p => { p.no = ++no; }); b.waste = STOCK - b.it.reduce((s, x) => s + x.len, 0) - KERF * Math.max(0, b.it.length - 1); });
  const res = {parts, bars, stock: STOCK, kerf: KERF}; BPC.set(R, res); return res;
}
function planBuild(opt = {}) {
  const R = VZ.R, pts = [], out = [], SEL = opt.out ? null : VZ.sel;
  const WSa = R.pmr.layout.walls || [], CHM = chimneysOf(WSa);      // komín = murivo (tehla), nie drevo (používateľ 30. 11.)
  WSa.forEach((w, wi) => { if (!w.poly) return; const ch = CHM.has(wi); out.push(poly(w.poly, ch ? `fill="url(#pl-ch)" stroke="#5B2E1E" stroke-width="${opt.out ? 1.1 : 1}" ${NS}` : opt.out ? `fill="url(#pl-mur)" stroke="#1F2328" stroke-width="1.1" ${NS}` : `fill="url(#pl-mur)" stroke="#59616A" stroke-width="0.9" ${NS}`)); w.poly.forEach(p => pts.push(p)); });
  // pomúrnice (ako v 3D): pás šírky pl v strede steny
  platesOf(R).forEach(p => { if (CHM.has(p.i)) return; p.pieces.forEach(q => { out.push(poly(q.quad, `fill="#EAD9AE" stroke="#6B5A3A" stroke-width="0.7" ${NS}`)); if (p.n2 > 1) out.push(poly([[(q.quad[0][0] + q.quad[1][0]) / 2, (q.quad[0][1] + q.quad[1][1]) / 2], [(q.quad[2][0] + q.quad[3][0]) / 2, (q.quad[2][1] + q.quad[3][1]) / 2]], `fill="none" stroke="#6B5A3A" stroke-width="0.7" ${NS}`)); }); const [q0, q1, q2, q3] = p.quad, L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1;      /* pôdorys: pomúrnica aj s úpravami (dĺžka, styky) */
    p.cuts.forEach(([d, d1]) => { if (d1 - d > 1 || d <= 0 || d >= L) return; const u = [(p.B[0] - p.A[0]) / L, (p.B[1] - p.A[1]) / L], m = [p.A[0] + u[0] * d, p.A[1] + u[1] * d]; out.push(poly([[m[0] - u[1] * p.hw, m[1] + u[0] * p.hw], [m[0] + u[1] * p.hw, m[1] - u[0] * p.hw]], `fill="none" stroke="#3A2A12" stroke-width="1.4" ${NS}`)); }); });
  const items = R.sol.map(S => ({S, pl: planOf(S), T: R.types.find(t => t.mark === S.tm)})).filter(x => x.pl && x.pl.out && x.pl.out.length > 2);
  items.forEach(x => x.pl.out.forEach(p => pts.push(p)));
  if (!pts.length) return null;
  const vb = fitBox(pts, opt.fs ? opt.fs * 7 : 1600), fs = opt.fs || Math.max(120, Math.min(260, Math.max(vb[2], vb[3]) / 90));
  out.unshift(`<defs><pattern id="pl-ch" width="${fs * 0.4}" height="${fs * 0.4}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${fs * 0.4}" height="${fs * 0.4}" fill="#F3E2DA"/><line x1="0" y1="0" x2="0" y2="${fs * 0.4}" stroke="#A4482C" stroke-width="${fs * 0.05}"/></pattern></defs>`);
  out.unshift(`<defs><pattern id="pl-mur" width="${fs * 0.45}" height="${fs * 0.45}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${fs * 0.45}" height="${fs * 0.45}" fill="#ECEDEF"/><line x1="0" y1="0" x2="0" y2="${fs * 0.45}" stroke="#8A9097" stroke-width="${fs * 0.03}"/></pattern></defs>`);
  items.forEach(({S, pl, T}) => { const on = SEL === S.tm, lie = !!S.lie;
    if (lie && pl.mem) pl.mem.forEach(q => out.push(poly(q, `fill="${on ? '#BFD5EE' : '#F2D45C'}" stroke="${on ? BLUE : '#6B5A1E'}" stroke-width="${on ? 1.4 : 0.7}" ${NS}`)));
    out.push(`<g class="tr" data-mk="${esc(S.tm)}">${poly(pl.out, `fill="${lie ? 'none' : on ? '#BFD5EE' : T && T.brace ? '#DDE6D2' : WOOD_L}" fill-opacity="${lie ? 0 : 0.95}" stroke="${on ? BLUE : '#5A4630'}" stroke-width="${on ? 1.8 : 0.9}" stroke-linejoin="round" ${NS}`)}</g>`); });
  // ZAVETRENIE (používateľ 30. 11.: „chýbajú vyznačené zavetrenia“): os latí farbou podľa druhu, ako v 3D (len zapnuté vrstvy)
  const BRU = {}; (opt.nobr ? [] : R.pmr.layout.braces || []).forEach(q => { if (!q.a || !q.b || q.del) return; const k = brKind(R, q), K = BR_KINDS.find(x => x.k === k); if (!K || VZ.brOn[k] === false && !opt.out) return; const u = BRU[k] = BRU[k] || {n: 0, L: 0, pr: {}, pc: {}}, ln = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], (q.b[2] || 0) - (q.a[2] || 0)), lk = Math.ceil(ln / 10) * 10; u.n++; u.L += ln; u.pc[lk] = (u.pc[lk] || 0) + 1; if (q.w && q.h) { const pk = Math.round(Math.min(q.w, q.h)) + '×' + Math.round(Math.max(q.w, q.h)); u.pr[pk] = 1; }
    out.push(`<line x1="${q.a[0].toFixed(1)}" y1="${(-q.a[1]).toFixed(1)}" x2="${q.b[0].toFixed(1)}" y2="${(-q.b[1]).toFixed(1)}" stroke="${K.css}" stroke-width="${opt.out ? (opt.nosp ? 2.4 : 1.6) : 2.2}" stroke-linecap="round" ${k === 'sp' ? '' : 'stroke-dasharray="7 3"'} ${NS}/>`);
  });
  // ZNAČKY VÄZNÍKOV (používateľ 30. 11.: bubliny sa nepáčia, zakrývali čiapku): čisté písmo so svetlým lemom pozdĺž osi; krátke väzníky dostanú miesto ako prvé,
  // ak sa nezmestí na os, posunie sa vedľa nej; každý väzník má svoje označenie
  if (!opt.out) { const LB = [], hit = r => LB.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]), lenOf = x => { const t = x.pl.out.map(p => p[0] * x.S.u[0] + p[1] * x.S.u[1]); return Math.max(...t) - Math.min(...t); };
    items.map((x, i) => i).sort((a, b) => lenOf(items[a]) - lenOf(items[b])).forEach(ix => { const {S, pl} = items[ix], on = SEL === S.tm, c0 = [pl.out.reduce((a, p) => a + p[0], 0) / pl.out.length, pl.out.reduce((a, p) => a + p[1], 0) / pl.out.length];
      const t = pl.out.map(p => (p[0] - c0[0]) * S.u[0] + (p[1] - c0[1]) * S.u[1]), t0 = Math.min(...t), t1 = Math.max(...t), fz = fs * 0.78, h = fz * 1.05, w = String(S.tm).length * fz * 0.66 + fz * 0.3, nrm = [-S.u[1], S.u[0]];
      let ang = Math.atan2(-S.u[1], S.u[0]) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang <= -90) ang += 180; const ca = Math.abs(Math.cos(ang * Math.PI / 180)), sa = Math.abs(Math.sin(ang * Math.PI / 180)), ex = (w * ca + h * sa) / 2, ey = (w * sa + h * ca) / 2;
      let c = null; for (const off of [0, 1, -1, 2, -2]) { for (const f of [0.5, 0.38, 0.62, 0.26, 0.74, 0.15, 0.85]) { const k = t0 + (t1 - t0) * f, q = [c0[0] + S.u[0] * k + nrm[0] * off * h * 0.95, c0[1] + S.u[1] * k + nrm[1] * off * h * 0.95], r = [q[0] - ex, q[1] - ey, q[0] + ex, q[1] + ey]; if (!hit(r)) { c = q; LB.push(r); break; } } if (c) break; }
      if (!c) c = c0; const X = c[0].toFixed(1), Y = (-c[1]).toFixed(1);
      out.push(`<text pointer-events="none" x="${X}" y="${Y}" transform="rotate(${ang.toFixed(2)} ${X} ${Y})" font-size="${fz.toFixed(0)}" font-weight="650" letter-spacing="0.02em" fill="${on ? BLUE : '#1F2328'}" stroke="#FFFFFF" stroke-width="${(fz * 0.32).toFixed(0)}" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" dominant-baseline="central">${esc(S.tm)}</text>`); }); }
  // KÓTOVANIE (používateľ 30. 11.: „kótovanie je katastrofálne“) – ako na výkrese krovu: pri každej obvodovej pomúrnici reťaz rozostupov väzníkov
  // (miesta uloženia na pomúrnici, osi), zvonka za presahom; navrchu celkové rozmery muriva v oboch smeroch. Jedna veľkosť písma, malé úseky striedavo pod čiarou.
  { const INK = opt.out ? '#1F2328' : '#2B3138', fz = fs * 0.72, wpts = (R.pmr.layout.walls || []).flatMap(w => w.poly || []);
    const hull = (() => { const P = wpts.map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (P.length < 3) return P; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
      P.forEach(p => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); P.slice().reverse().forEach(p => { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }); return lo.slice(0, -1).concat(up.slice(0, -1)); })();
    const dSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
    const onHull = p => hull.length > 2 && hull.some((a, k) => dSeg(p, a, hull[(k + 1) % hull.length]) < 450), cen = wpts.length ? [wpts.reduce((a, p) => a + p[0], 0) / wpts.length, wpts.reduce((a, p) => a + p[1], 0) / wpts.length] : [0, 0];
    const allOut = items.flatMap(x => x.pl.out), Cn = contacts(R);
    const chain = (P0, u, n, ss, off, big) => { let st = 0, prevSmall = false; for (let k = 0; k + 1 < ss.length; k++) { const a = ss[k], b = ss[k + 1], L = b - a, tw = String(fm(L)).length * fz * 0.6 + fz * 0.5, small = L < tw;
        const A = [P0[0] + u[0] * a + n[0] * off, P0[1] + u[1] * a + n[1] * off], B = [P0[0] + u[0] * b + n[0] * off, P0[1] + u[1] * b + n[1] * off], E1 = [P0[0] + u[0] * a, P0[1] + u[1] * a], E2 = [P0[0] + u[0] * b, P0[1] + u[1] * b];
        const tk = q => { const t = fz * 0.32; return `<line x1="${(q[0] - (u[0] + n[0]) * t).toFixed(1)}" y1="${(-(q[1] - (u[1] + n[1]) * t)).toFixed(1)}" x2="${(q[0] + (u[0] + n[0]) * t).toFixed(1)}" y2="${(-(q[1] + (u[1] + n[1]) * t)).toFixed(1)}" stroke="${INK}" stroke-width="1.1" ${NS}/>`; };
        let ang = Math.atan2(-u[1], u[0]) * 180 / Math.PI, flip = false; if (ang > 90) { ang -= 180; flip = true; } if (ang <= -90) { ang += 180; flip = true; }
        st = small ? (prevSmall ? st + 1 : 1) : 0; prevSmall = small; const side = small && st % 2 === 0 ? -1 : 1, lift = (side > 0 ? 0.42 : -1.15) * fz, M = [(A[0] + B[0]) / 2 + n[0] * lift * (flip ? -1 : 1) * 0 , (A[1] + B[1]) / 2], Mx = (A[0] + B[0]) / 2, My = (A[1] + B[1]) / 2;
        out.push(`<g class="dm"><line x1="${A[0].toFixed(1)}" y1="${(-A[1]).toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${(-B[1]).toFixed(1)}" stroke="${INK}" stroke-width="0.8" ${NS}/>${k === 0 ? tk(A) : ''}${tk(B)}${k === 0 ? `<line x1="${E1[0].toFixed(1)}" y1="${(-E1[1]).toFixed(1)}" x2="${(A[0] + n[0] * fz * 0.4).toFixed(1)}" y2="${(-(A[1] + n[1] * fz * 0.4)).toFixed(1)}" stroke="${INK}" stroke-opacity=".35" stroke-width="0.6" ${NS}/>` : ''}<line x1="${E2[0].toFixed(1)}" y1="${(-E2[1]).toFixed(1)}" x2="${(B[0] + n[0] * fz * 0.4).toFixed(1)}" y2="${(-(B[1] + n[1] * fz * 0.4)).toFixed(1)}" stroke="${INK}" stroke-opacity=".35" stroke-width="0.6" ${NS}/>
          <text x="${Mx.toFixed(1)}" y="${(-My).toFixed(1)}" transform="rotate(${ang.toFixed(2)} ${Mx.toFixed(1)} ${(-My).toFixed(1)}) translate(0 ${(side > 0 ? -0.38 : 1.05) * fz * ((flip ? -1 : 1) * (n[0] * Math.sin(ang * Math.PI / 180) + n[1] * Math.cos(ang * Math.PI / 180)) >= 0 ? 1 : 1)})" font-size="${(big ? fz * 1.08 : fz).toFixed(0)}" font-weight="${big ? 650 : 500}" fill="${INK}" text-anchor="middle">${fm(L)}</text></g>`); void M; } };
    // 1) rozostupy väzníkov pri každej obvodovej pomúrnici
    platesOf(R).forEach(pp => { const D = [pp.B[0] - pp.A[0], pp.B[1] - pp.A[1]], Lp = Math.hypot(D[0], D[1]); if (Lp < 600) return; const u = [D[0] / Lp, D[1] / Lp]; let n = [-u[1], u[0]];
      const mid = [(pp.A[0] + pp.B[0]) / 2, (pp.A[1] + pp.B[1]) / 2]; if (!onHull(mid)) return; if ((mid[0] - cen[0]) * n[0] + (mid[1] - cen[1]) * n[1] < 0) n = [-n[0], -n[1]];      // von z budovy
      const ss = [...new Set(Cn.filter(c => c.kd === 'ul' && +c.key.split(':')[2] === pp.i).map(c => Math.round((c.at[0] - pp.A[0]) * u[0] + (c.at[1] - pp.A[1]) * u[1])))].filter(v => v > -5 && v < Lp + 5).sort((a, b) => a - b).filter((v, k, A) => !k || v - A[k - 1] > 40);
      if (ss.length < 2) return; const pts2 = [0].concat(ss, [Math.round(Lp)]).filter((v, k, A) => !k || v - A[k - 1] > 40);
      const reach = Math.max(0, ...allOut.map(p => (p[0] - mid[0]) * n[0] + (p[1] - mid[1]) * n[1]).filter(v => v < 3000)); chain(pp.A, u, n, pts2, reach + fz * 2.2, false); });
    // 2) celkové rozmery muriva (vodorovne dole, zvisle vpravo)
    if (wpts.length) { const xs = wpts.map(p => p[0]), ys = wpts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), ax = allOut.map(p => p[0]), ay = allOut.map(p => p[1]);
      const yb = Math.min(y0, ...ay), xr = Math.max(x1, ...ax); chain([x0, y0], [1, 0], [0, -1], [0, x1 - x0], (y0 - yb) + fz * 5, true); chain([x1, y0], [0, 1], [1, 0], [0, y1 - y0], (xr - x1) + fz * 5, true); } }
  if (opt.nosp) { const BP = bracePlan(R); BP.parts.forEach(p => { const K = BR_KINDS.find(x => x.k === p.k) || {css: '#333'}, mx = (p.a[0] + p.b[0]) / 2, my = -(p.a[1] + p.b[1]) / 2, r = fs * 0.62; let an = Math.atan2(-(p.b[1] - p.a[1]), p.b[0] - p.a[0]) * 180 / Math.PI; if (an > 90) an -= 180; if (an < -90) an += 180;
      if (p.split && p.sub !== 'a') { const j = p.a; out.push(`<line x1="${(j[0]).toFixed(1)}" y1="${(-j[1]).toFixed(1)}" x2="${(j[0]).toFixed(1)}" y2="${(-j[1]).toFixed(1)}" stroke="#1F2328" stroke-width="7" stroke-linecap="round" ${NS}/>`); }
      out.push(`<g transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${an.toFixed(1)})"><rect x="${(-r * 1.25).toFixed(1)}" y="${(-r * 0.82).toFixed(1)}" width="${(r * 2.5).toFixed(1)}" height="${(r * 1.64).toFixed(1)}" rx="${(r * 0.3).toFixed(1)}" fill="#fff" stroke="${K.css}" stroke-width="1.2" ${NS}/><text y="${(r * 0.36).toFixed(1)}" font-size="${(r * 1.05).toFixed(0)}" text-anchor="middle" font-weight="700" fill="#1F2328">${p.no}</text></g>`); }); }
  const SPP = opt.nosp ? {svg: '', used: {}} : spPlanSvg(R, fs, opt.out ? 2.6 : 1); out.push(SPP.svg);
  // rezy: čiara rezu s písmenami a šípkami smeru pohľadu
  spRezy().forEach(z => { const d = [z.b[0] - z.a[0], z.b[1] - z.a[1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], n = [-u[1] * (z.flip ? -1 : 1), u[0] * (z.flip ? -1 : 1)], ext = fs * 1.2;
    const A = [z.a[0] - u[0] * ext, z.a[1] - u[1] * ext], B = [z.b[0] + u[0] * ext, z.b[1] + u[1] * ext], P2 = q => `${q[0].toFixed(1)},${(-q[1]).toFixed(1)}`;
    out.push(`<g class="rez"><polyline points="${P2(A)} ${P2(B)}" fill="none" stroke="#C0392B" stroke-width="1.6" stroke-dasharray="14 4 2 4" ${NS}/>${[A, B].map(q => { const t = [q[0] + n[0] * fs * 1.1, q[1] + n[1] * fs * 1.1]; return `<polyline points="${P2(q)} ${P2(t)}" fill="none" stroke="#C0392B" stroke-width="2.4" ${NS}/><polygon points="${P2(t)} ${P2([t[0] - n[0] * fs * 0.45 + u[0] * fs * 0.25, t[1] - n[1] * fs * 0.45 + u[1] * fs * 0.25])} ${P2([t[0] - n[0] * fs * 0.45 - u[0] * fs * 0.25, t[1] - n[1] * fs * 0.45 - u[1] * fs * 0.25])}" fill="#C0392B"/><text x="${(q[0] - u[0] * fs * 0.2 * (q === A ? 1 : -1) - n[0] * fs * 0.7).toFixed(1)}" y="${(-(q[1] - u[1] * fs * 0.2 * (q === A ? 1 : -1) - n[1] * fs * 0.7)).toFixed(1)}" font-size="${(fs * 1.1).toFixed(0)}" font-weight="700" fill="#C0392B" text-anchor="middle" dominant-baseline="central" font-family="Geist, Arial, sans-serif">${esc(z.n)}</text>`; }).join('')}</g>`); });
  return {inner: out.join(''), vb, used: SPP.used, fs, items, br: BRU};
}
const PLK = [['2d', 'Spoje (DXF)'], ['det', 'Detaily'], ['stuz', 'Stuženie'], ['all', 'Celý krov']];
// 2D z DXF (3. 12.): pôdorys priamo z výkresu, symboly navrhnuté a upraviteľné – bez 3D (plan2d.js, načíta sa až keď treba)
const planK = () => VZ.planK || LS('lnsm_vzk_pk') || (VZ.pd ? '2d' : 'all');
let P2H = null;      /* posledný vykreslený 2D – ostane viditeľný, kým nie je hotový nový */
function plan2dOpen(box, seg) { const h = document.createElement('div'); h.className = 'p2-host'; if (P2H && !box.contains(P2H)) box.replaceChildren(P2H);      /* vykreslí sa bokom a vymení naraz – bez prázdneho prebliknutia */
  const nav = seg ? `<nav class="pl-seg">${PLK.map(([a, n]) => `<button data-pk="${a}" class="${a === '2d' ? 'on' : ''}">${n}</button>`).join('')}</nav>` : '';
  P2D.then(m => m.plan2dView(h, {zk: VZ.zk, panZoom, dxf: VZ.R ? VZ.pd : null, ro: !!VZ.R && !VZ.work, auto3d: null      /* 11. 12. používateľ: „3D zabudni – symboly len podľa 2D pravidiel“ (auto3d ostáva v kóde) */, loading: !!(VZ.R && VZ.R.stub && VZ.bg)})).then(() => { if (!box.isConnected) return; box.replaceChildren(h); P2H = h; if (nav) box.insertAdjacentHTML('beforeend', nav); box.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { VZ.planK = b.dataset.pk; LSset('lnsm_vzk_pk', VZ.planK); planView(box); }); box.querySelectorAll('.pl-seg').forEach(x => ['pointerdown', 'wheel'].forEach(t => x.addEventListener(t, ev => ev.stopPropagation(), {passive: true}))); if (h._fit) h._fit(); });
}
function planView(box) {
  if (!V3D_ON) { plan2dOpen(box, false); return; }      /* len pôdorys z DXF */
  if (VZ.pd) { plan2dOpen(box, false); return; }      /* 4. 12.: 2D je vždy pôdorys z DXF (staré pôdorysy z modelu – Detaily, Stuženie, Celý krov – skryté, kód ostáva) */
  if (planK() === '2d') { plan2dOpen(box, true); return; }
  const k = planK(), PB = planBuild(k === 'det' ? {nobr: true} : k === 'stuz' ? {nosp: true} : {}); if (!PB) { box.innerHTML = '<div class="vzk-empty">Pôdorys je prázdny.</div>'; return; } const vb = PB.vb;
  const Lb = spLib2(), U = PB.used || {}, K = Object.keys(U).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})), BK = Object.keys(PB.br || {});
  const prN = q => { const p = Lb.pr[q.pr] || {}; return q.n + '× ' + String(p.sk || q.pr).replace(/\s*\(.*?\)\s*/g, ' ').trim(); };
  const sp = K.length ? `<section><h4>Spoje <span>${K.reduce((a, t) => a + U[t], 0)} ks</span></h4>${K.map(t => { const ty = Lb.ty[t]; return `<div class="pr"><i>${symIcoT(ty, 22)}</i><b>${esc(t)}</b><em>${U[t]}×</em><small>${esc(ty ? ty.it.map(prN).join(' · ') : '')}</small></div>`; }).join('')}</section>` : '';
  const br = BK.length ? (() => { let pcs = 0; try { pcs = bracePlan(VZ.R).bars ? bracePlan(VZ.R).bars.length : 0; } catch (e) { /* nič */ } return `<section><h4>Stuženie <span>${BK.reduce((a, b) => a + PB.br[b].n, 0)} ks</span></h4>${BK.map(b => { const Kd = BR_KINDS.find(x => x.k === b) || {css: '#999', n: b}, u = PB.br[b]; return `<div class="pb"><i style="background:${Kd.css}"></i><b>${esc(({sp: 'Spodný pás', dg: 'Diagonály', pd: 'Pozdĺžne – diagonály', hp: 'Pozdĺžne – horný pás'})[b] || Kd.n)}</b><em>${u.n}×</em><small>${(u.L / 1000).toLocaleString('sk-SK', {maximumFractionDigits: 1})} m${Object.keys(u.pr).length ? ' · ' + Object.keys(u.pr).join(', ') : ''}</small></div>`; }).join('')}${pcs ? `<p>Rezivo 6 m: <b>${pcs} ks</b></p>` : ''}</section>`; })() : '';
  box.innerHTML = `<svg class="vzk-svg paper" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" text-rendering="geometricPrecision">${PB.inner}</svg>${sp || br ? `<aside class="pl-side">${k === 'stuz' ? br : sp + br}</aside>` : ''}<nav class="pl-seg">${PLK.map(([a, n]) => `<button data-pk="${a}" class="${k === a ? 'on' : ''}">${n}</button>`).join('')}</nav>`;
  const svg = box.querySelector('svg'); panZoom(svg, vb);
  svg.addEventListener('click', ev => { const g = ev.target.closest('[data-mk]'); select(g ? g.dataset.mk : null, true); });
  box.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { VZ.planK = b.dataset.pk; LSset('lnsm_vzk_pk', VZ.planK); planView(box); });
  box.querySelectorAll('.pl-side,.pl-seg').forEach(x => ['pointerdown', 'wheel'].forEach(t => x.addEventListener(t, ev => ev.stopPropagation(), {passive: true})));
}

// ------------------------------------------------------------------ VÄZNÍK (prúty ako na výrobnom výkrese: obrys, označenia, dosky, úkosy, dĺžky)
function trussView(box) {
  const R = VZ.R, T = R.types.find(t => t.mark === VZ.sel) || R.types[0]; if (!T) return;
  const DK = false, PAL = DK ? {wood: '#2A251E', woodS: '#C2A06A', ink: '#ECEDEF', bg: '#15171A', tag: '#1D1F23', tagS: '#8A7350', plate: '#4B525B', plateS: '#A9B2BC', dim: '#6FA3D8', red: '#E9604E', ora: '#E0A33A'} : {wood: '#F1E3C2', woodS: '#7A6440', ink: '#1F2328', bg: '#FFFFFF', tag: '#FFFFFF', tagS: '#7A6440', plate: '#D3D9DE', plateS: '#5A6570', dim: BLUE, red: RED, ora: ORANGE};
  const C = R.chk[T.mark], M = T.mem.filter(x => !x.ply), pts = M.flatMap(x => x.dim.out); if (!pts.length) { box.innerHTML = '<div class="vzk-empty">Väzník nemá prúty.</div>'; return; }
  const vb0 = fitBox(pts, 600), fs = Math.max(40, Math.min(150, Math.max(vb0[2], vb0[3]) / 55)), out = [];
  out.push(`<defs><pattern id="vzk-h" width="${fs * 0.35}" height="${fs * 0.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${fs * 0.35}" stroke="${PAL.red}" stroke-width="${fs * 0.05}"/></pattern><pattern id="vzk-sc" width="${fs * 0.5}" height="${fs * 0.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${fs * 0.5}M0 0H${fs * 0.5}" stroke="${PAL.ora}" stroke-width="${fs * 0.05}"/></pattern></defs>`);
  M.forEach(x => { out.push(poly(x.dim.out, `fill="${PAL.wood}" stroke="${PAL.woodS}" stroke-width="1" stroke-linejoin="round" ${NS}`)); });
  // úkos (rez šikmo cez hrúbku): šrafovaná plôška pri konci prúta + uhol
  // prút na hranu: plôška šikmej steny (priemet); prút naplocho (rebrík): klin medzi šikmým koncom a kolmým rezom
  const H = (x, k) => { const D = x.dim; if (!x.flat) return (D.bev[k] || {}).P; const E = D.out, d = D.d, sOf = p => p[0] * d[0] + p[1] * d[1], mid = (D.s0 + D.s1) / 2; let best = null;
    E.forEach((a, i) => { const b = E[(i + 1) % E.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 3) return; const c = Math.abs((b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1]) / l; if (c < 0.005 || c > 0.995) return;
      const end = (sOf(a) + sOf(b)) / 2 < mid ? 0 : 1; if (end !== x.ukos[k].end || best) return; const [pi, po] = Math.abs(sOf(a) - mid) < Math.abs(sOf(b) - mid) ? [a, b] : [b, a], ds = sOf(po) - sOf(pi);
      best = [pi, po, [po[0] - d[0] * ds, po[1] - d[1] * ds]]; }); return best; };
  // popisy úkosov bez prekrývania: nad / pod / vedľa koncom, inak len šrafa (uhol je v tabuľke)
  const busy = M.map(x => { const Hh = x.dim.out, c = [Hh.reduce((a, p) => a + p[0], 0) / Hh.length, Hh.reduce((a, p) => a + p[1], 0) / Hh.length]; return [c[0] - fs * 0.8, c[1] - fs * 0.6, c[0] + fs * 0.8, c[1] + fs * 0.6]; });
  const free = r => !busy.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
  M.forEach(x => x.ukos.forEach((b, k) => { const Q = H(x, k); if (!Q) return; out.push(poly(Q, `fill="url(#vzk-h)" stroke="${PAL.red}" stroke-width="0.8" ${NS}`)); const c = [Q.reduce((a, p) => a + p[0], 0) / Q.length, Q.reduce((a, p) => a + p[1], 0) / Q.length];
    const t = 'úkos ' + fm(b.ang, 1) + '°', w = t.length * fs * 0.62 * 0.55, h = fs * 0.62;
    for (const [dx, dy] of [[0, 1.1], [0, -1.5], [1, 0], [-1, 0], [0, 2.2], [0, -2.6]]) { const Y = c[1] + dy * fs, X2 = c[0] + dx * (w / 2 + fs * 0.4), r2 = [X2 - w / 2, Y - h * 0.2, X2 + w / 2, Y + h];
      if (!free(r2)) continue; busy.push(r2);
      out.push(`<text x="${X2.toFixed(1)}" y="${(-Y).toFixed(1)}" font-size="${h.toFixed(0)}" fill="${PAL.red}" text-anchor="middle" stroke="${PAL.bg}" stroke-width="${(fs * 0.16).toFixed(0)}" paint-order="stroke">${t}</text>`); break; } }));
  // styčníkové dosky
  T.plates.forEach(p => { const a = p.a * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [p.at[0] + s * p.l / 2 * u[0] + t * p.w / 2 * v[0], p.at[1] + s * p.l / 2 * u[1] + t * p.w / 2 * v[1]]);
    out.push(`<g class="pl">${poly(Q, `fill="${PAL.plate}" fill-opacity=".9" stroke="${PAL.plateS}" stroke-width="0.8" ${NS}`)}<title>${esc(p.gauge + ' ' + p.type + ' (' + fm(p.w) + ' × ' + fm(p.l) + ')')}</title></g>`); });
  // rez na stavbe (Pamir SiteCut): prút ide z výroby v celku, oblasť sa vyreže na stavbe – oranžový čiarkovaný obrys, krížová šrafa, popis
  const SC = (T.F.site || []).map(Q => { const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]); return {Q, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys)}; });
  SC.forEach(c => { out.push(poly(c.Q, `fill="url(#vzk-sc)" stroke="${PAL.ora}" stroke-width="1.4" stroke-dasharray="6 3" ${NS}`));
    const t = 'rez na stavbe ' + fm(c.x1 - c.x0), X = (c.x0 + c.x1) / 2, Y = c.y0 - fs * 1.3, r2 = [X - t.length * fs * 0.3, Y - fs * 0.2, X + t.length * fs * 0.3, Y + fs * 0.8]; busy.push(r2);
    out.push(`<text x="${X.toFixed(1)}" y="${(-Y).toFixed(1)}" font-size="${(fs * 0.8).toFixed(0)}" fill="${PAL.ora}" font-weight="600" text-anchor="middle" stroke="${PAL.bg}" stroke-width="${(fs * 0.16).toFixed(0)}" paint-order="stroke">${t}</text>`); });
  // označenia prútov (O1, U1, 1, 2…): pásy v obdĺžniku, diagonály v krúžku – ako na výrobnom výkrese; menšie, aby neprekrývali dosky
  M.forEach(x => { const H = x.dim.out, c = [H.reduce((a, p) => a + p[0], 0) / H.length, H.reduce((a, p) => a + p[1], 0) / H.length], t = String(x.label || ''), chord = /^[A-Z]/.test(t), h = fs * 1.3, w = Math.max(h, t.length * fs * 0.72 + fs * 0.6);
    out.push(`<g class="lb">${chord ? `<rect x="${(c[0] - w / 2).toFixed(1)}" y="${(-c[1] - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h * 0.22).toFixed(1)}"` : `<circle cx="${c[0].toFixed(1)}" cy="${(-c[1]).toFixed(1)}" r="${(Math.max(h, w) / 2).toFixed(1)}"`} fill="${PAL.tag}" stroke="${PAL.tagS}" stroke-width="1" ${NS}/><text x="${c[0].toFixed(1)}" y="${(-c[1]).toFixed(1)}" font-size="${(fs * 0.86).toFixed(0)}" font-weight="600" fill="${PAL.ink}" text-anchor="middle" dominant-baseline="central" font-family="Geist, Arial, sans-serif">${esc(t)}</text></g>`); });
  // celkové rozmery
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  out.push(dim([x1, y0], [x0, y0], fs * 3, fs, PAL.dim)); out.push(dim([x0, y0], [x0, y1], fs * 3, fs, PAL.dim));
  const vb = [vb0[0] - fs * 4, vb0[1] - fs * 2, vb0[2] + fs * 6, vb0[3] + fs * 6];
  const cut = {}; (C.cut || []).forEach(c => { cut[c.label] = c; });
  const groups = []; M.forEach(x => { let g = groups.find(q => q.label === x.label); if (!g) groups.push(g = {label: x.label, kind: x.kind, b: x.b, h: x.h, grade: x.grade, L: [], LC: [], bev: [], ang: [], n: 0}); g.n++; g.L.push(Math.round(x.dim.len)); if (x.dim.lenC != null) g.LC.push(Math.round(x.dim.lenC)); x.ukos.forEach(b => g.bev.push(b.ang)); x.rez.forEach(a => g.ang.push(a.ang)); });
  const ord = l => { const m = /^([A-Z]*)(\d*)/.exec(l); return (m[1] === 'O' ? 0 : m[1] === 'U' ? 1 : m[1] ? 3 : 2) * 1000 + (+m[2] || 0); };
  groups.sort((a, b) => ord(a.label) - ord(b.label));
  const uniq = A => [...new Set(A)];
  const rows = groups.map(g => { const c = cut[g.label]; return `<tr class="${c ? (c.ok ? '' : 'bad') : ''}"><td><b>${esc(g.label)}</b></td><td>${esc(g.kind || '')}</td><td>${g.b || '–'} × ${g.h || '–'}</td><td class="r">${g.n * (T.S && T.S.ply || 1)}</td><td class="r">${uniq(g.L).map(v => fm(v)).join(' / ')}</td><td class="r">${uniq(g.LC).map(v => fm(v)).join(' / ') || '–'}</td>
    <td class="ang">${uniq(g.ang).sort((a, b) => a - b).map(a => fm(a, 1) + '°').join(', ')}</td><td class="uk">${uniq(g.bev).map(a => fm(a, 1) + '°').join(', ')}</td><td class="r">${c && c.pdf ? fmL(c.pdf.len) + (c.pdf.lenC ? ' / ' + fmL(c.pdf.lenC) : '') : '–'}</td><td class="st ${c ? (c.ok ? 'ok' : 'bad') : ''}">${c ? (c.ok ? '✓' : '✗') : ''}</td></tr>`; }).join('');
  const pl = {}; T.plates.forEach(p => { const k = p.gauge + ' ' + p.type + ' (' + fm(p.w) + '×' + fm(p.l) + ')'; pl[k] = (pl[k] || 0) + 2; });
  const src = T.MX ? 'mená prútov z MXF' : M.some(x => x.byPdf) ? 'mená prútov podľa pořezovej schémy' : 'mená prútov odhadom (bez MXF a výrobného výkresu)';
  box.innerHTML = `<div class="vzk-tr"><div class="vzk-trd"><svg class="vzk-svg paper" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision">${out.join('')}</svg>
      <div class="vzk-vv"><button data-vv="one">Výrobný výkres ${esc(T.mark)}</button><button data-vv="all">Všetky typy + rezací zoznam</button><button data-vv="dxf">DXF</button></div><div class="vzk-hint">${esc(T.mark)} · ${T.count} ks · dĺžka ${fm(x1 - x0)} · výška ${fm(y1 - y0)} mm · ${esc(src)} · úkos = šrafovaný koniec (rez šikmo cez hrúbku prúta)${SC.length ? ' · <b style="color:' + ORANGE + '">rez na stavbe</b> = prút ide z výroby v celku, oranžová oblasť sa vyreže až na stavbe (' + SC.map(c => fm(c.x1 - c.x0) + ' mm od ' + fm(c.x0)).join(', ') + ')' : ''}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Prút</th><th>Druh</th><th>Prierez</th><th class="r">ks/väz.</th><th class="r">Celková</th><th class="r">Stredová</th><th>Uhly rezov</th><th>Úkos</th><th class="r">Výrobný výkres</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Styčníkové dosky (obojstranne)</th><th class="r">ks/väz.</th></tr></thead><tbody>${Object.entries(pl).map(([k, n]) => `<tr><td>${esc(k)}</td><td class="r">${n}</td></tr>`).join('') || '<tr><td colspan="2">–</td></tr>'}</tbody></table></div></div>`;
  const info = () => ({zk: VZ.zk, title: [R.meta.TextValue0, R.meta.TextValue1].filter(Boolean).join(' · '), date: new Date().toLocaleDateString('sk-SK'), by: (() => { try { const m = parent && parent.AUTH && parent.AUTH.me; return m ? (m.name || m.login || '') : ''; } catch (e) { return ''; } })()});
  box.querySelectorAll('[data-vv]').forEach(b => b.onclick = () => { const k = b.dataset.vv; if (k === 'dxf') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dxfOut(R)], {type: 'application/dxf'})); a.download = VZ.zk + '_vazniky.dxf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return; } printSheets(R, k === 'one' ? [T.mark] : null, info()); });
  panZoom(box.querySelector('svg'), vb);
}

// ------------------------------------------------------------------ KONTROLA proti výrobným podkladom
// ------------------------------------------------------------------ REPORT: A4 list s kartami nad modelom (Väzník · Výpis · Výstupy · Kontrola)
function repClose() { VZ.rep = null; const ov = HOST && HOST.querySelector('.rp-ov'); if (ov) ov.remove(); offDispose(); const b = HOST && HOST.querySelector('#ws-rep'); if (b) b.classList.remove('on'); }
function repOpen(k) { const R = VZ.R, main = HOST && HOST.querySelector('.ws-main'); if (!R || !main) return; VZ.rep = k; VZ.lastRep = k; if (k !== 'out') offDispose();
  let ov = main.querySelector('.rp-ov'); if (!ov) { ov = document.createElement('div'); ov.className = 'rp-ov'; main.appendChild(ov); ['pointerdown', 'wheel', 'keydown'].forEach(t => ov.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); ov.addEventListener('click', ev => { if (ev.target === ov) repClose(); }); }
  if (k === 'truss' && !VZ.sel) VZ.sel = R.types[0].mark;
  const C = R.chk, chips = k === 'truss' ? `<div class="rp-chips">${R.types.map(t => `<button data-rvk="${esc(t.mark)}" class="${VZ.sel === t.mark ? 'on' : ''}${C[t.mark].ok ? '' : ' bad'}">${esc(t.mark)}${t.count > 1 ? `<small>×${t.count}</small>` : ''}</button>`).join('')}</div>` : '';
  const RT = !REP_ON ? REP.filter(x => x[0] === 'spoj') : VZ.work ? REP : [['out', 'Výkresy a výpisy'], ['truss', 'Väzníky']];      /* prehliadač: len to, čo potrebuje montáž a sklad */
  if (!RT.some(x => x[0] === k)) { k = RT[0][0]; VZ.rep = k; }
  ov.innerHTML = `<div class="rp-in"><div class="rp-tb">${RT.map(([a, n]) => `<button data-rpk="${a}" class="${k === a ? 'on' : ''}">${n}${a === 'chk' && R.types.some(t => !C[t.mark].ok) ? '<i class="dot"></i>' : ''}</button>`).join('')}<span class="fill"></span><button data-rpw class="rpw" title="${VZ.rpWide ? 'zmenšiť' : 'roztiahnuť na celú obrazovku'}"><svg viewBox="0 0 24 24" width="15" height="15"><path d="${VZ.rpWide ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button data-rpx title="zavrieť (Esc)">✕</button></div>${chips}<div class="rp-a4 rp-${k}"><div class="vzk-view" id="rp-box"></div></div></div>`;
  ov.querySelectorAll('[data-rpk]').forEach(b => b.onclick = () => repOpen(b.dataset.rpk)); ov.classList.toggle('wide', !!VZ.rpWide); ov.querySelector('[data-rpw]').onclick = () => { VZ.rpWide = !VZ.rpWide; repOpen(VZ.rep); }; ov.querySelector('[data-rpx]').onclick = repClose;
  ov.querySelectorAll('[data-rvk]').forEach(b => b.onclick = () => { VZ.sel = b.dataset.rvk; VZ.autoSel = false; repOpen('truss'); });
  const box = ov.querySelector('#rp-box'), rb = HOST.querySelector('#ws-rep'); if (rb) rb.classList.add('on');
  if (k === 'truss') trussView(box); else if (k === 'sp') spVypisView(box, R, () => { repClose(); setMode('spoje'); });
  else if (k === 'spoj') { box.innerHTML = '<div class="vzk-empty">Načítavam…</div>'; import('./plan2d.js').then(async m => { const d = await m.plan2dData({zk: VZ.zk, dxf: VZ.pd}); if (VZ.rep !== 'spoj') return;      /* 3. 12. používateľ: Spojovací – Sklad, Montáž, Sortiment (ako Excel) zo symbolov 2D */
      vystupyView(box, {R, zk: VZ.zk, meta: R.meta, types: R.types, list: [{id: 'p2sk', n: 'Výpis do skladu (s rezervou)', s: 'Sklad', g: 'Spojovací', f: 'A4'}, {id: 'p2mt', n: 'Výpis pre montáž', s: 'Montáž', g: 'Spojovací', f: 'A4'}]      /* Sortiment zatiaľ preč (3. 12. – „dáme inam“), list p2so ostáva v kóde */, lsKey: 'lnsm_vzk_spj', sp2: {list: d.syms.map(q => ({t: q.n, n: 1, sit: q.sit}))}, rez: d.sklad, setRez: m.setSklad}); }); }
  else if (k === 'out') vystupyView(box, {R, zk: VZ.zk, meta: R.meta, plan: planBuild, cut: () => bracePlan(R), rezImg, rezSvg, types: R.types}); else chkView(box); }
window.addEventListener('keydown', ev => { if (ev.key === 'Escape' && VZ.rep) { repClose(); } });
window.addEventListener('keydown', ev => { if (ev.key !== 'Tab' || ev.ctrlKey || ev.altKey || ev.metaKey || !VZ.R || VZ.rep || SPS.mod) return; if (ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return;      /* Tab = 3D ⇄ Pôdorys */
  ev.preventDefault(); const mo = modeOf(); setMode(mo === 'plan' ? 'vyk' : mo === 'vyk' && V3D_ON ? 'spoje' : 'plan'); }, true);      /* Tab: 2D → Výkres → 3D → 2D */
// podklady navzájom (zdroje.js): každá kontrola jeden riadok – ✓ / ✗, čo sa porovnáva, výsledok
function zdrHtml(R) {
  const Z = R.zdr; if (!Z || !Z.checks) return ''; const f1 = v => v.toLocaleString('sk-SK', {maximumFractionDigits: 1, minimumFractionDigits: 1});
  const C = Z.checks.slice(), ar = roofArea(R);
  if (R.zdrArea && ar && ar.slope) { const m = ar.slope, bad = R.zdrArea.filter(([, v]) => Math.abs(v - m) > Math.max(1, 0.01 * v)); C.push({co: 'Plocha strechy v sklone – ' + R.zdrArea.map(x => x[0]).join(' · ') + ' · model', ok: !bad.length, det: R.zdrArea.map(([k, v]) => k + ' ' + f1(v)).join(', ') + ' · model ' + f1(m) + ' m²'}); }
  const nb = C.filter(c => !c.ok).length, U = VZ.used || {};
  return `<div class="vzk-zdr"><h4>Podklady navzájom <span class="${nb ? 'bad' : 'ok'}">${nb ? nb + ' nesedí' : 'všetko sedí'}</span></h4><p class="vzk-note">Model, výkres krovu${U.vk ? ' (' + esc(U.vk.rel.split('/').pop()) + ')' : ' – nenájdený'}, výkaz materiálu${U.mat ? '' : ' – nenájdený'}, výrobný výkres, TrussList a MXF – každý s každým.</p>
    <table class="vzk-tab"><tbody>${C.map(c => `<tr class="${c.ok ? '' : 'bad'}"><td class="st ${c.ok ? 'ok' : 'bad'}">${c.ok ? '✓' : '✗'}</td><td><b>${esc(c.co)}</b></td><td class="ds">${esc(c.det || '')}</td></tr>`).join('')}</tbody></table></div>`;
}
function chkView(box) {
  const R = VZ.R, C = R.chk, U = VZ.used || {};
  const rows = R.types.map(T => { const c = C[T.mark], nc = c.cut.length, ok = c.cut.filter(x => x.ok).length, cn = c.count;
    const bad = c.cut.filter(x => !x.ok).map(x => `${x.label}: ${x.miss === 'pdf' ? 'nie je v pořezovej schéme' : [x.okL === false ? 'dĺžka ' + (x.our.len || []).join('/') + ' ↔ ' + (x.pdf && x.pdf.len) : '', x.okC === false ? 'stredová ' + (x.our.lenC || []).join('/') + ' ↔ ' + (x.pdf && x.pdf.lenC) : '', x.okN === false ? 'počet ' + (x.our.n * 1) + ' ↔ ' + (x.pdf && x.pdf.total) : '', x.okS === false ? 'prierez' : ''].filter(Boolean).join(', ')}`);
    const info = c.pmrDiff ? `projekt .pmr ≠ výroba: ${c.pmrDiff.n !== cn.plan ? 'v .pmr ' + c.pmrDiff.n + ' ks' : ''}${c.pmrDiff.n !== cn.plan && c.pmrDiff.max > 1.5 ? ', ' : ''}${c.pmrDiff.max > 1.5 ? 'tvar inak až o ' + fm(c.pmrDiff.max, 0) + ' mm' : ''}` : '';
    const tinf = (c.typ || []).map(x => 'tvar: ' + x).join(' · ');
    if (c.mxf) c.mxf.bad.forEach(b => bad.push(`MXF ${b.label}${b.bev ? ' (úkos)' : ''}: ${fm(b.dev, 1)} mm`)); if (c.plates && !c.plates.ok) bad.push('dosky: ' + c.plates.rows.filter(r => r.our !== r.pdf).map(r => r.k.replace('|', ' ') + ' ' + r.our + '↔' + r.pdf).join(', '));
    return `<tr class="${c.ok ? '' : 'bad'}" data-mk="${esc(T.mark)}"><td title="${esc(TYPY[typOf(T.mark)] || '')}"><b>${esc(T.mark)}</b></td><td class="r">${cn.plan}</td><td class="r">${cn.pdf ?? '–'}</td><td class="r">${cn.tl ?? '–'}</td><td class="r">${R.useMx ? 'podľa MXF' : c.mxf ? fm(c.mxf.max, 1) + ' mm' : '–'}</td><td class="r">${nc ? ok + ' / ' + nc : '–'}</td>
      <td class="r">${c.plates ? (c.plates.ok ? '✓' : '✗') : '–'}</td><td class="r">${c.cut.length && c.cut.every(x => x.okA !== false) ? '✓' : c.cut.length ? '✗' : '–'}</td><td class="st ${c.ok ? 'ok' : 'bad'}">${c.ok ? '✓' : '✗'}</td><td class="ds">${bad.map(esc).join('<br>')}${info ? `${bad.length ? '<br>' : ''}<span class="vzk-inf">${esc(info)}</span>` : ''}${tinf ? `${bad.length || info ? '<br>' : ''}<span class="vzk-inf">${esc(tinf)}</span>` : ''}</td></tr>`; }).join('');
  box.innerHTML = `<div class="vzk-chk">${R.useMx ? '<p><b>Väzníky sú podľa výroby (MXF)</b> – tvary, dosky a počty presne ako sa vyrobia. Steny, pomúrnice a zavetrenie sú z .pmr. Kde sa uložený projekt .pmr líši od výroby (neskoršie úpravy pred výrobou), je to uvedené sivo.</p>' : ''}<p>Strecha z <b>${esc(U.pmr ? U.pmr.rel : '')}</b> porovnaná s výrobnými podkladmi: ${U.mxf ? '<b>MXF</b> (každý kus v priestore – všetky vrcholy prútov aj úkosy)' : 'MXF nie je'}, ${U.vv ? '<b>výrobný výkres</b> (pořezové schéma – dĺžky, uhly, prierezy, počty; výkaz – styčníkové dosky)' : 'výrobný výkres nie je'}, ${U.tl ? '<b>TrussList</b> (počty)' : 'TrussList nie je'}.</p>
    ${zdrHtml(R)}<table class="vzk-tab"><thead><tr><th>Väzník</th><th class="r">ks pôdorys</th><th class="r">ks výkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">prúty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>✓</th><th>rozdiely</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="vzk-note">Tolerancia: dĺžky ±1 mm (výkres zaokrúhľuje na mm), uhly ±0,25°, MXF 1,5 mm.</p></div>`;
  box.querySelectorAll('[data-mk]').forEach(tr => tr.onclick = () => { VZ.sel = tr.dataset.mk; VZ.autoSel = false; repOpen('truss'); });
}

// pre testy
if (typeof window !== 'undefined') window.__vaz = {VZ, SPS, v3: () => V3, load: vzkLoad, view: v => { VZ.view = v; draw(); }, select: mk => select(mk, false)};
