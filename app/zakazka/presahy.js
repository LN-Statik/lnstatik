// Presahy vybratej strechy priamo na ploche, v 2D aj 3D (22. 12. používateľ: „presahy chcem vedieť priamo nastaviť v modeli či v 2D… nie v paneli“).
// Pri každej strane (aj štíte) je jej číslo: klik = napíš nový presah a Enter, Tab = ďalšia strana, Esc = nechať. Bodka na okraji sa dá zobrať klikom a presah ťahať (úchop 'p<i>').
// Vlastník: tento súbor (čísla na ploche); zvonka bodPresahu(strecha, i, z0) → [x, y, z], navrhPresahu(model, u, K, dlzka) → prvky,
//   presahy(plocha, {strecha() → prvok | null, z0(r), naObrazovku([x, y, z]), zmen(i, v)}) → {obnov(), umiestni(), zrus()}.
import {h} from '../spolocne/ui.js';
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy} from '../model/rovina.js';
import {presahHrany, nastavPresah, plochyStrechy} from '../model/strecha.js';
import {upravStrechu} from '../model/odkvap.js';

const OD_OKRAJA = 22;      // px od okraja strechy po stred čísla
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

export function presahy(plocha, {strecha, z0, naObrazovku, zmen}) {
  let L = [], kluc = '', otvoreny = null;      // L = [{i, tl}], otvoreny = strana, ktorej číslo sa píše
  const box = h('div', {trieda: 'zp-presahy'}); plocha.append(box);
  ['pointerdown', 'pointerup', 'dblclick'].forEach(t => box.addEventListener(t, ev => ev.stopPropagation()));
  function pis(i) { otvoreny = i; kluc = ''; obnov(); const e = box.querySelector('input'); if (e) { e.focus(); e.select(); } }
  function prvok(r, i) {
    const v = presahHrany(r, i), nazov = (r.hrany[i].d === 'stit' ? 'presah štítu ' : 'presah strany ') + (i + 1);
    if (otvoreny !== i) return h('button', {type: 'button', 'data-presah': i, title: 'presah – klikni a napíš', 'aria-label': nazov, onclick: () => pis(i)}, mm(v));
    const uloz = () => { const n = Math.round(parseFloat(e.value.replace(/\s/g, '').replace(',', '.'))); if (n >= 0 && n <= 1e5 && n !== Math.round(v)) zmen(i, n); };
    const zavri = dalsi => { if (otvoreny !== i) return; otvoreny = null; uloz(); if (dalsi == null) { kluc = ''; obnov(); } else pis(dalsi); };
    const e = h('input', {value: Math.round(v), inputmode: 'numeric', 'aria-label': nazov, 'data-presah': i, onblur: () => zavri()});
    e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); zavri(); } else if (ev.key === 'Tab') { ev.preventDefault(); const n = r.hrany.length; zavri((i + (ev.shiftKey ? n - 1 : 1)) % n); } else if (ev.key === 'Escape') { ev.preventDefault(); e.value = Math.round(v); zavri(); } });
    return e;
  }
  function obnov() { const r = strecha(), k = r ? JSON.stringify(r) + '|' + otvoreny : ''; if (!r) otvoreny = null; if (k === kluc) return; kluc = k; L = r ? r.hrany.map((_, i) => ({i, tl: prvok(r, i)})) : []; box.replaceChildren(...L.map(x => x.tl)); umiestni(); }
  function umiestni() {
    const r = L.length && strecha(); if (!r) return; const z = z0(r);
    for (const {i, tl} of L) { if (!r.hrany[i]) continue; const B = bodPresahu(r, i, z), {von} = strana(r, i), a = naObrazovku(B), b = naObrazovku([B[0] + von[0] * 500, B[1] + von[1] * 500, B[2]]), e = odcitaj(b, a), l = Math.hypot(...e), s = l > 0.5 ? [e[0] / l, e[1] / l] : [0, -1];
      tl.style.transform = `translate(${(a[0] + s[0] * OD_OKRAJA).toFixed(1)}px,${(a[1] + s[1] * OD_OKRAJA).toFixed(1)}px) translate(-50%,-50%)`; }
  }
  return {obnov, umiestni, zrus() { otvoreny = null; box.remove(); }};
}
