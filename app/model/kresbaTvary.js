// Tvary kresby (22. 12. používateľ: „v 2D ešte chýbajú tieto prvky – Oblúk, Šrafa, Pomocná, Iné kóty, Popis, Text, Výš. kóta“).
// Každý prvok kresby má body (body[]) a z nich sa tu vypočíta, čo sa kreslí – rovnako pre 2D aj 3D:
//   ciary: [{B, zav, vzor}] (vzor = platí typ čiary; pomocné čiary kót sú vždy plné), plochy: [B] (vyplnené – šípky, trojuholník, plná šrafa),
//   pomocne: [[a, b]] (slabé čiary kót k bodom),
//   texty: [{p, t, vp, u, zar}] (p = kotviaci bod, u = uhol textu v rad, zar = 'stred' | 'vlavo' – ukotvený dole).
// Prvky (okrem čiary a kruhu, tie sú v kresba.js):
//   obluk {body: [začiatok, bod na oblúku, koniec]}       srafa {body: obrys, vzor, roz (rozostup mm), uhol (°)}
//   pomocna {body: [a, b]} – nekonečná priamka            kota {body: [a, b, poloha], smer: 'h' | 'v' | 'z' (vodorovná, zvislá, zarovnaná), os? (pevný smer zarovnanej reťaze)}
//   kotaU {body: [vrchol, rameno 1, rameno 2, poloha]}    kotaR {body: [stred, bod na obvode]}
//   popis {body: [šípka, koleno], t}   text {body: [bod], t, u (°)}   vyska {body: [bod], v (mm)}
// Vlastník: tento súbor; zvonka TVARY (typ → počet bodov; 0 = ľubovoľne), VZORY_SRAFY, tvar(p, sirka?), osKoty(p), castiKoty(p, sirka?), kruhZ3(a, m, e), textVysky(v), sirkaTextu(t, vp); sirka = šírka textu iným písmom (výkresy).
import {sirkaPisma} from '../spolocne/pismo.js';

const D = Math.PI / 180, POMOCNA_L = 500000, MAX_CIAR = 4000;      // pomocná priamka: ±500 m (na obrazovke „nekonečná“)
export const TVARY = {obluk: 3, srafa: 0, pomocna: 2, kota: 3, kotaU: 4, kotaR: 2, popis: 2, text: 1, vyska: 1};
// šrafy: kľúč, názov, krátky popis (na čo sa používa) – poradie od najpoužívanejších
export const VZORY_SRAFY = [
  ['sikma', 'šikmá', 'všeobecný rez'], ['kriz', 'krížová', 'všeobecný rez, odlíšenie'], ['plna', 'plná', 'vyplnená plocha'], ['murivo', 'murivo', 'tehlové a tvárnicové murivo'],
  ['beton', 'betón', 'prostý betón'], ['zelezobeton', 'železobetón', 'železobetónové konštrukcie'], ['drevo', 'drevo', 'drevo v reze'], ['izolacia', 'tepelná izolácia', 'izolácia, vata, polystyrén'],
  ['zemina', 'zemina', 'rastlá zemina, násyp'], ['strk', 'štrk', 'štrkové lôžko, násyp'], ['piesok', 'piesok, omietka', 'piesok, omietka, poter'], ['ocel', 'oceľ', 'oceľové prvky v reze'], ['zvisla', 'rovnobežná', 'vodorovné čiary'],
];

const pl = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], od = (a, b) => [a[0] - b[0], a[1] - b[1]], sk = (a, b) => a[0] * b[0] + a[1] * b[1];
const jedn = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }, kol = v => [-v[1], v[0]];
const mm = v => Math.round(v).toLocaleString('sk-SK');
export const sirkaTextu = (t, vp) => sirkaPisma(t || ' ', vp);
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
const sipka = (hrot, smer, vp) => { const u = jedn(smer), n = kol(u), z = pl(hrot, u, -vp * 0.9); return [hrot, pl(z, n, vp * 0.28), pl(z, n, -vp * 0.28)]; };      // vyplnená šípka (hrot, smer kam ukazuje)
const ciarka = (b, u, n, vp) => { const d = jedn(pl(u, n)); return [pl(b, d, -vp * SIKMA), pl(b, d, vp * SIKMA)]; };      // šikmá čiarka kóty (45°)

