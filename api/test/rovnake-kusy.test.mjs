// Test pravidla „čo má rovnakú značku, mení sa spolu, nič iné sa nepohne“ (25. 12. používateľ: „ak mám rovnaké väzníky V4.. tak sa bude meniť len to“): výpočet, rez, panel vybratého kusa aj panel nástroja. Rozmery sú vymyslené.
import {drevaModelu, predvolenyTyp, volnyTyp} from '../../app/model/dreva.js';
import {cislaModelu, znackaPrvku, rovnake, typNaZmenu, typNovych, spolocnyTyp} from '../../app/model/rovnakeKusy.js';
import {predpona} from '../../app/model/druhy.js';
import {DRUHY} from '../../app/rez/druhy.js';
import {typTu} from '../../app/zakazka/kreslenieKrovu.js';
import {valbovyKoniec} from './valby.mjs'; import {MODELY} from './modely.mjs'; import {skusobna} from './skusobna.mjs';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const kopia = q => JSON.parse(JSON.stringify(q)), tvary = m => drevaModelu(m.prvky, m.typy, m.podlazia), cisla = m => cislaModelu(tvary(m)), krov = p => p.typ === 'vaznik' || p.typ === 'krov';
const stav = m => new Map(tvary(m).filter(x => krov(x.p)).map(x => [x.p.id, [x.znacka, JSON.stringify(x.dreva)]])), hrubsie = t => { if (t.hp) t.hp += 20; else t.kv += 20; };
const vzor = valbovyKoniec({X: 16000, Y: 9000, u: 27, o: {narozna: true}}), znacky = m => { const C = cisla(m); return [...new Set(m.prvky.filter(krov).map(p => znackaPrvku(C, p)))]; };

