// Čo sa dá v reze vybrať, chytiť a zmeniť pri jednotlivých druhoch väzby. Všetko sa zapisuje do modelu (typ, väznica) – 2D, 3D aj ostatné kusy typu sa prepočítajú z neho.
//   Drevená stena: stena.js. Väzník: vždy obrys a uzly výplne; vybratý pás pridá stredy úsekov (stred = nový lom); vybratý prút má v uzloch vlastné konce. Priečna väzba: väznice, uzly prútov na krokve a konce prúta. Pozdĺžna väzba: len výber.
// Vlastník: tento súbor; zvonka typVModeli(model, x), vyplnX(x) → [prúty], zapisVypln(typ, prúty), DRUHY[typ] = {skupiny: [[druh, názov]…], druhDreva(drevo), uchopy(x, vyber) → [{kluc, s, z, nazov, volny? (aj výška), presah?, lom?, vrch?}],
//   retaze(x, vyber) → [hore, dole], spodok(x), zmena(model, x, úchop, s, z, chytit) → true, ak sa dá, zmazUchop(model, x, úchop)}; vyber = {druh, prut, usek}; vyskaKusu(x, druh, usek) a zmenVyskuKusu(m, x, druh, usek, v) (jeden kus pásu), zmazDruh(x, druh) → zmena(m) | null, nastavStyk(prúty, x, i, koniec, co, v), jeNaVazbe(x, druh) → počet kusov druhu, vybrateKusy(x, D, vyber) → [drevo…], klucKusa(drevo), pevneUzly(x) → {h, d}.
import {zoznamPrutov} from '../model/tvarVaznika.js';
import {vyskaV} from '../model/pasy.js';
import {presunUzol, koniecZBodu, koncePrutu, bodKonca, rovnakyKoniec, naUzol, naKraji} from '../model/pruty.js';
import {dosadnutie} from '../model/krov.js';
import {plus, skalar, odcitaj, dlzka} from '../model/rovina.js';
import {POLOVICNE, predpona, noveCislo} from '../model/druhy.js';
import {dovolene} from '../model/delenie.js';
import {vyplnKZlomu, bezDvojitych, MALO_ZLOMOV} from '../model/vyplnZlomov.js';
import {STENA} from './stena.js';
import {klinUzla} from '../model/zarez.js';
import {vezmiPas} from '../model/podhlad.js';

// typ v modeli (predvolený typ sa doň zapíše pri prvej zmene)
//   Námetky a nárožné jedného typu majú rôzne dĺžky: čo sa v reze upraví na jednom, platí pre kusy rovnaké ako on (dostanú vlastný typ), ostatné si nechajú svoj tvar (23. 12.)
const dlzkaKusu = p => dlzka(odcitaj(p.b, p.a)), rovnakyKus = (p, q) => q.typ === p.typ && q.tid === p.tid && Math.abs(dlzkaKusu(q) - dlzkaKusu(p)) < 1 && (q.za == null ? -1 : q.za) === (p.za == null ? -1 : p.za);
export function typVModeli(m, x) {
  const p = m.prvky.find(q => q.id === x.p.id), tid = p && p.tid || x.typ.id; let t = m.typy.find(q => q.id === tid); if (!t) m.typy.push(t = JSON.parse(JSON.stringify(x.typ)));
  const tieto = p && POLOVICNE.has(predpona(tid)) ? m.prvky.filter(q => q.a && rovnakyKus(p, q)) : null; if (tieto && tieto.length < m.prvky.filter(q => q.typ === p.typ && q.tid === tid).length) { m.typy.push(t = {...JSON.parse(JSON.stringify(t)), id: noveCislo(m.typy, predpona(tid))}); tieto.forEach(q => { q.tid = t.id; }); }
  if (x.p.typ === 'vaznik') vezmiPas(t, x); return t;
}
// vybraté kusy väzby: jeden druh alebo jeho časť (prút, úsek pásu), alebo hociktoré kusy naraz – vyber.viac = ich kľúče (Shift + klik, riadok výpisu)
export const klucKusa = d => d.i != null ? 'p' + d.i : d.meno + d.kus;
export function vybrateKusy(x, D, v) { return x.dreva.filter(d => v.viac ? v.viac.includes(klucKusa(d)) : !!v.druh && D.druhDreva(d) === v.druh && (v.prut == null || v.prut === d.i) && (v.usek == null || v.usek === d.kus)); }
export const vyplnX = x => x.p.typ === 'vaznik' ? zoznamPrutov(x.typ, x.tvar) : (x.typ.pruty || []).map(p => ({...p}));
// miesta na pásoch, ktoré výplň nemá opúšťať: zlomy, špičky pod valbou, podpery a kraj koncovej zvislice (model/rovnomerne.js)
export function pevneUzly(x) { const t = x.tvar, zv = x.dreva.filter(d => d.meno === 'zv' && d.i == null).map(d => { const S = d.B.map(p => p[0]), a = Math.min(...S), b = Math.max(...S); return a + b < t.W.S0 + t.W.S1 ? b : a; }), zlomy = C => C.slice(1, -1).map(p => p[0]); return {h: [...zlomy(t.H), ...t.kliny.map(k => k.st), ...zv], d: [...zlomy(t.G), ...t.opory.map(o => (o.s0 + o.s1) / 2), ...zv]}; }
export function zapisVypln(t, P) { t.pruty = P; if (/^(V|N|PN)\d/.test(t.id)) { t.od = 'obrys'; delete t.uzly; } }

