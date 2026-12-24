// Vlastné kusy drevenej steny: priečnik, diagonála (zapustená doska, plná vzpera, oceľová páska) a voľný kus – pridávajú sa do rámu, ktorý vznikol z pravidiel (ram.js), a rám sa im prispôsobí. Kedy a kde sa diagonály dávajú: DREVODOM.md.
//   stena.k [{id: 'k1', d, v? (šírka v rovine steny), t? (hrúbka kolmo na stenu; chýba = celá hrúbka rámu), str? ('von' | 'dnu' = pri líci, inak v strede), …}] – s od bodu a, z od spodku steny (mm)
//     d 'pr' priečnik: s (miesto v poli), z (os) – vždy od stojky po stojku, aj keď sa stojky posunú
//     d 'di' diagonála: dr 'doska' (zárez v každom dreve, cez ktoré ide) | 'vzpera' (stojky v ceste sa okolo nej prerušia; cez: 'stojky' = stojky idú celé a vzpera je po kusoch; dve vzpery v krížení sú preplátované na polovicu hrúbky, kriz: 'prerus' = neskoršia sa o skoršiu preruší) | 'paska' (na líci, len na ťah), a, b [s, z]; z = 'd' (na prahu) | 'h' (pod vrchom) | číslo (rovný koniec)
//     d 'ku' voľný kus: a, b [s, z] – leží tam, kde je nakreslený, rám sa nemení (m: 'stojka' = krátky stĺpik)
//     d 'vo' vodorovný kus od a po b (rovnaké z = os; 'd' = leží na dolnom prahu, 'h' = je hneď pod horným), stojky v ceste sa prerušia: m 'prah' | 'vrch' | 'preklad' | 'parapet'
//   Koniec diagonály v stojke sa oprie o jej bližší bok (stojka sa mohla posunúť); koniec vzpery pri stojke, rozpere, parapete alebo preklade sa reže podľa nich, v spoločnom uzle dvoch vzpier na pokos (v polovici uhla), inde kolmo.
//   Vodorovné kusy sa rátajú prvé. Vzpera sa ráta pred priečnikmi (priečnik ide od stojky po stojku a vzpera ho rozdelí), zapustená doska po nich (zárez majú aj ony).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka pridajKusy(r, {k, typ, L0, L1, v, von, otvory}) → rám r (ram.js) s kusmi navyše {vlastny: id, k0, k1, rozmer, zarezy?: [{B, k0, k1, pas}] (vybraté z líca), ocel?} a chybami {k: id, t, info?}, hlbkaKusu(x, typ, von) → [k0, k1],
//   DRUHY_DIAGONAL, druhKusu(drevo), predvolene(d, dr, typ) → {v, t, str?}, uholOsi(a, b) → °, DOBRY_UHOL, MEDZNY_UHOL, platneKusy(K), pridajKus(w, kus) → id, zmenKus(w, id, fn), zmazVlastny(w, id), posunKusy(w, f), castiPasu(Q, pas) → [pod pásom, v ňom, nad ním], navrchuVKrizeni(drevo, poradie, odK0) → poradie kreslenia preplátovaných vzpier, polia(x, z, v) → [[s0, s1]…] (medzery medzi stojkami vo výške z), medziPrahmi(kusy, {zp, zv}, s) → [z0, z1] (voľná výška v mieste s aj po vlastných prahoch na sebe), obalKusu(B) → {s0, s1, z0, z1}. Kde diagonály dať, navrhne stuzenieSteny.js.
import {orez, plocha, skalar, odcitaj, jednotkovy, dlzka, prienik} from './rovina.js';

