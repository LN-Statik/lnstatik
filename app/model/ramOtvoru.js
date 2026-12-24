// Orámovanie okna a dverí v drevenej stene: priebežné stĺpiky, stĺpiky pod prekladom, kde je preklad a na čom leží, priečka nad otvorom a pod ním. Ako sa to robí u nás aj inde a odkiaľ to je: DETAILY_STENY.md.
//   Nastavenie je v type steny (typ.ram = {okno: {…}, dvere: {…}}) a pri otvore sa ukladá len odchýlka (otvor.ram): {v (vzor), k (priebežných stĺpikov z každej strany, 1 – 2), n (stĺpikov pod prekladom z každej strany, 0 – 3), pa (parapetných priečok na sebe, 1 – 2), kr (krajné stĺpiky pod parapetom), prah (dolný prah ide aj cez dvere),
//     z (zapustenie prekladu, mm), m (medzera medzi prekladom a priečkou, mm)}
//   Vzor môže byť aj vlastný (v = 'DO…', detailOtvoru.js) – z nastavení platí preň len prah cez dvere a výška prekladu, keď ju jeho preklad berie z typu; ostatné je v jeho kusoch.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka VZORY_OTVORU [[kľúč, názov, opis]…], vsetkyVzoryOtvoru(typy) → [[kľúč, názov, opis, kusy?]…] (aj vlastné projektu), ramOtvoru(typ, otvor, typy projektu) → {v, k, n, np (priečok nad otvorom), pa, kr, prah, z, m, preklad: 'otvor' (hneď nad ním) | 'vrch' (pod horným prahom) | null, uloz: 'stlp' | 'zarez' | 'kov', vlastny? (kusy vlastného orámovania)},
//   kusyOtvoru(r) → kusy (detailOtvoru.js) spôsobu r z ramOtvoru, rozmeryOtvoru(typ, otvor) → M pre detailOtvoru.js (bez výšok prahov), vedlaOtvoru(typ, otvor, typy) → [mm vľavo, mm vpravo] (miesto popri otvore bez priebežných stĺpikov), platnyRam(r) → {…} | undefined, zmenRam(otvor, typ, typy, kľúč, hodnota | null) (čo je rovnaké ako v type, sa neukladá), zmenRamTypu(typ, 'okno' | 'dvere', kľúč, hodnota | null).
import {zostavOtvor} from './detailOtvoru.js';
import {druhDetailu} from './detailSteny.js';

export const VZORY_OTVORU = [
  ['klas', 'Klasické', 'preklad hneď nad otvorom, leží na krátkych stĺpikoch'],
  ['dvoj', 'Zdvojené', 'dva stĺpiky pod prekladom z každej strany – široký otvor alebo veľké zaťaženie'],
  ['vrch', 'Preklad hore', 'preklad pod horným prahom, nad otvorom len priečka s krátkymi stĺpikmi'],
  ['sev', 'S priečkou', 'pod prekladom samostatná priečka s medzerou, aby sa priehyb prekladu neopieral o okno'],
  ['zap', 'Zapustený', 'preklad zapustený do priebežných stĺpikov, bez krátkych'],
  ['kov', 'V kovaní', 'preklad v strmeňoch medzi priebežnými stĺpikmi, bez krátkych'],
  ['bez', 'Bez prekladu', 'len priečky medzi stĺpikmi – nenosná stena alebo hrazdenie'],
  ['stare', 'Všetko dvojité', 'dvojité stĺpiky aj priečky bez prekladu – ako staré ľahké steny v USA'],
];
const ZAKLAD = {k: 1, n: null, np: 0, pa: 1, kr: false, z: 20, m: 10, preklad: 'otvor', uloz: 'stlp'};      // n null = počet z typu steny (typ.trn)
const VZOR = {klas: {}, dvoj: {n: 2}, vrch: {preklad: 'vrch', np: 1}, sev: {np: 1}, zap: {n: 0, uloz: 'zarez'}, kov: {n: 0, uloz: 'kov'}, bez: {n: 0, np: 1, preklad: null}, stare: {k: 2, n: 0, np: 2, pa: 2, preklad: null}};
const MEDZE = {k: [1, 2], n: [0, 3], pa: [1, 2], z: [5, 60], m: [0, 100]};

