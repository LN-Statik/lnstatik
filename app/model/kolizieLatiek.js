// Prieniky latiek stuženia: latka leží v priestore šikmo, preto sa neporovnáva pôdorysom a výškou ako ostatné drevá (kolizie.js), ale ako teleso s telesom (vypuklé telesá sú od seba, keď medzi ne ide vložiť rovina).
//   Väzník, na ktorom je latka pribitá, si stráži stuženie samo (stuzenie.js – latka naráža na iné drevo väzníka) aj s opravou, tu sa neopakuje.
// Vlastník: tento súbor (čistý výpočet); zvonka kolizieLatiek(V = drevaModelu, T = telesá s obalom z kolizie.js, meno(typ), coho(druh)) → [{a, b, preco}].
import {odcitaj, vektorovy} from './rovina.js';
import {casti} from './vykresy/zakryvanie.js';

const TOL = 2;      // mm: latka na dreve leží, zaokrúhlenie dĺžok a výšok nie je prienik
const sk = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], jed = v => { const l = Math.hypot(...v); return l < 1e-6 ? null : v.map(q => q / l); };
const obal = V => [0, 1, 2].flatMap(i => { const S = V.map(q => q[i]); return [Math.min(...S), Math.max(...S)]; }), daleko = (a, b) => [0, 2, 4].some(i => a[i + 1] <= b[i] + TOL || b[i + 1] <= a[i] + TOL);
// teleso = {V: vrcholy, n: kolmice stien, h: smery hrán, o: obal}
const teleso = (V, n, h) => ({V, n, h, o: obal(V)});
const zLatky = d => { const {P, U, V, N} = d.ram, w = d.B[2][1], L = d.B[1][0]; return teleso([0, L].flatMap(s => [-w, w].flatMap(t => [d.k0, d.k1].map(k => P.map((v, i) => v + U[i] * s + V[i] * t + N[i] * k)))), [U, V, N], [U, V, N]); };
const zDreva = d => casti(d.B).map(C => { const H = C.map((P, i) => odcitaj(C[(i + 1) % C.length], P)), v3 = ([s, z]) => [d.u[0] * s, d.u[1] * s, z], n = [...d.n, 0]; return teleso(C.flatMap(([s, z]) => [d.k0, d.k1].map(k => [d.P[0] + d.u[0] * s + d.n[0] * k, d.P[1] + d.u[1] * s + d.n[1] * k, z])), [n, ...H.map(([s, z]) => jed(v3([z, -s]))).filter(Boolean)], [n, ...H.map(e => jed(v3(e))).filter(Boolean)]); });
const zHranola = k => casti(k.B).map(C => { const H = C.map((P, i) => odcitaj(C[(i + 1) % C.length], P)); return teleso(C.flatMap(([x, y]) => [k.z0, k.z1].map(z => [x, y, z])), [[0, 0, 1], ...H.map(([x, y]) => jed([y, -x, 0])).filter(Boolean)], [[0, 0, 1], ...H.map(([x, y]) => jed([x, y, 0])).filter(Boolean)]); });
const rozsah = (V, n) => { let a = Infinity, b = -Infinity; for (const q of V) { const v = sk(q, n); if (v < a) a = v; if (v > b) b = v; } return [a, b]; };
function cezSeba(A, B) { if (daleko(A.o, B.o)) return false; for (const n of [...A.n, ...B.n, ...A.h.flatMap(a => B.h.map(b => jed(krat(a, b)))).filter(Boolean)]) { const [a, b] = rozsah(A.V, n), [c, d] = rozsah(B.V, n); if (Math.min(b, d) - Math.max(a, c) <= TOL) return false; } return true; }
const DREVA = new WeakMap(), telesaDriev = x => { let T = DREVA.get(x.dreva); if (!T) DREVA.set(x.dreva, T = x.dreva.map(d => d.ram ? d.doska || null : d).filter(Boolean).flatMap(zDreva)); return T; };      // drevá prvku, ktorý sa nezmenil, sa nerátajú znova
// väzník drží latku: ich čiary sa križujú (nad tým istým miestom)
const drziNa = (p, y) => { if (y.p.typ !== 'vaznik' || y.p.pd !== p.pd) return false; const e = odcitaj(p.b, p.a), f = odcitaj(y.p.b, y.p.a), m = vektorovy(e, f); if (Math.abs(m) < 1) return false; const g = odcitaj(y.p.a, p.a), t = vektorovy(g, f) / m, s = vektorovy(g, e) / m, o = 200 / Math.hypot(...e); return t > -o && t < 1 + o && s > -0.2 && s < 1.2; };
export function kolizieLatiek(V, T, meno, coho) {
  const S = V.filter(x => x.p.typ === 'stuz' && x.dreva.length).map(x => ({x, L: x.dreva.map(zLatky)})), out = []; if (!S.length) return out; const dotyk = (L, D) => L.some(a => D.some(b => cezSeba(a, b)));
  S.forEach(({x, L}, i) => { const zn = 'stuženie';
    for (const k of T) if (L.some(a => !daleko(a.o, k.o)) && dotyk(L, zHranola(k))) out.push({a: x.p.id, b: k.id, preco: zn + ' zasahuje do ' + coho(k.druh)});
    for (const y of V) { if (y.p.typ === 'stuz' || !y.dreva || !y.tvar || drziNa(x.p, y)) continue; if (dotyk(L, telesaDriev(y))) out.push({a: x.p.id, b: y.p.id, preco: zn + ' ide cez ' + meno(y.p.typ) + ' – posuň latku'}); }
    for (const y of S.slice(i + 1)) if (dotyk(L, y.L)) out.push({a: x.p.id, b: y.x.p.id, preco: 'latky stuženia idú cez seba – posuň jednu'}); });
  return out;
}
