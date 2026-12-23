// Valbové konce strechy: kde má byť nárožný väzník, námetky (rad na konci, pri rohu, vejár v rohu), krokvičky a nárožné krokvy – len čiary, ako by ich človek nakreslil; skrátenie po nosný robí kreslenie (nadvaznost.js).
//   Koniec = strana so sklonom, pred ktorou stojí s ňou rovnobežný väzník (nosný) skôr, než sa valba skončí. Námetky delia miesto od rohu (roh) rovnomerne, najviac po rozostupe; pri kúte L a T idú po prvý kolmý väzník.
//   Vejár: v rohu je na odkvape medzi námetkom a nárožím dvojnásobná medzera – šikmý námetok ju rozpolí (tak to má každá skutočná valba s väčším presahom).
// Vlastník: tento súbor (čistý výpočet); zvonka valboveKonce({r, plochy}, V, o) → [{hrana, L: [{pred: 'PN' | 'N' | 'NK' | 'KR', a, b, presne? (koniec b sa už neskracuje)}…] (v poradí kreslenia)}…].
//   V = nakreslené väzníky [{a, b, t (hrúbka), kr (miesto na krokvičku)}] · o = {roh (prvý námetok od rohu), roz (najväčší rozostup námetkov), vejar, krokvicky, nk (nárožné krokvy; inak nárožný väzník až po vrchol), t: {N, KR} (hrúbky), zaN, zaPN (horný pás za nosným)}
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';
import {hranyStrechy} from './nadvaznost.js';
import {plochaNad} from './kridlo.js';

const NA_HRANE = 30, NAJKRATSIA = 500, NAJMENEJ = 600;      // mm: koniec väzníka na strane; kratšia krokvička sa nerobí; užšie pole na odkvape vejár nepotrebuje
const smer = (P, Q) => jednotkovy(odcitaj(Q, P)), rovnobezne = (u, v) => Math.abs(vektorovy(u, v)) < 0.02;

// polohy námetkov na strane medzi [od, po]: krajné, ktoré sú pri rohu, sa kladú (z, k)
function rozdel(od, po, roz, z, k) { const D = po - od; if (D < 1) return z || k ? [od] : []; const n = Math.max(1, Math.ceil(D / roz - 1e-6)); return Array.from({length: n + 1}, (_, i) => od + D * i / n).slice(z ? 0 : 1, k ? n + 1 : n); }

