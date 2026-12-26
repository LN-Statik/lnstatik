// Test mazania klávesou Delete (23. 12. používateľ: „delete nefunguje… to má fungovať všade“, „pre hociktorý prvok, na ktorý viem kliknúť, chcem vedieť proste vymazať s Delete“): plocha 2D aj 3D, pohľad na stenu, výkres. Rez väzby: rez-uprava.test.mjs. Bez dlhého klikania po ploche: node test/mazanie.test.mjs list
import {skusobna} from './skusobna.mjs';
import {MODELY, strecha, st} from './modely.mjs';
import {STARE} from './krov-modely.mjs';
import {zmazRoh} from '../../app/model/rohObrysu.js';

let ok = 0, zle = 0; const J = JSON.stringify, kop = q => JSON.parse(J(q)), chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d.slice(0, 400) : J(d).slice(0, 600)); } };
const obnov = (S, j) => S.p.evaluate(j => window.__P.S.zmen(m => { const n = JSON.parse(j); Object.keys(m).forEach(k => delete m[k]); Object.assign(m, n); }), j);

{ // roh tvaru: strecha (aj hrana), uzavretá a otvorená čiara; keď by tvar zanikol, nič sa nezmení
  const r = strecha(), c = {id: 'c1', typ: 'ciara', body: [[0, 0], [1, 0], [1, 1]], zavreta: false}, P = [r, c]; chk('roh strechy zmizne aj s hranou', zmazRoh(P, {id: 'r1', k: 'r1'}) && r.body.length === 3 && r.hrany.length === 3); chk('trojuholník už roh nestratí', !zmazRoh(P, {id: 'r1', k: 'r0'}) && r.body.length === 3); chk('hrana ani stred nie sú roh', !zmazRoh(P, {id: 'r1', k: 'h0'}));
  chk('bod čiary zmizne, posledné dva ostanú', zmazRoh(P, {id: 'c1', k: 'v1'}) && c.body.length === 2 && !zmazRoh(P, {id: 'c1', k: 'v0'}));
}
for (const [n, model] of [['murovaný dom', MODELY[2]()], ['drevodom', MODELY[MODELY.length - 1]()], ['krov', STARE()['plna vazba']]]) for (const pohlad of process.argv[2] === 'list' ? [] : ['2d', '3d']) {      // všetko, čo sa na ploche dá vybrať klikom
  const S = await skusobna({model: kop(model), sirka: 1536, vyska: 860, pohlad}), {p} = S; await S.cely(); const m0 = J(await S.model()), videne = new Set(), nie = [];
  for (let y = 80; y < 730; y += 70) for (let x = 330; x < 1220; x += 60) { await p.mouse.move(x, y); await p.mouse.click(x, y); await S.pockaj(15); const V = await S.vybrane(), k = V.join(); if (!V.length || videne.has(k)) { await S.klaves('Escape'); continue; } videne.add(k); await S.klaves('Delete'); await S.pockaj(40); const m = await S.model(); if (J(m) === m0 || V.some(id => m.prvky.some(q => q.id === id)) || (await S.vybrane()).length) nie.push(k); await obnov(S, m0); await S.pockaj(30); await S.klaves('Escape'); }
  chk(`${n} ${pohlad}: Delete zmaže všetko, na čo sa kliklo (${videne.size} druhov výberu)`, videne.size >= (pohlad === '3d' ? 3 : 1) && !nie.length, nie); chk(`${n} ${pohlad}: konzola bez chýb`, !S.chyby.length, S.chyby); await S.zavri();
}
{ // bod v ruke: roh strechy zmizne, koniec steny = celá stena; po zmazaní rýchly klik nie je dvojklik; výkres
  const S = await skusobna({model: kop(MODELY[2]()), sirka: 1536, vyska: 860, pohlad: '2d'}), {p} = S; await S.cely(); const m0 = await S.model(), s = m0.prvky.find(q => q.typ === 'stena'), u = {...strecha(), id: 'c9', typ: 'ciara', hrany: undefined, zavreta: true, body: [[-4000, 0], [-2000, 0], [-2000, 2000], [-4000, 2000]], pd: 'p1', hl: 'h1', hrubka: 0.35, ciara: 'plna', mierka: 20, farba: '#E6E9EE'};
  await p.evaluate(u => window.__P.S.zmen(m => { m.prvky.push(u); }), u); await S.cely(); await S.vyber(['c9']); await S.pockaj(100); await S.klik([-2000, 2000]); await S.klaves('Delete'); await S.pockaj(80); const c = (await S.model()).prvky.find(q => q.id === 'c9'); chk('roh v ruke: Delete odoberie len ten roh', c && c.body.length === 3, c && c.body);
  await S.vyber([s.id]); await S.pockaj(100); const b = await p.evaluate(id => { const P = window.__P, w = P.S.p.model.prvky.find(q => q.id === id); return [w.a, w.b]; }, s.id); await S.klik([(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2]); await S.klaves('Delete'); await S.pockaj(80); chk('bod steny v ruke: Delete zmaže stenu', !(await S.model()).prvky.some(q => q.id === s.id));
  chk('konzola bez chýb', !S.chyby.length, S.chyby); await S.zavri();
}
{ // výkres: pohľad, roh kresby v ruke, celá kresba, pečiatka
  const S = await skusobna({model: {prvky: [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [6000, 4000])]}, sirka: 1536, vyska: 860}), {p, pockaj} = S; await p.click('[data-pohlad=vykres]'); await p.waitForSelector('[data-vloz=podorys]'); await pockaj(150); await p.click('[data-vloz=podorys]'); await pockaj(500); const list = async () => (await S.model()).vykresy.listy[0], L0 = await list();
  const px = q => p.evaluate(([x, y]) => { const t = document.querySelector('.vk-list').getAttribute('transform').match(/-?[\d.]+/g).map(Number), r = document.querySelector('.vk').getBoundingClientRect(), H = +document.querySelector('.vk-papier').getAttribute('height') / 10, k = t[2] * 10; return [r.left + t[0] + x * k, r.top + t[1] + (H - y) * k]; }, q), klik = async q => { const c = await px(q); await p.mouse.move(...c); await pockaj(40); await p.mouse.click(...c); await pockaj(100); }, druhy = async () => (await list()).prvky.map(q => q.typ).join();
  await p.keyboard.press('Escape'); await p.click('[data-vk-nastroj=obdlznik]'); await klik([20, 60]); await klik([60, 30]); await S.klaves('Escape'); await S.klaves('Escape'); chk('na liste je pohľad a obdĺžnik', await druhy() === 'pohlad,ciara', await druhy()); await klik([20, 45]); await klik([20, 60]); await S.klaves('Delete'); await pockaj(100); const c = (await list()).prvky.find(q => q.typ === 'ciara'); chk('výkres: roh v ruke zmizne sám', c && c.body.length === 3, c);
  await S.klaves('Escape'); await klik([40, 30]); await S.klaves('Delete'); await pockaj(100); chk('výkres: kresba zmizne celá', await druhy() === 'pohlad', await druhy()); const v = L0.prvky[0]; await klik([v.o[0] + 5, v.o[1] + 5]); await S.klaves('Delete'); await pockaj(150); chk('výkres: pohľad', await druhy() === '', await druhy());
  const W = await p.$eval('.vk-papier', e => +e.getAttribute('width') / 10); await klik([W - 60, 20]); await S.klaves('Delete'); await pockaj(100); chk('výkres: pečiatka sa vypne', L0.pec && !(await list()).pec, (await list()).pec);
  chk('konzola bez chýb', !S.chyby.length, S.chyby); await S.zavri();
}
console.log('MAZANIE: OK ' + ok + ' · ZLE ' + zle); process.exitCode = zle ? 1 : 0;