export const DRUHY_DIAGONAL = [['doska', 'Doska', 'zapustená do stĺpikov pri líci steny'], ['vzpera', 'Vzpera', 'na hrúbku rámu, stĺpiky sa okolo nej prerušia'], ['paska', 'Páska', 'oceľová na líci, drží len ťah – vždy do kríža']];
export const druhKusu = d => d.meno === 'doska' || d.meno === 'vzpera' || d.meno === 'paska' ? 'diagonala' : d.meno;      // druh kusu rámu na výber a filter
export const DOBRY_UHOL = [45, 60];      // ° od vodorovnej – najlepšie drží
export const MEDZNY_UHOL = [35, 65];      // ° mimo ktorých už diagonála nedrží dobre
const E = 0.3, DOTYK = 5, MIN_KUS = 40, MIN_PLOCHA = 200, ZASAH = 20, PORADIE = {vo: -1, vzpera: 0, pr: 1, doska: 2, paska: 2, ku: 3}, poradie = k => PORADIE[k.dr || k.d], zvisly = x => x.meno === 'stojka' || x.meno === 'vlozka', LEZATE = new Set(['preklad', 'nadpriecka', 'parapet', 'prah', 'vrch']);      // mm, mm²
export const predvolene = (d, dr, typ) => d === 'vo' ? {v: {prah: typ.prah, vrch: typ.vrch, preklad: typ.pr, parapet: typ.pa}[dr], t: null} : d === 'di' ? {doska: {v: 120, t: 25, str: 'von'}, vzpera: {v: typ.b, t: null}, paska: {v: 40, t: 2, str: 'von'}}[dr] : {v: typ.b, t: null};
export const uholOsi = (a, b) => Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) * 180 / Math.PI;
export const hlbkaKusu = (x, {h}, von) => x.k0 != null ? [x.k0, x.k1] : !x.sirka ? [-h / 2, h / 2] : x.strana === 2 ? [-x.sirka / 2, x.sirka / 2] : (x.strana === 0) === (von > 0) ? [h / 2 - x.sirka, h / 2].map(k => k - (x.odLica || 0)) : [-h / 2, x.sirka - h / 2].map(k => k + (x.odLica || 0));

