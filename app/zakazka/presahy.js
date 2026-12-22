// Presahy a sklony vybratej strechy priamo na ploche, v 2D aj 3D (22. 12. používateľ: „presahy chcem vedieť priamo nastaviť v modeli či v 2D… nie v paneli“, „chcem vidieť aj uhly… menej nápadne a decentne“).
// Drobné sivé čísla ako kóta: presah pozdĺž okraja strany, sklon v strede plochy; pod kurzorom sa rozsvietia. Klik = napíš novú hodnotu a Enter, Tab = ďalšia, Esc = nechať. Bodka na okraji sa dá zobrať klikom a presah ťahať (úchop 'p<i>').
// Vlastník: tento súbor (čísla na ploche); zvonka bodPresahu(strecha, i, z0) → [x, y, z], navrhPresahu(model, u, K, dlzka) → prvky,
//   presahy(plocha, {strecha() → prvok | null, z0(r), naObrazovku([x, y, z]), zmen('presah' | 'uhol', i, v)}) → {obnov(), umiestni(), zrus()}.
import {h} from '../spolocne/ui.js';
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, plocha as obsah} from '../model/rovina.js';
import {presahHrany, nastavPresah, plochyStrechy} from '../model/strecha.js';
import {upravStrechu} from '../model/odkvap.js';

const OD_OKRAJA = 13;      // px od okraja strechy po stred čísla
const strana = (r, i) => { const a = r.body[i], b = r.body[(i + 1) % r.body.length], dnu = kolmy(jednotkovy(odcitaj(b, a))); return {S: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], von: [-dnu[0], -dnu[1]]}; };
const mm = v => Math.round(v).toLocaleString('sk-SK');

// stred okraja strany i vo výške strechy (na štíte je to výška plochy v tom mieste)
export function bodPresahu(r, i, z0) {
  const {S, von} = strana(r, i), p = plus(S, von, presahHrany(r, i)), q = plus(p, von, -2);
  const f = (plochyStrechy(r, z0).plochy || []).find(f => f.body.every((a, k) => vektorovy(odcitaj(f.body[(k + 1) % f.body.length], a), odcitaj(q, a)) >= -1e3));
  return [p[0], p[1], f ? f.rov[0] * p[0] + f.rov[1] * p[1] + f.rov[2] : z0];
}
export function navrhPresahu(m, u, K, dl) {
  const M = {podlazia: m.podlazia, typy: m.typy, prvky: JSON.parse(JSON.stringify(m.prvky))}, r = M.prvky.find(p => p.id === u.id), i = +u.k.slice(1); if (!r || !K) return M.prvky;
  const {S, von} = strana(r, i), v = dl != null ? dl : Math.max(0, Math.round(skalar(odcitaj(K, S), von))); upravStrechu(M, r, q => nastavPresah(q, v, i)); return M.prvky;
}

// miesto pre sklon plochy strany i: v jej hornej časti (stred plochy ostane voľný na klik) – štít plochu nemá
function stredPlochy(r, i, z0) {
  const F = (plochyStrechy(r, z0).plochy || []).filter(f => f.hrana === i).map(f => ({f, A: Math.abs(obsah(f.body.map(q => [q[0], q[1]])))})).sort((a, b) => b.A - a.A)[0]; if (!F) return null;
  const B = F.f.body, n = B.length, T = B.map((a, k) => { const b = B[(k + 1) % n], w = vektorovy(a, b); return [w, (a[0] + b[0]) * w, (a[1] + b[1]) * w]; }).reduce((s, q) => s.map((v, k) => v + q[k])), x = T[1] / T[0] / 3, y = T[2] / T[0] / 3, c = [x, y, F.f.rov[0] * x + F.f.rov[1] * y + F.f.rov[2]], g = jednotkovy([F.f.rov[0], F.f.rov[1]]);
  let t = Infinity; B.forEach((a, k) => { const b = B[(k + 1) % n], e = odcitaj(b, a), m = [e[1], -e[0]], v = skalar(m, g); if (v > 1e-9) t = Math.min(t, skalar(odcitaj(a, c), m) / v); });      // od ťažiska po svahu k vrchu plochy
  const s = Number.isFinite(t) ? t / 2 : 0; return [c[0] + g[0] * s, c[1] + g[1] * s, c[2] + s * Math.hypot(F.f.rov[0], F.f.rov[1])];
}
const text = {presah: mm, uhol: v => String(Math.round(v * 10) / 10).replace('.', ',') + '°'};

