// Spoje na obrazovke (skúšobňa): vziať značku, ukázať drevá, Enter, iná dvojica, tretie drevo, výmena, zmazanie, krok späť, kotvy v rade, návrhy, zmena strechy, uloženie. V pôdoryse aj v 3D, na valbe s väzníkmi, klasickom krove a drevodome.
// Vlastník: tento súbor; zvonka obrazovka(chk, {snimky?: priečinok}) – volá spoje.test.mjs.
import {skusobna} from './skusobna.mjs';
import {valba, sedlo, drevodom} from './spoje-modely.mjs';

const spoje = s => s.p.evaluate(() => window.__P.S.p.model.prvky.filter(p => p.typ === 'spoj').map(p => ({id: p.id, kod: p.kod, k: p.k, s: p.s, rad: p.rad}))), ponuka = s => s.p.evaluate(() => window.__P.SP.ponuka());
const cakaj = async s => { await s.p.waitForFunction(() => window.__P.SP.hotovo(), {timeout: 30000}); await s.pockaj(60); }, tip = s => s.p.$eval('.zp-tip', e => e.hidden ? '' : e.textContent), nesedi = s => s.p.evaluate(() => { const V = window.__P.SP.V(); return window.__P.S.p.model.prvky.filter(p => p.typ === 'spoj' && V.spoje[p.id].preco).map(p => V.spoje[p.id].popis + ': ' + V.spoje[p.id].preco); });
// miesto podľa popisu: bod na ploche, kde ho používateľ ukáže (v 3D priblížené miesto na dreve)
const miesto = (s, druh, i = 0) => s.p.evaluate((druh, i) => { const g = window.__P.SP.V().miesta.filter(x => x.druh === druh)[i]; return g && {id: g.id, c: g.c, popis: g.popis, k: g.k}; }, druh, i), kde = (s, id) => s.p.evaluate(id => window.__P.SP.V().miesta.find(x => x.id === id), id);
async function otvor(model, pohlad, sirka = 1500, vyska = 900) { const s = await skusobna({model, pohlad, sirka, vyska}); await s.cely(); await s.p.click('[data-rezim=spoje]'); await cakaj(s); return s; }
const vezmi = async (s, kod) => { if (!await s.p.$(`.spj-r[data-kod=${kod}]`)) await s.p.click('[data-spj-ostatne]'); await s.p.$eval(`.spj-r[data-kod=${kod}] .spj-vezmi`, b => b.click()); await s.pockaj(150); };
const klik = async (s, c, volby) => { await s.pohyb(c, c[2]); await s.pockaj(80); await s.klik(c, c[2], volby); await s.pockaj(150); };

