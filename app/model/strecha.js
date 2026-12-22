// Strešné roviny zo strechy (mm). Strecha = obrys (vonkajší líc stien), aj tvar L / T (21. 12. používateľ) + pri každej hrane sklon alebo štít.
// Rovina hrany i stúpa od hrany dovnútra: z = z0 + vzdialenosť dovnútra · tg(uhol). Presah: obrys sa posunie von o presah, roviny pokračujú.
// Vypuklá strecha = najnižšia z rovín (valba, sedlo, pult vzniknú samy). Nevypuklá sa rozloží na krídla: pri každom vnútornom rohu sa
// predĺžia jeho hrany cez obrys (krídlo = časť na vnútornej strane predĺženej hrany); strecha = najvyššie z krídel (úžľabia vzniknú samy).
// Plochy sú vypuklé kúsky (jedna rovina môže mať viac kúskov – spoločný obrys ich spojí); každý nesie svoju rovinu rov = [a, b, c] (z = a·x + b·y + c).
// Hrana: d = 'sklon' | 'stit' | 'polvalba' (rovina len po výšku pv nad odkvapom, vyššie štít); predvolene valba (všetky hrany sklon).
// Vlastník: tento súbor; zvonka obrysStrechy(body) (poradie proti smeru hodín), plochyStrechy(strecha, z0) → {plochy:[{hrana, body:[[x,y,z]…], rov}], obrys} alebo {chyba};
//   plochy ako časti: idPlochy, jePlocha, rozlozPlochu, idyPloch, zmazPlochy; uprat(strecha, povodneBody?) = zbytočné body obrysu preč; hranyRovin(plochy) → [[[x, y, z], [x, y, z]]…] (odkvap, hrebeň, nárožia, úžľabia).
import {odcitaj, jednotkovy, kolmy, plus, skalar, plocha, vektorovy, priesecnik, orez} from './rovina.js';
import {obrys} from './obrys.js';

const EPS = 0.5, ROVNO = 1e-3, MAX_KRIDEL = 32;      // ROVNO: rozdiel výšok, pod ktorým sú dve roviny „rovnako vysoko“ (malý, inak vzniknú prúžky cez hrany)
export const POLVALBA = 1000;      // predvolená výška polvalby nad odkvapom (mm)

// presah strany i: vlastný (hrana.p), inak spoločný (strecha.presah) – 22. 12. používateľ: „presahy rôzne na každej strane, aj kde je štít“
export const presahHrany = (s, i) => s.hrany[i] && Number.isFinite(s.hrany[i].p) ? s.hrany[i].p : s.presah;
export const nastavPresah = (s, v, i = null) => { if (i == null) { s.presah = v; s.hrany.forEach(h => { delete h.p; }); } else if (s.hrany[i]) s.hrany[i].p = v; };      // i = null: všetky strany rovnako

