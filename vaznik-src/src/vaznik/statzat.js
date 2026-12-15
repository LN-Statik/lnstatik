// ================================================================== STATIKA – ZAŤAŽOVACIE STAVY (14. 12. 2026)
// Používateľ: „ako prvé spravme zaťažovacie stavy“, „dole funkcie pre pridanie zaťažení“, „zaťažovacie stavy chcem mať podľa typu prvkov – prednastavené“.
// Stav = názov, druh (stále / sneh / vietor / úžitkové / iné), plošná hodnota kN/m² (z exportu strechy, ak je) a pre každý druh prvku: kde pôsobí
//   h = horný pás (rovina strechy), d = dolný pás (podhľad), c = celý prvok, '' = nepôsobí.
// Ručné zaťaženia: bodová sila v uzle (kN), spojité na prút (kN/m); smer g = zvislo nadol, l = kolmo na prút.
// Ukladá sa pri zákazke (SPS.SP.zat). Zatiaľ len zadanie a zobrazenie – výpočet a kombinácie pribudnú (STATIKA_PRAVIDLA.md).
import {SPS, spSaveStat} from './spui.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const ZTYP = [['G', 'stále'], ['S', 'sneh'], ['W', 'vietor'], ['Q', 'úžitkové'], ['I', 'iné']];
export const ZCOL = {G: 0xD0D4DA, S: 0x9AD7F0, W: 0xB7E37A, Q: 0xF2D16B, I: 0xE59AD8};
/* 14. 12. používateľ: „pre každý zaťažovací stav prednastavené hodnoty ako v SCII – krátkodobé zaťaženie, kategórie…“
   Vlastnosti stavu: kategória (ψ0/ψ1/ψ2 – EN 1990 tab. A1.1), trieda trvania zaťaženia (kmod – EN 1995-1-1 tab. 3.1, rastlé a lepené drevo; zaradenie čl. 2.3.1.2, tab. 2.2),
   γ (EN 1990 tab. A1.2(B)), skupina (výlučné stavy – kat. H sa nekombinuje so snehom ani vetrom, EN 1991-1-1 čl. 3.3.2(1)). Hodnoty SK NA OVERIŤ. */
export const DUR = [['P', 'stále', 'viac ako 10 rokov – vlastná tiaž'], ['L', 'dlhodobé', '6 mesiacov – 10 rokov – skladovanie'], ['M', 'strednodobé', '1 týždeň – 6 mesiacov – úžitkové'], ['S', 'krátkodobé', 'menej ako 1 týždeň – sneh'], ['I', 'okamžité', 'vietor, mimoriadne']];
export const KMOD = {1: {P: 0.6, L: 0.7, M: 0.8, S: 0.9, I: 1.1}, 2: {P: 0.6, L: 0.7, M: 0.8, S: 0.9, I: 1.1}, 3: {P: 0.5, L: 0.55, M: 0.65, S: 0.7, I: 0.9}};
export const CAT = {
  G: {n: 'stále zaťaženie', typ: 'G', dur: 'P', psi: [1, 1, 1], src: 'EN 1990 – stále'},
  S: {n: 'sneh (do 1000 m n. m.)', typ: 'S', dur: 'S', psi: [0.5, 0.2, 0], src: 'EN 1990 tab. A1.1; trvanie EN 1995-1-1 tab. 2.2 – SK NA OVERIŤ'},
  S1000: {n: 'sneh (nad 1000 m n. m.)', typ: 'S', dur: 'S', psi: [0.7, 0.5, 0.2], src: 'EN 1990 tab. A1.1'},
  W: {n: 'vietor', typ: 'W', dur: 'I', psi: [0.6, 0.2, 0], src: 'EN 1990 tab. A1.1'},
  H: {n: 'kat. H – strechy (údržba)', typ: 'Q', dur: 'S', psi: [0, 0, 0], ex: 'H', src: 'EN 1990 tab. A1.1; EN 1991-1-1 tab. 6.10 – nekombinuje sa so snehom a vetrom (čl. 3.3.2)'},
  A: {n: 'kat. A – obytné plochy (podkrovie)', typ: 'Q', dur: 'M', psi: [0.7, 0.5, 0.3], src: 'EN 1990 tab. A1.1; EN 1991-1-1 tab. 6.2'},
  E: {n: 'kat. E – skladovanie', typ: 'Q', dur: 'L', psi: [1, 0.9, 0.8], src: 'EN 1990 tab. A1.1'},
  I: {n: 'iné premenné', typ: 'I', dur: 'M', psi: [0.7, 0.5, 0.3], src: 'zadané ručne'}};
const catOf = c => c.cat && CAT[c.cat] ? c.cat : c.typ === 'G' ? 'G' : c.typ === 'S' ? 'S' : c.typ === 'W' ? 'W' : c.typ === 'Q' ? 'H' : 'I';
/* vlastnosti stavu pre výpočet: γ, kmod (podľa triedy prevádzky), ψ, skupina */
export function caseProps(c, sc) { const k = catOf(c), C = CAT[k], dur = c.dur || C.dur, psi = Array.isArray(c.psi) && c.psi.length === 3 ? c.psi : C.psi;
  return {cat: k, dur, kmod: (KMOD[String(sc || 2)] || KMOD[2])[dur], psi, gam: (c.typ || C.typ) === 'G' ? 1.35 : 1.5, ex: C.ex || ''}; }

