// Strešné roviny zo strechy (mm). Strecha = obrys (vonkajší líc stien), aj tvar L / T (21. 12. používateľ) + pri každej hrane sklon alebo štít.
// Rovina hrany i stúpa od hrany dovnútra: z = z0 + vzdialenosť dovnútra · tg(uhol). Presah: obrys sa posunie von o presah, roviny pokračujú.
// Tvar strechy z rovín skladá kostra.js: hrebene, nárožia a úžľabia vzniknú samy pri akomkoľvek obryse. Plochy sú vypuklé kusy (jedna rovina môže mať viac kusov – spoločný obrys ich spojí); každý nesie svoju rovinu rov = [a, b, c] (z = a·x + b·y + c).
// Výška strany hrana.z (mm, nepovinná) = o koľko je jej rovina nad ostatnými (iná výška odkvapu); prístavok zo samých štítov je pod pokračujúcou rovinou susednej strany.
// Hrana: d = 'sklon' | 'stit' | 'polvalba' (rovina len po výšku pv nad odkvapom, vyššie štít); predvolene valba (všetky hrany sklon).
// Vlastník: tento súbor; zvonka obrysStrechy(body) (poradie proti smeru hodín), plochyStrechy(strecha, z0) → {plochy:[{hrana, body:[[x,y,z]…], rov}], obrys, skratene?} alebo {chyba};
//   plochy ako časti: idPlochy, jePlocha, rozlozPlochu, idyPloch, zmazPlochy; uprat(strecha, povodneBody?) = zbytočné body obrysu preč.
import {odcitaj, jednotkovy, kolmy, plus, skalar, plocha, vektorovy, priesecnik} from './rovina.js';
import {kostra} from './kostra.js';
import {pamat} from './pamat.js';

const EPS = 0.5;      // mm
export const POLVALBA = 1000;      // predvolená výška polvalby nad odkvapom (mm)

// presah strany i: vlastný (hrana.p), inak spoločný (strecha.presah) – 22. 12. používateľ: „presahy rôzne na každej strane, aj kde je štít“
export const presahHrany = (s, i) => s.hrany[i] && Number.isFinite(s.hrany[i].p) ? s.hrany[i].p : s.presah;
export const nastavPresah = (s, v, i = null) => { if (i == null) { s.presah = v; s.hrany.forEach(h => { delete h.p; }); } else if (s.hrany[i]) s.hrany[i].p = v; };      // i = null: všetky strany rovnako

// obrys s presahom: strany v poradí; dve strany na jednej priamke s rôznym presahom oddelí kolmý schodík (pomocná strana bez sklonu, index od n; pridá sa do E). O[j] = začiatok strany poradie[j]
function obrysPresahu(E, presahy) {
  const n = E.length, pres = presahy.slice(), vsetky = E.slice(), poradie = []; for (let i = 0; i < n; i++) { const e = E[i], f = E[(i + 1) % n], v = pres[(i + 1) % n] - pres[i]; poradie.push(i);
    if (Math.abs(vektorovy(e.u, f.u)) < 1e-6 && Math.abs(v) > EPS) { const u = v > 0 ? [-e.dnu[0], -e.dnu[1]] : e.dnu.slice(); poradie.push(vsetky.length); pres.push(0); vsetky.push({P: f.P, u, dnu: kolmy(u)}); } }
  const posun = i => plus(vsetky[i].P, vsetky[i].dnu, -pres[i]), O = poradie.map((i, j) => { const h = poradie[(j - 1 + poradie.length) % poradie.length]; return priesecnik(posun(h), vsetky[h].u, posun(i), vsetky[i].u) || posun(i); });
  return {pres, poradie, O, vsetky, platny: !krizi(O) && poradie.every((i, j) => skalar(odcitaj(O[(j + 1) % O.length], O[j]), vsetky[i].u) > -EPS)};
}
// presahy proti sebe v úzkej medzere (nika, štrbina medzi krídlami) sa stretnú v jej strede – inak by obrys strechy išiel cez seba
function odkvapy(E, presahy) {
  const p = presahy.slice(), koniec = i => E[(i + 1) % E.length].P; let skratene = false;
  E.forEach((e, i) => E.forEach((f, j) => { if (j <= i || skalar(e.dnu, f.dnu) > -0.9) return; const g = -skalar(odcitaj(f.P, e.P), e.dnu), [a, b] = [f.P, koniec(j)].map(q => skalar(odcitaj(q, e.P), e.u)).sort((m, n) => m - n), L = skalar(odcitaj(koniec(i), e.P), e.u);
    if (g <= 0 || b <= 0 || a >= L || g >= p[i] + p[j]) return; const k = Math.max(0, g / 2 - 1); p[i] = Math.min(p[i], k); p[j] = Math.min(p[j], k); skratene = true; }));
  let x = obrysPresahu(E, p); for (let i = 1; i < 9 && !x.platny; i++) { x = obrysPresahu(E, p.map(v => v / 2 ** i)); skratene = true; }
  x.skratene = skratene;
  E.push(...x.vsetky.slice(E.length)); return x;
}