export function plochyStrechy(s, z0) {
  if (!s.body || s.body.length < 3) return {chyba: 'Strecha potrebuje aspoň 3 body obrysu.'};
  if (plocha(s.body) <= 0 || krizi(s.body)) return {chyba: 'Obrys strechy sa nesmie krížiť.'};
  const B = s.body, H = s.hrany, n = B.length;      // hrana i spája B[i] → B[i+1]; obrys je vždy proti smeru hodín (obrysStrechy)
  const E = B.map((P, i) => { const u = jednotkovy(odcitaj(B[(i + 1) % n], P)); return {P, u, dnu: kolmy(u)}; });      // pri CCW smeruje kolmica dovnútra
  // hrany obrysu s presahom v poradí; dve strany na jednej priamke s rôznym presahom oddelí kolmý schodík (pomocná hrana bez sklonu, index od n)
  const pres = E.map((_, i) => presahHrany(s, i)), poradie = []; for (let i = 0; i < n; i++) { const e = E[i], f = E[(i + 1) % n], v = pres[(i + 1) % n] - pres[i]; poradie.push(i);
    if (Math.abs(vektorovy(e.u, f.u)) < 1e-6 && Math.abs(v) > EPS) { const u = v > 0 ? [-e.dnu[0], -e.dnu[1]] : e.dnu.slice(); poradie.push(E.length); pres.push(0); E.push({P: f.P, u, dnu: kolmy(u)}); } }
  const posun = i => plus(E[i].P, E[i].dnu, -pres[i]), O = poradie.map((i, j) => { const h = poradie[(j - 1 + poradie.length) % poradie.length]; return priesecnik(posun(h), E[h].u, posun(i), E[i].u) || posun(i); });      // O[j] = začiatok hrany poradie[j]
  const sklon = i => H[i] && (H[i].d === 'sklon' || H[i].d === 'polvalba') && H[i].u > 0 && H[i].u < 90;
  const zPol = E.map((_, i) => sklon(i) && H[i].d === 'polvalba' ? z0 + (H[i].pv > 0 ? H[i].pv : POLVALBA) : Infinity);      // polvalba: rovina len po túto výšku, vyššie štít
  if (!E.some((_, i) => sklon(i))) return {chyba: 'Aspoň jedna hrana strechy musí mať sklon.'};
  // výška roviny i v bode: z0 + skalar(p − P_i, dnu_i) · tg_i = a·x + b·y + c
  const rov = E.map((e, i) => { const t = Math.tan((H[i] || {}).u * Math.PI / 180); return [e.dnu[0] * t, e.dnu[1] * t, z0 - skalar(e.P, e.dnu) * t]; });
  const vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];
  // hrany na jednej čiare s rovnakým sklonom = jedna rovina (inak by sa plochy zdvojili)
  const rovnaka = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9 && Math.abs(a[2] - b[2]) < EPS, kan = rov.map((r, i) => sklon(i) ? rov.findIndex((q, j) => sklon(j) && rovnaka(q, r)) : i);
  const kridla = rozloz(O, poradie, E, pres).map(K => Object.assign(K, {roviny: [...new Set(K.ids.map(i => kan[i]))]}));
  // plochy krídla: kde je rovina hrany najnižšia z rovín krídla
  // (rovina polvalby platí len pod svojou výškou – nad ňou ju ostatné roviny nevidia)
  const ok = P => P.length >= 3 && plocha(P) > 1, pod = (r, Q, c) => orez(Q, r[0], r[1], r[2] - c);      // časť Q, kde r ≤ c
  const plochyKridla = K => K.roviny.filter(sklon).flatMap(i => { let kusy = zPol[i] < Infinity ? [pod(rov[i], K.B, zPol[i])] : [K.B];
    for (const j of K.roviny) { if (j === i || !sklon(j)) continue; const d = [rov[i][0] - rov[j][0], rov[i][1] - rov[j][1], rov[i][2] - rov[j][2]];
      kusy = kusy.filter(ok).flatMap(Q => { const nizsia = orez(Q, d[0], d[1], d[2]);
        return zPol[j] < Infinity ? [nizsia, orez(orez(Q, -d[0], -d[1], -d[2]), -rov[j][0], -rov[j][1], zPol[j] - rov[j][2])] : [nizsia]; }); }      // j nad polvalbou sa neráta
    return kusy.filter(ok).map(P => ({hrana: i, P})); });
  const F = kridla.map(plochyKridla), plochy = [];
  // strecha = najvyššie krídlo: z plochy sa odrežú miesta, kde je iné krídlo vyššie (pri rovnosti vyhrá skoršie krídlo)
  F.forEach((Fi, i) => Fi.forEach(f => { let kusy = [f.P];
    F.forEach((Fk, k) => { if (k === i) return; for (const g of Fk) { if (g.hrana === f.hrana && k < i) { kusy = rozdiel(kusy, g.P); continue; }
      const d = [rov[g.hrana][0] - rov[f.hrana][0], rov[g.hrana][1] - rov[f.hrana][1], rov[g.hrana][2] - rov[f.hrana][2]], R = orez(g.P, -d[0], -d[1], -d[2] + (k < i ? -ROVNO : ROVNO));      // tam, kde je g vyššie (skoršie krídlo aj pri rovnosti)
      if (R.length >= 3 && plocha(R) > 1) kusy = rozdiel(kusy, R); } });
    for (const P of kusy.map(zjednodus).filter(hrube)) plochy.push({hrana: f.hrana, rov: rov[f.hrana], body: P.map(p => [p[0], p[1], vyska(rov[f.hrana], p)])}); }));
  return {plochy, obrys: O.slice(1).concat([O[0]])};      // obrys[i] = koniec hrany i
}

