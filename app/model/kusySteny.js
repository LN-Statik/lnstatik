// Vlastné kusy drevenej steny: priečnik, diagonála (zapustená doska, plná vzpera, oceľová páska) a voľný kus – pridávajú sa do rámu, ktorý vznikol z pravidiel (ram.js), a rám sa im prispôsobí. Kedy a kde sa diagonály dávajú: DREVODOM.md.
//   stena.k [{id: 'k1', d, v? (šírka v rovine steny), t? (hrúbka kolmo na stenu; chýba = celá hrúbka rámu), str? ('von' | 'dnu' = pri líci, inak v strede), …}] – s od bodu a, z od spodku steny (mm)
//     d 'pr' priečnik: s (miesto v poli), z (os) – vždy od stojky po stojku, aj keď sa stojky posunú
//     d 'di' diagonála: dr 'doska' (zárez v každom dreve, cez ktoré ide) | 'vzpera' (stojky v ceste sa okolo nej prerušia; cez: 'stojky' = stojky idú celé a vzpera je po kusoch) | 'paska' (na líci, len na ťah), a, b [s, z]; z = 'd' (na prahu) | 'h' (pod vrchom) | číslo (rovný koniec)
//     d 'ku' voľný kus: a, b [s, z] – leží tam, kde je nakreslený, rám sa nemení
//   Koniec diagonály v stojke sa oprie o jej bližší bok (stojka sa mohla posunúť). Vzpera sa ráta pred priečnikmi (priečnik sa o ňu skráti šikmo), zapustená doska po nich (zárez majú aj ony).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka pridajKusy(r, {k, typ, L0, L1, v, von, otvory}) → rám r (ram.js) s kusmi navyše {vlastny: id, k0, k1, rozmer, zarezy?: [{B, k0, k1, pas}] (vybraté z líca), ocel?} a chybami {k: id, t, info?}, hlbkaKusu(x, typ, von) → [k0, k1],
//   DRUHY_DIAGONAL, druhKusu(drevo), predvolene(d, dr, typ) → {v, t, str?}, uholOsi(a, b) → °, DOBRY_UHOL, MEDZNY_UHOL, platneKusy(K), pridajKus(w, kus) → id, zmenKus(w, id, fn), zmazVlastny(w, id), posunKusy(w, f), castiPasu(Q, pas) → [pod pásom, v ňom, nad ním], polia(x, z, v) → [[s0, s1]…] (medzery medzi stojkami vo výške z), obalKusu(B) → {s0, s1, z0, z1}. Kde diagonály dať, navrhne stuzenieSteny.js.
import {orez, plocha, skalar, odcitaj, jednotkovy, dlzka, prienik} from './rovina.js';

export const DRUHY_DIAGONAL = [['doska', 'Doska', 'zapustená do stĺpikov pri líci steny'], ['vzpera', 'Vzpera', 'na hrúbku rámu, stĺpiky sa okolo nej prerušia'], ['paska', 'Páska', 'oceľová na líci, drží len ťah – vždy do kríža']];
export const druhKusu = d => d.meno === 'doska' || d.meno === 'vzpera' || d.meno === 'paska' ? 'diagonala' : d.meno;      // druh kusu rámu na výber a filter
export const DOBRY_UHOL = [45, 60];      // ° od vodorovnej – najlepšie drží
export const MEDZNY_UHOL = [35, 65];      // ° mimo ktorých už diagonála nedrží dobre
const E = 0.3, DOTYK = 5, MIN_KUS = 40, MIN_PLOCHA = 200, PORADIE = {vzpera: 0, pr: 1, doska: 2, paska: 2, ku: 3}, poradie = k => PORADIE[k.dr || k.d];      // mm, mm²
export const predvolene = (d, dr, typ) => d === 'di' ? {doska: {v: 120, t: 25, str: 'von'}, vzpera: {v: typ.b, t: null}, paska: {v: 40, t: 2, str: 'von'}}[dr] : {v: typ.b, t: null};
export const uholOsi = (a, b) => Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) * 180 / Math.PI;
export const hlbkaKusu = (x, {h}, von) => x.k0 != null ? [x.k0, x.k1] : !x.sirka ? [-h / 2, h / 2] : x.strana === 2 ? [-x.sirka / 2, x.sirka / 2] : (x.strana === 0) === (von > 0) ? [h / 2 - x.sirka, h / 2] : [-h / 2, x.sirka - h / 2];