{ // každá značka: zmenia sa jej kusy, ostatné sa nepohnú a na výkrese ostanú všetky značky
  const Z = znacky(vzor), chyby = [], spolocne = vzor.typy.filter(t => { const C = cisla(vzor); return new Set(vzor.prvky.filter(p => p.tid === t.id).map(p => znackaPrvku(C, p))).size > 1; });
  for (const z of Z) { const m = kopia(vzor), C = cisla(m), pred = stav(m), ids = rovnake(m, C, [m.prvky.find(p => krov(p) && znackaPrvku(C, p) === z).id]), T = typNaZmenu(m, C, ids), medzi = stav(m); for (const [id, q] of pred) if (medzi.get(id).join() !== q.join()) chyby.push(z + ': ' + id + ' sa zmenil už pri rozdelení'); T.forEach(hrubsie); const po = stav(m);
    for (const [id, [zn, tvar]] of pred) { if (po.get(id)[0] !== zn) chyby.push(z + ': značka ' + zn + ' → ' + po.get(id)[0]); if ((po.get(id)[1] !== tvar) !== ids.includes(id)) chyby.push(z + ': ' + zn + (ids.includes(id) ? ' sa nezmenil' : ' sa zmenil')); }
    if (new Set(m.typy.map(t => t.id)).size !== m.typy.length) chyby.push(z + ': dva typy s jedným číslom'); }
  chk('zmena jednej značky: ' + Z.length + ' značiek, ostatné sa nepohnú', Z.length > 5 && spolocne.length > 0 && !chyby.length, chyby.slice(0, 5));
}
{ // len jeden z rovnakých: dostane nové číslo, ostatné si nechajú tvar aj značku (aj .1 a .2)
  const chyby = []; let n = 0; for (const z of znacky(vzor)) { const m = kopia(vzor), C = cisla(m), pred = stav(m), R = m.prvky.filter(p => krov(p) && znackaPrvku(C, p) === z).map(p => p.id); if (R.length < 3) continue; n++; typNaZmenu(m, C, [R[0]]).forEach(hrubsie); const po = stav(m);
    for (const [id, q] of pred) if (id !== R[0] && po.get(id)[1] !== q[1]) chyby.push(z + ': zmenil sa aj ' + q[0]); else if (id !== R[0] && po.get(id)[0].replace(/\.\d$/, '') !== q[0].replace(/\.\d$/, '')) chyby.push(q[0] + ' → ' + po.get(id)[0]);
    if (pred.get(R[0])[1] === po.get(R[0])[1] || [...pred.values()].some(q => q[0] === po.get(R[0])[0])) chyby.push(z + ': vybratý kus nemá nové číslo ' + po.get(R[0])[0]); }
  chk('len tento: ostatné rovnaké ostanú, kus dostane číslo, ktoré na výkrese ešte nebolo', n > 1 && !chyby.length, chyby.slice(0, 5));
  const m = kopia(vzor), V = tvary(m).filter(x => /\.1$/.test(x.znacka)), z = V[0].znacka, ine = V.filter(x => x.znacka !== z).map(x => [x.p.id, x.znacka]), prvy = m.prvky.findIndex(p => p.id === V[0].p.id); m.prvky.push(...m.prvky.splice(prvy, 1)); const po = new Map(tvary(m).map(x => [x.p.id, x.znacka])); chk('.1 a .2 nezávisí od poradia kreslenia', po.get(V[0].p.id) === z && ine.every(([id, zn]) => po.get(id) === zn), [z, po.get(V[0].p.id)]);
}
{ // rez: úprava jedného väzníka platí pre rovnaké; s voľbou „len tento“ iba preň
  for (const lenTento of [false, true]) { const m = kopia(vzor), D = DRUHY.vaznik, C = cisla(m), pred = stav(m), poc = new Map(); m.prvky.filter(p => p.typ === 'vaznik').forEach(p => { const z = znackaPrvku(C, p); poc.set(z, (poc.get(z) || 0) + 1); }); const z = [...poc].find(([q, n]) => /^N/.test(q) && n > 1)[0], x = {...tvary(m).find(q => q.cisla && znackaPrvku(C, q.p) === z), lenTento}, u = D.uchopy(x, {}).find(q => q.uzol), kam = u.s + (u.s < (x.tvar.W.S0 + x.tvar.W.S1) / 2 ? 60 : -60);
    D.zmena(m, x, u, kam, u.z, 0); D.zmena(m, x, u, kam, u.z, 0); const po = stav(m), zmenene = [...pred].filter(([id, q]) => po.get(id)[1] !== q[1]).map(q => q[0]), cakam = lenTento ? [x.p.id] : m.prvky.filter(p => p.typ === 'vaznik' && znackaPrvku(C, p) === z).map(p => p.id);
    chk('rez: uzol posunutý ' + (lenTento ? 'len na tomto kuse' : 'na všetkých ' + z), zmenene.sort().join() === cakam.sort().join(), [zmenene, cakam]); }
}
{ // čísla nástroja nakreslené kusy nemenia; druhá zmena už upravuje ten istý nový typ, jeho číslo na výkrese nie je
  const m = kopia(vzor), C = cisla(m), pred = JSON.stringify([...stav(m)]), t = typNovych(m, C, m.typy.find(t => /^V/.test(t.id))); t.hp = 200; const t2 = typNovych(m, C, t); t2.dp = 180;
  chk('nástroj: nakreslené sa nezmenia, vznikne jeden nový typ s voľným číslom', t2 === t && !znacky(vzor).includes(t.id) && JSON.stringify([...stav(m)]) === pred && m.typy.length === vzor.typy.length + 1, [t.id, m.typy.map(q => q.id)]);
  const zlomene = kopia(vzor); zlomene.typy.filter(q => /^N\d/.test(q.id)).forEach(q => { q.dl = [[0.5, 100]]; }); const N = znacky(zlomene).filter(z => /^N\d/.test(z)), novy = typTu(zlomene, 'vaznik', {pred: 'N'}, 'p1'); chk('nový typ nevezme číslo, ktoré už je na výkrese', !N.includes(novy.id) && volnyTyp(zlomene, 'N') === novy.id, [novy.id, N]);
}
{ // starší projekt bez uloženého typu: vznikne pri prvej zmene s tými istými číslami, ktoré bolo vidno (26. 12. náhodné ovládanie: zmena dolného pásu sa nespravila)
  const m = kopia(vzor), id = m.prvky.find(p => p.typ === 'vaznik' && /^V\d/.test(p.tid)).tid; m.typy = m.typy.filter(t => t.id !== id); const V = tvary(m), W = V.filter(x => x.p.tid === id), pred = JSON.stringify([...stav(m)]), T = typNaZmenu(m, cislaModelu(V), W.map(x => x.p.id), [W[0].typ]);
  chk('typ, ktorý ešte nie je v projekte, vznikne pri prvej zmene', T.length > 0 && T.every(t => t && m.typy.includes(t)) && JSON.stringify([...stav(m)].map(([k, q]) => [k, q[1]])) === JSON.stringify(JSON.parse(pred).map(([k, q]) => [k, q[1]])), T);
}
{ // spoločné hodnoty viacerých typov: rôzne sú prázdne
  const a = {...predvolenyTyp('vaznik'), id: 'V1'}, s = spolocnyTyp([a, {...a, id: 'V2', dp: a.dp + 20, vr: 2}]); chk('viac značiek naraz: spoločné číslo vidno, rôzne je prázdne', s.hp === a.hp && s.dp === null && s.rozne.has('dp') && s.rozne.has('vr') && s.rozne.size === 2, s);
}
// ── v appke
const S = await skusobna({model: kopia(vzor), sirka: 1500, vyska: 950}); try {
  const {p} = S, zn = async () => { const m = await S.model(), C = cisla(m); return new Map(m.prvky.filter(krov).map(q => [q.id, znackaPrvku(C, q)])); }, tvarov = async () => stav(await S.model()), pred = await tvarov(), Z = await zn(), text = () => S.panel();
  const napis = async (kde, meno, v) => { const i = await p.$(kde + ' input[aria-label="' + meno + '"]'); await i.click({clickCount: 3}); await S.pis(String(v)); await S.klaves('Enter'); await S.pockaj(500); }, zmenene = async (od = pred) => { const po = await tvarov(); return [...od].filter(([id, q]) => !po.has(id) || po.get(id)[1] !== q[1]).map(q => q[0]).sort().join(); }, maju = (z, M = Z) => [...M].filter(q => q[1] === z).map(q => q[0]).sort();
  const poc = new Map(); for (const z of Z.values()) poc.set(z, (poc.get(z) || 0) + 1); const z = [...poc].find(([q, n]) => /^N\d/.test(q) && n > 2)[0], [prvy, druhy] = maju(z);
  await S.cely(); await S.vyber([prvy]); await S.pockaj(300); chk('panel: ukáže značku a počet, slovo typ nie', new RegExp(z + '\\S* \\d+ z ' + poc.get(z) + ' Označenie').test(await text()) && !/\btyp/i.test(await text()), await text());
  const obrysy = () => p.evaluate(async () => { const {VZHLAD} = await import('/app/zakazka/materialy.js'); let n = 0; window.__P.SC.vrstva.traverse(o => { if (o.material === VZHLAD['2d'].HRANA.nadDreva) n++; }); return n; }); const spolu = await obrysy();
  await napis('.rp', 'výška dolného pásu', 150); chk('panel: číslo zmení všetky s rovnakou značkou a nič iné', await zmenene() === maju(z).join(), [await zmenene(), maju(z)]); { const N = await zn(); chk('panel: značky na výkrese ostali', [...Z].every(([id, q]) => N.get(id) === q)); }
  await S.klaves('Escape'); await S.vyber([druhy]); await S.pockaj(200); await p.click('[data-rozsah-zmeny=len]'); await S.pockaj(300); chk('panel: kusy, ktoré sa zmenia s vybratým, sú vyznačené; pri „Len tento“ nie', spolu === poc.get(z) - 1 && await obrysy() === 0, [spolu, await obrysy()]); chk('panel: „Len tento“ je zvolené a dá sa vrátiť na všetky', await p.$eval('[data-rozsah-zmeny=len]', e => e.classList.contains('on')) && new RegExp('Všetky ' + z + ' Len tento').test(await text()), await text());
  const pred2 = await tvarov(); await napis('.rp', 'výška dolného pásu', 170); chk('panel: „Len tento“ zmení jediný kus', await zmenene(pred2) === druhy, await zmenene(pred2)); { const N = await zn(); chk('panel: zmenený má nové číslo, ostatné svoje', N.get(druhy) !== z && ![...Z.values()].includes(N.get(druhy)) && [...Z].every(([id, q]) => id === druhy || N.get(id) === q), [N.get(druhy)]); }
  await S.vyber([druhy]); await S.pockaj(200); await p.select('[data-typ-krovu]', z); await S.pockaj(500); { const N = await zn(); chk('panel: „Zmeniť na“ ho vráti medzi rovnaké', N.get(druhy) === z, N.get(druhy)); }
  await p.$eval('.rp [data-vsetky]', b => b.click()); await S.pockaj(300); chk('panel: vybrať všetky s rovnakou značkou', (await S.vybrane()).sort().join() === maju(z).join());
  { const W = [...Z].filter(q => predpona(q[1]) === 'N').map(q => q[0]), pred3 = await tvarov(); await S.vyber(W); await S.pockaj(200); chk('panel: viac značiek naraz – rôzne číslo je prázdne', await p.$eval('.rp input[aria-label="výška dolného pásu"]', e => e.value === '' && e.placeholder === '–'), await text()); await napis('.rp', 'výška dolného pásu', 160); const m = await S.model(), D = new Set(m.prvky.filter(q => W.includes(q.id)).map(q => m.typy.find(t => t.id === q.tid).dp)); chk('panel: zmení sa všetkým vybratým', [...D].join() === '160' && await zmenene(pred3) === W.sort().join(), [...D]); }
  // nástroj: nakreslené nechá tak
  const pred4 = await tvarov(); await S.vyber([]); await S.nastroj('vaznik'); await S.pockaj(300); await S.druh('N'); await S.pockaj(200); chk('nástroj: ponúkne, podľa čoho kresliť', /Rovnaký ako/.test(await text()) && !/\btyp/i.test(await text()), await text()); await napis('.rp', 'výška dolného pásu', 200); chk('nástroj: nové číslo nakreslené kusy nemení', await zmenene(pred4) === '' && await p.$eval('.rp input[aria-label="výška dolného pásu"]', e => e.value) === '200' && await p.$eval('[data-typ-krovu]', e => e.selectedOptions[0].textContent) === 'vlastné', await zmenene(pred4));
  // rez: prepínač, vyznačenie v malom pôdoryse
  await S.nastroj('vyber'); await S.vyber([]); await S.pockaj(300); await S.ukaz([0, 0], [16000, 10000]); const os = (await S.model()).prvky.find(q => q.id === prvy), [mx, my] = await S.px([0, 1].map(i => os.a[i] + (os.b[i] - os.a[i]) * 0.35), 3000); await p.mouse.move(mx, my); await p.mouse.click(mx, my); await p.mouse.click(mx, my, {clickCount: 2}); await S.pockaj(900);
  if (!(await p.$('.rz-obr'))) chk('rez sa otvoril dvojklikom', false); else { const kde = await p.$eval('.rz-mini .on', e => e.dataset.vazba), zr = (await zn()).get(kde), M = await zn(); chk('rez: rovnaké sú v malom pôdoryse vyznačené', await p.$$eval('.rz-mini .spolu', L => L.length) === maju(zr, M).length - 1, [zr, await p.$$eval('.rz-mini .spolu', L => L.length)]);
    await p.evaluate(() => { document.querySelector('[data-filter="di"]').click(); }); await S.pockaj(200); const pred5 = await tvarov(); await p.click('.rz-bok [data-rozsah-zmeny=tento]'); await S.pockaj(200); chk('rez: „Len tento“ zruší vyznačenie ostatných', await p.$$eval('.rz-mini .spolu', L => L.length) === 0 && new RegExp(zr + ' · 1 z ', 'i').test(await p.$eval('.rz-bok', e => e.textContent)), await p.$eval('.rz-bok', e => e.textContent)); await napis('.rz-bok', 'Výška', 100); chk('rez: „Len tento“ zmení jediný kus', await zmenene(pred5) === kde, await zmenene(pred5)); }
  chk('bez chýb v konzole', !S.chyby.length, S.chyby);
} finally { await S.zavri(); }
{ // v appke: projekt bez uloženého typu – číslo v paneli zmení všetky rovnaké
  const O = await skusobna({model: MODELY[6]()}), {p} = O; await O.vyber(['v3']); await O.pockaj(200); const i = await p.$('.rp input[aria-label="výška dolného pásu"]'); await i.click({clickCount: 3}); await O.pis('140'); await O.klaves('Enter'); await O.pockaj(400); const m = await O.model(), t = m.typy.find(q => q.id === m.prvky.find(q => q.id === 'v3').tid);
  chk('panel: zmena ide aj pri type, ktorý ešte nie je v projekte', t && t.dp === 140 && !O.chyby.length, [m.typy, O.chyby]); await O.zavri();
}
console.log(`ROVNAKÉ KUSY: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
