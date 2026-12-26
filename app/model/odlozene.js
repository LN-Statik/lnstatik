// Čo zo steny na čas zmizne a samo sa vráti: pomúrnica a veniec pod murovaným stropom (kým nad stenou je) a všetko murované zo steny, ktorá je práve drevená.
//   (23. 12. používateľ: „takto možno, keď som dal veniec, vypla sa pomúrnica?.. na to bacha“ – zrušil ju strop a po jeho zmazaní sa už nevrátila. Nič, čo používateľ nastavil, sa nesmie stratiť potichu.)
//   stena.odl = {d: 'strop' | 'drevo', pom?, ven?, mat?…} – odložené údaje; vrátia sa, keď strop nad stenou zmizne alebo sa odsunie, alebo keď je stena znova murovaná. Čo má stena medzitým nové, sa neprepíše.
// Vlastník: tento súbor; zvonka STROP, DREVO (kľúče odložených údajov), odloz(w, d, kľúče) (mení stenu), vratOdlozene(prvky) (mení steny; volá sa po každej zmene modelu – stav.js), platneOdlozene(w, over(w)) (pri otvorení súboru).
import {jeDrevena} from './typSteny.js';
import {stenyPodDoskou} from './stropDoska.js';

export const STROP = ['pom', 'ven'], DREVO = ['pom', 'ven', 'mat', 'pk', 'fb', 'malta', 'nos', 'pol', 'poz'];
const kopia = q => JSON.parse(JSON.stringify(q));
export function odloz(w, d, kluce) {
  const o = {...(w.odl || {}), d}; let nieco = false; for (const k of kluce) { if (w[k] != null) { o[k] = w[k]; nieco = true; } if (k === 'pom') w.pom = null; else delete w[k]; } if (nieco || w.odl) w.odl = o;
}
export function vratOdlozene(prvky) {
  for (const w of prvky) { if (!w.odl) continue; const drevo = jeDrevena(w), pod = prvky.some(p => p.typ === 'sdoska' && stenyPodDoskou(p, [w]).length); if (w.odl.d === 'strop' ? pod : drevo) continue;
    if (drevo || pod) { w.odl.d = drevo ? 'drevo' : 'strop'; continue; } const {d, ...o} = w.odl; delete w.odl; for (const [k, v] of Object.entries(o)) if (w[k] == null) w[k] = v; }
}
export function platneOdlozene(w, over) {
  if (!w.odl) return; const {d} = w.odl; if (d !== 'strop' && d !== 'drevo') return void delete w.odl; const q = {typ: 'stena', a: w.a, b: w.b}; for (const k of DREVO) if (w.odl[k] != null) q[k] = kopia(w.odl[k]); over(q);
  const o = Object.fromEntries(DREVO.filter(k => q[k] != null).map(k => [k, q[k]])); if (Object.keys(o).length) w.odl = {d, ...o}; else delete w.odl;
}
