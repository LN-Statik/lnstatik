// Výkres = 3D (23. 12. používateľ: „ak už niečo nakreslím v 3D, tak nech to potom je dobre a rovnako aj na výkresoch… na toto treba nejaká dobrá kontrola, ktorá bude veľmi prísna“).
//   Každý pohľad na každý prvok z oboch strán a každý pôdorys sa porovná s telesami 3D lúčom po bode (app/model/vykresy/overenie.js): vymyslené drevodomy so všetkými druhmi rohov, valbové strechy, klasické krovy, murované domy. Na konci to isté v appke.
//   node api/test/vykres-3d.test.mjs [koľkokrát viac domov]
import {doplnModel, novyProjekt} from '../../app/projekt/model.js';
import {drevaModelu} from '../../app/model/dreva.js';
import {zdroj} from '../../app/model/vykresy/zdroj.js';
import {overPohlad, vetaOverenia} from '../../app/model/vykresy/overenie.js';
import {TYPY_STIEN} from '../../app/model/typSteny.js';
import {dosadRohy} from '../../app/model/drevostena.js';
import {ROHY, STYKY} from '../../app/model/rohySteny.js';
import {VZORY_OTVORU} from '../../app/model/ramOtvoru.js';
import {predvolenyTyp} from '../../app/model/dreva.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {doplnValbu} from './valbove-konce.mjs';
import {PREDVOLENE} from '../../app/projekt/model.js';
import {TVARY, nahoda, ccw, dnu, steny} from './domy.mjs';
import {radNaKridlo} from './kridlo.mjs';
import {valbovyKoniec} from './valby.mjs';
import {STARE} from './krov-modely.mjs';
import {MODELY} from './modely.mjs';

const KRAT = +process.argv[2] || 1, J = JSON.stringify, KAM = {pd: 'p1', hl: 'h1'}; let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, (typeof d === 'string' ? d : J(d)).slice(0, 1500)); } };
const model = o => { const p = novyProjekt({cislo: 'T'}); Object.assign(p.model, JSON.parse(J(o))); return doplnModel(p).model; };
// všetky pohľady modelu → [veta…], koľko pohľadov a bodov
function over(m, kde, {rezy = [null, 1000], bodov = 700} = {}) {
  const Z = zdroj(m), out = []; let pohladov = 0, n = 0; const r = nahoda(kde.length * 7 + 3), skus = (v, co) => { const G = Z.geometria(v); if (G.chyba) return; if (!v.skry.length && r() < 0.35) { const D = [...new Set(G.kusy.map(k => k.druh))].filter(() => r() < 0.4); if (D.length) skus({...v, skry: D}, co + ' bez ' + D.join()); } const R = overPohlad(Z, G, v, {bodov}); pohladov++; n += R.bodov; if (R.zle.length) out.push(kde + ' ' + co + ': ' + vetaOverenia(R.zle, id => id) + ' ' + J(R.zle[0].p.map(Math.round)) + ' ×' + R.zle[0].kolko); };
  for (const x of Z.telesa().krov) if (x.tvar && x.dreva && x.dreva.length && x.p.typ !== 'stuz') for (const obrat of [false, true]) skus({druh: 'prvok', prvok: x.p.id, obrat, skry: []}, (x.znacka || x.p.id) + (obrat ? ' zozadu' : ''));
  for (const {pd, zaklady} of Z.podlazia()) for (const rez of [...rezy, ...(zaklady == null ? [] : [zaklady, zaklady - 400]), ...Z.telesa().murivo.filter(k => (k.druh === 'veniec' || k.druh === 'preklad') && k.w.pd === pd.id).map(k => Math.round((k.z0 + k.z1) / 2 - pd.z)).filter((v, i, L) => L.indexOf(v) === i).slice(0, 4)]) skus({druh: 'podorys', pd: pd.id, rez, skry: []}, 'pôdorys ' + pd.n + ' ' + (rez == null ? 'zhora' : 'rez ' + rez)); return {out, pohladov, n};
}
const spolu = {pohladov: 0, n: 0}, zbieraj = (R, L) => { spolu.pohladov += R.pohladov; spolu.n += R.n; L.push(...R.out); };