const POM = ['pom', 'Pomúrnice'], NAZOV_TAHADLA = {hz: 'Výška hambálka', klz: 'Výška klieštin', stx: 'Päta stĺpika', vzh: 'Uchytenie vzpery'};
// miesto s ako poloha 0…1 medzi obrysmi stien
export const fZ = (x, s) => (s - x.tvar.W.N[0]) / (x.tvar.W.N[1] - x.tvar.W.N[0]);
// konce vybratého prúta sú v uzloch (os môže byť posunutá – styk.js)
const konceP = (x, i) => { const d = i != null && x.dreva.find(q => q.i === i); return d && d.uz ? ['a', 'b'].map((k, j) => ({kluc: 'p' + k, i, k, s: d.uz[j][0], z: d.uz[j][1], volny: true, prut: true, nazov: 'Koniec prúta'})) : null; };
// stred vybratého prúta posunie celý prút – oba konce naraz po ich pásoch (24. 12. používateľ: „mám 2 body.. ale neviem naraz posunúť celý prvok“)
// kam najďalej môže ísť bod, ktorý ide po páse: po kraj výplne – pri šikmo zrezanom konci po začiatok úkosu; pri celom prúte ani jeden jeho koniec cez kraj
export function medzeUchopu(x, q) { const {S0, S1} = x.tvar.W; if (!q.cely) return [S0, S1]; const K = x.dreva.find(d => d.i === q.i).uz.map(u => u[0]); return [q.s + S0 - Math.min(...K), q.s + S1 - Math.max(...K)]; }
const stredP = (x, i) => { const d = i != null && x.dreva.find(q => q.i === i), p = d && d.uz && vyplnX(x)[i]; if (!p) return []; const [A, B] = d.os || d.uz, na = [p.a, p.b].map((k, j) => [d.uz[j][0], k[1]]).filter(q => q[1] !== 'z'); return [{kluc: 'pm', i, cely: true, s: (A[0] + B[0]) / 2, z: (A[1] + B[1]) / 2, konce: na, nazov: 'Celý prút'}]; };
//   druhy = {p (prút na druhej strane), os (f osi súmernosti)}: ide zrkadlovo; uzol na osi patrí obom – ľavý prút ide s ľavým, pravý s pravým, zvislý ostane
export function zmenCely(m, x, q, s, druhy = null) {
  const {W} = x.tvar, P = vyplnX(x), p = P[q.i], [od, po] = medzeUchopu(x, q); if (!p || !(s >= od && s <= po)) return false; const df = (s - q.s) / (W.N[1] - W.N[0]), I = [], je = (k, r) => !!r && (rovnakyKoniec(k, r.a) || rovnakyKoniec(k, r.b)), str = r => { const v = (r.a[0] + r.b[0]) / 2 - (druhy ? druhy.os : 0); return Math.abs(v) < 1e-6 ? 0 : Math.sign(v); };
  const o = (r, k) => { const a = je(k, p), b = je(k, druhy && druhy.p); return a && b ? df * str(r) * str(p) : a ? df : b ? -df : 0; };
  const P1 = P.map((r, i) => { const n = {...r}; for (const c of ['a', 'b']) { const d = o(r, r[c]); if (d) { n[c] = [r[c][0] + d, ...r[c].slice(1)]; I.push(i); } } return n; });      // čo je s ním v uzle, ide s ním
  zapisVypln(typVModeli(m, x), bezDvojitych(x.p.typ === 'vaznik' ? naKraji(P1, W, [...new Set(I)]) : P1)); return true;
}
// body sú vždy tie isté, výber ich nemení (22. 12. používateľ: „veď tam sú body tak či tak jasne dané“); vlastný koniec má vybratý prút len tam, kde je v uzle sám, a navyše len stred na posun celého
//   Čo je v jednom uzle, ide vždy spolu (23. 12. používateľ: „ak sú tri v jednom, tak nech to ide spolu.. ak tam jednu nechcem, tak vymažem“)
const spolocnyUzol = (x, q) => x.dreva.some(d => d.uz && d.i !== q.i && d.uz.some(u => Math.hypot(u[0] - q.s, u[1] - q.z) < 3));
const sKoncami = (x, v, U) => { const K = (konceP(x, v.prut) || []).filter(k => !(spolocnyUzol(x, k) && U.some(u => u.uzol && Math.hypot(k.s - u.s, k.z - u.z) < 3))); return [...U.filter(u => !u.uzol || !K.some(k => Math.hypot(k.s - u.s, k.z - u.z) < 3)), ...K, ...stredP(x, v.prut)]; };
// uzol položený tesne pri inom na tom istom páse sa s ním spojí
const zmenUzol = (m, x, q, s) => { const {W} = x.tvar, P = vyplnX(x), f0 = fZ(x, q.s), tu = k => k[1] === q.uzol && Math.abs(k[0] - f0) < 1e-6; if (!(s >= W.S0 && s <= W.S1)) return false; const f1 = naUzol([fZ(x, s), q.uzol], P.filter(p => !tu(p.a) && !tu(p.b)), W)[0], P1 = presunUzol(P, q.uzol, f0, f1); zapisVypln(typVModeli(m, x), bezDvojitych(naKraji(P1, W, P.map((p, i) => tu(p.a) || tu(p.b) ? i : -1)))); return true; };
const uzly = (x, k, pas) => x.tvar.uzly[k].map((q, i) => ({kluc: 'u' + k + i, uzol: q.k, s: q.s, z: q.z, nazov: 'Uzol na ' + pas}));
// koniec prúta: voľný bod, v ktorom sa stretá viac prútov, ide celý; koniec položený tesne pri inom uzle sa naň napojí
function zmenKoniec(m, x, q, s, z) {
  const P = vyplnX(x); if (!P[q.i]) return false; const W = x.tvar.W, D = {...W, F: W.N}, p = P[q.i], stary = p[q.k], C = x.p.typ === 'vaznik' && !p.d ? (([A, B]) => koncePrutu(A, B, W))(q.k === 'a' ? [[s, z], bodKonca(p.b, D)] : [bodKonca(p.a, D), [s, z]]) : null, tu = k => rovnakyKoniec(k, stary), novy = C ? C[q.k] : koniecZBodu([s, z], W);
  if (spolocnyUzol(x, q)) P.forEach((r, i) => { P[i] = {...r, ...(tu(r.a) ? {a: novy} : {}), ...(tu(r.b) ? {b: novy} : {})}; }); else P[q.i] = {...p, [q.k]: naUzol(novy, P.filter((_, i) => i !== q.i), W)};
  zapisVypln(typVModeli(m, x), bezDvojitych(x.p.typ === 'vaznik' ? naKraji(P, W, P.map((r, i) => i === q.i || spolocnyUzol(x, q) && (rovnakyKoniec(r.a, novy) || rovnakyKoniec(r.b, novy)) ? i : -1)) : P)); return true;
}

