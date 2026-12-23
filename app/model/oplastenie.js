// Vrstvy drevenej steny: kam siahajú a koľko je ich m². Skladby: skladba.js, skladbyProjektu.js; dosky OSB a ich rozloženie: dosky.js, výkaz: vykazDosiek.js.
//   Vrstva obíde roh po čiaru rovnakej vrstvy susednej steny, na priečnu stenu dosadne a tam, kde sa pripája rám inej steny, má medzeru. Vrstvy nič nenesú a do kontroly prienikov nejdú (rám áno).
//   Vlastné opláštenie jednej steny: stena.op {von, dnu} = vrstva dosky hneď na ráme namiesto dosiek zo skladby, null = bez dosiek; chýba = podľa skladby typu.
// Vlastník: tento súbor (čistý výpočet); zvonka vrstvyStrany(w, typ, strana 'von' | 'dnu', skladby) → vrstvy od rámu,
//   vrstvySteny(x, V, skladby) → [{strana, zn (1 vľavo | −1 vpravo od smeru a → b), i, v (vrstva – skladba.js), t, d0, d1 (od osi steny), S: [od, po], Sd: [od, po] (skutočná doska: v rohu po líc susednej steny, nie po pokos), medzery: [[od, po]…], plocha (m²)}].
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik} from './rovina.js';
import {strany} from './skladba.js';
import {jeKladena} from './latky.js';

export function vrstvyStrany(w, typ, strana, skladby) {
  const s = typ.skl && (skladby || []).find(q => q.id === typ.skl), L = s ? strany(s)[strana].filter(v => v.t > 0) : [], o = w.op && w.op[strana]; return o === undefined ? L : [...(o ? [o] : []), ...L.filter(v => !jeKladena(v.k))];
}
const smer = w => jednotkovy(odcitaj(w.b, w.a)), sucet = L => L.reduce((s, v) => s + v.t, 0);

export function vrstvySteny(x, V, skladby) {
  const w = x.p, u = smer(w), n = kolmy(u), [L0, L1] = x.tvar.S, rad = (y, zn) => vrstvyStrany(y.p, y.typ, zn === y.von ? 'von' : 'dnu', skladby), zo = (o, zn, i) => { const y = V.find(q => q.p.id === o.id && q.typ && q.konce); return o.t / 2 + (y ? sucet(i == null ? rad(y, zn) : rad(y, zn).slice(0, i + 1)) : 0); };
  // kam siaha vrstva i (jej vonkajší líc d od osi) na konci k: roh = priesečník s rovnakou vrstvou suseda, styk = líc priečnej steny aj s jej vrstvami
  const koniec = (k, zn, d, i, kraj, doska = false) => { const E = x.konce[k], o = E.o[0]; if (!o || E.o.length > 1 || (E.druh !== 'roh' && E.druh !== 'styk')) return kraj; const uo = smer(o), no = kolmy(uo), P = w[k], ja = Math.sign(skalar(odcitaj(w[k === 'a' ? 'b' : 'a'], P), no)) || 1; let strana = ja, dO = zo(o, ja, doska ? i : null);
    if (E.druh === 'roh') { const on = Math.sign(skalar(odcitaj(o[E.kO === 'a' ? 'b' : 'a'], P), n)) || 1; if (zn !== on) strana = -ja; dO = zo(o, strana, doska ? i - 1 : i); } const X = priesecnik(plus(w.a, n, zn * d), u, plus(o.a, no, strana * dO), uo); return X ? skalar(odcitaj(X, w.a), u) : kraj; };
  const T = V.filter(y => y !== x && y.p.typ === 'stena' && y.p.pd === w.pd && ['a', 'b'].some(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w))).flatMap(y => ['a', 'b'].filter(k => y.konce[k].druh === 'styk' && y.konce[k].o.includes(w)).map(k => { const uy = smer(y.p), X = priesecnik(y.p[k], uy, w.a, u), s = X ? skalar(odcitaj(X, w.a), u) : 0, sk = Math.max(0.2, Math.abs(vektorovy(uy, u))), zn = Math.sign(skalar(odcitaj(y.p[k === 'a' ? 'b' : 'a'], w.a), n)) || 1; return {zn, r: [s - y.p.t / 2 / sk, s + y.p.t / 2 / sk]}; }));
  return ['von', 'dnu'].flatMap(strana => { const zn = strana === 'von' ? x.von : -x.von; let d = w.t / 2; return rad(x, zn).map((v, i) => { const d0 = d, d1 = d += v.t, S = [koniec('a', zn, d1, i, L0), koniec('b', zn, d1, i, L1)], Sd = [koniec('a', zn, d0, i, L0, true), koniec('b', zn, d0, i, L1, true)], medzery = T.filter(q => q.zn === zn).map(q => q.r), otv = (w.otvory || []).reduce((s, o) => s + Math.max(0, Math.min(S[1], o.s + o.w) - Math.max(S[0], o.s)) * Math.max(0, Math.min(w.v, o.p + o.h) - o.p), 0);
    return {strana, zn, i, v, t: v.t, d0, d1, S, Sd, medzery, plocha: Math.max(0, (S[1] - S[0] - medzery.reduce((s, r) => s + r[1] - r[0], 0)) * w.v - otv) / 1e6}; }); });
}
