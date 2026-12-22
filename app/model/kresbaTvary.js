// Tvary kresby (22. 12. používateľ: „v 2D ešte chýbajú tieto prvky – Oblúk, Šrafa, Pomocná, Iné kóty, Popis, Text, Výš. kóta“).
// Každý prvok kresby má body (body[]) a z nich sa tu vypočíta, čo sa kreslí – rovnako pre 2D aj 3D:
//   ciary: [{B, zav, vzor}] (vzor = platí typ čiary; pomocné čiary kót sú vždy plné), plochy: [B] (vyplnené – šípky, trojuholník, plná šrafa),
//   texty: [{p, t, vp, u, zar}] (p = kotviaci bod, u = uhol textu v rad, zar = 'stred' | 'vlavo' – ukotvený dole).
// Prvky (okrem čiary a kruhu, tie sú v kresba.js):
//   obluk {body: [začiatok, bod na oblúku, koniec]}       srafa {body: obrys, vzor, roz (rozostup mm), uhol (°)}
//   pomocna {body: [a, b]} – nekonečná priamka            kota {body: [a, b, poloha], smer: 'h' | 'v' | 'z' (vodorovná, zvislá, zarovnaná)}
//   kotaU {body: [vrchol, rameno 1, rameno 2, poloha]}    kotaR {body: [stred, bod na obvode]}
//   popis {body: [šípka, koleno], t}   text {body: [bod], t, u (°)}   vyska {body: [bod], v (mm)}
// Vlastník: tento súbor; zvonka TVARY (typ → počet bodov; 0 = ľubovoľne), VZORY_SRAFY, tvar(p), kruhZ3(a, m, e), textVysky(v), sirkaTextu(t, vp).
const D = Math.PI / 180, POMOCNA_L = 500000, MAX_CIAR = 4000;      // pomocná priamka: ±500 m (na obrazovke „nekonečná“)
export const TVARY = {obluk: 3, srafa: 0, pomocna: 2, kota: 3, kotaU: 4, kotaR: 2, popis: 2, text: 1, vyska: 1};
export const VZORY_SRAFY = [['sikma', 'šikmá'], ['kriz', 'krížová'], ['zvisla', 'rovnobežná'], ['plna', 'plná']];

const pl = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], od = (a, b) => [a[0] - b[0], a[1] - b[1]], sk = (a, b) => a[0] * b[0] + a[1] * b[1];
const jedn = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }, kol = v => [-v[1], v[0]];
const mm = v => Math.round(v).toLocaleString('sk-SK');
export const sirkaTextu = (t, vp) => 0.62 * vp * Math.max(1, String(t).length);      // odhad šírky (na výber a umiestnenie)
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
const ciarka = (b, u, n, vp) => { const d = jedn(pl(u, n)); return {B: [pl(b, d, -vp * 0.45), pl(b, d, vp * 0.45)], zav: false, vzor: false}; };      // šikmá čiarka kóty (45°)