// koncová zvislica má body na vonkajšej hrane (23. 12. používateľ: „pri krajnej diagonále oni majú bod na kraji“). Potiahnutá sa zmení na obyčajný prút výplne, ktorému ide uzlom tá istá hrana; pri atike stojí na kraji vždy
const zvislica = (x, i) => { const {S0, S1} = x.tvar.W, st = (S0 + S1) / 2; return x.dreva.find(d => d.meno === 'zv' && d.i == null && d.B.every(p => i ? p[0] > st : p[0] < st)); };
const krajeZvislic = x => [0, 1].flatMap(i => { if ([x.typ.atv, x.typ.atp][i] || !zvislica(x, i)) return []; const s = x.tvar.W[i ? 'S1' : 'S0']; return ['hs', 'dv'].map(k => ({kluc: 'zv' + i + k, zv: i, na: k, s, z: x.tvar.W.na[k](s), nazov: 'Kraj zvislice'})); });
export const drevoZvislice = (x, q) => zvislica(x, q.zv);
function zmenZvislicu(m, x, {zv}, s) {
  const {S0, S1} = x.tvar.W, o = zv ? 'p' : 'l', f = fZ(x, s); if (!(s >= S0 && s <= S1)) return false; const t = typVModeli(m, x);
  const S = zvislica(x, zv).B.map(p => p[0]), roh = fZ(x, zv ? Math.min(...S) : Math.max(...S)), sNou = k => (k[1] === 'hs' || k[1] === 'dv') && Math.abs(k[0] - roh) * (x.tvar.W.N[1] - x.tvar.W.N[0]) <= 3 ? [f, k[1]] : k;      // diagonála v rohu pri zvislici ide s ňou – je to jeden uzol
  zapisVypln(t, [...vyplnX(x).map(p => p.d ? p : {...p, a: sNou(p.a), b: sNou(p.b)}), {a: [f, 'dv'], b: [f, 'hs'], v: x.typ.di, oa: o, ob: o}]); t[zv ? 'bzp' : 'bzv'] = 1; return true;
}

