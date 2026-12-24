// Detaily krovu, ktoré vyšli pri nakreslení a prerábaní skutočných striech (24. 12. používateľ: „nakresliť steny aj väzníky… opraviť chyby“, „nakreslíš a potom sa pokúsiš upraviť strechu a čo všetko tam ostane zle“, „námetok sa má vždy orezať“). Rozmery sú vymyslené.
import {valbovyKoniec, tvary, domL, osadena} from './valby.mjs';
import {predvolenyTyp} from '../../app/model/dreva.js';
import {telesaModelu, kolizieTelies, prienik} from '../../app/model/kolizie.js';
import {konceNaVaznikoch, rozdelUzlabnu, ustupNovym} from '../../app/model/koniecKrokvy.js';
import {drzStyky, nosnyPriKonci, naNosne} from '../../app/model/nadvaznost.js';
import {upravStrechu} from '../../app/model/odkvap.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {prisposobKrov} from '../../app/zakazka/krovSoStrechou.js';
import {doplnModel} from '../../app/projekt/model.js';
import {predpona} from '../../app/model/druhy.js';

let ok = 0, zle = 0; const J = JSON.stringify, kop = q => JSON.parse(J(q)), chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, (typeof d === 'string' ? d : J(d) || '').slice(0, 700)); } }, blizko = (a, b, t = 0.6) => Math.abs(a - b) <= t;
const KAM = {pd: 'p1', hl: 'h1'}, vaz = (id, a, b, tid) => ({id, typ: 'vaznik', ...KAM, a, b, tid}), krk = (id, a, b, tid) => ({id, typ: 'krov', ...KAM, a, b, tid}), VT = {id: 'V1', t: 45, hp: 120, dp: 120, di: 70, pole: 2500, kr: 120, sch: 1}, NT = {id: 'N1', t: 45, hp: 95, dp: 95, di: 70, pole: 1500, za: 240, kr: 120}, PT = {id: 'PN1', t: 45, hp: 120, dp: 120, di: 70, pole: 1500, za: 1500}, KT = {id: 'KR1', ks: 45, kv: 120, zarez: 0}, UT = {id: 'UK1', ks: 45, kv: 120, zarez: 0}, NKT = {id: 'NK1', ks: 45, kv: 120, zarez: 0};
const dopln = (m, typy, prvky) => doplnModel({model: {...kop(m), typy: kop([...m.typy.filter(t => !typy.some(q => q.id === t.id)), ...typy]), prvky: [...kop(m.prvky), ...prvky]}}).model, drevo = (m, id) => tvary(m).find(x => x.p.id === id), kolizie = m => kolizieTelies(telesaModelu(m.prvky, () => 0), tvary(m)).map(k => k.a + '×' + k.b), kus = (m, id) => m.prvky.find(p => p.id === id), holy = m => { m.prvky = m.prvky.filter(p => p.typ === 'stena' || p.typ === 'strecha'); return m; }, dl = p => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);