// hrany strešných rovín (kúsky jednej roviny spolu, každá hrana raz) s výškou v koncoch
export function hranyRovin(plochy) {
  const G = new Map(), out = new Map(); for (const f of plochy) (G.get(f.hrana) || G.set(f.hrana, []).get(f.hrana)).push(f);
  for (const F of G.values()) obrys(F.map(f => f.body.map(p => [p[0], p[1]]))).forEach((o, i) => o.hrany.forEach(H => { const [a, b, c] = F[i].rov, V = H.map(q => [Math.round(q[0]), Math.round(q[1]), a * q[0] + b * q[1] + c]); out.set(V.map(q => q[0] + ',' + q[1]).sort().join(), V); }));
  return [...out.values()];
}

// plocha strechy ako samostatne vyberateľná časť (21. 12. používateľ: „kliknem na plochu a bude tam výber“): id = strecha:p<hrana>
const ODDEL = ':p';
export const idPlochy = (s, i) => s.id + ODDEL + i;
export const jePlocha = id => typeof id === 'string' && id.includes(ODDEL);
export const rozlozPlochu = id => { const [strecha, i] = id.split(ODDEL); return {strecha, i: +i || 0}; };
export const idyPloch = s => (s.hrany || []).map((x, i) => x.d !== 'stit' ? idPlochy(s, i) : null).filter(Boolean);
// zmazanie plochy = jej hrana sa zmení na štít (posledná šikmá plocha ostane)
export function zmazPlochy(prvky, ids) {
  for (const id of ids) { if (!jePlocha(id)) continue; const {strecha, i} = rozlozPlochu(id), s = prvky.find(p => p.id === strecha);
    if (s && s.hrany[i] && s.hrany.filter(x => x.d !== 'stit').length > 1) s.hrany[i].d = 'stit'; }
}

// nakreslený obrys v poradí proti smeru hodín (hrany sa číslujú v tomto poradí)
export const obrysStrechy = body => plocha(body) < 0 ? [...body].reverse() : body;

// obrys sa nesmie krížiť (nesusedné hrany sa nepretínajú)
function krizi(B) {
  const n = B.length, x = (p1, p2, q1, q2) => { const d1 = vektorovy(odcitaj(q2, q1), odcitaj(p1, q1)), d2 = vektorovy(odcitaj(q2, q1), odcitaj(p2, q1)), d3 = vektorovy(odcitaj(p2, p1), odcitaj(q1, p1)), d4 = vektorovy(odcitaj(p2, p1), odcitaj(q2, p1)); return d1 * d2 < 0 && d3 * d4 < 0; };
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (x(B[i], B[(i + 1) % n], B[j], B[(j + 1) % n])) return true; }
  return false;
}
// orezanie polrovinou (ľavá strana čiary hrany c = dnu) so zachovaním, na ktorej hrane obrysu leží každý úsek; ids[t] = hrana úseku P[t] → P[t+1]
function orezHranou(P, ids, A, u, c) {
  const f = p => -vektorovy(u, odcitaj(p, A)), out = [], oi = [];
  for (let t = 0; t < P.length; t++) { const a = P[t], b = P[(t + 1) % P.length], fa = f(a), fb = f(b);
    const X = () => { const k = fa / (fa - fb); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
    if (fa <= EPS) { if (fb <= EPS) { out.push(a); oi.push(ids[t]); } else if (fa >= -EPS) { out.push(a); oi.push(c); }      // bod na rezovej čiare – ďalej po nej
      else { out.push(a, X()); oi.push(ids[t], c); } }      // von z polroviny – ďalej po rezovej čiare
    else if (fb < -EPS) { out.push(X()); oi.push(ids[t]); } }
  return {P: out, ids: oi};
}
// rozloženie na vypuklé krídla (predĺžením hrán pri vnútorných rohoch); každé krídlo {B, ids} s hranami na čiarach hrán obrysu
function rozloz(P, ids, E, pres) {
  const out = [], videne = new Set(), kluc = Q => Q.map(p => Math.round(p[0]) + ',' + Math.round(p[1])).sort().join(';');
  const rob = (P, ids, hlbka) => {
    const k = kluc(P); if (videne.has(k) || out.length >= MAX_KRIDEL) return; videne.add(k);
    const n = P.length, R = P.map((p, t) => vektorovy(odcitaj(p, P[(t - 1 + n) % n]), odcitaj(P[(t + 1) % n], p)) < -1e-6 ? t : -1).filter(t => t >= 0);      // vnútorné rohy
    if (!R.length || hlbka > 6) { if (plocha(P) > 1 && !out.some(K => obsahuje(K.B, P))) { for (let q = out.length - 1; q >= 0; q--) if (obsahuje(P, out[q].B)) out.splice(q, 1); out.push({B: P, ids}); } return; }
    for (const r of R) for (const c of [ids[(r - 1 + n) % n], ids[r]]) { const e = E[c], A = plus(e.P, e.dnu, -pres[c]), Q = orezHranou(P, ids, A, e.u, c);      // každý vnútorný roh, obe jeho hrany
      if (Q.P.length >= 3 && plocha(Q.P) > 1 && plocha(Q.P) < plocha(P) - 1) rob(Q.P, Q.ids, hlbka + 1); }
  };
  rob(P, ids, 0);
  return out;
}
// bez bodov v priamke (menej ako EPS od spojnice susedov) a bez prúžkov tenších ako 1 mm (zvyšky orezávania – inak by schovali hranu)
function zjednodus(P) { let Q = P, zmena = true;
  while (zmena && Q.length > 3) { zmena = false; for (let i = 0; i < Q.length; i++) { const a = Q[(i - 1 + Q.length) % Q.length], b = Q[i], c = Q[(i + 1) % Q.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]);
      if (L < EPS || Math.abs(vektorovy(odcitaj(c, a), odcitaj(b, a))) / L < EPS) { Q = Q.filter((_, k) => k !== i); zmena = true; break; } } }
  return Q; }