// Dva druhy bodov (22. 12. používateľ, podľa programu, na ktorý je zvyknutý): MODRÉ na vonkajšej hrane = obrys väzníka (vrch horného, spodok dolného pásu), ČERVENÉ na osiach = spoločné uzly výplne.
// pás: konce (presah od obrysu stien), lomy a stredy úsekov; hrana C = vrch horného / spodok dolného pásu
const PASY = {hp: {C: 'H', lomy: 'hl', kon: ['hpv', 'hpp'], n: 'horného pásu'}, dp: {C: 'G', lomy: 'dl', kon: ['dpv', 'dpp'], n: 'dolného pásu'}};
const vlastnyLom = (x, p, s) => (x.typ[PASY[p].lomy] || []).findIndex(([f]) => Math.abs(f - fZ(x, s)) * (x.tvar.W.N[1] - x.tvar.W.N[0]) <= 1.5);
// zlom, ktorý robí valba: šikmý pás ide ponad vodorovný až po zlom strechy – bod je tam, kde má väzník naozaj roh (23. 12. používateľ: „ten modrý bod neviem, či je na dobrom mieste… over to“; na výrobných výkresoch je na konci šikmého pásu). Ťahá sa len dolu: výškou sa zloží spoj oboch pásov (naLome = s spoja)
const rohValby = (x, p, i) => { const q = p === 'hp' && (x.tvar.spicky || []).find(q => q.j === i), d = q && x.dreva.find(d => d.meno === 'hp' && d.kus === q.useky[0]); if (!d) return null; const zn = q.vlavo ? 1 : -1; return d.B.reduce((a, b) => zn * (b[0] - a[0]) > 0.5 || Math.abs(b[0] - a[0]) <= 0.5 && b[1] > a[1] ? b : a); };
function uchopyPasu(x, p, usek = null) {      // usek = len úchopy jedného kusu
  const D = PASY[p], C = x.tvar[D.C], os = s => vyskaV(C, s), n = C.length - 1, jeKus = i => x.dreva.some(d => d.meno === p && d.kus === i), roh = i => i && i < n ? rohValby(x, p, i) : null, out = C.map(([s], i) => roh(i) ? {kluc: p + 'B' + i, pas: p, lom: true, volny: true, s: roh(i)[0], z: roh(i)[1], naLome: s, od: C[i - 1][0], po: C[i + 1][0], vlastny: false, nazov: 'Roh ' + D.n} : i && i < n ? {kluc: p + 'B' + i, pas: p, lom: true, volny: true, s, z: os(s), od: C[i - 1][0], po: C[i + 1][0], vlastny: vlastnyLom(x, p, s) >= 0, nazov: 'Lom ' + D.n}
    : {kluc: p + 'E' + (i ? 1 : 0), pas: p, kon: i ? 1 : 0, s, z: os(s), presah: x.tvar.presah ? x.tvar.presah[p[0]][i ? 1 : 0] : null, nazov: 'Koniec ' + D.n}).filter((q, i) => jeKus(i - 1) || jeKus(i));      // zmazaný kus pásu ani zárez na podpere bodky nemá
  for (let i = 1; i <= n; i++) if (jeKus(i - 1) && C[i][0] - C[i - 1][0] > 200) { const s = (C[i - 1][0] + C[i][0]) / 2; out.push({kluc: p + 'M' + i, pas: p, stred: true, volny: true, s, z: os(s), od: C[i - 1][0], po: C[i][0], nazov: 'Nový lom ' + D.n}); }
  if (usek == null) return out; const [a, b] = [C[usek], C[usek + 1]].map(q => q ? q[0] : null); return a == null || b == null ? out : out.filter(q => q.s >= a - 1 && q.s <= b + 1);
}
// lom, ktorý po úprave leží na priamke a z oboch strán je rovnako vysoké drevo, zmizne – kusy sú zasa jedno rezivo (22. 12. používateľ); nový, práve vložený lom ostane
function bezZbytocnych(x, pas, L, vysky, novy) {
  const {W: {N}} = x.tvar, R = x.tvar[pas === 'hp' ? 'Rh' : 'Gz'], C = x.tvar[PASY[pas].C], sF = f => N[0] + f * (N[1] - N[0]), z = (s, d) => vyskaV(R, s) + (pas === 'hp' ? -Math.max(0, d) : d), zaklad = [C[0][0], ...R.map(p => p[0]).filter(s => s > C[0][0] + 1 && s < C[C.length - 1][0] - 1), C[C.length - 1][0]];
  const vys = f => { const q = (vysky || []).filter(k => f > k[0] && f < k[1]).pop(); return q ? q[2] : x.typ[pas]; };
  for (let i = 0; i < L.length; i++) { const [f, d] = L[i], s = sF(f); if (novy != null && Math.abs(f - novy) < 1e-9) continue; const naZaklade = zaklad.some(q => Math.abs(q - s) <= 1), B = [...zaklad.filter(q => !L.some(k => Math.abs(sF(k[0]) - q) <= 1)).map(q => [q, z(q, 0)]), ...L.map(([g, e]) => [sF(g), z(sF(g), e)])].sort((a, b) => a[0] - b[0]), j = B.findIndex(p => Math.abs(p[0] - s) < 1e-6), a = B[j - 1], b = B[j + 1];
    if (naZaklade ? d : !a || !b || Math.abs(a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]) - B[j][1]) > 1 || vys((f + (a[0] - N[0]) / (N[1] - N[0])) / 2) !== vys((f + (b[0] - N[0]) / (N[1] - N[0])) / 2)) continue; L.splice(i, 1); i = -1; }
  return L;
}
// koniec horného pásu vnútri strechy má v type vlastné číslo (hzv, hzp) – presah na odkvape toho istého typu (hpv, hpp) platí len na odkvape
const ZA = ['hzv', 'hzp'], vnutri = (x, pas, i) => pas === 'hp' && x.tvar.vnutorny[i];
export const presahKonca = (x, pas, i) => { const z = vnutri(x, pas, i) ? x.typ[ZA[i]] : null, k = PASY[pas].kon[i]; return z != null ? z : x.p[k] != null ? x.p[k] : x.typ[k]; };
// koniec pásu (presah od obrysu stien, null = podľa strechy). Hýbe sa len ten pás: dolný, ktorý šiel doteraz s horným, ostane, kde je; keď je horný znova pri okraji strechy a dolný tiež, idú zasa spolu
//   platí pre celý typ – vlastný presah tohto kusu (vaznik.js) sa tým zruší
export function nastavPresah(m, x, pas, i, v) {
  const t = typVModeli(m, x), p = m.prvky.find(q => q.id === x.p.id); if (p && pas === 'hp') delete p[PASY.hp.kon[i]];
  if (vnutri(x, pas, i)) { const bol = t[ZA[i]] != null; delete t[ZA[i]]; if (v > 0) t[ZA[i]] = v; if (v > 0 || v == null && bol) return; }
  const k = PASY[pas].kon[i], kd = PASY.dp.kon[i], d = x.tvar.presah.d[i], okraj = i ? x.tvar.R[x.tvar.R.length - 1][0] - x.tvar.W.N[1] : x.tvar.W.N[0] - x.tvar.R[0][0];
  if (v == null) delete t[k]; else t[k] = v; if (pas !== 'hp') return;
  if (v != null && t[kd] == null) t[kd] = Math.round(d); else if (v == null && x.tvar.uloz === 'sp' && t[kd] != null && Math.abs(t[kd] - okraj) <= 1) delete t[kd];
}
function zmenPas(m, x, q, s, z, chytit) {
  const D = PASY[q.pas], t = typVModeli(m, x), {N} = x.tvar.W;
  if (q.kon != null) { if (!x.tvar.presah) return false; const okraj = vnutri(x, q.pas, q.kon) ? N[q.kon] : q.kon ? x.tvar.R[x.tvar.R.length - 1][0] : x.tvar.R[0][0]; nastavPresah(m, x, q.pas, q.kon, Math.abs(s - okraj) <= chytit && (q.pas === 'hp' || (m.prvky.find(p => p.typ === 'strecha' && p.pd === x.p.pd) || {}).uloz === 'sp') ? null : Math.round(q.kon ? s - N[1] : N[0] - s)); return true; }
  if (q.naLome != null) s = q.naLome; s = Math.max(q.od + 50, Math.min(q.po - 50, s)); if (!(s > q.od && s < q.po)) return false;
  let d = q.naLome != null ? vyskaV(x.tvar.Rh, s) - z : q.pas === 'hp' ? vyskaV(x.tvar.Rh, s) - (vyskaV(x.tvar.H, q.s) + z - q.z) : vyskaV(x.tvar.G, q.s) + z - q.z - vyskaV(x.tvar.Gz, s); if (Math.abs(d) <= chytit) d = 0; d = Math.round(q.pas === 'hp' ? Math.max(0, d) : d);
  const L = (x.typ[D.lomy] || []).slice(), i = q.lom ? vlastnyLom(x, q.pas, q.s) : -1; if (i >= 0) L.splice(i, 1); const je = vlastnyLom({...x, typ: {[D.lomy]: L}}, q.pas, s); if (je >= 0) L.splice(je, 1); L.push([fZ(x, s), d]);
  // prvé zdvihnutie dolného pásu: na krajných stenách ostane ležať (lom na vnútornom okraji pomúrnice), dvíha sa až medzi nimi
  const nove = [s]; if (q.pas === 'dp' && d && !(x.typ.dl || []).length && x.tvar.opory.length > 1) { const O = x.tvar.opory, l = Math.min(...O.map(o => o.s1)), p = Math.max(...O.map(o => o.s0)); if (s > l + 50 && s < p - 50) { L.push([fZ(x, l), 0], [fZ(x, p), 0]); nove.push(l, p); } }
  t[D.lomy] = bezZbytocnych(x, q.pas, L.sort((a, b) => a[0] - b[0]), t[q.pas[0] + 'k'], q.stred ? fZ(x, s) : null); if (!t[D.lomy].length) delete t[D.lomy];
  const zo = q.lom && q.naLome == null && !zlomyStrechy(x, q.pas).some(k => Math.abs(k - q.s) <= 2) ? q.s : null; vyplnZlomov(x, t, q.pas, nove.map((n, i) => [i ? null : zo, n]));      // zlom, ktorý robí strecha alebo schod, ostáva na mieste aj so svojím uzlom
  return true;
}
// pás pre model/vyplnZlomov.js: podpory má len dolný; zlomy, ktoré sa nedajú posunúť, robí strecha (horný) alebo schod (dolný)
const zlomyStrechy = (x, pas) => x.tvar[pas === 'hp' ? 'Rh' : 'Gz'].slice(1, -1).map(p => p[0]);
export const prePas = (x, pas) => ({W: x.tvar.W, pas: pas[0], v: x.typ.di, podpory: pas === 'dp' ? x.tvar.opory.map(o => (o.s0 + o.s1) / 2) : [], zlomy: zlomyStrechy(x, pas)});
// vlastná výplň ide so zlomami pásu: Z = [[odkiaľ | null = nový, kam]…]; volá sa, keď sú nové zlomy už v type t
export function vyplnZlomov(x, t, pas, Z) {
  if (!x.typ.pruty) return; const {N} = x.tvar.W, hp = pas === 'hp', o = prePas(x, pas), L = (t[PASY[pas].lomy] || []).map(([f, d]) => ({s: N[0] + f * (N[1] - N[0]), d})), dz = s => { const q = L.find(k => Math.abs(k.s - s) <= 1); return !q ? 0 : hp ? vyskaV(x.tvar.Rh, s) - q.d - vyskaV(x.tvar.H, s) : vyskaV(x.tvar.Gz, s) + q.d - vyskaV(x.tvar.G, s); };
  zapisVypln(t, Z.reduce((P, [s0, s]) => vyplnKZlomu(P, {...o, len: L.length > MALO_ZLOMOV + 2, dz: dz(s), zlomy: [...o.zlomy, ...L.map(k => k.s)].filter(k => Math.abs(k - s) > 1)}, s0, s), vyplnX(x)));      // + 2 = zlomy pri krajných stenách
}

