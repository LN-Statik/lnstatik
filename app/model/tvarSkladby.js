// Rez skladbou ako kresba: každá vrstva pás so šrafou svojej látky, v rošte a v nosnej vrstve drevo a výplň medzi ním, tenká fólia ako čiara. Jeden výpočet pre panel, kartu aj výkres.
//   Rovina: stena – vrstvy zľava (zvonka) doprava, ostatné – zhora nadol; veľkosť s × v v ľubovoľnej jednotke (px, mm papiera). Hrubé vrstvy sú v mierke, tenké majú najmenšiu viditeľnú hrúbku.
// Vlastník: tento súbor (čistý výpočet); zvonka tvarSkladby(vrstvy, {druh, s, v, roz (rozostup šráf), najmenej (najtenšia vrstva)}) → [{i (vrstva), f (farba látky), B (obrys pása), srafy: [čiara…], drevo: [obrys…], vlakna: [čiara…] (šrafa dreva), ciary: [čiara…], plochy: [[bod…]…] (značka fólie), cez: [od, do] (po hrúbke)}] – os y hore.
import {latka, FARBY_LATOK} from './latky.js';
import {ciarySrafy} from './srafy.js';
import {ciaryTypu} from './typyCiar.js';

const obdl = ([a, b], [c, d]) => [[a, c], [b, c], [b, d], [a, d]];
// čiary výplne prerušené drevom: po osi (0 = x, 1 = y) sa vynechajú úseky P; výplň tak ide cez všetky polia rovnako
const mimoDreva = (L, os, P) => L.flatMap(B => { const out = [], v = q => P.findIndex(([a, b]) => q[os] > a && q[os] < b); let c = []; B.forEach((q, i) => { const p = B[i - 1]; if (p) for (const h of P.flat().filter(x => (p[os] - x) * (q[os] - x) < 0).sort((a, b) => (a - b) * (q[os] - p[os]))) { const t = (h - p[os]) / (q[os] - p[os]), X = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], M = [0, 1].map(k => X[k] + (q[k] - p[k]) * 1e-6); if (v(M) >= 0) { if (c.length) out.push([...c, X]); c = []; } else c = [X]; } if (v(q) < 0) c.push(q); }); if (c.length > 1) out.push(c); return out; });
export function tvarSkladby(vrstvy, {druh, s, v, roz, najmenej}) {
  const stena = druh === 'stena', H = stena ? s : v, D = stena ? v : s, folia = q => !!(latka(q.k) || {}).folia, tenke = q => folia(q) ? najmenej * 1.4 : najmenej, L = vrstvy.filter(q => q.t > 0); if (!L.length) return []; najmenej = Math.min(najmenej, H / (L.length * 1.8));
  // mierka: tenké vrstvy na najmenšiu hrúbku, zvyšok si pomerne rozdelí ostatok (vrstva pod svojou najmenšou hrúbkou sa preradí medzi tenké)
  let hrube = L.filter(q => !folia(q)), k = 1; for (;;) { const pevne = L.filter(q => !hrube.includes(q)).reduce((a, q) => a + tenke(q), 0); k = Math.max(0, H - pevne) / Math.max(1e-6, hrube.reduce((a, q) => a + q.t, 0)); const male = hrube.filter(q => q.t * k < tenke(q)); if (!male.length || !hrube.length) break; hrube = hrube.filter(q => !male.includes(q)); }
  const na = ([a, b], [c, d]) => stena ? obdl([a, b], [c, d]) : obdl([c, d], [H - b, H - a]);      // [po hrúbke], [po dĺžke] → obrys
  const mera = Math.max(k, D / 700), out = []; let z = 0;      // po dĺžke je vidno najviac 700 mm – aspoň jedna stojka
  for (const q of L) { const h = hrube.includes(q) ? q.t * k : tenke(q), x = latka(q.k), vypl = latka(q.v), rost = q.jadro ? !x : !!q.b, cez = [z, z + h], O = {i: vrstvy.indexOf(q), f: FARBY_LATOK[(rost ? vypl || {f: 'vzduch'} : x || {f: 'vzduch'}).f], B: na(cez, [0, D]), srafy: [], drevo: [], vlakna: [], ciary: [], plochy: [], cez}; z += h;
    if (x && x.folia) { const m = najmenej * 0.55, st = (cez[0] + cez[1]) / 2, P = stena ? [[st, 0], [st, D]] : [[0, H - st], [D, H - st]], T = ciaryTypu(x.s, [{B: P, zav: false}], m); if (T) { O.ciary = T.ciary; O.plochy = T.plochy; } out.push(O); continue; }
    if (rost) {      // rošt alebo rám: drevo v rozstupe, medzi ním výplň (v stropnici aj nižšia ako drevo)
      const sirka = Math.min(D * 0.3, (q.b || 60) * mera), krok = Math.max(sirka * 2.2, (q.roz || 625) * mera), pol = []; for (let a = D * 0.16; a < D; a += krok) pol.push([a, Math.min(D, a + sirka)]); const pozdlz = x && x.pz, P = pozdlz ? [[0, D]] : pol; O.drevo = P.map(r => na(cez, r)); O.vlakna = x && x.f === 'kov' ? [] : O.drevo.flatMap(B => ciarySrafy({vzor: pozdlz ? 'drevoPozdlzne' : 'drevoPriecne', roz}, [B]) || []);
      if (vypl && !pozdlz) { const dolu = q.jadro && q.tv && q.tv < q.t ? [cez[1] - h * q.tv / q.t, cez[1]] : cez; O.srafy = mimoDreva(ciarySrafy({vzor: vypl.s, roz}, [na(dolu, [0, D])]) || [], stena ? 1 : 0, P); } }
    else if (x && x.s && x.s !== 'plna') O.srafy = ciarySrafy({vzor: x.s, roz}, [O.B]) || [];
    out.push(O); }
  return out;
}
