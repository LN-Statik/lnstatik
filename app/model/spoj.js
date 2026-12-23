// Spoj: detail z knižnice (app/spoje/detaily.js) na drevách, ktoré spája. Nepatrí bodu, ale drevám – keď sa pohnú, ide s nimi; keď drevo zmizne, spoj ostane a ukáže sa, že nesedí.
//   prvok {id: 'j1', typ: 'spoj', pd, hl, kod: 'D05', k: [odkaz…] (drevá; prvé je hlavné – na ňom je značka), b: [x, y, z] (kde bol, keď ho používateľ položil), n? (druh miesta – „námetok na väzníku“, aby sa našlo, aj keď drevo nakreslí znova), s? (1 | −1: strana hlavného dreva – 1 vľavo od jeho smeru), o? [po dreve, kolmo] (značka potiahnutá rukou, mm), rad? {po?, od?, bez?: [[x, y]…] (tu kotva nemá byť), navyse?: [[x, y]…] (tu má byť navyše)} (spoj po dĺžke)}
//   odkaz = id prvku ('v5'), kus pomúrnice ('s1:m0'), kus väzby alebo stropu ('k3:krokva', 'st1:r5.0'), kus rámu ('s1:o1:pr') alebo 'zaklad'
// Vlastník: tento súbor; rozhranie: prvky.js. Zvonka SPOJ, novySpoj({kod, k, b, n?, pd, hl, s?, rad?}), drevaSpoja(p) → [id prvku], spojeDriev(prvky, Set id) → [id spojov, ktorých všetky drevá sú v zozname], premenujDreva(k, Map starý → nový).
const cislo = Number.isFinite, dvojica = q => Array.isArray(q) && q.length === 2 && q.every(cislo), body = L => (Array.isArray(L) ? L : []).filter(dvojica);
export const novySpoj = ({kod, k, b, n, pd, hl, s, rad}) => ({typ: 'spoj', pd, hl, kod, k: k.slice(), b: b.map(v => Math.round(v * 10) / 10), ...(n ? {n} : {}), ...(s === 1 || s === -1 ? {s} : {}), ...(rad ? {rad} : {})});
const prvokOdkazu = r => r.split(':')[0];
export const drevaSpoja = p => [...new Set(p.k.filter(r => r !== 'zaklad').map(prvokOdkazu))];
export const spojeDriev = (prvky, S) => prvky.filter(p => p.typ === 'spoj' && drevaSpoja(p).every(id => S.has(id))).map(p => p.id);
export const premenujDreva = (k, M) => k.map(r => { const [a, ...z] = r.split(':'); return [M.get(a) || a, ...z].join(':'); });

export const SPOJ = {
  typ: 'spoj', pred: 'j', meno: 'spoj', druhy: [['spoj', 'spoje', 'Krov', 'spoje']],
  platny(p) {
    if (typeof p.kod !== 'string' || !/^[A-Z]\d{2,3}$/.test(p.kod) || !Array.isArray(p.k) || !Array.isArray(p.b) || p.b.length < 2 || !p.b.every(cislo)) return false;
    p.k = [...new Set(p.k.filter(r => typeof r === 'string' && r))]; if (p.k.length < 2) return false; if (p.b.length < 3) p.b.push(0);
    if (typeof p.n !== 'string') delete p.n; if (p.s !== 1 && p.s !== -1) delete p.s; if (!dvojica(p.o)) delete p.o;
    if (p.rad) { const {po, od, bez, navyse} = p.rad, r = {...(cislo(po) && po >= 100 ? {po} : {}), ...(cislo(od) && od >= 0 ? {od} : {}), ...(body(bez).length ? {bez: body(bez)} : {}), ...(body(navyse).length ? {navyse: body(navyse)} : {})}; if (Object.keys(r).length) p.rad = r; else delete p.rad; } else delete p.rad; return true;
  },
  body: p => [p.b, ...((p.rad || {}).bez || []), ...((p.rad || {}).navyse || [])],
  zrkadli: p => { if (p.s) p.s = -p.s; if (p.o) p.o = [p.o[0], -p.o[1]]; },
};