// kóta: smer čiary u, kolmica n a úroveň c (poloha čiary na n); zarovnaná má smer z bodov alebo pevný p.os (reťaz)
export function osKoty(p) { const u = p.smer === 'v' ? [0, 1] : p.smer === 'z' ? p.os || jedn(od(p.body[1], p.body[0])) : [1, 0], n = kol(u); return {u, n, c: sk(p.body[2], n)}; }
// stavebná kóta (22. 12. používateľ): čiara s číslom; na koncoch šikmá čiarka a krátka značka – za kótou kratšia, k bodu dlhšia (ukazuje smer);
// od značky k bodu len slabá pomocná čiara. Dĺžky sú násobky výšky písma.
const DO_BOKU = 0.25, ZA_KOTOU = 0.5, KU_BODU = 1.2, SIKMA = 0.25;      // presah do boku a šikmá čiarka menšie (22. 12. používateľ)
export function castiKoty(p, sirka = sirkaTextu) {
  const {u, n, c} = osKoty(p), vp = p.vp || 150, [a, b] = p.body, k = q => c - sk(q, n), A = pl(a, n, k(a)), B = pl(b, n, k(b)), sm = Math.sign(sk(od(B, A), u)) || 1, ut = citatelny(u), nt = kol(ut);
  const konce = [[a, A], [b, B]].map(([q, Q]) => ({q, Q, d: Math.abs(k(q)), s: Math.sign(Math.round(k(q))) || Math.sign(Math.round(k(a) + k(b))) || 1}));
  const m = pl(pl(A, od(B, A), 0.5), nt, vp * 0.25), t = mm(Math.abs(sk(od(B, A), u))), w = sirka(t, vp) / 2;
  return {konce: [A, B], hlavna: [pl(A, u, -vp * DO_BOKU * sm), pl(B, u, vp * DO_BOKU * sm)], ciarky: [ciarka(A, u, n, vp), ciarka(B, u, n, vp)],
    znacky: konce.map(({Q, d, s}) => [pl(Q, n, -s * Math.min(d, vp * KU_BODU)), pl(Q, n, s * vp * ZA_KOTOU)]),
    pomocne: konce.filter(x => x.d > vp * KU_BODU + 1).map(({q, Q, s}) => [pl(Q, n, -s * vp * KU_BODU), q]),
    text: {p: m, t, vp, u: Math.atan2(ut[1], ut[0]), zar: 'stred'}, ramText: [[-w, 0], [w, 0], [w, vp], [-w, vp]].map(([x, y]) => pl(pl(m, ut, x), nt, y))};
}