// tvar strechy sa počíta raz, kým sa nezmení jej obrys, strany, presah alebo výška (pýtajú sa naň podklady väzieb, kresba, prichytenie aj kontroly); výsledok je spoločný – nemeniť
const tvarRaz = pamat(300);
export const plochyStrechy = (s, z0) => tvarRaz(JSON.stringify([s.body, s.hrany, s.presah, z0]), () => tvarStrechy(s, z0));
function tvarStrechy(s, z0) {
  if (!s.body || s.body.length < 3) return {chyba: 'Strecha potrebuje aspoň 3 body obrysu.'};
  if (plocha(s.body) <= 0 || krizi(s.body)) return {chyba: 'Obrys strechy sa nesmie krížiť.'};
  const B = s.body, H = s.hrany, n = B.length;      // hrana i spája B[i] → B[i+1]; obrys je vždy proti smeru hodín (obrysStrechy)
  const E = B.map((P, i) => { const u = jednotkovy(odcitaj(B[(i + 1) % n], P)); return {P, u, dnu: kolmy(u)}; });      // pri CCW smeruje kolmica dovnútra
  const {pres, poradie, O, skratene} = odkvapy(E, E.map((_, i) => presahHrany(s, i)));
  const sklon = i => H[i] && (H[i].d === 'sklon' || H[i].d === 'polvalba') && H[i].u > 0 && H[i].u < 90;
  if (!E.some((_, i) => sklon(i))) return {chyba: 'Aspoň jedna hrana strechy musí mať sklon.'};
  // výška roviny i v bode: z0 + výška strany + skalar(p − P_i, dnu_i) · tg_i = a·x + b·y + c
  const zS = i => z0 + ((H[i] || {}).z || 0), tg = i => Math.tan(H[i].u * Math.PI / 180), rov = E.map((e, i) => { if (!sklon(i)) return null; const t = tg(i); return [e.dnu[0] * t, e.dnu[1] * t, zS(i) - skalar(e.P, e.dnu) * t]; });
  const vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2], kon = i => H[i] && H[i].d === 'polvalba' ? zS(i) + (H[i].pv > 0 ? H[i].pv : POLVALBA) : Infinity;      // polvalba: rovina len po túto výšku, vyššie štít
  // strany na jednej čiare s rovnakým sklonom = jedna rovina
  const rovnaka = (i, j) => sklon(j) && kon(i) === kon(j) && rov[i].every((v, k) => Math.abs(v - rov[j][k]) < (k < 2 ? 1e-9 : EPS)), kan = i => rov.findIndex((_, j) => rovnaka(i, j));
  const plochy = kostra(poradie.map((i, j) => { const e = E[i], s = sklon(i); return {id: s ? kan(i) : null, P: O[j], u: e.u, n: e.dnu, t: s ? tg(i) : null, z: s ? zS(i) - pres[i] * tg(i) : -Infinity, k: s ? kon(i) : -Infinity}; }))
    .filter(k => hrube(k.B)).map(({id, B}) => ({hrana: id, rov: rov[id], body: B.map(p => [p[0], p[1], vyska(rov[id], p)])}));
  return {plochy, obrys: O.slice(1).concat([O[0]]), ...(skratene ? {skratene} : {})};      // obrys[i] = koniec hrany i; skratene = presahy sa stretli v úzkej medzere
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
// kus tenší ako 1 mm je len zvyšok po zaokrúhlení obrysu
const hrube = P => P.length >= 3 && 2 * Math.abs(plocha(P)) / Math.max(...P.map((p, i) => Math.hypot(P[(i + 1) % P.length][0] - p[0], P[(i + 1) % P.length][1] - p[1]))) >= 1;
// zbytočné body obrysu: pri nakreslení, otvorení projektu aj po každej úprave (22. 12. používateľ: „tie body by mali zmiznúť, lebo je to v jednej línii“ – pri kreslení cez rohy viacerých stien ostávali)
const NA_PRIAMKE = 2;      // mm od spojnice susedov
// bod, ktorý leží na priamke medzi susedmi (alebo na susednom bode) a obe jeho hrany majú rovnaké nastavenie, odpadne
// (21. 12. používateľ: „posunul som ju a teraz mám navyše body, ktoré by nemuseli byť“)
const rovnakaHrana = (x, y) => x.d === y.d && (x.d === 'stit' || x.u === y.u) && (x.d !== 'polvalba' || (x.pv || 0) === (y.pv || 0)) && x.p === y.p && (x.z || 0) === (y.z || 0);
// (len body pri tom, čo sa práve posunulo – ručne pridaný bod na rovnej hrane inde ostane)
export function uprat(s, povodne = null) {
  const pohnuty = B => !povodne || !povodne.some(Q => Q[0] === B[0] && Q[1] === B[1]);
  for (let zmena = true; zmena && s.body.length > 3;) { zmena = false; const n = s.body.length;
    for (let i = 0; i < n; i++) { if (![(i - 1 + n) % n, i, (i + 1) % n].some(j => pohnuty(s.body[j]))) continue; const A = s.body[(i - 1 + n) % n], B = s.body[i], C = s.body[(i + 1) % n], h = (i - 1 + n) % n;
      const u = odcitaj(B, A), v = odcitaj(C, B), lu = Math.hypot(...u), lv = Math.hypot(...v);
      const navyse = lu < 1 || lv < 1 || (Math.abs(u[0] * v[1] - u[1] * v[0]) / Math.hypot(C[0] - A[0], C[1] - A[1]) < NA_PRIAMKE && u[0] * v[0] + u[1] * v[1] > 0);
      if (navyse && rovnakaHrana(s.hrany[h], s.hrany[i])) { s.body.splice(i, 1); s.hrany.splice(i, 1); zmena = true; break; } } }
}
