// Tvary kresby (22. 12. používateľ: „v 2D ešte chýbajú tieto prvky – Oblúk, Šrafa, Pomocná, Iné kóty, Popis, Text, Výš. kóta“).
// Každý prvok kresby má body (body[]) a z nich sa tu vypočíta, čo sa kreslí – rovnako pre 2D aj 3D:
//   ciary: [{B, zav, vzor}] (vzor = platí typ čiary; pomocné čiary kót sú vždy plné), plochy: [B] (vyplnené – šípky, trojuholník), vypln: {S: [slučky], k} | null (podfarbenie šrafy, k = podiel 0…1),
//   pomocne: [[a, b]] (slabé čiary kót k bodom),
//   texty: [{p, t, vp, u, zar}] (p = kotviaci bod, u = uhol textu v rad, zar = 'stred' | 'vlavo' – ukotvený dole, usek? = [a, b] čiara kóty, nad ktorej stredom číslo je).
// Prvky (okrem čiary a kruhu, tie sú v kresba.js):
//   obluk {body: [začiatok, bod na oblúku, koniec]}       srafa {body: obrys, diery? [obrysy], vzor (srafy.js), roz (mierka vzoru mm), uhol (°)}
//   pomocna {body: [a, b]} – nekonečná priamka            kota {body: [a, b, poloha], smer: 'h' | 'v' | 'z' (vodorovná, zvislá, zarovnaná), os? (pevný smer zarovnanej reťaze)}
//   kotaU {body: [vrchol, rameno 1, rameno 2, poloha]}    kotaR {body: [stred, bod na obvode]}
//   popis {body: [šípka, koleno], t} (prvý riadok nad čiarou, ďalšie pod ňou)   text {body: [bod], t, u (°)}   (\n v texte = nový riadok)   vyska {body: [bod], v (mm)}
// Vlastník: tento súbor; zvonka TVARY (typ → počet bodov; 0 = ľubovoľne), riadky(t), tvar(p, sirka?), osKoty(p), castiKoty(p, sirka?), kruhZ3(a, m, e), bodyTvaru(p) (kruh, oblúk, pomocná čiara) → {body: [[x, y, druh prichytenia]…], kruhy: [[stred, r]…] (na dotyčnicu)}, textVysky(v), sirkaTextu(t, vp); sirka = šírka textu iným písmom (výkresy).
import {sirkaPisma, RIADOK} from '../spolocne/pismo.js';
import {ciarySrafy, hustotaSrafy} from './srafy.js';

const D = Math.PI / 180, POMOCNA_L = 500000;      // pomocná priamka: ±500 m (na obrazovke „nekonečná“)
export const TVARY = {obluk: 3, srafa: 0, pomocna: 2, kota: 3, kotaU: 4, kotaR: 2, popis: 2, text: 1, vyska: 1};
export const riadky = t => String(t == null ? '' : t).split('\n');
const pl = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], od = (a, b) => [a[0] - b[0], a[1] - b[1]], sk = (a, b) => a[0] * b[0] + a[1] * b[1];
const jedn = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }, kol = v => [-v[1], v[0]];
const mm = v => Math.round(v).toLocaleString('sk-SK');
export const sirkaTextu = (t, vp) => Math.max(...riadky(t).map(q => sirkaPisma(q || ' ', vp)));
export const textVysky = v => (Math.round(v) === 0 ? '±' : v > 0 ? '+' : '−') + (Math.abs(v) / 1000).toFixed(3).replace('.', ',');
// smer textu, aby sa čítal zľava doprava / zdola nahor
const citatelny = u => (u[0] < -1e-9 || (Math.abs(u[0]) < 1e-9 && u[1] < 0)) ? [-u[0], -u[1]] : u;

