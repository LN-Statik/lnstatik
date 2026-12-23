// Okná a dvere = časti steny (murovanej aj drevenej): posun, kópia, zmazanie aj zrkadlenie steny ich nesie so sebou.
//   stena.otvory [{id: 'o1', d: 'okno' | 'dvere', s (od bodu a steny po bližší okraj, mm po stene), w (šírka), h (výška), p (parapet – spodok nad spodkom steny), pr? (výška prekladu, inak podľa typu), ram? (orámovanie v drevenej stene, inak podľa typu – ramOtvoru.js), pk? (preklad v murovanej stene – preklady.js),
//     kr (krídla: 1 | 2 | 0 = pevné okno / priechod bez dverí | 's' posuvné), zav ('a' | 'b' – pánty bližšie k začiatku / koncu steny), str (1 | −1 – otvára sa doľava / doprava od smeru a → b)}]
//   Otvor má v appke vlastné id „stena:o1“ (dá sa vybrať sám). Rozmery sú svetlosť v stene (hrubý otvor); pri drevenej stene medzi krátkymi stojkami.
// Vlastník: tento súbor; zvonka OTVOR, OTVOR_DNU, PONUKA {okno, dvere} → [[šírka, výška, parapet]…], idOtvoru, jeOtvor, rozlozOtvor, idyOtvorov, najdiOtvor(prvky, id) → {w, o} | null, platneOtvory(w), chybyOtvorov(w, od, po, vrch) → [{o, t}],
//   medzeOtvoru(w, o, od, po) → [vľavo, vpravo] voľné miesto k susednému otvoru alebo ku koncu, zmenOtvor(w, id, fn), drzOtvory(prvky, fn) (stena sa predĺži alebo skráti a otvory ostanú na mieste),
//   kvadre(w, od, po, vrch) → [{s0, s1, z0, z1}] hmota murovanej steny okolo otvorov, zmazOtvory, premenOtvor(prvky, id, f), kopirujOtvor(prvky, id, f) → id, useky(w, od, po) → plné časti steny medzi otvormi.
import {posunKusy} from './kusySteny.js';
import {platnyRam} from './ramOtvoru.js';
import {posunute} from './castiPoStene.js';
import {odcitaj, jednotkovy, plus, skalar, dlzka} from './rovina.js';

export const PONUKA = {
  okno: [[600, 600, 1800], [900, 1200, 1200], [1200, 1200, 1200], [1200, 1500, 900], [1500, 1500, 900], [2100, 1500, 900], [2400, 2400, 0]],
  dvere: [[700, 2100, 0], [800, 2100, 0], [900, 2100, 0], [1000, 2100, 0], [1600, 2100, 0], [1100, 2400, 0], [1750, 2400, 0]],
};
// predvolené rozmery nástrojov: v obvodovej stene sú okná aj dvere hore v jednej výške (tak ich majú všetky jeho výkresy), vnútorné dvere sú nižšie – DREVODOM.md
export const OTVOR = {okno: {w: 1200, h: 1500, p: 900, kr: 1}, dvere: {w: 1100, h: 2400, p: 0, kr: 1}}, OTVOR_DNU = {okno: {w: 900, h: 1200, p: 900}, dvere: {w: 900, h: 2100, p: 0}};
const ODDEL = ':o', KRIDLA = [0, 1, 2, 's'], NAJMENEJ = 100;      // mm: menší otvor nemá zmysel
export const idOtvoru = (w, o) => w.id + ':' + o.id, jeOtvor = id => typeof id === 'string' && id.includes(ODDEL), rozlozOtvor = id => { const i = id.indexOf(':'); return {stena: id.slice(0, i), otvor: id.slice(i + 1)}; };
export const idyOtvorov = w => (w.otvory || []).map(o => idOtvoru(w, o));
export const najdiOtvor = (prvky, id) => { const {stena, otvor} = rozlozOtvor(id), w = prvky.find(p => p.id === stena), o = w && (w.otvory || []).find(x => x.id === otvor); return o ? {w, o} : null; };
const noveId = L => 'o' + (1 + L.reduce((n, x) => Math.max(n, +x.id.slice(1) || 0), 0)), smer = w => jednotkovy(odcitaj(w.b, w.a));

