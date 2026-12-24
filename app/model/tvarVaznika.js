// Tvar väzníka na čiare: zo strechy a stien pod ňou + z typu (vaznik.js). Horný pás leží na strešnej rovine a nikdy nad ňu nepretŕča, dolný leží na pomúrnici (na vyššej z krajných stien).
//   Uloženie určuje strecha (r.uloz, odkvap.js): 'sp' = dolný pás ide až po okraj presahu, 'hp' = dolný pás končí na obryse stien a presahuje len horný; na vysokej strane presahuje vždy horný.
//   Strecha bez uloženia (staršie projekty) = väzník len po nakreslenú čiaru.
// Tvar upravený v reze (22. 12. používateľ: „tvarovo si musím vedieť upraviť hocičo“) patrí typu:
//   hl, dl = lomy horného a dolného pásu [[f, d]…]: horný o d (mm) nižšie ako strecha, dolný o d vyššie ako uloženie · hpv, hpp, dpv, dpp = presah pásu vľavo / vpravo od obrysu stien (chýba = podľa uloženia) · hzv, hzp = o koľko ide horný pás ďalej za koncom, ktorý je vnútri strechy (na stene alebo na inom väzníku)
//   hk, dk = iná výška jedného kusu pásu [[od, do, výška]…] (platí pre úsek, ktorého stred je medzi od a do)
//   pruty = vlastná výplň (pruty.js). f = poloha 0…1 medzi obrysmi stien (typ.od === 'obrys'), aby zmena presahu nič neposunula; výplň bez tejto značky (staršie projekty) sa meria od koncov dolného pásu.
//   kr = krokva na páse: pod valbou je vodorovný pás nižšie o jej výšku (a o pokles roviny na boku), šikmé pásy idú cezeň až po bok nárožia · za = o koľko námetok (N) / nárožný väzník (PN) horným pásom presahuje za nosný väzník · reb = o koľko je celý horný pás pod strechou (štítový väzník pod rebríkom) · atv, atp = atika vľavo / vpravo: koncová zvislica až do tejto výšky od spodku · zs = koncová zvislica po strechu nad zníženým pásom · bzv, bzp = bez automatickej koncovej zvislice vľavo / vpravo (používateľ ju potiahol, je z nej prút výplne; zmazaná je v bez – zmazaneKusy.js) · del, pod = delenie na čiapku (ciapka.js)
// Kon = konce prvku: {ra, rb} úkosy v pôdoryse (°, ukosy.js), nosne = [začiatok, koniec] leží na boku iného väzníka (nejde ďalej po okraj strechy), vyskaNosnych = výška uloženia bez stien | null, {ciapka: {zc, pod}} = počíta sa vrchná časť nad výškou zc.
// Automatická výplň: uzly = lomy horného pásu + delenie úsekov najviac po typ.pole; uzol dolného pásu v strede medzi nimi, nad každou pomúrnicou v jej strede; cik-cak, jediný uzol = zvislica, vysoký koniec = koncová zvislica.
// Vlastník: tento súbor (čistý výpočet, bez statiky); zvonka tvarVaznika(P, u, L, typ, nad, opory) → tvar | {chyba}, zoznamPrutov(typ, tvar) → vlastná výplň, zaklad(tvar) → [s0, s1] pre f.
import {odcitaj, jednotkovy, kolmy, plus, orez, plocha, skalar, vektorovy} from './rovina.js';
import {obrysNaCiare, usekyStrechy, naCiare, poOkraj, EPS} from './podklad.js';
import {telesaPrutov, uzlyPrutov, naVnutornu} from './pruty.js';
import {vyskaV, posunuta, ciara, medzi, bezKratkych} from './pasy.js';
import {smerUhla, dlzkaUkosu, rovinaRezu, koncePodlaObrysu} from './ukosy.js';
import {pokles, podValbou, prvyZlom, zlom, hrebeneVrcholu, rovinaNad} from './nadvaznost.js';
import {predpona, POLOVICNE} from './druhy.js';
import {znizena, orezVyskou, dlhsiPas, obdlznikPasu, kratsiPas} from './podValbou.js';
import {podStrechou} from './podStrechou.js';
import {schody} from './schody.js';
import {patka, nadZarezom} from './patka.js';
import {klinyPasu, naHrane, klinUzla, cezKlin, zarezanyPas, NAJHLBSI} from './zarez.js';
import {vyplnNametku} from './vyplnNametku.js';
import {MALO_ZLOMOV} from './vyplnZlomov.js';
import {riadiSa, lomyPodhladu} from './podhlad.js';

const PRI_ZVISLICI = 250, MIN_SKLON = 10 * Math.PI / 180, KRATKY = 250, NA_NAROZI = 150, DALEKO = 1e5, DOTYK = 50, NAJKRATSI = 200, ZA_KONCOM = 60, PO_BOK = 6;      // mm: podpora (aj zlom) pri koncovej zvislici už diagonálu nepotrebuje; najmenší uhol prúta k hornému pásu; najkratší kus horného pásu; tak blízko osi nárožia je bok nárožného väzníka; menšia medzera medzi podperami = jedna podpora; najkratší pás so zadaným presahom; tak ďaleko za koncom sa zisťuje, či strecha pokračuje
const NAJPLOCHSI = Math.tan(15 * Math.PI / 180), PLOCHY = Math.tan(12 * Math.PI / 180);      // delenie vodorovného pásu dáva prúty aspoň 15° (plochejšie na skutočných väzníkoch nie sú); keď by z uzla v strede vyšiel prút pod 12°, posunie sa uzol k nižšej strane
// lomená čiara s lomami používateľa: body C, z(s, d) = výška lomu; lom na mieste existujúceho bodu ho nahradí
function sLomami(C, lomy, [f0, f1], z) {
  const V = C.map(p => p.slice()); for (const [f, d] of lomy || []) { let s = f0 + f * (f1 - f0); const od = V[0][0], po = V[V.length - 1][0]; if (s < od - 1 || s > po + 1) continue; s = Math.max(od, Math.min(po, s));
    const i = V.findIndex(p => Math.abs(p[0] - s) <= 1); if (i >= 0) V[i][1] = z(V[i][0], d); else V.push([s, z(s, d)]); V.sort((a, b) => a[0] - b[0]); }
  return V;
}