// kružnica cez 3 body → {s, r, a0, sw} (uhol začiatku a pootočenie so znamienkom, cez stredný bod) alebo null (body v priamke)
export function kruhZ3(a, m, e) {
  const d = 2 * (a[0] * (m[1] - e[1]) + m[0] * (e[1] - a[1]) + e[0] * (a[1] - m[1])); if (Math.abs(d) < 1e-6) return null;
  const q = p => p[0] * p[0] + p[1] * p[1], s = [(q(a) * (m[1] - e[1]) + q(m) * (e[1] - a[1]) + q(e) * (a[1] - m[1])) / d, (q(a) * (e[0] - m[0]) + q(m) * (a[0] - e[0]) + q(e) * (m[0] - a[0])) / d];
  const u = p => Math.atan2(p[1] - s[1], p[0] - s[0]), N = x => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), a0 = u(a), am = N(u(m) - a0), ae = N(u(e) - a0);
  return {s, r: Math.hypot(a[0] - s[0], a[1] - s[1]), a0, sw: am < ae ? ae : ae - 2 * Math.PI};
}
const oblukBody = (s, r, a0, sw) => { const n = Math.max(8, Math.ceil(Math.abs(sw) / (2 * Math.PI) * 96)); return Array.from({length: n + 1}, (_, i) => { const t = a0 + sw * i / n; return [s[0] + Math.cos(t) * r, s[1] + Math.sin(t) * r]; }); };
export function bodyTvaru(p) {
  if (p.typ === 'kruh') return {body: [[...p.s, 'stred'], ...[[1, 0], [0, 1], [-1, 0], [0, -1]].map(([x, y]) => [p.s[0] + x * p.r, p.s[1] + y * p.r, 'kvadrant'])], kruhy: [[p.s, p.r]]};
  const B = p.body, k = p.typ === 'obluk' ? kruhZ3(...B) : null, konce = [B[0], B[B.length - 1]].map(q => [...q, 'koncove']); if (!k) return {body: konce, kruhy: []};
  const u = k.a0 + k.sw / 2; return {body: [...konce, [k.s[0] + Math.cos(u) * k.r, k.s[1] + Math.sin(u) * k.r, 'stredy'], [...k.s, 'stred']], kruhy: [[k.s, k.r]]};
}
const sipka = (hrot, smer, vp) => { const u = jedn(smer), n = kol(u), z = pl(hrot, u, -vp * 0.9); return [hrot, pl(z, n, vp * 0.28), pl(z, n, -vp * 0.28)]; };      // vyplnená šípka (hrot, smer kam ukazuje)
const ciarka = (b, u, n, vp) => { const d = jedn(pl(u, n)); return [pl(b, d, -vp * SIKMA), pl(b, d, vp * SIKMA)]; };      // šikmá čiarka kóty (45°)

// kóta: smer čiary u, kolmica n a úroveň c (poloha čiary na n); zarovnaná má smer z bodov alebo pevný p.os (reťaz)
export function osKoty(p) { const u = p.smer === 'v' ? [0, 1] : p.smer === 'z' ? p.os || jedn(od(p.body[1], p.body[0])) : [1, 0], n = kol(u); return {u, n, c: sk(p.body[2], n)}; }
// stavebná kóta (22. 12. používateľ): čiara s číslom; na koncoch šikmá čiarka a krátka značka – za kótou kratšia, k bodu dlhšia (ukazuje smer);
// od značky k bodu len slabá pomocná čiara. Dĺžky sú násobky výšky písma.
const DO_BOKU = 0.25, ZA_KOTOU = 0.5, KU_BODU = 1.2, SIKMA = 0.25, NAD_CIAROU = 0.25;      // presah do boku a šikmá čiarka menšie (22. 12. používateľ)
export const RAD_CISEL = 1.15;      // číslo, ktoré sa medzi čiarky nezmestí, je o toľko vyššie (p.hore = o koľko radov – koty.js) a k úseku ho viaže tenká čiara
export function castiKoty(p, sirka = sirkaTextu) {
  const {u, n, c} = osKoty(p), vp = p.vp || 150, [a, b] = p.body, k = q => c - sk(q, n), A = pl(a, n, k(a)), B = pl(b, n, k(b)), sm = Math.sign(sk(od(B, A), u)) || 1, ut = citatelny(u), nt = kol(ut);
  const konce = [[a, A], [b, B]].map(([q, Q]) => ({q, Q, d: Math.abs(k(q)), s: Math.sign(Math.round(k(q))) || Math.sign(Math.round(k(a) + k(b))) || 1}));
  const hore = p.hore || 0, vyska = vp * (NAD_CIAROU + RAD_CISEL * hore), stred = pl(A, od(B, A), 0.5), m = pl(stred, nt, vyska), t = mm(Math.abs(sk(od(B, A), u))), w = sirka(t, vp) / 2;
  return {konce: [A, B], hlavna: [pl(A, u, -vp * DO_BOKU * sm), pl(B, u, vp * DO_BOKU * sm)], ciarky: [ciarka(A, u, n, vp), ciarka(B, u, n, vp)],
    znacky: [...konce.map(({Q, d, s}) => [pl(Q, n, -s * Math.min(d, vp * KU_BODU)), pl(Q, n, s * vp * ZA_KOTOU)]), ...(hore ? [[stred, pl(stred, nt, vyska - vp * 0.12)]] : [])],
    pomocne: konce.filter(x => x.d > vp * KU_BODU + 1).map(({q, Q, s}) => [pl(Q, n, -s * vp * KU_BODU), q]),
    text: {p: m, t, vp, u: Math.atan2(ut[1], ut[0]), zar: 'stred'}, ramText: [[-w, 0], [w, 0], [w, vp], [-w, vp]].map(([x, y]) => pl(pl(m, ut, x), nt, y))};
}

