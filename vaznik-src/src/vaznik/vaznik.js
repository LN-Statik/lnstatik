// ================================================================== KARTA VÄZNÍK (hlavička vedľa modelu) – väzníkový krov MiTek Pamir zo zákazky
// používateľ 10. 11. 2026: „zadám zákazkové číslo → nájde priečinok → natiahne strechu z toho, čo tam je (.pmr + výrobné podklady);
// v prvom rade musíme byť schopní natiahnuť strechu dobre“. Ďalej (neskôr): ručne pridať spojovací materiál a výpis spojovacích prostriedkov.
// Kroky: 1) server nájde priečinok zákazky v umiestneniach projektov (store.vaz_op) – 05_Statika/**.pmr, 06_Výroba (MXF, výrobný výkres, TrussList…)
//        2) .pmr → tvar a rozmiestnenie (apps/vazniky/pamir.js + geom3d.js), MXF → mená prútov a úkosy, výrobný výkres → kontrola dĺžok, uhlov, dosiek
//        3) zobrazenie: 3D, pôdorys (rozmiestnenie, značky, rozostupy), väzník (prúty, úkosy, dosky, dĺžky), kontrola proti výrobným podkladom
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {computeBoundsTree, disposeBoundsTree, acceleratedRaycast} from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree; THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree; THREE.Mesh.prototype.raycast = acceleratedRaycast;      // rýchle lúče (stred otáčania, zoom, posun) – predtým pol sekundy na klik
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {readPamir, compactPamir} from '../apps/vazniky/pamir.js';
import {toWorld, planOf} from '../apps/vazniky/geom3d.js';
import {solidGeo, solidEdges, plateGeoW, plateGeoT, chimneysOf} from '../apps/vazniky/layer3d.js';
import {parseMxf} from './mxf.js';
import {parseVyroba, parseTrussList, pdfPages} from './vyroba.js';
import {buildRoof} from './model.js';
import {BR_KINDS, braceKind, braceAxes} from './zavetrenie.js';
import {contacts, platesOf} from './spoje.js';
import {SPS, spView, spInit, spLoad, spLayer3d, spPalette, spPlanSvg, spLegendHtml, spVypisView, thumbOf, spRezy} from './spui.js';
import {vystupyView} from './vystupy.js';
import {lib as spLib} from './spkat.js';
import {lib as pdfLib} from '../podklady/pdfimport.js';
import {call} from '../tectum/api.js';
import {printSheets, dxf as dxfOut} from './vykres.js';
import {SNAP_V, fpOf, fpSame, summary, diff, pack, unpack} from './kopia.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const fmL = v => typeof v === 'string' ? v.split('/').map(x => fm(+x)).join(' / ') : fm(v);
const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
const LS = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* nič */ } };
const BLUE = '#1F5FA8', WOOD = '#E9CF97', WOOD_L = '#F4E6C2', WOOD_D = '#3A2E1E', GREEN = '#2E7D4F', RED = '#C62828', ORANGE = '#E07B00';

// stav karty (ostáva pri prepínaní kariet; dáta zákazky sa nemenia)
const VZ = {zk: LS('lnsm_vzk'), busy: false, msg: '', find: null, used: {}, R: null, sel: null, view: (LS('lnsm_vzk_v') || '3d').replace('spoje', '3d'), err: '', brOn: (() => { try { return JSON.parse(LS('lnsm_vzk_br') || '{}') || {}; } catch (e) { return {}; } })()};
if (LS('lnsm_vzk_v') === 'spoje') SPS.on = true;
// druh zavetrenia (raz na načítanú strechu)
const BKC = new WeakMap(), brKind = (R, q) => { if (!BKC.has(q)) BKC.set(q, braceKind(R, q)); return BKC.get(q); };
let HOST = null, V3 = null;

async function api(body, bin) {
  const r = await call('/vaz', {method: 'POST', body: JSON.stringify(body)});
  if (bin && r.ok && (r.headers.get('Content-Type') || '').startsWith('application/octet-stream')) return r.arrayBuffer();
  const d = await r.json().catch(() => ({error: 'neplatná odpoveď servera (' + r.status + ')'}));
  if (d.error) throw new Error(d.error); return d;
}
const fileBuf = p => api({op: 'file', p}, true);
spInit(b => api(b));

// ------------------------------------------------------------------ výber súborov zákazky
function pickFiles(F, zk) {
  const fs = F.files || [], low = f => f.rel.toLowerCase(), newest = A => A.slice().sort((a, b) => b.t - a.t)[0] || null;
  const inStat = f => /(^|\/)0?5[_ ]/.test(f.rel), inVyr = f => /(^|\/)0?6[_ ]/.test(f.rel);
  let pmr = fs.filter(f => /\.pmr$/i.test(f.rel)); const pS = pmr.filter(inStat); if (pS.length) pmr = pS; const pP = pmr.filter(f => /pamir/i.test(f.rel)); if (pP.length) pmr = pP;
  const pZ = pmr.filter(f => f.rel.split('/').pop().toUpperCase().replace(/\.PMR$/, '') === zk); const pmrF = pZ.length ? newest(pZ) : newest(pmr);
  const V = fs.filter(inVyr), pdf = V.filter(f => /\.pdf$/i.test(f.rel));
  return {pmr: pmrF, pmrAll: pmr, mxf: newest(V.filter(f => /\.mxf$/i.test(f.rel))), vv: newest(pdf.filter(f => /vyrob|výrob/i.test(f.rel.split('/').pop()))),
    tl: newest(pdf.filter(f => /trusslist/i.test(low(f)) && !/montaz/i.test(low(f)))), tlm: newest(pdf.filter(f => /trusslist.*montaz/i.test(low(f)))),
    vk: pdf.filter(f => /výkres krovu|vykres krovu/i.test(f.rel)), v3d: newest(pdf.filter(f => /3d v[ýy]kres/i.test(f.rel))), plr: newest(pdf.filter(f => /plr/i.test(f.rel.split('/').pop()))),
    mat: newest(V.filter(f => /material.*\.xlsx$/i.test(low(f)))), laser: V.filter(f => /laser\/.*\.dxf$/i.test(low(f)))};
}

// priebeh načítania – kroky s vlastným stavom (čaká / beží / hotovo / preskočené / chyba) a celkové percentá
const STEPS = [['find', 'Hľadám zákazku v OneDrive'], ['copy', 'Uložená kópia modelu'], ['pmr', 'Pamir (.pmr) – tvar a rozmiestnenie'], ['mxf', 'MXF – presné tvary prútov'], ['vv', 'Výrobný výkres – dĺžky a počty'], ['tl', 'TrussList – počty kusov'], ['build', 'Stavba modelu a kontrola'], ['sp', 'Spoje zákazky'], ['save', 'Ukladám kópiu modelu']];
function stepsInit() { VZ.steps = STEPS.map(([k, n]) => ({k, n, st: 'wait', t: '', f: 0})); VZ.t0 = Date.now(); }
function step(k, st, t, f) { const s = (VZ.steps || []).find(x => x.k === k); if (!s) return; if (st) s.st = st; if (t != null) s.t = t; s.f = f != null ? f : st === 'ok' || st === 'skip' ? 1 : s.f; prog(); }
function pct() { const S = VZ.steps || []; return S.length ? Math.round(S.reduce((a, s) => a + (s.st === 'ok' || s.st === 'skip' || s.st === 'err' ? 1 : s.st === 'run' ? Math.min(.95, s.f || .15) : 0), 0) / S.length * 100) : 0; }
function progHtml() { const S = VZ.steps || [], p = pct(), ic = {wait: '<i class="w"></i>', run: '<i class="r"></i>', ok: '<i class="o">✓</i>', skip: '<i class="s">–</i>', err: '<i class="e">!</i>'};
  return `<div class="vzk-prog"><div class="vzk-pgh"><b>Načítavam zákazku ${esc(VZ.zk)}</b><span>${p} %</span></div><div class="vzk-pgb"><i style="width:${p}%"></i></div>
    <ul>${S.map(s => `<li class="${s.st}">${ic[s.st]}<span>${esc(s.n)}</span><small>${esc(s.t || '')}</small></li>`).join('')}</ul></div>`; }