export const obalKusu = B => { const S = B.map(q => q[0]), Z = B.map(q => q[1]); return {s0: Math.min(...S), s1: Math.max(...S), z0: Math.min(...Z), z1: Math.max(...Z)}; };
const obd = (s0, z0, s1, z1) => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], velke = B => B.length > 2 && Math.abs(plocha(B)) > MIN_PLOCHA, cezSeba = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > E;
// pás šírky v okolo osi A → B: to, čo z mnohouholníka leží v ňom, pod ním a nad ním
//   pas = {m (kolmica na os), od, po}: v páse je bod, pre ktorý od ≤ m · bod ≤ po
export const castiPasu = (Q, {m, od, po}) => [orez(Q, m[0], m[1], -od), orez(orez(Q, m[0], m[1], -po), -m[0], -m[1], od), orez(Q, -m[0], -m[1], po)];
function pasOsi(A, B, v) { const e = jednotkovy(odcitaj(B, A)), m = [-e[1], e[0]], c = skalar(m, A), pas = {m, od: c - v / 2, po: c + v / 2}; return {e, pas, pod: Q => castiPasu(Q, pas)[0], v: Q => castiPasu(Q, pas)[1], nad: Q => castiPasu(Q, pas)[2], strana: P => skalar(m, P) - c}; }
const poDlzke = (Q, e) => { const L = Q.map(q => skalar(q, e)); return Math.max(...L) - Math.min(...L); }, rozmer = (a, b, L) => ({a: Math.round(Math.min(a, b) * 10) / 10, b: Math.round(Math.max(a, b) * 10) / 10, L: Math.round(L)});