// pripojenie konca prúta v uzle (styk.js): co 'p' = tento koniec ide celý (v true) alebo sa zareže, 'o' = čo ide uzlom ('s' os, 'l' / 'p' hrana), null = podľa pravidla, 'z' = zárez vodorovného pásu pod valbou (zarez.js – platí pre všetky prúty, ktoré pri ňom končia)
export function nastavStyk(P, x, i, kon, co, v) {
  const d = x.dreva.find(q => q.i === i), S = d && d.styk && d.styk[kon]; if (!S || !P[i]) return;
  if (co === 'o') { if (v) P[i]['o' + kon] = v; else delete P[i]['o' + kon]; return; }
  if (co === 'z') { const K = klinUzla(x.tvar.kliny, d.uz[kon === 'a' ? 0 : 1][0]); for (const q of x.dreva) if (q.uz && P[q.i]) ['a', 'b'].forEach((c, j) => { if (P[q.i][c][1] === 'hs' && K && klinUzla([K], q.uz[j][0])) { if (v) delete P[q.i]['b' + c]; else P[q.i]['b' + c] = 1; } }); return; }
  delete P[i]['p' + kon]; for (const s of S.susedia) delete P[s.i]['p' + s.kon]; const c = v ? {i, kon} : v === false ? S.susedia[0] : null; if (c) P[c.i]['p' + c.kon] = 1;
}
// zmazanie celého vybratého druhu: nakreslené prúty preč, voliteľná časť typu sa vypne; čo väzba musí mať (pásy, krokvy, väznica), sa zmazať nedá → null
const VOLITELNE = {krov: {'klieština': ['kl', 'kl'], 'hambálok': ['ham'], 'väzný trám': ['tram'], 'stĺpik': ['stl'], 'vzpera': ['vzp']}, vaznica: {'stĺpik': ['stlpiky'], 'pásik': ['pasiky']}};
export function zmazDruh(x, druh) {
  const V = (VOLITELNE[x.p.typ] || {})[druh], zn = druh === 'di' || druh === 'prút' ? null : (V || [])[1]; if (!V && druh !== 'di' && druh !== 'prút') return null;
  return m => { const t = typVModeli(m, x); if (V) t[V[0]] = false; if (x.tvar.W && zn !== undefined) zapisVypln(t, vyplnX(x).filter(p => (p.d || null) !== zn)); };
}
export const vyskaKusu = (x, p, u) => x.tvar.vysky[p][u];
export function zmenVyskuKusu(m, x, p, u, v) { const C = x.tvar[PASY[p].C], a = fZ(x, C[u][0]), b = fZ(x, C[u + 1][0]), t = typVModeli(m, x), k = p[0] + 'k', L = (t[k] || []).filter(q => (q[0] + q[1]) / 2 < a || (q[0] + q[1]) / 2 > b); t[k] = [...L, [a, b, v]]; }