export function tvar(p, sirka = sirkaTextu) {
  const B = p.body, vp = p.vp || 150, out = {ciary: [], plochy: [], texty: [], pomocne: []}, C = (b, zav = false, vzor = true) => out.ciary.push({B: b, zav, vzor});
  const T = (q, t, u = 0, zar = 'stred') => out.texty.push({p: q, t, vp, u, zar});
  if (p.typ === 'obluk') { const k = kruhZ3(...B); C(k ? oblukBody(k.s, k.r, k.a0, k.sw) : [B[0], B[2]]); }
  else if (p.typ === 'pomocna') { const u = jedn(od(B[1], B[0])); C([pl(B[0], u, -POMOCNA_L), pl(B[0], u, POMOCNA_L)]); }
  else if (p.typ === 'srafa') srafa(p, out);
  else if (p.typ === 'kota') {
    const K = castiKoty(p, sirka); K.znacky.concat([K.hlavna], K.ciarky).forEach(b => C(b, false, false)); out.pomocne.push(...K.pomocne); out.texty.push(K.text);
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
    const [a, b] = B, w = sirka(p.t, vp) + vp * 0.4, d = b[0] >= a[0] ? 1 : -1, e = [b[0] + d * w, b[1]];
    C([a, b, e], false, false); out.plochy.push(sipka(a, od(a, b), vp));
    T([Math.min(b[0], e[0]) + vp * 0.2, b[1] + vp * 0.2], p.t, 0, 'vlavo');
  } else if (p.typ === 'text') T(B[0], p.t, (p.u || 0) * D, 'vlavo');
  else if (p.typ === 'vyska') {
    const q = B[0], h = vp * 0.9, t = textVysky(p.v || 0), w = sirka(t, vp) + vp * 0.3;
    out.plochy.push([q, [q[0] + h * 0.6, q[1] + h], [q[0], q[1] + h]]); C([q, [q[0] - h * 0.6, q[1] + h], [q[0] + w, q[1] + h]], false, false);      // polovica trojuholníka vyplnená
    T([q[0], q[1] + h + vp * 0.2], t, 0, 'vlavo');
  }
  return out;
}
// šrafa (22. 12. používateľ: „viac typov šrafovaní… aj stavebné“): vzor sa vytvorí v osiach vzoru (pootočených o uhol), čiarky sa orežú obrysom;
// plná = vyplnená plocha. Čiary šrafy sú vždy plné (typ čiary sa nepoužíva). Priveľa kúskov → len obrys (nič sa nezasekne).
function srafa(p, out) {
  const B = p.body; if (p.vzor === 'plna') { out.plochy.push(B); return; }
  const r = Math.max(1, p.roz || 100), a = (p.uhol == null ? 0 : p.uhol) * D, c = Math.cos(a), sn = Math.sin(a);
  const doVzoru = q => [q[0] * c + q[1] * sn, -q[0] * sn + q[1] * c], zVzoru = q => [q[0] * c - q[1] * sn, q[0] * sn + q[1] * c];
  const Bv = B.map(doVzoru), X = Bv.map(q => q[0]), Y = Bv.map(q => q[1]), box = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
  const kusy = (GEN[p.vzor] || GEN.sikma)(box, r, Bv); if (!kusy) { out.ciary.push({B, zav: true, vzor: false}); return; }
  for (const L of kusy) for (const U of orez(L, Bv)) out.ciary.push({B: U.map(zVzoru), zav: false, vzor: false});
}
const vnutri = (q, B) => { let v = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) { const [x1, y1] = B[i], [x2, y2] = B[j]; if ((y1 > q[1]) !== (y2 > q[1]) && q[0] < (x2 - x1) * (q[1] - y1) / (y2 - y1) + x1) v = !v; } return v; };
// lomená čiara orezaná obrysom (párne-nepárne): kúsky vnútri
function orez(L, B) {
  const out = []; let cur = null;
  for (let i = 0; i + 1 < L.length; i++) {
    const P = L[i], Q = L[i + 1], T = [0, 1];
    for (let j = 0; j < B.length; j++) { const R = B[j], S = B[(j + 1) % B.length], e = od(Q, P), f = od(S, R), d = e[0] * f[1] - e[1] * f[0]; if (Math.abs(d) < 1e-12) continue;
      const g = od(R, P), t = (g[0] * f[1] - g[1] * f[0]) / d, u = (g[0] * e[1] - g[1] * e[0]) / d; if (t > 0 && t < 1 && u >= 0 && u <= 1) T.push(t); }
    T.sort((x, y) => x - y);
    for (let k = 0; k + 1 < T.length; k++) { const A = pl(P, od(Q, P), T[k]), Z = pl(P, od(Q, P), T[k + 1]);
      if (vnutri(pl(A, od(Z, A), 0.5), B)) { if (cur && Math.hypot(...od(cur[cur.length - 1], A)) < 1e-6) cur.push(Z); else { cur = [A, Z]; out.push(cur); } } else cur = null; }
  }
  return out;
}
// generátory vzorov v osiach vzoru: box [x0, y0, x1, y1], r = rozostup (mierka); vracajú lomené čiary (null = priveľa)
const rady = (box, krok, f) => { const n = (box[3] - box[1]) / krok; if (n > MAX_CIAR) return null; const L = []; for (let y = Math.floor(box[1] / krok) * krok, i = 0; y <= box[3] + krok; y += krok, i++) L.push(...f(y, i)); return L; };
const priamky = (box, r, u) => { const v = jednotky(u), w = kol(v), c = [[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]], s = c.map(q => sk(q, w)), t = c.map(q => sk(q, v)), lo = Math.min(...s), hi = Math.max(...s), t0 = Math.min(...t) - r, t1 = Math.max(...t) + r;
  if ((hi - lo) / r > MAX_CIAR) return null; const L = []; for (let k = Math.ceil(lo / r) * r; k <= hi; k += r) L.push([pl([w[0] * k, w[1] * k], v, t0), pl([w[0] * k, w[1] * k], v, t1)]); return L; };
