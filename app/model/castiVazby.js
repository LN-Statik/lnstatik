// Časti plnej väzby v jej rovine: väzný trám, klieštiny, hambálok, stĺpiky pod väznicami a vzpery. Rozmery a výšky sú čísla typu (krov.js), poloha stĺpikov ide z väzníc, ktoré väzbu križujú.
//   hambálok (ham, hs × hv, spodok hz nad stenou): jeden kus medzi krokvami, alebo dva z bokov (hd) · klieštiny (kl): vždy dva z bokov, medzi nimi klm (0 = najhrubšie z toho, čo zvierajú)
//   stĺpiky (stl, sts × stv): od väzného trámu, inak od steny pod nimi, inak od výšky stp nad stenou; stx = o koľko je päta bližšie k stene (ležatá stolica, 0 = zvislý; v osi krovu vždy zvislý)
//   vzpery (vzp, vs × vv) zo strany krajných stĺpikov: vzk 's' = od steny (z trámu) po stĺpik vzh pod väznicou (vešadlo, vzperadlo), 'k' = od stĺpika vzh nad jeho pätou hore ku krokve pod 45°
//   Čo by vytŕčalo cez strechu alebo nemá miesto, nevznikne a je v zozname mimo (kontrolaKrovu.js povie prečo).
// Vlastník: tento súbor (čistý výpočet); zvonka tramVazby(základ) → {x0, x1, z0, z1} | null, castiVazby(základ, väznice, {pridaj, podStrechou, podKrokvou}) → {osi, tahadla, mimo: [meno]};
//   tahadlo = čo sa dá v reze potiahnuť: {k: vlastnosť typu, meno (časť), s, z, smer: [o koľko sa vlastnosť zmení na 1 mm do strany, na výšku], na: [[z, názov]…] (na čo sa chytí)}.
import {plus, jednotkovy, kolmy, odcitaj, orez} from './rovina.js';

const NAJMENEJ = 100;      // mm: nižší stĺpik alebo kratšia vzpera nevznikne
export function tramVazby({typ, kraje}) { if (!typ.tram || !kraje) return null; const [l, p] = kraje, z0 = Math.max(l.zs, p.zs); return {x0: l.pom ? l.s1 : l.s0, x1: p.pom ? p.s0 : p.s1, z0, z1: z0 + typ.tv}; }      // na stene medzi pomúrnicami