// medzi dolnými a hornými prahmi v mieste s: vlastné prahy ležia na sebe, voľné miesto začína až nad posledným
export function medziPrahmi(K, {zp, zv}, s) {
  const P = K.filter(q => q.vlastny && (q.meno === 'prah' || q.meno === 'vrch')).map(q => ({meno: q.meno, ...obalKusu(q.B)})).filter(q => s >= q.s0 - E && s <= q.s1 + E), od = (meno, z, kraj, dalej) => { for (;;) { const q = P.find(x => x.meno === meno && Math.abs(x[kraj] - z) < 1); if (!q) return z; z = q[dalej]; } };
  return [od('prah', zp, 'z0', 'z1'), od('vrch', zv, 'z1', 'z0')];
}
// dve vzpery preplátované v krížení: od líca k0 je navrchu skoršia, od líca k1 neskoršia → o koľko je kus i v kreslení vyššie (výkres, pohľad na stenu)
export const navrchuVKrizeni = (d, i, odK0) => d.zarezy ? (odK0 ? -i : i) : 0;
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
  const koniec = (P, Q) => { const s = P[0], x = stojky().find(q => s > q.s0 + E && s < q.s1 - E); return [x ? (Q[0] > s ? x.s1 : x.s0) : s, typeof P[1] === 'number' ? P[1] : medziPrahmi(D, r, s)[P[1] === 'd' ? 0 : 1]]; };
  const rovno = (k, A, B, e, a = true, b = true) => Q => { if (a && typeof k.a[1] === 'number') Q = orez(Q, -e[0], -e[1], skalar(e, A)); if (b && typeof k.b[1] === 'number') Q = orez(Q, e[0], e[1], -skalar(e, B)); return Q; };
  // miesta rozpier pred vzperami: vzpera sa o ne môže oprieť, hoci sa kreslia až po nej
  const rozpery = K.filter(q => q.d === 'pr').map(q => { const pol = (q.v || predvolene('pr', null, typ).v) / 2, [l, p, z] = medzera(q, pol, [-h / 2, h / 2]); return {s0: l, s1: p, z0: z - pol, z1: z + pol}; });
  for (const k of [...K].sort((a, b) => poradie(a) - poradie(b))) {
    const z = predvolene(k.d, k.dr || k.m, typ), sir = k.v || z.v, t = k.t || z.t || h, H = k.dr === 'paska' ? hlbka(t, k.str || z.str).map(q => q + ((k.str || z.str) === 'von' === (von > 0) ? t : -t)) : hlbka(t, k.str || z.str);
    if (k.d === 'vo') { vodorovny(k, sir, H); continue; } if (k.d === 'pr') { priecnik(k, sir, H); continue; } const A = koniec(k.a, k.b), B = koniec(k.b, k.a); if (dlzka(odcitaj(B, A)) < 2 * MIN_KUS) { zle(k, 'pridaný kus je príliš krátky'); continue; } const P = pasOsi(A, B, sir), rez = rovno(k, A, B, P.e);
    if (k.d === 'ku') { const S = P.v(rez(obd(L0, zp, L1, zv))); if (!velke(S)) { zle(k, 'pridaný kus je mimo steny'); continue; } if (D.some(x => jeV(x, H) && velke(prienik(x.B, S)))) zle(k, 'pridaný kus zasahuje do iného dreva steny'); daj(k, k.m || 'kus', S, H, P.e, sir); continue; }
    const uhol = uholOsi(A, B), nacelu = k.a[1] + k.b[1] === 'dh' || k.a[1] + k.b[1] === 'hd'; if (nacelu && (uhol < MEDZNY_UHOL[0] || uhol > MEDZNY_UHOL[1])) zle(k, 'diagonála má sklon ' + Math.round(uhol) + '°, najlepšie drží pri 45 až 60°', true);
    if (k.dr === 'vzpera') { vzpera(k, A, B, P, sir, H); continue; }
    const S = P.v(rez(obd(L0, 0, L1, v))); if (!velke(S)) { zle(k, 'diagonála je mimo steny'); continue; } if (cezOtvor(S)) zle(k, 'diagonála ide cez okno alebo dvere');
    if (k.dr === 'doska') D = D.map(x => { if (x.ocel || !jeV(x, H)) return x; const Z = prienik(x.B, S); return Z.length > 2 && Math.abs(plocha(Z)) > 20 ? {...x, zarezy: (x.zarezy || []).concat([{B: Z, k0: H[0], k1: H[1], pas: P.pas}])} : x; });
    daj(k, k.dr, S, H, P.e, sir, k.dr === 'paska' ? {ocel: true} : {});
  }
  return {...r, kusy: D, chyby};

  function vzpera(k, A, B, P, sir, H) {
    const lo = Math.min(A[0], B[0]), hi = Math.max(A[0], B[0]), dole = Math.min(A[1], B[1]), hore = Math.max(A[1], B[1]), T = stojky(), vedla = T.filter(x => x.z1 > dole + DOTYK && x.z0 < hore - DOTYK), R = D.filter(x => LEZATE.has(x.meno) && jeV(x, H)).concat(rozpery).filter(x => x.s0 < hi - DOTYK && x.s1 > lo + DOTYK);
    const l = Math.max(L0, ...vedla.filter(x => x.s1 <= lo + DOTYK).map(x => x.s1)), p = Math.min(L1, ...vedla.filter(x => x.s0 >= hi - DOTYK).map(x => x.s0)), d = Math.max(zp, ...R.filter(x => x.z1 <= dole + DOTYK).map(x => x.z1)), h1 = Math.min(zv, ...R.filter(x => x.z0 >= hore - DOTYK).map(x => x.z0));
    const uzly = [[A, B], [B, A]].flatMap(([N, M]) => susedne(k, N, H).map(O => { const [e, f] = [M, O].map(q => jednotkovy(odcitaj(q, N))), n = odcitaj(e, f); return {N, n}; })), opreny = ([s, z]) => s <= l + DOTYK || s >= p - DOTYK || z <= d + DOTYK || z >= h1 - DOTYK || uzly.some(u => dlzka(odcitaj(u.N, [s, z])) < DOTYK);
    const S = uzly.reduce((Q, {N, n}) => orez(Q, -n[0], -n[1], skalar(n, N)), P.v(rovno(k, A, B, P.e, !opreny(A), !opreny(B))(obd(l, d, p, h1)))); if (!velke(S)) return zle(k, 'diagonála je mimo steny');
    if (cezOtvor(S) || D.some(x => LEZATE.has(x.meno) && jeV(x, H) && velke(prienik(x.B, S)))) zle(k, 'diagonála ide cez okno alebo dvere');
    // kríženie s predošlými vzperami: preplátované (každá má výrez na polovicu hrúbky), alebo sa táto preruší; v spoločnom uzle sa už len dotýkajú
    const cez = pasy.filter(q => cezSeba(q.H, H) && velke(prienik(q.S, S)) && !uzly.some(u => q.konce.some(N => dlzka(odcitaj(N, u.N)) < DOTYK))), prerus = q => k.kriz === 'prerus' || q.k.kriz === 'prerus', plat = cez.filter(q => !prerus(q)).map(q => ({q, stred: (Math.max(q.H[0], H[0]) + Math.min(q.H[1], H[1])) / 2}));
    let casti = cez.filter(prerus).reduce((C, q) => C.flatMap(c => [q.P.pod(c), q.P.nad(c)]), [S]); const cesta = T.filter(x => { const Q = jeV(x, H) ? prienik(x.B, S) : []; return Q.length > 2 && Math.abs(plocha(Q)) > ZASAH; });
    if (k.cez === 'stojky') casti = cesta.reduce((C, x) => C.flatMap(c => [orez(c, 1, 0, -x.s0), orez(c, -1, 0, x.s1)]), casti);
    else D = D.flatMap(x => !cesta.includes(x) ? [x] : [P.pod(x.B), P.nad(x.B)].filter(c => velke(c) && obalKusu(c).z1 - obalKusu(c).z0 >= MIN_KUS).map(c => { const m = obalKusu(c); return {...x, ...m, B: c, rozmer: rozmer(x.s1 - x.s0, x.sirka || h, m.z1 - m.z0)}; }));
    const vyrez = (B, Q, k0, k1, pas) => { const Z = prienik(B, Q); return velke(Z) ? [{B: Z, k0, k1, pas}] : []; }; for (const {q, stred} of plat) D = D.map(x => { const z = x.vlastny === q.k.id ? vyrez(x.B, S, stred, x.k1, P.pas) : []; return z.length ? {...x, zarezy: (x.zarezy || []).concat(z)} : x; });
    casti = casti.filter(velke); for (const c of casti) { const zarezy = plat.flatMap(({q, stred}) => vyrez(c, q.S, H[0], stred, q.P.pas)); daj(k, 'vzpera', c, H, P.e, sir, zarezy.length ? {zarezy} : {}); } if (casti.length) pasy.push({k, P, H, S, konce: [A, B]});
  }
  // prah, preklad alebo priečka ide v celku, stojky pod ňou a nad ňou sa prerušia
  function vodorovny(k, sir, H) {
    const z = k.a[1] === 'd' ? zp + sir / 2 : k.a[1] === 'h' ? zv - sir / 2 : k.a[1], [z0, z1] = [z - sir / 2, z + sir / 2], [s0, s1] = [k.a[0], k.b[0]].sort((a, b) => a - b), S = obd(Math.max(L0, s0), z0, Math.min(L1, s1), z1); if (s1 <= L0 || s0 >= L1 || !velke(S)) return zle(k, 'pridaný kus je mimo steny');
    if (cezOtvor(S)) zle(k, 'pridaný kus ide cez okno alebo dvere'); const v = x => { const Q = jeV(x, H) ? prienik(x.B, S) : []; return Q.length > 2 && Math.abs(plocha(Q)) > ZASAH; }; if (D.some(x => !zvisly(x) && v(x))) zle(k, 'pridaný kus zasahuje do iného dreva steny');
    D = D.flatMap(x => !zvisly(x) || !v(x) ? [x] : [orez(x.B, 0, 1, -z0), orez(x.B, 0, -1, z1)].filter(c => velke(c) && obalKusu(c).z1 - obalKusu(c).z0 >= MIN_KUS).map(c => { const m = obalKusu(c); return {...x, ...m, B: c, rozmer: rozmer(x.s1 - x.s0, x.sirka || h, m.z1 - m.z0)}; })); daj(k, k.m, S, H, [1, 0], sir);
  }
  // druhé konce vzpier, ktoré sa so vzperou k stretnú v bode N
  function susedne(k, N, H) { return K.filter(q => q !== k && q.d === 'di' && q.dr === 'vzpera' && cezSeba(hlbka(q.t || h, q.str), H)).flatMap(q => { const A = koniec(q.a, q.b), B = koniec(q.b, q.a); return [[A, B], [B, A]].filter(([M]) => dlzka(odcitaj(M, N)) < DOTYK).map(q2 => q2[1]); }); }
  // svetlá medzera, v ktorej priečnik je: od stojky po stojku vo výške jeho pásu; miesto v stojke sa posunie vedľa nej
  function medzera(k, pol, H) {
    const z = Math.max(zp + pol, Math.min(zv - pol, k.z)), V = D.filter(x => x.meno !== 'vzpera' && !x.ocel && x.meno !== 'doska' && jeV(x, H)).map(x => orez(orez(x.B, 0, 1, -(z + pol)), 0, -1, z - pol)).filter(velke).map(obalKusu); let {s} = k; for (let v0, zn = 1; (v0 = V.find(q => s > q.s0 - E && s < q.s1 + E)) && s > L0;) { if (zn > 0 && v0.s1 + 1 >= L1) zn = -1; s = zn > 0 ? v0.s1 + 1 : v0.s0 - 1; }      // viac stojok vedľa seba: až za poslednú z nich
    return [Math.max(L0, ...V.filter(q => q.s1 <= s).map(q => q.s1)), Math.min(L1, ...V.filter(q => q.s0 >= s).map(q => q.s0)), z];
  }
  function priecnik(k, sir, H) {
    const [l, p, z] = medzera(k, sir / 2, H); if (p - l < MIN_KUS) return zle(k, 'na rozperu nie je miesto'); const B = obd(l, z - sir / 2, p, z + sir / 2); if (cezOtvor(B)) return zle(k, 'rozpera je v okne alebo dverách');
    const casti = pasy.filter(q => cezSeba(q.H, H) && velke(prienik(q.S, B))).reduce((C, q) => C.flatMap(c => [q.P.pod(c), q.P.nad(c)]), [B]).filter(c => velke(c) && obalKusu(c).s1 - obalKusu(c).s0 >= MIN_KUS); for (const c of casti) daj(k, 'priecnik', c, H, [1, 0], sir);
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
  if (x.d === 'pr') return cislo(x.s, -1e5, 1e6) && cislo(x.z, 0, 1e5) ? [{...o, s: x.s, z: x.z}] : []; const a = bod(x.a), b = bod(x.b); if (!a || !b || x.d !== 'ku' && !(x.d === 'vo' && ['prah', 'vrch', 'preklad', 'parapet'].includes(x.m)) && !(x.d === 'di' && DRUHY_DIAGONAL.some(q => q[0] === x.dr))) return []; return [{...o, ...(x.d === 'di' ? {dr: x.dr} : x.d === 'vo' || x.m === 'stojka' ? {m: x.m} : {}), a, b, ...(x.cez === 'stojky' ? {cez: 'stojky'} : {}), ...(x.kriz === 'prerus' ? {kriz: 'prerus'} : {})}]; });

// medzery medzi zvislými kusmi vo výške z (okná a dvere vynechá) – kam patria priečniky
export function polia(x, z, v) {
  const [L0, L1] = x.tvar.S, z0 = x.tvar.z0 + z - v / 2, z1 = z0 + v, P = [...x.dreva.filter(d => !d.ocel && d.meno !== 'priecnik' && d.meno !== 'doska').map(d => orez(orez(d.B, 0, 1, -z1), 0, -1, z0)).filter(velke).map(obalKusu).map(q => [q.s0, q.s1]), ...(x.p.otvory || []).filter(o => o.p < z + v / 2 && o.p + o.h > z - v / 2).map(o => [o.s, o.s + o.w])].sort((a, b) => a[0] - b[0]), out = []; let s = L0;
  for (const [a, b] of P) { if (a - s >= MIN_KUS) out.push([s, a]); s = Math.max(s, b); } if (L1 - s >= MIN_KUS) out.push([s, L1]); return out;
}
