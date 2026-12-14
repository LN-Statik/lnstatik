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
export const ELN = {V: 'väzník', N: 'námetok', PN: 'nárožák', K: 'krokva', NK: 'nárožná krokva', UK: 'úžlabová krokva', W: 'zavetrovací väzník', O: 'okapová fošňa', T: 'plochý väzník', GL: 'štítový rebrík'};
const ROOF = ['V', 'N', 'PN', 'K', 'NK', 'UK', 'T'], LOWER = ['V', 'N', 'PN', 'T'];
export const pre = tm => (String(tm || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase();
const where = (els, P) => Object.fromEntries(els.map(p => [p, P(p)]));

/* prednastavené stavy podľa druhu prvkov; hodnoty z exportu strechy (Pamir GeneralData, N/m² → kN/m²) */
export function zatDefault(R) { const L = R && R.load || {}, els = [...new Set((R.sol || []).map(S => pre(S.tm)))].filter(Boolean), kN = v => v == null ? null : Math.round(v) / 1000;
  return {v: 1, act: 'G1', loads: [], cases: [
    {id: 'G0', n: 'Vlastná tiaž', typ: 'G', q: null, src: 'z prierezov prvkov (C24 ρ = 420 kg/m³, EN 338 tab. 1 – OVERIŤ triedu)', on: where(els, () => 'c')},
    {id: 'G1', n: 'Strešný plášť', typ: 'G', q: kN(L.roof), src: L.roof != null ? 'z exportu strechy (DEAD_LOAD_ROOF)' : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'G2', n: 'Podhľad', typ: 'G', q: kN(L.ceil), src: L.ceil != null ? 'z exportu strechy (DEAD_LOAD_CEILING)' : 'v exporte nie je – zadaj', on: where(els, p => LOWER.includes(p) ? 'd' : '')},
    {id: 'S1', n: 'Sneh', typ: 'S', q: kN(L.snow), src: L.snow != null ? `z exportu strechy (SNOW_LOAD${L.sz ? ', zóna ' + L.sz : ''}) – EN 1991-1-3` : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')},
    {id: 'W1', n: 'Vietor', typ: 'W', q: kN(L.wind), src: L.wind != null ? `z exportu strechy (WIND_LOAD${L.wz ? ', zóna ' + L.wz : ''}) – EN 1991-1-4, smery a oblasti OVERIŤ` : 'v exporte nie je – zadaj', on: where(els, p => ROOF.includes(p) ? 'h' : '')}]}; }
export function zat(R) { if (!SPS.SP) return null; if (!SPS.SP.zat || !Array.isArray(SPS.SP.zat.cases)) SPS.SP.zat = zatDefault(R); const Z = SPS.SP.zat;
  (R.sol || []).forEach(S => { const p = pre(S.tm); if (p) Z.cases.forEach(c => { if (c.on && !(p in c.on)) c.on[p] = c.id === 'G0' ? 'c' : ''; }); }); if (!Z.cases.some(c => c.id === Z.act)) Z.act = Z.cases[0] && Z.cases[0].id; return Z; }
export const zatSave = () => spSaveStat();
const nf = v => v == null || v === '' ? '' : String(Math.round(v * 1000) / 1000).replace('.', ',');

/* TABUĽA „Zaťažovacie stavy“: vľavo zoznam stavov, vpravo vybraný stav – druh, hodnota, zdroj a kde pôsobí podľa druhu prvku */
export function zatView(el, R, redo, close) { const Z = zat(R); if (!Z) { el.innerHTML = '<p>–</p>'; return; } const c = Z.cases.find(x => x.id === Z.act) || Z.cases[0], els = Object.keys(c.on || {});
  const nL = id => Z.loads.filter(l => l.lc === id).length;
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Zaťažovacie stavy</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b">
    <aside class="zt-l">${Z.cases.map(x => `<button class="zt-i${x.id === c.id ? ' on' : ''}" data-zc="${esc(x.id)}"><i style="background:#${ZCOL[x.typ].toString(16)}"></i><b>${esc(x.id)}</b><span>${esc(x.n)}</span><em>${x.q != null ? nf(x.q) + ' kN/m²' : x.id === 'G0' ? 'auto' : ''}${nL(x.id) ? ' · +' + nL(x.id) : ''}</em></button>`).join('')}<button class="sj-ms zt-add" data-zadd>+ pridať stav</button></aside>
    <section class="zt-r"><div class="zt-row"><label>Názov</label><input data-zf="n" value="${esc(c.n)}"></div>
      <div class="zt-row"><label>Druh</label><div class="ro-seg">${ZTYP.map(([k, l]) => `<button class="${c.typ === k ? 'on' : ''}" data-zt="${k}">${l}</button>`).join('')}</div></div>
      ${c.id === 'G0' ? `<div class="zt-row"><label>Hodnota</label><span class="zt-s">automaticky ${esc(c.src)}</span></div>` : `<div class="zt-row"><label>Plošné zaťaženie</label><span><input class="zt-q" data-zf="q" inputmode="decimal" value="${nf(c.q)}" placeholder="–"> kN/m²</span><span class="zt-s">${esc(c.src || 'zadané ručne')}</span></div>`}
      <div class="zt-row zt-tt"><label>Pôsobí na</label><span class="zt-s">podľa druhu prvku – kde je plošné zaťaženie (prepočet na prúty pribudne s výpočtom)</span></div>
      <table class="zt-t"><tbody>${els.map(p => `<tr><td><b>${esc(p)}</b> ${esc(ELN[p] || '')}</td><td><div class="ro-seg">${[['', 'nie'], ['h', 'horný pás'], ['d', 'dolný pás'], ['c', 'celý prvok']].map(([k, l]) => `<button class="${(c.on[p] || '') === k ? 'on' : ''}" data-zon="${esc(p)}:${k}">${l}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table>
      <div class="zt-row"><label>Ručné zaťaženia</label><span class="zt-s">${nL(c.id) ? nL(c.id) + ' (bodové / spojité) – pridávajú sa dole v lište' : 'žiadne – pridávajú sa dole v lište (Bodová sila, Spojité na prút)'}</span></div>
      ${/^C/.test(c.id) ? '<div class="zt-row"><label></label><button class="sj-ms zt-del" data-zdel>Zmazať tento stav</button></div>' : ''}</section></div></div>`;
  const save = () => { zatSave(); redo(); };
  el.querySelector('[data-jx]').onclick = close;
  el.querySelectorAll('[data-zc]').forEach(b => b.onclick = () => { Z.act = b.dataset.zc; save(); });
  el.querySelector('[data-zadd]').onclick = () => { let i = 1; while (Z.cases.some(x => x.id === 'C' + i)) i++; Z.cases.push({id: 'C' + i, n: 'Nový stav', typ: 'I', q: null, src: '', on: Object.fromEntries(els.map(p => [p, '']))}); Z.act = 'C' + i; save(); };
  el.querySelectorAll('[data-zt]').forEach(b => b.onclick = () => { c.typ = b.dataset.zt; save(); });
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
  ['mat', 'Materiál (predvolený)', 'sel', [['C16', 'C16'], ['C20', 'C20'], ['C24', 'C24'], ['C30', 'C30'], ['GL24h', 'GL24h']], 'C24', 'EN 338 / EN 14080 – podľa exportu strechy, inak OVERIŤ']];
export function proj(R) { if (!SPS.SP) return {}; const P = SPS.SP.proj = SPS.SP.proj || {}, L = R && R.load || {};
  if (P.sz == null && L.sz) P.sz = String(L.sz); if (P.wz == null && L.wz) P.wz = String(L.wz);
  if (P.h == null && R && R.sol) { let zt = -1e9; R.sol.forEach(S => (S.members || []).forEach(m => (m.V || []).forEach(v => { const z = S.mx ? S.mx.o[2] + v[0] * S.mx.ex[2] + v[1] * S.mx.ey[2] + v[2] * S.mx.ez[2] : 0; zt = Math.max(zt, z); }))); const zb = ((R.pmr && R.pmr.layout && R.pmr.layout.walls) || []).map(w => w.zb).filter(v => v != null); if (zt > -1e9) P.h = Math.round(zt - (zb.length ? Math.min(...zb) : 0)); }
  PF.forEach(([k, , , , d]) => { if (P[k] == null && d != null) P[k] = d; }); return P; }
export function projView(el, R, redo, close) { const P = proj(R), L = R && R.load || {}, src = k => ({sz: L.sz ? 'zo zákazky (export strechy)' : '', wz: L.wz ? 'zo zákazky (export strechy)' : '', h: 'z modelu – od spodku stien po najvyšší bod'})[k] || '';
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Projekt</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1"><section class="zt-r">
    ${PF.map(([k, l, t, o, , nt]) => `<div class="zt-row"><label>${l}</label>${t === 'sel' ? `<div class="ro-seg">${o.map(([v, n]) => `<button class="${String(P[k]) === v ? 'on' : ''}" data-pv="${k}:${esc(v)}">${esc(n)}</button>`).join('')}</div>` : `<span><input class="zt-q${t === 'txt' ? ' zt-tx' : ''}" data-pf="${k}" ${t === 'num' ? 'inputmode="decimal"' : ''} value="${esc(P[k] != null ? P[k] : '')}" placeholder="–">${t === 'num' ? ' ' + o : ''}</span>`}<span class="zt-s">${esc(src(k) || nt)}</span></div>`).join('')}
    <p class="zt-n">Výsledky budú predbežné, kým ich neoverí statik. Hodnoty označené OVERIŤ treba potvrdiť.</p></section></div></div>`;
  const save = () => { zatSave(); redo(); };
  el.querySelector('[data-jx]').onclick = close;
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

// ================================================================== KOMBINÁCIE (14. 12. používateľ: „potom zaťažovacie stavy a potom kombinácie“)
// Automaticky zo stavov podľa druhu: EN 1990 rov. 6.10 (STR), γ podľa tab. A1.2(B), ψ podľa tab. A1.1 – hodnoty SK NA OVERIŤ.
export const GAM = {Gsup: 1.35, Ginf: 1.0, Q: 1.5}, PSI = {S: [0.5, 0.2, 0], W: [0.6, 0.2, 0], Q: [0, 0, 0], I: [0.7, 0.5, 0.3]};
export function kombinacie(Z) { const C = Z.cases, ids = t => C.filter(c => c.typ === t).map(c => c.id), G = ids('G'), V = ['S', 'W', 'Q', 'I'].filter(t => ids(t).length), out = [];
  const row = (nm, kind, f, note) => out.push({nm, kind, f, note});
  const fG = g => Object.fromEntries(G.map(id => [id, g]));
  row('MSÚ 1', 'MSÚ', fG(GAM.Gsup), 'len stále');
  V.forEach(lead => { const f = fG(GAM.Gsup); ids(lead).forEach(id => { f[id] = GAM.Q; }); V.filter(t => t !== lead).forEach(t => ids(t).forEach(id => { f[id] = Math.round(GAM.Q * PSI[t][0] * 100) / 100; })); row('MSÚ ' + (out.length + 1), 'MSÚ', f, 'hlavné: ' + ({S: 'sneh', W: 'vietor', Q: 'úžitkové', I: 'iné'})[lead]); });
  if (ids('W').length) { const f = fG(GAM.Ginf); ids('W').forEach(id => { f[id] = GAM.Q; }); row('MSÚ ' + (out.length + 1), 'MSÚ', f, 'vietor – sanie / zdvih (stále priaznivé)'); }
  const n0 = out.length; V.forEach(lead => { const f = fG(1); ids(lead).forEach(id => { f[id] = 1; }); V.filter(t => t !== lead).forEach(t => ids(t).forEach(id => { f[id] = PSI[t][0]; })); row('MSP ' + (out.length - n0 + 1), 'MSP charakteristická', f, 'hlavné: ' + ({S: 'sneh', W: 'vietor', Q: 'úžitkové', I: 'iné'})[lead]); });
  { const f = fG(1); V.forEach(t => ids(t).forEach(id => { if (PSI[t][2]) f[id] = PSI[t][2]; })); row('MSP ' + (out.length - n0 + 1), 'MSP kvázistála', f, 'dotvarovanie (ψ2)'); }
  return out; }
export function kombView(el, R, redo, close) { const Z = zat(R), K = kombinacie(Z), C = Z.cases, n = v => v == null ? '' : String(v).replace('.', ',');
  el.innerHTML = `<div class="sj-w zt"><header class="sj-h"><b>Kombinácie</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header><div class="ap-bd zt-b zt-1"><section class="zt-r">
    <table class="zt-t zt-k"><thead><tr><th>Kombinácia</th><th>Druh</th>${C.map(c => `<th title="${esc(c.n)}">${esc(c.id)}</th>`).join('')}<th></th></tr></thead><tbody>${K.map(k => `<tr><td><b>${esc(k.nm)}</b></td><td class="zt-s">${esc(k.kind)}</td>${C.map(c => `<td class="zt-c">${n(k.f[c.id])}</td>`).join('')}<td class="zt-s">${esc(k.note)}</td></tr>`).join('')}</tbody></table>
    <p class="zt-n">EN 1990 rov. 6.10 (STR): γG = ${n(GAM.Gsup)} (nepriaznivé) / ${n(GAM.Ginf)} (priaznivé), γQ = ${n(GAM.Q)} – tab. A1.2(B). ψ0 / ψ1 / ψ2: sneh ${PSI.S.map(n).join(' / ')}, vietor ${PSI.W.map(n).join(' / ')}, úžitkové na strechách (H) ${PSI.Q.map(n).join(' / ')} – tab. A1.1. Hodnoty SK NA (aj 6.10a/b) <b>OVERIŤ</b>. Kombinácie sa tvoria samy zo zaťažovacích stavov podľa ich druhu.</p></section></div></div>`;
  el.querySelector('[data-jx]').onclick = close; }
