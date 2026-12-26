// Test prstov na tablete v rovných pohľadoch – rez, detail steny a report (26. 12. používateľ: „1: áno môžeš“): dva prsty približujú a posúvajú, jeden posúva, ťuknutie vyberie, dvojité ukáže celé, úchop sa dvoma ťuknutiami preloží; pero kreslí ako myš. Plochu a 3D skúša rozlozenie.test.mjs a priestor.test.mjs.
import {skusobna, vlozit} from './skusobna.mjs';
import {MODELY} from './modely.mjs';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } }, blizko = (a, b, tol = 1.5) => a && b && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= tol);
const stD = (id, a, b) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 140, v: 2800, ref: 'os', pom: null, tid: 'DS1'});

async function otvor(model, pohlad = '2d') {
  const S = await skusobna({model, sirka: 1194, vyska: 834, pohlad, panel: false, tablet: true}), {p, pockaj} = S, C = await p.createCDPSession(); await pockaj(400);
  const dotyk = (type, B) => C.send('Input.dispatchTouchEvent', {type, touchPoints: B.map(([x, y], id) => ({x, y, id}))}), tuk = async (x, y) => { await dotyk('touchStart', [[x, y]]); await pockaj(40); await dotyk('touchEnd', []); await pockaj(60); };
  const ide = async (od, kam, n = 10) => { for (let j = 1; j <= od.length; j++) await dotyk('touchStart', od.slice(0, j)); for (let i = 1; i <= n; i++) { await dotyk('touchMove', od.map((b, j) => b.map((v, o) => v + (kam[j][o] - v) * i / n))); await pockaj(16); } await pockaj(30); }, pusti = async () => { await dotyk('touchEnd', []); await pockaj(500); };
  const pero = (type, x, y) => C.send('Input.dispatchMouseEvent', {type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen'});
  return {...S, tuk, ide, pusti, pero, ram: s => p.evaluate(s => { const L = [...document.querySelectorAll(s)].map(e => e.getBoundingClientRect()); return L.length ? [Math.min(...L.map(r => r.left)), Math.min(...L.map(r => r.top)), Math.max(...L.map(r => r.right)), Math.max(...L.map(r => r.bottom))] : null; }, s)};
}
// rovnaké pravidlá v každom pohľade; co = prvok, podľa ktorého sa meria, [x, y] = voľné miesto, kde sa dajú položiť prsty
async function pohyby(T, kde, co, [x, y]) {
  const {ide, pusti, ram, tuk, pockaj} = T, R0 = await ram(co), po = (R, [cx, cy], f, [dx, dy] = [0, 0]) => R.map((v, i) => i % 2 ? cy + (v - cy) * f + dy : cx + (v - cx) * f + dx);
  await ide([[x - 50, y], [x + 50, y]], [[x - 100, y], [x + 100, y]]); const R1 = await ram(co); await pusti(); chk(kde + ': roztiahnutie dvoch prstov približuje, miesto medzi nimi ostane na mieste', blizko(R1, po(R0, [x, y], 2), 3), [R0, R1, po(R0, [x, y], 2)]); chk(kde + ': po zdvihnutí sa nič nepohne', blizko(await ram(co), R1, 0.6), [R1, await ram(co)]);
  await ide([[x - 100, y], [x + 100, y]], [[x - 90, y + 40], [x + 110, y + 40]]); const R2 = await ram(co); await pusti(); chk(kde + ': dva prsty spolu posúvajú', blizko(R2, po(R1, [0, 0], 1, [10, 40]), 1.5), [R1, R2]);
  await ide([[x, y]], [[x + 60, y + 30]], 6); const R3 = await ram(co); await pusti(); chk(kde + ': jeden prst posúva', blizko(R3, po(R2, [0, 0], 1, [50, 25]), 1.5), [R2, R3]);
  await tuk(x, y); await pockaj(450); chk(kde + ': jedno ťuknutie pohľadom nehýbe', blizko(await ram(co), R3, 0.6)); await tuk(x, y); await tuk(x + 4, y + 3); await pockaj(700); chk(kde + ': dvojité ťuknutie na voľné miesto ukáže celé', blizko(await ram(co), R0, 2), [R0, await ram(co)]);
}

{ // rez väzníka
  const T = await otvor(MODELY[3]()), {p, pockaj, tuk, ram} = T; await p.evaluate(() => window.__P.naRez('v3')); await p.waitForSelector('.rz-prut'); await pockaj(700); const celok = '.rz-prut:not(.rz-prerez)', R = await ram(celok); await pohyby(T, 'rez', celok, [(R[0] + R[2]) / 2, R[3] + (T.p.viewport().height - R[3]) * 0.35]);
  const typy = () => p.evaluate(() => JSON.stringify(window.__P.S.p.model.typy)), stred = s => p.$eval(s, e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), zaciatok = await typy();
  await tuk(...await stred('.rz-prut[data-prut="1"]')); await pockaj(450); chk('rez: ťuknutie vyberie prút', await p.$('.rz-prut[data-prut="1"].on') !== null); await tuk(260, 700); await pockaj(450); chk('rez: ťuknutie na voľné miesto výber zruší', await p.$('.rz-prut.on') === null);
  const u = await p.evaluate(() => { const L = [...document.querySelectorAll('.rz-uzol.spolocny')].map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); return L.sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]; }); await tuk(u[0] + 7, u[1] + 9); await pockaj(450); chk('rez: bod sa chytí aj prstom vedľa neho', await p.$('.rz-uzol.on') !== null, u); await tuk(u[0] + 40, u[1]); await pockaj(500); chk('rez: druhé ťuknutie bod preloží', await typy() !== zaciatok);
  chk('rez: bez chýb v konzole', !T.chyby.length, T.chyby); if (process.env.SNIMKY) await T.snimka(process.env.SNIMKY + '/prsty-rez.png'); await T.zavri();
}
{ // detail rohu drevenej steny
  const T = await otvor({typy: [{id: 'DS1'}], prvky: [stD('s1', [0, 0], [9000, 0]), stD('s2', [9000, 0], [9000, 6000]), stD('s3', [9000, 6000], [0, 6000]), stD('s4', [0, 6000], [0, 0])]}), {p, pockaj, tuk, ram} = T;
  await T.vyber(['s1']); await pockaj(200); if (!await p.$('[data-vzory=roh]')) { const e = await p.$('[data-okraj=prvok]'); if (e) await e.tap(); await pockaj(200); } await p.tap('[data-vzory=roh]'); await pockaj(200); await p.tap('[data-uprav-detail=roh]'); await p.waitForSelector('.dt .rz-prut'); await pockaj(600); const R = await ram('.dt .rz-prut[data-kus]'); await pohyby(T, 'detail', '.dt .rz-prut[data-kus]', [260, 640]);
  const K = await ram('.dt .rz-prut[data-kus="1"]'); await tuk((K[0] + K[2]) / 2 + 6, (K[1] + K[3]) / 2 + 12); await pockaj(400); chk('detail: ťuknutie vyberie kus', await p.$('.dt .rz-prut.on') !== null, [R, K]); chk('detail: bez chýb v konzole', !T.chyby.length, T.chyby); if (process.env.SNIMKY) await T.snimka(process.env.SNIMKY + '/prsty-detail.png'); await T.zavri();
}
{ // report
  const T = await otvor(MODELY[3]()), {p, pockaj, tuk, ram, pero} = T; await p.tap('[data-pohlad=vykres]'); await p.waitForSelector('.vk-papier'); await pockaj(700); const R = await ram('.vk-papier'), W = (R[2] - R[0]) / 420, na = async (x, y) => { const q = await ram('.vk-papier'), k = (q[2] - q[0]) / 420; return [q[0] + x * k, q[3] - y * k]; }; await pohyby(T, 'report', '.vk-papier', await na(200, 150));
  await p.tap('[data-vloz=podorys]'); await pockaj(250); await p.tap('[data-vloz-podorys]'); await pockaj(900); chk('report: ťuknutím sa vloží pôdorys a zoznam zmizne', await p.$('.vk-ponuka:not([hidden])') === null && !!await p.$('[data-na-listy]')); const v = () => p.evaluate(() => window.__P.S.p.model.vykresy.listy[0].prvky.find(q => q.typ === 'pohlad')); await tuk(...await na(405, 285)); await pockaj(400); chk('report: ťuknutie mimo zruší výber', await p.$('[data-na-listy]') === null); const s = await v(); await tuk(...await na(s.o[0] + 40, s.o[1] + 40)); await pockaj(400); chk('report: ťuknutie pohľad vyberie', await p.$('[data-na-listy]') !== null);
  { const [x, y] = await na(330, 200), o = s.o.slice(); await tuk(...await na(405, 285)); await pockaj(400); await T.ide([[x, y]], [[x - 60, y]], 6); await T.pusti(); chk('report: prst na liste nikdy nepresunie pohľad, len posunie papier', JSON.stringify((await v()).o) === JSON.stringify(o) && Math.abs((await ram('.vk-papier'))[0] - R[0] + 50) < 3, [o, (await v()).o, W]); }
  await p.tap('.spodna [data-vk-nastroj=ciara]'); await pockaj(200); for (const q of [[320, 220], [380, 220]]) { const b = await na(...q); await pero('mousePressed', ...b); await pockaj(60); await pero('mouseReleased', ...b); await pockaj(120); } await p.keyboard.press('Enter'); await pockaj(150); const c = await p.evaluate(() => window.__P.S.p.model.vykresy.listy[0].prvky.slice(-1)[0]); chk('report: perom sa nakreslí čiara presne tam, kde sa dotklo', c.typ === 'ciara' && Math.abs(c.body[0][0] - 32000) < 120 && Math.abs(c.body[1][0] - 38000) < 120, c);
  chk('report: bez chýb v konzole', !T.chyby.length, T.chyby); if (process.env.SNIMKY) await T.snimka(process.env.SNIMKY + '/prsty-report.png'); await T.zavri();
}
console.log(`PRSTY: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
