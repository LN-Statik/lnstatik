// Návrh detailu na miesto bez spoja (bledá značka) a učenie z toho, čo tam dal používateľ. Poradie: čo je na rovnakých miestach v tejto zákazke → čo tam dával naposledy na svojom počítači → knižnica podľa „na čo je“ (prvý detail, ktorý tam sadne).
//   Úroveň: miesto s dotykom dole aj hore ('hd') má dve ('d', 'h'), ostatné jednu ('*'). Zvyk miesta {netreba?: true, u: {úroveň: detail}} – kľúčom je kl miesta (miesta.js); detail spoja po dĺžke si nesie aj rozostup, ktorý tam používateľ dal.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka urovne(miesto) → ['d', 'h'] | ['*'], uroven(detail, miesto) → 'd' | 'h' | 'hd' | '*', chybajuce(miesto, detaily) → [úroveň…], zvykZProjektu([[miesto, detail, spoj]…], [miesto bez spoja…]) → Map(kl → zvyk),
//   navrhni(miesto, chýba, {projekt, zvyky, detaily, skus(miesto, detail, spoj), m}) → {navrh: [{kod, novy? (detail, ktorý treba do zákazky pridať), rad?, od: 'projekt' | 'zvyk' | 'kniznica', …osadenie}], ticho (tu spoj nedáva)}.
import {rovnaky, kodPre} from '../detaily.js';
import {radSpoja} from './kovanie.js';

export const urovne = g => g.vys === 'hd' && g.tvar === 'bod' ? ['d', 'h'] : ['*'];
export const uroven = (d, g) => urovne(g).length < 2 ? '*' : d.v === 'd' || d.v === 'h' ? d.v : 'hd';
export const chybajuce = (g, D) => { const mam = new Set(D.map(d => uroven(d, g))); return mam.has('hd') ? [] : urovne(g).filter(u => !mam.has(u)); };

// najčastejší detail každej úrovne na rovnakých miestach zákazky (s rozostupom, ktorý mal naposledy)
export function zvykZProjektu(P, bez) {
  const Z = new Map(), z = kl => Z.get(kl) || Z.set(kl, {u: new Map(), bez: 0, spojov: 0}).get(kl);
  for (const [g, d, sp] of P) { const x = z(g.kl), k = uroven(d, g), U = x.u.get(k) || x.u.set(k, new Map()).get(k), q = U.get(d.kod) || U.set(d.kod, {d, n: 0}).get(d.kod); x.spojov++; q.n++; q.rad = sp && sp.rad; }
  for (const g of bez) z(g.kl).bez++;
  const naj = U => [...U.values()].reduce((a, b) => b.n >= a.n ? b : a), sRadom = ({d, rad}) => rad && (rad.po || rad.od != null) ? {...d, rad: {...d.rad, ...(rad.po ? {po: rad.po} : {}), ...(rad.od != null ? {od: rad.od} : {})}, radNa: undefined} : d;
  return new Map([...Z].map(([kl, x]) => [kl, {...(x.bez > x.spojov ? {netreba: true} : {}), u: Object.fromEntries([...x.u].map(([k, U]) => [k, sRadom(naj(U))]))}]));
}
// detaily knižnice, ktoré na také miesto patria, v poradí: bežné, potom náhradné (štvrtý údaj v naco)
const zaradenie = (d, g, v) => (d.naco || []).find(([m, vys, k]) => m === g.druh && (v === '*' ? !vys || vys === g.vys : v === 'hd' ? !vys || vys === 'hd' : vys === v) && (k == null || (typeof k === 'string' ? k === g.styk : k === g.konci[0])));
const vhodne = (D, g, v) => D.map(d => [d, zaradenie(d, g, v)]).filter(x => x[1]).sort((a, b) => (a[1][3] || 1) - (b[1][3] || 1)).map(x => x[0]);
export function navrhni(g, chyba, {projekt, zvyky = {}, detaily, skus, m}) {
  const Z = [['projekt', projekt.get(g.kl)], ['zvyk', zvyky[g.kl]]].filter(q => q[1]); if (Z.length && Z[0][1].netreba) return {navrh: [], ticho: true};
  const naucene = u => { for (const [od, z] of Z) { const d = z.u && z.u[u]; if (!d) continue; const kod = od === 'projekt' ? d.kod : rovnaky(m, {...d, kod: ''}), x = kod ? detaily.find(q => q.kod === kod) : d, bezny = radSpoja(x, g, {}), rad = d.tvar === 'dlzka' && d.rad && !(d.radNa && d.radNa[g.druh]) && (d.rad.po !== bezny.po || d.rad.od !== bezny.od) ? {po: d.rad.po, od: d.rad.od} : null;
    return {kod: kod || kodPre(m, d), ...(kod ? {} : {novy: d}), ...(rad ? {rad} : {}), od, ...skus(g, x, rad ? {rad} : {})}; } return null; };
  const zKniznice = u => { let prvy = null; for (const d of vhodne(detaily, g, u)) { const x = {kod: d.kod, od: 'kniznica', ...skus(g, d, {})}; if (!x.preco) return x; prvy = prvy || x; } return prvy; };
  const vsetko = chyba.length === urovne(g).length, dve = chyba.length > 1, L = []; if (dve && vsetko) { const x = naucene('hd'); if (x) return {navrh: [x], ticho: false}; }
  const N = chyba.map(naucene); if (dve && vsetko && !N.some(Boolean)) { const x = zKniznice('hd'); if (x) return {navrh: [x], ticho: false}; }
  chyba.forEach((u, i) => { const x = N[i] || zKniznice(u); if (x && !L.some(y => y.kod === x.kod)) L.push(x); }); return {navrh: L, ticho: false};
}
