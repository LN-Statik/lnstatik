// Výška odkvapu (22. 12. používateľ: „jednoducho zadávať pri behu kreslenia… a predsa tak, že budem chápať, čo sa deje“).
//   výška odkvapu = strešná rovina na konci presahu, meraná od VRCHU STENY, pri uložení SP od vrchu pomúrnice („od vrchu steny… 0,000 niekedy ani nemám zadaná“).
//   uloženie (strecha.uloz) = čo na stene leží a presahuje: 'krokva' (na pomúrnici so zárezom typu) · 'hp' väzník, presah horným pásom · 'sp' väzník, presah dolným pásom (pravidlá zo starej appky).
//   V modeli ostáva dz = výška roviny nad obrysom stien; výška odkvapu je dz menej pokles po koniec presahu (strana s najväčším poklesom).
//   hrana.z = strana s vlastnou výškou (o koľko je jej rovina nad ostatnými).
// Automatická výška sa drží uloženia aj pri zmene sklonu a presahu; výška zadaná číslom ostane, aká je. Nič iné sa samo nemení.
// Vlastník: tento súbor; zvonka ULOZENIA, novaStrecha(m, moznosti, {pd, hl, body}), dzUlozenia(m, r), vyskaOdkvapu(m, r), nastavVysku(m, r, v), jeAutomaticka(m, r), odPomurnice(r), nazovOdkvapu(r), upravStrechu(m, r, fn), drzOdkvap(m, fn), osadStrechu(m, r, uloz), vyskaStrany(m, r, i), nastavVyskuStrany(m, r, i, v), osadStranu(m, r, i), stranaOsadena(m, r, i), rozdielSteny(m, r, i), oporaPod(m, r), typPod(m, r, druh).
import {presahHrany} from './strecha.js';
import {podklady, rozsah} from './podklad.js';
import {typyDruhu, predvolenyTyp} from './dreva.js';
import {PODDRUHY, predpona} from './druhy.js';
import {osadenie, vyskaNaPomurnici} from './krov.js';
import {odcitaj, jednotkovy, kolmy, plus} from './rovina.js';
import {jeDrevena} from './typSteny.js';

export const ULOZENIA = [['krokva', 'Krokva', 'krokva na pomúrnici'], ['hp', 'HP', 'väzník – presah horným pásom'], ['sp', 'SP', 'väzník – presah dolným pásom']];
// šikmé strany, ktoré určujú spoločnú výšku strechy; strana s vlastnou výškou (hrana.z) sa meria zvlášť od svojej steny
const tg = u => Math.tan(u * Math.PI / 180), sikme = r => { const L = r.hrany.map((x, i) => [x, i]).filter(([x]) => x.d !== 'stit'), S = L.filter(([x]) => !x.z); return S.length ? S : L; };
const pokles = r => Math.max(0, ...sikme(r).map(([x, i]) => presahHrany(r, i) * tg(x.u)));

// typ väzníka / väzby, podľa ktorého sa počíta: ten, čo už pod strechou je, inak posledný typ, inak predvolený
export function typPod(m, r, druh) { const p = m.prvky.find(x => x.typ === druh && x.pd === r.pd && predpona(x.tid) === PODDRUHY[druh][0][0]), T = typyDruhu(m.typy, druh, PODDRUHY[druh][0][0]); return (p && T.find(t => t.id === p.tid)) || T[T.length - 1] || predvolenyTyp(druh); }      // len celé väzníky a väzby (nie námetky, krokvičky)
// čo je pod odkvapom: {zs vrch steny nad výškou podlažia, v výška pomúrnice, od vzdialenosť pomúrnice od obrysu, s jej šírka} – najvyššia stena pod šikmými stranami; bez obrysu ktorákoľvek stena podlažia; bez stien null
export function oporaPod(m, r) {
  const Pk = podklady(m.prvky, m.podlazia), pd = Pk.pd(r.pd), z0 = pd.z + pd.h, O = Pk.opory(pd.id), N = [];
  const pridaj = (o, od, s) => N.push({zs: o.zs - z0, v: o.z - o.zs, od, s, drevena: !!o.drevena});
  if (r.body && r.body.length > 2) sikme(r).forEach(([, i]) => { const A = r.body[i], B = r.body[(i + 1) % r.body.length], dnu = kolmy(jednotkovy(odcitaj(B, A)));
    for (const f of [0.3, 0.5, 0.7]) { const P = plus(A, odcitaj(B, A), f), x = O.map(o => [rozsah(P, dnu, -600, 1500, o.B), o]).filter(q => q[0] && q[0][1] - q[0][0] > 1).sort((a, b) => a[0][0] - b[0][0])[0]; if (x) pridaj(x[1], x[0][0], x[0][1] - x[0][0]); } });
  else for (const w of m.prvky.filter(p => p.typ === 'stena' && Pk.pd(p.pd).id === pd.id)) { const v = w.pom && !w.pom.kusy ? w.pom : null; pridaj({zs: pd.z + w.v, z: pd.z + w.v + (v ? v.v : 0), drevena: jeDrevena(w)}, v ? (w.t - v.s) / 2 : 0, v ? v.s : w.t); }
  return N.sort((a, b) => b.zs + b.v - a.zs - a.v)[0] || null;
}
// od čoho sa odkvap meria: pri SP vrch pomúrnice (22. 12. používateľ: „pri spodnom páse… meraj od hornej hrany pomúrnice“), inak vrch steny
const zaklad = (m, r) => { const o = oporaPod(m, r); return o ? o.zs + (r.uloz === 'sp' ? o.v : 0) : 0; };
export const odPomurnice = r => r.uloz === 'sp';
export const nazovOdkvapu = r => odPomurnice(r) ? 'Odkvap nad pomúrnicou' : 'Odkvap nad stenou';