// kontrola pri otvorení súboru: nezmyselné otvory preč, chýbajúce vlastnosti doplní
export function platneOtvory(w) {
  if (!Array.isArray(w.otvory)) { delete w.otvory; return; } const kladne = v => Number.isFinite(v) && v >= NAJMENEJ && v < 1e5, videne = new Set();
  w.otvory = w.otvory.filter(o => o && /^o\d+$/.test(o.id) && !videne.has(o.id) && videne.add(o.id) && (o.d === 'okno' || o.d === 'dvere') && Number.isFinite(o.s) && kladne(o.w) && kladne(o.h)).map(o => ({id: o.id, d: o.d, s: o.s, w: o.w, h: o.h, p: Number.isFinite(o.p) && o.p >= 0 ? o.p : 0, kr: KRIDLA.includes(o.kr) ? o.kr : 1, zav: o.zav === 'b' ? 'b' : 'a', str: o.str === -1 ? -1 : 1, ...(o.pr > 0 && o.pr < 2000 ? {pr: o.pr} : {}), ...(o.pk && typeof o.pk === 'object' ? {pk: o.pk} : {}), ...(platnyRam(o.ram) ? {ram: platnyRam(o.ram)} : {})}));
  if (!w.otvory.length) delete w.otvory;
}
export const podlaPolohy = w => (w.otvory || []).slice().sort((p, q) => p.s - q.s);
// čo je zle s otvormi v stene, ktorá po stene siaha od–po a je vysoká vrch (murovaná; rám drevenej steny si to kontroluje sám – ram.js)
export function chybyOtvorov(w, od, po, vrch) {
  const L = podlaPolohy(w); return L.flatMap((o, i) => [o.s < od - 0.5 || o.s + o.w > po + 0.5 ? {o: o.id, t: 'otvor je mimo steny alebo zasahuje do rohu'} : null, L.slice(0, i).some(q => o.s < q.s + q.w - 0.5 && o.p < q.p + q.h - 0.5 && q.p < o.p + o.h - 0.5) ? {o: o.id, t: 'otvory idú cez seba'} : null, o.p + o.h > vrch + 0.5 ? {o: o.id, t: 'otvor je vyšší ako stena'} : null].filter(Boolean));
}
export function medzeOtvoru(w, o, od, po) { const I = (w.otvory || []).filter(x => x.id !== o.id), stred = o.s + o.w / 2, l = Math.max(od, ...I.filter(x => x.s + x.w / 2 <= stred).map(x => x.s + x.w)), p = Math.min(po, ...I.filter(x => x.s + x.w / 2 > stred).map(x => x.s)); return [o.s - l, p - o.s - o.w]; }
// plné časti steny medzi otvormi, ktoré siahajú cez výšku z (bez z cez hociktorú): [[od, do]…]
export function useky(w, od, po, z = null) { const U = []; let s = od; for (const o of podlaPolohy(w)) { if (z != null && !(o.p < z && o.p + o.h > z)) continue; const a = Math.max(od, o.s), b = Math.min(po, o.s + o.w); if (b <= a) continue; if (a > s) U.push([s, a]); s = Math.max(s, b); } if (po > s) U.push([s, po]); return U; }

// murovaná stena s otvormi ako kvádre: stĺpce medzi otvormi a časti pod a nad nimi [{s0, s1, z0, z1}] (z od spodku steny)
export function kvadre(w, od, po, vrch) {
  const O = w.otvory || [], S = [...new Set([od, po, ...O.flatMap(o => [o.s, o.s + o.w]).filter(s => s > od && s < po)])].sort((p, q) => p - q);
  return S.slice(1).flatMap((s1, i) => { const s0 = S[i], m = (s0 + s1) / 2, K = []; let z = 0; for (const o of O.filter(o => o.s < m && o.s + o.w > m).sort((p, q) => p.p - q.p)) { if (o.p > z) K.push({s0, s1, z0: z, z1: Math.min(o.p, vrch)}); z = Math.max(z, o.p + o.h); } if (vrch > z) K.push({s0, s1, z0: z, z1: vrch}); return K; });
}