// drevodom ľubovoľného obrysu: každý roh iný druh, okná a dvere, vnútorná stena; rohy v pravom uhle (šikmé rohy sú zvlášť). Aj vlastné detaily: roh, styk a orámovanie s jednostranným stĺpikom, dvojitým parapetom cez podpory a prekladom z dvoch kusov zapusteným do stĺpikov
const stl = (i, q) => ({i, co: 'stlpik', w: 'b', ...q}), VLASTNE = [{id: 'DR1', n: 'roh', K: [stl(1, {st: 1, od: {r: 'kraj'}}), stl(2, {st: 1, od: {r: 1, h: 'p', o: 40}, w: 'h', v: 'b', l: 'dnu'}), stl(3, {st: 2, od: {r: 'kraj'}, n: 2})]}, {id: 'DT1', n: 'styk', K: [stl(1, {st: 1, od: {r: 'lic1', o: 'presah'}}), stl(2, {st: 1, od: {r: 1, h: 'p'}, w: 'h', v: 45, l: 'von'}), stl(3, {st: 2, od: {r: 'kraj'}})]},
  {id: 'DO1', n: 'otvor', K: [stl(1, {od: {r: 2, h: 'p'}, n: 2}), stl(2, {od: {r: 'otvor'}, hore: {r: 3, h: 'd'}}), {i: 3, co: 'preklad', kon: {r: 1, h: 'l', o: -20}, dolu: {r: 'hore'}, v: 200, t: 50, nt: 2}, {i: 4, co: 'priecka', kon: {r: 1, h: 'l'}, dolu: {r: 3, h: 'h'}, v: 'pa'}, {i: 5, co: 'priecka', kon: {r: 1, h: 'l'}, hore: {r: 'dole'}, v: 'pa', n: 2}, stl(6, {po: {r: 'otvor'}, hore: {r: 5, h: 'd'}}), stl(7, {s: 'l', od: {r: 'os', o: -30}, hore: {r: 5, h: 'd'}}), {i: 8, co: 'priecka', kon: {r: 2, h: 'l'}, dolu: {r: 'prah', o: 250}, v: 'pa', t: 60, l: 'dnu'}, stl(9, {s: 'l', od: {r: 1, h: 'p', o: 60}, w: 80})]}];
