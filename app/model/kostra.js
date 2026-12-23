// Kostra strechy: z odkvapov a sklonov strán vypočíta plochy pre akýkoľvek obrys (nevypuklý, rôzne sklony, rôzne výšky odkvapov, štíty, polvalby).
//   Predstava: hladina stúpa od najnižšieho odkvapu. Obrys v každej výške = vodorovný rez strechou: šikmá strana ide dovnútra, štít stojí, strana s vyšším odkvapom sa pohne až vo svojej výške, polvalba vo svojej výške zastane.
//   Keď strana zanikne alebo vnútorný roh narazí na inú stranu, obrys sa upraví alebo rozdelí a stúpa ďalej. Čo strana prejde, je jej plocha – plochy preto vždy presne vyplnia celý obrys.
//   Prístavok bez vlastnej šikmej strany (samé štíty) = pokračuje nad ním rovina susednej strany; čo ani tak nemá strechu, prikryje rovina, s ktorou má najdlhšiu spoločnú hranu.
// Vlastník: tento súbor (čistý výpočet, mm); zvonka kostra(strany) → [{id, B: [[x, y]…]}] vypuklé kusy; strana = {id, P (začiatok na odkvape), u, n (dovnútra), t (tg sklonu, null = štít), z (výška odkvapu), k (kde zastane, Infinity)} v poradí proti smeru hodín.
import {vektorovy, skalar, odcitaj, plus, plocha, jednotkovy, kolmy} from './rovina.js';

const E = 0.01, ROVNOBEZNE = 1e-7, NAJVIAC = 4000;      // mm: bližšie je to isté miesto; najviac krokov (poistka)
const vzd = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const rychlost = (h, z) => h.t && z >= h.z - 1e-7 && z < h.k - 1e-7 ? 1 / h.t : 0;      // mm dovnútra na mm výšky
const posun = (h, z) => h.t ? Math.max(0, Math.min(z, h.k) - h.z) / h.t : 0;
const stoji = (h, z) => !h.t || z >= h.k - 1e-7;      // už sa nepohne
const rovnobezne = (a, b) => Math.abs(vektorovy(a.u, b.u)) < ROVNOBEZNE, rovnaky = (a, b) => rovnobezne(a, b) && skalar(a.u, b.u) > 0;
const riesenie = (a, b, ca, cb) => { const d = a.n[0] * b.n[1] - a.n[1] * b.n[0]; return [(ca * b.n[1] - cb * a.n[1]) / d, (a.n[0] * cb - b.n[0] * ca) / d]; };
// roh strán a, b vo výške z a jeho rýchlosť; rovnobežné strany (jedna priamka) držia bod X
function roh(a, b, z, X) { if (rovnobezne(a, b)) return plus(X, a.n, skalar(a.n, a.P) + posun(a, z) - skalar(a.n, X)); return riesenie(a, b, skalar(a.n, a.P) + posun(a, z), skalar(b.n, b.P) + posun(b, z)); }
const pohyb = (a, b, z) => rovnobezne(a, b) ? a.n.map(v => v * rychlost(a, z)) : riesenie(a, b, rychlost(a, z), rychlost(b, z));

