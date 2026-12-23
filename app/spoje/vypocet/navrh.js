// Návrh detailu na miesto bez spoja (bledá značka) a učenie z toho, čo tam dal používateľ. Poradie: čo je na rovnakých miestach v tejto zákazke → čo tam dával naposledy na svojom počítači → knižnica podľa „na čo je“ (prvý detail, ktorý tam sadne).
//   Úroveň: miesto s dotykom dole aj hore ('hd') má dve ('d', 'h'), ostatné jednu ('*'). Zvyk miesta {netreba?: true, u: {úroveň: detail}} – kľúčom je kl miesta (miesta.js).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka urovne(miesto) → ['d', 'h'] | ['*'], uroven(detail, miesto) → 'd' | 'h' | 'hd' | '*', chybajuce(miesto, detaily) → [úroveň…], zvykZProjektu([[miesto, detail]…], [miesto bez spoja…]) → Map(kl → zvyk), navrhni(miesto, chýba, {projekt, zvyky, detaily, skus, m}) → {navrh: [{kod, novy?, od, …osadenie}], ticho}.
import {rovnaky} from '../detaily.js';

export const urovne = g => g.vys === 'hd' && g.tvar === 'bod' ? ['d', 'h'] : ['*'];
export const uroven = (d, g) => urovne(g).length < 2 ? '*' : d.v === 'd' || d.v === 'h' ? d.v : 'hd';
export const chybajuce = (g, D) => { const mam = new Set(D.map(d => uroven(d, g))); return mam.has('hd') ? [] : urovne(g).filter(u => !mam.has(u)); };

// najčastejší detail každej úrovne na rovnakých miestach zákazky
export function zvykZProjektu(P, bez) {
  const Z = new Map(), z = kl => Z.get(kl) || Z.set(kl, {n: new Map(), bez: 0}).get(kl);
  for (const [g, d] of P) { const u = uroven(d, g), N = z(g.kl).n, q = N.get(u) || N.set(u, new Map()).get(u); q.set(d, (q.get(d) || 0) + 1); }
  for (const g of bez) z(g.kl).bez++;
  return new Map([...Z].map(([kl, {n, bez: b}]) => { const spojov = Math.max(0, ...[...n.values()].map(q => [...q.values()].reduce((a, c) => a + c, 0))); return [kl, {...(b > spojov ? {netreba: true} : {}), u: Object.fromEntries([...n].map(([u, q]) => [u, [...q].reduce((x, y) => y[1] >= x[1] ? y : x)[0]]))}]; }));
}
// detaily knižnice, ktoré na také miesto patria
const patri = (d, g, v) => (d.naco || []).some(([m, vys, k]) => m === g.druh && (v === '*' ? !vys || vys === g.vys : v === 'hd' ? !vys || vys === 'hd' : vys === v) && (k == null || (typeof k === 'string' ? k === g.styk : k === g.konci[0])));
export function navrhni(g, chyba, {projekt, zvyky = {}, detaily, skus, m}) {
  const Z = [['projekt', projekt.get(g.kl)], ['zvyk', zvyky[g.kl]]].filter(q => q[1]); if (Z.length && Z[0][1].netreba) return {navrh: [], ticho: true};
  const naucene = u => { for (const [od, z] of Z) { const d = z.u && z.u[u]; if (!d) continue; const kod = detaily.some(q => q === d) ? d.kod : rovnaky(m, {...d, kod: ''}), x = kod ? detaily.find(q => q.kod === kod) : d; return {kod: kod || d.kod, ...(kod ? {} : {novy: d}), od, ...skus(g, x)}; } return null; };
  const zKniznice = u => { let prvy = null; for (const d of detaily) { if (!patri(d, g, u)) continue; const x = {kod: d.kod, od: 'kniznica', ...skus(g, d)}; if (!x.preco) return x; prvy = prvy || x; } return prvy; };
  const vsetko = chyba.length === urovne(g).length, dve = chyba.length > 1, L = []; if (dve && vsetko) { const x = naucene('hd'); if (x) return {navrh: [x], ticho: false}; }
  const N = chyba.map(naucene); if (dve && vsetko && !N.some(Boolean)) { const x = zKniznice('hd'); if (x) return {navrh: [x], ticho: false}; }
  chyba.forEach((u, i) => { const x = N[i] || zKniznice(u); if (x && !L.some(y => y.kod === x.kod)) L.push(x); }); return {navrh: L, ticho: false};
}