const DRUHY_ROHU = [...ROHY.map(q => q[0]), 'DR1'], DRUHY_STYKU = [...STYKY.map(q => q[0]), 'DT1'], DRUHY_RAMU = [...VZORY_OTVORU.map(q => q[0]), 'DO1'];
function drevodom(semeno, tvar) {
  const r = nahoda(semeno), B = ccw(TVARY[tvar](r)), t = JSON.parse(J(TYPY_STIEN[semeno % 3])), O = dnu(B, t.h / 2); Object.assign(t, {rohT: DRUHY_ROHU[semeno % DRUHY_ROHU.length], stT: DRUHY_STYKU[(semeno >> 1) % DRUHY_STYKU.length], zap: semeno % 7 === 3 ? 5 : 0}); const P = O.map((a, i) => ({id: 's' + (i + 1), typ: 'stena', ...KAM, a, b: O[(i + 1) % O.length], t: t.h, v: 2800, ref: 'os', pom: null, tid: t.id}));
  for (const w of P) { const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]); if (r() < 0.25) w.rt = {[r() < 0.5 ? 'a' : 'b']: DRUHY_ROHU[Math.floor(r() * DRUHY_ROHU.length)]}; const o = []; let s = 700 + r() * 800; for (let j = 1; j < 4 && s < L - 1900; j++) { const okno = r() < 0.6, sirka = 600 + Math.round(r() * 900); o.push({id: 'o' + j, d: okno ? 'okno' : 'dvere', s: Math.round(s), w: sirka, h: okno ? 1100 : 2100, p: okno ? 900 : 0, kr: 1, zav: 'a', str: 1, ...(r() < 0.4 ? {ram: {v: DRUHY_RAMU[Math.floor(r() * DRUHY_RAMU.length)]}} : {})}); s += sirka + 500 + r() * 1800; } if (o.length) w.otvory = o; }
  const m = model({typy: [t, ...JSON.parse(J(VLASTNE))], prvky: P}); dosadRohy(m.prvky); return m;
}
{ // drevené steny: všetky druhy rohov a stykov, okná, dvere
  const L = []; const PRAVE = ['obdlznik', 'L', 'T', 'U', 'Z', 'kriz', 'schody', 'otocenyL'], SIKME = ['zrezanyRoh', 'sestuholnik', 'lichobeznik', 'arkier']; for (let i = 0; i < 40 * KRAT; i++) { const tvar = i % 5 === 4 ? SIKME[(i / 5 | 0) % SIKME.length] : PRAVE[i % PRAVE.length]; zbieraj(over(drevodom(i * 7 + 1, tvar), tvar + ' ' + (i * 7 + 1)), L); }
  chk('drevodomy: pohľad na každú stenu z oboch strán a pôdorys = 3D', !L.length, L.length + ': ' + L.slice(0, 8).join('\n    '));
}
{ // valbové strechy s väzníkmi: rady, nárožné, námetky, vejáre, krokvy
  const L = [], V = o => ({...PREDVOLENE.vaznik, pred: 'V', ...o}); for (let i = 0; i < 13 * KRAT; i++) { const t = Object.keys(TVARY)[i % 13], r = nahoda(i * 131 + 7), B = ccw(TVARY[t](r)), u = 20 + Math.floor(r() * 20), m = model({typy: [], prvky: [...steny(B), {id: 'r1', typ: 'strecha', ...KAM, body: B, hrany: B.map(() => ({d: r() < 0.2 ? 'stit' : 'sklon', u})), presah: 300 + Math.round(r() * 5) * 100, uloz: r() < 0.7 ? 'sp' : 'hp', dz: 0}]}); osadStrechu(m, m.prvky.at(-1), m.prvky.at(-1).uloz);
    const X = B.map(q => q[0]), Y = B.map(q => q[1]), o = V({odValby: 2000}); for (let dalej = 8; dalej--;) { let P = null; for (let x = Math.min(...X) + 330; x < Math.max(...X) && !P; x += 1700) for (let y = Math.min(...Y) + 410; y < Math.max(...Y) && !P; y += 1700) P = radNaKridlo(m, [x, y], o, KAM); if (!P) break; m.prvky = P.prvky; m.typy = P.typy; } const W = doplnValbu(m, o, KAM); if (W) { m.prvky = W.prvky; m.typy = W.typy; }
    const K = drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => x.tvar), nechaj = new Set(K.filter((_, j) => j % Math.ceil(K.length / 14) === i % Math.ceil(K.length / 14)).map(x => x.p.id)), Z0 = m; const Z = zdroj(Z0); for (const x of Z.telesa().krov) if (nechaj.has(x.p.id)) for (const obrat of [false, true]) { const v = {druh: 'prvok', prvok: x.p.id, obrat, skry: []}, G = Z.geometria(v); if (G.chyba) continue; const R = overPohlad(Z, G, v, {bodov: 700}); spolu.pohladov++; spolu.n += R.bodov; if (R.zle.length) L.push(t + ' ' + i + ' ' + x.znacka + (obrat ? ' zozadu' : '') + ': ' + vetaOverenia(R.zle, id => id) + ' ' + J(R.zle[0].p.map(Math.round)) + ' ×' + R.zle[0].kolko); }
    for (const rez of [null, 3100, 4200]) { const v = {druh: 'podorys', pd: 'p1', rez, skry: []}, G = Z.geometria(v), R = overPohlad(Z, G, v, {bodov: 1500}); spolu.pohladov++; spolu.n += R.bodov; if (R.zle.length) L.push(t + ' ' + i + ' pôdorys ' + rez + ': ' + vetaOverenia(R.zle, id => id) + ' ' + J(R.zle[0].p.map(Math.round)) + ' ×' + R.zle[0].kolko); } }
  for (const [i, o] of [{}, {uloz: 'hp'}, {u: [35, 25, 35, 25]}, {o: {narozna: true}}, {u: 45, presah: 900}, {v: [2755, 2755, 2355, 2755]}].entries()) zbieraj(over(model(valbovyKoniec(o)), 'valba ' + i, {rezy: [null, 3000, 4000]}), L);
  chk('strechy s väzníkmi: každý pohľad a pôdorys = 3D', !L.length, L.length + ': ' + L.slice(0, 8).join('\n    '));
}
{ // klasické krovy a skúšobné domy (murované, strop, stuženie, dve podlažia…)
  const L = []; for (const [k, m] of Object.entries(STARE())) zbieraj(over(model(m), 'krov ' + k, {rezy: [null, 3000, 4500]}), L); for (const [i, f] of MODELY.entries()) zbieraj(over(model(f()), 'dom ' + i, {rezy: [null, 1000, 2900]}), L);
  chk('krovy a skúšobné domy: každý pohľad a pôdorys = 3D', !L.length, L.length + ': ' + L.slice(0, 12).join('\n    '));
}
// to isté v appke: otvorený list sa po chvíli skontroluje sám; pokazený pohľad svieti, PDF sa uloží až po potvrdení, po náprave hláška zmizne
const {skusobna} = await import('./skusobna.mjs'), {novyVykres, novyList} = await import('../../app/model/vykresy/udaje.js'), M0 = {...drevodom(8, 'L')}, V0 = novyVykres(); { const l = novyList(V0); V0.listy.push(l); l.prvky.push({id: 'v1', typ: 'pohlad', druh: 'prvok', prvok: 's1', obrat: false, m: 50, o: [100, 120], c: null, skry: []}, {id: 'v2', typ: 'pohlad', druh: 'podorys', pd: 'p1', rez: 1000, m: 100, o: [250, 150], c: null, skry: []}); }
const S = await skusobna({model: {podlazia: M0.podlazia, typy: M0.typy, prvky: M0.prvky, vykresy: V0}, sirka: 1536, vyska: 860}), {p} = S; try {
  await p.click('[data-pohlad=vykres]'); await p.waitForSelector('.vk .vk-vrstvy > g[data-id]', {timeout: 8000}); await S.pockaj(1800); chk('appka: list sedí s 3D, nič nesvieti', !await p.$('.vk-nesedi'), await p.$eval('.vk-nesedi', e => e.textContent).catch(() => ''));
  chk('appka: pohľad sa počíta raz a drží sa v pamäti', await p.evaluate(async () => { const {pripravene} = await import('/app/vykresy/pripravene.js'), P = window.__P, Z = pripravene(P.S).SK.Z(), v = P.S.p.model.vykresy.listy[0].prvky[0]; return Z.geometria(v) === Z.geometria({...v}); }));
  await p.evaluate(async () => { const {pripravene} = await import('/app/vykresy/pripravene.js'), P = window.__P; P.S.zmen(m => { m.vykresy.listy[0].prvky.push({...m.vykresy.listy[0].prvky[0], id: 'v3', obrat: true, o: [100, 220]}); }); const G = pripravene(P.S).SK.Z().geometria(P.S.p.model.vykresy.listy[0].prvky[2]); G.kusy.splice(2, 2); }); await p.waitForSelector('.vk-nesedi', {timeout: 8000}).catch(() => null); await S.snimka('/tmp/sus/nesedi.png');
  chk('appka: pokazený pohľad svieti', /nesedí s 3D na \d/.test(await p.$eval('.vk-nesedi', e => e.textContent).catch(() => '')), await p.$eval('.vk-nesedi', e => e.textContent).catch(() => 'nič')); await p.click('.vk-nesedi .tl'); chk('appka: Ukázať ho vyberie', await p.$('.vk .vk-ram') !== null);
  await p.click('[data-pdf=list]'); await S.pockaj(800); chk('appka: PDF sa pýta', /nesedí s 3D/.test(await p.$eval('.ok-karta', e => e.textContent).catch(() => '')), await p.$eval('.ok-karta', e => e.textContent).catch(() => 'nič')); await p.keyboard.press('Escape'); await S.pockaj(100);
  await p.evaluate(() => { window.__P.S.zmen(m => { m.vykresy.listy[0].prvky.pop(); }); }); chk('appka: po náprave nesvieti', await p.waitForFunction(() => !document.querySelector('.vk-nesedi'), {timeout: 8000}).then(() => true, () => false)); chk('appka: žiadna chyba v konzole', !S.chyby.length, S.chyby);
  // 3D pohľad na liste ukáže celý model: nič, čo 3D nakreslí (základy, nohy stien, dosky a laty zo skladieb), nevyjde z jeho okraja (26. 12. používateľ: „po posunutí dole hranice sa tam nedorobil koniec domu“)
  const von = await p.evaluate(async L => {
    const {model3d} = await import('/app/zakazka/model3d.js'), {zdroj} = await import('/app/model/vykresy/zdroj.js'), {SMERY, osi3d} = await import('/app/model/vykresy/priestor.js'), {jeKresba} = await import('/app/model/kresba.js'), THREE = await import('/app/vendor/three.module.min.js'), out = []; let bodov = 0;
    for (const [i, m] of L.entries()) for (const skry of [[], ['opl', 'laty'], ['zaklad', 'strecha']]) {
      const vrstva = new THREE.Group(), m3 = model3d({vrstva, kresli() {}}, {p: {model: m}, naZmenu() {}}, {st: {pohlad: '3d', kolizie: false, vzhlad: 'papier'}, naZmenu() {}, vybratelny: () => false, viditelny: (p, druh) => !skry.includes(druh) && !jeKresba(p)}), B = [], v = new THREE.Vector3(), daj = (a, o) => { for (let k = 0; k < a.count; k++) B.push([v.fromBufferAttribute(a, k).applyMatrix4(o.matrixWorld).toArray().map(q => q * 1000), o.userData.druh || 'hrana']); };
      vrstva.updateMatrixWorld(true); vrstva.traverse(o => { const g = o.geometry && o.geometry.attributes; if (!g || o.userData.nekonecna) return; if (g.instanceStart) { daj(g.instanceStart, o); daj(g.instanceEnd, o); } else daj(g.position, o); }); bodov += B.length; const Z = zdroj(m);
      for (const [k, , a, e] of SMERY) { const G = Z.geometria({druh: '3d', smer: [a, e], skry, pd: null}); if (G.chyba) continue; const {p, h} = osi3d([a, e]), r = G.vyrez, na = (q, s) => q[0] * s[0] + q[1] * s[1] + q[2] * s[2]; let n = 5, zle = null; for (const [q, d] of B) { const x = na(q, p), y = na(q, h), o = Math.max(r[0] - x, x - r[2], r[1] - y, y - r[3]); if (o > n) { n = o; zle = d; } } if (zle) out.push([i, k, skry.join(), zle, Math.round(n)]); } m3.zrus(); }
    return {out, bodov}; }, [...MODELY.map(f => model(f())), drevodom(8, 'L'), drevodom(15, 'T')]); chk('3D pohľad na liste ukáže celý model', !von.out.length && von.bodov > 1e4, von);
} finally { await S.zavri(); }
console.log(`VÝKRES = 3D: ${spolu.pohladov} pohľadov, ${spolu.n} bodov · OK ${ok} · ZLE ${zle}`); process.exitCode = zle ? 1 : 0;
