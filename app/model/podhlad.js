// Podhľad strechy: tvar spodného pásu spoločný pre všetky väzníky strechy (24. 12. používateľ: „potrebujem mať nejakú pomôcku, podľa čoho budem vedieť dražať ten tvar aj pri ostatných väzníkoch.. spodná hrana nárožáku aj námetkov musí končiť inde .. a oblúk by sa mal tiež zachovať“).
//   strecha.podhlad = {w, t: [[d, z]…]}: d = vzdialenosť od obrysu stien dnu, z = zdvih nad uložením (mm); medzi bodmi rovno, za posledným vodorovne. w = najväčšia vzdialenosť od stien pri nastavení (polovica šírky domu) – keď sa dom rozšíri, tvar sa natiahne s ním.
//   Vzdialenosť v každom mieste = výška pomocnej strechy so sklonom 45° nad tým istým obrysom: stúpa od každej strany s odkvapom, stretne sa v strede, v nároží aj v úžľabí; od štítu nestúpa. Nosný, nárožný aj námetok preto majú v jednom mieste rovnakú výšku a vo valbe sa tvar zatvorí ako po stranách.
//   Typ s vlastným dolným pásom (dl) alebo so značkou vd (vlastný, aj keď je rovný) sa podľa strechy neriadi.
// Vlastník: tento súbor (čistý výpočet); zvonka riadiSa(typ, r), lomyPodhladu(P, u, od, po, r, kraje) → [[s, zdvih]…] | null, vezmiPas(typ, x) (typ dostane tvar zo strechy ako vlastný), sumerny(x) → tvar pásu je z oboch strán rovnaký, nastavPodhlad(r, x) → false (nie je súmerný), platnyPodhlad(r). r = strecha, x = väzba (vaznik.js).
import {plochyStrechy} from './strecha.js';
import {usekyStrechy} from './podklad.js';
import {vyskaV} from './pasy.js';

const TOL = 2, SPOJ = 1, KRATKY = 600;      // mm: rozdiel strán, ktorý je ešte súmerný; body bližšie pri sebe sú jeden; v kratšom kuse pásu by sa prekrývali plechy susedných uzlov (vyplnZlomov.js)
export const riadiSa = (typ, r) => !!(r && r.podhlad) && !typ.vd && !(typ.dl && typ.dl.length);