export function tvarVaznika(P, u, L, typ, nad, opory, kon = {}) {
  const {uloz} = nad.r, cia = kon.ciapka, presahuje = !cia && (uloz === 'sp' || uloz === 'hp'), {t: hr, hp, dp, di, pole} = typ, pol = POLOVICNE.has(predpona(typ.id));
  const smery = [kon.ra, kon.rb].map(f => f == null ? null : smerUhla(f)), uk = smery.map(v => v ? dlzkaUkosu(hr, u, v) : 0), {Lh, rezH, vrchol} = pol ? zaNosnym(P, u, L, typ, nad.plochy, uk[1], smery[1]) : {Lh: L + uk[1], rezH: null}, nosne = kon.nosne || [], vnutriA = smery[0] || nosne[0], vnutri = pol || smery[1] || nosne[1];
  let U = presahuje ? poOkraj(P, u, Lh, nad) : usekyStrechy(P, u, 0, Lh, nad.plochy); if (U && vnutri) U = U.map(x => [x[0], Math.min(x[1], Lh), x[2], x[3]]).filter(x => x[1] - x[0] > EPS); if (U && vnutriA) { U = U.map(x => [Math.max(x[0], -uk[0]), x[1], x[2], x[3]]).filter(x => x[1] - x[0] > EPS); }
  if (!U || !U.length) return {chyba: 'Nad väzníkom nie je strešná rovina.'};
  // horný pás ďalej za koncom, ktorý je vnútri strechy: hzv / hzp
  const vnutorny = [U[0][0] > -1, U[U.length - 1][1] < Lh + 1].map((v, i) => v && !cia && !pol && !!rovinaNad(nad.plochy, plus(P, u, i ? L + ZA_KONCOM : -ZA_KONCOM))), dalej = vnutorny.map((v, i) => v && [typ.hzv, typ.hzp][i] || 0); if (dalej[0] || dalej[1]) U = usekyStrechy(P, u, dalej[0] ? -dalej[0] : U[0][0], dalej[1] ? L + dalej[1] : U[U.length - 1][1], nad.plochy) || U;
  const odNuly = vnutriA || dalej[0], poL = vnutri || dalej[1];      // koniec väzníka je presne na nakreslenej čiare
  // konce na odkvape: úkos podľa hrany strechy (v rohu dva)
  const okr = koncePodlaObrysu(P, u, hr, U[0][0], U[U.length - 1][1], nad.obrys || []); U[0][0] = okr.od; U[U.length - 1][1] = okr.po;
  // uloženie: vrch krajných stien (pomúrnic) pod čiarou – vyšší z nich
  const zS = s => { const k = U.find(x => s <= x[1]) || U[U.length - 1]; return k[2] * s + k[3]; };
  const K0 = odNuly ? 0 : U[0][0], K1 = poL ? L : U[U.length - 1][1], O = opory.map(o => naCiare(P, u, K0, K1, o)).filter(Boolean), L0 = O.length && O.reduce((a, b) => b.s0 < a.s0 ? b : a), P0 = O.length && O.reduce((a, b) => b.s1 > a.s1 ? b : a);
  const stredy = O.slice().sort((a, b) => a.s0 - b.s0).reduce((K, o) => { const k = K[K.length - 1]; if (k && o.s0 - k[1] < DOTYK) k[1] = Math.max(k[1], o.s1); else K.push([o.s0, o.s1]); return K; }, []).map(k => (k[0] + k[1]) / 2);      // stredy podpier; pomúrnice dvoch stien v rohu sa dotýkajú = jedna podpora
  const sch = cia ? null : schody(O, typ), z0 = cia ? cia.zc + cia.pod : sch ? sch.z0 : O.length ? Math.max(L0.z, P0.z) : kon.vyskaNosnych != null ? kon.vyskaNosnych : nad.z, [zA, zB] = sch ? [sch.zA, sch.zB] : [z0, z0], naKonci = vlavo => cia ? cia.zc : vlavo ? zA : zB, obrys = cia ? null : obrysNaCiare(P, u, L, K0, K1, nad.r.body); if (obrys && poL) obrys[1] = Math.min(obrys[1], L); if (obrys && odNuly) obrys[0] = Math.max(obrys[0], 0);
  // konce: kde dolný pás končí na obryse stien, presahuje len horný
  const horny = (x, b, von, smer) => presahuje && obrys && Math.abs(b - von) > EPS && !(uloz === 'sp' && x[2] * smer > 1e-6) && zS(b) >= (smer > 0 ? zA : zB) + dp - 1;
  let p0 = horny(U[0], obrys && obrys[0], U[0][0], 1), p1 = horny(U[U.length - 1], obrys && obrys[1], U[U.length - 1][1], -1);
  // o koľko je horný pás v úseku nižšie ako strecha: pokles roviny na boku dreva a pod valbou miesto na krokvu
  U = U.map(x => { const m = (x[0] + x[1]) / 2, v = typ.kr > 0 && Math.abs(x[2]) < 0.1 ? podValbou(P, u, m, nad.plochy) : 0; return [...x, pokles(P, u, m, hr, nad.plochy) + (v ? typ.kr * Math.hypot(1, v) : 0) + (typ.reb || 0) * Math.hypot(1, x[2])]; });
  // len časť, kde je strecha nad uložením (tam sa väzník končí špicou)
  const celaStrecha = U[U.length - 1][1] - U[0][0];
  U = U.map(([a, b, k, q, o]) => { const q1 = q - o; if (Math.abs(k) > 1e-9) { const x = (naKonci(k > 0) - q1) / k; if (k > 0) { if (!p0) a = Math.max(a, x); } else if (!p1) b = Math.min(b, x); } else if (q1 <= naKonci(a + b < U[0][0] + U[U.length - 1][1])) b = a; return [a, b, k, q, o]; });
  { let naj = [], K = []; for (const x of U.concat([[0, 0]])) { if (x[1] - x[0] > EPS) { if (K.length && x[0] - K[K.length - 1][1] > EPS) K = []; K.push(x); if (!naj.length || K[K.length - 1][1] - K[0][0] > naj[naj.length - 1][1] - naj[0][0]) naj = K; } else K = []; } U = naj.slice(); }
  // vodorovný okraj, pod ktorý sa oba pásy nezmestia: väzník (aj čiapka nad delením) sa končí špicou až pod šikmou časťou vedľa neho
  const miesta = vlavo => x => Math.max(x[2] * x[0], x[2] * x[1]) + x[3] - x[4] - naKonci(vlavo) >= dp + hp, vodorovny = x => Math.abs(x[2]) < 1e-6, pata = x => (naKonci(x[2] > 0) - x[3] + x[4]) / x[2];
  { const i = U.findIndex(miesta(true)), od = U.length && U[0][0]; if (i > 0 && vodorovny(U[i - 1]) && U[i][2] > 1e-6) { U = U.slice(i); U[0] = [Math.max(od, Math.min(U[0][0], pata(U[0]))), ...U[0].slice(1)]; p0 = false; } }
  { const i = U.findLastIndex(miesta(false)), po = U.length && U[U.length - 1][1]; if (i >= 0 && i < U.length - 1 && vodorovny(U[i + 1]) && U[i][2] < -1e-6) { U = U.slice(0, i + 1); U[i] = [U[i][0], Math.min(po, Math.max(U[i][1], pata(U[i]))), ...U[i].slice(2)]; p1 = false; } }
  if (!U.length) return {chyba: 'Strecha je nižšie ako uloženie väzníka.'};
  if (!cia && !pol && U[U.length - 1][1] - U[0][0] < celaStrecha / 4) return {chyba: 'Medzi stenou a strechou nie je miesto na väzník.'};      // ostal by len kúsok pri jednej stene
  const okraj = [U[0][0], U[U.length - 1][1]], R = [[okraj[0], U[0][2] * okraj[0] + U[0][3]], ...U.map(x => [x[1], x[2] * x[1] + x[3]])], N = obrys || okraj;      // R = strešná rovina, N = základ polôh
  // koncová zvislica až po vrch: atika do zadanej výšky, alebo (zs) po strechu nad zníženým vodorovným pásom, keď sa väzník končí vnútri strechy
  const poStrechu = i => { const x = U[i ? U.length - 1 : 0], s = okraj[i]; return typ.zs && !dalej[i] && Math.abs(x[2]) < 1e-6 && x[4] > 1 && rovinaNad(nad.plochy, plus(P, u, s + (i ? ZA_KONCOM : -ZA_KONCOM))) ? x[3] - pokles(P, u, s, hr, nad.plochy) - naKonci(!i) : null; }, at = cia ? [] : [typ.atv || poStrechu(0), typ.atp || poStrechu(1)];
  // rozsah pásov: podľa uloženia alebo zadaný presah od obrysu stien; dolný bez vlastného čísla nejde za horný, s číslom je samostatný (22. 12. používateľ: „čím viem ťahať len horný pás?“)
  const ma = Number.isFinite, dnu = s => Math.max(okraj[0], Math.min(okraj[1], s)), pas = (zv, zp, a, b) => { const K = [dnu(ma(zv) ? N[0] - zv : a), dnu(ma(zp) ? N[1] + zp : b)]; return K[1] - K[0] >= NAJKRATSI ? K : [dnu(a), dnu(b)]; };
  const [D0, D1] = pas(typ.dpv, typ.dpp, odNuly ? -uk[0] : p0 ? N[0] : okraj[0], poL ? L + uk[1] : p1 ? N[1] : okraj[1]), H0 = pas(at[0] || dalej[0] ? undefined : typ.hpv, at[1] || dalej[1] ? undefined : typ.hpp, ...okraj), T0 = at[0] ? D0 : H0[0], T1 = at[1] ? D1 : H0[1], G0 = ma(typ.dpv) ? D0 : Math.max(T0, D0), G1 = ma(typ.dpp) ? D1 : Math.min(T1, D1);
  const S0 = Math.max(T0, G0) + 2 * uk[0], S1 = Math.min(T1, G1) - 2 * uk[1];      // T = horný, G = dolný pás, S = kde sú oba (tam je výplň)
  if (Math.min(T1 - T0, G1 - G0, S1 - S0) < NAJKRATSI / 2) return {chyba: 'Väzník je príliš krátky.'};
  // delenie prepravnou výškou: hore rovný zrez; malý zvyšok (na výrobných výkresoch do 240 mm, najnižšia čiapka 350) čiapku nemá, vrch sa doplní na stavbe
  const {C: Rn, spicky} = znizena(U), zDel = !cia && typ.del > 0 ? z0 + typ.del : null, Rh = zDel != null ? orezVyskou(Rn, zDel) : Rn, deleny = Rh !== Rn, zR = s => vyskaV(Rh, s), H = sLomami(bezKratkych([[T0, zR(T0)], ...Rh.filter(p => p[0] > T0 + EPS && p[0] < T1 - EPS), [T1, zR(T1)]], KRATKY, KRATKY + di, hp / 2), typ.hl, N, (s, d) => zR(s) - Math.max(0, d)), Gz = [[okraj[0] - 1, zA], ...(sch ? sch.C : []), [okraj[1] + 1, zB]], zG = s => vyskaV(Gz, s);
  const krajne = O.length > 1 && !pol && L0.s1 < P0.s0 ? [vnutriA ? null : L0.s1, vnutri ? null : P0.s0] : [pol && O.length ? L0.s1 : null, null], podhlad = !cia && riadiSa(typ, nad.r) ? (lomyPodhladu(P, u, G0, G1, nad.r, krajne) || []).map(([s, d]) => [(s - N[0]) / (N[1] - N[0]), d]) : null, G = sLomami([[G0, zG(G0)], ...Gz.filter(p => p[0] > G0 + 1 && p[0] < G1 - 1), [G1, zG(G1)]], podhlad || typ.dl, N, (s, d) => zG(s) + d);      // tvar podhľadu strechy (podhlad.js) alebo vlastný
  const kusy = (C, L, v) => C.slice(1).map((p, i) => { const f = ((C[i][0] + p[0]) / 2 - N[0]) / (N[1] - N[0]), x = (L || []).filter(q => f > q[0] && f < q[1]).pop(); return x ? x[2] : v; }), hV = kusy(H, typ.hk, hp), dV = kusy(G, typ.dk, dp);      // výšky kusov
  const {Gk, dVk, zluc} = patka(G, dV), prvyKus = zluc[0] ? 1 : 0, HU = posunuta(H, hV.map(v => -v)), GU = posunuta(Gk, dVk), Hd = ciara(HU), Gh = zluc.some(Boolean) ? nadZarezom(ciara(GU), G) : ciara(GU), zh = s => { const i = Math.max(1, H.findIndex(p => s <= p[0])), a = H[i - 1], b = H[i]; return vyskaV(H, s) - hV[i - 1] * Math.hypot(1, (b[1] - a[1]) / (b[0] - a[0])) / 2; };      // osi pásov
  if (Math.max(...H.map(p => p[1])) - z0 < dp + hp || !(Math.max(...[S0, S1, ...[...H, ...G].map(p => p[0]).filter(s => s >= S0 && s <= S1)].map(s => vyskaV(Hd, s) - vyskaV(Gh, s))) > 0)) return {chyba: 'Medzi stenou a strechou nie je miesto na väzník.'};
  const stredB = plus(P, u, L / 2), rezyK = [0, 1].map(i => smery[i] ? [rovinaRezu(plus(P, u, i ? L : 0), smery[i], stredB)] : okr.rezy[i]), rezyD = rezyK.flat(), rezyH = rezH || pol ? rezyK[0].concat(rezH || []) : rezyK.filter((_, i) => !dalej[i]).flat();
  const pruty = [], pridaj = (d, B, osP, u, rezy) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) pruty.push(osP ? {d, B, os: osP} : {d, B, u, ...(rezy && rezy.length ? {rezy} : {})}); };      // u = poradie kusu pásu / zvislice
  // schod dolného pásu (schody.js): nižší = úsek pásu, ktorý ide rovno až k stene (kraj), sikmy = úsek, ktorý naň dosadne zhora
  const schod = (sch ? sch.S : []).flatMap(q => { const j = G.findIndex(p => Math.abs(p[0] - (q.vpravo ? q.po : q.od)) < 1 && Math.abs(p[1] - q.z) < 1), [nizsi, sikmy] = q.vpravo ? [j + 1, j] : [j, j + 1], A = G[nizsi - 1], B = G[nizsi]; return j > 0 && A && B && G[sikmy] && Math.abs(A[1] - B[1]) < 1 && Math.abs(G[sikmy][0] - G[sikmy - 1][0] - q.po + q.od) < 1 ? [{nizsi, sikmy, kraj: q.kraj, vpravo: q.vpravo, z: q.z}] : []; });
  Gk.slice(1).forEach((B, j) => { const i = j + 1 + prvyKus, zarez = !j && zluc[0] || j === Gk.length - 2 && zluc[1]; pridaj('dp', medzi(priSchode([Gk[j], B, GU[j][1], GU[j][0]], i, schod, dV), zarez ? G : null, cia ? Hd : H), null, i - 1, rezyD); });      // i = poradie úseku spodnej hrany G
  // šikmý pás ide ponad znížený vodorovný až po bok nárožia, vodorovný sa oň oprie zospodu (tak sa vyrábajú valbové väzníky)
  const orezH = podStrechou(P, u, hr, zDel != null ? orezVyskou(R, zDel) : R, nad.plochy);
  const sikmy = q => q.vlavo ? q.j : q.j + 1, S = spicky.filter(q => !deleny || q.z < zDel - 1).map(q => ({...q, j: H.findIndex(p => Math.abs(p[0] - q.uzol[0]) < 1 && Math.abs(p[1] - q.uzol[1]) < 1)})).filter(q => { const A = H[sikmy(q) - 1], C = H[sikmy(q)]; return q.j > 0 && A && C && Math.abs((C[1] - A[1]) / (C[0] - A[0]) - q.k) < 1e-3; });      // j = zlom pásu pri špičke; pás s lomom používateľa už neide po streche, ten špičku nemá
  for (let i = 1; i < H.length; i++) { let B = obdlznikPasu([...HU[i - 1], H[i], H[i - 1]], S.some(q => q.vlavo && q.j === i - 1), S.some(q => !q.vlavo && q.j === i)), rez = null;
    for (const q of S) { if (i === sikmy(q)) ({B, rez} = dlhsiPas(B, q, hV[i - 1], q.vlavo, P, u, hr, zlom(P, u, q.s, nad.plochy))); else if (q.vlavo ? i > q.j && H[i - 1][0] < q.s + hr : i <= q.j && H[i][0] > q.s - hr) B = kratsiPas(B, q, hV[sikmy(q) - 1]); }
    if (at[0]) B = orez(B, -1, 0, S0 + di); if (at[1]) B = orez(B, 1, 0, -(S1 - di)); if (pol && predpona(typ.id) === 'PN' && !vrchol && i === H.length - 1) B = kolmyKoniec(B, H[i - 1], H[i], T1);
    if (rez) rez = rezyH.concat([rez]); B = orezH(B, rez || rezyH); pridaj('hp', cia ? orez(B, 0, -1, cia.zc) : medzi(B, Gh, null), null, i - 1, rez || rezyH); }
  // koncové zvislice pri vysokých koncoch
  const zd = s => { const i = Math.max(1, G.findIndex(p => s <= p[0])), a = G[i - 1], b = G[i]; return vyskaV(G, s) + dV[i - 1] * Math.hypot(1, (b[1] - a[1]) / (b[0] - a[0])) / 2; };
  const miesto = s => vyskaV(Hd, s) - vyskaV(Gh, s), bezZv = i => !!typ[i ? 'bzp' : 'bzv'] || (typ.bez || []).some(q => q[0] === 'zv' && q[1] > 0.5 === !!i), vys = [0, 1].map(i => !bezZv(i) && (!!at[i] || miesto(i ? S1 : S0) > 2 * di)), hrany = [vys[0] ? S0 + di : S0, vys[1] ? S1 - di : S1], medziPasmi = (B, pri) => medzi(B, Gh, Hd, pri);
  const dno = Math.min(...G.map(p => p[1])) - 1e3, strop = Math.max(...H.map(p => p[1])) + 1e3, stlpik = (a, b) => medziPasmi([[a, dno], [b, dno], [b, strop], [a, strop]]);
  const zvislica = (a, b, v) => { const z = v ? Math.max(zG(a) + v, vyskaV(H, a), vyskaV(H, b)) : 0; return v ? medzi([[a, dno], [b, dno], [b, z], [a, z]], Gh, null) : stlpik(a, b); };      // atika: zvislica cez horný pás až po vrch atiky
  if (vys[0]) pridaj('zv', zvislica(S0, S0 + di, at[0]), null, 0); if (vys[1]) pridaj('zv', zvislica(S1 - di, S1, at[1]), null, 1);
  // uzly horného pásu: lomy, vysoké konce, delenie úsekov
  const n = H.length - 1, vlast = typ.uzly && typ.uzly.n === n ? typ.uzly : null, T = [], useky = H.slice(1).map((p, i) => [Math.max(H[i][0], S0), Math.min(p[0], S1)]).map(([a, b]) => [a, Math.max(a, b)]);      // typ.uzly = posunuté uzly zo starších projektov
  // koncová zvislica, ktorá stojí na podpore alebo visí na nosnom: prút ide od jej päty hore do prvého uzla (tak ho má 230 z 234 zdvihnutých koncov na výrobných súboroch 50 zákaziek, 23. 12.); nad voľným presahom drží jej hornú časť prút z podpory
  const roh = [S0 + di, S1 - di], stoji = roh.map((s, i) => !vlast && !pol && vys[i] && miesto(s) > di && (!![vnutriA, vnutri][i] || stredy.some(c => Math.abs(c - s) < PRI_ZVISLICI))), priPate = c => roh.some((s, i) => stoji[i] && Math.abs(c - s) < PRI_ZVISLICI);
  if (vys[0] && !stoji[0] && miesto(S0 + di) > di) T.push({s: S0 + di, konec: true});      // koncová zvislica: uzol v jej vnútornom rohu; pri atike nad špicatou pätou naň nie je miesto
  const dielov = (a, b) => { const v = miesto((a + b) / 2), rovny = Math.abs(vyskaV(H, a + 1) - vyskaV(H, b - 1)) < 1; return Math.max(1, Math.ceil((b - a - 1) / (rovny && v > 1.5 * di ? Math.min(pole, 2 * v / NAJPLOCHSI) : pole))); }, rovnako = (a, b) => { const k = dielov(Math.min(a, b), Math.max(a, b)); return Array.from({length: k - 1}, (_, j) => ({s: a + (b - a) * (j + 1) / k, diel: true})); };      // delenie úseku pásu na rovnaké polia
  useky.forEach((x, i) => { T.push(...(vlast ? vlast.h.filter(q => q[0] === i).map(q => ({s: x[0] + (x[1] - x[0]) * q[1]})).sort((a, b) => a.s - b.s) : rovnako(x[0], x[1]))); if (i < n - 1 && x[1] > S0 + EPS && x[1] < S1 - EPS) T.push({s: x[1]}); });
  if (vys[1] && !stoji[1] && miesto(S1 - di) > di) T.push({s: S1 - di, konec: true}); if (stoji[0] && stoji[1] && !T.length) T.push({s: (S0 + S1) / 2});
  for (let i = T.length - 1; i > 0 && !vlast; i--) if (!T[i].konec && !T[i - 1].konec && Math.hypot(T[i].s - T[i - 1].s, vyskaV(H, T[i].s) - vyskaV(H, T[i - 1].s)) < KRATKY) T.splice(i - 1, 2, {s: (T[i].s + T[i - 1].s) / 2});      // dva zlomy tesne pri sebe chytí jeden plech
  const uzolH = t => ({...t, z: vyskaV(Hd, t.s), k: 'hs'}), uzolD = s => ({s, z: vyskaV(Gh, s), k: 'dv'}), sklon = (d, t) => Math.abs(Math.atan2(t.z - d.z, Math.abs(t.s - d.s))) - Math.atan(Math.abs(zR(t.s) - zR(d.s)) / Math.max(1, Math.abs(t.s - d.s)));
  // námetok a nárožný pod rovným kusom strechy majú výplň podľa vyplnNametku.js
  const mala = pol && !vlast && ![...H, ...G].some(p => p[0] > S0 + 1 && p[0] < S1 - 1) ? vyplnNametku({od: S0, po: S1, di, zac: vys[0], kon: vys[1], dotyk: miesto(S0) <= 1 || !stredy.some(c => c > S0 + EPS && c < S1 - EPS && miesto(c) >= 2 * di), podpory: stredy.filter(c => c > S0 + EPS && c < S1 - EPS && miesto(c) > di && !(vys[0] && c - S0 - di < PRI_ZVISLICI)), pole, miesto}) : null;
  const TT = (mala ? mala.h : T.filter(t => t.konec || miesto(t.s) > di && (vlast || !T.some(q => q.konec && Math.abs(q.s - t.s) < PRI_ZVISLICI)))).map(uzolH);
  // krajná podpora blízko päty: k prvému uzlu by išiel prút skoro rovnobežne s pásom – dostane bližší horný uzol
  if (TT.length && !vlast && !mala) for (const zn of [1, -1]) { const i = zn > 0 ? 0 : 1, S = stoji[i] ? [roh[i]] : stredy.filter(c => c > S0 + EPS && c < S1 - EPS), c = zn > 0 ? Math.min(...S) : Math.max(...S), kraj = () => TT[zn > 0 ? 0 : TT.length - 1], t = kraj(), daj = q => TT[zn > 0 ? 'unshift' : 'push'](q); if (!S.length || t.konec || (t.s - c) * zn <= 0 || miesto(c) <= di || sklon(uzolD(c), t) > 1.5 * MIN_SKLON) continue;
    const najdi = (D, t, od) => D.map(d => uzolH({s: c + zn * d})).find(q => (t.s - q.s) * zn > od && sklon(uzolD(c), q) > MIN_SKLON), d = Math.max(500, miesto(c)), n = najdi([d], t, 599); if (n) { daj(n); continue; } if (sklon(uzolD(c), t) > MIN_SKLON || miesto(c) <= 2 * di) continue;
    // do podpory by nešla žiadna, hoci je nad ňou miesto (na skutočných väzníkoch ju má každá podpora, nad ktorou je viac ako 2 × výška diagonály): uzol čo najďalej, pri strmej streche zvislica; zvyšok úseku sa rozdelí znova na rovnaké polia
    const lom = zn > 0 ? TT.find(q => !q.diel) : TT.findLast(q => !q.diel), q = lom && najdi([d, 400, 300, 0], lom, 299); if (!q) continue;
    while (kraj().diel) TT[zn > 0 ? 'shift' : 'pop'](); rovnako(lom.s, q.s).map(uzolH).forEach(daj); daj(q); }
  // polovičný väzník (N, PN): posledná diagonála ide od posledného horného uzla dole ku koncovej zvislici (tak sú na výrobných výkresoch)
  const poslednyDole = !mala && pol && vys[1] && TT.length > 1 && !vlast && !(TT.length === 2 && TT[0].konec && stredy.some(c => c - TT[0].s > PRI_ZVISLICI && TT[1].s - c > PRI_ZVISLICI)); if (poslednyDole) TT.pop();      // krátky s podporou medzi dvoma vysokými koncami: z oboch rohov dole do podpory
  const D = TT.slice(1).map((t, i) => { const a = TT[i], d = t.s - a.s, [p, q] = [a, t].map(x => x.z - vyskaV(Gh, x.s)); return uzolD(a.s + d * (vlast && vlast.d.length === TT.length - 1 ? vlast.d[i] : Math.min(p, q) * 2 < d * PLOCHY ? p / (p + q) : 0.5)); });
  const tesne = [...H, ...G].map(p => p[0]).filter(s => s > S0 + EPS && s < S1 - EPS && miesto(s) <= di), spolu = (a, b) => !tesne.some(s => s > Math.min(a, b) && s < Math.max(a, b));      // kde horný pás (v úžľabí) dosadne na dolný, tam sa väzník delí na dve časti a prút cez to miesto nejde
  // do každej pomúrnice (podpory) ide diagonála (22. 12. používateľ; na skutočných väzníkoch je uzol presne nad jej stredom): podpora medzi hornými uzlami si pritiahne dolný uzol, krajná dostane vlastný prút k najbližšiemu hornému; uzol sa nepritiahne tak ďaleko, že by jeho prút ležal na páse – vtedy pribudne nový
  const spoje = mala ? mala.spoje.map(([s, N]) => ({d: {...uzolD(s), ...(stredy.includes(s) ? {pom: true} : {})}, T: N.map(i => TT[i])})) : D.map((d, i) => ({d, T: [TT[i], TT[i + 1]]})).filter(q => vlast || spolu(q.T[0].s, q.T[1].s)); if (poslednyDole) spoje.push({d: {...uzolD(S1 - di), pom: true}, T: [TT[TT.length - 1]]}); if (TT.length) stoji.forEach((v, i) => { if (v) spoje[i ? 'push' : 'unshift']({d: {...uzolD(roh[i]), pom: true}, T: [TT[i ? TT.length - 1 : 0]]}); });
  //   a tak isto do každého zlomu dolného pásu – plech potom chytí zlom aj diagonály (22. a 23. 12. používateľ); uzol poľa sa pritiahne k zlomu, ktorý je k nemu najbližšie (súmerný tvar má súmernú výplň), ostatné zlomy dostanú vlastný prút
  const vole = (d, t) => { const l = Math.abs(t.s - d.s); return l < 1 ? Infinity : (t.z - vyskaV(Gh, t.s)) / l; }, pod = (d, t) => { const l = Math.abs(t.s - d.s); return l < 1 ? Infinity : (vyskaV(Hd, d.s) - d.z) / l; };      // tangens uhla prúta s dolným a s horným pásom
  const kUzlu = s => Math.min(...D.map(d => Math.abs(d.s - s)), 1e6), zlomy = Gh.slice(1, -1).map(p => p[0]).filter(s => !stredy.some(c => Math.abs(c - s) < PRI_ZVISLICI)).sort((a, b) => Math.round(kUzlu(a) - kUzlu(b)) || a - b), malo = zlomy.length <= MALO_ZLOMOV;
  if (TT.length && !mala) for (const c of stredy.concat(zlomy)) { if (c <= S0 + EPS || c >= S1 - EPS || miesto(c) <= di || priPate(c) || TT.some(t => t.konec && Math.abs(t.s - c) < PRI_ZVISLICI)) continue;
    const d = {...uzolD(c), pom: true}; if (pol && TT.length === 1 && TT[0].konec) { spoje.push({d, T: [uzolH({s: c})]}); continue; }      // krátky námetok: nad podporou stačí zvislica
    const i = spoje.findIndex(q => q.T.length === 2 && c > q.T[0].s + EPS && c < q.T[1].s - EPS && !q.d.pom), t = TT.filter(t => spolu(t.s, c) && spoje.every(q => q.T.every(x => (x.s - t.s) * (q.d.s - c) >= 0))).reduce((a, b) => a && Math.abs(b.s - c) >= Math.abs(a.s - c) ? a : b, null);
    if (i >= 0 && spoje[i].T.every(t => vole(d, t) >= Math.tan(MIN_SKLON))) spoje[i].d = d; else if (t && (zlomy.includes(c) ? malo && Math.min(vole(d, t), pod(d, t)) >= Math.tan(MIN_SKLON) : sklon(d, t) > MIN_SKLON)) spoje.push({d, T: [t]}); }
  // pásy sa na konci nedotýkajú a vlastnú zvislicu tam nemajú (vyšší odkvap): horný pás podoprie zvislica nad krajnou podporou, z jej päty ide diagonála ako pri námetku
  if (!vlast && !mala) for (const i of [0, 1]) { if (vys[i] || miesto(i ? S1 : S0) <= 1) continue; const C = stredy.filter(c => c > S0 + EPS && c < S1 - EPS), c = i ? Math.max(...C) : Math.min(...C), zn = i ? -1 : 1; if (!C.length || miesto(c) < 2 * di) continue; const q = spoje.find(q => q.d.s === c), t = uzolH({s: c}); if (q && q.T.some(t => (t.s - c) * zn < KRATKY)) continue; if (q) q.T.push(t); else spoje.push({d: {...uzolD(c), pom: true}, T: [t]}); TT[i ? 'push' : 'unshift'](t); }
  for (const t of TT) if (!t.konec && !spoje.some(q => q.T.includes(t))) spoje.push({d: uzolD(t.s), T: [t]});      // jediný uzol časti = zvislica
  // prút, ktorý by ležal na dolnom páse, sa nekreslí (kde sú pásy tesne nad sebou, tam sa výplň nezmestí); pri zdvihnutom páse sa meria od neho, nie od vodorovnej – inak diagonála k ťahanému lomu zmizla (23. 12. používateľ: „pri ťahaní späť tam chýba jedna diagonála“)
  if (!vlast) spoje.forEach(q => { q.T = q.T.filter(t => vole(q.d, t) >= Math.tan(MIN_SKLON)); });
  if (!vlast && !mala) dotrojuholnikov();
  // pole medzi dvoma prútmi je vždy trojuholník: kde by ostal štvoruholník, pribudne tá z dvoch uhlopriečok, ktorá je ďalej od pásov
  function dotrojuholnikov() {
    const P = spoje.flatMap(q => q.T.map(t => ({q, t}))).sort((a, b) => a.q.d.s - b.q.d.s || a.t.s - b.t.s); for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]]; if (a.q === b.q || a.t === b.t || b.t.s <= a.t.s || !spolu(a.t.s, b.t.s) || !spolu(a.q.d.s, b.q.d.s)) continue;
      const [t, q] = [[b.t, a.q], [a.t, b.q]].map(k => [...k, Math.min(vole(k[1].d, k[0]), pod(k[1].d, k[0]))]).reduce((n, k) => k[2] > n[2] ? k : n); if (Math.min(vole(q.d, t), pod(q.d, t)) >= Math.tan(MIN_SKLON)) q.T = [...q.T, t].sort((x, y) => x.s - y.s); } }
  const F = typ.pruty && typ.od !== 'obrys' ? [S0, S1] : N;
  // zárez pod valbou (zarez.js): kliny vodorovného pásu, ktoré si používateľ na uzle nevypol
  const Kliny = klinyPasu(S, HU, hV), koniecNa = (k, s) => { const K = klinUzla([k], s); return !!K; }, bezZarezu = k => (typ.pruty || []).some(p => ['a', 'b'].some(c => p['b' + c] && p[c][1][0] === 'h' && koniecNa(k, F[0] + p[c][0] * (F[1] - F[0]))));
  let zarezy = Kliny.filter(k => !bezZarezu(k)); const podKlinom = (prut, uz) => { for (const [j, c] of [[0, 'a'], [1, 'b']]) if (prut[c][1] === 'hs') { const k = klinUzla(zarezy, uz[j][0]); if (k) return k; } return null; };
  const W = {S0, S1, z0, zd, zh, hd: s => vyskaV(Hd, s), na: {h: zh, hs: s => naHrane(zarezy, Hd)(s), hv: s => vyskaV(H, s), d: zd, dv: s => vyskaV(Gh, s), ds: s => vyskaV(G, s)}, N, F, hrana: (k, s) => { const q = k === 'hs' && klinUzla(zarezy, s); return q ? q.sikma : W.na[k]; },      // hd = spodná hrana pásu bez zárezu, hrana = na čom sedí celý uzol v mieste s
    orez: (B, prut, pri, uz) => { const k = podKlinom(prut, uz); return medzi(orez(orez(B, -1, 0, hrany[0]), 1, 0, -hrany[1]), Gh, k ? cezKlin(k, Hd) : Hd, pri); }};      // koncová zvislica má miesto pre seba
  // výplň: vlastná zo zoznamu typu, inak automatická (od každého dolného uzla dva prúty hore); styk v uzloch rieši styk.js
  const na = q => [(q.s - N[0]) / (N[1] - N[0]), q.k], vypln = typ.pruty ? naVnutornu(typ.pruty) : [...spoje].sort((a, b) => a.d.s - b.d.s).flatMap(({d, T}) => T.map(t => ({a: na(t), b: na(d), v: di})));
  let telesa = telesaPrutov(vypln, W); const priKline = k => telesa.flatMap(x => vypln[x.i].d ? [] : [0, 1].filter(j => vypln[x.i]['ab'[j]][1] === 'hs' && klinUzla([k], x.uz[j][0]) === k).map(j => ({x, kon: 'ab'[j], A: x.os[j], O: x.os[1 - j], v: x.v}))), rez = k => { const q = pruty.find(q => q.d === 'hp' && q.u === k.kus); return q ? zarezanyPas(q.B, k, priKline(k)) : {B: [], hlbka: 0}; };
  if (zarezy.some(k => rez(k).hlbka > NAJHLBSI)) { zarezy = zarezy.filter(k => rez(k).hlbka <= NAJHLBSI); telesa = telesaPrutov(vypln, W); }      // tak hlboko v kline sa už zarezať nedá – prút dosadne na vodorovný pás
  for (const k of zarezy) { const q = pruty.find(q => q.d === 'hp' && q.u === k.kus); if (q) q.B = rez(k).B; } for (const k of Kliny) { const L = priKline(k), siaha = L.some(q => k.zn * (Math.max(...q.x.B.map(p => k.zn * p[0])) * k.zn - k.st) > 1); if (siaha) for (const {x, kon} of L) if (x.styk[kon]) x.styk[kon].zarez = {je: zarezy.includes(k), zn: k.zn}; }      // na tomto uzle zárez je alebo je vypnutý; zn = na ktorej strane prúta (1 vpravo)
  for (const x of telesa) { const n = pruty.length; pridaj(vypln[x.i].d || 'di', x.B, x.os); if (pruty.length > n) Object.assign(pruty[n], {i: x.i, uz: x.uz, styk: x.styk}); }
  const ciapka = deleny ? ciapkaNad(P, u, L, typ, nad, zDel) : null, vrch = Math.max(...H.map(p => p[1]), ...S.map(q => q.z), ...at.map((v, i) => v ? (i ? zB : zA) + v : -Infinity), ...(ciapka && ciapka.H ? ciapka.H.map(p => p[1]) : []));
  return {z0, uloz, vnutorny, S: [Math.min(T0, G0), Math.max(T1, G1)], W, H, G, Gk, prvyKus, Gz, schod, R, Rh, vrch, ciapka, spicky: S.map(q => ({s: q.s, z: q.z, vlavo: q.vlavo, useky: [sikmy(q) - 1], j: q.j})), kliny: Kliny, vysky: {hp: hV, dp: dV}, osi: [...posunuta(H, hV.map(v => -v / 2)), ...posunuta(Gk, dVk.map(v => v / 2))], pruty, uzly: typ.pruty ? uzlyPrutov(vypln, W) : {h: TT.filter(t => t.konec || spoje.some(q => q.T.includes(t))).map(t => ({...t, z: W.na.hs(t.s)})), d: spoje.filter(q => q.T.length).map(q => q.d).sort((a, b) => a.s - b.s)}, vypln, vnutro: {hs: Hd, dv: Gh}, podhlad, opory: O, presah: obrys ? {h: [N[0] - T0, T1 - N[1]], d: [N[0] - G0, G1 - N[1]]} : null};
}