// výška hociktorého dreva väzby a zmena výšky viacerých naraz (prút má vlastnú, kus pásu tiež; koncová zvislica ide podľa typu)
const jePas = d => d.i == null && !!PASY[d.meno];
export const vyskaDreva = (x, d) => jePas(d) ? vyskaKusu(x, d.meno, d.kus) : d.i != null && (x.typ.pruty || [])[d.i] ? x.typ.pruty[d.i].v : x.typ.di;
export function zmenVyskyKusov(m, x, L, v) { const I = new Set(L.map(d => d.i)); if (L.some(d => d.i != null)) zapisVypln(typVModeli(m, x), vyplnX(x).map((p, i) => I.has(i) ? {...p, v} : p)); for (const d of L.filter(jePas)) zmenVyskuKusu(m, x, d.meno, d.kus, v); }

// miesta delenia pásu na kusy (delenie.js): ťahajú sa po páse, chytajú sa na rozumné dĺžky od ktoréhokoľvek konca (470, 970 … 4970)
const uchopySpojov = (x, pas) => (x.delenie || []).filter(q => q.pas === pas && !q.ciapka).flatMap(q => q.spoje.map((b, j) => ({kluc: pas + 'S' + q.usek + '.' + j, spoj: {pas, usek: q.usek, j, l: b.l, L: q.L}, s: b.A[0], z: b.A[1], sm: (q.spoje[0].A[0] - (q.zac || [0])[0]) / q.spoje[0].l, nazov: 'Delenie ' + PASY[pas].n})));
function nastavSpoj(m, x, {pas, usek, j}, l) { const k = pas === 'hp' ? 'sh' : 'sd', D = x.delenie.filter(q => q.pas === pas && !q.ciapka), t = typVModeli(m, x), q = D.find(d => d.usek === usek); if (!q || !(l > 0 && l < q.L)) return false; t[k] = D.flatMap(d => d.spoje.map((b, i) => [d.usek, d === q && i === j ? Math.round(l) : Math.round(b.l)])); return true; }
function zmenSpoj(m, x, q, s, chytit) { const {spoj} = q, C = chytit < 0 ? [] : dovolene(spoj.L, m.rezivo).flatMap(d => [d, spoj.L - d]), l = spoj.l + (s - q.s) / q.sm; return nastavSpoj(m, x, spoj, C.length ? C.reduce((a, b) => Math.abs(b - l) < Math.abs(a - l) ? b : a) : l); }

