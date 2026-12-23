// Styk diagonál na hrane pásu (22. 12. používateľ: „rezivá vždy idú k sebe, nie sú odsadené“). Zmerané na 160 stykoch skutočných väzníkov:
//   Uzol leží na VNÚTORNEJ hrane pásu, nie na jeho osi. V uzle ide jeden prút celý (dosadne rovným rezom na pás), ostatné sa zarežú po jeho boku – na hrane pásu sa drevá dotýkajú presne v rohu.
//   dva prúty: celý je strmší k pásu a uzlom ide jeho HRANA (os je posunutá o pol šírky), zarezanému ide uzlom OS; rovnako strmé: obom ide uzlom os a delí ich os uhla
//   tri a viac: celý je najstrmší a uzlom ide jeho os, susedom ide os cez jeho roh na hrane pásu, ďalším cez roh suseda
//   zvislý prút (oba uzly nad sebou) stojí presne zvislo: posunie sa celý, nie len jeden koniec (22. 12. používateľ: „chcel by som dať tú diagonálu rovno, nech to stojí“)
//   Každý koniec sa dá prestaviť: p.pa / p.pb = 1 → tento ide celý; p.oa / p.ob = 's' | 'l' | 'p' → uzlom ide os, ľavá alebo pravá hrana prúta. Bez nich platí pravidlo.
// Vlastník: tento súbor (čistý výpočet); zvonka NA_HRANE (druhy koncov), styky(O, W) – prútom O = [{i, p, A, B}] posunie osi A, B a vráti Map(prút → {a?, b?}), koniec = {plny, poloha, pocet, susedia: [{i, kon}] od najstrmšieho, rez: {o} po boku prúta | {n} po osi uhla | null}.
import {odcitaj, jednotkovy, skalar} from './rovina.js';

export const NA_HRANE = new Set(['hs', 'dv']);
const hranaUzla = (W, k, N) => W.hrana ? W.hrana(k, N[0]) : W.na[k], smerHrany = (f, N) => jednotkovy([2, f(N[0] + 1) - f(N[0] - 1)]);      // hrana, na ktorej uzol sedí (pri záreze celý na šikmom páse – zarez.js)
const SPOLU = 3, ROVNAKE = 0.75 * Math.PI / 180, MIN_SIN = 0.05;      // mm; rozdiel sklonov, ktorý sa berie ako rovnaký