const hrube = P => P.length >= 3 && 2 * Math.abs(plocha(P)) / Math.max(...P.map((p, i) => Math.hypot(P[(i + 1) % P.length][0] - p[0], P[(i + 1) % P.length][1] - p[1]))) >= 1;
const vnutriVyp = (B, p) => B.every((a, i) => vektorovy(odcitaj(B[(i + 1) % B.length], a), odcitaj(p, a)) >= -EPS);
const obsahuje = (A, B) => B.every(p => vnutriVyp(A, p));
// rozdiel: vypuklé kúsky mínus vypuklé R → vypuklé kúsky
function rozdiel(kusy, R) {
  const out = [];
  for (let P of kusy) { for (let i = 0; i < R.length && P.length >= 3; i++) { const a = R[i], b = R[(i + 1) % R.length], u = odcitaj(b, a), c = -vektorovy(u, a);
      const von = orez(P, -u[1], u[0], c), nP = orez(P, u[1], -u[0], -c);      // von = vpravo od hrany R (mimo R), nP = vnútri
      if (von.length >= 3 && plocha(von) > 1) out.push(von); P = nP; } }
  return out;
}
// zbytočné body obrysu: pri nakreslení, otvorení projektu aj po každej úprave (22. 12. používateľ: „tie body by mali zmiznúť, lebo je to v jednej línii“ – pri kreslení cez rohy viacerých stien ostávali)
const NA_PRIAMKE = 2;      // mm od spojnice susedov
// bod, ktorý leží na priamke medzi susedmi (alebo na susednom bode) a obe jeho hrany majú rovnaké nastavenie, odpadne
// (21. 12. používateľ: „posunul som ju a teraz mám navyše body, ktoré by nemuseli byť“)
const rovnakaHrana = (x, y) => x.d === y.d && (x.d === 'stit' || x.u === y.u) && (x.d !== 'polvalba' || (x.pv || 0) === (y.pv || 0)) && x.p === y.p;
// (len body pri tom, čo sa práve posunulo – ručne pridaný bod na rovnej hrane inde ostane)
export function uprat(s, povodne = null) {
  const pohnuty = B => !povodne || !povodne.some(Q => Q[0] === B[0] && Q[1] === B[1]);
  for (let zmena = true; zmena && s.body.length > 3;) { zmena = false; const n = s.body.length;
    for (let i = 0; i < n; i++) { if (![(i - 1 + n) % n, i, (i + 1) % n].some(j => pohnuty(s.body[j]))) continue; const A = s.body[(i - 1 + n) % n], B = s.body[i], C = s.body[(i + 1) % n], h = (i - 1 + n) % n;
      const u = odcitaj(B, A), v = odcitaj(C, B), lu = Math.hypot(...u), lv = Math.hypot(...v);
      const navyse = lu < 1 || lv < 1 || (Math.abs(u[0] * v[1] - u[1] * v[0]) / Math.hypot(C[0] - A[0], C[1] - A[1]) < NA_PRIAMKE && u[0] * v[0] + u[1] * v[1] > 0);
      if (navyse && rovnakaHrana(s.hrany[h], s.hrany[i])) { s.body.splice(i, 1); s.hrany.splice(i, 1); zmena = true; break; } } }
}
