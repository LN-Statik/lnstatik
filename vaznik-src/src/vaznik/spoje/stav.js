/* SPOJE – STAV ZÁKAZKY: SPS (otvorená zákazka, výber, nastavenia), načítanie / uloženie spojov na server, krok späť / dopredu, záloha v zariadení. Bez kreslenia. */
import {contacts, POME, ZAVE} from './spoje.js';
import {setFax} from '../statika/ec5.js';
import {SPP} from './spravidla.js';
import {lib, setJobTy, jobTy, skOf, noteUse} from './spkat.js';
export function spUsedKd(R, t) { const C = contacts(R), by = Object.fromEntries(C.map(c => [c.key, c])), s = SPS.SP.list.find(x => x.t === t && by[x.key]); return s ? by[s.key].kd : null; }
export function spRezy() { return SPS.SP.rezy || (SPS.SP.rezy = []); }
export function spRezSave() { spSave(); }
export function spSaveStat() { spSave(); }


export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
export const spView = () => { const v = SPS.mod ? (SPS.viewM || 'pri') : (SPS.view || 'plne'); return v === 'kon' ? 'plne' : v; };      /* 14. 12. používateľ: Kontrola zrušená – len Plné a Priesvitné */
export const SPS = {zk: '', SP: {v: 1, list: []}, on: false, T: null, P: null, sel: null, msel: [], tab: 'ty', flt: '', err: '', xray: false};
/* 14. 12.: farby čiar statiky podľa druhu prvku (predpona) + názov do legendy */
/* 14. 12. používateľ: „zaťaženia sprav ikonkami“ */
/* podpery (14. 12.) – spoločné pre vrstvu aj lištu */
export const SUP_D = ['X', 'Y', 'Z', 'RX', 'RY', 'RZ'], SUP_PRE = {k: {X: 't', Y: 't', Z: 't', RX: 'f', RY: 'f', RZ: 'f'}, p: {X: 'f', Y: 't', Z: 't', RX: 'f', RY: 'f', RZ: 'f'}, v: {X: 't', Y: 't', Z: 't', RX: 't', RY: 't', RZ: 't'}, s: {X: 't', Y: 't', Z: 's', RX: 'f', RY: 'f', RZ: 'f'}};
export const SUP_N = {k: 'Pevný kĺb', p: 'Posuvný kĺb', v: 'Vetknutie', s: 'Pružná'};
export const supL = () => { SPS.SP.sup = SPS.SP.sup || []; return SPS.SP.sup; };
export const supAt = (k, i) => (SPS.SP && SPS.SP.sup || []).find(x => x.k === k && x.i === i);
export const supKind = u => { const d = u.d || {}; return SUP_D.every(q => d[q] === 't') ? 'v' : d.Z === 's' || d.X === 's' || d.Y === 's' ? 's' : d.X === 't' && d.Z === 't' ? 'k' : d.Z === 't' ? 'p' : 'x'; };
export const ANAIC = {sup: '<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="3" r="1.6"/><path d="M9 4.6 4.5 11h9z"/><path d="M2.5 13.5h13"/></svg>', pt: '<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5v9M6 7.5l3 3 3-3"/><path d="M2 14h14"/><circle cx="9" cy="14" r="1.4" fill="currentColor" stroke="none"/></svg>', ln: '<svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2h16"/><path d="M4 2v8M2.6 8.6 4 10l1.4-1.4M10 2v8M8.6 8.6 10 10l1.4-1.4M16 2v8M14.6 8.6 16 10l1.4-1.4"/><path d="M1.5 13.5h17" stroke-width="1.6"/></svg>', del: '<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1.5v8M3.5 7 6 9.5 8.5 7"/><path d="M2 13.5h8"/><path d="M12 5l4.5 4.5M16.5 5 12 9.5" stroke="#E06A6A"/></svg>'};
export const ANA_EL = {V: 0xE8B464, N: 0x35D07F, PN: 0xFF5C5C, K: 0xA07CFF, NK: 0xFFD83A, UK: 0x22D3EE, W: 0xFF5FD2, O: 0xB8C4D0, T: 0xA3E635, GL: 0xD6C7A8, OF: 0xB8C4D0, HK: 0xC9A8FF, PK: 0x7E5BD6, P: 0xC08A5A, PM: 0xC08A5A, S: 0x8FA3B8, SM: 0x8FA3B8, PP: 0x9C8A72, _: 0xE2E8F0};      /* 19. 12. používateľ: „pri hociakej streche vždy rovnaké farby – fialové = krokva“: farba podľa druhu prvku (predpony), pevne pre všetky predpony zo zoznamu */      /* 14. 12.: sýtejšie – nesplývajú so zaťažením */
/* 14. 12. používateľ: nastavenia popisov a hodnôt zaťaženia „ktoré si viem prednastaviť“ – pamätajú sa v prehliadači */
export const anaOpt = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('lnsm_ana_opt') || '{}'); } catch (e) { /* nič */ } return Object.assign({pE: 1, pN: 1, pB: 1, zV: 1, pH: 1}, o); };
export const anaOptSet = (k, v) => { const o = anaOpt(); o[k] = v; try { localStorage.setItem('lnsm_ana_opt', JSON.stringify(o)); } catch (e) { /* nič */ } };
export const ANA_ELN = {V: 'väzník', N: 'námetok', PN: 'nárožák', K: 'krokva', NK: 'nárožná krokva', UK: 'úžlabová krokva', W: 'zavetrovací väzník', O: 'okapová fošňa', T: 'plochý väzník', GL: 'štítový rebrík'};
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
    LAST = snapSP(); jobVersions();
  } catch (e) { SPS.err = 'Spoje sa nepodarilo načítať: ' + e.message + ' – úpravy sa neuložia, kým sa načítanie nepodarí.'; } }