// výška roviny nad obrysom stien, pri ktorej strecha sadne na uloženie
export function dzUlozenia(m, r) {
  const o = oporaPod(m, r) || {zs: 0, v: 0, od: 0}, H = sikme(r), naj = Math.max(1, ...H.map(([x]) => Math.hypot(1, tg(x.u))));
  if (r.uloz === 'krokva') { const K = typPod(m, r, 'krov'), dz = r.body && r.body.length > 2 ? osadenie(m.prvky, K, m.podlazia, r) : null; return dz != null ? dz : Math.round(Math.max(0, ...H.map(([x]) => vyskaNaPomurnici(K, tg(x.u), o.zs + o.v, o.od, o.drevena ? -Infinity : o.zs, 0)))); }
  const V = typPod(m, r, 'vaznik'), z = o.zs + o.v + V.dp; return Math.round(r.uloz === 'sp' ? z + pokles(r) : z + V.hp * naj);
}
export const vyskaOdkvapu = (m, r) => Math.round((r.dz || 0) - pokles(r) - zaklad(m, r));
export const nastavVysku = (m, r, v) => { r.dz = Math.round(v + pokles(r) + zaklad(m, r)); };
export const jeAutomaticka = (m, r) => !!r.uloz && Math.abs(dzUlozenia(m, r) - (r.dz || 0)) <= 1;
export const osadStrechu = (m, r, uloz = r.uloz) => { r.uloz = uloz; r.dz = dzUlozenia(m, r); };
// jedna strana s vlastnou výškou odkvapu (23. 12. používateľ: „strechy s rôznymi výškami“): meria a osadí sa rovnako ako celá strecha, len od steny pod touto stranou
const lenStrana = (r, i) => ({...r, dz: (r.dz || 0) + (r.hrany[i].z || 0), hrany: r.hrany.map((h, k) => k === i ? {...h, z: 0} : {...h, d: 'stit'})});
const zapisStranu = (r, i, dz) => { const z = Math.round(dz - (r.dz || 0)); if (z) r.hrany[i].z = z; else delete r.hrany[i].z; };
export const vyskaStrany = (m, r, i) => vyskaOdkvapu(m, lenStrana(r, i));
export function nastavVyskuStrany(m, r, i, v) { const x = lenStrana(r, i); nastavVysku(m, x, v); zapisStranu(r, i, x.dz); }
export function osadStranu(m, r, i) { zapisStranu(r, i, dzUlozenia(m, lenStrana(r, i))); }
export const stranaOsadena = (m, r, i) => jeAutomaticka(m, lenStrana(r, i));
// o koľko je stena pod stranou i nižšia (−) alebo vyššia (+) ako tá, na ktorej sedí celá strecha; null = pod stranou stena nie je
export function rozdielSteny(m, r, i) { const a = oporaPod(m, lenStrana(r, i)), b = oporaPod(m, r); return a && b ? a.zs + a.v - b.zs - b.v : null; }
// čo si strecha drží pri zmene: automatická výška sa prepočíta, zadaná výška odkvapu ostane – celá strecha aj strany s vlastnou výškou
const drzanie = (m, r) => { const auto = jeAutomaticka(m, r), v = vyskaOdkvapu(m, r), S = r.hrany.map((h, i) => h.z && h.d !== 'stit' ? {i, auto: stranaOsadena(m, r, i), v: vyskaStrany(m, r, i)} : null).filter(Boolean);
  return () => { if (auto) osadStrechu(m, r); else nastavVysku(m, r, v); for (const s of S) if (r.hrany[s.i] && r.hrany[s.i].d !== 'stit') { if (s.auto) osadStranu(m, r, s.i); else nastavVyskuStrany(m, r, s.i, s.v); } }; };
// úprava sklonu alebo presahu; strecha bez uloženia (staršie projekty) sa správa ako doteraz (dz ostáva)
export function upravStrechu(m, r, fn) { if (!r.uloz) return fn(r); const drz = drzanie(m, r); fn(r); drz(); }

// zmena, ktorá mení uloženie strechy (výška steny alebo pomúrnice, rozmery typu väzníka či väzby): strecha si drží svoj odkvap (22. 12. používateľ: „všetky zmeny sa musia prejaviť aj v 3D a 2D… či sa nestane nejaká anomália“)
export function drzOdkvap(m, fn) { const R = m.prvky.filter(r => r.typ === 'strecha' && r.uloz && oporaPod(m, r)).map(r => ({r, drz: drzanie(m, r)})); fn(); for (const {r, drz} of R) if (oporaPod(m, r)) drz(); }
// strecha podľa nastavení nástroja (náhľad aj hotový prvok): o = {u, presah, uloz, vyska (null = automaticky)}
export function novaStrecha(m, o, {pd, hl, body = []}) {
  const r = {typ: 'strecha', pd, hl, body, hrany: (body.length > 2 ? body : [0]).map(() => ({d: 'sklon', u: o.u})), presah: o.presah, dz: 0, uloz: o.uloz};
  if (o.vyska == null) osadStrechu(m, r); else nastavVysku(m, r, o.vyska); return r;
}
