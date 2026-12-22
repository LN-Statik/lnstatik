// Rez väzby (22. 12. používateľ: „rovnaký editor“ pre väzníky aj klasický krov): väzba zboku s kótami, rozmery typu vpravo, úchopy v reze sa ťahajú do strán a majú presnú polohu číslom.
//   Väzník: uzly pásov (patria typu – zmenia všetky jeho kusy; uzol v lome strechy alebo na konci je pevný). Priečna väzba: väznice (posunie sa celá väznica). Väznica = pozdĺžna väzba: jej stĺpiky a pásiky.
// Vlastník: tento súbor; zvonka rezVazby(plocha, {stav, id, naZavri}) → {zavri} alebo null (väzba nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {uzlyZTvaru} from '../model/vaznik.js';
import {dosadnutie} from '../model/krov.js';
import {drevaModelu} from '../model/dreva.js';
import {plus, skalar} from '../model/rovina.js';
import {panel} from './panel.js';
import {pole, cast} from './polia.js';
import {castTypu} from './pravyKrov.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), OKRAJ = 0.06, CHYT_PX = 10;      // okraj obrazu, dosah chytenia väznice pod krokvu
const kopia = x => JSON.parse(JSON.stringify(x));

// úchopy rezu: [{kluc, s, z, pevny, nazov, zvisle? (má aj výšku)}] a zmena(model, kluc, s, z) → true, ak sa dá
const DRUHY = {
  vaznik: {uchopy: x => ['h', 'd'].flatMap(k => x.tvar.uzly[k].map((q, i) => ({kluc: k + i, s: q.s, z: q.z, pevny: !!q.pevny, nazov: k === 'h' ? 'Uzol horného pásu' : 'Uzol dolného pásu'}))),
    retaze: x => [x.tvar.uzly.h.map(q => q.s), x.tvar.uzly.d.map(q => q.s)], spodok: x => x.tvar.z0,
    zmena(m, x, kluc, v) { const U = uzlyZTvaru(x.tvar, kluc[0], +kluc.slice(1), v); if (U) m.typy.find(t => t.id === x.typ.id).uzly = U; return !!U; }},
  // priečna väzba: väznice, ktoré ňou prechádzajú – ťahajú sa do strán aj na výšku; tesne pri krokve sa chytia na dosadnutie
  krov: {uchopy: x => x.tvar.vaznice.map(v => ({kluc: v.x.p.id, s: v.s, z: v.z - v.x.typ.v / 2, zvisle: true, vrch: v.x.p.z, pevny: false, nazov: 'Väznica ' + v.x.znacka})),
    retaze: x => [[], x.tvar.vaznice.map(v => v.s)], spodok: x => Math.min(x.tvar.zU, ...x.tvar.opory.map(o => o.zs)),
    zmena(m, x, kluc, v, vrch, chytit = 0) { const w = m.prvky.find(p => p.id === kluc), o = x.tvar.vaznice.find(q => q.x.p.id === kluc), c = o ? skalar(x.u, o.x.n) : 0; if (!w || !(v > x.tvar.S[0] && v < x.tvar.S[1]) || Math.abs(c) < 0.1) return false;
      const d = (v - o.s) * c, r = q => plus(q, o.x.n, d).map(Math.round); w.a = r(w.a); w.b = r(w.b); if (vrch != null) w.z = Math.round(vrch);
      if (chytit) { const z = dosadnutie(m.prvky, m.typy, m.podlazia, w); if (z != null && Math.abs(z - w.z) <= chytit) w.z = z; } return true; }},
  vaznica: {uchopy: () => [], retaze: x => [[], x.tvar.stlpiky], spodok: x => x.tvar.z0, zmena: () => false},
};

