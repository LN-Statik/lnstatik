// Čo sa mení spolu: kusy krovu s rovnakou značkou a nič iné (25. 12. používateľ: „ak mám rovnaké väzníky V4.. tak sa bude meniť len to.. inak to potom nebude pre mňa kontrolovateľné“).
//   Rozmery a výplň kusa sú v type (m.typy); ten istý typ môžu mať aj kusy iného tvaru, teda s inou značkou. Pred zmenou preto každá značka dotknutého typu dostane vlastný typ so svojím číslom – zmenené kusy majú svoj, ostatné sa nepohnú a značky na výkrese ostanú.
//   V1.1 a V1.2 je ten istý väzník s opačnými úkosmi, 2×V8 je V8 z dvoch vrstiev – menia sa spolu. Čo sa ešte len nakreslí, má nastavenia nástroja; nakreslené kusy sa nimi nemenia.
// Vlastník: tento súbor (čistý výpočet); C = Map(id prvku → číslo na výkrese bez .1/.2 a počtu vrstiev) – dáva ho cislovanie.js, kus bez neho má číslo svojho typu.
//   Zvonka cislaModelu(V) → C všetkých kusov, znackaPrvku(C, p) → „V4“, znackaVazby(x) → to isté pre vypočítaný kus, obsahTypu(typ) → podpis nastavení bez čísla typu, spolocnyTyp(typy) → jeden typ, kde rôzne hodnoty sú null (rozne = Set ich mien),
//   rovnake(m, C, ids) → [id…] všetkých kusov s rovnakou značkou, spoluS(m, x) → [id…] kusov, ktoré sa menia s kusom x (x.lenTento = len on), volneId(m, predpona, C) → číslo, ktoré nemá typ ani značka,
//   typNaZmenu(m, C, ids, typy?) → [typ…] len kusov ids (typy = nastavenia tých kusov, ktorých typ ešte nie je v modeli), typyKusa(m, x) → typNaZmenu pre kusy, ktoré sa menia s x, typNovych(m, C, typ) → typ, ktorý nemá žiadny nakreslený kus.
import {predpona, znackaTypu} from './druhy.js';

const kopia = x => JSON.parse(JSON.stringify(x)), cislo = z => +(/(\d+)$/.exec(z) || [0, 0])[1];
const poSkupinach = (L, k) => { const M = new Map(); for (const p of L) (M.get(k(p)) || M.set(k(p), []).get(k(p))).push(p); return [...M.values()]; };

export const cislaModelu = V => new Map(V.filter(x => x.cisla).map(x => [x.p.id, x.cisla.get(x.p.id)]));
export const znackaPrvku = (C, p) => C && C.get(p.id) || znackaTypu(p.tid);
export const znackaVazby = x => znackaPrvku(x.cisla, x.p);
export const obsahTypu = t => predpona(t.id) + JSON.stringify(Object.keys(t).filter(k => k !== 'id').sort().map(k => [k, t[k]]));
export function spolocnyTyp(T) {
  const o = {id: T[0].id, rozne: new Set()}, znak = v => JSON.stringify(v);
  for (const k of new Set(T.flatMap(t => Object.keys(t)))) if (k !== 'id') { if (T.every(t => znak(t[k]) === znak(T[0][k]))) o[k] = T[0][k]; else { o[k] = null; o.rozne.add(k); } }
  return o;
}

export function rovnake(m, C, ids) {
  const je = new Set(ids), kluc = p => p.typ + znackaPrvku(C, p), P = m.prvky.filter(p => p.tid), Z = new Set(P.filter(p => je.has(p.id)).map(kluc)); return P.filter(p => Z.has(kluc(p))).map(p => p.id);
}
export const spoluS = (m, x) => x.lenTento ? [x.p.id] : rovnake(m, x.cisla, [x.p.id]);
export function volneId(m, pred, C) {
  const rod = id => predpona(znackaTypu(id)), L = [...m.typy.map(t => t.id), ...(C ? C.values() : [])].filter(id => rod(id) === rod(pred + 1)); return pred + (1 + L.reduce((n, id) => Math.max(n, cislo(id)), 0));
}

export function typNaZmenu(m, C, ids, typy = []) {
  const je = new Set(ids), P = m.prvky.filter(p => p.tid), moje = P.filter(p => je.has(p.id)), typ = id => m.typy.find(t => t.id === id), znacka = p => znackaPrvku(C, p);
  const novy = (t, id) => { const n = {...kopia(t), id}; m.typy.push(n); return n; }, daj = (L, t) => L.forEach(p => { p.tid = t.id; });
  const spolocne = () => { const T = new Set(P.filter(p => !je.has(p.id)).map(p => p.tid)); return moje.filter(p => T.has(p.tid)); };      // z kusov ids tie, ktorých typ má aj niekto iný
  if (typy.length) for (const p of moje) if (!typ(p.tid)) novy(typy.find(t => t.id === p.tid) || typy[0], p.tid);
  // rovnaké kusy môžu mať typy s iným číslom (a tými istými nastaveniami) – dostanú jeden, aby ostali rovnaké
  for (const L of poSkupinach(moje, p => p.typ + znacka(p))) daj(L, typ((L.find(p => znackaTypu(p.tid) === znacka(p)) || L[0]).tid));
  // každá značka typu, ktorý majú aj iné kusy, dostane typ so svojím číslom
  const T = new Set(spolocne().map(p => p.tid));
  for (const L of poSkupinach(P.filter(p => T.has(p.tid)), p => p.tid + ' ' + znacka(p))) { const t = typ(L[0].tid), z = znacka(L[0]); if (znackaTypu(t.id) === z) continue;
    const ma = m.typy.filter(q => znackaTypu(q.id) === z); daj(L, ma.find(q => obsahTypu(q) === obsahTypu(t)) || novy(t, ma.length ? volneId(m, predpona(t.id), C) : predpona(t.id) + cislo(z))); }
  // z kusov s rovnakou značkou sa mení len časť: dostane nové číslo
  for (const L of poSkupinach(spolocne(), p => p.tid)) daj(L, novy(typ(L[0].tid), volneId(m, predpona(L[0].tid), C)));
  return [...new Set(moje.map(p => p.tid))].map(typ);
}
export const typyKusa = (m, x) => typNaZmenu(m, x.cisla, spoluS(m, x), [x.typ]);
export function typNovych(m, C, typ) {
  const t = m.typy.find(q => q.id === typ.id); if (t && !m.prvky.some(p => p.tid === t.id)) return t; const n = {...kopia(t || typ), id: t ? volneId(m, predpona(t.id), C) : typ.id}; m.typy.push(n); return n;
}