const jeVlastne = id => druhDetailu(id) === 'otvor', vlastne = typy => (typy || []).filter(t => jeVlastne(t.id));
export const vsetkyVzoryOtvoru = typy => VZORY_OTVORU.concat(vlastne(typy).map(t => [t.id, t.n, 'vlastné orámovanie', t.K]));
export function ramOtvoru(t, o, typy) {
  const T = (t.ram || {})[o.d] || {}, O = o.ram || {}, v0 = O.v || T.v || 'klas', D = jeVlastne(v0) ? vlastne(typy).find(q => q.id === v0) : null, v = D || v0 in VZOR ? v0 : 'klas', vl = O.v ? O : {...T, ...O}, r = {...ZAKLAD, prah: t.prahDvere, ...VZOR[v], ...vl, v};      // vlastný vzor otvoru nepreberá čísla z typu (tie patrili k inému vzoru)
  if (r.n == null) r.n = t.trn; if (r.uloz !== 'stlp') r.n = 0; if (r.uloz === 'zarez') r.z = Math.min(r.z, t.b / 2); return D ? {...r, preklad: D.K.some(k => k.co === 'preklad' && k.v === 'pr') ? 'otvor' : null, vlastny: D.K} : r;
}
// hotový spôsob zapísaný kusmi; čísla kusov sa nemenia (1 priebežný stĺpik, 2 stĺpik pod prekladom, 3 preklad, 4 priečka nad otvorom, 5 parapet, 6 krajný stĺpik pod parapetom) – odvolávajú sa na ne ručné úpravy steny
export function kusyOtvoru({vlastny, n, k, np, pa, kr, z, m, preklad, uloz}) {
  if (vlastny) return vlastny; const viac = q => q > 1 ? {n: q} : {}, stlpik = {co: 'stlpik', w: 'b'}, OTVOR = {r: 'otvor'}, KU_STLPIKU = {r: 1, h: 'l'};
  return [{i: 1, ...stlpik, od: n ? {r: 2, h: 'p'} : OTVOR, ...viac(k)}, n ? {i: 2, ...stlpik, od: OTVOR, hore: preklad ? {r: 3, h: 'd'} : {r: 'hore'}, ...viac(n)} : null,
    preklad ? {i: 3, co: 'preklad', kon: {...KU_STLPIKU, ...(uloz === 'zarez' ? {o: -z} : {})}, ...(preklad === 'vrch' ? {hore: {r: 'vrch'}} : {dolu: np ? {r: 4, h: 'h', ...(m ? {o: m} : {})} : {r: 'hore'}}), v: 'pr', t: 'pr'} : null, np ? {i: 4, co: 'priecka', kon: preklad ? OTVOR : KU_STLPIKU, dolu: {r: 'hore'}, v: 'pa', ...viac(np)} : null,
    pa ? {i: 5, co: 'priecka', kon: OTVOR, hore: {r: 'dole'}, v: 'pa', ...viac(pa)} : null, kr ? {i: 6, ...stlpik, po: OTVOR, hore: {r: 5, h: 'd'}} : null].filter(Boolean);
}
export const rozmeryOtvoru = (t, o) => ({b: t.b, pa: t.pa, pr: vyskaPrekladu(t, o), prb: t.prb, prn: t.prn, h: t.h, x0: o.s || 0, x1: (o.s || 0) + o.w, dole: o.p, hore: o.p + o.h});
export const vedlaOtvoru = (t, o, typy) => { const M = {...rozmeryOtvoru(t, o), zp: 0, zv: 1e4}, {za, zb} = zostavOtvor(kusyOtvoru(ramOtvoru(t, o, typy)), M); return [M.x0 - za, zb - M.x1]; };
// výška prekladu nad otvorom: vlastná (otvor.pr), inak podľa typu a svetlosti
export const vyskaPrekladu = (t, o) => o.pr || (t.prs && o.w > t.prs ? t.prv : t.pr);
export function platnyRam(r) {
  if (!r || typeof r !== 'object') return undefined; const o = {}; if (r.v in VZOR || jeVlastne(r.v)) o.v = r.v; for (const [k, [a, b]] of Object.entries(MEDZE)) if (Number.isFinite(r[k]) && r[k] >= a && r[k] <= b) o[k] = r[k]; for (const k of ['kr', 'prah']) if (typeof r[k] === 'boolean') o[k] = r[k]; return Object.keys(o).length ? o : undefined;
}
// zmena jedného nastavenia (null = podľa typu alebo vzoru); nový vzor začína so svojimi číslami
const zmena = (r, k, v) => { const n = k === 'v' ? {} : {...r}; if (v == null) delete n[k]; else n[k] = v; return n; };
export function zmenRam(o, t, typy, k, v) { const n = zmena(o.ram, k, v), bez = {...n}; delete bez[k]; const p = platnyRam(k in n && ramOtvoru(t, {...o, ram: bez}, typy)[k] === n[k] ? bez : n); if (p) o.ram = p; else delete o.ram; }
export function zmenRamTypu(t, d, k, v) { const n = zmena((t.ram || {})[d], k, v), p = platnyRam(n.v === 'klas' ? (delete n.v, n) : n), r = {...t.ram}; if (p) r[d] = p; else delete r[d]; if (Object.keys(r).length) t.ram = r; else delete t.ram; }
