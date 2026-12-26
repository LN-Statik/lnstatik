// Pravá tabuľka a úpravy v spodnej lište (26. 12. 11:52 používateľ: „dole modelovanie kreslenie upravovanie.. a v pravo budú podrobné nastavenie povedzem že ako keby pre BIM“):
//   vlastná značka platí všade, poloha a nosnosť steny sa dajú prepísať, požiarna odolnosť ide do popisu na výkrese, výmera je bez otvorov a rohy sa nerátajú dvakrát; súčasť prvku má vlastnú kartu;
//   dĺžka, presah a vzdialenosti väzníka sa píšu dole; čo sa do lišty nezmestí, je pod ···; nástroj, ktorý má všetko v lište, kartu nemá.
// Spustenie: node test/tabulka.test.mjs (vypocty = bez prehliadača)
import {cisloPrvku, cisloId} from '../../app/model/cisloPrvku.js';
import {rolaSteny} from '../../app/model/rolaSteny.js';
import {vymeraStien} from '../../app/model/vykazMuriva.js';
import {oznacovac} from '../../app/model/oznacenie.js';
import {doplnModel} from '../../app/projekt/model.js';
import {MODELY} from './modely.mjs';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } }, blizko = (a, b, o) => Math.abs(a - b) <= o;
const st = (id, a, b, o = {}) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2800, mat: 'ker', ...o}), OKNO = {id: 'o1', d: 'okno', s: 2000, w: 1500, p: 900, h: 1250, kr: 2, zav: 'a', str: 1};
const DOM = () => [st('s1', [0, 0], [8000, 0], {otvory: [OKNO]}), st('s2', [8000, 0], [8000, 6000]), st('s3', [8000, 6000], [0, 6000]), st('s4', [0, 6000], [0, 0]), st('s5', [4000, 0], [4000, 6000], {t: 150})], model = P => doplnModel({cislo: 'T', model: {prvky: JSON.parse(JSON.stringify(P))}}).model;

{ // značka: číslo, alebo vlastná; pri otvorení súboru ostane len platná
  chk('značka je číslo prvku, vlastná ho prepíše', cisloPrvku({id: 's1'}) === 'S1' && cisloPrvku({id: 's1', zn: 'Obvod A'}) === 'Obvod A'); chk('časť steny má značku steny', cisloId([{id: 's1', zn: 'Obvod A'}], 's1:pom') === 'Obvod A' && cisloId([], 's9') === 'S9');
  const zn = v => model([{...st('s1', [0, 0], [5000, 0]), zn: v}]).prvky[0].zn; chk('súbor: prázdna alebo pokazená značka zmizne, dlhá sa skráti', zn('  ') === undefined && zn(7) === undefined && zn(' A1 ') === 'A1' && zn('veľmi dlhá značka steny').length === 12, [zn('  '), zn(7), zn(' A1 ')]);
}
{ // čo stena v dome robí: zistí sa z pôdorysu, dá sa prepísať
  const m = model(DOM()), rola = id => rolaSteny(m.prvky.find(p => p.id === id), m.prvky, m.typy), stena = id => m.prvky.find(p => p.id === id); chk('obvodová a vnútorná sa zistí sama', rola('s1').vonku && !rola('s5').vonku, [rola('s1'), rola('s5')]);
  stena('s5').pol = 'von'; stena('s1').pol = 'dnu'; chk('prepísaná poloha platí', rola('s5').vonku && !rola('s1').vonku); const n = model([{...st('s1', [0, 0], [5000, 0]), pol: 'niekde', poz: 'REI 60 a ešte veľa ďalšieho'}]).prvky[0]; chk('súbor: neplatná poloha a odolnosť zmiznú', n.pol === undefined && n.poz === undefined, n);
  const t = oznacovac(model([{...st('s1', [0, 0], [5000, 0]), poz: 'REI 60'}]))({id: 's1', c: 'stena'}); chk('požiarna odolnosť je v popise steny', /požiarna odolnosť REI 60/.test(JSON.stringify(t)), t);
}
{ // výmera: bez otvorov, roh len raz
  const sama = vymeraStien(model([st('s1', [0, 0], [6000, 0], {otvory: [OKNO]})]), ['s1']); chk('výmera steny s oknom', blizko(sama.m2, 6 * 2.8 - 1.5 * 1.25, 0.01) && blizko(sama.m3, (6 * 2.8 - 1.5 * 1.25) * 0.3, 0.005), sama);
  const m = model(DOM().slice(0, 4).map(({otvory, ...w}) => w)), {m3} = vymeraStien(m, ['s1', 's2', 's3', 's4']); chk('objem muriva: rohy sa nerátajú dvakrát', blizko(m3, (8.3 * 6.3 - 7.7 * 5.7) * 2.8, 0.02), m3);
}

