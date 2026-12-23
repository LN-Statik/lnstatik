// Vrstvy drevenej steny: kam siahajú, koľko je ich m² a dosiek; výkaz dosiek a lát zo všetkých skladieb projektu (steny, stropy, strechy). Skladby: skladba.js, skladbyProjektu.js.
//   Vrstva obíde roh po čiaru rovnakej vrstvy susednej steny, na priečnu stenu dosadne a tam, kde sa pripája rám inej steny, má medzeru. Vrstvy nič nenesú a do kontroly prienikov nejdú (rám áno).
// Vlastník: tento súbor (čistý výpočet); zvonka vrstvyStrany(typ, strana 'von' | 'dnu', skladby) → vrstvy od rámu, vrstvySteny(x, V, skladby) → [{strana, zn (1 vľavo | −1 vpravo od smeru a → b), i, v (vrstva – skladba.js), t, d0, d1 (od osi steny), S: [od, po], medzery: [[od, po]…], plocha (m²)}],
//   doskySteny(x, S) → počet dosiek formátu typu na jednu vrstvu (styky na rastri, odrezky sa nepočítajú späť), plochaStrechy(r) → m², vykazVrstiev(m, V) → [{n (názov), t, plocha (m²) | bm (bežné metre lát), dosiek}].
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, plocha as plochaB} from './rovina.js';
import {rozmerOtvoru} from './strop.js';
import {plochyStrechy} from './strecha.js';
import {strany} from './skladba.js';
import {vModeli} from './latky.js';
import {latySteny, drevoStrechy} from './latovanie.js';
import {najdiSkladbu} from './skladbyProjektu.js';

export const vrstvyStrany = (typ, strana, skladby) => { const s = typ.skl && (skladby || []).find(q => q.id === typ.skl); return s ? strany(s)[strana].filter(v => v.t > 0) : []; };
const smer = w => jednotkovy(odcitaj(w.b, w.a)), sucet = L => L.reduce((s, v) => s + v.t, 0);

export function vrstvySteny(x, V, skladby) {
  const w = x.p, u = smer(w), n = kolmy(u), [L0, L1] = x.tvar.S, rad = (y, zn) => vrstvyStrany(y.typ, zn === y.von ? 'von' : 'dnu', skladby), zo = (o, zn, i) => { const y = V.find(q => q.p.id === o.id && q.typ && q.konce); return o.t / 2 + (y ? sucet(i == null ? rad(y, zn) : rad(y, zn).slice(0, i + 1)) : 0); };
  // kam siaha vrstva i (jej vonkajší líc d od osi) na konci k: roh = priesečník s rovnakou vrstvou suseda, styk = líc priečnej steny aj s jej vrstvami
  const koniec = (k, zn, d, i, kraj) => { const E = x.konce[k], o = E.o[0]; if (!o || E.o.length > 1 || (E.druh !== 'roh' && E.druh !== 'styk')) return kraj; const uo = smer(o), no = kolmy(uo), P = w[k], ja = Math.sign(skalar(odcitaj(w[k === 'a' ? 'b' : 'a'], P), no)) || 1; let strana = ja, dO = zo(o, ja);
    if (E.druh === 'roh') { const on = Math.sign(skalar(odcitaj(o[E.kO === 'a' ? 'b' : 'a'], P), n)) || 1; if (zn !== on) strana = -ja; dO = zo(o, strana, i); } const X = priesecnik(plus(w.a, n, zn * d), u, plus(o.a, no, strana * dO), uo); return X ? skalar(odcitaj(X, w.a), u) : kraj; };
  const T = V.filter(y => y !== x && y.p.typ === 'stena' && y.p.pd === w.pd && ['a', 'b'].some(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w))).flatMap(y => ['a', 'b'].filter(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w)).map(k => { const uy = smer(y.p), X = priesecnik(y.p[k], uy, w.a, u), s = X ? skalar(odcitaj(X, w.a), u) : 0, sk = Math.max(0.2, Math.abs(vektorovy(uy, u))), zn = Math.sign(skalar(odcitaj(y.p[k === 'a' ? 'b' : 'a'], w.a), n)) || 1; return {zn, r: [s - y.p.t / 2 / sk, s + y.p.t / 2 / sk]}; }));
  return ['von', 'dnu'].flatMap(strana => { const zn = strana === 'von' ? x.von : -x.von; let d = w.t / 2; return rad(x, zn).map((v, i) => { const d0 = d, d1 = d += v.t, S = [koniec('a', zn, d1, i, L0), koniec('b', zn, d1, i, L1)], medzery = T.filter(q => q.zn === zn).map(q => q.r), otv = (w.otvory || []).reduce((s, o) => s + Math.max(0, Math.min(S[1], o.s + o.w) - Math.max(S[0], o.s)) * Math.max(0, Math.min(w.v, o.p + o.h) - o.p), 0);
    return {strana, zn, i, v, t: v.t, d0, d1, S, medzery, plocha: Math.max(0, (S[1] - S[0] - medzery.reduce((s, r) => s + r[1] - r[0], 0)) * w.v - otv) / 1e6}; }); });
}

