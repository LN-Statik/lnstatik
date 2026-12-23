// Orámovanie okna a dverí v drevenej stene: priebežné stĺpiky, stĺpiky pod prekladom, kde je preklad a na čom leží, priečka nad otvorom a pod ním. Ako sa to robí u nás aj inde a odkiaľ to je: DETAILY_STENY.md.
//   Nastavenie je v type steny (typ.ram = {okno: {…}, dvere: {…}}) a pri otvore sa ukladá len odchýlka (otvor.ram): {v (vzor), k (priebežných stĺpikov z každej strany, 1 – 2), n (stĺpikov pod prekladom z každej strany, 0 – 3), pa (parapetných priečok na sebe, 1 – 2), kr (krajné stĺpiky pod parapetom), prah (dolný prah ide aj cez dvere),
//     z (zapustenie prekladu, mm), m (medzera medzi prekladom a priečkou, mm)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka VZORY_OTVORU [[kľúč, názov, opis]…], ramOtvoru(typ, otvor) → {v, k, n, np (priečok nad otvorom), pa, kr, prah, z, m, preklad: 'otvor' (hneď nad ním) | 'vrch' (pod horným prahom) | null, uloz: 'stlp' | 'zarez' | 'kov'},
//   platnyRam(r) → {…} | undefined, zmenRam(otvor, typ, kľúč, hodnota | null) (čo je rovnaké ako v type, sa neukladá), zmenRamTypu(typ, 'okno' | 'dvere', kľúč, hodnota | null).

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

export function ramOtvoru(t, o) {
  const T = (t.ram || {})[o.d] || {}, O = o.ram || {}, v = O.v || T.v || 'klas', vl = O.v ? O : {...T, ...O}, r = {...ZAKLAD, prah: t.prahDvere, ...VZOR[v], ...vl, v};      // vlastný vzor otvoru nepreberá čísla z typu (tie patrili k inému vzoru)
  if (r.n == null) r.n = t.trn; if (r.uloz !== 'stlp') r.n = 0; return r;
}
export function platnyRam(r) {
  if (!r || typeof r !== 'object') return undefined; const o = {}; if (r.v in VZOR) o.v = r.v; for (const [k, [a, b]] of Object.entries(MEDZE)) if (Number.isFinite(r[k]) && r[k] >= a && r[k] <= b) o[k] = r[k]; for (const k of ['kr', 'prah']) if (typeof r[k] === 'boolean') o[k] = r[k]; return Object.keys(o).length ? o : undefined;
}
// zmena jedného nastavenia (null = podľa typu alebo vzoru); nový vzor začína so svojimi číslami
const zmena = (r, k, v) => { const n = k === 'v' ? {} : {...r}; if (v == null) delete n[k]; else n[k] = v; return n; };
export function zmenRam(o, t, k, v) { const n = zmena(o.ram, k, v), bez = {...n}; delete bez[k]; const p = platnyRam(k in n && ramOtvoru(t, {...o, ram: bez})[k] === n[k] ? bez : n); if (p) o.ram = p; else delete o.ram; }
export function zmenRamTypu(t, d, k, v) { const n = zmena((t.ram || {})[d], k, v), p = platnyRam(n.v === 'klas' ? (delete n.v, n) : n), r = {...t.ram}; if (p) r[d] = p; else delete r[d]; if (Object.keys(r).length) t.ram = r; else delete t.ram; }