export function styky(O, W) {
  const out = new Map(O.map(o => [o, {}])), G = [];
  for (const o of O) if (!o.p.d) for (const [kon, X, Y] of [['a', 'A', 'B'], ['b', 'B', 'A']]) { const k = o.p[kon][1]; if (!NA_HRANE.has(k) || !W.na[k]) continue;
    const N = o[X].slice(), g = G.find(q => q.k === k && Math.abs(q.N[0] - N[0]) <= SPOLU), e = {o, kon, X, Y}; if (g) g.E.push(e); else G.push({k, N, E: [e]}); }
  const zvisle = new Set(O.filter(o => Math.abs(o.A[0] - o.B[0]) <= SPOLU));
  for (let krok = 0; krok < 4; krok++) {      // posun osi trochu zmení sklon – po pár krokoch sa ustáli
    const nove = [];
    for (const {k, N, E} of G) {
      const f = hranaUzla(W, k, N), t = smerHrany(f, N), n = [-t[1], t[0]];
      for (const e of E) { const v = jednotkovy(odcitaj(e.o[e.Y], e.o[e.X])); e.v = v; e.kde = skalar(v, t); e.sin = Math.max(MIN_SIN, Math.abs(skalar(v, n))); e.pol = e.o.p.v / 2 / e.sin; }
      E.sort((a, b) => a.kde - b.kde); const S = E.slice().sort((a, b) => b.sin - a.sin), rucne = E.find(e => e.o.p['p' + e.kon]), rovno = !rucne && E.length === 2 && Math.abs(Math.asin(Math.min(1, E[0].sin)) - Math.asin(Math.min(1, E[1].sin))) < ROVNAKE, P = rovno ? null : rucne || S[0], ip = E.indexOf(P);
      E.forEach(e => { e.x = 0; e.rez = null; });
      if (rovno) E.forEach((e, i) => { e.rez = {n: jednotkovy(odcitaj(e.v, E[1 - i].v)), N}; });
      else if (E.length === 2) { P.x = ip ? P.pol : -P.pol; E[1 - ip].rez = {o: P.o}; }
      else for (const zn of [-1, 1]) for (let i = ip + zn, c = P.pol; i >= 0 && i < E.length; i += zn) { E[i].x = zn * c; c += E[i].pol; E[i].rez = {o: E[i - zn].o}; }
      // krajný prút, ktorému ide uzlom vonkajšia hrana (na konci pásu), stojí celý a ostatné sa radia od neho dnu: každému ide os cez roh predošlého (23. 12. používateľ: „pri krajnej diagonále majú bod na kraji“)
      const n1 = E.length - 1, kraj = n1 < 1 || rucne ? 0 : E[0].o.p['o' + E[0].kon] === 'l' ? 1 : E[n1].o.p['o' + E[n1].kon] === 'p' ? -1 : 0; if (kraj) for (let i = kraj > 0 ? 0 : n1, c = 0; i >= 0 && i <= n1; i += kraj) { const prvy = i === (kraj > 0 ? 0 : n1); E[i].x = kraj * (prvy ? E[i].pol : c); E[i].rez = prvy ? null : {o: E[i - kraj].o}; c += prvy ? 2 * E[i].pol : E[i].pol; }
      for (const e of E) { const r = e.o.p['o' + e.kon]; e.rucne = !!r; if (r) e.x = r === 'l' ? e.pol : r === 'p' ? -e.pol : 0; }
    }
    for (const o of zvisle) narovnaj(G.map(g => ({g, e: g.E.find(e => e.o === o)})).filter(q => q.e), W);
    for (const {k, N, E} of G) { const f = hranaUzla(W, k, N), t = smerHrany(f, N), S = E.slice().sort((a, b) => b.sin - a.sin);
      for (const e of E) { const s = N[0] + e.x * t[0]; nove.push([e, [s, f(s)]]);
        out.get(e.o)[e.kon] = {plny: !e.rez, pocet: E.length, poloha: Math.abs(e.x) < 0.5 ? 's' : Math.abs(e.x - e.pol) < 0.5 ? 'l' : Math.abs(e.x + e.pol) < 0.5 ? 'p' : null, susedia: S.filter(q => q !== e).map(q => ({i: q.o.i, kon: q.kon})), rez: e.rez}; }
    }
    for (const [e, X] of nove) e.o[e.X] = X;
  }
  return out;
}
// oba konce zvislého prúta dostanú ten istý posun do strany: platí ten, ktorý má suseda (alebo ho zadal používateľ); keď sa sťahujú opačne, os ide uzlami a susedia sa posunú k jeho bokom
function narovnaj(K, W) {
  if (K.length !== 2) return; const vod = ({g}) => smerHrany(hranaUzla(W, g.k, g.N), g.N)[0], d = K.map(q => q.e.x * vod(q)), pevny = K.filter(q => q.e.rucne || q.g.E.length > 1), R = K.filter(q => q.e.rucne);
  if (Math.abs(d[0] - d[1]) < 0.1 || R.length === 2) return; const vzor = R[0] || (pevny.length === 1 ? pevny[0] : null), ciel = vzor ? d[K.indexOf(vzor)] : 0;
  for (const q of K) { if (q === vzor) continue; const pred = q.e.x; q.e.x = ciel / vod(q); if (q.g.E.length === 2 && !q.e.rez) for (const s of q.g.E) if (s !== q.e && !s.rucne) s.x = q.e.x - Math.sign(pred) * q.e.pol; }
}