if (process.argv[2] !== 'vypocty') {
  const {skusobna} = await import('./skusobna.mjs');
  { const S = await skusobna({model: {prvky: DOM()}, sirka: 1536, vyska: 800}), {p, pockaj} = S, stena = async id => (await S.model()).prvky.find(q => q.id === id), napis = async (q, t) => { await p.click(q, {clickCount: 3}); await p.keyboard.press('Backspace'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await pockaj(120); }, spat = async () => { await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await pockaj(150); };
    try {
      await S.cely(); await S.vyber(['s1']); await pockaj(150); const ZN = '.panel.vpravo input[aria-label="Značka"]';
      await napis(ZN, 'Obvod A'); chk('vlastná značka je v modeli, v tabuľke aj v lište', (await stena('s1')).zn === 'Obvod A' && /^Murovaná stena Obvod A/.test(await S.panel()) && /^Stena Obvod A/.test(await S.dole()), [await S.panel(), await S.dole()]);
      await napis(ZN, ''); chk('prázdna značka vráti číslo', (await stena('s1')).zn === undefined && /^Stena S1/.test(await S.dole()), await S.dole());
      await napis('.panel.vpravo input[aria-label="Požiarna odolnosť"]', '60'); chk('odolnosť: k číslu sa doplní REI, stena nesie strechu', (await stena('s1')).poz === 'REI 60', (await stena('s1')).poz);
      { const t = await S.panel(), c = +(/Plocha bez otvorov ([\d,]+)/.exec(t) || [])[1]?.replace(',', '.'); chk('výkaz: plocha bez okna', blizko(c, 8 * 2.8 - 1.5 * 1.25, 0.1), t); }
      await S.vyber(['s5']); await pockaj(120); await p.select('[data-poloha-steny]', 'von'); await pockaj(120); const a = (await stena('s5')).pol; await p.select('[data-poloha-steny]', 'dnu'); await pockaj(120); chk('poloha: zapíše sa len to, čo sa líši od pôdorysu', a === 'von' && (await stena('s5')).pol === undefined, [a, (await stena('s5')).pol]);
      await p.select('[data-material-steny]', 'por'); await pockaj(150); chk('z čoho je stena: iné tvárnice', (await stena('s5')).mat === 'por'); await p.select('[data-material-steny]', 'DS2'); await pockaj(200); chk('z toho istého zoznamu aj drevená stena', (await stena('s5')).tid === 'DS2' && /^Drevená stena/.test(await S.panel()), await S.panel()); await spat(); await spat();
      // súčasť: riadok s prepínačom, klik prejde na jej kartu, šípka späť
      await S.vyber(['s1']); await pockaj(120); await p.click('.panel.vpravo [data-prepinac="Pomúrnica"]'); await pockaj(150); chk('prepínač zapne súčasť', !!(await stena('s1')).pom); await S.sucast('Pomúrnica'); chk('klik na súčasť prejde na jej kartu', /^Pomúrnica/.test(await S.panel()) && !/Označenie/.test(await S.panel()), await S.panel()); await p.click('[data-na-prvok]'); await pockaj(100); chk('šípka vráti celý prvok', /^Murovaná stena/.test(await S.panel()));
      // ··· otvorí zvyšok nad lištou; Zmazať vidno vždy
      await S.vyber(['s1:o1']); await pockaj(150); const okno = () => p.$eval('.up-okno', e => { const r = e.getBoundingClientRect(); return r.width ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null; }).catch(() => null), vidno = q => p.$eval(q, e => !!e.getClientRects().length).catch(() => false);
      chk('okno: šírka × výška a parapet sú v lište, Zmazať tiež', /Šírka × výška.*Parapet/.test(await S.dole()) && /Zmazať/.test(await S.dole()), await S.dole()); chk('zvyšok je pod ···', await vidno('[data-dalsie-upravy]') && !await okno());
      await p.click('[data-dalsie-upravy]'); await pockaj(80); { const o = await okno(), v = await p.$eval('.volby', e => e.getBoundingClientRect().top); chk('··· otvorí okno nad lištou, celé na obrazovke', o && o[0] >= 0 && o[2] <= 1536 && o[1] >= 0 && o[3] <= v, [o, v]); }
      await p.keyboard.press('Escape'); await pockaj(80); chk('Esc zatvorí len okno, výber ostane', !await okno() && (await S.vybrane()).join() === 's1:o1', await S.vybrane()); await p.click('[data-dalsie-upravy]'); await pockaj(60); await p.mouse.move(700, 420); await p.mouse.down(); await p.mouse.up(); await pockaj(80); chk('klik mimo ho zatvorí tiež', !await okno());
      // nástroj bez ďalších údajov kartu nemá
      await S.vyber([]); await S.nastroj('stena'); await pockaj(100); chk('stena: karta pri kreslení je', await vidno('.panel.vpravo')); await S.nastroj('okno'); await pockaj(100); chk('okno má všetko v lište: karta nie je a ikona je stlmená', !await vidno('.panel.vpravo') && await p.$eval('[data-okraj=prvok]', b => b.disabled)); await S.nastroj('stena'); await pockaj(100); chk('pri ďalšom nástroji sa vráti', await vidno('.panel.vpravo') && !await p.$eval('[data-okraj=prvok]', b => b.disabled)); await S.nastroj('vyber');
      chk('stena: bez chýb v konzole', !S.chyby.length, S.chyby);
    } finally { await S.zavri(); } }
  { // väzník: dĺžka a vzdialenosti k susedom sa píšu dole, ostatné kusy ostanú
    const S = await skusobna({model: MODELY[3](), sirka: 1536, vyska: 800}), {p, pockaj} = S, vaz = async () => (await S.model()).prvky.filter(q => q.typ === 'vaznik'), dlzka = q => Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1]), napis = async (q, t) => { await p.click(q, {clickCount: 3}); await p.keyboard.type(t); await p.keyboard.press('Enter'); await pockaj(250); }, spat = async () => { await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await pockaj(250); };
    try {
      await S.cely(); const V0 = await vaz(), [, , v] = V0; await S.vyber([v.id]); await pockaj(250); const t = await S.panel(); chk('väzník: značka a koľký je z rovnakých', /^Väzník V1 \d+ z \d+ Označenie/.test(t), t.slice(0, 80)); chk('väzník: rezivo pásov aj diagonál ako hrúbka × výška', await p.$$eval('.panel.vpravo .rp-dv', L => L.length) >= 3);
      const cisla = () => p.$$eval('.obr-cisla input', L => L.map(e => +e.value.replace(/\s/g, ''))), [l, r] = await cisla(); chk('kruh ukáže vzdialenosti k obom susedom', l > 0 && r > 0, [l, r]);
      await p.click('.obr-cisla input'); await p.keyboard.type(String(l - 150)); await p.keyboard.press('Enter'); await pockaj(300); { const V1 = await vaz(), pohli = V1.filter((q, i) => JSON.stringify([q.a, q.b]) !== JSON.stringify([V0[i].a, V0[i].b])), po = await cisla(); chk('vzdialenosť napísaná v kruhu posunie len tento kus', pohli.length === 1 && pohli[0].id === v.id && po[0] === l - 150 && po[1] === r + 150, [pohli.map(q => q.id), l, r, po]); } await spat();
      await S.vyber([v.id]); await pockaj(200); const D0 = dlzka((await vaz()).find(q => q.id === v.id)); const DL = '.rp.up input[aria-label="Dĺžka"]'; await napis(DL, String(Math.round(D0) - 100)); chk('dĺžka, ktorú podpera nedovolí, sa vráti na skutočnú', +(await p.$eval(DL, e => e.value)).replace(/\s/g, '') === Math.round(D0) && dlzka((await vaz()).find(q => q.id === v.id)) === D0, await p.$eval(DL, e => e.value)); await napis(DL, String(Math.round(D0) - 1000)); { const V1 = await vaz(); chk('dĺžka napísaná v lište skráti len tento kus', blizko(dlzka(V1.find(q => q.id === v.id)), Math.round(D0) - 1000, 1) && V1.filter((q, i) => blizko(dlzka(q), dlzka(V0[i]), 1)).length === V0.length - 1, [D0, dlzka(V1.find(q => q.id === v.id))]); } await spat();
      await S.vyber([v.id]); await pockaj(200); await S.uprava('[data-vsetky]'); await pockaj(150); chk('Vybrať všetky vyberie všetky s rovnakou značkou', (await S.vybrane()).length === V0.length, (await S.vybrane()).length); chk('väzník: bez chýb v konzole', !S.chyby.length, S.chyby);
    } finally { await S.zavri(); } }
}
console.log(`TABUĽKA PRVKU: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