export function pridajKusy(r, {k: K, typ, L0, L1, v, von, otvory = []}) {
  if (!K || !K.length || !r.kusy.length) return r; let D = r.kusy.slice(); const chyby = r.chyby.slice(), {zp, zv} = r, h = typ.h, O = (otvory || []).map(o => obd(o.s, o.p, o.s + o.w, o.p + o.h)), pasy = [], zle = (k, t, info) => chyby.push({k: k.id, t, ...(info ? {info} : {})});
  const hlbka = (t, str) => { if (!str || t >= h) return [-t / 2, t / 2]; return (str === 'von') === (von > 0) ? [h / 2 - t, h / 2] : [-h / 2, t - h / 2]; }, jeV = (x, H) => cezSeba(hlbkaKusu(x, typ, von), H), stojky = () => D.filter(x => x.meno === 'stojka');
  const daj = (k, meno, B, H, e, sirka, navyse = {}) => D.push({k: k.id, vlastny: k.id, meno, ...obalKusu(B), B, k0: H[0], k1: H[1], rozmer: rozmer(sirka, H[1] - H[0], poDlzke(B, e)), ...navyse}), cezOtvor = B => O.some(o => velke(prienik(B, o)));
  // koniec osi: na prahu, pod vrchom alebo v zadanej výške; vnútri stojky sa posunie na jej bok bližší druhému koncu
  const koniec = (P, Q) => { const s = P[0], x = stojky().find(q => s > q.s0 + E && s < q.s1 - E); return [x ? (Q[0] > s ? x.s1 : x.s0) : s, P[1] === 'd' ? zp : P[1] === 'h' ? zv : P[1]]; };
  const rovno = (k, A, B, e) => Q => { if (typeof k.a[1] === 'number') Q = orez(Q, -e[0], -e[1], skalar(e, A)); if (typeof k.b[1] === 'number') Q = orez(Q, e[0], e[1], -skalar(e, B)); return Q; };
  for (const k of [...K].sort((a, b) => poradie(a) - poradie(b))) {
    const z = predvolene(k.d, k.dr, typ), sir = k.v || z.v, t = k.t || z.t || h, H = k.dr === 'paska' ? hlbka(t, k.str || z.str).map(q => q + ((k.str || z.str) === 'von' === (von > 0) ? t : -t)) : hlbka(t, k.str || z.str);
    if (k.d === 'pr') { priecnik(k, sir, H); continue; } const A = koniec(k.a, k.b), B = koniec(k.b, k.a); if (dlzka(odcitaj(B, A)) < 2 * MIN_KUS) { zle(k, 'pridaný kus je príliš krátky'); continue; } const P = pasOsi(A, B, sir), rez = rovno(k, A, B, P.e);
    if (k.d === 'ku') { const S = P.v(rez(obd(L0, zp, L1, zv))); if (!velke(S)) { zle(k, 'pridaný kus je mimo steny'); continue; } if (D.some(x => jeV(x, H) && velke(prienik(x.B, S)))) zle(k, 'pridaný kus zasahuje do iného dreva steny'); daj(k, 'kus', S, H, P.e, sir); continue; }
    const uhol = uholOsi(A, B); if (uhol < MEDZNY_UHOL[0] || uhol > MEDZNY_UHOL[1]) zle(k, 'diagonála má sklon ' + Math.round(uhol) + '°, najlepšie drží pri 45 až 60°', true);
    if (k.dr === 'vzpera') { vzpera(k, A, B, P, rez, sir, H); continue; }
    const S = P.v(rez(obd(L0, 0, L1, v))); if (!velke(S)) { zle(k, 'diagonála je mimo steny'); continue; } if (cezOtvor(S)) zle(k, 'diagonála ide cez okno alebo dvere');
    if (k.dr === 'doska') D = D.map(x => { if (x.ocel || !jeV(x, H)) return x; const Z = prienik(x.B, S); return Z.length > 2 && Math.abs(plocha(Z)) > 20 ? {...x, zarezy: (x.zarezy || []).concat([{B: Z, k0: H[0], k1: H[1], pas: P.pas}])} : x; });
    daj(k, k.dr, S, H, P.e, sir, k.dr === 'paska' ? {ocel: true} : {});
  }
  return {...r, kusy: D, chyby};

  function vzpera(k, A, B, P, rez, sir, H) {
    const lo = Math.min(A[0], B[0]), hi = Math.max(A[0], B[0]), T = stojky(), l = Math.max(L0, ...T.filter(x => x.s1 <= lo + DOTYK).map(x => x.s1)), p = Math.min(L1, ...T.filter(x => x.s0 >= hi - DOTYK).map(x => x.s0)), S = P.v(rez(obd(l, zp, p, zv))); if (!velke(S)) return zle(k, 'diagonála je mimo steny');
    if (cezOtvor(S) || D.some(x => (x.meno === 'preklad' || x.meno === 'parapet') && jeV(x, H) && velke(prienik(x.B, S)))) zle(k, 'diagonála ide cez okno alebo dvere');
    let casti = pasy.reduce((C, q) => cezSeba(q.H, H) ? C.flatMap(c => [q.P.pod(c), q.P.nad(c)]) : C, [S]); const cesta = T.filter(x => jeV(x, H) && velke(prienik(x.B, S)));      // kríženie s predošlou vzperou: táto sa o ňu preruší
    if (k.cez === 'stojky') casti = cesta.reduce((C, x) => C.flatMap(c => [orez(c, 1, 0, -x.s0), orez(c, -1, 0, x.s1)]), casti);
    else D = D.flatMap(x => !cesta.includes(x) ? [x] : [P.pod(x.B), P.nad(x.B)].filter(c => velke(c) && obalKusu(c).z1 - obalKusu(c).z0 >= MIN_KUS).map(c => { const m = obalKusu(c); return {...x, ...m, B: c, rozmer: rozmer(x.s1 - x.s0, h, m.z1 - m.z0)}; }));
    casti = casti.filter(velke); casti.forEach(c => daj(k, 'vzpera', c, H, P.e, sir)); if (casti.length) pasy.push({P, H});
  }
  function priecnik(k, sir, H) {
    const z = Math.max(zp + sir / 2, Math.min(zv - sir / 2, k.z)), pas = Q => orez(orez(Q, 0, 1, -(z + sir / 2)), 0, -1, z - sir / 2), V = D.filter(x => x.meno !== 'vzpera' && !x.ocel && x.meno !== 'doska' && jeV(x, H)).map(x => pas(x.B)).filter(velke).map(obalKusu); let {s} = k; const v0 = V.find(q => s > q.s0 - E && s < q.s1 + E); if (v0) s = v0.s1 + 1 < L1 ? v0.s1 + 1 : v0.s0 - 1;
    const l = Math.max(L0, ...V.filter(q => q.s1 <= s).map(q => q.s1)), p = Math.min(L1, ...V.filter(q => q.s0 >= s).map(q => q.s0)); if (p - l < MIN_KUS) return zle(k, 'na rozperu nie je miesto'); let B = obd(l, z - sir / 2, p, z + sir / 2); if (cezOtvor(B)) return zle(k, 'rozpera je v okne alebo dverách');
    for (const q of pasy) if (cezSeba(q.H, H) && velke(q.P.v(B))) { const C = q.P.strana([s, z]) > 0 ? q.P.nad(B) : q.P.pod(B); if (velke(C)) B = C; } daj(k, 'priecnik', B, H, [1, 0], sir);
  }
}