export function valboveKonce({r, plochy}, V, o) {
  const B = r.body, N = B.length, narozia = hranyStrechy(plochy).filter(h => h.narozie), H = B.map((A, i) => { const C = B[(i + 1) % N], u = smer(A, C); return {i, A, C, u, n: kolmy(u), L: dlzka(odcitaj(C, A)), sklon: r.hrany[i].d === 'sklon', p: presahHrany(r, i)}; });
  // roh i (medzi stranou i − 1 a i): nárožie z neho {P, v (smer), D (dĺžka po vrchol)} | null
  const roh = B.map((P, i) => { const a = H[(i - 1 + N) % N], b = H[i]; if (!a.sklon || !b.sklon || vektorovy(a.u, b.u) < 0.1) return null; const h = narozia.find(h => { const v = smer(h.A, h.B); return Math.abs(vektorovy(v, odcitaj(P, h.A))) < 5 && skalar(v, odcitaj(h.B, P)) > NAJKRATSIA && skalar(v, a.n) > 0 && skalar(v, b.n) > 0; }); return h ? {P, v: smer(h.A, h.B), D: skalar(smer(h.A, h.B), odcitaj(h.B, P))} : null; });
  const out = []; for (const e of H) { const z = roh[e.i], k = roh[(e.i + 1) % N]; if (!e.sklon || !z && !k) continue; const f = plochy.filter(q => q.hrana === e.i); if (!f.length) continue; const hlbka = Math.max(...f.flatMap(q => q.body.map(b => skalar(odcitaj(b, e.A), e.n)))), na = q => [skalar(odcitaj(q, e.A), e.u), skalar(odcitaj(q, e.A), e.n)];
    const X = V.map(v => ({v, a: na(v.a), b: na(v.b), par: rovnobezne(smer(v.a, v.b), e.u)})), nosne = X.filter(x => x.par && x.a[1] > NAJKRATSIA && x.a[1] < hlbka).map(x => ({...x, h: x.a[1], od: Math.min(x.a[0], x.b[0]), po: Math.max(x.a[0], x.b[0])})).sort((p, q) => p.h - q.h), kolme = X.filter(x => !x.par).flatMap(x => [x.a, x.b]).filter(q => Math.abs(q[1]) < NA_HRANE).map(q => q[0]).sort((p, q) => p - q);
    const nosny = (s, h = 0) => nosne.find(x => x.od < s + 1 && x.po > s - 1 && x.h > h); const L = [], c = o.roh, rohy = e.L < c + NAJKRATSIA ? [] : [z && nosny(c) && {R: z, zn: 1, s: 0, e2: H[(e.i - 1 + N) % N]}, k && nosny(e.L - c) && {R: k, zn: -1, s: e.L, e2: H[(e.i + 1) % N]}].filter(Boolean); if (!rohy.length) continue;
    const bod = (s, h) => plus(plus(e.A, e.u, s), e.n, h), P = [];      // P = polohy námetkov radu
    for (const q of rohy) { const x = nosny(q.s + q.zn * c), od = q.s + q.zn * c, dalsi = kolme.filter(w => (w - od) * q.zn > 1).sort((a, b) => (a - b) * q.zn)[0], druhy = rohy.length > 1 && rohy.find(w => w !== q), po = druhy ? druhy.s + druhy.zn * c : q.zn > 0 ? Math.min(e.L, x.po) : Math.max(0, x.od), stop = dalsi != null && (dalsi - po) * q.zn < 0 ? dalsi : po, cely = druhy && stop === po; if (cely && q.zn < 0) continue;
      rozdel(Math.min(od, stop), Math.max(od, stop), o.roz, q.zn > 0 || cely, q.zn < 0 || cely).forEach(s => P.push(s)); }
    for (const q of rohy) { const x = nosny(q.s + q.zn * c), {R, e2} = q, u1 = [e.u[0] * q.zn, e.u[1] * q.zn], h = x.h, naRozi = (w, s) => plus(R.P, R.v, s / skalar(R.v, w)), kr = h / skalar(R.v, e.n) + x.v.t / 2, naVrchole = nosne.concat(X.filter(q => q.par).map(q => ({...q, h: q.a[1]}))).find(q => Math.abs(q.h - R.D * skalar(R.v, e.n)) < q.v.t / 2 + x.v.t), D = naVrchole ? (naVrchole.h - naVrchole.v.t / 2 - o.t.KR / 2 * Math.abs(vektorovy(R.v, e.n))) / skalar(R.v, e.n) : R.D, poPN = o.nk && D - kr - o.zaPN > NAJKRATSIA ? kr + o.zaPN : D;      // väzník presne vo vrchole: nárožné končia na jeho boku
      L.push({pred: 'PN', a: R.P, b: plus(R.P, R.v, poPN)}); if (poPN < D) L.push({pred: 'NK', a: plus(R.P, R.v, poPN), b: plus(R.P, R.v, D), ...(naVrchole ? {presne: true} : {})});
      // pri rohu na bočnej strane: od rohu po nosný väzník
      const w = q.zn > 0 ? [-e2.u[0], -e2.u[1]] : e2.u; if (Math.abs(skalar(w, e.u)) < 0.3) for (const s of rozdel(c, Math.max(c + 1, h / skalar(w, e.n)), o.roz, true, false)) { const a = plus(R.P, w, s); L.push({pred: 'N', a, b: plus(a, e2.n, dlzka(odcitaj(naRozi(w, s), a)) + 200)}); }
      // vejár: stred odkvapu medzi rohom strechy a prvým námetkom, dnu k nárožiu tesne vedľa neho
      if (o.vejar) for (const [g, dir, p2] of [[e, u1, e2.p], [e2, w, e.p]]) { if ((c + p2) / 2 < NAJMENEJ) continue; const X0 = naRozi(dir, c), E = plus(plus(R.P, dir, (c - p2) / 2), g.n, -g.p), t = o.t.N, uhol = v => Math.max(0.15, Math.abs(vektorovy(v, R.v))), sa = uhol(g.n), sb = uhol(smer(E, X0)), od = t / 2 / sa + t / 2 / sb + t + t / 2 * (Math.sqrt(1 - sb * sb) / sb - Math.sqrt(1 - sa * sa) / sa), T = plus(X0, R.v, -od), v = smer(E, T), a = plus(E, v, g.p / Math.max(0.1, skalar(v, g.n))); L.push({pred: 'N', a, b: plus(T, v, 60)}); } }
    const stred = (() => { const b = f.flatMap(q => q.body).sort((p, q) => skalar(odcitaj(q, e.A), e.n) - skalar(odcitaj(p, e.A), e.n))[0]; return na(b)[0]; })(), kr = [];
    for (const s of [...new Set(P.map(v => Math.round(v * 10) / 10))]) { const x = nosny(s); if (!x) continue; L.push({pred: 'N', a: bod(s, 0), b: bod(s, x.h)});
      // krokvička: vedľa námetku od nosného po nárožie, kde je za nosným ešte valba
      if (o.krokvicky && x.v.kr > 0) { const s2 = s + (s > stred + 1 ? -1 : 1) * (o.t.N + o.t.KR) / 2, F = plochaNad(plochy, bod(s2, x.h + x.v.t / 2 + NAJKRATSIA)); if (F && F.hrana === e.i) kr.push({pred: 'KR', a: bod(s2, x.h - x.v.t / 2 - o.zaN), b: bod(s2, hlbka)}); } }
    const poradie = {PN: 0, N: 1, NK: 2, KR: 3}; out.push({hrana: e.i, L: [...L, ...kr].sort((p, q) => poradie[p.pred] - poradie[q.pred])}); }
  return out;
}