function prog() { const el = HOST && HOST.querySelector('.vzk-prog'); if (el) el.outerHTML = progHtml(); }
export async function vzkLoad(zk, force) {
  zk = String(zk || '').replace(/\s+/g, '').toUpperCase(); if (!zk || VZ.busy) return;
  Object.assign(VZ, {zk, busy: true, err: '', msg: '', R: null, sel: null, find: null, used: {}, diff: null, fromCopy: false, snapAt: ''}); stepsInit(); LSset('lnsm_vzk', zk); draw();
  try {
    step('find', 'run'); const F = await api({op: 'find', zk}); if (!F.ok) throw new Error(F.msg || 'Zákazka sa nenašla.');
    const U = pickFiles(F, zk); VZ.find = F; VZ.used = U; if (!U.pmr) throw new Error('V priečinku ' + F.name + ' sa nenašiel projekt Pamiru (.pmr v 05_Statika).');
    step('find', 'ok', F.name + ' · ' + (F.files || []).length + ' súborov');
    const fp = fpOf(U); let snap = null;
    step('copy', 'run'); try { const r = await api({op: 'model_get', dir: F.dir}, true); if (r instanceof ArrayBuffer) snap = await unpack(r); } catch (e) { console.warn('kópia', e); }
    const warn = []; let pmr, mxf = null, vyr = null, tl = null;
    if (snap && snap.v === SNAP_V && fpSame(snap.fp, fp) && !force) {
      step('copy', 'ok', 'podklady sa nezmenili – model z kópie (' + String(snap.at || '').slice(0, 16).replace('T', ' ') + ')'); ({pmr, mxf, vyr, tl} = snap); VZ.fromCopy = true; VZ.snapAt = snap.at;
      ['pmr', 'mxf', 'vv', 'tl'].forEach(k => step(k, 'skip', U[k] ? 'z kópie' : 'nenájdené'));
    } else {
      step('copy', 'ok', snap ? (force ? 'načítavam znova z podkladov' : 'podklady sa zmenili – načítavam znova') : 'zatiaľ nie je – vytvorím ju');
      step('pmr', 'run', U.pmr.rel); pmr = compactPamir(await readPamir(await fileBuf(U.pmr.p), t => { const m = /(\d+)\s*\/\s*(\d+)/.exec(t); step('pmr', null, U.pmr.rel + ' · ' + t, m ? +m[1] / +m[2] : null); })); step('pmr', 'ok', U.pmr.rel);
      if (U.mxf) { step('mxf', 'run', U.mxf.rel); try { mxf = parseMxf(new TextDecoder('utf-8').decode(await fileBuf(U.mxf.p))); step('mxf', 'ok', U.mxf.rel + ' · ' + (mxf.inst || []).length + ' kusov'); } catch (e) { warn.push('MXF: ' + e.message); step('mxf', 'err', e.message); } } else step('mxf', 'skip', 'nenájdené – tvary z .pmr');
      if (U.vv || U.tl) { const L = await pdfLib();
        if (U.vv) { step('vv', 'run', U.vv.rel); try { vyr = parseVyroba(await pdfPages(L, await fileBuf(U.vv.p))); step('vv', 'ok', U.vv.rel); } catch (e) { warn.push('výrobný výkres: ' + e.message); step('vv', 'err', e.message); } } else step('vv', 'skip', 'nenájdený');
        if (U.tl) { step('tl', 'run', U.tl.rel); try { tl = parseTrussList(await pdfPages(L, await fileBuf(U.tl.p))); step('tl', 'ok', U.tl.rel); } catch (e) { warn.push('TrussList: ' + e.message); step('tl', 'err', e.message); } } else step('tl', 'skip', 'nenájdený');
      } else { step('vv', 'skip', 'nenájdený'); step('tl', 'skip', 'nenájdený'); }
    }
    step('build', 'run'); const keep = VZ.fromCopy ? null : JSON.stringify({pmr, mxf, vyr, tl});
    VZ.R = buildRoof({pmr, mxf, vyr, tl}); VZ.warn = warn; const sum = summary(VZ.R);
    const nOk = VZ.R.types.filter(t => VZ.R.chk[t.mark].ok).length; step('build', 'ok', VZ.R.types.length + ' typov · ' + VZ.R.types.reduce((a, t) => a + t.count, 0) + ' ks · kontrola ' + nOk + '/' + VZ.R.types.length);
    if (snap && !VZ.fromCopy && snap.sum) { const d = diff(snap.sum, sum); VZ.diff = {list: d, at: snap.at, forced: !!force && fpSame(snap.fp, fp)}; }
    step('sp', 'run'); await spLoad(zk); if (SPS.err) { warn.push(SPS.err); step('sp', 'err', SPS.err); } else step('sp', 'ok', (SPS.SP.list || []).length + ' spojov');
    if (!VZ.fromCopy) { step('save', 'run'); try { const data = await pack({v: SNAP_V, at: new Date().toISOString(), zk, fp, sum, ...JSON.parse(keep)}); await api({op: 'model_put', dir: F.dir, data}); step('save', 'ok', '05_Statika/Tectum/model.json.gz'); VZ.snapAt = new Date().toISOString(); }
      catch (e) { step('save', 'err', e.message); warn.push('Kópiu modelu sa nepodarilo uložiť: ' + e.message); } }
    else step('save', 'skip', 'netreba – kópia je aktuálna');
    VZ.sel = null;
  } catch (e) { console.error(e); VZ.err = e.message || String(e); VZ.msg = ''; const s = (VZ.steps || []).find(x => x.st === 'run'); if (s) { s.st = 'err'; s.t = VZ.err; } }
  VZ.busy = false; draw();
}

