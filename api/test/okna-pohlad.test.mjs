// Test okien a dverí na pohľade na stenu (23. 12. používateľ: „otvorom sprav niečo, z čoho bude hneď na prvý pohľad zrejmé, že je to otvor“ a „krídlo, dvere a okná tam nedávaj, aby to nemýlilo, či je to ešte drevo alebo nie“): na výkrese a v okne steny podfarbené pole s názvom a rozmerom, žiadny rám ani krídlo; v 3D tabuľa s krídlom ako doteraz, okno a dvere rôznej farby („v 3D nechaj tak, ako bolo… bol rozdiel v okne a v dverách“).
// Bez prehliadača: node test/okna-pohlad.test.mjs vypocty
import {nazovOtvoru} from '../../app/model/znackaOtvoru.js';
import {zdroj} from '../../app/model/vykresy/zdroj.js';
import {skladac} from '../../app/model/vykresy/list.js';
import {novyVykres, novyList} from '../../app/model/vykresy/udaje.js';
import {prekryv, rohyTextu} from '../../app/model/vykresy/tvary.js';
import {doplnModel} from '../../app/projekt/model.js';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } }, J = JSON.stringify, bez = t => t.replace(/\s/g, ' ');
chk('názov s rozmerom a parapetom', J(nazovOtvoru({d: 'okno', w: 1500, h: 1300, p: 900}).map(bez)) === J(['Okno 1 500 × 1 300', 'parapet 900']) && J(nazovOtvoru({d: 'dvere', w: 900, h: 2100, p: 0, kr: 1}).map(bez)) === J(['Dvere 900 × 2 100', '']) && bez(nazovOtvoru({d: 'dvere', w: 900, h: 2100, p: 0, kr: 0})[0]) === 'Otvor 900 × 2 100');
const O = [{id: 'o1', d: 'okno', s: 2500, w: 1500, p: 900, h: 1300, kr: 2, zav: 'a', str: 1}, {id: 'o2', d: 'dvere', s: 6200, w: 900, p: 0, h: 2100, kr: 1, zav: 'a', str: 1}, {id: 'o3', d: 'okno', s: 8200, w: 600, p: 1500, h: 600, kr: 1, zav: 'b', str: 1}], model = () => doplnModel({cislo: 'T', model: {typy: [{id: 'DS1'}], prvky: [{id: 's1', typ: 'stena', pd: 'p1', hl: 'h1', a: [0, 0], b: [10000, 0], t: 140, v: 2800, tid: 'DS1', pom: null, otvory: O}]}});
{ // výkres: názvy pri otvoroch, neprekrývajú sa navzájom; obrátený pohľad ich zrkadlí
  const P = model(), V = novyVykres(), l = novyList(V); V.listy.push(l); for (const [m, obrat] of [[25, false], [50, false], [50, true], [100, false]]) { l.prvky = [{id: 'v1', typ: 'pohlad', druh: 'prvok', prvok: 's1', o: [20, 60], m, c: null, skry: [], styl: 'cb', n: null, koty: true, ...(obrat ? {obrat: true} : {})}]; const S = skladac({retaze: () => [[], []]}); S.model(P.model); const w = S.list({V, l, projekt: P}).find(q => q.id === 'v1'), T = [...w.T, ...(w.orezane || [])].filter(t => t.t != null && t.t.trim()), mena = T.filter(t => /^(Okno|Dvere)/.test(t.t)), n = '1 : ' + m + (obrat ? ' z druhej strany' : '');
    chk(n + ': ' + (m > 50 ? 'názov len tam, kde sa zmestí' : m > 25 ? 'okno aj dvere majú názov' : 'každý otvor má názov'), mena.length >= (m > 50 ? 0 : m > 25 ? 2 : 3), mena.map(t => t.t)); const R = T.map(t => { const q = rohyTextu(t), X = q.map(b => b[0]), Y = q.map(b => b[1]); return [Math.min(...X) + 0.05, Math.min(...Y) + 0.05, Math.max(...X) - 0.05, Math.max(...Y) - 0.05]; }), cez = []; mena.forEach(t => { const i = T.indexOf(t); R.forEach((r, j) => { if (j !== i && prekryv(R[i], r)) cez.push([t.t, T[j].t]); }); }); chk(n + ': názov otvoru neleží na inom texte', !cez.length, cez.slice(0, 4)); }
  const G = zdroj(P.model).geometria({druh: 'prvok', prvok: 's1', skry: []}), k = G.kusy.filter(q => q.druh === 'otvor'); chk('každý otvor je jedno podfarbené pole za drevom rámu, bez čiar', k.filter(q => q.vypln).length === 3 && k.every(q => q.napis || q.tr === 'otvorPole' && !q.hrany && q.vzadu), k.map(q => q.tr));
}
if (process.argv[2] !== 'vypocty') {
  const {skusobna} = await import('./skusobna.mjs'), S = await skusobna({model: {typy: [{id: 'DS1'}], prvky: model().model.prvky}, sirka: 1700, vyska: 900}), {p, pockaj} = S;
  try {
    await S.vyber(['s1']); await pockaj(150); await p.click('[data-pohlad-steny]'); await pockaj(450); const R = await p.$$eval('.rz-otvor, .rz-otvor-n', E => E.map(e => e.tagName + (e.textContent || ''))); chk('okno steny: pri každom otvore pole a názov', J(R) === J(['rect', 'textOkno', 'rect', 'textDvere', 'rect', 'textOkno']), R);
    const cez = await p.evaluate(() => { const T = [...document.querySelectorAll('.rz-obr text')].map(e => ({t: e.textContent, n: e.classList.contains('rz-otvor-n'), r: e.getBoundingClientRect()})), out = []; for (const a of T.filter(q => q.n)) for (const b of T) if (b !== a && a.r.left < b.r.right - 1 && a.r.right > b.r.left + 1 && a.r.top < b.r.bottom - 3 && a.r.bottom > b.r.top + 3) out.push([a.t, b.t]); return out; }); chk('názov otvoru neleží na kóte ani na čísle kusu', !cez.length, cez);
    await S.klaves('Escape'); await S.pohlad('3d'); await S.cely(); const farby = await p.evaluate(() => { const F = {}; window.__P.SC.vrstva.traverse(o => { if (o.isMesh && o.userData.druh === 'otvor') F[o.userData.id] = o.material.color.getHexString(); }); return F; }), {'s1:o1': okno, 's1:o2': dvere, 's1:o3': druhe} = farby; chk('3D: okno a dvere sa líšia farbou tabule', !!okno && okno === druhe && !!dvere && dvere !== okno, farby); chk('žiadna chyba v konzole', !S.chyby.length, S.chyby);
  } finally { await S.zavri(); }
}
console.log(`OKNÁ NA POHĽADE: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