// dosky formátu typu (dw × dh) od začiatku rastra; pole, ktoré celé zaberá otvor, dosku nepotrebuje
export function doskySteny(x, [s0, s1]) {
  const {dw, dh, roz} = x.typ, v = x.p.v, r0 = x.raster.length ? x.raster[0] - x.smer * roz : s0, O = x.p.otvory || [], i0 = Math.floor((Math.min(s0, s1) - r0) / dw), i1 = Math.ceil((Math.max(s0, s1) - r0) / dw); let n = 0;
  for (let i = i0; i < i1; i++) { const a = Math.max(s0, r0 + i * dw), b = Math.min(s1, r0 + (i + 1) * dw); if (b - a < 1) continue; for (let z = 0; z < v - 1; z += dh) { const h = Math.min(v, z + dh); if (!O.some(o => o.s <= a && o.s + o.w >= b && o.p <= z && o.p + o.h >= h)) n++; } }
  return n;
}
// spolu za projekt len to, čo sa vyrába a predáva (drevo, OSB, preglejka – latky.js vm): dosky v m² (na stene aj počet), laty v bežných metroch; vrstvy pod stropnicami a krokvami z plochy
export function vykazVrstiev(m, V) {
  const M = new Map(), pridaj = (n, t, o) => { const k = n + '|' + t, q = M.get(k) || M.set(k, {n, t, dosiek: 0}).get(k); for (const [c, v] of Object.entries(o)) q[c] = (q[c] || 0) + v; }, skladby = (m.zadanie || {}).skladby || [];
  const lata = (v, mm) => pridaj((v.m || 'Laty') + ' ' + v.b + ' × ' + String(v.t).replace('.', ','), v.t, {bm: mm / 1000}), zPlochy = (v, P) => v.b ? lata(v, P / v.roz * 1e6) : pridaj(v.m, v.t, {plocha: P}), nase = L => L.filter(v => v.t > 0 && vModeli(v.k)), dlzka = D => D.reduce((a, d) => a + d.rozmer.L, 0);
  for (const x of V) { const w = x.p; if (w.typ === 'stena' && x.konce) for (const q of vrstvySteny(x, V, skladby)) { if (!vModeli(q.v.k)) continue; if (q.v.b) lata(q.v, dlzka(latySteny(x, q))); else pridaj(q.v.m, q.t, {plocha: q.plocha, dosiek: q.t <= x.typ.dt ? doskySteny(x, q.S) : 0}); }
    if (w.typ !== 'strop') continue; const s = najdiSkladbu(m, x.typ.skl), P = Math.max(0, Math.abs(plochaB(w.body)) - x.otvory.reduce((a, o) => a + Math.abs(plochaB(rozmerOtvoru(o))), 0)) / 1e6; if (s) for (const v of nase(s.vrstvy)) zPlochy(v, P); else if (x.typ.zaklop) pridaj('Záklop stropu', x.typ.zaklop, {plocha: P}); }
  for (const r of m.prvky) { const s = r.typ === 'strecha' && najdiSkladbu(m, r.skl); if (!s) continue; const p = m.podlazia.find(q => q.id === r.pd) || m.podlazia[0]; for (const {v, dreva} of drevoStrechy(r, p.z + p.h + (r.dz || 0), V, s)) v.b ? lata(v, dlzka(dreva)) : pridaj(v.m, v.t, {plocha: dreva.reduce((a, d) => a + d.plocha, 0)}); for (const v of nase(strany(s).dnu)) zPlochy(v, plochaStrechy(r)); }
  return [...M.values()].map(q => ({...q, ...(q.plocha != null ? {plocha: Math.round(q.plocha * 10) / 10} : {}), ...(q.bm ? {bm: Math.round(q.bm)} : {})}));
}
// šikmá plocha strechy aj s presahmi (m²)
export const plochaStrechy = r => { const R = plochyStrechy(r, 0); return R.chyba ? 0 : R.plochy.reduce((a, f) => a + Math.abs(plochaB(f.body)) * Math.hypot(1, f.rov[0], f.rov[1]), 0) / 1e6; };
