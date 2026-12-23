// Kontrola klasického krovu: čo na ňom nesedí a prečo (22. 12. používateľ: „chcem vedieť, čo pritom robím“). Len zistenia – model nemení; oprava je tlačidlo len tam, kde je riešenie jednoznačné.
// Rovnaká veta pri viacerých prvkoch je jeden riadok so všetkými ich id (rad krokiev nezaplní zoznam).
// Vlastník: tento súbor (čistý výpočet); zvonka kontrolaKrovu(m, V, T) → [{ids: [id prvkov], text, oprava?: {n: názov tlačidla, fn(model)}}]; m = model, V = drevaModelu(…), T = telesaModelu(…). Zoznam ukazuje okno kolízií.
import {orez, odcitaj, vektorovy, dlzka} from './rovina.js';
import {dosadnutie} from './krov.js';
import {osadStrechu, dzUlozenia} from './odkvap.js';

const DOTYK = 2;      // mm: menšia medzera alebo zásah je zaokrúhlenie
const mm = v => Math.round(Math.abs(v)).toLocaleString('sk-SK');
const krokvy = x => x.dreva.filter(d => d.meno === 'krokva'), rozsahS = d => { const S = d.B.map(q => q[0]); return [Math.min(...S), Math.max(...S)]; };
// medzera medzi drevom a podperou o (záporná = zásah); null = drevo nad ňou nejde
function medzera(d, o) { const Q = orez(orez(d.B, 1, 0, -o.s1 + 1), -1, 0, o.s0 + 1); return Q.length < 3 ? null : Math.min(...Q.map(q => q[1])) - o.z; }
const krizuje = (x, y) => { const d = vektorovy(x.u, y.u); if (Math.abs(d) < 0.05) return false; const e = odcitaj(y.p.a, x.p.a), s = vektorovy(e, y.u) / d, t = vektorovy(e, x.u) / d; return s > -1 && s < dlzka(odcitaj(x.p.b, x.p.a)) + 1 && t > -1 && t < dlzka(odcitaj(y.p.b, y.p.a)) + 1; };

const NA_COM = o => o.x ? 'väznici' : o.nosnik ? 'nosníku' : o.pom ? 'pomúrnici' : 'stene';
// strecha nad väzbou sa dá osadiť, len keď to jej výšku naozaj zmení
function osadenie(m, x) { const r = m.prvky.find(p => p.typ === 'strecha' && p.pd === x.p.pd); if (!r || Math.abs(dzUlozenia(m, {...r, uloz: 'krokva'}) - (r.dz || 0)) <= 1) return null;
  return {n: 'Osadiť strechu', fn: M => { osadStrechu(M, M.prvky.find(p => p.id === r.id), 'krokva'); }}; }

function krokvaNaPodperach(m, x, V) {
  if (V.some(y => y.p.typ === 'vaznik' && y.tvar && y.p.pd === x.p.pd && krizuje(x, y))) return [];      // krokvička leží na väzníkoch
  const O = x.tvar.opory.concat(x.tvar.vaznice), {hs} = x.tvar.W.na;
  return krokvy(x).filter(d => !d.opreta && !d.cast).flatMap(d => { const [a, b] = rozsahS(d), D = O.filter(o => o.s1 > a + 1 && o.s0 < b - 1).map(o => ({o, g: medzera(d, o)})).filter(q => q.g != null);
    if (D.some(q => Math.abs(q.g) <= DOTYK)) return []; if (!D.length) return [{text: 'Krokva nemá podperu – pod ňou nie je pomúrnica, stena ani väznica.'}];
    const {o, g} = D.sort((p, q) => Math.abs(p.g) - Math.abs(q.g))[0], oprava = o.x || o.nosnik ? null : osadenie(m, x);
    const text = g > 0 ? `Krokva neleží na ${NA_COM(o)} – medzera ${mm(g)}.` : `Zárez na ${NA_COM(o)} by mal ${mm(o.z - Math.min(hs(o.s0), hs(o.s1)))} – viac ako polovicu krokvy.`; return [{text, oprava}]; });
}
function vaznicaPodKrokvami(m, x, V) {
  if (V.some(y => y.p.typ === 'vaznik' && y.tvar && y.p.pd === x.p.pd && krizuje(x, y))) return [];      // rezivo na väzníkoch
  const K = V.filter(y => y.p.typ === 'krov' && y.tvar && y.p.pd === x.p.pd); if (!K.length) return [];
  const D = K.flatMap(y => y.tvar.vaznice.filter(o => o.x.p.id === x.p.id).flatMap(o => krokvy(y).map(d => medzera(d, o)).filter(g => g != null)));
  if (!D.length) return [{text: 'Väznica nie je pod žiadnou krokvou.'}]; if (D.some(g => Math.abs(g) <= DOTYK)) return [];
  const g = D.sort((p, q) => Math.abs(p) - Math.abs(q))[0], z = dosadnutie(m.prvky, m.typy, m.podlazia, x.p);
  return [{text: g > 0 ? `Krokvy na väznici neležia – medzera ${mm(g)}.` : 'Väznica je vysoko – zárez by bol hlbší ako polovica krokvy.', oprava: z == null ? null : {n: 'Dosadnúť pod krokvy', fn: M => { const p = M.prvky.find(q => q.id === x.p.id), v = p && dosadnutie(M.prvky, M.typy, M.podlazia, p); if (v != null) p.z = v; }}}];
}

export function kontrolaKrovu(m, V, T) {      // T (telesá stien a komínov) potrebujú kontroly odstupu
  const out = new Map(), pridaj = (x, L) => L.forEach(({text, oprava}) => { const k = x.p.typ + text, je = out.get(k); if (!je) out.set(k, {ids: [x.p.id], text, O: oprava ? [oprava] : []}); else { if (!je.ids.includes(x.p.id)) je.ids.push(x.p.id); if (oprava) je.O.push(oprava); } });
  for (const x of V) { if (!x.tvar) continue; if (x.p.typ === 'krov') pridaj(x, krokvaNaPodperach(m, x, V)); else if (x.p.typ === 'vaznica') pridaj(x, vaznicaPodKrokvami(m, x, V)); }
  return [...out.values()].map(({ids, text, O}) => ({ids, text, ...(O.length ? {oprava: {n: O[0].n, fn: M => { O.forEach(o => o.fn(M)); }}} : {})}));
}