// pomocná strecha 45° (štít v nej ostáva štítom) a jej najvyššie miesto
function vzdialenosti({body, hrany}) { const V = plochyStrechy({body, presah: 0, hrany: hrany.map(h => h.d === 'stit' ? {d: 'stit'} : {d: 'sklon', u: 45})}, 0).plochy || []; return {plochy: V, naj: Math.max(0, ...V.flatMap(f => f.body.map(q => q[2])))}; }
// zdvih vo vzdialenosti d; t = body tvaru
const zdvih = (t, d) => { if (d <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (d <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (d - t[i - 1][0]) / (t[i][0] - t[i - 1][0]); return t[t.length - 1][1]; };
const natiahnute = ({w, t}, naj) => { const k = w > 0 && naj > 0 ? naj / w : 1; return Math.abs(k - 1) < 1e-6 ? t : t.map(([d, z]) => [d * k, z]); };
const usekyV = (U, s) => { const [, , k, q] = U.find(x => s <= x[1]) || U[U.length - 1]; return k * s + q; };

// lomy dolného pásu na čiare P + s·u (od ≤ s ≤ po): zlomy tvaru a miesta, kde sa mení najbližšia stena; kraje = vnútorné hrany krajných podpier väzníka (alebo null) – aj na vnútornej stene či prievlaku pás dosadne, hoci cez ne podhľad vo vedľajšom krídle pokračuje
//   Kde nosný alebo koniec námetku pretne tvar tesne pri jeho zlome, vznikol by krátky kus: vynechá sa ten z jeho bodov, bez ktorého sa pás zmení menej. Kusy, ktoré si používateľ zvolil sám kratšie, ostanú.
export function lomyPodhladu(P, u, od, po, r, kraje) {
  const {plochy, naj} = vzdialenosti(r), U = usekyStrechy(P, u, od, po, plochy, (od + po) / 2); if (!U) return null; const t = natiahnute(r.podhlad, naj), najkratsi = Math.min(KRATKY, ...t.slice(1).map((q, i) => q[0] - t[i][0] - SPOJ)), d0 = t[0][1] ? 0 : t[0][0];
  const K = [[1, d0 - kraje[0]], [-1, d0 + kraje[1]]].filter((_, i) => kraje[i] != null), d = s => Math.min(usekyV(U, s), ...K.map(([k, q]) => k * s + q)), S = new Set(U.flatMap(x => [x[0], x[1]])), daj = s => { if (s > U[0][0] && s < U[U.length - 1][1]) S.add(s); };
  for (const [k, q] of K) { for (const x of U) if (Math.abs(x[2] - k) > 1e-6) { const s = (q - x[3]) / (x[2] - k); if (s > x[0] && s < x[1]) daj(s); } if (K.length > 1) daj((K[1][1] - K[0][1]) / 2); }
  const Z = [...S].sort((a, b) => a - b); Z.slice(1).forEach((b, i) => { const a = Z[i], [da, db] = [d(a), d(b)]; if (Math.abs(db - da) > 1e-6) for (const [v] of t) { const f = (v - da) / (db - da); if (f > 0 && f < 1) S.add(a + f * (b - a)); } });
  const L = [...S].sort((a, b) => a - b).filter((s, i, A) => !i || s - A[i - 1] > SPOJ).map(s => [s, zdvih(t, d(s))]), pred = L[0][1] <= 0.05, za = L[L.length - 1][1] <= 0.05;
  if (pred) L.unshift([L[0][0] - 1e6, 0]); if (za) L.push([L[L.length - 1][0] + 1e6, 0]);      // na uložení pokračuje pás vodorovne
  const mimo = i => { const a = L[i - 1], b = L[i + 1], p = L[i], v = a && b ? Math.abs(a[1] + (b[1] - a[1]) * (p[0] - a[0]) / (b[0] - a[0]) - p[1]) : Infinity; return v > 0.05 && p[1] <= 0.05 ? Infinity : v; };      // o koľko by sa pás zmenil bez bodu i (konce a začiatok zdvihu pri stene ostávajú vždy)
  for (;;) { const N = L.flatMap((p, i) => mimo(i) <= 0.05 ? [i] : i && p[0] - L[i - 1][0] < najkratsi ? [i - 1, i] : []).filter(i => mimo(i) < Infinity); if (!N.length) break; L.splice(N.reduce((a, b) => mimo(b) < mimo(a) ? b : a), 1); }
  return L.slice(pred ? 1 : 0, za ? -1 : undefined);
}

export function vezmiPas(t, x) { if (!x.tvar.podhlad || t.vd) return; t.vd = 1; if (x.tvar.podhlad.length) t.dl = x.tvar.podhlad.map(q => q.slice()); }
// lomy pásu od líca steny: [[vzdialenosť, zdvih]…]
const lomyOdSteny = x => { const {N} = x.tvar.W, sirka = N[1] - N[0]; return {sirka, D: (x.typ.dl || []).map(([f, z]) => [f * sirka, z]).sort((a, b) => a[0] - b[0])}; };
export function sumerny(x) { const {sirka, D} = lomyOdSteny(x), C = [[-1e6, 0], ...(D.length && D[0][0] > SPOJ ? [[D[0][0] - 1e-3, 0]] : []), ...D, [1e6, 0]]; return D.every(([s, z]) => { const p = D.find(q => Math.abs(q[0] - sirka + s) <= TOL); return Math.abs((p ? p[1] : vyskaV(C, sirka - s)) - z) <= TOL; }); }
// tvar dolného pásu väzby x dostane celá strecha; užší väzník (iné krídlo, nosný pod valbou) mení tvar len po svoju najväčšiu vzdialenosť od stien, ďalej ostane, aký bol
export function nastavPodhlad(r, x) {
  const {sirka, D} = lomyOdSteny(x), {N} = x.tvar.W; if (!D.some(q => q[1])) { delete r.podhlad; return true; } if (!sumerny(x)) return false;
  const {plochy, naj} = vzdialenosti(r), U = usekyStrechy(x.p.a, x.u, N[0], N[1], plochy, (N[0] + N[1]) / 2), dMax = U ? Math.max(...U.flatMap(y => [usekyV(U, y[0]), usekyV(U, y[1])])) : 0, na = v => Math.round(v * 10) / 10;
  const nove = []; for (const [s, z] of D) { const d = na(Math.min(s, sirka - s)); if (!nove.some(q => Math.abs(q[0] - d) <= SPOJ)) nove.push([d, na(z)]); } nove.sort((a, b) => a[0] - b[0]);
  r.podhlad = {w: na(naj), t: [...nove, ...(r.podhlad ? natiahnute(r.podhlad, naj).filter(q => q[0] > dMax + SPOJ && q[0] > nove[nove.length - 1][0] + SPOJ) : [])]}; return true;
}

export function platnyPodhlad(r) {
  const p = r.podhlad; if (p == null) return; const t = p && Array.isArray(p.t) ? p.t.filter(q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite) && q[0] >= 0 && q[0] < 1e6 && q[1] >= 0 && q[1] < 2e4).sort((a, b) => a[0] - b[0]).slice(0, 60) : []; if (t.some(q => q[1]) && p.w > 0 && Number.isFinite(p.w)) r.podhlad = {w: p.w, t}; else delete r.podhlad;
}
