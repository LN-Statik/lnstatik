// ================================================================== VÄZNÍK – zákazka z exportu Pamir (.ifc + .dxf + .json)
// Program robí len: načítanie 3 podkladov → 2D pôdorys so symbolmi (pravidlá 2D) → Výkres A3 → 3D náhľad → Spojovací (Sklad, Montáž).
// Staré časti (.pmr, MXF, výrobné PDF, statika, výkres väzníka, kontrola, výstupy) boli zmazané 19. 12. (len v histórii gitu), nie sú súčasťou programu.










import {mountRail} from './lista.js';
import {braceKind} from '../model/zavetrenie.js';
import {contacts, platesOf, POME, lowBlocked} from '../spoje/spoje.js';
import {navrh2d, whoEnds} from '../2d/navrh2d.js';

import {objAt, objInfo, vaznikyObj} from '../model/objekty.js';




import {SPS, spInit, spUndo, spRedo} from '../spoje/stav.js';

import {spSaveStat} from '../spoje/stav.js';

import {lib as spLib} from '../spoje/spkat.js';
import {call} from '../../spolocne/api.js';


import {pfxDialog} from '../vystupy/predpony.js';
import {wheelKind} from '../3d/wheel.js';
import {diskOk, diskInfo, diskPick, diskClear, diskDir, diskJobs, diskBuf} from './disk.js';

import {newpAll, progHtml, vzkLoad, newpAdd} from './nacitanie.js';
import {upd3d, bgCur, disposeV3, view3d} from './scena3d.js';
import {rectOf} from '../../spolocne/rect.js';

export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
export const LS = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* nič */ } };


// stav karty (ostáva pri prepínaní kariet; dáta zákazky sa nemenia)
const PAR = (() => { try { return window.VZHOST || null; } catch (e) { return null; } })();      /* 12. 12.: samostatný Väzník – zákazky, rola, predpony zo servera (tectum/host.js), nie z Tectumu */
export const ROLE = (() => { try { return PAR && PAR.vazRole ? PAR.vazRole() : 'pro'; } catch (e) { return 'view'; } })();
export const VZ = {top: LS('lnsm_vzk_top') === '1', work: ROLE === 'pro',      /* projektant vždy v pracovnom režime – prepínač Prehliadač zrušený (3. 12. používateľ: „prehliadač daj preč, nech iba pracovný priestor“) */  pick: false, zk: LS('lnsm_vzk'), busy: false, msg: '', find: null, used: {}, R: null, sel: null, view: '3d',      /* po načítaní vždy Spoje (1. 12.) */ err: '', brOn: (() => { try { return JSON.parse(LS('lnsm_vzk_br') || '{}') || {}; } catch (e) { return {}; } })()};
SPS.on = true;      /* režim Strecha zrušený – 3D je vždy Spoje */
// druh zavetrenia (raz na načítanú strechu)
const BKC = new WeakMap();
export const brKind = (R, q) => { if (!BKC.has(q)) BKC.set(q, braceKind(R, q)); return BKC.get(q); };
export let HOST = null, V3 = null;
export const setV3 = x => { V3 = x; };      /* 3D scéna (scena3d.js) sa sem zapíše, keď vznikne / zanikne */

export async function api(body, bin) {
  const r = await call('/vaz', {method: 'POST', body: JSON.stringify(body)});
  if (bin && r.ok && (r.headers.get('Content-Type') || '').startsWith('application/octet-stream')) return r.arrayBuffer();
  const d = await r.json().catch(() => ({error: 'neplatná odpoveď servera (' + r.status + ')'}));
  if (d.error) throw Object.assign(new Error(d.error), {st: r.status}); return d;
}
export async function devUp(zk, L) { for (const f of L.filter(Boolean)) { try { const key = 'lnsm_devup|' + zk + '|' + f.rel; if (LS(key) === String(f.t || '')) continue; const u8 = new Uint8Array(await fileBuf(f.p)); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    await api({op: 'dev_put', zk, rel: f.rel, data: btoa(s)}); LSset(key, String(f.t || '')); } catch (e) { console.warn('kópia podkladov na server', f && f.rel, e); } } }
export const fileBuf = p => p && typeof p === 'object' && p.getFile ? diskBuf(p) : api({op: 'file', p, id: ((VZ.find && VZ.find.files || []).find(f => f.p === p) || {}).id}, true);      /* 4. 12.: aj podľa ID súboru v OneDrive */      /* p = handle súboru z vlastného priečinka projektov */
spInit(b => api(b));

