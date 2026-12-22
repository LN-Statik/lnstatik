// Test klasického krovu: výpočty všetkých častí, kontrola chýb a kreslenie v skúšobni. Rozmery sú vymyslené.
import {drevaModelu, predvolenyTyp} from '../../app/model/dreva.js';
import {kolizie, telesaModelu} from '../../app/model/kolizie.js';
import {dosadnutie} from '../../app/model/krov.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {kontrolaKrovu} from '../../app/model/kontrolaKrovu.js';
import {prichytenie, chyt, TYPY_PRICHYTENIA} from '../../app/zakazka/prichytenie.js';
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const PD = [{id: 'p1', n: '1', z: 0, h: 2800}], POM = {s: 140, v: 140}, kopia = x => JSON.parse(JSON.stringify(x));
const stena = (id, a, b, pom = POM) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2800, ref: 'os', pom: pom && {...pom}});
// obdĺžnikový dom W × H (osi stien), hrany strechy s = sklon, t = štít
function dom(W, H, hrany = 'stst', u = 35, presah = 500) {
  const m = {podlazia: kopia(PD), typy: [predvolenyTyp('krov'), predvolenyTyp('vaznica')], prvky: [stena('s1', [0, 0], [W, 0]), stena('s2', [W, 0], [W, H]), stena('s3', [W, H], [0, H]), stena('s4', [0, H], [0, 0]),
    {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[-150, -150], [W + 150, -150], [W + 150, H + 150], [-150, H + 150]], hrany: [...hrany].map(d => ({d: d === 's' ? 'sklon' : 'stit', u})), presah, dz: 0, uloz: 'krokva'}]};
  osadStrechu(m, m.prvky[4], 'krokva'); return m;
}
const krov = (id, a, b, tid = 'K1') => ({id, typ: 'krov', pd: 'p1', hl: 'h1', a, b, tid}), vaznica = (id, a, b, z = 0, tid = 'P1') => ({id, typ: 'vaznica', pd: 'p1', hl: 'h1', a, b, z, tid});
const dreva = m => drevaModelu(m.prvky, m.typy, m.podlazia), kol = m => kolizie(m.prvky, () => 0, dreva(m)), kontrola = m => kontrolaKrovu(m, dreva(m), telesaModelu(m.prvky, () => 0));

{ // kontrola: hotový krov bez viet; krokva bez podpery, nízka strecha, väznica pod krokvami a mimo nich; opravy naozaj opravia
  const m = dom(10000, 7000); m.prvky.push(krov('k1', [2000, -150], [2000, 7150]), krov('k2', [3000, -150], [3000, 7150]), vaznica('w1', [500, 2200], [9500, 2200])); m.prvky.at(-1).z = dosadnutie(m.prvky, m.typy, m.podlazia, m.prvky.at(-1));
  chk('kontrola: správny krov nemá žiadnu vetu', !kontrola(m).length, JSON.stringify(kontrola(m)));
  const n = kopia(m); n.prvky[4].dz += 90; let L = kontrola(n); chk('kontrola: strecha vysoko – krokvy neležia, jeden riadok pre obe', L.length === 2 && L.some(q => q.text === 'Krokva neleží na pomúrnici – medzera 60.' && q.ids.join() === 'k1,k2' && q.oprava.n === 'Osadiť strechu') && L.some(q => q.ids.join() === 'w1'), JSON.stringify(L));
  const o = kopia(m); o.prvky = o.prvky.filter(p => p.id !== 'w1'); o.prvky[4].dz -= 90; L = kontrola(o); chk('kontrola: strecha nízko – zárez hlbší ako dovolený, tlačidlo osadí strechu', L.length === 1 && /Zárez na pomúrnici by mal 120 – viac ako polovicu/.test(L[0].text) && L[0].oprava.n === 'Osadiť strechu', JSON.stringify(L));
  L[0].oprava.fn(o); chk('kontrola: po osadení je krov v poriadku', !kontrola(o).length && !kol(o).length, JSON.stringify([kontrola(o), kol(o)]));
  const w = kopia(m); w.prvky.at(-1).z -= 80; L = kontrola(w); chk('kontrola: väznica nízko – medzera a tlačidlo', L.length === 1 && /^Krokvy na väznici neležia – medzera 5[01]\.$/.test(L[0].text) && L[0].oprava.n === 'Dosadnúť pod krokvy', JSON.stringify(L)); L[0].oprava.fn(w); chk('kontrola: dosadnutie väznicu opraví', !kontrola(w).length && w.prvky.at(-1).z === m.prvky.at(-1).z);
  const v = kopia(m); v.prvky.at(-1).a = [5000, 2200]; chk('kontrola: väznica mimo krokiev', kontrola(v).some(q => q.text === 'Väznica nie je pod žiadnou krokvou.' && q.ids[0] === 'w1' && !q.oprava), JSON.stringify(kontrola(v)));
  const b = dom(10000, 7000); b.prvky = b.prvky.filter(p => p.typ !== 'stena'); b.prvky.push(krov('k1', [2000, -150], [2000, 7150])); chk('kontrola: krokva bez podpery', kontrola(b).length === 1 && /nemá podperu/.test(kontrola(b)[0].text), JSON.stringify(kontrola(b)));
}
{ // chytený bod nesie výšku: roh koruny steny, vrch pomúrnice, šikmá hrana strechy v mieste chytenia
  const m = dom(10000, 7000, 'ssss'), C = prichytenie(m.prvky, {viditelny: () => true, podlazie: () => m.podlazia[0]}), typy = Object.fromEntries(TYPY_PRICHYTENIA.map(([k, , zap]) => [k, zap])), z0 = 2800 + m.prvky[4].dz, k = Math.tan(35 * Math.PI / 180);
  const obr = ([x, y], z) => [x, y - 1.37 * z], ch = (x, y, z) => chyt(C, {p: [x, y], a: null, typy, obr, mx: x, my: y - 1.37 * z, px: 10}), blizko = (a, b) => a != null && Math.abs(a - b) < 1;
  const a = ch(-150, -150, 2800), b = ch(5000, 70, 2940), h = ch(1600, 1600, z0 + 1750 * k); chk('prichytenie: výška rohu steny, pomúrnice a miesta na nároží', a && blizko(a.z, 2800) && b && blizko(b.z, 2940) && h && h.druh === 'hrany' && blizko(h.z, z0 + 1750 * k) && blizko(h.p[0], 1600), JSON.stringify([a, b, h]));
}
console.log(`KROV: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