export async function obrazovka(chk, {snimky = null} = {}) {
  const foto = (s, meno) => snimky ? s.snimka(snimky + '/' + meno + '.png') : null;
  for (const pohlad of ['2d', '3d']) {
    const s = await otvor(valba(), pohlad), n = t => pohlad + ': ' + t; try {
      // vziať značku, ukázať drevá, klik, Enter
      const g = await miesto(s, 'väzník na pomúrnici', 4); await vezmi(s, 'D02'); chk(n('značka v ruke'), await s.p.evaluate(() => window.__P.K.aktivny() === 'spoj' && window.__P.K.moznosti.spoj.kod === 'D02') && await s.p.$eval('.spj-r[data-kod=D02]', e => e.classList.contains('on')));
      await s.pohyb(g.c, g.c[2]); await s.pockaj(200); chk(n('pod myšou povie, čo spojí'), (await tip(s)).startsWith(g.popis), [await tip(s), g.popis]); await foto(s, pohlad + '-1-nad');
      await klik(s, g.c); let L = await spoje(s), P = await ponuka(s); chk(n('klik = hotovo'), L.length === 1 && L[0].kod === 'D02' && L[0].k.join() === g.k.join(), L); chk(n('rovnaké miesta ponúkne s počtom'), P && P.text === 'aj na 27 rovnakých' && P.n === 27 && !P.zle.length && await s.p.$eval('.zp-ponuka', e => !e.hidden && e.textContent === 'aj na 27 rovnakýchEnter'), P); await foto(s, pohlad + '-2-rovnake');
      // klik na bledú ju vynechá, druhý klik vráti
      const h = await miesto(s, 'väzník na pomúrnici', 8); await s.klaves('Tab'); await klik(s, h.c); const L1 = await spoje(s); chk(n('klik na bledé miesto so značkou v ruke ju položí a ponuka ide ďalej'), L1.length === 2 && (await ponuka(s)).n === 26, [L1.length, await ponuka(s)]);
      await s.klaves('Enter'); await cakaj(s); L = await spoje(s); chk(n('Enter = všetky rovnaké, jeden krok späť'), L.length === 28 && !(await ponuka(s)), L.length); chk(n('všetky sedia'), !(await nesedi(s)).length, await nesedi(s)); await foto(s, pohlad + '-3-enter');
      await s.p.keyboard.down('Control'); await s.klaves('z'); await s.p.keyboard.up('Control'); chk(n('krok späť vráti naraz celý Enter'), (await spoje(s)).length === 2); await s.p.keyboard.down('Control'); await s.klaves('y'); await s.p.keyboard.up('Control'); await cakaj(s); chk(n('dopredu ho vráti'), (await spoje(s)).length === 28);
      // výber a výmena: klik na iný kód v stĺpci, dôvod pred Entrom
      await s.klaves('Escape'); chk(n('Esc vráti Výber'), await s.p.evaluate(() => window.__P.K.aktivny() === 'vyber')); await klik(s, g.c); let v = await s.vybrane(); chk(n('klik na značku ju vyberie'), v.length === 1 && v[0][0] === 'j', v); chk(n('vpravo je čo spája a kovanie'), await s.p.$eval('.rp', (e, t) => !e.hidden && e.textContent.includes(t) && /Kovanie/.test(e.textContent) && !/Podlažie/.test(e.textContent), g.popis), await s.p.$eval('.rp', e => e.textContent)); await foto(s, pohlad + '-4-vybrany');
      await vezmi(s, 'H01'); await s.pockaj(300); P = await ponuka(s); chk(n('výmena: hneď vidno, čo nesadne a prečo'), P && P.text === 'D02 → H01' && P.zle.length === 1 && /nekončí|kolmé/.test(P.zle[0][0]), P); await foto(s, pohlad + '-5-vymena-zle'); await s.klaves('Escape'); await s.pockaj(100); chk(n('Esc nič nezmení'), !(await ponuka(s)) && (await spoje(s)).every(p => p.kod === 'D02') && (await s.vybrane()).length === 1);
      await vezmi(s, 'D03'); await s.klaves('Enter'); await s.pockaj(200); L = await spoje(s); P = await ponuka(s); chk(n('výmena jedného, potom ponúkne ostatné'), L.filter(p => p.kod === 'D03').length === 1 && P && P.n === 27, [L.filter(p => p.kod === 'D03').length, P]); await s.klaves('Enter'); await cakaj(s); L = await spoje(s); chk(n('Enter ich vymení všetky'), L.every(p => p.kod === 'D03') && L.length === 28);
      // zmazanie jedného a ponuka na rovnaké
      await s.klaves('Escape'); await klik(s, h.c); await s.klaves('Delete'); await s.pockaj(150); P = await ponuka(s); chk(n('zmazanie ponúkne aj rovnaké'), (await spoje(s)).length === 27 && P && P.text === 'zmazať aj 27 rovnakých', [P, (await spoje(s)).length]); await s.klaves('Escape'); await s.pockaj(100); chk(n('Esc = len to jedno'), (await spoje(s)).length === 27 && !(await ponuka(s)));
      // dvojklik na značku patrí značke, nie väzníku, ktorý bol kliknutý predtým
      if (pohlad === '2d') { const v = await s.p.evaluate(() => { const V = window.__P.S.p.model.prvky.filter(p => p.typ === 'vaznik' && p.tid === 'V1'); return V[Math.floor(V.length / 2)]; }), S = [v.a[0], v.a[1] + (v.b[1] - v.a[1]) * 0.37]; await s.klaves('Escape'); await s.klik(S, 2800); await s.pockaj(500); await s.klik(S, 2800); await s.pockaj(500); chk('väzník sa dá vybrať klikom', (await s.vybrane()).join() === v.id, await s.vybrane()); const z = await s.px(h.c, h.c[2]); await s.p.click('[data-navrhni]'); await s.pockaj(200); await s.p.mouse.click(z[0], z[1], {count: 2}); await s.pockaj(300); chk('dvojklik na značku neotvorí rez predtým kliknutého väzníka', !(await s.p.$('.rz'))); }
      chk(n('žiadna chyba v konzole'), !s.chyby.length, s.chyby); } finally { await s.zavri(); }
  }
}