// ------------------------------------------------------------------ stránka
export function vzkOpen(page) { HOST = page; draw(); }

const PODS = () => { const U = VZ.used || {}; if (U.ifc) return [[U.ifc, '3D model (.ifc)'], [U.pd, 'Pôdorys (.dxf)'], [U.pj, 'Export strechy (.json)'], [U.bvx, 'Píla (.BVX)']];      /* 11. 12.: export Pamiru – stačia tieto tri */ return [[U.pmr, 'Projekt (.pmr)'], [U.mxf, 'MXF – výroba'], [U.vv, 'Výrobný výkres'], [U.tl, 'TrussList'], [U.vk, 'Výkres krovu' + (U.vk && U.vk.kind && U.vk.kind !== 'výrobný' ? ' (' + U.vk.kind + ')' : '')], [U.v3d, '3D výkres'], [U.mat, 'Materiál .xlsx'], [U.laser && U.laser.length ? U.laser : null, 'Laser DXF' + (U.laser && U.laser.length ? ' (' + U.laser.length + ')' : '')]]; };
/* 12. 12.: podklady v poriadku = .ifc, .dxf, .json načítané a pomúrnica sedí (.BVX je nepovinný) */
const podOk = (U, R) => U.slice(0, 3).every(x => x[0]) && !(R && R.pom && !R.pom.ok) && !VZ.err;
let KB = null; const kBad = () => { if (KB && KB.R === VZ.R && KB.b === VZ.bvx) return KB.n; let n = 0; try { n = KMOD ? KMOD.nBad({R: VZ.R, pjson: VZ.pjson, bvx: VZ.bvx, used: VZ.used}) : 0; } catch (e) { n = 0; } KB = {R: VZ.R, b: VZ.bvx, n}; return n; };
let KMOD = null; import('../vystupy/kontrola.js').then(m => { KMOD = m; if (VZ.R) draw(); });
function chips() {
  if (!VZ.find) return '';
  return PODS().map(([f, t]) => `<li class="${f ? 'ok' : ''}" title="${esc(f ? (Array.isArray(f) ? f.map(x => x.rel).join('\n') : f.rel) : 'nenájdené')}"><i>${f ? '✓' : '–'}</i>${esc(t)}</li>`).join('');
}
// pracovné prostredie: režimy podľa postupu práce (Strecha → Spoje → Pôdorys / Väzník → Výpis → Kontrola)

/* 11. 12. používateľ: „všetko staré daj preč, nech to nie je súčasťou programu“ – Väzník (výkres), Výpis, Výstupy, Kontrola, Statika, starý loader sú v archiv/ */