export let SAVE_N = 0, SAVE_BUSY = false, LAST = null;
export const spBaseline = () => { LAST = snapSP(); };      /* aktuálny stav = základ pre krok späť (bez zápisu do histórie) */
// zákazka ostáva na verzii detailu, s ktorou bola navrhnutá; novšie verzie v databáze sa ponúknu na aktualizáciu
function jobVersions() { const snap = SPS.SP.tys || {}, base = lib(true), m = {}; SPS.outdated = [];
  Object.entries(snap).forEach(([id, v]) => { const b = base.ty[id]; if (b && (b.ver || 1) > (v.ver || 1) && SPS.SP.list.some(s => s.t === id)) { m[id] = v; SPS.outdated.push(id); } }); setJobTy(m); }
export function spUpdateTypes(ids) { const m = Object.assign({}, jobTy()); (ids || Object.keys(m)).forEach(id => { delete m[id]; }); setJobTy(m); SPS.outdated = Object.keys(m); spSave(); }
// krok späť / dopredu (v rámci otvorenej zákazky)
const UNDO = [], REDO = [];
/* 17. 12. používateľ: „Ctrl+Z naspäť, Ctrl+Y dopredu“ – krok späť zahŕňa aj úpravy statiky (prúty, podpery, zaťaženie), nielen spoje */
/* 17. 12. používateľ („ortho os pomúrnice – väzník spravil blbo“): úprava z rezu patrí k tvaru väzníka, z ktorého vznikla – keď sa väzník prepočíta (strecha, pomúrnica), stará úprava sa nepoužije */
export const geoSig = S => { let h = 0; const t = (S.members || []).map(m => (m.axis || []).map(v => Math.round(v / 2)).join(',')).join(';'); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (S.members || []).length + ':' + (h >>> 0).toString(36); };
export const geoFor = (S, k) => { try { if (!SPS._geoLive && S && (S.members || []).length === 1 && SPS._drwEl) { const D = SPS._drwEl(S.tm); if (D && D.d && !D.d.tpl) return [{}, {}]; } } catch (e) { /* nič */ }      /* 18. 12. (stav používateľa: stará úprava z rezu „K2 mv −385…5820“): nakreslený prút sa upravuje priamo v modeli – staré úpravy z rezu sa naň nepoužijú (inak by v reze vyzeral inak ako v modeli) */
  const G = (SPS.SP && SPS.SP.geo) || {}, ok = g => g && g.sig && g.sig === geoSig(S) ? g : {};      /* bez podpisu (staré skúšobné úpravy z 17. 12.) sa nepoužije */ return [ok(G[S.tm]), ok(G['#' + k])]; };