// obrys v jednej výške = [{h (strana), V (jej začiatok), od?}…]; upratanie po udalosti: zaniknuté strany preč, zahnuté späť preč, dotyky rozdelia obrys
function uprac(S, z) {
  for (let zmena = true; zmena;) { zmena = false; const n = S.length; if (n < 3) return [];
    for (let k = 0; k < n; k++) { const a = S[k], b = S[(k + 1) % n], c = S[(k + 2) % n];
      if (skalar(odcitaj(b.V, a.V), a.h.u) <= E) { S = S.filter(x => x !== a); zmena = true; break; }      // strana zanikla
      if (!rovnobezne(a.h, b.h)) continue;
      if (skalar(a.h.u, b.h.u) < 0) { const la = vzd(a.V, b.V), lb = vzd(b.V, c.V); if (Math.abs(la - lb) <= E) S = S.filter(x => x !== a && x !== b); else if (la < lb) { b.V = a.V; S = S.filter(x => x !== a); } else S = S.filter(x => x !== b); zmena = true; break; }      // dve strany sa stretli v hrebeni
      if (a.h.id === b.h.id || (stoji(a.h, z) && stoji(b.h, z))) { S = S.filter(x => x !== b); zmena = true; break; } } }      // jedna rovina alebo dva štíty na jednej priamke
  const n = S.length;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (j === i || (j + 1) % n === i) continue; const V = S[i].V, A = S[j].V, B = S[(j + 1) % n].V, od = (a, b) => { const o = []; for (let q = a; q !== b; q = (q + 1) % n) o.push(S[q]); return o; };
    if (vzd(V, A) <= E) return [...uprac(od(i, j), z), ...uprac(od(j, i), z)];      // dva rohy v jednom bode
    if (vzd(V, B) <= E) continue; const s = skalar(odcitaj(V, A), S[j].h.u); if (s <= E || s >= vzd(A, B) - E || Math.abs(skalar(odcitaj(V, A), S[j].h.n)) > E) continue;
    return [...uprac(od(i, (j + 1) % n), z), ...uprac([{h: S[j].h, V: V.slice()}, ...od((j + 1) % n, i)], z)]; }      // roh na strane j
  return Math.abs(plocha(S.map(x => x.V))) > E * S.reduce((s, x, i) => s + vzd(x.V, S[(i + 1) % n].V), 0) ? [S] : [];
}
// susedné strany na jednej priamke s inou rýchlosťou oddelí kolmá stojaca stena
function stupne(S, z) { return S.flatMap((b, k) => { const a = S[(k - 1 + S.length) % S.length]; if (!rovnaky(a.h, b.h)) return [b]; const ra = rychlost(a.h, z), rb = rychlost(b.h, z); if (Math.abs(ra - rb) < 1e-12) return [b];
  const u = a.h.n.map(v => rb > ra ? v : -v); return [{h: {id: null, P: b.V, u, n: kolmy(u), t: null}, V: b.V.slice()}, b]; }); }

// najbližšia výška, kde sa obrys zmení
function dalsia(L, z) {
  let naj = Infinity; const skus = q => { if (q > z + 1e-9 && q < naj) naj = q; };
  for (const S of L) { const n = S.length, P = S.map((x, k) => pohyb(S[(k - 1 + n) % n].h, x.h, z));
    S.forEach((x, k) => { const m = (k + 1) % n; if (x.h.t) { skus(x.h.z); skus(x.h.k); } const l = skalar(odcitaj(S[m].V, x.V), x.h.u), v = skalar(odcitaj(P[m], P[k]), x.h.u); if (v < -1e-12) skus(z + Math.max(0, l) / -v);
      const pred = S[(k - 1 + n) % n]; if (vektorovy(pred.h.u, x.h.u) > -1e-9) return;      // ďalej len vnútorné rohy: kedy narazia na inú stranu
      S.forEach((y, j) => { if (y === x || y === pred) return; const f = skalar(odcitaj(x.V, y.V), y.h.n), fv = skalar(P[k], y.h.n) - rychlost(y.h, z); if (f < -E || fv > -1e-12) return; const dz = Math.max(0, f) / -fv, o = (j + 1) % n, X = plus(x.V, P[k], dz), A = plus(y.V, P[j], dz), B = plus(S[o].V, P[o], dz), s = skalar(odcitaj(X, A), y.h.u);
        if (s >= -E / 2 && s <= skalar(odcitaj(B, A), y.h.u) + E / 2) skus(z + dz); }); }); }
  return naj;
}