export const P2D = import('../2d/plan2d.js'); export let P2M = null; P2D.then(m => { P2M = m; }).catch(() => {}); export const lyLocked = n => { const L = P2M && P2M.plan2dLock ? P2M.plan2dLock() : null; return !!(L && L.has(n)); }; SPS._lyLocked = lyLocked;      /* hladiny zamknuté v 2D platia pre výber všade */      /* 2D sa načíta hneď pri štarte – prepnutie bez čakania */      /* 3. 12. používateľ: „tú statiku zatiaľ vypni“ – kód ostáva, len sa neponúka */
const MAIN = ['spoje', 'plan'];      /* modelový priestor: 2D · 3D (12. 12.: výkres len v Tlači) */
export const modeOf = () => VZ.view === '3d' ? 'spoje' : VZ.view;
export function syncMode() {
  const root = HOST && HOST.querySelector('.vzk'); if (!root) return; const m = modeOf();
  root.className = root.className.replace(/\bm-\w+/g, '').trim() + ' m-' + m;
  root.querySelectorAll('.ws-ver [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); 
}
/* 14. 12. používateľ: prepínač 2D / 3D sa rozsvieti hneď – najprv sa nakreslí len prepínač, plocha (2D / 3D) sa vymení až v ďalšom obraze */
/* 14. 12. používateľ: prepínač na 3 časti – 2D · 3D · väzník (statika = 3D s analytickým modelom) */
/* 17. 12. používateľ: dvojklik na prvok = rez; v hlavičke za prepínačom „› Rez V1“; prepnutie na 2D / 3D rez ukončí */
export let REZ = null; export function rezCrumb(nm) { REZ = nm || null; if (!HOST) return; const sg = HOST.querySelector('.ap-seg'); if (!sg) return; let el = sg.nextElementSibling; if (!el || !el.classList.contains('ap-rez')) { el = document.createElement('span'); el.className = 'ap-rez'; sg.after(el); }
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
export function rbSig() { let z = ''; try { z = (SPS.z2d ? SPS.z2d() || [] : []).map(q => (q.key || '') + '|' + (q.n || q.t || '') + '|' + Math.round(q.x || 0) + ',' + Math.round(q.y || 0)).join(';'); } catch (e) { z = String(Math.random()); }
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
  return (R._ar = null);      /* plocha len zo SURFACES_TABLE v .json (starý výpočet z .pmr/MXF zmazaný) */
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
let PKBG = ''; export function pickBg() { if (!PKBG) { let o = ''; [[260, 220], [1200, 700]].forEach(([cx, cy]) => { for (let k = 0; k < 16; k++) { const p = []; for (let i = 0; i <= 360; i += 4) { const a = i * Math.PI / 180, r = 40 + k * 34 + 18 * Math.sin(a * 3 + k * .45) + 10 * Math.sin(a * 5 - k * .8); p.push((cx + r * Math.cos(a) * 1.3).toFixed(0) + ',' + (cy + r * Math.sin(a) * .85).toFixed(0)); } o += `<polygon points="${p.join(' ')}" stroke-opacity="${k % 5 ? .028 : .05}"/>`; } }); PKBG = `<div class="vz-pkbg" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">${o}</g></svg></div>`; } return PKBG; }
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
export function draw() {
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
  if (R && !PN) mountRail(HOST.querySelector('.ws-main'), HOST);      /* 19. 12.: ľavá lišta s výberom */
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
  HOST.querySelectorAll('[data-pn]').forEach(b => b.onclick = () => { const n = VZ.pn === b.dataset.pn ? null : b.dataset.pn; if (n === 'skl') import('../vystupy/skset.js').then(m => { m.skReset(); panelSet(n); }); else panelSet(n); });
  { const kn = HOST.querySelector('#ws-kn'); if (kn) import('../vystupy/kontrola.js').then(k => k.kontrolaPop(kn, ctxOf())); }
  if (PK) return;
  drawView(); sheetDraw(); pre3d();
}
/* 14. 12. používateľ: „už keď sa načítava projekt, nech sa v pozadí načíta aj 3D“ – 3D sa postaví mimo obrazovky, kým je používateľ v 2D, a odloží sa; prvé prepnutie do 3D je potom hneď */
function pre3d() { const R = VZ.R; if (!R || R.stub || V3 || VZ.view === '3d' || VZ.pre3 === R) return; VZ.pre3 = R;
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(pre3dBuild, {timeout: 4000}) : pre3dBuild()), 1500); }      /* náhradne – ak sa 3D nepostavilo pri načítaní */
export function pre3dBuild() { const R = VZ.R; VZ.pre3 = R; if (!R || R.stub || V3 || VZ.view === '3d' || !HOST || !HOST.isConnected) return; const vb = HOST.querySelector('#vzk-view'), r = vb ? vb.getBoundingClientRect() : {width: window.innerWidth, height: window.innerHeight - 48};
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
  nav.querySelectorAll('.ap-p:not(.ap-tl)').forEach(b => b.onclick = () => { const n = VZ.pn === b.dataset.pn ? null : b.dataset.pn; if (n === 'skl') import('../vystupy/skset.js').then(mm => { mm.skReset(); panelSet(n); }); else panelSet(n); }); }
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
  if (k === 'spo') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close; import('../spoje/spojepanel.js').then(m => m.spojeView(el, cx, () => { if (VZ.pn === k) { const sc = el.querySelector('.ap-scr'), y = sc ? sc.scrollTop : 0; m.spojeView(el, cx, redo, close).then(() => { const s2 = el.querySelector('.ap-scr'); if (s2) s2.scrollTop = y; }); } }, close)); }      /* 12. 12.: okno v strede, model stmavený (variant 04) */
  /* 12. 12. používateľ: Sklad a Protokoly v rovnakom štýle ako Spoje – okno v strede, karty v hlavičke, model stmavený */
  else if (k === 'skl' || k === 'pro') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close;
    const shell = (title, tabs) => `<div class="sj-w"><header class="sj-h"><b>${title}</b>${tabs ? `<nav class="sj-tabs">${tabs}</nav>` : ''}<button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd" id="ap-bd"></div></div>`;
    if (k === 'skl') import('../vystupy/skset.js').then(m => keep(() => { const h = m.skSetHtml(), i = h.indexOf('</nav>'), nav = h.slice(h.indexOf('>') + 1, i), body = h.slice(i + 6); el.innerHTML = shell('Sklad', nav); const bd = el.querySelector('#ap-bd'); bd.innerHTML = body; const sc = bd.querySelector('.sk-sec'); if (sc) sc.classList.add('ap-scr'); m.skSetWire(el, redo); el.querySelector('[data-jx]').onclick = close; }));
    else import('../vystupy/protokoly.js').then(m => keep(() => { el.innerHTML = shell('Protokoly'); m.protView(el.querySelector('#ap-bd'), cx, redo); el.querySelector('[data-jx]').onclick = close; })); }
  else if (['spr', 'spv', 'spx', 'zat', 'kom'].includes(k)) { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close;      /* 14. 12.: statika – Projekt, Prvky, Zaťažovacie stavy, Kombinácie */
    import('../statika/statzat.js').then(mm => { if (VZ.pn !== k) return; const f = {spr: mm.projView, spv: mm.prvkyView, spx: mm.prierezyView, zat: mm.zatView, kom: mm.kombView}[k]; f(el, VZ.R, () => { redo(); try { V3 && V3.spL.rebuild(); } catch (e) { /* nič */ } }, close); }); }
  else if (k === 'tla') { const close = () => panelSet(null), dm = HOST.querySelector('#ap-dim'); if (dm) dm.onclick = close; el.innerHTML = `<div class="sj-w"><header class="sj-h"><b>Tlač</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd" id="ap-bd"></div></div>`; el.querySelector('[data-jx]').onclick = close; if (SPS.ana) { el.querySelector('.sj-h b').textContent = 'Report statiky'; import('../statika/statreport.js').then(m => m.repView(el.querySelector('#ap-bd'), VZ.R)); } else import('../vystupy/tlac.js').then(m => m.tlacView(el.querySelector('#ap-bd'), cx)); }      /* 14. 12.: v statike report ako v SCIA – len statika */      /* 12. 12.: Tlač v rovnakom okne ako ostatné */
}
export function select(mk, redraw) { if (!VZ.work && VZ.view === '3d' && V3 && V3.vwPick) { V3.vwPick(mk); return; }      /* prehliadač: klik na väzník = izolácia */
  return select0(mk, redraw); }