SPS._geoSig = geoSig;
export const snapSP = () => JSON.stringify({l: SPS.SP.list || [], g: SPS.SP.geo || null, z: SPS.SP.zat || null, s: SPS.SP.sup || null});
const restSP = v => { const o = JSON.parse(v); SPS.SP.list = o.l || []; ['geo', 'zat', 'sup'].forEach((k, i) => { const x = o[['g', 'z', 's'][i]]; if (x == null) delete SPS.SP[k]; else SPS.SP[k] = x; }); };
function track() { const cur = snapSP(); if (LAST != null && LAST !== cur) { UNDO.push(LAST); if (UNDO.length > 80) UNDO.shift(); REDO.length = 0; } LAST = cur; }
export function spUndo() { if (!UNDO.length) return false; REDO.push(snapSP()); const v = UNDO.pop(); restSP(v); LAST = v; SPS.sel = null; SPS.msel = []; spSaveRaw(); return true; }
export function spRedo() { if (!REDO.length) return false; UNDO.push(snapSP()); const v = REDO.pop(); restSP(v); LAST = v; SPS.sel = null; SPS.msel = []; spSaveRaw(); return true; }
export const spCan = () => ({u: UNDO.length, r: REDO.length});
export function spStatus(t, bad) { SPS.st = t; SPS.stBad = !!bad; try { window.dispatchEvent(new CustomEvent('lnsvz-status', {detail: {t, bad: !!bad}})); } catch (e) { /* nič */ } }
export function spSave() { track(); spSaveRaw(); }
export function spSaveRaw() { if (SPS.ro) return; if (Object.keys(POME.m).length) SPS.SP.pom = POME.m; else delete SPS.SP.pom; if (Object.keys(ZAVE.mv).length || Object.keys(ZAVE.del).length || ZAVE.add.length) SPS.SP.zav = {mv: ZAVE.mv, del: ZAVE.del, add: ZAVE.add}; else delete SPS.SP.zav; if (!SPS.ok) { spStatus('Spoje sa nenačítali – zmena sa neuloží', true); return; }
  try { const Lb = lib(), m = {}; const ids = new Set(); (SPS.SP.list || []).forEach(e => { if (e.pr) ids.add(e.pr); (e.acc || []).forEach(a => ids.add(a.pr)); if (e.t && Lb.ty[e.t]) Lb.ty[e.t].it.forEach(q => ids.add(q.pr)); }); ids.forEach(id => { const x = skOf(Lb.pr[id]); if (x) m[id] = x.c; }); try { noteUse([...ids], SPS.zk); } catch (e) { /* nič */ } SPS.SP.skmap = m; const tys = {}; new Set((SPS.SP.list || []).map(e => e.t).filter(Boolean)).forEach(id => { const t = Lb.ty[id]; if (t) { const c = JSON.parse(JSON.stringify(t)); delete c.hist; delete c.job; delete c.newer; delete c.own; tys[id] = c; } }); SPS.SP.tys = tys; } catch (e) { /* bez skladu */ }
  const force = !!SPS.forceEmpty && !(SPS.SP.list || []).length; SPS.forceEmpty = false;
  if (!(SPS.SP.list || []).length && SPS.n0 > 5 && !force) { console.warn('spoje: prázdny zoznam sa neukladá (načítaných ' + SPS.n0 + ')', new Error().stack); return; }      /* 13. 12.: poistka – zmazanie všetkých spojov naraz sa neukladá ani nezálohuje */
  bkSet(SPS.zk, {rev: SPS.rev, SP: SPS.SP, t: Date.now()}); spStatus('Ukladám…'); clearTimeout(SAVE_T);
  SAVE_T = setTimeout(async function go() { if (SAVE_BUSY) { SAVE_T = setTimeout(go, 300); return; } const n = ++SAVE_N, zk = SPS.zk; SAVE_BUSY = true;
    try { const r = await API(Object.assign({op: 'sp_save', zk, data: SPS.SP, rev: SPS.rev}, force ? {force: true} : {}));      /* prázdne len keď spoje v 3D vyprázdnil prázdny pôdorys (zámerne) */ if (zk !== SPS.zk) return; SPS.rev = r.rev || SPS.rev + 1; if (n === SAVE_N) { bkSet(zk, null); spStatus('Uložené'); } SPS.err = ''; }
    catch (e) { if (/zmenil|409/.test(e.message) || e.st >= 400 && e.st < 500 && e.st !== 408 && e.st !== 429) { if (/zmenil/.test(e.message)) SPS.ok = false; SPS.err = e.message; spStatus('Neuložené: ' + e.message, true); return; }      /* 13. 12.: chyba, ktorú opakovanie nevyrieši – povedať prečo, neskúšať donekonečna */

      SPS.err = 'Spoje sa zatiaľ neuložili (' + e.message + ') – skúšam znova, zmeny sú zálohované v tomto zariadení.'; spStatus('Neuložené (' + e.message + ') – skúšam znova', true); SAVE_T = setTimeout(go, 5000); } finally { SAVE_BUSY = false; } }, 400); }
export const uid = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
