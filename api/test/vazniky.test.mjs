// Test väzníkov: každá opravená chyba kreslenia, zmenšené strojové prehľadanie striech, nové vlastnosti a skúška v prehliadači (skusobna.mjs). Rozmery sú vymyslené.
import {drevaModelu, predvolenyTyp, platneTypy} from '../../app/model/dreva.js';
import {telesaModelu, kolizie} from '../../app/model/kolizie.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {platneRezivo} from '../../app/model/delenie.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {kontrolaVaznikov} from '../../app/model/kontrolaVaznikov.js';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const kopia = q => JSON.parse(JSON.stringify(q)), nula = () => 0, sk = u => ({d: 'sklon', u}), ST = {d: 'stit', u: 35}, obd = (X, Y) => [[0, 0], [X, 0], [X, Y], [0, Y]];
// dom: steny pod obrysom (os 150 dnu, pomúrnica 145 × 45) a strecha osadená na uloženie; o.bez = strany bez steny, o.v = výšky stien, o.vnutri = ďalšie steny
function dom(body, hrany, {presah = 500, uloz = 'sp', bez = [], v = [], vnutri = [], pom = {s: 145, v: 45}} = {}) {
  const n = body.length, stena = (i, a, b, h = 2755) => ({id: 's' + i, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: h, ref: 'os', pom: pom && {...pom}}), dnu = body.map((B, i) => { const A = body[(i + n - 1) % n], C = body[(i + 1) % n], u = [B[0] - A[0], B[1] - A[1]].map(Math.sign), w = [C[0] - B[0], C[1] - B[1]].map(Math.sign); return [B[0] + 150 * (-u[1] - w[1]), B[1] + 150 * (u[0] + w[0])]; });
  const m = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], hladiny: [{id: 'h1', n: '1', vid: true}], rezivo: platneRezivo(), typy: [], prvky: [...dnu.map((a, i) => bez.includes(i) ? null : stena(i + 1, a, dnu[(i + 1) % n], v[i])).filter(Boolean), ...vnutri.map(([a, b, h], i) => stena(n + i + 1, a, b, h)), {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body, hrany: hrany.map(q => ({...q})), presah, uloz, dz: 0}]};
  osadStrechu(m, m.prvky[m.prvky.length - 1]); return m; }
const tvary = m => drevaModelu(m.prvky, m.typy, m.podlazia), telesa = m => telesaModelu(m.prvky, nula), prieniky = m => kolizie(m.prvky, nula, tvary(m));
// nakreslí ako používateľ: čiara a → b, voliteľne rad po bod K; vráti id nových prvkov
function kresli(m, pred, a, b, K = null, o = {}) { const N = navrhKrovu('vaznik', m, K ? [a, b] : [a], K || b, {pred, koniec: false, ...o}, {pd: 'p1', hl: 'h1'}); m.typy = N.typy; m.prvky = N.platne(); return N.ids.filter(i => m.prvky.some(p => p.id === i)); }
const tvar = (m, id) => tvary(m).find(x => x.p.id === id);

{ // kontrola väzníkov: vety s dôvodom a jednoznačné opravy
  const kontrola = m => kontrolaVaznikov(m, tvary(m), telesa(m)), vety = m => kontrola(m).map(q => q.text), oprav = (m, re) => { const q = kontrola(m).find(k => re.test(k.text)); q.oprava.fn(m); };
  const m = dom(obd(12000, 8000), [sk(30), sk(30), sk(30), sk(30)]), rad = kresli(m, 'V', [2300, 0], [2300, 8000], [9300, 0], {roz: 1000}); chk('kontrola: osadený rad väzníkov je bez pripomienok', !vety(m).length, vety(m));
  const [n1] = kresli(m, 'N', [0, 4000], [2300, 4000]); chk('kontrola: námetok na stene a na nosnom je v poriadku', !vety(m).length, vety(m));
  m.prvky.find(p => p.id === n1).b = [3000, 4000]; chk('kontrola: námetok cez nosný – veta a oprava', /^N1 prechádza cez nosný väzník\.$/.test(vety(m).join()), vety(m)); oprav(m, /prechádza/); chk('kontrola: ukončiť na nosnom', !vety(m).length && Math.abs(m.prvky.find(p => p.id === n1).b[0] - 2277.5) < 0.2, vety(m));
  m.prvky.push({...kopia(m.prvky.find(p => p.id === rad[1])), id: 'v99'}); chk('kontrola: dva väzníky na sebe', vety(m).some(t => /ležia presne na sebe/.test(t)), vety(m)); oprav(m, /na sebe/); chk('kontrola: druhý sa zmaže', !m.prvky.some(p => p.id === 'v99') && !vety(m).length);
  m.rezivo.vyska = 2000; const L = kontrola(m).filter(q => /vysoký/.test(q.text)); chk('kontrola: vyšší ako preprava – raz za značku, všetky kusy', L.length && L.every(q => /preprava najviac 2.000\.$/.test(q.text) && q.oprava.n === 'Rozdeliť na čiapku') && L.reduce((s, q) => s + q.ids.length, 0) < 8, vety(m));
  oprav(m, /vysoký/); chk('kontrola: rozdelený väzník – ešte rezivá pod čiapky', !vety(m).some(t => /vysoký/.test(t)) && vety(m).some(t => /nie sú rezivá/.test(t)), vety(m)); oprav(m, /rezivá/); chk('kontrola: rezivá pridané', !vety(m).length && !prieniky(m).length, [vety(m), prieniky(m)]);
  m.typy.push({...kopia(m.typy.find(t => t.id === 'V1')), id: 'V7'}); m.prvky.find(p => p.id === rad[0]).tid = 'V7'; chk('kontrola: rovnaké typy', vety(m).join() === 'Typy V1, V7 sú rovnaké.', vety(m)); oprav(m, /rovnaké/); chk('kontrola: typy zlúčené', !m.typy.some(t => t.id === 'V7') && m.prvky.find(p => p.id === rad[0]).tid === 'V1');
  const bez = dom(obd(12000, 8000), [sk(30), ST, sk(30), ST], {bez: [2]}); kresli(bez, 'V', [3000, 0], [3000, 8000]); chk('kontrola: chýba stena – jedna podpera', vety(bez).join() === 'V1 má len jednu podperu.', vety(bez));
  const nerovne = dom(obd(12000, 8000), [sk(30), ST, sk(30), ST], {v: [2755, 2755, 2600, 2755]}); kresli(nerovne, 'V', [3000, 0], [3000, 8000]); chk('kontrola: nižšia stena – medzera', vety(nerovne).some(t => /medzera 155/.test(t)), vety(nerovne));
  const mimo = dom(obd(12000, 8000), [sk(30), ST, sk(30), ST]); mimo.prvky.push({id: 'v1', typ: 'vaznik', pd: 'p1', hl: 'h1', a: [20000, 0], b: [20000, 8000], tid: 'V1'}); chk('kontrola: väzník mimo strechy', vety(mimo).join() === 'V1: Nad väzníkom nie je strešná rovina.', vety(mimo));
}
console.log(`VAZNIKY: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
