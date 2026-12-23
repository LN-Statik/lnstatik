// Drevo zo skladieb v modeli: laty, kontralaty, rošt, debnenie, OSB a preglejka (latky.js – vm) sa kreslia a idú do výkazu, ostatné vrstvy sú len údaj a tiaž (23. 12. používateľ: „maximálne to, čo je drevo a OSB či preglejka… to aj predávame a to tam chcem vidieť“).
//   Stena: rošt zvnútra vodorovne po rozstupe od spodku, zvonka zvislo po osiach stojok; pri otvore sa preruší. Dosky steny majú tvar celej vrstvy (stena3d.js).
//   Strecha: nad nosnou vrstvou kontralaty po svahu nad každou krokvou a väzníkom (keď tam nie sú, po rozstupe), laty vodorovne od odkvapu po rozstupe, dosky a debnenie po celej ploche; konce sa orežú po nároží a úžľabí. Vrstvy pod krokvami sa nekreslia (vošli by do stien) – rátajú sa z plochy.
// Vlastník: tento súbor (čistý výpočet); zvonka maDosky(skladba), maLaty(skladba), latySteny(x, q (vrstva – oplastenie.js)) → [drevo], drevoStrechy(r, z (rovina strechy, mm), V, skladba) → [{v (vrstva), dreva: [drevo]}] – drevo = teleso ako v dreva.js.
import {strany} from './skladba.js';
import {latka, vModeli} from './latky.js';
import {plochyStrechy} from './strecha.js';
import {odcitaj, jednotkovy, kolmy, skalar, vektorovy, orez, plocha} from './rovina.js';

export const maDosky = s => !!s && s.vrstvy.some(v => vModeli(v.k) && !v.b), maLaty = s => !!s && s.vrstvy.some(v => vModeli(v.k) && v.b > 0);
const NAJKRATSIA = 100, POKRYTIE = 300;      // mm: kratšia lata sa nekreslí; krokva patrí pod plochu, keď pod ňou ide aspoň takto
const bezOtvorov = (U, O) => O.reduce((L, [a, b]) => L.flatMap(([p, q]) => b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]]), U).filter(([p, q]) => q - p >= NAJKRATSIA);
const lata = (d, a, b, L) => ({...d, rozmer: {a: Math.min(a, b), b: Math.max(a, b), L: Math.round(L)}});

export function latySteny(x, q) {
  const w = x.p, u = jednotkovy(odcitaj(w.b, w.a)), {b, roz} = q.v, z0 = x.tvar.z0, K = [q.zn * q.d0, q.zn * q.d1].sort((p, r) => p - r), O = w.otvory || [], [s0, s1] = [Math.min(...q.S), Math.max(...q.S)];
  const kus = (a, c, z, v) => lata({P: w.a, u, n: kolmy(u), B: [[a, z0 + z], [c, z0 + z], [c, z0 + v], [a, z0 + v]], k0: K[0], k1: K[1], meno: 'lata'}, b, q.t, Math.max(c - a, v - z)), useky = bezOtvorov([[s0, s1]], q.medzery);
  if (q.strana === 'von') return [s0, ...x.raster.map(r => r - b / 2).filter(s => s > s0 + b && s < s1 - 2 * b), s1 - b].filter(s => useky.some(([p, r]) => s >= p - 1 && s + b <= r + 1)).flatMap(s => bezOtvorov([[0, w.v]], O.filter(o => o.s < s + b && o.s + o.w > s).map(o => [o.p, o.p + o.h])).map(([p, r]) => kus(s, s + b, p, r)));
  const n = Math.max(1, Math.ceil((w.v - b) / roz)), Z = Array.from({length: n + 1}, (_, i) => (w.v - b) * i / n); return Z.flatMap(z => bezOtvorov(useky, O.filter(o => o.p < z + b && o.p + o.h > z).map(o => [o.s, o.s + o.w])).map(([p, r]) => kus(p, r, z, z + b)));
}

export function drevoStrechy(r, z, V, s) {
  const R = plochyStrechy(r, z), vrstvy = strany(s).von; if (R.chyba || !vrstvy.some(v => vModeli(v.k))) return []; let d = 0;
  const F = R.plochy.map(f => { const [a, b] = f.rov, t = Math.hypot(a, b), h = Math.hypot(1, t), g = t > 1e-6 ? [a / t, b / t] : [1, 0], P = f.body[0], ram = {P, U: [g[1], -g[0], 0], V: [g[0] / h, g[1] / h, t / h], N: [-a / h, -b / h, 1 / h]}, uv = q => { const e = [0, 1, 2].map(i => q[i] - P[i]); return [e[0] * ram.U[0] + e[1] * ram.U[1], e[0] * ram.V[0] + e[1] * ram.V[1] + e[2] * ram.V[2]]; };
    const B = f.body.map(uv), nosne = V.filter(x => x.tvar && (x.p.typ === 'vaznik' || x.p.typ === 'krov') && Math.abs(vektorovy(x.u, g)) < 0.02).flatMap(x => { const c = skalar(odcitaj(x.p.a, P), ram.U), y = x.tvar.S.map(q => (skalar(odcitaj(x.p.a, P), g) + q * skalar(x.u, g)) * h).sort((p, q) => p - q), T = rozsahU(pas(B, 0, c - 1, c + 1)); return T && Math.min(T[1], y[1]) - Math.max(T[0], y[0]) > POKRYTIE ? [c] : []; }); return {ram, B, nosne: [...new Set(nosne.map(Math.round))].sort((p, q) => p - q)}; });
  return vrstvy.flatMap(v => { if (!(v.t > 0)) return []; const k0 = d, k1 = d += v.t; if (!vModeli(v.k)) return [];
    return [{v, dreva: F.flatMap(({ram, B, nosne}) => { const X = B.map(q => q[0]), Y = B.map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), telo = (Q, L) => lata({ram, B: Q, k0, k1, meno: 'lata'}, v.b, v.t, L);
      if (!v.b) return [{ram, B, k0, k1, meno: 'doska', plocha: Math.abs(plocha(B)) / 1e6}];
      if (latka(v.k).pz) return rad(y0, y1 - v.b, v.roz).map(y => pas(B, 1, y, y + v.b)).filter(Q => Q.length > 2).map(Q => telo(Q, dlzkaV(Q, 0))).filter(q => q.rozmer.L >= NAJKRATSIA);
      return (nosne.length ? nosne.map(c => c - v.b / 2) : rad(x0, x1 - v.b, v.roz)).map(x => pas(B, 0, x, x + v.b)).filter(Q => Q.length > 2).map(Q => telo(Q, dlzkaV(Q, 1))).filter(q => q.rozmer.L >= NAJKRATSIA); })}]; });
}
// pás vypuklého obrysu B medzi od a po na osi os (0 = U, 1 = V)
const pas = (B, os, od, po) => orez(orez(B, os ? 0 : 1, os ? 1 : 0, -po), os ? 0 : -1, os ? -1 : 0, od), dlzkaV = (Q, os) => Math.max(...Q.map(q => q[os])) - Math.min(...Q.map(q => q[os])), rozsahU = Q => Q.length > 2 ? [Math.min(...Q.map(q => q[1])), Math.max(...Q.map(q => q[1]))] : null;
// od prvej polohy po poslednú po rozstupe, posledná je na konci
const rad = (a, b, roz) => { const n = Math.max(1, Math.ceil((b - a) / roz - 0.02)); return Array.from({length: n + 1}, (_, i) => i === n ? b : a + i * roz); };