function select0(mk, redraw) { VZ.sel = mk; VZ.autoSel = false; if (redraw && VZ.view !== 'truss') { HOST.querySelectorAll('[data-mk]').forEach(tr => tr.classList.toggle('on', tr.dataset.mk === mk)); if (VZ.view === '3d' && V3) V3.sel(mk); else drawView(); } else draw(); }
function drawView() {
  const box = HOST.querySelector('#vzk-view'); if (!box) return;
  if (VZ.view === '3d') { if (!SPS.ana && HOST && HOST._anaSet) HOST._anaSet(true);      /* 19. 12.: 3D aj 2D vždy v statickom priestore (tmavé pozadie) – aj hneď po načítaní zákazky */ view3d(box); if (V3 && V3.pretty) { V3.pretty(true); V3.bg(bgCur()); } const c = VZ._cam3; VZ._cam3 = null; if (c && V3 && V3.cam && V3.ctl && !VZ.top) { V3.cam.position.copy(c.p); V3.ctl.target.copy(c.t); V3.ctl.update(); V3.need && V3.need(); } if (VZ.top && V3 && V3.top) V3.top(true); }      /* 3D nanovo po zmene v 2D – pohľad ostane */
  else planView(box);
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
  const pt = ev => { const r = rectOf(svg), s = Math.max(vb[2] / r.width, vb[3] / r.height), ox = (r.width * s - vb[2]) / 2, oy = (r.height * s - vb[3]) / 2; return [vb[0] - ox + (ev.clientX - r.left) * s, vb[1] - oy + (ev.clientY - r.top) * s, s]; };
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
/* 20. 12. používateľ: „čo je v 2D, má byť aj v 3D“ – hladiny v 3D potrebujú pôdorys; keď 2D ešte nebolo otvorené, pripraví sa bokom (nezobrazený) */
if (typeof window !== 'undefined') window.__vzP2warm = () => { if (window.__p2hl || !VZ.R || VZ._p2w === VZ.R || OVL || VZ.top) return; const R0 = VZ.R; VZ._p2w = R0; setTimeout(() => { if (VZ.R !== R0 || window.__p2hl || OVL || VZ.top || VZ.busy) { VZ._p2w = null; return; } plan2dOpen(document.createElement('div')); setTimeout(() => { try { if (SPS._redraw) SPS._redraw(); } catch (e) { /* nič */ } }, 900); }, 1500); };      /* 20. 12. používateľ: „strecha sa otvorí bez popisov, po 3–4 s sa objavia“ – pomocný pôdorys sa nestavia naraz s výkresom 2D (len v 3D, s odstupom) */
const p2opts = o => o;
/* 19. 12. používateľ: VÝKRES NAD 2D (krok 2) – ten istý výkres (symboly, čiary, kóty, hladiny, náhľady, knižnica spojov) leží nad modelom zhora;
   pohľad riadi kamera 3D (koliesko, stredné tlačidlo), výkres ju len nasleduje – symboly majú svoju veľkosť v mm, pri oddialení sa zmenšia */
export let OVL = null;
export function ovlSync() { if (!OVL || !OVL.svg || !V3 || !V3.cam) return; const top = Math.abs(V3.cam.up.y - 1) < 1e-6; OVL.el.style.display = top ? '' : 'none'; if (!top) return;      /* v reze výkres zhora skrytý */ const cam = V3.cam, cv = V3.renderer.domElement, r = rectOf(cv); if (!r.width || !r.height) return; const D = cam.position.z - V3.ctl.target.z, h = 2 * D * Math.tan(cam.fov * Math.PI / 360) * 1000, w = h * r.width / r.height, cx = cam.position.x * 1000, cy = cam.position.y * 1000;
  const sr = rectOf(OVL.svg), dx = (sr.left + sr.width / 2 - r.left - r.width / 2) * w / r.width, dy = (sr.top + sr.height / 2 - r.top - r.height / 2) * h / r.height, k = Math.max(sr.width / r.width, sr.height / r.height) || 1;
  OVL.svg.setAttribute('viewBox', `${(cx + dx - w * k / 2).toFixed(2)} ${(-cy + dy - h * k / 2).toFixed(2)} ${(w * k).toFixed(2)} ${(h * k).toFixed(2)}`); }
function ovlPanZoom(svg) { if (!OVL) return; OVL.svg = svg; const cv = V3.renderer.domElement, fw = (t, ev) => { try { cv.dispatchEvent(new PointerEvent(t, ev)); } catch (e) { /* nič */ } };
  svg.addEventListener('wheel', ev => { ev.preventDefault(); ev.stopPropagation(); cv.dispatchEvent(new WheelEvent('wheel', ev)); }, {passive: false});
  let nav = false; svg.addEventListener('pointerdown', ev => { if (ev.button !== 1) return; nav = true; ev.preventDefault(); ev.stopImmediatePropagation(); fw('pointerdown', ev); }, true);
  svg.addEventListener('pointermove', ev => { if (nav) { ev.stopImmediatePropagation(); fw('pointermove', ev); } }, true);
  svg.addEventListener('pointerup', ev => { if (nav) { nav = false; ev.stopImmediatePropagation(); fw('pointerup', ev); } }, true);
  svg.style.pointerEvents = 'none'; ovlSync(); requestAnimationFrame(ovlSync); }
/* 20. 12. používateľ: „z 3D do 2D sa prvky a popisy objavia s oneskorením“ – výkres nad 2D sa pri odchode do 3D len skryje a pri návrate ukáže hneď (nový sa stavia len pri zmene modelu) */
const ovlKey = () => [VZ.R && (VZ.R._ovk || (VZ.R._ovk = Math.random())), SPS.SP && (SPS.SP.list || []).length, SPS.SP && JSON.stringify((SPS.SP.drw || []).map(d => [d.id, d.A, d.B, d.P, d.hw, d.t])).length, SPS.rev || 0].join('|');
export function ovlOn(on, keep) { if (!on || !V3 || !V3.box || !VZ.R) { if (OVL) { if (keep && OVL.el.isConnected) { OVL.hid = true; OVL.k = ovlKey(); OVL.el.style.display = 'none'; OVL.el.classList.add('hid'); } else { OVL.el.remove(); OVL = null; } } return; } if (OVL && OVL.el.isConnected && OVL.el.parentNode === V3.box) { if (!OVL.hid) return; OVL.hid = false; OVL.el.classList.remove('hid'); if (OVL.k === ovlKey()) { OVL.el.style.display = ''; ovlSync(); requestAnimationFrame(ovlSync); return; } } if (OVL) OVL.el.remove();
  const el = document.createElement('div'); el.className = 'vz-ovl'; const h = document.createElement('div'); h.className = 'p2-host'; el.appendChild(h); V3.box.appendChild(el); OVL = {el, h, svg: null}; const my = OVL;
  /* 19. 12. používateľ: „spojovací materiál sa pridal o sekundu neskôr ako celá strecha“ – po načítaní sa model ukáže až spolu s výkresom (symboly spojov) */
  const cv = VZ._ovlWait && V3.renderer && V3.renderer.domElement, show = () => { if (cv) cv.style.visibility = ''; VZ._ovlWait = false; }; if (cv) { cv.style.visibility = 'hidden'; setTimeout(show, 3000); }      /* (skryté už od načítania – nacitanie.js) */
  const D = () => window.__vzk && window.__vzk.drw;
  P2D.then(m => { if (OVL !== my) return; m.plan2dView(h, p2opts({zk: VZ.zk, panZoom: ovlPanZoom, dxf: VZ.pd || {text: '', name: '', R: VZ.R, gen: 1}, ro: !VZ.work, load: VZ.load, navrh: !VZ.R.stub ? () => navrh2d(VZ.R) : null, plates: !VZ.R.stub ? () => platesOf(VZ.R) : null, pome: POME, pomSave: () => { spSaveStat(); }, drwList: () => (SPS.SP && SPS.SP.drw) || [],
    ovl: {tool: () => { const d = D(); return d && d.curTool ? d.curTool() : 'vyber'; }, toVyber: () => { const d = D(); if (d && d.toVyber) d.toVyber(); }}})); OVL.m = m; requestAnimationFrame(show); }).catch(show); }
export function ovlMove(ev) { if (!OVL || !OVL.svg || !OVL.m || !OVL.m.plan2dWant) return; OVL.svg.style.pointerEvents = OVL.m.plan2dWant(ev) ? 'auto' : 'none'; }
/* 18. 12. používateľ („posunul som – strecha a šrafa tam ostala“, „má to fungovať dokopy“): zmena modelu v 2D → celý pôdorys nanovo (šrafa stien, obrys strechy) a 3D sa postaví nanovo pri prepnutí */
function plan2dAfter() { VZ._3dDirty = true; setTimeout(() => { VZ._p2keep = true; if (VZ.view !== '3d' && P2H && P2H.isConnected && P2H.parentNode) plan2dOpen(P2H.parentNode); }, 0); }      /* 2D = pôdorys z DXF so symbolmi */

// ------------------------------------------------------------------ KONTROLA proti výrobným podkladom
/* REPORT nad modelom (Spojovací · Rezivo · Plechy) nahradila karta Tlač (12. 12.) */
/* 12. 12. používateľ: po položení vlastného detailu sa neotvorí celé okno Spoje – len malá pomocná tabuľka na zadanie prostriedkov (nad modelom) */
window.addEventListener('vz-spoje', ev => { const id = ev.detail && ev.detail.sel; if (!id || !HOST) return; const main = HOST.querySelector('.ws-main'); if (!main) return;
  let q = HOST.querySelector('#sj-quick'); if (q) q.remove(); q = document.createElement('div'); q.id = 'sj-quick'; q.className = 'sj-quick'; main.appendChild(q);
  const close = () => { q.remove(); document.removeEventListener('pointerdown', out, true); try { window.dispatchEvent(new Event('vz-2d-redraw')); } catch (e) { /* nič */ } };
  const out = e => { if (!q.contains(e.target)) close(); }; setTimeout(() => document.addEventListener('pointerdown', out, true), 50);
  import('../spoje/spojepanel.js').then(m => m.spojeQuick(q, ctxOf(), id, close)); });
window.addEventListener('keydown', ev => { if (ev.key === 'Escape' && VZ.pn && !(ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName))) { ev.preventDefault(); ev.stopPropagation(); panelSet(null); } }, true);      /* Esc zavrie tabuľu */
/* 15. 12. používateľ: Tab už neprepína 2D ⇄ 3D – pri kreslení prepína pracovnú rovinu (kreslenie.js) */
// pre testy
if (typeof window !== 'undefined') window.__vaz = {VZ, SPS, v3: () => V3, load: vzkLoad, view: v => { VZ.view = v; draw(); }, select: mk => select(mk, false)};
try { window.__obj = (x, y) => { const o = objAt(VZ.R, [x, y]); return o && objInfo(o); }; window.__navrh2d = () => navrh2d(VZ.R); window.__who = () => contacts(VZ.R).map(c => [c.tm, c.kd === 'ul' ? 'POM' + c.pi : c.host, (c.at || []).slice(0, 2).map(Math.round), whoEnds(VZ.R, c)]); window.__contacts = () => contacts(VZ.R).map(c => ({key: c.key, kd: c.kd, tm: c.tm, host: c.host, sP: c.sP, ax: c.ax, axJ: c.axJ, end: c.end, at: c.at, lb: lowBlocked(VZ.R, c), endS: c.endS})); window.__walls = () => (VZ.R.pmr.layout.walls || []).map(w => (w.poly || []).map(p => p.map(Math.round))); window.__plates = () => platesOf(VZ.R).filter(Boolean).map(p => ({i: p.i, A: p.A.map(Math.round), B: p.B.map(Math.round), hw: p.hw, q: p.pieces.map(x => x.quad.map(v => v.map(Math.round)))})); } catch (e) { /* test */ }