// kus dolného pásu pri schode: nižší sa predĺži až k stene, šikmý sa zreže po jeho vrchu
function priSchode(B, i, schod, vysky) {
  for (const q of schod) { if (i === q.sikmy) B = orez(B, 0, -1, q.z + vysky[q.nizsi - 1]); if (i === q.nizsi) { const [a, b, c, d] = B; B = q.vpravo ? [[q.kraj, a[1]], b, c, [q.kraj, d[1]]] : [a, [q.kraj, b[1]], [q.kraj, c[1]], d]; } }
  return B;
}
// vrchná časť deleného väzníka = samostatný väzník nad výškou zc: horné pásy dosadnú na spodnú časť, dolný pás leží na nej alebo na rezive pod (22. 12. používateľ: „čiapka nie je pripojená styčníkovým plechom a je pod ňou zvyčajne aj rezivo“)
const ciapkaNad = (P, u, L, {id, t, hp, dp, di, pole, kr, reb, pod}, nad, zc) => ({zc, pod: pod || 0, ...tvarVaznika(P, u, L, {id, t, hp, dp, di, pole, kr, reb}, nad, [], {ciapka: {zc, pod: pod || 0}})});
// horný pás námetku a nárožného väzníka za nosným: najviac o typ.za; námetok len po bok nárožia (tam dostane úkos), nárožný po vrchol, kde sa s druhým stretne zvislým pokosom v rovine hrebeňa (tak sa vyrábajú)
function zaNosnym(P, u, L, typ, plochy, uk, smer) {
  const Lx = L + Math.max(typ.za || 0, uk), dnu = plus(P, u, -DALEKO), z = prvyZlom(P, u, Lx + PO_BOK * typ.t, plochy, null, true); if (!z) return {Lh: Lx, rezH: null};      // dnu = pred začiatkom: pri krátkom námetku v rohu leží rez skôr ako líc steny
  if (predpona(typ.id) === 'PN') { const X = z.s <= Lx + 1 ? hrebeneVrcholu(P, u, z.s, plochy) : []; return X.length ? {Lh: z.s + (X.length === 1 ? dlzkaUkosu(typ.t, u, X[0]) : 0), rezH: X.map(v => rovinaRezu(plus(P, u, z.s), v, dnu)), vrchol: true} : {Lh: Math.min(Lx, z.s), rezH: null}; }
  if (!z.smer) return {Lh: Math.min(Lx, z.s), rezH: null};
  // námetok pod vrcholom valby: jeden bok dreva narazí na jedno nárožie, druhý na druhé – koniec dostane úkos z oboch strán
  const n = kolmy(u), Z = [-1, 1].map(k => { const E = plus(P, n, k * typ.t / 2), q = prvyZlom(E, u, Lx + PO_BOK * typ.t, plochy, null, true); return q && q.smer && Math.abs(skalar(q.smer, u)) > 0.02 ? {...q, E} : null; });
  if (Z[0] && Z[1] && Math.abs(vektorovy(Z[0].smer, Z[1].smer)) > 0.02) { const R = Z.map(q => rovinaRezu(plus(q.E, u, q.s - typ.t / 2 / Math.abs(vektorovy(u, q.smer))), q.smer, dnu)).filter(r => skalar(r.n, plus(P, u, Lx)) + typ.t / 2 * Math.abs(skalar(r.n, n)) > r.d + 0.5); return {Lh: Math.min(Lx, ...R.map(r => (r.d - skalar(r.n, P)) / skalar(r.n, u))), rezH: R.length ? R : null}; }
  const sin = Math.abs(vektorovy(u, z.smer)), kNarozi = (z.s - L) * sin, naPN = smer && Math.abs(vektorovy(smer, z.smer)) < 0.02 && kNarozi > 0 && kNarozi < NA_NAROZI && Math.abs(kNarozi - typ.t / 2) > 1, bok = naPN ? L : z.s - typ.t / 2 / sin, e = dlzkaUkosu(typ.t, u, z.smer); return bok - e >= Lx ? {Lh: Lx, rezH: null} : {Lh: Math.min(naPN ? Infinity : Lx, bok + e), rezH: [rovinaRezu(plus(P, u, bok), z.smer, dnu)]};      // naPN = končí na boku nárožného väzníka inej hrúbky: horný pás tam, kde dolný
}
// horný pás nárožného väzníka končí kolmo na svoju os – nárožná krokva naň nadväzuje v jednej priamke
function kolmyKoniec(B, A, C, s) { const v = jednotkovy(odcitaj(C, A)), z = Math.min(...B.filter(p => p[0] > s - 1).map(p => p[1])); return Number.isFinite(z) ? orez(B, v[0], v[1], -(v[0] * s + v[1] * z)) : B; }

// výplň typu ako zoznam prútov s polohami medzi obrysmi stien (pri prvej úprave v reze sa z automatickej stane vlastná); prút, ktorý sa nedá ukázať, ostane v zozname
export function zoznamPrutov(typ, t) {
  const {F, N} = t.W, na = s => (s - N[0]) / (N[1] - N[0]);
  return t.vypln.map(p => ({...p, a: [na(F[0] + p.a[0] * (F[1] - F[0])), ...p.a.slice(1)], b: [na(F[0] + p.b[0] * (F[1] - F[0])), ...p.b.slice(1)]}));
}