export function tvar(p) {
  const B = p.body, vp = p.vp || 150, out = {ciary: [], plochy: [], texty: []}, C = (b, zav = false, vzor = true) => out.ciary.push({B: b, zav, vzor});
  const T = (q, t, u = 0, zar = 'stred') => out.texty.push({p: q, t, vp, u, zar});
  if (p.typ === 'obluk') { const k = kruhZ3(...B); C(k ? oblukBody(k.s, k.r, k.a0, k.sw) : [B[0], B[2]]); }
  else if (p.typ === 'pomocna') { const u = jedn(od(B[1], B[0])); C([pl(B[0], u, -POMOCNA_L), pl(B[0], u, POMOCNA_L)]); }
  else if (p.typ === 'srafa') srafa(p, out);
  else if (p.typ === 'kota') {
    const u = p.smer === 'v' ? [0, 1] : p.smer === 'z' ? jedn(od(B[1], B[0])) : [1, 0], n = kol(u), c = sk(B[2], n);
    const A = pl(B[0], n, c - sk(B[0], n)), Bb = pl(B[1], n, c - sk(B[1], n)), pres = q => { const d = c - sk(q, n); return Math.abs(d) < 1e-9 ? 0 : Math.sign(d) * vp * 0.4; };
    for (const [q, Q] of [[B[0], A], [B[1], Bb]]) if (Math.hypot(...od(Q, q)) > 1e-6) C([q, pl(Q, n, pres(q))], false, false);      // vynášacie čiary (s malým presahom)
    C([pl(A, u, -vp * 0.4 * Math.sign(sk(od(Bb, A), u) || 1)), pl(Bb, u, vp * 0.4 * Math.sign(sk(od(Bb, A), u) || 1))], false, false);
    out.ciary.push(ciarka(A, u, n, vp), ciarka(Bb, u, n, vp));
    const ut = citatelny(u), m = pl(A, od(Bb, A), 0.5); T(pl(m, kol(ut), vp * 0.25), mm(Math.abs(sk(od(Bb, A), u))), Math.atan2(ut[1], ut[0]));
  } else if (p.typ === 'kotaU') {
    const [s, a, b, c] = B, r = Math.hypot(...od(c, s)) || 1, ua = Math.atan2(a[1] - s[1], a[0] - s[0]), ub = Math.atan2(b[1] - s[1], b[0] - s[0]), uc = Math.atan2(c[1] - s[1], c[0] - s[0]);
    const N = x => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), dab = N(ub - ua), dac = N(uc - ua), [a0, sw] = dac <= dab ? [ua, dab] : [ub, 2 * Math.PI - dab];      // oblúk na strane polohy
    const O = oblukBody(s, r, a0, sw); C(O, false, false);
    for (const q of [a, b]) { const u = jedn(od(q, s)), L = Math.hypot(...od(q, s)); if (L < r) C([q, pl(s, u, r + vp * 0.4)], false, false); }      // ramená predĺžené k oblúku
    out.plochy.push(sipka(O[0], od(O[0], O[1]), vp), sipka(O[O.length - 1], od(O[O.length - 1], O[O.length - 2]), vp));
    const am = a0 + sw / 2, um = [Math.cos(am), Math.sin(am)], ut = citatelny(kol(um));
    T(pl(s, um, r + vp * 0.25), (sw / D).toFixed(1).replace('.', ',') + '°', Math.atan2(ut[1], ut[0]));
  } else if (p.typ === 'kotaR') {
    const [s, o] = B, u = jedn(od(o, s)), r = Math.hypot(...od(o, s)), ut = citatelny(u);
    C([s, o], false, false); out.plochy.push(sipka(o, u, vp));
    T(pl(pl(s, u, r / 2), kol(ut), vp * 0.25), 'R ' + mm(r), Math.atan2(ut[1], ut[0]));
  } else if (p.typ === 'popis') {
    const [a, b] = B, w = sirkaTextu(p.t, vp) + vp * 0.4, d = b[0] >= a[0] ? 1 : -1, e = [b[0] + d * w, b[1]];
    C([a, b, e], false, false); out.plochy.push(sipka(a, od(a, b), vp));
    T([Math.min(b[0], e[0]) + vp * 0.2, b[1] + vp * 0.2], p.t, 0, 'vlavo');
  } else if (p.typ === 'text') T(B[0], p.t, (p.u || 0) * D, 'vlavo');
  else if (p.typ === 'vyska') {
    const q = B[0], h = vp * 0.9, t = textVysky(p.v || 0), w = sirkaTextu(t, vp) + vp * 0.3;
    out.plochy.push([q, [q[0] + h * 0.6, q[1] + h], [q[0], q[1] + h]]); C([q, [q[0] - h * 0.6, q[1] + h], [q[0] + w, q[1] + h]], false, false);      // polovica trojuholníka vyplnená
    T([q[0], q[1] + h + vp * 0.2], t, 0, 'vlavo');
  }
  return out;
}
// šrafa: rovnobežné čiary vo vnútri obrysu (párne-nepárne pravidlo); plná = vyplnená plocha
function srafa(p, out) {
  const B = p.body; if (p.vzor === 'plna') { out.plochy.push(B); return; }
  const roz = Math.max(1, p.roz || 100), u0 = (p.uhol == null ? 45 : p.uhol) * D, uhly = p.vzor === 'kriz' ? [u0, u0 + Math.PI / 2] : p.vzor === 'zvisla' ? [u0 + Math.PI / 4] : [u0];
  for (const a of uhly) {
    const u = [Math.cos(a), Math.sin(a)], n = kol(u), cs = B.map(q => sk(q, n)), lo = Math.min(...cs), hi = Math.max(...cs);
    if ((hi - lo) / roz > MAX_CIAR) { out.ciary.push({B, zav: true, vzor: false}); continue; }      // priveľa čiar → len obrys (nič sa nezasekne)
    for (let c = Math.ceil(lo / roz) * roz; c <= hi; c += roz) {
      const X = []; for (let i = 0; i < B.length; i++) { const P = B[i], Q = B[(i + 1) % B.length], dp = sk(P, n) - c, dq = sk(Q, n) - c; if ((dp < 0) !== (dq < 0)) { const t = dp / (dp - dq); X.push(sk(pl(P, od(Q, P), t), u)); } }
      X.sort((x, y) => x - y); for (let i = 0; i + 1 < X.length; i += 2) out.ciary.push({B: [pl([n[0] * c, n[1] * c], u, X[i]), pl([n[0] * c, n[1] * c], u, X[i + 1])], zav: false, vzor: true});
    }
  }
}
