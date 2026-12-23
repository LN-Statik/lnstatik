// Texty prvkov v pôdoryse: značka väzby (V1, K2…), drevenej steny (AW01) a popis stropu (prierez / raster) – čo a kde sa napíše; jeden výpočet pre plochu aj výkresy. Miesto na čiare väzby a stranu určuje znacky.js.
// Vlastník: tento súbor (čistý výpočet); text = {t, p, u, vp, zar} v mm; zvonka znackyVazby(x, V, {vp, od, okraj, spoje?}) → [text] (V = všetky drevá; vp = veľkosť písma, od = odstup od dreva, okraj = voľné miesto po stranách, spoje = {body: [[x, y]…], r} – značky spojov, cez ktoré sa nepíše),
//   znackaSteny(x, V, {vp, od, spoje?, siaha?(strana) → kam od osi siahajú vrstvy}) → text, popisStropu(x, {vp}) → text | null, textyPrvku(x, V, {vp, od, okraj, spoje?}) → [text] (čo k prvku patrí).
import {plus, odcitaj, skalar} from './rovina.js';
import {podlaPolohy} from './otvory.js';
import {miestoZnacky, stranaZnacky} from './znacky.js';

const citatelne = u => { const f = Math.atan2(u[1], u[0]); return f > Math.PI / 2 + 1e-6 ? f - Math.PI : f <= -Math.PI / 2 + 1e-6 ? f + Math.PI : f; };      // zdola alebo sprava
const SIRKA = 0.33, ZIADNE = {body: [], r: 0};      // polovica šírky písmena k veľkosti písma
// značky spojov, ktoré ležia v páse popisu (kolmo od čiary prvku k … k + vp na strane n; dotyk krajom nevadí) → [[s, r]…]
const podPopisom = (x, n, k, vp, {body, r}) => body.map(q => odcitaj(q, x.p.a)).filter(e => { const d = skalar(e, n); return d + r > k + vp * 0.1 && d - r < k + vp * 0.9; }).map(e => [skalar(e, x.u), r]);
// pri dreve, pozdĺž neho; delený väzník má dve: a = spodná časť, b = čiapka. Popis sa vyhne značkám spojov po dreve; kde na to niet miesta, je nad nimi, prípadne na druhej strane dreva
export function znackyVazby(x, V, {vp, od, okraj, spoje = ZIADNE}) {
  const f = citatelne(x.u), n = [-Math.sin(f), Math.cos(f)], hore = stranaZnacky(x, V, n) > 0, pol = t => vp * SIRKA * t.length, C = x.tvar.ciapka && x.tvar.ciapka.H;
  const nad = d => x.sirka / 2 + d, pod = d => -x.sirka / 2 - d - vp, vyssie = spoje.r + od / 2, miesta = x.p.typ === 'panel' ? [-vp / 2] : !spoje.r ? [hore ? nad(od) : pod(od)] : hore ? [nad(od), nad(vyssie), pod(od), pod(vyssie)] : [pod(od), pod(vyssie)];      // kolmo od čiary prvku, podľa poradia
  const text = (t, cast = null) => { const L = miesta.map(k => { const O = podPopisom(x, n, k, vp, spoje), s = miestoZnacky(x, V, pol(t) + okraj, cast, O); return {s, volne: !O.some(([m, r]) => Math.abs(m - s) < r + pol(t)), q: {t, p: plus(plus(x.p.a, x.u, s), n, k), u: f, vp, zar: 'stred'}}; }); return L.find(q => q.volne) || L[Math.min(1, L.length - 1)]; };
  const prvy = text(C ? x.znacka + 'a' : x.znacka), T = C ? [prvy, text(x.znacka + 'b', [Math.max(C[0][0], prvy.s + 2 * (pol(prvy.q.t) + okraj)), C[C.length - 1][0]])] : [prvy]; return T.map(x => x.q);
}
// pri obvodovej stene zvonka, pri vnútornej vľavo; v najdlhšom mieste bez dverí a pripojených stien
export function znackaSteny(x, V, {vp, od, spoje = ZIADNE, siaha = () => x.p.t / 2}) {
  const w = x.p, [L0, L1] = x.tvar.S, strana = x.typ.pred === 'AW' ? x.von : 1, zle = podlaPolohy(w).filter(o => o.d === 'dvere' && o.str === strana).map(o => [o.s, o.s + o.w]);
  for (const y of V) { if (y === x || y.p.typ !== 'stena' || y.p.pd !== w.pd) continue; for (const P of y.tvar.S.map(s => plus(y.p.a, y.u, s))) { const e = odcitaj(P, w.a), k = skalar(e, x.n), s = skalar(e, x.u); if (Math.abs(k) < w.t && s > L0 && s < L1 && skalar(odcitaj(plus(y.p.a, odcitaj(y.p.b, y.p.a), 0.5), w.a), x.n) * strana > 0) zle.push([s - y.p.t / 2, s + y.p.t / 2]); } }
  for (const [s, r] of podPopisom(x, [x.n[0] * strana, x.n[1] * strana], siaha(strana) + od, vp, spoje)) zle.push([s - r, s + r]);
  let volne = [[L0, L1]]; for (const [p, q] of zle) volne = volne.flatMap(([a, b]) => q <= a || p >= b ? [[a, b]] : [[a, p], [q, b]].filter(([c, d]) => d > c)); const [a, b] = volne.sort((p, q) => q[1] - q[0] - p[1] + p[0])[0] || [L0, L1];
  const f = citatelne(x.u), hore = skalar([-Math.sin(f), Math.cos(f)], x.n) * strana > 0; return {t: x.znacka, p: plus(plus(w.a, x.u, (a + b) / 2), x.n, strana * (siaha(strana) + od + (hore ? 0 : vp))), u: f, vp, zar: 'stred'};
}
export function popisStropu(x, {vp}) { if (!x.popis) return null; const {p, u, t} = x.popis, f = citatelne(u); return {t, p: [p[0] + Math.sin(f) * vp / 2, p[1] - Math.cos(f) * vp / 2], u: f, vp, zar: 'stred'}; }
export const textyPrvku = (x, V, o) => x.popis ? [popisStropu(x, o)] : !x.znacka || !x.tvar ? [] : x.p.typ === 'stena' ? [znackaSteny(x, V, o)] : znackyVazby(x, V, o);