{ // väzník nakreslený po vnútornú stenu tam aj skončí; pri obryse domu ide až po odkvap
  const m = dopln(holy(valbovyKoniec({X: 14000, Y: 9000})), [VT], [vaz('v1', [5000, 0], [5000, 5000], 'V1'), vaz('v2', [6000, 0], [6000, 9000], 'V1'), vaz('v3', [7000, 300], [7000, 8700], 'V1')]), S = id => drevo(m, id).tvar.S; chk('koniec vnútri domu ostane, kde je nakreslený', blizko(S('v1')[1], 5000, 1) && blizko(S('v1')[0], -500, 1), S('v1')); chk('koniec pri obryse domu ide po odkvap', blizko(S('v2')[1], 9500, 1) && blizko(S('v3')[0], -800, 1) && blizko(S('v3')[1], 9200, 1), [S('v2'), S('v3')]);
}
{ // horný pás nárožného a námetku sa oreže o väzník, ktorý stojí v ceste a má pás v plnej výške strechy; zníženému pod valbou ide ponad
  const X = 14000, Y = 9000, u = 30, hot = prvy => { const m = valbovyKoniec({X, Y, u, prvy}); m.prvky = m.prvky.filter(p => !['KR', 'NK'].includes(predpona(p.tid || ''))); return m; }, m = hot(3500), PN = m.prvky.filter(p => predpona(p.tid || '') === 'PN'); chk('valba je nakreslená', PN.length === 4 && !kolizie(m).length, kolizie(m));
  const plny = {...VT, id: 'V7', kr: 0}, s = dopln(m, [plny], [vaz('vx', [4500, 0], [4500, Y], 'V7')]), za = id => { const S = drevo(s, id).tvar; return S.H[S.H.length - 1][0]; }, ich = PN.filter(p => p.a[0] < X / 2).map(p => p.id); chk('väzník vo vrchole valby: nárožné na jeho boku skončia', !kolizie(s).filter(k => k.includes('vx') && ich.some(id => k.includes(id))).length, [kolizie(s), ich.map(za)]);
}
{ // väzník pod hrebeňom má pás v plnej výške (krokvy cezeň nejdú), pod valbou nižšie o krokvu
  const h = {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], hladiny: [{id: 'h1', n: 'H', vid: true, zam: false}], typy: [], prvky: []}, S = [[150, 150], [7850, 150], [7850, 4850], [150, 4850]]; h.prvky = [...S.map((a, i) => ({id: 's' + (i + 1), typ: 'stena', ...KAM, a, b: S[(i + 1) % 4], t: 300, v: 2755, ref: 'os', pom: {s: 145, v: 45}})), {id: 'r1', typ: 'strecha', ...KAM, body: [[0, 0], [8000, 0], [8000, 5000], [0, 5000]], hrany: [{d: 'sklon', u: 25}, {d: 'stit'}, {d: 'sklon', u: 25}, {d: 'stit'}], presah: 500, uloz: 'sp', dz: 0}];
  const m = dopln(osadena(h), [VT], [vaz('v1', [0, 2500], [8000, 2500], 'V1'), vaz('v2', [0, 1200], [8000, 1200], 'V1')]), pod = id => { const {R, H} = drevo(m, id).tvar, na = C => { const i = C.findIndex(p => p[0] >= 4000), [p, q] = [C[i - 1], C[i]]; return p[1] + (q[1] - p[1]) * (4000 - p[0]) / (q[0] - p[0]); }; return na(R) - na(H); }; chk('pod hrebeňom plná výška', pod('v1') < 25, pod('v1')); chk('pod rovinou naprieč o krokvu nižšie', blizko(pod('v2'), 120 / Math.cos(25 * Math.PI / 180), 25), pod('v2'));
}
{ // väzník končí na námetku (kút dvoch krídel): dosadne na jeho bok a drží sa ho aj po zmene hrúbky
  const V = vaz('v1', [3000, 0], [3000, 2010], 'V1'), N = vaz('n1', [0, 2000], [4000, 2000], 'N1'), T = [{id: 'V1', t: 45}, {id: 'N1', t: 45}], n = nosnyPriKonci([V, N], T, V, 'b'), r = naNosne([V, N], T, V); chk('nosný môže byť aj námetok', n && n.id === 'n1' && blizko(r.b[1], 1977.5), [n, r]);
  const m = {prvky: [r, N], typy: kop(T)}; drzStyky(m, q => { q.typy[1].t = 90; }); chk('hrubší námetok: väzník skončí na jeho novom boku', blizko(kus(m, 'v1').b[1], 1955), kus(m, 'v1').b);
}
{ // väzník pozdĺž steny (prievlak prístrešku) námetky nezastaví
  const m = holy(valbovyKoniec({X: 14000, Y: 9000})), po = dopln(m, [VT, NT], [vaz('vp', [150, 0], [150, 9000], 'V1'), vaz('v1', [2600, 0], [2600, 9000], 'V1')]), r = navrhKrovu('vaznik', po, [[0, 4500], [2600, 4500]], [2600, 4500], {pred: 'N', tid: 'N1'}, KAM), N = r.platne().find(p => r.ids.includes(p.id)); chk('námetok ide od odkvapu po nosný, nie po prievlak na stene', !!N && blizko(Math.max(N.a[0], N.b[0]), 2577.5) && Math.min(N.a[0], N.b[0]) < 1, N);
}
{ // úžľabná krokva na väzníkoch: 45 × 120 bez zárezu, ostane v celku, rozdelí ju až používateľ
  const t = predvolenyTyp('krov', 'UK'); chk('predvolená úžľabná krokva je 45 × 120 bez zárezu', t.ks === 45 && t.kv === 120 && !(t.zarez > 0), t);
  const V = [4500, 5400, 6300].map((x, i) => vaz('v' + (i + 1), [x, 0], [x, 7000], 'V1')), m = dopln(osadena(domL()), [{...VT, kr: 0}], V), r = navrhKrovu('krov', m, [[7000, 7000], [3800, 3800]], [3800, 3800], {pred: 'UK'}, KAM), nova = r.platne().filter(p => r.ids.includes(p.id)); chk('nakreslí sa jeden kus', nova.length === 1, nova);
  const M = {...m, typy: r.typy, prvky: kop(r.platne())}, uk = nova[0].id, pred = kolizie(M), ids = rozdelUzlabnu(M, uk), kusy = ids.map(id => kus(M, id)); chk('na rozdelenie čaká: v celku ide cez väzníky', pred.filter(k => k.includes(uk)).length === 3, pred); chk('rozdelená je z kusov medzi väzníkmi a nič do ničoho nezasahuje', ids.length === 4 && ids[0] === uk && !kolizie(M).length && kusy.every(p => dl(p) > 150), [ids, kolizie(M), kusy.map(p => [p.a, p.b])]); chk('konce kusov ležia na bokoch väzníkov', kusy.flatMap(p => [p.a[0], p.b[0]]).filter(x => V.some(v => blizko(Math.abs(x - v.a[0]), 22.5, 0.3))).length === 6, kusy.map(p => [p.a[0], p.b[0]])); chk('druhý raz niet čo deliť', !rozdelUzlabnu(M, uk).length);
  // zmena sklonu a roh posunutý: úžľabná nezmizne, ostane pri väzníkoch
  for (const [meno, fn] of [['sklon 34°', q => q.hrany.forEach(h => { h.u = 34; })], ['krídlo širšie o 300', q => { q.body[2][0] = q.body[1][0]; q.body[3][0] += 300; q.body[4][0] += 300; }]]) { const n = kop(M); upravStrechu(n, n.prvky.find(p => p.typ === 'strecha'), fn); const zmizlo = prisposobKrov(M, n), U = n.prvky.filter(p => predpona(p.tid || '') === 'UK'); chk('úžľabná po zmene strechy (' + meno + ') ostane a dosadne na väzníky', U.length >= 3 && zmizlo <= 1 && !kolizie(n).some(k => U.some(p => k.includes(p.id))), [U.length, zmizlo, kolizie(n)]); }
}
{ // krokva nakreslená spoza úžľabia patrí rovine, po ktorej stúpa; po zmene strechy začne rovnako ďaleko od nového úžľabia
  const m = dopln(osadena(domL()), [{...VT, kr: 0}, KT], [krk('k1', [5800, 6500], [5800, 3600], 'KR1')]), x = drevo(m, 'k1'); chk('krokva pri úžľabí má tvar', x && x.tvar, x && x.chyba);
  const n = kop(m); upravStrechu(n, n.prvky.find(p => p.typ === 'strecha'), q => { q.body[2][1] += 400; q.body[3][1] += 400; }); prisposobKrov(m, n); const k = kus(n, 'k1'); chk('po posune úžľabia sa jej začiatok posunie s ním', k && !blizko(k.a[1], 6500, 1) || k && J(k.a) === J(kus(m, 'k1').a) && !kolizie(n).length, k);
}
{ // krokva pod valbou, ktorá sa zmení na štít, nemá po čom stúpať – zmizne
  const m = dopln(holy(valbovyKoniec({X: 14000, Y: 9000})), [KT], [krk('k1', [300, 4500], [3000, 4500], 'KR1'), krk('k2', [7000, 300], [7000, 4300], 'KR1')]), n = kop(m); upravStrechu(n, n.prvky.find(p => p.typ === 'strecha'), q => { q.hrany[3] = {d: 'stit'}; }); const zmizlo = prisposobKrov(m, n); chk('krokva naprieč hrebeňom zmizne, krokva po spáde ostane', zmizlo === 1 && !kus(n, 'k1') && !!kus(n, 'k2'), [zmizlo, n.prvky.filter(p => p.typ === 'krov')]);
}
{ // krokvy ustúpia aj väzníku, ktorý sa nakreslí alebo posunie až po nich
  const m = dopln(holy(valbovyKoniec({X: 14000, Y: 9000})), [{...VT, kr: 0}, KT], [krk('k1', [7000, 300], [7000, 4300], 'KR1')]), P = [...kop(m.prvky), vaz('v1', [5000, 4310], [9000, 4310], 'V1')], s = {...m, prvky: P}, K = kop(ustupNovym(s, ['v1'])).find(p => p.id === 'k1'); chk('nakreslený väzník: krokva skončí na jeho boku', !kolizie({...s, prvky: ustupNovym(s, ['v1'])}).length && K.b[1] <= 4287.6, [K, kolizie(s)]);
  const zarez = {...m, typy: m.typy.map(t => t.id === 'KR1' ? {...t, zarez: 30} : t), prvky: P}; chk('krokva so zárezom sa nemení', J(ustupNovym(zarez, ['v1']).find(p => p.id === 'k1')) === J(P.find(p => p.id === 'k1'))); chk('pri kuse, ktorý jej v ceste nie je, tiež nie', J(ustupNovym({...m, prvky: [...kop(m.prvky), vaz('v2', [2000, 1000], [2000, 4000], 'V1')]}, ['v2']).find(p => p.id === 'k1')) === J(kus(m, 'k1')));
}
{ // krokva medzi dvoma nárožnými (vrchol valby) sa zreže tak, aby do žiadnej nešla
  const m = holy(valbovyKoniec({X: 14000, Y: 9000})), s = dopln(m, [NKT, KT], [krk('n1', [0, 0], [4500, 4500], 'NK1'), krk('n2', [0, 9000], [4500, 4500], 'NK1'), krk('k1', [300, 4500], [4500, 4500], 'KR1')]), P = konceNaVaznikoch({...s, prvky: konceNaVaznikoch(s, ['n1', 'n2'])}, ['k1']), n = {...s, prvky: P}; chk('krokva vo vrchole valby nezasahuje do nárožných', !kolizie(n).some(k => k.includes('k1')) && dl(kus(n, 'k1')) > 3500, [kolizie(n), kus(n, 'k1')]);
}
{ // koniec nárožnej krokvy na väzníku je na ňom aj po zmene strechy
  const m0 = holy(valbovyKoniec({X: 14000, Y: 9000})), s0 = dopln(m0, [{...VT, kr: 0}, NKT], [vaz('v1', [3000, 0], [3000, 9000], 'V1'), krk('n1', [0, 0], [3100, 3100], 'NK1')]), s = {...s0, prvky: konceNaVaznikoch(s0, ['n1'])}, n = kop(s); chk('nárožná krokva končí na boku väzníka', !kolizie(s).length, kolizie(s)); upravStrechu(n, n.prvky.find(p => p.typ === 'strecha'), q => { q.hrany[3].u = 36; }); prisposobKrov(s, n); const k = kus(n, 'n1'), v = kus(n, 'v1'); chk('po zmene sklonu valby má koniec stále na jeho boku', !!k && blizko(k.b[0], v.a[0] - 22.5, 1) && !prienik(drevo(n, 'n1'), drevo(n, 'v1')), [k, v]);
}
console.log('DETAILY KROVU: OK ' + ok + ' · ZLE ' + zle); process.exitCode = zle ? 1 : 0;