export function rezVazby(plocha, {stav: S, id, naZavri}) {
  const najdi = (m = S.p.model) => drevaModelu(m.prvky, m.typy, m.podlazia).find(x => x.p.id === id && x.tvar), prvy = najdi(); if (!prvy) return null;
  const D = DRUHY[prvy.p.typ]; let zvoleny = null, tah = null;      // zvoleny = kľúč úchopu; tah = {kluc, model (náhľad), naS}
  const obraz = h('div', {trieda: 'rz-obr'}), bok = h('div', {trieda: 'rz-bok'}), nadpis = h('span', {trieda: 'rz-n'});
  const P = panel(plocha, {kluc: 'rez', nazov: 'Rez', hlavicka: nadpis, telo: h('div', {trieda: 'rz'}, obraz, bok), naZavri});

  function kresli() {
    const x = najdi(tah && tah.model || undefined); if (!x) return naZavri();
    const t = x.tvar, [S0, S1] = t.S, r = obraz.getBoundingClientRect(), vrch = Math.max(...t.H.map(p => p[1])), z0 = D.spodok(x), V = vrch - z0, L = S1 - S0;
    const k = Math.min(r.width * (1 - 2 * OKRAJ) / L, (r.height - 130) / V), X = v => (r.width - L * k) / 2 + (v - S0) * k, Y = z => (r.height - 60 + V * k) / 2 + 20 - (z - z0) * k, bod = q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1);
    nadpis.textContent = (x.znacka || '') + ' · ' + mm(L) + ' × ' + mm(V);
    const text = (a, t) => { const e = s('text', a); e.textContent = t; return e; };
    const kota = (a, b, y) => s('g', {class: 'rz-kota'}, s('path', {d: `M${X(a)} ${y}H${X(b)}M${X(a)} ${y - 5}v10M${X(b)} ${y - 5}v10`}), text({x: (X(a) + X(b)) / 2, y: y - 5}, (b - a) * k > 34 ? mm(b - a) : ''));
    const kotaV = (a, b, xx) => s('g', {class: 'rz-kota'}, s('path', {d: `M${xx} ${Y(a)}V${Y(b)}M${xx - 5} ${Y(a)}h10M${xx - 5} ${Y(b)}h10`}), text({x: 0, y: 0, transform: `translate(${xx - 6} ${(Y(a) + Y(b)) / 2}) rotate(-90)`}, mm(b - a)));
    const uchop = q => { const c = s('circle', {cx: X(q.s), cy: Y(q.z), r: 5, class: 'rz-uzol' + (q.pevny ? ' pevny' : '') + (zvoleny === q.kluc ? ' on' : ''), 'data-uzol': q.kluc});
      if (!q.pevny) c.addEventListener('pointerdown', ev => { ev.preventDefault(); zvoleny = q.kluc; tah = {kluc: q.kluc, model: null, naS: xx => S0 + (xx - obraz.getBoundingClientRect().left - X(S0)) / k, y0: ev.clientY, vrch: q.zvisle ? q.vrch : null, k}; kresli(); kresliBok(); }); return c; };
    // reťaze kót: uzly horného pásu nad strechou, dolné (väznice) pod väzbou, pod nimi celková dĺžka
    const retaz = (U, y) => !U.length ? [] : [S0, ...U.filter(v => v > S0 + 1 && v < S1 - 1), S1].map((v, i, A) => i ? kota(A[i - 1], v, y) : null), [hore, dolu] = D.retaze(x), dole = Y(z0);
    const drevo = x.dreva.slice().sort((a, b) => Math.abs(a.k0 + a.k1) - Math.abs(b.k0 + b.k1));      // klieštiny (pred krokvou) navrchu
    vymen(obraz, s('svg', {width: r.width, height: r.height},
      ...t.opory.flatMap(o => [o.zs != null && o.zs < o.z ? s('rect', {x: X(o.s0) - 6, y: Y(o.zs), width: (o.s1 - o.s0) * k + 12, height: 14, class: 'rz-opora'}) : null, s('rect', {x: X(o.s0), y: Y(o.z), width: Math.max(1, (o.s1 - o.s0) * k), height: o.zs != null && o.zs < o.z ? (o.z - o.zs) * k : 14, class: 'rz-opora'})]),
      ...(t.vaznice || []).map(v => s('rect', {x: X(v.s0), y: Y(v.z), width: (v.s1 - v.s0) * k, height: (v.z - v.z0) * k, class: 'rz-prut rz-hlbka'})),
      ...drevo.map(q => s('polygon', {points: q.B.map(bod).join(' '), class: 'rz-prut' + (q.meno === 'klieština' ? ' rz-vpredu' : '')})), x.p.typ === 'vaznica' ? null : s('polyline', {points: t.H.map(bod).join(' '), class: 'rz-strecha'}),
      ...retaz(hore, Y(vrch) - 16), ...retaz(dolu, dole + 38), kota(S0, S1, dole + 62), kotaV(z0, vrch, X(S0) - 16), ...D.uchopy(x).map(uchop)));
  }
  function kresliBok() {
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const x = najdi(); if (!x) return; const q = D.uchopy(x).find(u => u.kluc === zvoleny);
    vymen(bok, cast('Typ ' + x.typ.id + ' · ' + S.p.model.prvky.filter(p => p.typ === x.p.typ && p.tid === x.typ.id).length + ' ks'), castTypu(S, x.typ),
      q ? [cast(q.nazov), pole('Od začiatku', q.s - x.tvar.S[0], 'mm', v => { S.zmen(m => { D.zmena(m, x, q.kluc, x.tvar.S[0] + v); }); kresliBok(); }),
        q.zvisle ? pole('Vrch nad stenou', q.vrch, 'mm', v => { S.zmen(m => { D.zmena(m, x, q.kluc, q.s, v); }); kresliBok(); }, {min: -1e5}) : null] : null);
  }
  const pohyb = ev => { if (!tah) return; const m = kopia(S.p.model), v = Math.round(tah.naS(ev.clientX)), z = tah.vrch == null ? null : tah.vrch - (ev.clientY - tah.y0) / tah.k; if (D.zmena(m, najdi(), tah.kluc, v, z, CHYT_PX / tah.k) && najdi(m)) { tah.model = m; tah.ciel = [v, z, CHYT_PX / tah.k]; kresli(); } };
  const pusti = () => { if (!tah) return; const {kluc, ciel} = tah, x = najdi(); tah = null; if (ciel) S.zmen(m => { D.zmena(m, x, kluc, ...ciel); }); else kresli(); };
  document.addEventListener('pointermove', pohyb); document.addEventListener('pointerup', pusti);
  const velkost = new ResizeObserver(kresli); velkost.observe(obraz);
  const odhlas = S.naZmenu(() => { kresli(); kresliBok(); }); kresli(); kresliBok();
  return {zavri() { odhlas(); velkost.disconnect(); document.removeEventListener('pointermove', pohyb); document.removeEventListener('pointerup', pusti); P.zavri(); }};
}