export const DRUHY = {
  vaznik: {skupiny: [['hp', 'Horný pás'], ['dp', 'Dolný pás'], ['di', 'Diagonály'], ['čiapka', 'Čiapka'], POM], druhDreva: d => d.meno === 'zv' ? 'di' : d.meno,
    uchopy: (x, v) => sKoncami(x, v, [...['hp', 'dp'].flatMap(p => uchopyPasu(x, p).filter(q => !q.stred)), ...(PASY[v.druh] && v.prut == null ? uchopyPasu(x, v.druh, v.usek).filter(q => q.stred) : []), ...uzly(x, 'h', 'hornom páse'), ...uzly(x, 'd', 'dolnom páse'), ...krajeZvislic(x), ...(PASY[v.druh] && v.prut == null ? uchopySpojov(x, v.druh) : [])]),
    retaze: (x, v) => [v.druh === 'hp' ? x.tvar.H.map(p => p[0]) : x.tvar.uzly.h.map(q => q.s), v.druh === 'dp' ? x.tvar.G.map(p => p[0]) : x.tvar.uzly.d.map(q => q.s)], spodok: x => Math.min(x.tvar.z0, ...x.tvar.G.map(p => p[1])),
    zmena(m, x, q, s, z, chytit) { if (q.cely) return zmenCely(m, x, q, s); if (q.prut) return zmenKoniec(m, x, q, s, z); if (q.zv != null) return zmenZvislicu(m, x, q, s); if (q.spoj) return zmenSpoj(m, x, q, s, chytit); if (q.pas) return zmenPas(m, x, q, s, z, chytit); return zmenUzol(m, x, q, s); },
    zmazUchop(m, x, q) { const D = q.lom && PASY[q.pas], i = D ? vlastnyLom(x, q.pas, q.s) : -1; if (i < 0) return; const t = typVModeli(m, x); t[D.lomy] = t[D.lomy].filter((_, j) => j !== i); if (!t[D.lomy].length) delete t[D.lomy]; }},
  // väznice sa posúvajú do strán aj na výšku; tesne pri krokve sa chytia na dosadnutie. Vybratá časť plnej väzby (hambálok, klieštiny, stĺpik, vzpera) má ťahadlo – mení číslo typu
  krov: {skupiny: [['krokva', 'Krokvy'], ['hambálok', 'Hambálok'], ['klieština', 'Klieštiny'], ['väzný trám', 'Trám'], ['stĺpik', 'Stĺpiky'], ['vzpera', 'Vzpery'], ['prút', 'Prúty'], ['vaz', 'Väznice'], POM], druhDreva: d => d.meno,
    uchopy: (x, v) => sKoncami(x, v, [...uzly(x, 'h', 'krokve'), ...x.tvar.vaznice.map(w => ({kluc: w.x.p.id, vaznica: true, s: w.s, z: w.z - w.x.typ.v / 2, volny: true, vrch: w.x.p.z, nazov: 'Väznica ' + w.x.znacka})), ...x.tvar.tahadla.filter(t => t.meno === v.druh).map((t, i) => ({kluc: 't' + t.k + i, vlastnost: t.k, s: t.s, z: t.z, smer: t.smer, na: t.na, volny: true, nazov: NAZOV_TAHADLA[t.k]}))]),
    retaze: x => [x.tvar.uzly.h.map(q => q.s), x.tvar.vaznice.map(v => v.s)], spodok: x => Math.min(x.tvar.zU, ...x.tvar.opory.map(o => o.zs)), zmazUchop() {},
    zmena(m, x, q, s, z, chytit) { if (q.cely) return zmenCely(m, x, q, s); if (q.prut) return zmenKoniec(m, x, q, s, z); if (q.uzol) return zmenUzol(m, x, q, s); if (q.vlastnost) { typVModeli(m, x)[q.vlastnost] = Math.max(0, Math.round(x.typ[q.vlastnost] + q.smer[0] * (s - q.s) + q.smer[1] * (z - q.z))); return true; }
      const w = m.prvky.find(p => p.id === q.kluc), o = x.tvar.vaznice.find(v => v.x.p.id === q.kluc), c = o ? skalar(x.u, o.x.n) : 0; if (!w || !(s > x.tvar.S[0] && s < x.tvar.S[1]) || Math.abs(c) < 0.1) return false;
      const d = (s - o.s) * c, r = b => plus(b, o.x.n, d).map(Math.round); w.a = r(w.a); w.b = r(w.b); w.z = Math.round(q.vrch + z - q.z);
      if (chytit) { const zd = dosadnutie(m.prvky, m.typy, m.podlazia, w); if (zd != null && Math.abs(zd - w.z) <= chytit) w.z = zd; } return true; }},
  vaznica: {skupiny: [['väznica', 'Väznica'], ['stĺpik', 'Stĺpiky'], ['pásik', 'Pásiky']], druhDreva: d => d.meno, uchopy: () => [], retaze: x => [[], x.tvar.stlpiky], spodok: x => x.tvar.z0, zmena: () => false, zmazUchop() {}},
  stena: STENA,      // drevená stena má vlastnú kresbu, nástroje aj panel (stena.js)
};
// koľko kusov druhu na väzbe naozaj je (ponuka prvkov ukáže len tie)
export const jeNaVazbe = (x, k) => DRUHY[x.p.typ].pocet ? DRUHY[x.p.typ].pocet(x, k) : k === 'pom' ? x.tvar.opory.filter(o => o.pom).length : k === 'vaz' ? x.tvar.vaznice.length : x.dreva.filter(d => DRUHY[x.p.typ].druhDreva(d) === k && !d.cast).length;