export const zmenOtvor = (w, id, fn) => { const o = (w.otvory || []).find(x => x.id === id); if (o) { fn(o); o.w = Math.max(NAJMENEJ, Math.round(o.w)); o.h = Math.max(NAJMENEJ, Math.round(o.h)); o.p = Math.max(0, Math.round(o.p)); o.s = Math.round(o.s); } return o; };
export const pridajOtvor = (w, o) => { w.otvory = (w.otvory || []).concat([{...o, id: noveId(w.otvory || [])}]); return w.otvory[w.otvory.length - 1]; };
export function zmazOtvory(prvky, ids) { for (const id of ids) { if (!jeOtvor(id)) continue; const {stena, otvor} = rozlozOtvor(id), w = prvky.find(p => p.id === stena); if (w && w.otvory) { w.otvory = w.otvory.filter(o => o.id !== otvor); if (!w.otvory.length) delete w.otvory; } } }
// premena samostatne vybratého otvoru (posun, otočenie, zrkadlenie: f(bod) → bod): jeho stred sa premení a priemetom ostane na svojej stene; pánty a strana otvárania sa pri zrkadlení vymenia
export function premenOtvor(prvky, id, f) { const N = najdiOtvor(prvky, id); if (!N) return; const {w, o} = N, u = smer(w), M = plus(w.a, u, o.s + o.w / 2), opacne = v => skalar(odcitaj(f(plus(M, v, 1000)), f(M)), v) < -1; if (opacne(u)) o.zav = o.zav === 'a' ? 'b' : 'a'; if (opacne([-u[1], u[0]])) o.str = -o.str; o.s = Math.round(skalar(odcitaj(f(M), w.a), u) - o.w / 2); }
export function kopirujOtvor(prvky, id, f) { const N = najdiOtvor(prvky, id); if (!N) return null; const o = pridajOtvor(N.w, {...N.o}); premenOtvor(prvky, idOtvoru(N.w, o), f); return idOtvoru(N.w, o); }

// Zmena, ktorá steny predlžuje, skracuje alebo natáča (ťahanie konca, posun susednej steny, dĺžka, iný líc): poloha sa ukladá od bodu a, preto sa po jeho pohnutí prepočíta tak, aby otvor ostal v dome na tom istom mieste.
//   Celá stena posunutá bez zmeny dĺžky si otvory nesie so sebou. Rovnako sa držia ručné stojky a vlastné kusy drevenej steny (stena.st, stena.k) a časti venca a základu (castiPoStene.js).
export function drzOtvory(prvky, fn) {
  const S = prvky.filter(p => p.typ === 'stena' && (p.otvory || p.st || p.k || p.ven && p.ven.dalsie || p.zak && p.zak.dalsie)).map(w => ({w, a: w.a.slice(), b: w.b.slice()})), v = fn();
  for (const {w, a, b} of S) { const da = odcitaj(w.a, a), db = odcitaj(w.b, b); if (dlzka(da) < 0.01 || dlzka(odcitaj(da, db)) < 1) continue;
    const u0 = jednotkovy(odcitaj(b, a)), u = smer(w), nove = dlzka(db) < 0.01 ? s => s + dlzka(odcitaj(w.b, w.a)) - dlzka(odcitaj(b, a)) : s => skalar(odcitaj(plus(a, u0, s), w.a), u);      // pevný koniec b: vzdialenosť od neho; inak kolmý priemet
    for (const x of [...(w.otvory || []), ...(w.st || [])]) x.s = Math.round(nove(x.s)); posunKusy(w, nove); for (const k of ['ven', 'zak']) if (w[k]) w[k] = posunute(w[k], nove, dlzka(odcitaj(w.b, w.a))); }
  return v;
}