export function tvar(p, sirka = sirkaTextu) {
  const B = p.body, vp = p.vp || 150, out = {ciary: [], plochy: [], vypln: null, texty: [], pomocne: []}, C = (b, zav = false, vzor = true) => out.ciary.push({B: b, zav, vzor});
  const T = (q, t, u = 0, zar = 'stred') => out.texty.push({p: q, t, vp, u, zar});
  if (p.typ === 'obluk') { const k = kruhZ3(...B); C(k ? oblukBody(k.s, k.r, k.a0, k.sw) : [B[0], B[2]]); }
  else if (p.typ === 'pomocna') { const u = jedn(od(B[1], B[0])); C([pl(B[0], u, -POMOCNA_L), pl(B[0], u, POMOCNA_L)]); }
  else if (p.typ === 'srafa') { const S = [B, ...(p.diery || [])], L = p.vzor === 'plna' ? null : ciarySrafy(p, S); if (L) L.forEach(U => C(U, false, false)); else out.vypln = {S, k: p.vzor === 'plna' ? 1 : hustotaSrafy(p.vzor)[1]}; }      // priveľa čiar = len podfarbená plocha
  else if (p.typ === 'kota') {
    const K = castiKoty(p, sirka); K.znacky.concat([K.hlavna], K.ciarky).forEach(b => C(b, false, false)); out.pomocne.push(...K.pomocne); out.texty.push(p.hore ? K.text : {...K.text, usek: K.konce});
  } else if (p.typ === 'kotaU') {
    const [s, a, b, c] = B, r = Math.hypot(...od(c, s)) || 1, ua = Math.atan2(a[1] - s[1], a[0] - s[0]), ub = Math.atan2(b[1] - s[1], b[0] - s[0]), uc = Math.atan2(c[1] - s[1], c[0] - s[0]);
    const N = x => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), dab = N(ub - ua), dac = N(uc - ua), [a0, sw] = dac <= dab ? [ua, dab] : [ub, 2 * Math.PI - dab];      // oblúk na strane polohy
    const O = oblukBody(s, r, a0, sw); C(O, false, false);
    for (const q of [a, b]) { const u = jedn(od(q, s)), L = Math.hypot(...od(q, s)); if (L < r) out.pomocne.push([q, pl(s, u, r)]); }      // ramená k oblúku slabou čiarou
    out.plochy.push(sipka(O[0], od(O[0], O[1]), vp), sipka(O[O.length - 1], od(O[O.length - 1], O[O.length - 2]), vp));
    const am = a0 + sw / 2, um = [Math.cos(am), Math.sin(am)], ut = citatelny(kol(um));
    T(pl(s, um, r + vp * 0.25), (sw / D).toFixed(1).replace('.', ',') + '°', Math.atan2(ut[1], ut[0]));
  } else if (p.typ === 'kotaR') {
    const [s, o] = B, u = jedn(od(o, s)), r = Math.hypot(...od(o, s)), ut = citatelny(u);
    C([s, o], false, false); out.plochy.push(sipka(o, u, vp));
    T(pl(pl(s, u, r / 2), kol(ut), vp * 0.25), 'R ' + mm(r), Math.atan2(ut[1], ut[0]));
  } else if (p.typ === 'popis') {
    const [a, b] = B, L = riadky(p.t), w = Math.max(...L.map(q => sirka(q || ' ', vp))) + vp * 0.4, d = b[0] >= a[0] ? 1 : -1, e = [b[0] + d * w, b[1]];
    C([a, b, e], false, false); out.plochy.push(sipka(a, od(a, b), vp));
    L.forEach((q, i) => q && T([Math.min(b[0], e[0]) + vp * 0.2, b[1] + vp * (i ? 0.05 - RIADOK * i : 0.2)], q, 0, 'vlavo'));
  } else if (p.typ === 'text') { const u = (p.u || 0) * D; riadky(p.t).forEach((q, i) => (q || !i) && T(pl(B[0], [Math.sin(u), -Math.cos(u)], RIADOK * vp * i), q, u, 'vlavo')); }
  else if (p.typ === 'vyska') {
    const q = B[0], h = vp * 0.9, t = textVysky(p.v || 0), w = sirka(t, vp) + vp * 0.3;
    out.plochy.push([q, [q[0] + h * 0.6, q[1] + h], [q[0], q[1] + h]]); C([q, [q[0] - h * 0.6, q[1] + h], [q[0] + w, q[1] + h]], false, false);      // polovica trojuholníka vyplnená
    T([q[0], q[1] + h + vp * 0.2], t, 0, 'vlavo');
  }
  return out;
}
