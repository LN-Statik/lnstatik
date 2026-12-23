// Výpis spojov: koľko ktorých detailov a koľko materiálu treba (počet × obsah detailu; kotvy v rade podľa toho, koľko ich naozaj vyšlo). Ráta sa len to, čo používateľ položil – návrhy nie.
//   vypis(m, V) → {detaily: [{kod, n (názov), znaciek (spojov), ks (koľkokrát je obsah – pri kotvách každá)}] podľa knižnice, material: [{skupina, polozky: [{d, n, ks}]}], nesedi (počet)}
// Vlastník: tento súbor (čistý výpočet); V = výsledok sluzba.prepocitaj.
import {vsetky, obsah} from './detaily.js';
import {diel, SKUPINY_DIELOV} from './diely.js';

export function vypis(m, V) {
  const P = new Map(), S = new Map(); let nesedi = 0;
  for (const p of m.prvky) { if (p.typ !== 'spoj') continue; const r = V.spoje[p.id], q = P.get(p.kod) || P.set(p.kod, {znaciek: 0, ks: 0}).get(p.kod); q.znaciek++; q.ks += r ? r.n : 1; if (r && r.preco) nesedi++; }
  const detaily = vsetky(m).filter(d => P.has(d.kod)).map(d => ({kod: d.kod, n: d.n, ...P.get(d.kod)}));
  for (const d of vsetky(m)) { const q = P.get(d.kod); if (q) for (const [id, n] of obsah(d)) S.set(id, (S.get(id) || 0) + n * q.ks); }
  const poradie = (a, b) => (diel(a.d).p || 0) - (diel(b.d).p || 0) || (diel(a.d).l || 0) - (diel(b.d).l || 0) || (a.n < b.n ? -1 : 1);
  return {detaily, material: SKUPINY_DIELOV.map(([skupina, T]) => ({skupina, polozky: [...S].filter(([id]) => T.includes(diel(id).t)).map(([d, ks]) => ({d, n: diel(d).n, ks})).sort(poradie)})).filter(x => x.polozky.length), nesedi};
}