export function presahy(plocha, {strecha, z0, naObrazovku, zmen}) {
  let L = [], kluc = '', otvoreny = null;      // L = [{co, i, bod, von, tl}], otvoreny = 'co i', ktoré číslo sa píše
  const box = h('div', {trieda: 'zp-presahy'}); plocha.append(box);
  ['pointerdown', 'pointerup', 'dblclick'].forEach(t => box.addEventListener(t, ev => ev.stopPropagation()));
  function pis(k) { otvoreny = k; kluc = ''; obnov(); const e = box.querySelector('input'); if (e) { e.focus(); e.select(); } }
  function prvok(r, co, i) {
    const v = co === 'uhol' ? r.hrany[i].u : presahHrany(r, i), k = co + ' ' + i, nazov = co === 'uhol' ? 'sklon plochy ' + (i + 1) : (r.hrany[i].d === 'stit' ? 'presah štítu ' : 'presah strany ') + (i + 1);
    if (otvoreny !== k) return h('button', {type: 'button', ['data-' + co]: i, title: (co === 'uhol' ? 'sklon' : 'presah') + ' – klikni a napíš', 'aria-label': nazov, onclick: () => pis(k)}, text[co](v));
    const teraz = String(Math.round(v * 10) / 10).replace('.', ','), uloz = () => { let n = parseFloat(e.value.replace(/\s/g, '').replace(',', '.')); if (co === 'presah') n = Math.round(n); if ((co === 'uhol' ? n > 0 && n < 90 : n >= 0 && n <= 1e5) && Math.abs(n - v) > 0.01) zmen(co, i, n); };
    const zavri = dalsi => { if (otvoreny !== k) return; otvoreny = null; uloz(); if (dalsi == null) { kluc = ''; obnov(); } else pis(dalsi); };
    const e = h('input', {value: teraz, inputmode: 'decimal', 'aria-label': nazov, ['data-' + co]: i, onblur: () => zavri()});
    e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); zavri(); } else if (ev.key === 'Tab') { ev.preventDefault(); const P = L.filter(x => x.co === co), j = P.findIndex(x => x.i === i); zavri(co + ' ' + P[(j + (ev.shiftKey ? P.length - 1 : 1)) % P.length].i); } else if (ev.key === 'Escape') { ev.preventDefault(); e.value = teraz; zavri(); } });
    return e;
  }
  function obnov() {
    const r = strecha(), k = r ? JSON.stringify(r) + '|' + otvoreny : ''; if (!r) otvoreny = null; if (k === kluc) return; kluc = k; const z = r && z0(r);
    L = !r ? [] : r.hrany.flatMap((x, i) => { const s = x.d !== 'stit' && stredPlochy(r, i, z); return [{co: 'presah', i, bod: bodPresahu(r, i, z), von: strana(r, i).von}, ...(s ? [{co: 'uhol', i, bod: s}] : [])]; }).map(x => ({...x, tl: prvok(r, x.co, x.i)}));
    box.replaceChildren(...L.map(x => x.tl)); umiestni();
  }
  function umiestni() {
    for (const {bod: B, von, tl} of L) { const a = naObrazovku(B); let d = [0, 0], f = 0;
      if (von) { const e = odcitaj(naObrazovku([B[0] + von[0] * 500, B[1] + von[1] * 500, B[2]]), a), l = Math.hypot(...e), s = l > 0.5 ? [e[0] / l, e[1] / l] : [0, -1], p = odcitaj(naObrazovku([B[0] - von[1] * 500, B[1] + von[0] * 500, B[2]]), a); d = [s[0] * OD_OKRAJA, s[1] * OD_OKRAJA]; f = Math.atan2(p[1], p[0]); if (f > Math.PI / 2 + 0.01) f -= Math.PI; else if (f <= -Math.PI / 2 + 0.01) f += Math.PI; if (f > Math.PI / 2 - 0.02) f -= Math.PI; }      // pozdĺž okraja, čitateľné zdola alebo sprava
      tl.style.transform = `translate(${(a[0] + d[0]).toFixed(1)}px,${(a[1] + d[1]).toFixed(1)}px) translate(-50%,-50%) rotate(${f.toFixed(4)}rad)`; }
  }
  return {obnov, umiestni, zrus() { otvoreny = null; box.remove(); }};
}