// prístavok za čiarou šikmej strany M, ktorý nemá vlastnú šikmú stranu: obrys sa skráti po čiaru, nad prístavkom pokračuje rovina M
function pristavky(S, kusy) {
  for (let i = 0; i < S.length && S.length > 3; i++) { const n = S.length, r = S[i], pred = S[(i - 1 + n) % n]; if (vektorovy(pred.h.u, r.h.u) > -1e-9) continue;      // vnútorný roh
    for (const vpred of [true, false]) { const M = vpred ? pred.h : r.h, R = r.V, f = X => skalar(odcitaj(X, R), M.n); if (!M.t) continue; const Q = [R]; let k = i, X = null, ok = true;
      for (let q = 0; q < n; q++) { const s = vpred ? S[k] : S[(k - 1 + n) % n], K = vpred ? S[(k + 1) % n].V : s.V; if (s.h.t) { ok = false; break; } if (f(K) >= -E) { const A = Q[Q.length - 1], fa = f(A), fk = f(K); X = q === 0 ? null : fk <= E ? K : plus(A, odcitaj(K, A), fa / (fa - fk)); break; } Q.push(K); k = vpred ? (k + 1) % n : (k - 1 + n) % n; }
      if (!ok || !X || skalar(odcitaj(X, R), M.u) * (vpred ? 1 : -1) <= E) continue;
      const cez = S.some((y, j) => { const A = y.V, B = S[(j + 1) % n].V, a = f(A), b = f(B); if ((a > E) === (b > E) || Math.abs(a - b) < 1e-9) return false; const s = skalar(odcitaj(plus(A, odcitaj(B, A), a / (a - b)), R), M.u) * (vpred ? 1 : -1); return s > E && s < Math.abs(skalar(odcitaj(X, R), M.u)) - E; }); if (cez) continue;      // iná časť domu leží medzi
      kusy.push({id: M.id, B: vpred ? [...Q, X] : [...Q, X].reverse()}); const j = vpred ? k : (k - 1 + n) % n;      // j = strana, na ktorej čiara pretína obrys
      const zostane = []; for (let q = (vpred ? j : i), c = 0; c < n; q = (q + 1) % n, c++) { zostane.push(S[q]); if (q === (vpred ? (i - 1 + n) % n : j)) break; }
      if (vpred) zostane[0] = {h: zostane[0].h, V: X.slice()}; else zostane[0] = {h: M, V: X.slice()}; return pristavky(zostane, kusy); } }
  return S;
}

export function kostra(strany) {
  const kusy = []; let L = uprac(pristavky(strany.map(h => ({h, V: h.P.slice()})), kusy), -Infinity);
  let z = Math.min(...strany.filter(h => h.t).map(h => h.z));
  const roh2 = (S, k, q) => { const n = S.length; return roh(S[(k - 1 + n) % n].h, S[k].h, q, S[k].V); }, podpis = (S, k, q) => { const n = S.length; return [S[(k - 1 + n) % n].h, S[k].h, S[(k + 1) % n].h, rychlost(S[(k - 1 + n) % n].h, q), rychlost(S[k].h, q), rychlost(S[(k + 1) % n].h, q)]; };
  const zacni = () => { L = L.map(S => stupne(S, z)); for (const S of L) S.forEach((x, k) => { const p = podpis(S, k, z); if (!x.od || x.od.p.some((v, i) => v !== p[i])) x.od = {p, A: x.V, B: S[(k + 1) % S.length].V}; }); };
  const zapis = (x, A, B) => { if (x.h.id == null || !x.od) return; const K = [x.od.A, x.od.B, B, A].filter((q, i, T) => vzd(q, T[(i + 1) % T.length]) > E); if (K.length > 2 && Math.abs(plocha(K)) > 1) kusy.push({id: x.h.id, B: K}); };
  zacni();
  for (let i = 0; L.length && i < NAJVIAC; i++) { const q = dalsia(L, z); if (q === Infinity) break; const pred = new Map();
    for (const S of L) { const V = S.map((_, k) => roh2(S, k, q)); S.forEach((x, k) => { pred.set(x, [V[k], V[(k + 1) % S.length]]); }); S.forEach((x, k) => { x.V = V[k]; }); }
    const stare = new Map([...pred].map(([x]) => [x, x.od])); z = q; L = L.flatMap(S => uprac(S, z)); zacni();
    const zije = new Set(L.flat().filter(x => stare.get(x) && x.od === stare.get(x))); for (const [x, [A, B]] of pred) if (!zije.has(x)) zapis({h: x.h, od: stare.get(x)}, A, B); }
  for (const S of L) kusy.push(...bezStrechy(S.map(x => x.V), kusy));
  return spoj(kusy.flatMap(k => vypukle(k.B).map(B => ({id: k.id, B}))));
}