// ------------------------------------------------------------------ stránka
export function vzkOpen(page) { HOST = page; draw(); }
function status() { const el = HOST && HOST.querySelector('.vzk-msg'); if (el) el.textContent = VZ.msg; }
const PODS = () => { const U = VZ.used || {}; return [[U.pmr, 'Projekt Pamiru (.pmr)'], [U.mxf, 'MXF – výroba'], [U.vv, 'Výrobný výkres'], [U.tl, 'TrussList'], [U.vk && U.vk.length ? U.vk : null, 'Výkres krovu'], [U.v3d, '3D výkres'], [U.mat, 'Materiál .xlsx'], [U.laser && U.laser.length ? U.laser : null, 'Laser DXF' + (U.laser && U.laser.length ? ' (' + U.laser.length + ')' : '')]]; };
function chips() {
  if (!VZ.find) return '';
  return PODS().map(([f, t]) => `<li class="${f ? 'ok' : ''}" title="${esc(f ? (Array.isArray(f) ? f.map(x => x.rel).join('\n') : f.rel) : 'nenájdené')}"><i>${f ? '✓' : '–'}</i>${esc(t)}</li>`).join('');
}
// pracovné prostredie: režimy podľa postupu práce (Strecha → Spoje → Pôdorys / Väzník → Výpis → Kontrola)
const MODES = [['strecha', 'Strecha', 'model strechy v 3D – väzníky, steny, zavetrenie'], ['spoje', 'Spoje', 'kladenie a úprava spojov v 3D'], ['plan', 'Pôdorys', 'montážny pôdorys so symbolmi spojov'], ['truss', 'Väzník', 'výkres jedného väzníka'], ['sp', 'Výpis', 'výpis spojovacích prostriedkov a párovanie so skladom'], ['out', 'Výstupy', 'montážny výkres, rezy, detaily na A4, výpisy – na tlač / PDF'], ['chk', 'Kontrola', 'kontrola modelu s výrobnými podkladmi']];
const modeOf = () => VZ.view === '3d' ? (SPS.on ? 'spoje' : 'strecha') : VZ.view;
function syncMode() {
  const root = HOST && HOST.querySelector('.vzk'); if (!root) return; const m = modeOf();
  root.className = root.className.replace(/\bm-\w+/g, '').trim() + ' m-' + m;
  root.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
}
function setMode(m) {
  const R = VZ.R; if (!R) return;
  if (m === 'strecha' || m === 'spoje') { const was3 = VZ.view === '3d'; VZ.view = '3d'; SPS.on = m === 'spoje'; if (!SPS.on) { SPS.P = SPS.T = null; SPS.sel = null; SPS.msel = []; SPS.elSel = null; SPS.node = null; SPS.wsel = []; SPS.hlKeys = null; if (SPS.mod && V3) V3.closeMod && V3.closeMod(); } LSset('lnsm_vzk_v', m === 'spoje' ? 'spoje' : '3d');
    if (VZ.autoSel) { VZ.sel = null; VZ.autoSel = false; }
    if (was3 && V3) { syncMode(); V3.spL.rebuild(); V3.palDraw(); V3.sel(VZ.sel); return; } draw(); return; }
  VZ.view = m; LSset('lnsm_vzk_v', m); if (m === 'truss' && !VZ.sel) { VZ.sel = R.types[0].mark; VZ.autoSel = true; } draw();
}
function draw() {
  if (!HOST || !HOST.isConnected) return;
  const R = VZ.R, U = PODS(), nU = U.filter(x => x[0]).length, m = R ? modeOf() : 'none';
  const pj = R ? `<div class="ws-pj"><b>${esc(R.meta.TextValue0 || VZ.find && VZ.find.name || VZ.zk)}${R.meta.TextValue1 ? ' · ' + esc(R.meta.TextValue1) : ''}</b><small title="${esc(VZ.find ? VZ.find.dir : '')}">${esc(VZ.find ? VZ.find.name : R.job)} · Pamir ${esc(String(R.meta.ProgramVersionName || '').split(' ')[0])}</small></div>` : VZ.find ? `<div class="ws-pj"><b>${esc(VZ.find.name)}</b></div>` : '';
  const C = R && R.chk, nOk = R ? R.types.filter(t => C[t.mark].ok).length : 0, chkBad = R && nOk < R.types.length;
  const modes = R ? `<nav class="ws-modes">${MODES.map(([k, n, t]) => `<button data-m="${k}" class="${m === k ? 'on' : ''}" title="${esc(t)}">${n}${k === 'chk' ? `<i class="dot ${chkBad ? 'bad' : 'ok'}"></i>` : k === 'spoje' && SPS.SP.list.length ? `<em>${SPS.SP.list.length}</em>` : ''}</button>`).join('')}</nav>` : '<span class="ws-fill"></span>';
  const head = `<header class="ws-hd"><div class="ws-id"><span class="ws-logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M2 19 12 5l10 14M6.5 13h11M12 5v14M7 19l5-6 5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg></span>
      <label class="ws-zk" title="zákazkové číslo"><input id="vzk-zk" value="${esc(VZ.zk)}" placeholder="25ZK004" autocomplete="off" spellcheck="false"><button id="vzk-go"${VZ.busy ? ' disabled' : ''} title="načítať zákazku (Enter)">${VZ.busy ? '…' : 'Načítať'}</button></label>${pj}</div>
    ${modes}
    <div class="ws-st"><span class="vzk-msg">${esc(VZ.msg)}</span><button class="ws-fs" id="ws-fs" title="celá obrazovka – bez lišty prehliadača a Tectumu (znova = späť)"><svg viewBox="0 0 20 20" width="16" height="16"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>${VZ.find ? `<div class="ws-podw"><button class="ws-pod${VZ.diff && VZ.diff.list.length ? ' ch' : ''}" id="ws-pod" title="výrobné podklady zákazky">Podklady <b>${nU}/${U.length}</b></button>
      <div class="ws-pop" id="ws-pop"><div class="ws-poph">Podklady zákazky<small title="${esc(VZ.find.dir)}">${esc(VZ.find.name)}</small></div><ul class="ws-pods">${chips()}</ul>
        ${R ? `<div class="ws-popf">${VZ.fromCopy ? `<span>Model z uloženej kópie · ${esc(String(VZ.snapAt || '').slice(0, 16).replace('T', ' '))}</span>` : VZ.snapAt ? '<span>Kópia modelu uložená v 05_Statika/Tectum</span>' : ''}<button id="vzk-reload" title="Načítať znova z .pmr, MXF a PDF a porovnať s kópiou">Načítať znova z podkladov</button></div>` : ''}</div></div>` : ''}</div></header>`;
  let body = '';
  if (VZ.err) body = `<div class="ws-empty err"><p>${esc(VZ.err)}</p>${VZ.steps ? progHtml() : ''}</div>`;
  else if (!R && VZ.busy && VZ.steps) body = `<div class="ws-empty">${progHtml()}</div>`;
  else if (!R) body = `<div class="ws-empty"><h2>${VZ.busy ? 'Načítavam zákazku…' : 'Otvor zákazku'}</h2>${VZ.busy ? '' : '<p>Zadaj zákazkové číslo hore a stlač <b>Načítať</b>. Program nájde priečinok zákazky v OneDrive, načíta projekt Pamiru (05_Statika) a výrobné podklady (06_Výroba) a postaví strechu.</p>'}</div>`;
  else {
    const list = R.types.map(t => { const c = C[t.mark]; return `<tr data-mk="${esc(t.mark)}" class="${VZ.sel === t.mark ? 'on' : ''}"><td><b>${esc(t.mark)}</b></td><td class="r">${t.count}</td><td class="r">${fm(t.span)}</td><td class="r">${fm(t.height)}</td>
      <td class="st ${c.ok ? 'ok' : 'bad'}" title="${esc(c.ok ? 'sedí s výrobnými podkladmi' : 'nesedí – pozri Kontrolu')}">${c.ok ? '✓' : '✗'}</td></tr>`; }).join('');
    const nPc = R.types.reduce((a, t) => a + t.count, 0);
    body = `<div class="ws-body"><aside class="ws-side vzk-side">
        <div class="ws-sh"><b>Väzníky</b><span>${nPc} ks · ${R.types.length} typov</span></div>
        ${VZ.diff ? `<div class="vzk-diff${VZ.diff.list.length ? ' ch' : ''}"><b>${VZ.diff.list.length ? (VZ.diff.forced ? 'Načítané znova – zmeny oproti kópii' : 'Podklady sa zmenili – zmeny v modeli') : VZ.diff.forced ? 'Načítané znova – model sa zhoduje s uloženou kópiou' : 'Podklady sa zmenili, model je rovnaký'}</b>${VZ.diff.list.length ? `<ul>${VZ.diff.list.slice(0, 40).map(t => `<li>${esc(t)}</li>`).join('')}</ul>${VZ.diff.list.length > 40 ? `<small>… a ďalších ${VZ.diff.list.length - 40}</small>` : ''}<small>Skontroluj spoje na zmenených väzníkoch.</small>` : ''}</div>` : ''}
        <div class="ws-lw"><table class="vzk-list"><thead><tr><th>Typ</th><th class="r">ks</th><th class="r">dĺžka</th><th class="r">výška</th><th title="kontrola s výrobnými podkladmi">✓</th></tr></thead><tbody>${list}</tbody></table></div>
        <div class="ws-sf ${chkBad ? 'bad' : 'ok'}">${chkBad ? `Nesedí s podkladmi: <b>${R.types.length - nOk}</b> z ${R.types.length} typov` : `Všetkých ${R.types.length} typov sedí s výrobnými podkladmi`}${(VZ.warn || []).length ? '<br><span class="err">' + VZ.warn.map(esc).join('<br>') + '</span>' : ''}</div></aside>
      <main class="ws-main"><div class="vzk-view" id="vzk-view"></div></main></div>`;
  }
  HOST.innerHTML = `<div class="vzk ws m-${m}${LS('lnsm_vzk_side') === '0' ? ' side-off' : ''}">${head}${body}</div>`;
  const zi = HOST.querySelector('#vzk-zk'); zi.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') vzkLoad(zi.value); };
  HOST.querySelector('#vzk-go').onclick = () => vzkLoad(zi.value);
  const rl = HOST.querySelector('#vzk-reload'); if (rl) rl.onclick = () => vzkLoad(VZ.zk, true);
  // CELÁ OBRAZOVKA (používateľ 30. 11.): Väzník je v Tectume v iframe – na celú obrazovku sa dá rám Väzníka (bez lišty prehliadača aj Tectumu); iPad = webkit
  { const fb = HOST.querySelector('#ws-fs'); if (fb) { const D = (() => { try { return window.frameElement ? window.parent.document : document; } catch (e) { return document; } })();
      const fsEl = () => D.fullscreenElement || D.webkitFullscreenElement, tgt = (() => { try { return window.frameElement || document.documentElement; } catch (e) { return document.documentElement; } })();
      const sync = () => fb.classList.toggle('on', !!fsEl()); sync(); ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => D.addEventListener(ev, sync));
      fb.onclick = () => { try { if (fsEl()) (D.exitFullscreen || D.webkitExitFullscreen).call(D); else { const r = tgt.requestFullscreen ? tgt.requestFullscreen({navigationUI: 'hide'}) : tgt.webkitRequestFullscreen && tgt.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => { const de = document.documentElement; (de.requestFullscreen || de.webkitRequestFullscreen).call(de); }); } } catch (e) { console.warn(e); } }; } }
  { const pb = HOST.querySelector('#ws-pod'), pp = HOST.querySelector('#ws-pop'); if (pb && pp) { pb.onclick = ev => { ev.stopPropagation(); pp.classList.toggle('open'); }; pp.onclick = ev => ev.stopPropagation(); if (!HOST._popL) { HOST._popL = 1; HOST.addEventListener('click', () => { const q = HOST.querySelector('#ws-pop'); if (q) q.classList.remove('open'); }); } } }
  if (!R) { disposeV3(); return; }
  HOST.querySelectorAll('[data-mk]').forEach(tr => tr.onclick = () => select(tr.dataset.mk === VZ.sel ? null : tr.dataset.mk, true));
  HOST.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setMode(b.dataset.m));
  if (VZ.view === 'truss' && !VZ.sel) { VZ.sel = R.types[0].mark; VZ.autoSel = true; }      // výber len pre zobrazenie Väzník – v 3D sa nezvýrazní (používateľ: „tento väzník nebol modrý“)
  drawView();
}
function select(mk, redraw) { VZ.sel = mk; VZ.autoSel = false; if (redraw && VZ.view !== 'truss') { HOST.querySelectorAll('[data-mk]').forEach(tr => tr.classList.toggle('on', tr.dataset.mk === mk)); if (VZ.view === '3d' && V3) V3.sel(mk); else drawView(); } else draw(); }
function drawView() {
  const box = HOST.querySelector('#vzk-view'); if (!box) return;
  if (VZ.view !== '3d') disposeV3();
  if (VZ.view !== 'out') offDispose();
  if (VZ.view === '3d') view3d(box);
  else if (VZ.view === 'plan') planView(box);
  else if (VZ.view === 'truss') trussView(box);
  else if (VZ.view === 'sp') spVypisView(box, VZ.R, () => setMode('spoje'));
  else if (VZ.view === 'out') vystupyView(box, {R: VZ.R, zk: VZ.zk, meta: VZ.R.meta, plan: planBuild, rezImg, rezSvg, types: VZ.R.types});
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
let GANG = null;
function gangMat() {
  if (!GANG) { const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.fillStyle = '#C3CBD2'; x.fillRect(0, 0, N, N);
    const cw = N / 4, rh = N / 2; for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) { const cx = q * cw + cw / 2 + (r % 2 ? cw / 2 : 0), cy = r * rh + rh / 2; [cx, cx - N].forEach(X => { if (X < -cw) return;
        x.fillStyle = '#5E666D'; x.fillRect(X - 3, cy - rh * 0.34, 6, rh * 0.68); x.fillStyle = '#EEF2F5'; x.fillRect(X + 3, cy - rh * 0.34, 3, rh * 0.68); x.fillStyle = '#8E979E'; x.fillRect(X - 6, cy - rh * 0.34, 3, rh * 0.68); }); }
    const im = x.getImageData(0, 0, N, N); for (let i = 0; i < N * N; i++) { const n = (Math.random() - 0.5) * 8; im.data[i * 4] += n; im.data[i * 4 + 1] += n; im.data[i * 4 + 2] += n; } x.putImageData(im, 0, 0);
    GANG = new THREE.CanvasTexture(c); GANG.wrapS = GANG.wrapT = THREE.RepeatWrapping; GANG.repeat.set(25, 25); GANG.anisotropy = 8; GANG.colorSpace = THREE.SRGBColorSpace; }
  return new THREE.MeshStandardMaterial({color: 0xFFFFFF, map: GANG, roughness: 0.45, metalness: 0.5, envMapIntensity: 0.8, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1});
}
function disposeV3() { if (V3) { V3.dispose(); V3 = null; } }
function view3d(box) {
  if (V3 && V3.box === box) { V3.sel(VZ.sel); return; }
  disposeV3();
  const R = VZ.R, renderer = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true});      // d380: bez blikania tenkých plechov a hláv skrutiek na dreve renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(document.documentElement.classList.contains('dk') ? 0x15171A : 0xEFEEEA); box.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.05, 2000); cam.up.set(0, 0, 1);
  // svetlo: čitateľné za každých podmienok (aj tablet na slnku) a pritom reálne – mäkké okolie (odrazy na pozinku), slnko na tvar a „čelovka“ od kamery, aby strana, na ktorú sa pozeráš, nebola nikdy v tme
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8d98a4, 1.15)); const sun = new THREE.DirectionalLight(0xfff6e8, 1.5); sun.position.set(-30, -40, 60); scene.add(sun);
  const head = new THREE.DirectionalLight(0xffffff, 0.45); scene.add(head, head.target);
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose(); } catch (e) {}
  const W = (S, v) => { const w = toWorld(S, v); return [w[0] / 1000, w[1] / 1000, w[2] / 1000]; }, G = new THREE.Group(); scene.add(G);
  const per = {}, perE = {}, perP = {};
  R.sol.forEach((S, si) => { const F = R.byMark[S.tm]; if (!F) return;
    S.members.forEach((m, i) => { (per[S.tm] = per[S.tm] || []).push(solidGeo(m, S, W, i + si * 3)); (perE[S.tm] = perE[S.tm] || []).push(solidEdges(m, S, W)); });
    const tn = F.members.length && F.members.every(m => m.sd), hd = tn ? Math.max(...F.members.map(m => m.depth)) / 2 : 0;
    (S.plates || F.plates || []).forEach(p => { if (!p.at) return; [-1, 1].forEach(sd => (perP[S.tm] = perP[S.tm] || []).push(tn ? plateGeoT(p, sd, S, W, hd) : plateGeoW(p, sd, S, W))); }); });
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
    WS.forEach((w, i) => { if (!w.poly || w.poly.length < 3) return; const zb = (w.zb != null ? w.zb : zm) / 1000;
      if (CH.has(i)) { G.add(new THREE.Mesh(ext(w.poly, zb, zTop + 0.5 - zb), new THREE.MeshStandardMaterial({color: 0xB55A3C, roughness: 0.9}))); return; }
      const lay = w.pl != null || w.gap != null, ph = lay ? (w.ph || 0) / 1000 : 0.045, wt = ((w.zt || 0) - (lay ? (w.gap || 0) : 0)) / 1000, mt = wt - (lay ? ph : 0.045);
      { const wm = new THREE.Mesh(ext(w.poly, zb, Math.max(0.05, mt - zb) - 0.001), plasterMat()); wm.userData.wall = 1; G.add(wm); }
      if (lay ? (w.pl > 1 && !w.tp && ph > 0) : w.sup) { const P = w.poly, half = (lay ? w.pl : (w.pw || 145)) / 2, end = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return [[m[0] - d[0] * half, m[1] - d[1] * half], [m[0] + d[0] * half, m[1] + d[1] * half]]; };
        const A = end(P[0], P[1]), B = end(P[3] || P[2], P[2]); PG.push(ext([A[0], A[1], B[1], B[0]], mt, lay ? ph : 0.045)); } });
    if (PG.length) { const g = mergeGeometries(PG, false); PG.forEach(q => q.dispose()); if (g) { const pm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: 0xC9A66B, roughness: 0.8})); pm.userData.pom = 1; G.add(pm); G.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineBasicMaterial({color: 0x5A4630, transparent: true, opacity: 0.5}))); } } }
  // zavetrenie (Pamir LayoutBrace): druh podľa polohy voči väzníkom, natočenie prierezu z Pamiru (spodný pás vždy naplocho), skupiny sa dajú vypnúť
  const BRG = {}; BR_KINDS.forEach(K => { const g = new THREE.Group(); g.visible = VZ.brOn[K.k] !== false; BRG[K.k] = g; G.add(g); });
  (R.pmr.layout.braces || []).forEach(q => { const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]); if (L < 100) return;
    const k = brKind(R, q), A = braceAxes(q, k), V = v => new THREE.Vector3(v[0], v[1], v[2]);
    const geo = new THREE.BoxGeometry(L / 1000, A.h / 1000, A.t / 1000), m4 = new THREE.Matrix4().makeBasis(V(A.X), V(A.H), V(A.T)); m4.setPosition((q.a[0] + q.b[0]) / 2000, (q.a[1] + q.b[1]) / 2000, (q.a[2] + q.b[2]) / 2000); geo.applyMatrix4(m4);
    BRG[k].add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: BR_KINDS.find(K => K.k === k).col, roughness: 0.7}))); });
  { const cnt = {}; (R.pmr.layout.braces || []).forEach(q => { const k = brKind(R, q); cnt[k] = (cnt[k] || 0) + 1; }); const KS = BR_KINDS.filter(K => cnt[K.k]);
    const bar = document.createElement('div'); bar.className = 'ws-tools';
    bar.innerHTML = `<button data-side title="zoznam väzníkov – zobraziť / skryť"><svg viewBox="0 0 20 20" width="15" height="15"><rect x="3" y="4" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4v12" stroke="currentColor" stroke-width="1.5"/></svg></button><button data-home title="celá strecha (Home)"><svg viewBox="0 0 20 20" width="15" height="15"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>${KS.length ? `<div class="ws-lyw"><button data-lay title="vrstvy – zavetrenie">Vrstvy</button><div class="ws-lay"><b>Zavetrenie</b>${KS.map(K => `<label><input type="checkbox" data-br="${K.k}"${VZ.brOn[K.k] !== false ? ' checked' : ''}><i style="background:${K.css}"></i>${K.n}<small>${cnt[K.k]}</small></label>`).join('')}</div></div>` : ''}`;
    const tkb = document.createElement('div'); tkb.className = 'ws-tools ws-touch'; if (TOUCHUI) { box.appendChild(tkb); tkb.addEventListener('pointerdown', ev => ev.stopPropagation()); } if (TOUCHUI) tkb.insertAdjacentHTML('beforeend', `<button data-tk="shift" class="ws-tk${(window.__vzkTouch || {}).shift ? ' on' : ''}" title="Viac naraz – pridávať do výberu a prichytávať (ako Shift)">⇧ Viac</button><button data-tk="Escape" class="ws-tk" title="Ukončiť kladenie / zrušiť výber (Esc)">Hotovo</button><button data-tk="Delete" class="ws-tk ws-tkdel" title="Zmazať vybrané (Delete)">Zmazať</button>`);
    box.appendChild(bar); bar.addEventListener('pointerdown', ev => ev.stopPropagation());
    tkb.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { const k = b.dataset.tk, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
      if (k === 'shift') { VT.shift = !VT.shift; b.classList.toggle('on', VT.shift); return; }
      window.dispatchEvent(new KeyboardEvent('keydown', {key: k, code: k, bubbles: true})); if (k === 'Escape' && VT.shift) { VT.shift = false; tkb.querySelector('[data-tk="shift"]').classList.remove('on'); } });
    const ly = bar.querySelector('[data-lay]'); if (ly) ly.onclick = () => bar.querySelector('.ws-lyw').classList.toggle('open');
    bar.querySelector('[data-home]').onclick = () => home();
    bar.querySelector('[data-side]').onclick = () => { const r = HOST.querySelector('.vzk'), off = !r.classList.contains('side-off'); r.classList.toggle('side-off', off); LSset('lnsm_vzk_side', off ? '0' : '1'); };
    bar.querySelectorAll('[data-br]').forEach(c => c.onchange = () => { VZ.brOn[c.dataset.br] = c.checked; LSset('lnsm_vzk_br', JSON.stringify(VZ.brOn)); BRG[c.dataset.br].visible = c.checked; need = true; }); }
  const bb = new THREE.Box3().setFromObject(G), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3()).length();
  const ctl = new OrbitControls(cam, renderer.domElement); ctl.mouseButtons = {LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.PAN}; ctl.rotateSpeed = 0.58; ctl.zoomToCursor = true; ctl.target.copy(c);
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
  const spL = spLayer3d({R, G, cam, ctl, xray: (on, op) => xray(on, op), onPost: f => posts.push(f), dom: renderer.domElement, need: () => { need = true; }, changed: () => palDraw(), openMod: k => openMod(k), closeMod: () => closeMod(), focus: (P, d) => focusAt(P, d)});
  SPS.mod = null; SPS.wsel = [];
  const xrayMats = () => Object.values(mats).concat(G.children.filter(o => o.isMesh && o.userData.pom).map(o => o.material));
  const xray = (on, op) => { xrayMats().forEach(m => { m.transparent = on; m.opacity = on ? (op != null ? op : 0.3) : 1; m.depthWrite = !on; m.needsUpdate = true; });
    Object.values(BRG).forEach(g => g.children.forEach(o => { if (!o.material) return; const m = o.material; m.transparent = on; m.opacity = on ? Math.max(0.05, (op != null ? op : 0.3)) : 1; m.depthWrite = !on; m.needsUpdate = true; }));
    G.children.filter(o => o.isMesh && (o.userData.plt || o.userData.wall)).forEach(o => { const m = o.material; m.transparent = on; m.opacity = on ? (o.userData.wall ? 0.18 : 0.22) : 1; m.depthWrite = !on; m.needsUpdate = true; }); need = true; };
  const palDraw = () => { spPalette(box, spL, palDraw, {xray}); syncMode(); if (!SPS.on) spL.leave(); }; palDraw();
  // ---------------------------------------------------------------- OVLÁDANIE: myš · prsty (iPad) · pero (Apple Pencil)
  // prsty = pohyb kamery (1 prst otáča, 2 prsty posun + zoom), ťuk = výber, dvojťuk = otvoriť spoj;
  // pero = nástroj: hover pera ukazuje náhľad (iPad Pro), pero na displeji mieri (kamera sa nehýbe), zdvihnutie = klik na tom mieste
  const cv = renderer.domElement, VT = window.__vzkTouch || (window.__vzkTouch = {shift: false});
  const sh = ev => !VT.shift || ev.shiftKey ? ev : new PointerEvent(ev.type, {clientX: ev.clientX, clientY: ev.clientY, pointerType: ev.pointerType, pointerId: ev.pointerId, button: ev.button, buttons: ev.buttons, shiftKey: true, altKey: ev.altKey, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey});
  cv.addEventListener('pointermove', ev => { if (ev.pointerType === 'touch') return; spL.move(sh(ev)); }); cv.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse' || (ev.pointerType === 'pen' && !ev.buttons)) spL.leave(); });
  const kd = ev => { if (!box.isConnected) return; if (ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return; if (ev.key === 'Home') { home(); ev.preventDefault(); return; } if (spL.key(ev)) ev.preventDefault(); }; window.addEventListener('keydown', kd);
  let d0 = null, pen = null, nT = 0, multi = false, lastTap = null;
  box.addEventListener('pointerdown', ev => { if (ev.target !== cv) return; if (ev.pointerType === 'pen') { pen = ev.pointerId; ctl.enabled = false; } }, true);      // pero nikdy neotáča kamerou
  const penEnd = ev => { if (ev.pointerId !== pen) return; pen = null; setTimeout(() => { ctl.enabled = true; }, 0); };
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
  ctl.touches = {ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN};
  // ---------------------------------------------------------------- OTÁČANIE OKOLO TOHO, ČO DRŽÍŠ (myš ľavým, 1 prst): stred otáčania = spoj pri prste (keď si blízko),
  // inak bod na modeli pod prstom; kamera aj cieľ sa otáčajú tuho okolo neho → žiadny skok, model sa „drží“ pod prstom. Plynulo cez rAF + jemný dobeh pri dotyku.
  ctl.enableRotate = false;
  const piv = document.createElement('div'); piv.className = 'ws-pivot'; box.appendChild(piv);
  const Vv = (x, y, z) => new THREE.Vector3(x, y, z), rcP = new THREE.Raycaster();
  let RO = null, acc = [0, 0], vel = [0, 0], raf = 0;
  // ciele lúčov = drevo, steny, pomúrnice, platne (bez kovania spojov – to sa často prekresľuje a na stred otáčania netreba); s BVH stromom
  let TG = null, TGt = 0, MBOX = null; const targets = () => { const t = performance.now(); if (TG && t - TGt < 400) return TG; TG = []; scene.traverseVisible(o => { if (o.isMesh && o.material && o.material.visible !== false && !(o.userData && o.userData.spid) && !(o.material.transparent && o.material.opacity < 0.3)) { if (!o.geometry.boundsTree && o.geometry.attributes.position && o.geometry.attributes.position.count > 300) try { o.geometry.computeBoundsTree(); } catch (e) { /* bez stromu */ } TG.push(o); } }); TGt = t; return TG; };
  const modelBox = () => { if (MBOX) return MBOX; MBOX = new THREE.Box3(); G.children.forEach(o => { if (o.isMesh && !(o.userData && o.userData.spid)) MBOX.expandByObject(o); }); return MBOX; };
  setTimeout(() => { try { targets(); modelBox(); } catch (e) { /* nič */ } }, 1500);      // stromy vopred, nech prvý klik nečaká
  const solid = i => i.object.isMesh && i.object.visible && i.object.material && i.object.material.visible !== false && !i.object.userData.ghost && (!i.object.material.transparent || i.object.material.opacity >= 0.3);      // priesvitné steny / röntgen sa nerátajú
  const ndc = (x, y) => { const r = cv.getBoundingClientRect(); return [(x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1, r]; };
  let lastHitD = 0; const pickPivot = (x, y) => { const [nx, ny, r] = ndc(x, y);
    // 1) spoj / uzol blízko prsta (do ~70 px), keď je kamera bližšie (< 6 m) – „okolo spojov“
    const dCam = cam.position.distanceTo(ctl.target); let best = null;
    rcP.setFromCamera(new THREE.Vector2(nx, ny), cam); const h = rcP.intersectObjects(targets(), false).find(solid), hd = h ? h.distance : null;
    // spoj len ak je naozaj „tu“ – nie za viditeľným povrchom ani na druhej strane strechy (to robilo skoky)
    if (dCam < 6 || SPS.mod) (spL.C || []).forEach(c => { const P = Vv(c.at[0] / 1000, c.at[1] / 1000, c.at[2] / 1000), q = P.clone().project(cam); if (q.z > 1 || q.z < -1) return;
      const dc = P.distanceTo(cam.position); if (hd != null ? dc > hd + 0.35 || dc < hd - 0.6 : dc > Math.max(1.5, dCam * 1.3)) return;
      const dx = (q.x - nx) * r.width / 2, dy = (q.y - ny) * r.height / 2, dd = Math.hypot(dx, dy); if (dd < 70 && (!best || dd < best.dd)) best = {dd, P}; });
    if (best) return {P: best.P, j: true};
    // 2) bod na modeli pod prstom – ale lúč často prekĺzne medzerou medzi prútmi až na vzdialenú stenu / zem a stred otáčania je potom metre ďaleko
    //    (pri pootočení „uskočí preč“) → okolie prsta (do ~50 px) sa preskúma viacerými lúčmi a stred sa dá do hĺbky najbližšieho dreva/kovania
    let dmin = hd != null ? hd : Infinity; if (hd == null || hd > 0.25) [[24, 0], [-24, 0], [0, 24], [0, -24], [17, 17], [-17, 17], [17, -17], [-17, -17], [50, 0], [-50, 0], [0, 50], [0, -50]].forEach(([ox, oy]) => { const [mx, my] = ndc(x + ox, y + oy); rcP.setFromCamera(new THREE.Vector2(mx, my), cam); const h2 = rcP.intersectObjects(targets(), false).find(solid); if (h2 && h2.distance < dmin) dmin = h2.distance; });
    rcP.setFromCamera(new THREE.Vector2(nx, ny), cam);
    if (h && h.distance <= dmin * 1.6 + 0.02) { lastHitD = h.distance; return {P: h.point.clone(), j: false}; }
    if (isFinite(dmin)) { lastHitD = dmin; return {P: cam.position.clone().add(rcP.ray.direction.clone().multiplyScalar(dmin)), j: false}; }
    // 3) nič pod prstom – v hĺbke naposledy chyteného bodu (nie vzdialeného cieľa kamery)
    const dir = rcP.ray.direction.clone(); return {P: cam.position.clone().add(dir.multiplyScalar(lastHitD ? Math.min(dCam, lastHitD * 1.5) : dCam)), j: false}; };
  const rot = (P, dx, dy) => { const up = cam.up.clone().normalize(), k = 0.0058 * ctl.rotateSpeed / 0.58;
    cam.updateMatrixWorld(); const off = cam.position.clone().sub(ctl.target), pol = off.angleTo(up), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize();      // pravá os z kamery – stabilná aj pri pohľade zhora (fw × up tam skákalo)
    const a = Math.max(0.03 - pol, Math.min(Math.PI - 0.03 - pol, -dy * k));      // ťah dole = viac zhora; nepreklopiť cez zvislicu
    const q = new THREE.Quaternion().setFromAxisAngle(up, -dx * k).multiply(new THREE.Quaternion().setFromAxisAngle(right, a));
    [cam.position, ctl.target].forEach(v => { v.sub(P).applyQuaternion(q).add(P); }); ctl.update(); need = true; };
  let LAST = null, coast = false;
  const frame = () => { raf = 0;
    if (RO) { if (acc[0] || acc[1]) { const m = Math.hypot(acc[0], acc[1]), cap = 90; if (m > cap) { acc[0] *= cap / m; acc[1] *= cap / m; } rot(RO.P, acc[0], acc[1]); vel = [acc[0] * 0.6 + vel[0] * 0.4, acc[1] * 0.6 + vel[1] * 0.4]; acc = [0, 0]; } else vel = [vel[0] * 0.5, vel[1] * 0.5]; raf = requestAnimationFrame(frame); return; }
    if (coast && LAST && Math.abs(vel[0]) + Math.abs(vel[1]) > 0.2) { rot(LAST.P, vel[0], vel[1]); vel = [vel[0] * 0.88, vel[1] * 0.88]; raf = requestAnimationFrame(frame); return; } coast = false; };
  const showPiv = () => { if (!RO) { piv.style.display = 'none'; return; } const q = RO.P.clone().project(cam), r = cv.getBoundingClientRect(), b = box.getBoundingClientRect();
    piv.style.display = 'block'; piv.classList.toggle('j', RO.j); piv.style.left = (r.left - b.left + (q.x + 1) / 2 * r.width) + 'px'; piv.style.top = (r.top - b.top + (1 - q.y) / 2 * r.height) + 'px'; };
  posts.push(showPiv);
  cv.addEventListener('pointerdown', ev => { if (ev.target !== cv || ev.pointerType === 'pen') return; if (pen == null) ctl.enabled = true;      // poistka: zaseknuté „vypnuté“ ovládanie sa obnoví
    if (ev.pointerType === 'mouse' && ev.button !== 0) return; if (ev.pointerType === 'touch' && nT > 1) { RO = null; showPiv(); return; }
    vel = [0, 0]; coast = false; const pv = pickPivot(ev.clientX, ev.clientY); RO = {id: ev.pointerId, x: ev.clientX, y: ev.clientY, P: pv.P, j: pv.j, moved: false}; LAST = RO; });
  cv.addEventListener('pointermove', ev => { if (!RO || ev.pointerId !== RO.id) return; if (ev.pointerType === 'touch' && nT > 1) { RO = null; showPiv(); return; }
    const dx = ev.clientX - RO.x, dy = ev.clientY - RO.y; RO.x = ev.clientX; RO.y = ev.clientY; if (!RO.moved && Math.hypot(ev.clientX - (d0 ? d0[0] : ev.clientX), ev.clientY - (d0 ? d0[1] : ev.clientY)) < 3) return;
    RO.moved = true; RO.t = performance.now(); acc[0] += dx; acc[1] += dy; if (!raf) raf = requestAnimationFrame(frame); need = true; });
  const roEnd = ev => { if (!RO || ev.pointerId !== RO.id) return; const tch = ev.pointerType === 'touch', fresh = RO.t && performance.now() - RO.t < 60; RO = null; showPiv(); { const m = Math.hypot(vel[0], vel[1]); if (m > 20) { vel[0] *= 20 / m; vel[1] *= 20 / m; } } if (tch && fresh) { coast = true; if (!raf) raf = requestAnimationFrame(frame); } else vel = [0, 0]; };
  cv.addEventListener('pointerup', roEnd); cv.addEventListener('pointercancel', roEnd);
  // ---------------------------------------------------------------- PRIBLIŽOVANIE (koliesko, 2 prsty): k bodu pod kurzorom/prstami, rýchlosť podľa vzdialenosti
  // k TOMU bodu (nie k vzdialenému cieľu) → pri spoji jemne a presne; nikdy neprejde cez povrch (min. 3 cm pred ním)
  ctl.enableZoom = false;
  // AKO ĎALEKO SOM OD KONŠTRUKCIE (používateľ 30. 11.: „čím bližšie k detailom, tým decentnejší a presnejší pohyb“): najbližšie drevo/kovanie
  // v okolí pohľadu (sieť lúčov po obrazovke + lúč z kurzora) – podľa toho sa riadi rýchlosť zoomu aj posunu, nie podľa toho, či kurzor trafí stenu alebo prázdno
  let nearC = {t: 0, d: 0}; const nearD = (x, y) => { const t = performance.now(); let d = Infinity; const T = targets(), hit = (nx, ny) => { rcP.setFromCamera(new THREE.Vector2(nx, ny), cam); const h = rcP.intersectObjects(T, false).find(solid); if (h && h.distance < d) d = h.distance; return h; };
    const [cx, cy] = ndc(x, y), hc = hit(cx, cy);
    if (t - nearC.t > 150) { let dg = Infinity; [-0.8, -0.4, 0, 0.4, 0.8].forEach(a => [-0.7, 0, 0.7].forEach(b => { rcP.setFromCamera(new THREE.Vector2(a, b), cam); const h = rcP.intersectObjects(T, false).find(solid); if (h && h.distance < dg) dg = h.distance; })); nearC = {t, d: dg}; }
    d = Math.min(d, nearC.d); if (!isFinite(d)) { const mb = modelBox(); d = mb.isEmpty() ? 3 : Math.max(0.5, mb.distanceToPoint(cam.position)); } return {d, hc}; };
  const dollyAt = (x, y, f) => { const {d: dn, hc: h} = nearD(x, y), [nx, ny] = ndc(x, y); rcP.setFromCamera(new THREE.Vector2(nx, ny), cam);
    const dir = rcP.ray.direction.clone(), ref = Math.max(0.025, dn * 1.4);      // krok = časť vzdialenosti k najbližšej konštrukcii
    let step = f < 1 ? ref * (1 - f) : -ref * (f - 1);
    if (h && step > 0) step = Math.min(step, Math.max(0, h.distance - 0.03));      // nikdy nie cez povrch pod kurzorom
    let mv = dir.multiplyScalar(step); const mb = modelBox();
    if (!mb.isEmpty()) { const nb = mb.clone().expandByScalar(Math.max(8, mb.getSize(new THREE.Vector3()).length() * 0.6)), np = cam.position.clone().add(mv); if (!nb.containsPoint(np)) mv = nb.clampPoint(np, new THREE.Vector3()).sub(cam.position); }      // nevyletieť ďaleko od strechy
    cam.position.add(mv); ctl.target.add(mv);
    if (cam.position.distanceTo(ctl.target) < 0.05) ctl.target.copy(cam.position.clone().add(rcP.ray.direction.clone().multiplyScalar(Math.max(0.05, dn))));      // cieľ vždy pred kamerou
    cam.near = Math.max(0.002, Math.min(0.05, dn / 40)); cam.updateProjectionMatrix(); ctl.update(); need = true; };
  cv.addEventListener('wheel', ev => { ev.preventDefault(); const dy = ev.deltaMode === 1 ? ev.deltaY * 16 : ev.deltaY; dollyAt(ev.clientX, ev.clientY, Math.exp(Math.max(-0.5, Math.min(0.5, dy * 0.0012)))); }, {passive: false});
  const TP = new Map(); let pd = 0;
  cv.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'touch') return; TP.set(ev.pointerId, [ev.clientX, ev.clientY]); pd = 0; });
  // POSÚVANIE „chyť a ťahaj“: bod pod kurzorom/prstami ostáva pod nimi (rýchlosť podľa hĺbky TOHO bodu → pri spoji jemne) – pravé/stredné tlačidlo, 2 prsty
  ctl.enablePan = false; let PN = null, pm = null;
  const depthAt = (x, y) => { const [nx, ny] = ndc(x, y); rcP.setFromCamera(new THREE.Vector2(nx, ny), cam); const h = rcP.intersectObjects(targets(), false).find(solid);
    const fw = ctl.target.clone().sub(cam.position).normalize(), dn = nearD(x, y).d; return Math.min(h ? Math.max(0.02, h.point.clone().sub(cam.position).dot(fw)) : Infinity, Math.max(0.05, dn * 2)); };      // pri konštrukcii jemne, aj keď kurzor ukazuje na vzdialenú stenu
  const panBy = (dx, dy, depth) => { const r = cv.getBoundingClientRect(), k = 2 * depth * Math.tan(cam.fov * Math.PI / 360) / r.height, fw = ctl.target.clone().sub(cam.position).normalize(), right = fw.clone().cross(cam.up).normalize(), up = right.clone().cross(fw).normalize();
    const mv = right.multiplyScalar(-dx * k).add(up.multiplyScalar(dy * k)); cam.position.add(mv); ctl.target.add(mv); ctl.update(); need = true; };
  cv.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'mouse' || (ev.button !== 1 && ev.button !== 2)) return; PN = {id: ev.pointerId, x: ev.clientX, y: ev.clientY, d: depthAt(ev.clientX, ev.clientY)}; });
  window.addEventListener('pointermove', ev => { if (!PN || ev.pointerId !== PN.id) return; panBy(ev.clientX - PN.x, ev.clientY - PN.y, PN.d); PN.x = ev.clientX; PN.y = ev.clientY; });
  window.addEventListener('pointerup', ev => { if (PN && ev.pointerId === PN.id) PN = null; });
  cv.addEventListener('pointermove', ev => { if (!TP.has(ev.pointerId)) return; TP.set(ev.pointerId, [ev.clientX, ev.clientY]); if (TP.size !== 2) return; const [a, b] = [...TP.values()], dd = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    if (!pm) pm = {x: mx, y: my, d: depthAt(mx, my)}; else { panBy(mx - pm.x, my - pm.y, pm.d); pm.x = mx; pm.y = my; }
    if (pd > 10 && dd > 10) { dollyAt(mx, my, pd / dd); pm.d = Math.max(0.02, pm.d * pd / dd); } pd = dd; });
  const tpEnd = ev => { TP.delete(ev.pointerId); pd = 0; pm = null; }; cv.addEventListener('pointerup', tpEnd); cv.addEventListener('pointercancel', tpEnd);
  // plynulý presun pohľadu k bodu (príklady v štandardoch) – bez modelára, smer pohľadu ostáva
  let fa = 0; const focusAt = (Pmm, dist = 1.1) => { const P = Vv(Pmm[0] / 1000, Pmm[1] / 1000, Pmm[2] / 1000), dir = cam.position.clone().sub(ctl.target).normalize(), c1 = P.clone().add(dir.multiplyScalar(dist)), t0 = ctl.target.clone(), c0 = cam.position.clone(), st = performance.now(); cancelAnimationFrame(fa);
    const step = () => { const u = Math.min(1, (performance.now() - st) / 450), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; ctl.target.lerpVectors(t0, P, e); cam.position.lerpVectors(c0, c1, e); cam.near = 0.01; cam.updateProjectionMatrix(); ctl.update(); need = true; if (u < 1) fa = requestAnimationFrame(step); }; step(); };
  const api3 = {box, scene, cam, renderer, need: () => { need = true; },
    sel: mk => { Object.entries(mats).forEach(([k, m]) => { const on = mk === k; m.color.set(on ? 0x8DB4E2 : 0xE2C690); m.emissive.set(on ? 0x0A2A5A : 0x000000); m.transparent = !!mk && !on; m.opacity = mk && !on ? 0.5 : 1; m.depthWrite = !(mk && !on); m.needsUpdate = true; }); need = true; },
    palDraw, dispose: () => { alive = false; spL.dispose(); window.removeEventListener('keydown', kd); ro.disconnect(); ctl.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.remove(); if (V3 === api3) V3 = null; }};
  api3.spL = spL; api3.openMod = openMod; api3.closeMod = closeMod; api3.modView = modView; api3.ctl = ctl; api3.scene = scene; window.__vzk = api3; window.__sps = SPS; window.__vzkThumb = (ty) => thumbOf(ty, spLib()); V3 = api3; api3.sel(VZ.sel); loop();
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
function offScene() {
  if (OFF && OFF.box.isConnected) return OFF;
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-30000px;top:0;width:1600px;height:900px;visibility:hidden'; document.body.appendChild(box);
  const keepOn = SPS.on, keepNo = SPS.nosym; SPS.on = false; SPS.nosym = true; V3 = null; view3d(box); const v3 = V3; V3 = null; SPS.on = keepOn; SPS.nosym = keepNo;
  OFF = {box, v3}; return OFF;
}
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
    renderer.clippingPlanes = []; renderer.setClearColor(document.documentElement.classList.contains('dk') ? 0x15171A : 0xEFEEEA); hid.forEach(o => { o.visible = true; });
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
  svg.addEventListener('wheel', ev => { ev.preventDefault(); const [x, y] = pt(ev), k = Math.exp((ev.deltaY > 0 ? 1 : -1) * Math.min(0.35, Math.abs(ev.deltaY) / 400)); vb = [x - (x - vb[0]) * k, y - (y - vb[1]) * k, vb[2] * k, vb[3] * k]; set(); }, {passive: false});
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
function planBuild(opt = {}) {
  const R = VZ.R, pts = [], out = [], SEL = opt.out ? null : VZ.sel;
  const WSa = R.pmr.layout.walls || [], CHM = chimneysOf(WSa);      // komín = murivo (tehla), nie drevo (používateľ 30. 11.)
  WSa.forEach((w, wi) => { if (!w.poly) return; const ch = CHM.has(wi); out.push(poly(w.poly, ch ? `fill="url(#pl-ch)" stroke="#5B2E1E" stroke-width="${opt.out ? 1.1 : 1}" ${NS}` : opt.out ? `fill="url(#pl-mur)" stroke="#1F2328" stroke-width="1.1" ${NS}` : `fill="url(#pl-mur)" stroke="#59616A" stroke-width="0.9" ${NS}`)); w.poly.forEach(p => pts.push(p)); });
  // pomúrnice (ako v 3D): pás šírky pl v strede steny
  (R.pmr.layout.walls || []).forEach((w, wi) => { if (CHM.has(wi)) return; const lay = w.pl != null || w.gap != null; if (!w.poly || w.poly.length < 4 || !(lay ? (w.pl > 1 && !w.tp && (w.ph || 0) > 0) : w.sup)) return; const P = w.poly, half = (lay ? w.pl : (w.pw || 145)) / 2;
    const end = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return [[m[0] - d[0] * half, m[1] - d[1] * half], [m[0] + d[0] * half, m[1] + d[1] * half]]; };
    const A = end(P[0], P[1]), B = end(P[3] || P[2], P[2]); out.push(poly([A[0], A[1], B[1], B[0]], `fill="#EAD9AE" stroke="#6B5A3A" stroke-width="0.7" ${NS}`)); });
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
  (R.pmr.layout.braces || []).forEach(q => { if (!q.a || !q.b) return; const k = brKind(R, q), K = BR_KINDS.find(x => x.k === k); if (!K || VZ.brOn[k] === false) return;
    out.push(`<line x1="${q.a[0].toFixed(1)}" y1="${(-q.a[1]).toFixed(1)}" x2="${q.b[0].toFixed(1)}" y2="${(-q.b[1]).toFixed(1)}" stroke="${K.css}" stroke-width="${opt.out ? 1.6 : 2.2}" stroke-linecap="round" ${k === 'sp' ? '' : 'stroke-dasharray="7 3"'} ${NS}/>`); });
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
  const SPP = spPlanSvg(R, fs, opt.out ? 2.6 : 1); out.push(SPP.svg);
  // rezy: čiara rezu s písmenami a šípkami smeru pohľadu
  spRezy().forEach(z => { const d = [z.b[0] - z.a[0], z.b[1] - z.a[1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], n = [-u[1] * (z.flip ? -1 : 1), u[0] * (z.flip ? -1 : 1)], ext = fs * 1.2;
    const A = [z.a[0] - u[0] * ext, z.a[1] - u[1] * ext], B = [z.b[0] + u[0] * ext, z.b[1] + u[1] * ext], P2 = q => `${q[0].toFixed(1)},${(-q[1]).toFixed(1)}`;
    out.push(`<g class="rez"><polyline points="${P2(A)} ${P2(B)}" fill="none" stroke="#C0392B" stroke-width="1.6" stroke-dasharray="14 4 2 4" ${NS}/>${[A, B].map(q => { const t = [q[0] + n[0] * fs * 1.1, q[1] + n[1] * fs * 1.1]; return `<polyline points="${P2(q)} ${P2(t)}" fill="none" stroke="#C0392B" stroke-width="2.4" ${NS}/><polygon points="${P2(t)} ${P2([t[0] - n[0] * fs * 0.45 + u[0] * fs * 0.25, t[1] - n[1] * fs * 0.45 + u[1] * fs * 0.25])} ${P2([t[0] - n[0] * fs * 0.45 - u[0] * fs * 0.25, t[1] - n[1] * fs * 0.45 - u[1] * fs * 0.25])}" fill="#C0392B"/><text x="${(q[0] - u[0] * fs * 0.2 * (q === A ? 1 : -1) - n[0] * fs * 0.7).toFixed(1)}" y="${(-(q[1] - u[1] * fs * 0.2 * (q === A ? 1 : -1) - n[1] * fs * 0.7)).toFixed(1)}" font-size="${(fs * 1.1).toFixed(0)}" font-weight="700" fill="#C0392B" text-anchor="middle" dominant-baseline="central" font-family="Geist, Arial, sans-serif">${esc(z.n)}</text>`; }).join('')}</g>`); });
  return {inner: out.join(''), vb, used: SPP.used, fs, items};
}
function planView(box) {
  const PB = planBuild(); if (!PB) { box.innerHTML = '<div class="vzk-empty">Pôdorys je prázdny.</div>'; return; } const vb = PB.vb;
  box.innerHTML = `<svg class="vzk-svg paper" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" text-rendering="geometricPrecision">${PB.inner}</svg>${spLegendHtml(PB.used)}<div class="vzk-hint">kolieskom priblížiť · stredným tlačidlom posun (dvojklik = celé) · klik na väzník = výber</div>`;
  const svg = box.querySelector('svg'); panZoom(svg, vb);
  svg.addEventListener('click', ev => { const g = ev.target.closest('[data-mk]'); select(g ? g.dataset.mk : null, true); });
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
function chkView(box) {
  const R = VZ.R, C = R.chk, U = VZ.used || {};
  const rows = R.types.map(T => { const c = C[T.mark], nc = c.cut.length, ok = c.cut.filter(x => x.ok).length, cn = c.count;
    const bad = c.cut.filter(x => !x.ok).map(x => `${x.label}: ${x.miss === 'pdf' ? 'nie je v pořezovej schéme' : [x.okL === false ? 'dĺžka ' + (x.our.len || []).join('/') + ' ↔ ' + (x.pdf && x.pdf.len) : '', x.okC === false ? 'stredová ' + (x.our.lenC || []).join('/') + ' ↔ ' + (x.pdf && x.pdf.lenC) : '', x.okN === false ? 'počet ' + (x.our.n * 1) + ' ↔ ' + (x.pdf && x.pdf.total) : '', x.okS === false ? 'prierez' : ''].filter(Boolean).join(', ')}`);
    const info = c.pmrDiff ? `projekt .pmr ≠ výroba: ${c.pmrDiff.n !== cn.plan ? 'v .pmr ' + c.pmrDiff.n + ' ks' : ''}${c.pmrDiff.n !== cn.plan && c.pmrDiff.max > 1.5 ? ', ' : ''}${c.pmrDiff.max > 1.5 ? 'tvar inak až o ' + fm(c.pmrDiff.max, 0) + ' mm' : ''}` : '';
    if (c.mxf) c.mxf.bad.forEach(b => bad.push(`MXF ${b.label}${b.bev ? ' (úkos)' : ''}: ${fm(b.dev, 1)} mm`)); if (c.plates && !c.plates.ok) bad.push('dosky: ' + c.plates.rows.filter(r => r.our !== r.pdf).map(r => r.k.replace('|', ' ') + ' ' + r.our + '↔' + r.pdf).join(', '));
    return `<tr class="${c.ok ? '' : 'bad'}" data-mk="${esc(T.mark)}"><td><b>${esc(T.mark)}</b></td><td class="r">${cn.plan}</td><td class="r">${cn.pdf ?? '–'}</td><td class="r">${cn.tl ?? '–'}</td><td class="r">${R.useMx ? 'podľa MXF' : c.mxf ? fm(c.mxf.max, 1) + ' mm' : '–'}</td><td class="r">${nc ? ok + ' / ' + nc : '–'}</td>
      <td class="r">${c.plates ? (c.plates.ok ? '✓' : '✗') : '–'}</td><td class="r">${c.cut.length && c.cut.every(x => x.okA !== false) ? '✓' : c.cut.length ? '✗' : '–'}</td><td class="st ${c.ok ? 'ok' : 'bad'}">${c.ok ? '✓' : '✗'}</td><td class="ds">${bad.map(esc).join('<br>')}${info ? `${bad.length ? '<br>' : ''}<span class="vzk-inf">${esc(info)}</span>` : ''}</td></tr>`; }).join('');
  box.innerHTML = `<div class="vzk-chk">${R.useMx ? '<p><b>Väzníky sú podľa výroby (MXF)</b> – tvary, dosky a počty presne ako sa vyrobia. Steny, pomúrnice a zavetrenie sú z .pmr. Kde sa uložený projekt .pmr líši od výroby (neskoršie úpravy pred výrobou), je to uvedené sivo.</p>' : ''}<p>Strecha z <b>${esc(U.pmr ? U.pmr.rel : '')}</b> porovnaná s výrobnými podkladmi: ${U.mxf ? '<b>MXF</b> (každý kus v priestore – všetky vrcholy prútov aj úkosy)' : 'MXF nie je'}, ${U.vv ? '<b>výrobný výkres</b> (pořezové schéma – dĺžky, uhly, prierezy, počty; výkaz – styčníkové dosky)' : 'výrobný výkres nie je'}, ${U.tl ? '<b>TrussList</b> (počty)' : 'TrussList nie je'}.</p>
    <table class="vzk-tab"><thead><tr><th>Väzník</th><th class="r">ks pôdorys</th><th class="r">ks výkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">prúty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>✓</th><th>rozdiely</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="vzk-note">Tolerancia: dĺžky ±1 mm (výkres zaokrúhľuje na mm), uhly ±0,25°, MXF 1,5 mm.</p></div>`;
  box.querySelectorAll('[data-mk]').forEach(tr => tr.onclick = () => { VZ.sel = tr.dataset.mk; VZ.view = 'truss'; draw(); });
}

// pre testy
if (typeof window !== 'undefined') window.__vaz = {VZ, SPS, v3: () => V3, load: vzkLoad, view: v => { VZ.view = v; draw(); }, select: mk => select(mk, false)};