const jednotky = u => [Math.cos(u * D), Math.sin(u * D)];
const body = (box, krok, f, posun = 0.5) => { if ((box[2] - box[0]) * (box[3] - box[1]) / (krok * krok) > MAX_CIAR) return null; const L = [];
  for (let y = Math.floor(box[1] / krok) * krok, i = 0; y <= box[3]; y += krok, i++) for (let x = Math.floor(box[0] / krok) * krok + (i % 2) * krok * posun; x <= box[2]; x += krok) L.push(...f([x, y], i)); return L; };
const nahoda = q => { const v = Math.sin(q[0] * 12.9898 + q[1] * 78.233) * 43758.5453; return v - Math.floor(v); };      // pevná „náhoda“ podľa miesta (vzor sa nehýbe)
const kruh = (q, rr, n = 8) => Array.from({length: n + 1}, (_, i) => [q[0] + Math.cos(i / n * 2 * Math.PI) * rr, q[1] + Math.sin(i / n * 2 * Math.PI) * rr]);
const bodka = (q, d) => [[q[0] - d, q[1]], [q[0] + d, q[1]]];
const GEN = {
  sikma: (b, r) => priamky(b, r, 45),
  kriz: (b, r) => { const A = priamky(b, r, 45), C = priamky(b, r, 135); return A && C && A.concat(C); },
  zvisla: (b, r) => priamky(b, r, 0),
  murivo: (b, r) => rady(b, r * 0.65, (y, i) => [[[b[0] - r, y], [b[2] + r, y]], ...Array.from({length: Math.ceil((b[2] - b[0]) / (r * 2)) + 2}, (_, j) => { const x = Math.floor(b[0] / (r * 2)) * r * 2 + j * r * 2 + (i % 2) * r; return [[x, y], [x, y + r * 0.65]]; })]),
  beton: (b, r) => body(b, r * 0.7, q => { const z = nahoda(q), s = r * (0.1 + 0.08 * z); return z < 0.45 ? [bodka(q, r * 0.03)] : z < 0.75 ? [kruh(q, s, 3)] : [bodka(pl(q, [r * 0.2, r * 0.1]), r * 0.03), bodka(pl(q, [-r * 0.15, r * 0.2]), r * 0.03)]; }),
  zelezobeton: (b, r) => { const A = priamky(b, r, 45), P = GEN.beton(b, r * 1.3); return A && P && A.concat(P); },
  drevo: (b, r) => rady(b, r * 0.5, y => [Array.from({length: Math.ceil((b[2] - b[0]) / (r * 0.25)) + 3}, (_, j) => { const x = b[0] - r * 0.25 + j * r * 0.25; return [x, y + Math.sin(x / r * 2.1 + y / r * 0.7) * r * 0.12]; })]),
  izolacia: (b, r) => rady(b, r, y => [Array.from({length: Math.ceil((b[2] - b[0]) / (r * 0.5)) + 3}, (_, j) => [b[0] - r * 0.5 + j * r * 0.5, y + (j % 2 ? r * 0.45 : -r * 0.45)])]),
  zemina: (b, r) => body(b, r, q => [0, 1, 2].map(k => [pl(q, [k * r * 0.12, 0]), pl(q, [k * r * 0.12 + r * 0.25, r * 0.25])])),
  strk: (b, r) => body(b, r * 0.6, q => [kruh(pl(q, [(nahoda(q) - 0.5) * r * 0.2, 0]), r * (0.1 + 0.08 * nahoda([q[1], q[0]])), 7)]),
  piesok: (b, r) => body(b, r * 0.45, q => [bodka(pl(q, [(nahoda(q) - 0.5) * r * 0.15, (nahoda([q[1], q[0]]) - 0.5) * r * 0.15]), r * 0.025)]),
  ocel: (b, r) => { const A = priamky(b, r * 0.5, 45), C = priamky(b, r * 0.5, 45); return A && C && A.concat(C.map(L => L.map(q => pl(q, [r * 0.06, -r * 0.06])))); },
};
