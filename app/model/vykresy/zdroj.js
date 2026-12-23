// Model projektu pripravený na výkresy: telesá, drevá a strešné plochy raz pre všetky pohľady, geometria každého pohľadu sa počíta až keď ju treba a ostane v pamäti (kým sa model nezmení).
//   Kreslí sa len zo spoločných tvarov (telesaModelu, drevaModelu, VLASTNE) – nový druh prvku sa na výkresoch objaví sám. Hladina s vypnutou tlačou alebo skrytá sa nekreslí.
//   Geometria pohľadu je v rovine pohľadu (mm modelu): {kusy: [{druh (prepínač), id, tr (trieda vzhľadu – styl.js), vypln: [mnohouholníky] | null, hrany: [[P, Q]…] | null (null = obvod výplne), kriz? (rezané drevo), nad? (nad rovinou rezu) | kresba: prvok | znacka: väzba | napis: {t, pod, casti} (číslo a rozmer kusa z vypuklých častí); v poradí kreslenia,
//     idy?: [id prvku každého mnohouholníka výplne], cast?: id otvoru, oblast?: [mnohouholník] (kde sa kus dá chytiť pri popise), o: obal kusu | null (neráta sa do veľkosti)}…], body: [{druh, id, V: [body], H: [[i, j] hrany]}] na kótovanie, vyrez?: [x0, y0, x1, y1] (rozumný výrez – pohľad na prvok), krov (všetky prvky na čiare – ich značky si nezavadzajú)} alebo {chyba: veta}
// Vlastník: tento súbor; zvonka zdroj(model) → {m, pd(id), tlaci(p), telesa() → {hranoly, murivo (veniec, preklady, základy – murivo.js), krov, strechy}, geometria(pohľad) → geometria roviny, prvky(podlažie?) → [{id, znacka | null, nazov, pocet, typ, rozmer}] (výber pohľadu na prvok, zoznam prvkov), podlazia() → [{pd, krov, steny, strop (murovaný), zaklady (výška rezu základmi | null)}], oznac(odkaz) → text popisu prvku | null (oznacenie.js), spoje: výsledok výpočtu spojov | null (dodá list.js)}, klucModelu(model).
import {telesaModelu} from '../kolizie.js';
import {telesaMuriva} from '../murivo.js';
import {drevaModelu, JE_KROV} from '../dreva.js';
import {plochyStrechy} from '../strecha.js';
import {PODDRUHY, predpona} from '../druhy.js';
import {PRVKY} from '../prvky.js';
import {druhSteny} from '../typSteny.js';
import {podorys} from './podorys.js';
import {pohladPrvku} from './prvok.js';
import {pohladDosiek} from './doskyListu.js';
import {geometria3d} from './priestor.js';
import {rezZakladov} from './murivoListu.js';
import {oznacovac} from '../oznacenie.js';

const NAZVY = Object.fromEntries(Object.values(PODDRUHY).flat().map(([k, n]) => [k, n])), velke = t => t[0].toUpperCase() + t.slice(1);
export const klucModelu = m => JSON.stringify([m.prvky, m.typy, m.podlazia, m.hladiny, m.rezivo, m.detaily, (m.zadanie || {}).skladby]);
const nazovPrvku = x => NAZVY[predpona(x.znacka || '')] || velke((PRVKY.get(x.p.typ) || {}).meno || (x.p.typ === 'stena' ? 'stena' : 'prvok'));
export const menoPrvku = x => nazovPrvku(x) + ' ' + (x.znacka || x.p.id.toUpperCase());

const rozmerPrvku = x => { const Z = x.dreva.flatMap(d => (d.ram ? d.doska || {B: []} : d).B.map(q => q[1])), S = x.dreva[0].ram ? [0, x.tvar.L] : x.tvar.S; return [S[1] - S[0], Math.max(...Z) - Math.min(...Z), x.sirka].map(Math.round); };

export function zdroj(m) {
  const pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], hladina = p => m.hladiny.find(x => x.id === p.hl) || m.hladiny[0], tlaci = p => { const h = hladina(p); return h.vid !== false && h.tlac !== false; };
  let T = null, text = null; const pamat = new Map(), prvky = new Map();
  const Z = {m, pd, tlaci, spoje: null, oznac: e => (text || (text = oznacovac(m)))(e),
    telesa() { return T || (T = {hranoly: telesaModelu(m.prvky, id => pd(id).z).filter(k => tlaci(k.w)), murivo: telesaMuriva(m.prvky, id => pd(id).z).filter(k => tlaci(k.w)), krov: drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => tlaci(x.p)).map(x => ({...x, druh: x.p.typ === 'stena' ? druhSteny(x.p) : x.p.typ})),      // druh = čím sa prvok na pohľade zapína (rovnaký kľúč ako v ľavom paneli)
      strechy: m.prvky.filter(p => p.typ === 'strecha' && tlaci(p)).map(p => { const P = pd(p.pd); return {p, plochy: plochyStrechy(p, P.z + P.h + (p.dz || 0)).plochy || []}; })}); },
    geometria(v) { const k = v.druh + '|' + (v.druh === 'podorys' ? pd(v.pd).id + '|' + v.rez : v.druh === 'prvok' ? v.prvok + '|' + !!v.obrat + '|' + (v.dosky || '') : v.smer.join() + '|' + (v.pd || '') + '|' + v.skry.join());
      if (!pamat.has(k)) pamat.set(k, v.druh === 'podorys' ? podorys(Z, v) : v.druh === 'prvok' ? (v.dosky ? pohladDosiek : pohladPrvku)(Z, v) : geometria3d(Z, v)); return pamat.get(k); },
    // rovnaké kusy (tá istá značka, bez značky ten istý rozmer) raz s počtom; rozmer = [dĺžka, výška, hrúbka] mm
    prvky(idPd = null) { if (prvky.has(idPd)) return prvky.get(idPd); const G = new Map(), jeho = idPd == null ? () => true : x => pd(x.p.pd) === pd(idPd);
      for (const x of Z.telesa().krov) { if (!jeho(x) || !x.tvar || !x.dreva || !x.dreva.length) continue; const r = rozmerPrvku(x), k = x.znacka || x.p.typ + r.join(); if (G.has(k)) G.get(k).pocet++; else G.set(k, {id: x.p.id, znacka: x.znacka || null, nazov: nazovPrvku(x), typ: x.p.typ, pocet: 1, rozmer: r}); }
      const L = [...G.values()], poradie = [...new Set(L.map(p => p.nazov))]; L.sort((a, b) => poradie.indexOf(a.nazov) - poradie.indexOf(b.nazov) || (a.znacka || '').localeCompare(b.znacka || '', 'sk', {numeric: true})); prvky.set(idPd, L); return L; },
    podlazia() { const {krov, strechy} = Z.telesa(), jeKrov = P => strechy.some(s => pd(s.p.pd) === P) || krov.some(x => pd(x.p.pd) === P && JE_KROV(x.p.typ) && x.tvar); return [...m.podlazia].sort((a, b) => b.z - a.z).map(P => ({pd: P, krov: jeKrov(P), steny: m.prvky.some(p => pd(p.pd) === P && p.typ !== 'strecha'), strop: m.prvky.some(p => pd(p.pd) === P && p.typ === 'sdoska'), zaklady: rezZakladov(Z, P)})); }};
  return Z;
}