export const ELN = {V: 'väzník', N: 'námetok', PN: 'nárožák', K: 'krokva', NK: 'nárožná krokva', UK: 'úžlabová krokva', W: 'zavetrovací väzník', O: 'okapová fošňa', T: 'plochý väzník', GL: 'štítový rebrík'};
const ROOF = ['V', 'N', 'PN', 'K', 'NK', 'UK', 'T'], LOWER = ['V', 'N', 'PN', 'T'];
export const pre = tm => (String(tm || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase();
const where = (els, P) => Object.fromEntries(els.map(p => [p, P(p)]));

/* 14. 12.: ďalšie stavy na výber – predvolene VYPNUTÉ (zapína používateľ); hodnoty z noriem OVERIŤ */
function optCases(L, els) { const kN = v => v == null ? null : Math.round(v) / 1000;
  return [{id: 'S2', n: 'Sneh – asymetrický', typ: 'S', cat: 'S', q: kN(L.snow), asym: 0, off: true, src: 'EN 1991-1-3 čl. 5.3.3, obr. 5.3 prípad (ii)/(iii): náveterná strana 0,5·μ1 – zjednodušene podľa smeru vetra, OVERIŤ', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'W2', n: 'Vietor – tlak', typ: 'W', cat: 'W', q: kN(L.wind), cpe: 'max', cpi: -0.3, off: true, src: 'EN 1991-1-4: cpe,10 tlak (väčšia hodnota), cpi = −0,3 (čl. 7.2.9(6) pozn. 2) – OVERIŤ', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'Q1', n: 'Údržba strechy', typ: 'Q', cat: 'H', q: 0.4, off: true, src: 'EN 1991-1-1 tab. 6.10, kat. H: qk = 0,4 kN/m² odporúčané (0 – 1,0; Qk = 1,0 kN) – SK NA OVERIŤ', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'Q2', n: 'Podkrovie – úžitkové', typ: 'Q', cat: 'A', q: null, off: true, src: 'zadaj podľa využitia podkrovia (EN 1991-1-1 tab. 6.2) – OVERIŤ', on: where(els, p => LOWER.includes(p) ? 'd' : '')},
    {id: 'G3', n: 'Doplnkové stále (FV panely, technika)', typ: 'G', cat: 'G', q: null, off: true, src: 'zadaj podľa výrobcu', on: where(els, p => ROOF.includes(p) ? 'h' : '')}]; }
/* prednastavené stavy podľa druhu prvkov; hodnoty z exportu strechy (Pamir GeneralData, N/m² → kN/m²) */
export function zatDefault(R) { const L = R && R.load || {}, els = [...new Set((R.sol || []).map(S => pre(S.tm)))].filter(Boolean), kN = v => v == null ? null : Math.round(v) / 1000;
  return {v: 1, act: 'G1', loads: [], cases: [
    {id: 'G0', n: 'Vlastná tiaž', typ: 'G', q: null, src: 'z prierezov prvkov (C24 ρ = 420 kg/m³, EN 338 tab. 1 – OVERIŤ triedu)', on: where(els, () => 'c')},
    {id: 'G1', n: 'Strešný plášť', typ: 'G', q: kN(L.roof), src: L.roof != null ? 'z exportu strechy (DEAD_LOAD_ROOF)' : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'G2', n: 'Podhľad', typ: 'G', q: kN(L.ceil), src: L.ceil != null ? 'z exportu strechy (DEAD_LOAD_CEILING)' : 'v exporte nie je – zadaj', on: where(els, p => LOWER.includes(p) ? 'd' : '')},
    {id: 'S1', n: 'Sneh', typ: 'S', q: kN(L.snow), src: L.snow != null ? `z exportu strechy (SNOW_LOAD${L.sz ? ', zóna ' + L.sz : ''}) – EN 1991-1-3` : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'W1', n: 'Vietor', typ: 'W', q: kN(L.wind), src: L.wind != null ? `z exportu strechy (WIND_LOAD${L.wz ? ', zóna ' + L.wz : ''}) – EN 1991-1-4, smery a oblasti OVERIŤ` : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    ...optCases(L, els)]}; }
export function zat(R) { if (!SPS.SP) return null; if (!SPS.SP.zat || !Array.isArray(SPS.SP.zat.cases)) SPS.SP.zat = zatDefault(R); const Z = SPS.SP.zat;
  if (!Z.v2) { Z.v2 = 1; const els = [...new Set((R.sol || []).map(S => pre(S.tm)))].filter(Boolean); optCases(R && R.load || {}, els).forEach(o => { if (!Z.cases.some(x => x.id === o.id)) Z.cases.push(o); }); }      /* existujúce zákazky: nové stavy pribudnú vypnuté, staré sa nemenia */
  (R.sol || []).forEach(S => { const p = pre(S.tm); if (p) Z.cases.forEach(c => { if (c.on && !(p in c.on)) c.on[p] = c.id === 'G0' ? 'c' : ''; }); }); if (!Z.cases.some(c => c.id === Z.act)) Z.act = Z.cases[0] && Z.cases[0].id; return Z; }
export const zatSave = () => spSaveStat();
const nf = v => v == null || v === '' ? '' : String(Math.round(v * 1000) / 1000).replace('.', ',');

/* TABUĽA „Zaťažovacie stavy“: vľavo zoznam stavov, vpravo vybraný stav – druh, hodnota, zdroj a kde pôsobí podľa druhu prvku */
export function zatView(el, R, redo, close) { const Z = zat(R); if (!Z) { el.innerHTML = '<p>–</p>'; return; } const c = Z.cases.find(x => x.id === Z.act) || Z.cases[0], els = Object.keys(c.on || {});
  const nL = id => Z.loads.filter(l => l.lc === id).length;
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Zaťažovacie stavy</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b">
    <aside class="zt-l">${Z.cases.map(x => `<button class="zt-i${x.id === c.id ? ' on' : ''}${x.off ? ' off' : ''}" data-zc="${esc(x.id)}" title="${x.off ? 'vypnutý – nepočíta sa' : ''}"><i style="background:#${ZCOL[x.typ].toString(16)}"></i><b>${esc(x.id)}</b><span>${esc(x.n)}</span><em>${x.q != null ? nf(x.q) + ' kN/m²' : x.id === 'G0' ? 'auto' : ''}${nL(x.id) ? ' · +' + nL(x.id) : ''}</em></button>`).join('')}<button class="sj-ms zt-add" data-zadd>+ pridať stav</button></aside>
    <section class="zt-r"><div class="zt-card"><h5><i style="background:#${ZCOL[c.typ].toString(16)}"></i>${esc(c.id)} <small>${c.off ? 'vypnutý – nepočíta sa' : 'zapnutý'}</small></h5><div class="zt-row"><label>Názov</label><input data-zf="n" value="${esc(c.n)}"></div>
      <div class="zt-row"><label>Druh</label><div class="ro-seg">${ZTYP.map(([k, l]) => `<button class="${c.typ === k ? 'on' : ''}" data-zt="${k}">${l}</button>`).join('')}</div></div></div>
      ${(() => { const P = caseProps(c, (proj(R) || {}).sc), cats = Object.entries(CAT).filter(([, v]) => v.typ === c.typ || (c.typ === 'I' && v.typ !== 'G')), n2 = v => String(v).replace('.', ','), pc = CAT[P.cat];      /* 14. 12. vlastnosti stavu ako v SCIA */
        return `<div class="zt-card"><h5>Vlastnosti stavu <small>prednastavené podľa kategórie – ako v SCIA</small></h5>
      <div class="zt-row"><label>Počíta sa</label><div class="ro-seg"><button class="${c.off ? '' : 'on'}" data-zoff="0">zapnutý</button><button class="${c.off ? 'on' : ''}" data-zoff="1">vypnutý</button></div><span class="zt-s">${c.off ? 'stav sa nezobrazuje, nepočíta ani nekombinuje' : ''}</span></div>
      <div class="zt-row"><label>Kategória</label><select class="zt-sel" data-zcat>${cats.map(([k, v]) => `<option value="${k}"${P.cat === k ? ' selected' : ''}>${esc(v.n)}</option>`).join('')}</select><span class="zt-s">${esc(pc.src)}</span></div>
      <div class="zt-row"><label>Trvanie zaťaženia</label><div class="ro-seg">${DUR.map(([k, l, t]) => `<button class="${P.dur === k ? 'on' : ''}" data-zdur="${k}" title="${esc(t)}">${l}</button>`).join('')}</div><span class="zt-s">k<sub>mod</sub> = ${n2(P.kmod)} (trieda prevádzky ${esc(String((proj(R) || {}).sc || 2))}, EN 1995-1-1 tab. 3.1)${c.dur && c.dur !== pc.dur ? ' · zmenené' : ''}</span></div>
      ${c.typ === 'G' ? '' : `<div class="zt-row"><label>ψ<sub>0</sub> / ψ<sub>1</sub> / ψ<sub>2</sub></label><span>${[0, 1, 2].map(i => `<input class="zt-q zt-psi" data-zpsi="${i}" inputmode="decimal" value="${n2(P.psi[i])}">`).join(' ')}</span><span class="zt-s">EN 1990 tab. A1.1${Array.isArray(c.psi) ? ' · zmenené' : ''}${P.ex === 'H' ? ' · nekombinuje sa so snehom a vetrom' : ''}</span></div>`}
      <div class="zt-row"><label>γ (MSÚ)</label><span class="zt-s">${c.typ === 'G' ? '1,35 nepriaznivé / 1,00 priaznivé' : '1,50 nepriaznivé / 0 priaznivé'} – EN 1990 tab. A1.2(B)</span><span></span></div>
      ${c.typ === 'S' ? `<div class="zt-row"><label>Usporiadanie</label><div class="ro-seg"><button class="${c.asym == null ? 'on' : ''}" data-zasym="">rovnomerné</button>${['+X', '−X', '+Y', '−Y'].map((l, i) => `<button class="${c.asym === i ? 'on' : ''}" data-zasym="${i}" title="asymetrické – vietor ${l}: náveterná strana 0,5·μ1">asym. ${l}</button>`).join('')}</div><span class="zt-s">EN 1991-1-3 čl. 5.3.3 – OVERIŤ</span></div>` : ''}
      ${c.typ === 'W' ? `<div class="zt-row"><label>Vonkajší tlak c<sub>pe,10</sub></label><div class="ro-seg"><button class="${c.cpe === 'max' ? '' : 'on'}" data-zcpe="min">sanie</button><button class="${c.cpe === 'max' ? 'on' : ''}" data-zcpe="max">tlak</button></div><span class="zt-s">oblasti F…N podľa smeru vetra</span></div>
      <div class="zt-row"><label>Vnútorný tlak c<sub>pi</sub></label><div class="ro-seg">${[[0, '0'], [0.2, '+0,2'], [-0.3, '−0,3']].map(([v, l]) => `<button class="${(+c.cpi || 0) === v ? 'on' : ''}" data-zcpi="${v}">${l}</button>`).join('')}</div><span class="zt-s">w = q<sub>p</sub>·(c<sub>pe</sub> − c<sub>pi</sub>) – EN 1991-1-4 čl. 7.2.9; nepriaznivo: sanie +0,2, tlak −0,3</span></div>` : ''}</div>`; })()}
      <div class="zt-card"><h5>Zaťaženie</h5>${c.id === 'G0' ? `<div class="zt-row"><label>Hodnota</label><span class="zt-s">automaticky ${esc(c.src)}</span></div>` : `<div class="zt-row"><label>Plošné zaťaženie</label><span><input class="zt-q" data-zf="q" inputmode="decimal" value="${nf(c.q)}" placeholder="–"> kN/m²</span><span class="zt-s">${esc(c.src || 'zadané ručne')}</span></div>`}
      </div><div class="zt-card"><h5>Pôsobí na <small>podľa druhu prvku</small></h5><div class="zt-row zt-tt" style="display:none"><label>Pôsobí na</label><span class="zt-s">podľa druhu prvku – kde je plošné zaťaženie (prepočet na prúty pribudne s výpočtom)</span></div>
      <table class="zt-t"><tbody>${els.map(p => `<tr><td><b>${esc(p)}</b> ${esc(ELN[p] || '')}</td><td><div class="ro-seg">${[['', 'nie'], ['h', 'horný pás'], ['d', 'dolný pás'], ['c', 'celý prvok']].map(([k, l]) => `<button class="${(c.on[p] || '') === k ? 'on' : ''}" data-zon="${esc(p)}:${k}">${l}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div>
      <div class="zt-card"><h5>Ručné zaťaženia</h5><div class="zt-row"><label>Ručné zaťaženia</label><span class="zt-s">${nL(c.id) ? nL(c.id) + ' (bodové / spojité) – pridávajú sa dole v lište' : 'žiadne – pridávajú sa dole v lište (Bodová sila, Spojité na prút)'}</span></div>
      ${/^C/.test(c.id) ? '<div class="zt-row"><label></label><button class="sj-ms zt-del" data-zdel>Zmazať tento stav</button></div>' : ''}</div></section></div></div>`;
  const save = () => { zatSave(); redo(); };
  el.querySelector('[data-jx]').onclick = close;
  el.querySelectorAll('[data-zc]').forEach(b => b.onclick = () => { Z.act = b.dataset.zc; save(); });
  el.querySelector('[data-zadd]').onclick = () => { let i = 1; while (Z.cases.some(x => x.id === 'C' + i)) i++; Z.cases.push({id: 'C' + i, n: 'Nový stav', typ: 'I', q: null, src: '', on: Object.fromEntries(els.map(p => [p, '']))}); Z.act = 'C' + i; save(); };
  el.querySelectorAll('[data-zt]').forEach(b => b.onclick = () => { c.typ = b.dataset.zt; save(); });
  el.querySelectorAll('[data-zoff]').forEach(b => b.onclick = () => { if (b.dataset.zoff === '1') c.off = true; else delete c.off; save(); });
  { const x = el.querySelector('[data-zcat]'); if (x) x.onchange = () => { c.cat = x.value; delete c.dur; delete c.psi; save(); }; }      /* nová kategória = jej prednastavené hodnoty */
  el.querySelectorAll('[data-zdur]').forEach(b => b.onclick = () => { c.dur = b.dataset.zdur; save(); });
  el.querySelectorAll('[data-zpsi]').forEach(x => { x.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }; x.onchange = () => { const P = caseProps(c), v = parseFloat(String(x.value).replace(',', '.')); if (!isFinite(v)) return; const a = P.psi.slice(); a[+x.dataset.zpsi] = Math.max(0, Math.min(1, v)); c.psi = a; save(); }; });
  el.querySelectorAll('[data-zasym]').forEach(b => b.onclick = () => { const v = b.dataset.zasym; if (v === '') delete c.asym; else c.asym = +v; save(); });
  el.querySelectorAll('[data-zcpe]').forEach(b => b.onclick = () => { c.cpe = b.dataset.zcpe; save(); });
  el.querySelectorAll('[data-zcpi]').forEach(b => b.onclick = () => { c.cpi = +b.dataset.zcpi; save(); });
  el.querySelectorAll('[data-zon]').forEach(b => b.onclick = () => { const [p, k] = b.dataset.zon.split(':'); c.on[p] = k; save(); });
  el.querySelectorAll('[data-zf]').forEach(x => { x.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }; x.onchange = () => { if (x.dataset.zf === 'n') c.n = x.value.trim() || c.n; else { const v = parseFloat(String(x.value).replace(',', '.')); c.q = isFinite(v) ? v : null; if (!/ručne/.test(c.src || '')) c.src = 'zadané ručne'; } save(); }; });
  const d = el.querySelector('[data-zdel]'); if (d) d.onclick = () => { Z.loads = Z.loads.filter(l => l.lc !== c.id); Z.cases = Z.cases.filter(x => x !== c); Z.act = Z.cases[0].id; save(); };
}

// ================================================================== PROJEKT (14. 12. používateľ: „pred zaťažovacie stavy dáme projekt – základné nastavenia, ktoré sú potrebné“)
// Hodnoty zo zákazky (export strechy), kde sú; ostatné predvolené a označené OVERIŤ – používateľ ich potvrdí / zmení.
export const PF = [
  ['norma', 'Normy', 'sel', [['EN-SK', 'EN 1990 / 1991 / 1995-1-1 + SK NA']], 'EN-SK', ''],
  ['sz', 'Snehová oblasť', 'txt', null, null, 'EN 1991-1-3 + SK NA, mapa snehových oblastí'],
  ['wz', 'Veterná oblasť', 'txt', null, null, 'EN 1991-1-4 + SK NA, mapa veterných oblastí'],
  ['ter', 'Kategória terénu', 'sel', [['0', '0'], ['I', 'I'], ['II', 'II'], ['III', 'III'], ['IV', 'IV']], 'III', 'EN 1991-1-4 tab. 4.1 – OVERIŤ podľa okolia'],
  ['alt', 'Nadmorská výška', 'num', 'm n. m.', null, 'pre sneh sk podľa SK NA – zadaj'],
  ['h', 'Výška budovy (hrebeň)', 'num', 'mm', null, 'pre vietor ze – z modelu, ak sa dá'],
  ['sc', 'Trieda prevádzky', 'sel', [['1', '1 – vnútri, vykurované'], ['2', '2 – pod strechou, nevykurované'], ['3', '3 – vonku']], '2', 'EN 1995-1-1 čl. 2.3.1.3 – krov v podkroví obvykle 2 – OVERIŤ'],
  ['cc', 'Trieda následkov', 'sel', [['CC1', 'CC1'], ['CC2', 'CC2'], ['CC3', 'CC3']], 'CC2', 'EN 1990 príl. B – rodinný dom obvykle CC2 – OVERIŤ'],
  ['mat', 'Materiál (predvolený)', 'sel', [['C16', 'C16'], ['C20', 'C20'], ['C24', 'C24'], ['C30', 'C30'], ['GL24h', 'GL24h']], 'C24', 'EN 338 / EN 14080 – podľa exportu strechy, inak OVERIŤ'],
  /* 14. 12. používateľ: „Projekt je ešte veľmi málo rozpracovaný“ – miesto, limity priehybu (predtým skryté čísla v kóde), autori reportu */
  ['miesto', 'Miesto stavby', 'txt', null, null, 'z exportu strechy, ak je – inak zadaj'],
  ['winst', 'Limit priehybu w,inst', 'num', 'L / …', 300, 'EN 1995-1-1 tab. 7.2 (L/300 – L/500) – SK NA OVERIŤ'],
  ['wfin', 'Limit priehybu w,fin', 'num', 'L / …', 200, 'EN 1995-1-1 tab. 7.2 (L/150 – L/300) – SK NA OVERIŤ'],
  ['lat', 'Latovanie drží horný pás', 'sel', [['0', 'nie'], ['1', 'áno']], '1', 'zatiaľ ÁNO ako v Pamire (14. 12. používateľ) – účinok lát OVERIŤ (kotvenie do zavetrenia, tuhosť, EN 1995-1-1 čl. 9.2.5.3)'],
  ['lzh', 'Vzper z roviny – horný pás', 'num', 'mm', 600, 'vzdialenosť lát – použije sa len pri „Latovanie drží horný pás: áno“ (Pamir štandardne 600 mm)'],
  ['lzd', 'Vzper z roviny – dolný pás', 'num', 'mm', null, 'vzdialenosť lát podhľadu / stužidiel dolného pásu – prázdne = dĺžka prúta (OVERIŤ)'],
  ['lzp', 'Dolný pás pri podhľade', 'num', 'mm', 1970, 'keď je zapnutý stav Podhľad a „Vzper z roviny – dolný pás“ je prázdny – 15. 12. používateľ: 1 970 mm'],
  ['chj', 'Styk dvoch kusov pásu (vrchol, päta, nadstavenie)', 'sel', [['1', 'kĺb – moment prenáša len plech'], ['0', 'tuhý']], '1', 'Väzník so styčníkovými plechmi: pás cez uzol spojitý, výplň kĺb, styk kusov pásu kĺb (STN EN 1995-1-1 5.4.2, 9.2.1 – OVERIŤ); nadstavenie v jednom smere bez výplne v uzle ostáva tuhé – 15. 12. používateľ: štandard'],
  ['v921', 'Vzperné dĺžky pásov v rovine', 'sel', [['0', 'celá dĺžka poľa (1,0)'], ['1', '9.2.1(4): krajné pole 0,8 · vnútorné 0,6 · tlak +10 %']], '1', 'STN EN 1995-1-1 čl. 9.2.1(4), obr. 9.3 (zjednodušený postup 5.4.3) – 14. 12. používateľ: áno; podmienka 40 % ohybu OVERIŤ'],
  ['mu1', 'Sneh na streche s = μ1 · sk', 'sel', [['0', 'nie – hodnota z exportu priamo'], ['1', 'áno – μ1 = 0,8 do 30°, potom klesá']], '1', 'EN 1991-1-3 čl. 5.2(3), tab. 5.2; Ce = Ct = 1 (ako Pamir) – export dáva sk'],
  ['autor', 'Vypracoval', 'txt', null, null, 'meno na titulnej strane reportu'],
  ['kontr', 'Kontroloval', 'txt', null, null, 'statik, ktorý výpočet overil'],
  ['rev', 'Revízia', 'txt', null, null, 'napr. A, B…']];
/* 15. 12. používateľ: „projekt sprav na karty – hore karty po témach“ */
export const PTABS = [['Všeobecné', ['Normy', 'Budova', 'Report']], ['Sneh a vietor', ['Lokalita a klíma']], ['Drevo a priehyb', ['Drevo a návrh', 'Použiteľnosť (priehyb)']], ['Výpočtový model', ['Výpočtový model väzníka', 'Stuženie pásov (vzper)']]];
export const PGRP = [['Normy', ['norma']], ['Lokalita a klíma', ['miesto', 'alt', 'sz', 'wz', 'ter', 'mu1']], ['Budova', ['h']], ['Drevo a návrh', ['sc', 'cc', 'mat']], ['Výpočtový model väzníka', ['chj']], ['Stuženie pásov (vzper)', ['lat', 'lzh', 'lzd', 'lzp', 'v921']], ['Použiteľnosť (priehyb)', ['winst', 'wfin']], ['Report', ['autor', 'kontr', 'rev']]];
export function proj(R) { if (!SPS.SP) return {}; const P = SPS.SP.proj = SPS.SP.proj || {}, L = R && R.load || {};
  if (P.sz == null && L.sz) P.sz = String(L.sz); if (P.wz == null && L.wz) P.wz = String(L.wz); if (P.miesto == null && R && R.meta && R.meta.TextValue1) P.miesto = String(R.meta.TextValue1);
  if (P.h == null && R && R.sol) { let zt = -1e9; R.sol.forEach(S => (S.members || []).forEach(m => (m.V || []).forEach(v => { const z = S.mx ? S.mx.o[2] + v[0] * S.mx.ex[2] + v[1] * S.mx.ey[2] + v[2] * S.mx.ez[2] : 0; zt = Math.max(zt, z); }))); const zb = ((R.pmr && R.pmr.layout && R.pmr.layout.walls) || []).map(w => w.zb).filter(v => v != null); if (zt > -1e9) P.h = Math.round(zt - (zb.length ? Math.min(...zb) : 0)); }
  if (!P.latV) { P.lat = '1'; P.latV = 1; }      /* 14. 12. používateľ: „zatiaľ to robme podľa Pamiru“ – latovanie áno aj v existujúcich zákazkách */
  PF.forEach(([k, , , , d]) => { if (P[k] == null && d != null) P[k] = d; }); return P; }
export function projView(el, R, redo, close) { const P = proj(R), L = R && R.load || {}, src = k => ({sz: L.sz ? 'zo zákazky (export strechy)' : '', wz: L.wz ? 'zo zákazky (export strechy)' : '', h: 'z modelu – od spodku stien po najvyšší bod'})[k] || '';
  const F = Object.fromEntries(PF.map(f => [f[0], f])), n2 = v => String(v).replace('.', ','), sc = String(P.sc || 2);
  const fld = k => { const [, l, t, o, , nt] = F[k]; return `<div class="zt-row"><label>${l}</label>${t === 'sel' ? `<div class="ro-seg">${o.map(([v, nm]) => `<button class="${String(P[k]) === v ? 'on' : ''}" data-pv="${k}:${esc(v)}">${esc(nm)}</button>`).join('')}</div>` : `<span>${t === 'num' && /^L/.test(o) ? 'L / ' : ''}<input class="zt-q${t === 'txt' ? ' zt-tx' : ''}" data-pf="${k}" ${t === 'num' ? 'inputmode="decimal"' : ''} value="${esc(P[k] != null ? P[k] : '')}" placeholder="–">${t === 'num' && !/^L/.test(o) ? ' ' + o : ''}</span>`}<span class="zt-s">${esc(src(k) || nt)}</span></div>`; };
  /* odvodené hodnoty – len na čítanie, aby bolo vidieť, čo z nastavení vyplýva */
  const der = {'Lokalita a klíma': [['Sneh – export', L.snow != null ? n2(Math.round(L.snow) / 1000) + ' kN/m² (SNOW_LOAD)' : '–'], ['Vietor – export', L.wind != null ? n2(Math.round(L.wind) / 1000) + ' kN/m² (WIND_LOAD)' : '–']],
    'Budova': [['Strecha – stále', [L.roof != null ? 'plášť ' + n2(Math.round(L.roof) / 1000) + ' kN/m²' : '', L.ceil != null ? 'podhľad ' + n2(Math.round(L.ceil) / 1000) + ' kN/m²' : ''].filter(Boolean).join(' · ') || '–'], ['Prvkov v modeli', String((R.sol || []).length)]],
    'Drevo a návrh': [['k<sub>def</sub>', n2({1: 0.6, 2: 0.8, 3: 2.0}[sc]) + ' (EN 1995-1-1 tab. 3.2, rastlé drevo)'], ['k<sub>mod</sub> stále / krátkodobé / okamžité', ({1: '0,6 / 0,9 / 1,1', 2: '0,6 / 0,9 / 1,1', 3: '0,5 / 0,7 / 0,9'})[sc] + ' (tab. 3.1)'], ['γ<sub>M</sub>', /^GL/.test(P.mat) ? '1,25 (lepené drevo)' : '1,3 (rastlé drevo)' + ' – EN 1995-1-1 tab. 2.3'], ['K<sub>FI</sub>', ({CC1: '0,9', CC2: '1,0', CC3: '1,1'})[P.cc] + ' (EN 1990 príl. B, tab. B3) – zatiaľ sa nepoužíva']]};
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Projekt</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1 zt-pj"><section class="zt-r">
    <div class="pj-hd"><div><b>${esc((typeof SPS.zk === 'string' && SPS.zk) || '')}</b><span>${esc(P.miesto || '')}</span></div></div>
    <nav class="pj-tabs">${PTABS.map(([t], i) => `<button data-ptab="${i}" class="${(SPS.pjTab || 0) === i ? 'on' : ''}">${esc(t)}</button>`).join('')}</nav>
    ${PGRP.filter(([g]) => (PTABS[SPS.pjTab || 0] || PTABS[0])[1].includes(g)).map(([g, ks]) => `<div class="zt-card"><h5>${esc(g)}</h5>${ks.filter(k => F[k]).map(fld).join('')}${(der[g] || []).map(([l, v]) => `<div class="zt-row pj-der"><label>${l}</label><span>${v}</span><span></span></div>`).join('')}</div>`).join('')}
</section></div></div>`;
  const save = () => { zatSave(); redo(); };
  el.querySelector('[data-jx]').onclick = close;
  el.querySelectorAll('[data-ptab]').forEach(b => b.onclick = () => { SPS.pjTab = +b.dataset.ptab; projView(el, R, redo, close); });
  el.querySelectorAll('[data-pv]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.pv.split(':'); P[k] = v; save(); });
  el.querySelectorAll('[data-pf]').forEach(x => { x.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }; x.onchange = () => { const k = x.dataset.pf, v = x.value.trim(); P[k] = x.inputMode === 'decimal' ? (isFinite(parseFloat(v.replace(',', '.'))) ? parseFloat(v.replace(',', '.')) : null) : v || null; save(); }; });
}

// ================================================================== PRVKY (14. 12. používateľ: „za projektom budú prvky“) – druhy prvkov v zákazke, počet, prierezy, materiál
export function prvkyView(el, R, redo, close) { const P = proj(R), M = SPS.SP.mat = SPS.SP.mat || {}, G = {};
  (R.sol || []).forEach(S => { const p = pre(S.tm); if (!p) return; const g = G[p] = G[p] || {n: 0, tm: new Set(), sec: new Set(), grade: new Set()}; g.n++; g.tm.add(S.tm); (S.members || []).forEach(m => { const q = m.mxq || {}; if (q.b && q.h) g.sec.add(Math.round(q.b) + '×' + Math.round(q.h)); if (q.grade) g.grade.add(q.grade); }); });
  const K = Object.keys(G).sort((a, b) => Object.keys(ELN).indexOf(a) - Object.keys(ELN).indexOf(b)), MATS = ['C16', 'C20', 'C24', 'C30', 'GL24h'];
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Prvky</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1"><section class="zt-r">
    <table class="zt-t zt-p"><thead><tr><th>Druh</th><th>Kusov</th><th>Typy</th><th>Prierezy (mm)</th><th>Materiál</th></tr></thead><tbody>${K.map(p => { const g = G[p], gr = [...g.grade].join(', '), cur = M[p] || (MATS.includes(gr) ? gr : P.mat || 'C24');
      return `<tr><td><b>${esc(p)}</b> ${esc(ELN[p] || '')}</td><td>${g.n}</td><td class="zt-s">${esc([...g.tm].slice(0, 8).join(', '))}${g.tm.size > 8 ? ' …' : ''}</td><td class="zt-s">${esc([...g.sec].slice(0, 6).join(', '))}</td><td><div class="ro-seg">${MATS.map(m => `<button class="${cur === m ? 'on' : ''}" data-pm="${esc(p)}:${m}">${m}</button>`).join('')}</div>${gr ? `<small class="zt-s">v exporte: ${esc(gr)}</small>` : ''}</td></tr>`; }).join('')}</tbody></table>
    <p class="zt-n">Prierezy a typy sú z modelu (IFC). Materiál pre výpočet – predvolený z Projektu alebo z exportu; zmenu over so statikom.</p></section></div></div>`;
  el.querySelector('[data-jx]').onclick = close;
  el.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { const [p, m] = b.dataset.pm.split(':'); M[p] = m; zatSave(); redo(); });
}

// ================================================================== PRIEREZY – knižnica (15. 12. používateľ: „prierezy sa dajú vytvoriť zvlášť a potom priraďovať k prvkom… knižnica je super nápad“)
// Naplní sa sama z modelu (každý prierez z exportu s počtom prútov, predponami a úlohou). Zmena rozmeru / triedy = náhrada všade (SP.secLib.map);
// priradenie = predpona + úloha prúta → prierez (SP.secLib.asg). Prednosť má úprava jedného prúta v paneli úpravy.
export function prierezyView(el, R, redo, close) { const L = SPS.SP.secLib = SPS.SP.secLib || {}, MATS = ['C16', 'C20', 'C24', 'C30', 'GL24h'], P = proj(R), RL = {h: 'horný pás', d: 'spodný pás', v: 'výplň', '*': 'všetky prúty'}, n = v => String(v).replace('.', ',');
  const X = {}; (R.sol || []).forEach(S => { const p = pre(S.tm); (S.members || []).forEach(m => { const q = m.mxq || {}; if (!q.b || !q.h) return; const k = Math.round(q.b) + '×' + Math.round(q.h), rl = /Horn/.test(m.kind || '') ? 'h' : /Doln|Spodn/.test(m.kind || '') ? 'd' : 'v', x = X[k] = X[k] || {k, b: Math.round(q.b), h: Math.round(q.h), n: 0, pre: {}, rl: new Set(), gr: new Set()}; x.n++; x.pre[p] = (x.pre[p] || 0) + 1; x.rl.add(rl); if (q.grade) x.gr.add(q.grade); }); });
  const K = Object.values(X).sort((a, b) => a.b - b.b || a.h - b.h), PR = [...new Set((R.sol || []).map(S => pre(S.tm)).filter(Boolean))], map = L.map || {}, asg = L.asg || [];
  const matSel = (attr, cur, ph) => `<select ${attr}>${ph ? `<option value="">${esc(ph)}</option>` : ''}${MATS.map(m => `<option${cur === m ? ' selected' : ''}>${m}</option>`).join('')}</select>`;
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Prierezy</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1"><section class="zt-r">
    <h5 class="zt-h">Knižnica – z modelu</h5>
    <table class="zt-t zt-p sx-t"><thead><tr><th>Prierez z exportu</th><th>Prútov</th><th>Kde</th><th>Vo výpočte b × h</th><th>Trieda</th><th></th></tr></thead><tbody>${K.map(x => { const o = map[x.k] || {}, ch = o.b || o.h || o.mat; return `<tr${ch ? ' class="sx-ch"' : ''}><td><b>${esc(x.k)}</b> mm</td><td>${x.n}</td><td class="zt-s">${Object.entries(x.pre).map(([p, c]) => esc(p) + ' ' + c).join(' · ')}<br>${[...x.rl].map(r => RL[r]).join(', ')}</td>
      <td><span class="sx-bh"><input data-sxb="${esc(x.k)}" inputmode="numeric" value="${o.b || ''}" placeholder="${x.b}"> × <input data-sxh="${esc(x.k)}" inputmode="numeric" value="${o.h || ''}" placeholder="${x.h}"></span></td><td>${matSel(`data-sxm="${esc(x.k)}"`, o.mat || (MATS.includes([...x.gr][0]) ? [...x.gr][0] : P.mat || 'C24'))}</td><td>${ch ? `<button class="sx-r" data-sxr="${esc(x.k)}" title="vrátiť podľa exportu">vrátiť</button>` : ''}</td></tr>`; }).join('')}</tbody></table>
    <p class="zt-n">Zmena rozmeru alebo triedy platí pre všetky prúty s týmto prierezom. Prázdne = podľa exportu.</p>
    <h5 class="zt-h">Priradenie skupine</h5>
    <table class="zt-t zt-p sx-t"><thead><tr><th>Skupina</th><th>Úloha prúta</th><th>Prierez b × h</th><th>Trieda</th><th></th></tr></thead><tbody>${asg.map((a, i) => `<tr><td><b>${esc(a.pre)}</b> ${esc(ELN[a.pre] || '')}</td><td>${RL[a.rl]}</td><td>${a.b} × ${a.h} mm</td><td>${esc(a.mat || '–')}</td><td><button class="sx-r" data-sxd="${i}" title="zrušiť priradenie">zrušiť</button></td></tr>`).join('')}
      <tr class="sx-new"><td><select data-sna>${PR.map(p => `<option value="${esc(p)}">${esc(p)} ${esc(ELN[p] || '')}</option>`).join('')}</select></td><td><select data-snr>${Object.entries(RL).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></td><td><span class="sx-bh"><input data-snb inputmode="numeric" placeholder="45"> × <input data-snh inputmode="numeric" placeholder="120"></span></td><td>${matSel('data-snm', P.mat || 'C24')}</td><td><button class="sx-add" data-sxa>priradiť</button></td></tr></tbody></table>
    <p class="zt-n">Priradenie má prednosť pred knižnicou; úprava jedného prúta v paneli úpravy má prednosť pred oboma.</p></section></div></div>`;
  const save = () => { if (L.map && !Object.keys(L.map).length) delete L.map; if (L.asg && !L.asg.length) delete L.asg; if (!Object.keys(L).length) delete SPS.SP.secLib; zatSave(); redo(); };
  const setM = (k, f) => { L.map = L.map || {}; const o = Object.assign({}, L.map[k] || {}); f(o); Object.keys(o).forEach(q => { if (o[q] == null || o[q] === '') delete o[q]; }); if (Object.keys(o).length) { const x = X[k]; if (!o.b) o.b = x.b; if (!o.h) o.h = x.h; if (o.b === x.b && o.h === x.h && !o.mat) delete L.map[k]; else L.map[k] = o; } else delete L.map[k]; save(); };
  el.querySelector('[data-jx]').onclick = close;
  el.querySelectorAll('input').forEach(i => { i.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') i.blur(); }; });
  el.querySelectorAll('[data-sxb]').forEach(i => i.onchange = () => setM(i.dataset.sxb, o => { o.b = Math.round(+i.value) || null; }));
  el.querySelectorAll('[data-sxh]').forEach(i => i.onchange = () => setM(i.dataset.sxh, o => { o.h = Math.round(+i.value) || null; }));
  el.querySelectorAll('[data-sxm]').forEach(i => i.onchange = () => { const x = X[i.dataset.sxm], d0 = MATS.includes([...x.gr][0]) ? [...x.gr][0] : P.mat || 'C24'; setM(i.dataset.sxm, o => { o.mat = i.value === d0 ? null : i.value; }); });      /* trieda z exportu sa ukazuje priamo – uloží sa len iná */
  el.querySelectorAll('[data-sxr]').forEach(b => b.onclick = () => { if (L.map) delete L.map[b.dataset.sxr]; save(); });
  el.querySelectorAll('[data-sxd]').forEach(b => b.onclick = () => { L.asg.splice(+b.dataset.sxd, 1); save(); });
  { const b = el.querySelector('[data-sxa]'); if (b) b.onclick = () => { const v = s2 => el.querySelector(s2).value, bb = Math.round(+v('[data-snb]')), hh = Math.round(+v('[data-snh]')); if (!bb || !hh) { el.querySelector('[data-snb]').focus(); return; } L.asg = (L.asg || []).filter(q => !(q.pre === v('[data-sna]') && q.rl === v('[data-snr]'))); L.asg.push({pre: v('[data-sna]'), rl: v('[data-snr]'), b: bb, h: hh, mat: v('[data-snm]') || undefined}); save(); }; }
}

// ================================================================== KOMBINÁCIE (14. 12. používateľ: „potom zaťažovacie stavy a potom kombinácie“)
// Automaticky zo stavov podľa druhu: EN 1990 rov. 6.10 (STR), γ podľa tab. A1.2(B), ψ podľa tab. A1.1 – hodnoty SK NA OVERIŤ.
export const GAM = {Gsup: 1.35, Ginf: 1.0, Q: 1.5}, PSI = {S: [0.5, 0.2, 0], W: [0.6, 0.2, 0], Q: [0, 0, 0], I: [0.7, 0.5, 0.3]};
export function kombinacie(Z) { const C = Z.cases.filter(c => !c.off), P = Object.fromEntries(C.map(c => [c.id, caseProps(c)])), ids = t => C.filter(c => c.typ === t).map(c => c.id), G = ids('G'), V = ['S', 'W', 'Q', 'I'].filter(t => ids(t).length), out = [];
  /* 14. 12. používateľ: „výsledné kombinácie po rozložení, rozdelené podľa hlavných premenných“ – stavy jedného druhu sú ALTERNATÍVY (S1 alebo S2, W1 alebo W2);
     rozložená kombinácia = jeden stav hlavného druhu + pre každý sprievodný druh jeden jeho stav alebo žiadny. Kat. H nie so snehom a vetrom (EN 1991-1-1 čl. 3.3.2). */
  const typOf = id => (C.find(c => c.id === id) || {}).typ, excl = (a, b) => (P[a].ex === 'H' && ['S', 'W'].includes(typOf(b))) || (P[b].ex === 'H' && ['S', 'W'].includes(typOf(a)));
  const r2 = v => Math.round(v * 100) / 100, LBL = {S: 'sneh', W: 'vietor', Q: 'úžitkové', I: 'iné'}, fG = g => Object.fromEntries(G.map(id => [id, g]));
  const expand = (base, lead, accF) => { const L = []; (lead ? ids(lead) : [null]).forEach(l => { let A = [Object.assign({}, base, l ? {[l]: accF.lead} : {})];
      V.filter(t => t !== lead).forEach(t => { const nx = []; A.forEach(f => { nx.push(f); ids(t).forEach(id => { if (l && excl(l, id)) return; if (Object.keys(f).some(k => k !== id && P[k] && P[k].ex === 'H' && ['S', 'W'].includes(t))) return; const v = accF.acc(id); if (v) nx.push(Object.assign({}, f, {[id]: v})); }); }); A = nx; });
      L.push(...A); }); return L; };
  const row = (grp, nm, kind, f, note, exp) => out.push({grp, nm, kind, f, note, exp: exp || [f]});
  row('MSÚ – len stále', 'MSÚ 1', 'MSÚ', fG(GAM.Gsup), 'len stále');
  V.forEach(lead => { const f = fG(GAM.Gsup), L0 = ids(lead); L0.forEach(id => { f[id] = GAM.Q; }); V.filter(t => t !== lead).forEach(t => ids(t).forEach(id => { if (L0.every(l => excl(l, id))) return; f[id] = r2(GAM.Q * P[id].psi[0]); }));
    row('MSÚ – hlavné ' + LBL[lead], 'MSÚ ' + (out.length + 1), 'MSÚ', f, 'hlavné: ' + LBL[lead], expand(fG(GAM.Gsup), lead, {lead: GAM.Q, acc: id => r2(GAM.Q * P[id].psi[0])})); });
  if (ids('W').length) { const f = fG(GAM.Ginf); ids('W').forEach(id => { f[id] = GAM.Q; }); row('MSÚ – zdvih vetrom', 'MSÚ ' + (out.length + 1), 'MSÚ', f, 'vietor – sanie / zdvih (stále priaznivé)', ids('W').map(id => Object.assign(fG(GAM.Ginf), {[id]: GAM.Q}))); }
  const n0 = out.length; V.forEach(lead => { const f = fG(1), L0 = ids(lead); L0.forEach(id => { f[id] = 1; }); V.filter(t => t !== lead).forEach(t => ids(t).forEach(id => { if (L0.every(l => excl(l, id))) return; f[id] = P[id].psi[0]; }));
    row('MSP charakteristická – hlavné ' + LBL[lead], 'MSP ' + (out.length - n0 + 1), 'MSP charakteristická', f, 'hlavné: ' + LBL[lead], expand(fG(1), lead, {lead: 1, acc: id => P[id].psi[0]})); });
  { const f = fG(1); V.forEach(t => ids(t).forEach(id => { if (P[id].psi[2]) f[id] = P[id].psi[2]; })); row('MSP kvázistála', 'MSP ' + (out.length - n0 + 1), 'MSP kvázistála', f, 'dotvarovanie (ψ2)', expand(fG(1), null, {acc: id => P[id].psi[2]})); }
  out.forEach(r => { r.exp = r.exp.map((f, i) => ({nm: r.nm + (r.exp.length > 1 ? '.' + (i + 1) : ''), f})); }); return out; }
export function kombView(el, R, redo, close) { const Z = zat(R), K = kombinacie(Z), C = Z.cases.filter(c => !c.off), n = v => v == null ? '' : String(v).replace('.', ',');
  const fx = f => C.filter(c => f[c.id]).map(c => `<span class="kb-t"><b>${n(f[c.id])}</b>·${esc(c.id)}</span>`).join('<i>+</i>');      /* čitateľný zápis: 1,35·G0 + 1,5·S1 + … */
  const fxG = f => { const T = []; C.forEach(c => { if (!f[c.id]) return; if (c.typ === 'G') { T.push([f[c.id], [c.id]]); return; } const g = T.find(x => x.t === c.typ && x[0] === f[c.id]); if (g) g[1].push(c.id); else T.push(Object.assign([f[c.id], [c.id]], {t: c.typ})); });
    return T.map(([v, L]) => `<span class="kb-t"><b>${n(v)}</b>·${L.length > 1 ? '(' + L.map(esc).join(' <u>alebo</u> ') + ')' : esc(L[0])}</span>`).join('<i>+</i>'); };      /* všeobecný zápis: alternatívy jedného druhu v zátvorke */
  const grps = [...new Set(K.map(k => k.grp))], nE = K.reduce((a, k) => a + k.exp.length, 0);
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Kombinácie</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1"><section class="zt-r">
    <div class="kb-sum">${K.length} kombinácií · po rozložení <b>${nE}</b></div>
    ${grps.map(g => { const KK = K.filter(k => k.grp === g); return `<div class="zt-card kb-g"><h5>${esc(g)} <small>${KK.reduce((a, k) => a + k.exp.length, 0)} po rozložení</small></h5>${KK.map(k => `<details class="kb-k"${k.exp.length <= 1 ? ' open' : ''}><summary><b>${esc(k.nm)}</b><span class="kb-f">${fxG(k.f)}</span><em>${k.exp.length > 1 ? '▸ ' + k.exp.length + ' rozložených' : ''}</em></summary>
      ${k.exp.length > 1 ? `<table class="zt-t zt-k kb-e"><thead><tr><th>Kombinácia</th>${C.map(c => `<th title="${esc(c.n)}">${esc(c.id)}</th>`).join('')}<th>zápis</th></tr></thead><tbody>${k.exp.map(e => `<tr><td><b>${esc(e.nm)}</b></td>${C.map(c => `<td class="zt-c">${n(e.f[c.id])}</td>`).join('')}<td class="kb-f">${fx(e.f)}</td></tr>`).join('')}</tbody></table>` : ''}</details>`).join('')}</div>`; }).join('')}
    <p class="zt-n">EN 1990 rov. 6.10, tab. A1.1, A1.2(B) – SK NA OVERIŤ</p></section></div></div>`;
  el.querySelector('[data-jx]').onclick = close; }