// čo ostalo bez strechy: rovina kusa, s ktorým má najdlhšiu spoločnú hranu
function bezStrechy(Q, kusy) { let naj = null; for (const k of kusy) { let s = 0; Q.forEach((A, i) => { const B = Q[(i + 1) % Q.length], u = jednotkovy(odcitaj(B, A)), n = kolmy(u), l = vzd(A, B); k.B.forEach((C, j) => { const D = k.B[(j + 1) % k.B.length]; if (Math.abs(skalar(odcitaj(C, A), n)) > 1 || Math.abs(skalar(odcitaj(D, A), n)) > 1) return; const c = skalar(odcitaj(C, A), u), d = skalar(odcitaj(D, A), u); s += Math.max(0, Math.min(l, Math.max(c, d)) - Math.max(0, Math.min(c, d))); }); }); if (s > 1 && (!naj || s > naj.s)) naj = {s, id: k.id}; }
  return naj ? [{id: naj.id, B: Q}] : []; }

// vypuklé kusy: nevypuklý mnohouholník sa rozreže z vnútorných rohov (uši), susedné kusy jednej roviny sa spoja, kým ostanú vypuklé
const jeVypukly = B => B.every((a, i) => { const b = B[(i + 1) % B.length], c = B[(i + 2) % B.length]; return vektorovy(odcitaj(b, a), odcitaj(c, b)) >= -E * (vzd(a, b) + vzd(b, c)); });
const bezPriamych = B => { let Q = B.filter((q, i) => vzd(q, B[(i + 1) % B.length]) > E); for (let zmena = true; zmena && Q.length > 3;) { zmena = false; for (let i = 0; i < Q.length; i++) { const a = Q[(i - 1 + Q.length) % Q.length], b = Q[i], c = Q[(i + 1) % Q.length], l = vzd(a, c); if (l > E && Math.abs(vektorovy(odcitaj(c, a), odcitaj(b, a))) / l < 0.3 && skalar(odcitaj(b, a), odcitaj(c, b)) > 0) { Q = Q.filter((_, j) => j !== i); zmena = true; break; } } } return Q; };
function vypukle(B) { let Q = bezPriamych(B); if (jeVypukly(Q)) return [Q]; const out = [];
  for (let poistka = 0; Q.length > 3 && poistka < 500; poistka++) { const n = Q.length, i = Q.findIndex((b, k) => { const a = Q[(k - 1 + n) % n], c = Q[(k + 1) % n]; return vektorovy(odcitaj(b, a), odcitaj(c, b)) > E && !Q.some((p, j) => j !== k && j !== (k + 1) % n && j !== (k - 1 + n) % n && [[a, b], [b, c], [c, a]].every(([x, y]) => vektorovy(odcitaj(y, x), odcitaj(p, x)) >= -E)); }); if (i < 0) break;
    out.push([Q[(i - 1 + n) % n], Q[i], Q[(i + 1) % n]]); Q = Q.filter((_, k) => k !== i); }
  if (Q.length > 2) out.push(Q); return out; }
function spoj(kusy) {
  const out = []; for (const id of new Set(kusy.map(k => k.id))) { const L = kusy.filter(k => k.id === id).map(k => k.B);
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length;) { const U = zlep(L[i], L[j]); if (U) { L[i] = U; L.splice(j, 1); j = i + 1; } else j++; }
    out.push(...L.map(B => ({id, B}))); }
  return out;
}
function zlep(P, Q) { const n = P.length, m = Q.length; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { if (vzd(P[i], Q[(j + 1) % m]) > 0.1 || vzd(P[(i + 1) % n], Q[j]) > 0.1) continue;
  const U = []; for (let k = 1; k <= n; k++) U.push(P[(i + k) % n]); for (let k = 2; k < m; k++) U.push(Q[(j + k) % m]); const V = bezPriamych(U); return jeVypukly(V) ? V : null; } return null; }