// ── úprava steny (vnútri stav.zmen alebo na kópii)
export function pridajKus(w, o) { const id = 'k' + (1 + (w.k || []).reduce((n, x) => Math.max(n, +x.id.slice(1) || 0), 0)); w.k = (w.k || []).concat([{id, ...o}]); return id; }
export function zmenKus(w, id, fn) { w.k = (w.k || []).map(x => { if (x.id !== id) return x; const n = JSON.parse(JSON.stringify(x)); fn(n); return n; }); }
export function zmazVlastny(w, id) { w.k = (w.k || []).filter(x => x.id !== id); if (!w.k.length) delete w.k; }
// zmena polohy po stene (iná dĺžka, obrátenie, rozdelenie, spojenie): f(s) → s
export function posunKusy(w, f) { if (w.k) w.k = w.k.map(x => x.d === 'pr' ? {...x, s: Math.round(f(x.s))} : {...x, a: [Math.round(f(x.a[0])), x.a[1]], b: [Math.round(f(x.b[0])), x.b[1]]}); }
const cislo = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, bod = q => Array.isArray(q) && q.length === 2 && cislo(q[0], -1e5, 1e6) && (q[1] === 'd' || q[1] === 'h' || cislo(q[1], -1e4, 1e5)) ? [q[0], q[1]] : null;
export const platneKusy = K => (Array.isArray(K) ? K : []).slice(0, 500).flatMap(x => {
  if (!x || !/^k\d{1,6}$/.test(x.id)) return []; const o = {id: x.id, d: x.d}; if (cislo(x.v, 10, 1000)) o.v = x.v; if (cislo(x.t, 1, 600)) o.t = x.t; if (x.str === 'von' || x.str === 'dnu') o.str = x.str;
  if (x.d === 'pr') return cislo(x.s, -1e5, 1e6) && cislo(x.z, 0, 1e5) ? [{...o, s: x.s, z: x.z}] : []; const a = bod(x.a), b = bod(x.b); if (!a || !b || x.d !== 'ku' && !(x.d === 'di' && DRUHY_DIAGONAL.some(q => q[0] === x.dr))) return []; return [{...o, ...(x.d === 'di' ? {dr: x.dr} : {}), a, b, ...(x.cez === 'stojky' ? {cez: 'stojky'} : {})}]; });

// medzery medzi zvislými kusmi vo výške z (okná a dvere vynechá) – kam patria priečniky
export function polia(x, z, v) {
  const [L0, L1] = x.tvar.S, z0 = x.tvar.z0 + z - v / 2, z1 = z0 + v, P = [...x.dreva.filter(d => !d.ocel && d.meno !== 'priecnik' && d.meno !== 'doska').map(d => orez(orez(d.B, 0, 1, -z1), 0, -1, z0)).filter(velke).map(obalKusu).map(q => [q.s0, q.s1]), ...(x.p.otvory || []).filter(o => o.p < z + v / 2 && o.p + o.h > z - v / 2).map(o => [o.s, o.s + o.w])].sort((a, b) => a[0] - b[0]), out = []; let s = L0;
  for (const [a, b] of P) { if (a - s >= MIN_KUS) out.push([s, a]); s = Math.max(s, b); } if (L1 - s >= MIN_KUS) out.push([s, L1]); return out;
}