export function castiVazby({typ, U, S0, S1, zS, steny, kraje, tram}, vaznice, {pridaj, podStrechou, podKrokvou}) {
  const osi = [], tahadla = [], mimo = [], stredS = B => (Math.min(...B.map(q => q[0])) + Math.max(...B.map(q => q[0]))) / 2;
  const nadValbou = (B, z) => U.some(([a, b, k, q]) => Math.abs(k) <= 1e-6 && z > q + 0.5 && stredS(B) > a && stredS(B) < b);      // pod valbou je strecha v smere väzby vodorovná – vyššia časť by ju prerazila
  const pas = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const osVod = (B, z0, z1) => { const S = z => B.filter(q => Math.abs(q[1] - z) < 1).map(q => q[0]), A = [S(z0), S(z1)].filter(s => s.length > 1), k = f => A.reduce((a, s) => a + f(...s), 0) / A.length, z = (z0 + z1) / 2; if (!A.length) return null; const os = [[k(Math.min), z], [k(Math.max), z]]; osi.push(os); return os; };
  // vodorovná časť vo výške typu: kus v osi (medzi krokvami) alebo dvojica z bokov (pod strechou)
  const vodorovna = (meno, vlastnost, v, bokom, hrubka) => { const z0 = zS + typ[vlastnost], z1 = z0 + v, B = bokom == null ? podKrokvou(pas(S0, S1, z0, z1)) : podStrechou(pas(S0, S1, z0, z1)); if (B.length < 3 || nadValbou(B, z1)) { mimo.push(meno); return; }
    if (bokom == null) pridaj(meno, B, -hrubka / 2, hrubka / 2); else { pridaj(meno, B, bokom, bokom + hrubka); pridaj(meno, B, -bokom - hrubka, -bokom); } const os = osVod(B, z0, z1); if (os) tahadla.push({k: vlastnost, meno, s: (os[0][0] + os[1][0]) / 2, z: (z0 + z1) / 2, smer: [0, 1], na: vaznice.flatMap(o => [[o.z0 - v / 2, 'pod väznicou'], [o.z + v / 2, 'na väznici']])}); };
  if (typ.kl) vodorovna('klieština', 'klz', typ.klv, Math.max(typ.ks, typ.klm || (typ.stl ? typ.sts : 0)) / 2, typ.kls);
  if (typ.ham) vodorovna('hambálok', 'hz', typ.hv, typ.hd ? Math.max(typ.ks, typ.stl ? typ.sts : 0) / 2 : null, typ.hs);
  if (tram) { const B = podKrokvou(pas(tram.x0, tram.x1, tram.z0, tram.z1)); pridaj('väzný trám', B, -typ.ts / 2, typ.ts / 2); osVod(B, tram.z0, tram.z1); }

  const stlpiky = []; if (typ.stl && kraje) { const os = (S0 + S1) / 2;
    for (const v of vaznice) { if (v.s < kraje[0].s0 || v.s > kraje[1].s1) continue; const smer = Math.abs(v.s - os) < 1 ? 0 : Math.sign(v.s - os), stred = v.s + smer * typ.stx, pod = steny.filter(o => o.s0 < stred + typ.stv / 2 && o.s1 > stred - typ.stv / 2 && o.z < v.z0).map(o => o.z);
      const zd = tram && stred > tram.x0 && stred < tram.x1 ? tram.z1 : pod.length ? Math.max(...pod) : zS + typ.stp, H = v.z0 - zd; if (H < NAJMENEJ) { mimo.push('stĺpik'); continue; }
      const w = typ.stv * Math.hypot(1, (stred - v.s) / H) / 2, B = podKrokvou([[stred - w, zd], [stred + w, zd], [v.s + w, v.z0], [v.s - w, v.z0]]); pridaj('stĺpik', B, -typ.sts / 2, typ.sts / 2); if (smer) tahadla.push({k: 'stx', meno: 'stĺpik', s: stred, z: zd, smer: [smer, 0], na: []}); osi.push([[stred, zd], [v.s, v.z0]]); stlpiky.push({v, smer, stred, w, zd}); } }

  if (typ.vzp && kraje) { const k = typ.vv / 2, kde = z => stl => stl.stred + (stl.v.s - stl.stred) * (z - stl.zd) / (stl.v.z0 - stl.zd);      // os stĺpika vo výške z
    const vzpera = (st, zn) => { const lico = z => kde(z)(st) + zn * st.w, naStlpiku = st.stred === st.v.s;
      let A, C; if (typ.vzk === 'k') { const z = st.zd + typ.vzh; A = [lico(z), z]; C = plus(A, jednotkovy([zn, 1]), S1 - S0); }
      else { const z = st.v.z0 - typ.vzh, zd = tram ? tram.z1 : Math.max(kraje[0].zs, kraje[1].zs); A = [lico(z), z]; const T = podKrokvou(pas(S0, S1, zd, zd + 1)).map(q => q[0]), kraj = zn < 0 ? Math.max(tram ? tram.x0 : kraje[0].s1, Math.min(...T)) : Math.min(tram ? tram.x1 : kraje[1].s0, Math.max(...T)); let s = kraj; for (let i = 0; i < 4; i++) { const u = jednotkovy([s - A[0], zd - A[1]]); s = kraj - zn * k / Math.max(0.1, Math.abs(u[1])); } C = [s, zd]; }
      const u = jednotkovy(odcitaj(C, A)), n = kolmy(u), P = plus(A, u, -2 * typ.vv), Q = plus(C, u, typ.vzk === 'k' ? 0 : 2 * typ.vv); let B = [plus(P, n, -k), plus(Q, n, -k), plus(Q, n, k), plus(P, n, k)];
      B = naStlpiku ? orez(B, -zn, 0, zn * lico(st.zd)) : bokStlpika(B, st, zn); if (typ.vzk !== 'k') B = orez(B, 0, -1, C[1]); B = podKrokvou(B);
      if (B.length < 3 || Math.max(...B.map(q => q[1])) - Math.min(...B.map(q => q[1])) < NAJMENEJ) { mimo.push('vzpera'); return; } pridaj('vzpera', B, -typ.vs / 2, typ.vs / 2); osi.push([A, C]); tahadla.push({k: 'vzh', meno: 'vzpera', s: A[0], z: A[1], smer: [0, typ.vzk === 'k' ? 1 : -1], na: []}); };
    // len krajné stĺpiky, každý na svoju stranu; jediný stĺpik na obe
    if (stlpiky.length === 1) { vzpera(stlpiky[0], -1); vzpera(stlpiky[0], 1); } else if (stlpiky.length) { vzpera(stlpiky[0], -1); vzpera(stlpiky[stlpiky.length - 1], 1); } }
  return {osi, tahadla, mimo};
}
// časť obrysu na strane zn od šikmého stĺpika
function bokStlpika(B, {stred, v, w, zd}, zn) { const k = (v.s - stred) / (v.z0 - zd); return orez(B, -zn, zn * k, zn * (stred + zn * w - k * zd)); }
