// Vrstvy drevenej steny a záklop stropu: kam siahajú, koľko je ich m² a dosiek. Skladby (materiál, hrúbka) sú z karty Projekt (zadanie.skladby); typ steny má zvonka (von) a zvnútra (dnu) jednu z nich, prvá vrstva je pri ráme.
//   Vrstva obíde roh po čiaru rovnakej vrstvy susednej steny, na priečnu stenu dosadne a tam, kde sa pripája rám inej steny, má medzeru. Vrstvy nič nenesú a do kontroly prienikov nejdú (rám áno).
// Vlastník: tento súbor (čistý výpočet); zvonka skladbaTypu(typ, strana, skladby) → vrstvy, vrstvySteny(x, V, skladby) → [{strana: 'von' | 'dnu', zn (1 vľavo | −1 vpravo od smeru a → b), i, m, t, d0, d1 (od osi steny), S: [od, po], medzery: [[od, po]…], plocha (m²)}],
//   doskySteny(x, S) → počet dosiek formátu typu na jednu vrstvu (styky na rastri, odrezky sa nepočítajú späť), vykazVrstiev(V, skladby) → [{m, t, plocha, dosiek}].
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, plocha as plochaB} from './rovina.js';
import {rozmerOtvoru} from './strop.js';

export const skladbaTypu = (typ, strana, skladby) => ((skladby || []).find(s => s.id === typ[strana]) || {vrstvy: []}).vrstvy.filter(v => v.t > 0);
const smer = w => jednotkovy(odcitaj(w.b, w.a)), sucet = L => L.reduce((s, v) => s + v.t, 0);

export function vrstvySteny(x, V, skladby) {
  const w = x.p, u = smer(w), n = kolmy(u), [L0, L1] = x.tvar.S, rad = (y, zn) => skladbaTypu(y.typ, zn === y.von ? 'von' : 'dnu', skladby), zo = (o, zn, i) => { const y = V.find(q => q.p.id === o.id && q.typ && q.konce); return o.t / 2 + (y ? sucet(i == null ? rad(y, zn) : rad(y, zn).slice(0, i + 1)) : 0); };
  // kam siaha vrstva i (jej vonkajší líc d od osi) na konci k: roh = priesečník s rovnakou vrstvou suseda, styk = líc priečnej steny aj s jej vrstvami
  const koniec = (k, zn, d, i, kraj) => { const E = x.konce[k], o = E.o[0]; if (!o || E.o.length > 1 || (E.druh !== 'roh' && E.druh !== 'styk')) return kraj; const uo = smer(o), no = kolmy(uo), P = w[k], ja = Math.sign(skalar(odcitaj(w[k === 'a' ? 'b' : 'a'], P), no)) || 1; let strana = ja, dO = zo(o, ja);
    if (E.druh === 'roh') { const on = Math.sign(skalar(odcitaj(o[E.kO === 'a' ? 'b' : 'a'], P), n)) || 1; if (zn !== on) strana = -ja; dO = zo(o, strana, i); } const X = priesecnik(plus(w.a, n, zn * d), u, plus(o.a, no, strana * dO), uo); return X ? skalar(odcitaj(X, w.a), u) : kraj; };
  const T = V.filter(y => y !== x && y.p.typ === 'stena' && y.p.pd === w.pd && ['a', 'b'].some(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w))).flatMap(y => ['a', 'b'].filter(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w)).map(k => { const uy = smer(y.p), X = priesecnik(y.p[k], uy, w.a, u), s = X ? skalar(odcitaj(X, w.a), u) : 0, sk = Math.max(0.2, Math.abs(vektorovy(uy, u))), zn = Math.sign(skalar(odcitaj(y.p[k === 'a' ? 'b' : 'a'], w.a), n)) || 1; return {zn, r: [s - y.p.t / 2 / sk, s + y.p.t / 2 / sk]}; }));
  return ['von', 'dnu'].flatMap(strana => { const zn = strana === 'von' ? x.von : -x.von; let d = w.t / 2; return rad(x, zn).map((v, i) => { const d0 = d, d1 = d += v.t, S = [koniec('a', zn, d1, i, L0), koniec('b', zn, d1, i, L1)], medzery = T.filter(q => q.zn === zn).map(q => q.r), otv = (w.otvory || []).reduce((s, o) => s + Math.max(0, Math.min(S[1], o.s + o.w) - Math.max(S[0], o.s)) * Math.max(0, Math.min(w.v, o.p + o.h) - o.p), 0);
    return {strana, zn, i, m: v.m || 'vrstva', t: v.t, d0, d1, S, medzery, plocha: Math.max(0, (S[1] - S[0] - medzery.reduce((s, r) => s + r[1] - r[0], 0)) * w.v - otv) / 1e6}; }); });
}

// dosky formátu typu (dw × dh) od začiatku rastra; pole, ktoré celé zaberá otvor, dosku nepotrebuje
export function doskySteny(x, [s0, s1]) {
  const {dw, dh, roz} = x.typ, v = x.p.v, r0 = x.raster.length ? x.raster[0] - x.smer * roz : s0, O = x.p.otvory || [], i0 = Math.floor((Math.min(s0, s1) - r0) / dw), i1 = Math.ceil((Math.max(s0, s1) - r0) / dw); let n = 0;
  for (let i = i0; i < i1; i++) { const a = Math.max(s0, r0 + i * dw), b = Math.min(s1, r0 + (i + 1) * dw); if (b - a < 1) continue; for (let z = 0; z < v - 1; z += dh) { const h = Math.min(v, z + dh); if (!O.some(o => o.s <= a && o.s + o.w >= b && o.p <= z && o.p + o.h >= h)) n++; } }
  return n;
}
// spolu za projekt; záklop stropu bez otvorov v ňom
export function vykazVrstiev(V, skladby) {
  const M = new Map(), pridaj = (m, t, plocha, dosiek) => { const k = m + '|' + t, q = M.get(k) || M.set(k, {m, t, plocha: 0, dosiek: 0}).get(k); q.plocha += plocha; q.dosiek += dosiek; };
  for (const x of V) { if (x.p.typ === 'stena' && x.konce) for (const q of vrstvySteny(x, V, skladby)) pridaj(q.m, q.t, q.plocha, q.t <= x.typ.dt ? doskySteny(x, q.S) : 0); if (x.p.typ === 'strop' && x.typ.zaklop) pridaj('Záklop stropu', x.typ.zaklop, Math.max(0, Math.abs(plochaB(x.p.body)) - x.otvory.reduce((s, o) => s + Math.abs(plochaB(rozmerOtvoru(o))), 0)) / 1e6, 0); }
  return [...M.values()].map(q => ({...q, plocha: Math.round(q.plocha * 10) / 10}));
}
