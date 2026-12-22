// Pravý panel rezu: záložky Tvar · Zaťaženie · Výsledky (statika príde neskôr na to isté miesto), uloženie na steny, typ väzby, vybratý prút alebo uzol.
// Vlastník: tento súbor; zvonka riadkyRezu({S, x, D, vyber: {prut, uchop}, zmenVyplne(fn), zmazPrut, nastroj, rozmer, zmenRozmer}) → riadky.
import {h} from '../spolocne/ui.js';
import {pole, dvojica, cast, nadpis} from '../zakazka/polia.js';
import {castTypu} from '../zakazka/pravyKrov.js';
import {prienikyVnutri} from '../model/kolizie.js';
import {orez, odcitaj, dlzka} from '../model/rovina.js';
import {mm} from './kresba.js';

const NAZOV = {vaznik: 'Väzník', krov: 'Priečna väzba', vaznica: 'Pozdĺžna väzba'};
const riadok = (n, v, trieda = '') => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn ' + trieda}, v));

// ako drevo leží na podpore: 0 = leží, kladné = medzera, záporné = zárez / zásah (mm)
function medzera(x, o) { const Z = x.dreva.flatMap(d => orez(orez(d.B, 1, 0, -o.s1 + 1), -1, 0, o.s0 + 1).map(q => q[1])); return Z.length ? Math.round(Math.min(...Z) - o.z) : null; }

export function riadkyRezu({S, x, D, vyber, zmenVyplne, zmazPrut, nastroj, rozmer, zmenRozmer}) {
  const m = S.p.model, kusov = m.prvky.filter(p => p.typ === x.p.typ && p.tid === x.typ.id).length, O = x.p.typ === 'vaznica' ? [] : x.tvar.opory, out = [
    h('div', {trieda: 'rp-seg rp-seg-cela'}, ['Tvar', 'Zaťaženie', 'Výsledky'].map((n, i) => h('button', {type: 'button', trieda: i ? '' : 'on', disabled: !!i, title: i ? 'pripravujeme' : null}, n))), nadpis(NAZOV[x.p.typ], x.znacka)];
  if (prienikyVnutri(x).length) out.push(h('div', {trieda: 'rp-kol'}, 'Prúty idú cez seba – ukonči ich na sebe alebo v uzle.'));
  if (nastroj === 'prut') { const V = x.p.typ === 'vaznik'; out.push(cast('Nový prút'), V ? pole('Výška', rozmer.v, 'mm', v => zmenRozmer({v})) : dvojica('Šírka × výška', [['šírka', rozmer.s, s => zmenRozmer({s})], ['výška', rozmer.v, v => zmenRozmer({v})]])); }
  const d = vyber.prut != null && x.dreva.find(q => q.i === vyber.prut), q = D.uchopy(x).find(u => u.kluc === vyber.uchop);
  if (d) { const [A, B] = d.os, e = odcitaj(B, A), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI), p = (x.typ.pruty || [])[vyber.prut], daj = k => v => zmenVyplne(P => { P[vyber.prut][k] = v; });
    const vyska = p ? p.v : x.typ.di, sirka = p && p.s || x.typ.ks;
    out.push(cast('Prút'), x.p.typ === 'vaznik' ? pole('Výška', vyska, 'mm', daj('v')) : dvojica('Šírka × výška', [['šírka prúta', sirka, daj('s')], ['výška prúta', vyska, daj('v')]]), riadok('Dĺžka osi', mm(dlzka(e))), riadok('Uhol', Math.min(u, 180 - u).toFixed(1).replace('.', ',') + '°'),
      h('button', {trieda: 'rp-zmaz', type: 'button', 'data-zmaz-prut': '', onclick: zmazPrut}, 'Zmazať prút')); }
  if (q) { const zmen = (s, v) => S.zmen(M => { D.zmena(M, x, q.kluc, s, v); }), od = x.tvar.W ? x.tvar.W.S0 : x.tvar.S[0]; out.push(cast(q.nazov), pole('Od začiatku', q.s - od, 'mm', v => zmen(od + v)), q.zvisle ? pole('Vrch nad stenou', q.vrch, 'mm', v => zmen(q.s, v), {min: -1e5}) : null); }
  if (O.length) out.push(cast('Uloženie'), ...O.map((o, i) => { const z = medzera(x, o), n = (o.z > o.zs ? 'Pomúrnica' : 'Stena') + (O.length === 1 ? '' : i === 0 ? ' vľavo' : i === O.length - 1 ? ' vpravo' : ' ' + (i + 1)); return z == null ? null : riadok(n, z === 0 ? 'leží' : z > 0 ? 'medzera ' + mm(z) : 'zasahuje ' + mm(-z), z === 0 ? 'dobre' : z < 0 ? 'zle' : ''); }));
  out.push(cast('Typ ' + x.typ.id + ' · ' + kusov + ' ks'), ...castTypu(S, x.typ));
  return out.filter(Boolean);
}
