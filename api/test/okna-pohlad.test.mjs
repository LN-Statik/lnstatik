// Test okien a dverí na pohľade na stenu (23. 12. používateľ: „otvorom sprav niečo, z čoho bude hneď na prvý pohľad zrejmé, že je to otvor“): rám, krídla, smer otvárania, názov s rozmerom; na výkrese aj v okne steny, zvnútra aj zvonka.
// Bez prehliadača: node test/okna-pohlad.test.mjs vypocty
import {pohladOtvoru, nazovOtvoru} from '../../app/model/znackaOtvoru.js';
import {zdroj} from '../../app/model/vykresy/zdroj.js';
import {skladac} from '../../app/model/vykresy/list.js';
import {novyVykres, novyList} from '../../app/model/vykresy/udaje.js';
import {prekryv, rohyTextu} from '../../app/model/vykresy/tvary.js';
import {doplnModel} from '../../app/projekt/model.js';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } }, J = JSON.stringify, bez = t => t.replace(/\s/g, ' ');
{ // tvar: všetko vnútri otvoru, čiary otvárania z pántov ku kľučke
  let mimo = 0; for (const d of ['okno', 'dvere']) for (const kr of [1, 2, 's', 0]) for (const zav of ['a', 'b']) for (const [w, h] of [[900, 2100], [1500, 1300], [500, 500], [3000, 2100]]) { const q = pohladOtvoru({d, w, h, kr, zav}); for (const [x, y] of [...q.ram, ...q.sklo, ...q.symbol, ...q.klucka].flat()) if (x < -0.01 || x > w + 0.01 || y < -0.01 || y > h + 0.01) mimo++; } chk('rám, sklo, znak aj kľučka sú v otvore', !mimo, mimo);
  const l = pohladOtvoru({d: 'okno', w: 1000, h: 1200, kr: 1, zav: 'a'}), p = pohladOtvoru({d: 'okno', w: 1000, h: 1200, kr: 1, zav: 'b'}), dve = pohladOtvoru({d: 'okno', w: 1500, h: 1300, kr: 2}), prie = pohladOtvoru({d: 'dvere', w: 900, h: 2100, kr: 0}); chk('jedno krídlo: dve čiary z rohov pri pántoch sa stretnú pri kľučke', l.sklo.length === 1 && l.symbol.length === 2 && J(l.symbol[0][1]) === J(l.symbol[1][1]) && l.symbol[0][0][0] < 200 && l.symbol[0][1][0] > 800); chk('opačné zavesenie = zrkadlovo', p.symbol[0][0][0] > 800 && p.symbol[0][1][0] < 200); chk('dvojkrídlové sa stretne v strede', dve.sklo.length === 2 && dve.symbol.length === 4 && Math.abs(dve.symbol[0][1][0] - 750) < 60 && Math.abs(dve.symbol[2][1][0] - 750) < 60, dve.symbol); chk('priechod bez dverí má kríž', prie.symbol.length === 2 && !prie.sklo.length);
  chk('názov s rozmerom a parapetom', J(nazovOtvoru({d: 'okno', w: 1500, h: 1300, p: 900}).map(bez)) === J(['Okno 1 500 × 1 300', 'parapet 900']) && J(nazovOtvoru({d: 'dvere', w: 900, h: 2100, p: 0, kr: 1}).map(bez)) === J(['Dvere 900 × 2 100', '']) && bez(nazovOtvoru({d: 'dvere', w: 900, h: 2100, p: 0, kr: 0})[0]) === 'Otvor 900 × 2 100');
}
const O = [{id: 'o1', d: 'okno', s: 2500, w: 1500, p: 900, h: 1300, kr: 2, zav: 'a', str: 1}, {id: 'o2', d: 'dvere', s: 6200, w: 900, p: 0, h: 2100, kr: 1, zav: 'a', str: 1}, {id: 'o3', d: 'okno', s: 8200, w: 600, p: 1500, h: 600, kr: 1, zav: 'b', str: 1}], model = () => doplnModel({cislo: 'T', model: {typy: [{id: 'DS1'}], prvky: [{id: 's1', typ: 'stena', pd: 'p1', hl: 'h1', a: [0, 0], b: [10000, 0], t: 140, v: 2800, tid: 'DS1', pom: null, otvory: O}]}});
{ // výkres: názvy pri otvoroch, neprekrývajú sa navzájom; obrátený pohľad ich zrkadlí
  const P = model(), V = novyVykres(), l = novyList(V); V.listy.push(l); for (const [m, obrat] of [[25, false], [50, false], [50, true], [100, false]]) { l.prvky = [{id: 'v1', typ: 'pohlad', druh: 'prvok', prvok: 's1', o: [20, 60], m, c: null, skry: [], styl: 'cb', n: null, koty: true, ...(obrat ? {obrat: true} : {})}]; const S = skladac({retaze: () => [[], []]}); S.model(P.model); const w = S.list({V, l, projekt: P}).find(q => q.id === 'v1'), T = [...w.T, ...(w.orezane || [])].filter(t => t.t != null && t.t.trim()), mena = T.filter(t => /^(Okno|Dvere)/.test(t.t)), n = '1 : ' + m + (obrat ? ' z druhej strany' : '');
    chk(n + ': ' + (m > 50 ? 'názov len tam, kde sa zmestí' : m > 25 ? 'okno aj dvere majú názov' : 'každý otvor má názov'), mena.length >= (m > 50 ? 0 : m > 25 ? 2 : 3), mena.map(t => t.t)); const R = T.map(t => { const q = rohyTextu(t), X = q.map(b => b[0]), Y = q.map(b => b[1]); return [Math.min(...X) + 0.05, Math.min(...Y) + 0.05, Math.max(...X) - 0.05, Math.max(...Y) - 0.05]; }), cez = []; mena.forEach(t => { const i = T.indexOf(t); R.forEach((r, j) => { if (j !== i && prekryv(R[i], r)) cez.push([t.t, T[j].t]); }); }); chk(n + ': názov otvoru neleží na inom texte', !cez.length, cez.slice(0, 4)); }
  const G = zdroj(P.model).geometria({druh: 'prvok', prvok: 's1', skry: []}), k = G.kusy.filter(q => q.druh === 'otvor'); chk('otvor je sklo s rámom za drevom rámu', k.some(q => q.tr === 'otvorSklo') && k.some(q => q.tr === 'otvorRam') && k.some(q => q.tr === 'otvorZnak'));
}
if (process.argv[2] !== 'vypocty') {
  const {skusobna} = await import('./skusobna.mjs'), S = await skusobna({model: {typy: [{id: 'DS1'}], prvky: model().model.prvky}, sirka: 1400, vyska: 800}), {p, pockaj} = S;
  try {
    await S.vyber(['s1']); await pockaj(150); await p.click('[data-pohlad-steny]'); await pockaj(450); const znaky = () => p.$$eval('.rz-znak', E => E.map(e => e.getAttribute('d'))); const a = await znaky(); chk('okno steny: pri každom otvore rám a smer otvárania', a.length === 6 && a.every(d => d.length > 20), a.length); await p.click('[data-pohlad-z=von]'); await pockaj(300); const b = await znaky(); chk('pohľad zvonka sa zrkadlí', b.length === 6 && b[0] !== a[0]); chk('žiadna chyba v konzole', !S.chyby.length, S.chyby);
  } finally { await S.zavri(); }
}
console.log(`OKNÁ NA POHĽADE: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
