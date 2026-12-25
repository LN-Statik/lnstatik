// Nové prostredie na app.lnstatik.sk/test (25. 12. používateľ: „to staré vymažme už úplne.. a tam mi sprav tento modelovací priestor čistý.. zatiaľ bez prihlásenia sa“):
//   otvorí sa bez prihlásenia a bez spojenia so serverom; je v ňom matný sivý priestor s veľmi jemnou sieťou, os v 0, 0, 0 a ľavý pás s ikonami; farebné je len to, čo je zapnuté.
//   Pohľad sa ovláda myšou ako v appke, na tablete prstami a perom; po starej appke nič neostalo.
// Spustenie: node test/priestor.test.mjs
import {readdirSync} from 'fs';
import {stranka} from './skusobna.mjs';

const W = 1000, H = 640, STRED = [W / 2, H / 2], PAS = 64, KUS = 48;
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const kto = o => Object.fromEntries(Object.entries(o).filter(([, v]) => !v));

chk('zo starej appky na /test nič neostalo', readdirSync(new URL('../../test/', import.meta.url)).sort().join() === 'index.html,sw.js');

// scéna je vnútri priestor.js – test si ju odloží, aby vedel, kde na obrazovke je ktorý bod
const pristupny = t => { const n = t.replace('S.naDvojklikKolieska(', 'globalThis.__S = S; S.naDvojklikKolieska('); if (n === t) throw new Error('priestor.js sa zmenil'); return n; };
const S = await stranka({adresa: '/test/', sirka: W, vyska: H, nahrady: {'/app/priestor/priestor.js': pristupny}}), {p, chyby, ziadosti, pockaj} = S;
try {
  await p.waitForFunction(() => window.__S, {timeout: 15000}); await pockaj(500);
  // ── čo na stránke je a čo nie je
  const co = await p.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return {ovladace: [...document.querySelectorAll('button,input,select,a')].map(b => b.dataset.pas || b.dataset.pohlad).join(), vidnoText: [...document.querySelectorAll('span')].filter(e => getComputedStyle(e).opacity > 0).length, deti: document.getElementById('priestor').children.length, platno: [c.left, c.top, c.width, c.height].join(), posuv: document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight}; });
  chk('na stránke je len priestor, ľavý pás a prepínanie pohľadov', co.ovladace === 'domov,oznamenia,prehlad,spravy,mriezka,vzhlad,nastavenia,obrazovka,3d,2d,vykres' && !co.vidnoText && co.deti === 1, co); chk('priestor je cez celé okno, bez posuvníkov', co.platno === `0,0,${W},${H}` && !co.posuv, co);
  const domov = new URL(p.url()).origin; chk('nič sa nepýta mimo vlastnej adresy', ziadosti.every(u => u.startsWith(domov + '/')), ziadosti.filter(u => !u.startsWith(domov + '/')));
  chk('každý súbor appky má v adrese odtlačok – po obnovení sa načíta nový, nie starý z pamäte', ziadosti.filter(u => u.includes('/app/')).length > 15 && ziadosti.filter(u => u.includes('/app/')).every(u => /\?v=[0-9a-f]{10}$/.test(u)), ziadosti);
  chk('nečíta sa prihlásenie, projekty ani obrazovky appky', !ziadosti.some(u => /\/app\/(jadro|projekt|obrazovky|prvky|model)\//.test(u)) && ziadosti.length < 30, ziadosti);

  // ── vzhľad: meria sa zo snímky na vedľajšej strane (stránka sama obrázky z textu nepustí)
  const M = await p.browser().newPage(), snimka = () => p.screenshot({encoding: 'base64'}); await p.bringToFront();
  const zmeraj = b => M.evaluate(async (b, PAS) => {
    const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const w = i.width, h = i.height, c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, w, h).data, px = (x, y) => { const k = 4 * (y * w + x); return [d[k], d[k + 1], d[k + 2]]; };
    let suma = 0, naj = 0; const osi = {}, farebny = (x, y) => { const f = px(x, y); return Math.max(...f) - Math.min(...f) >= 25; }, priOsi = (x, y) => { for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && farebny(x + i, y + j)) return true; return false; };
    for (let y = 0; y < h; y++) for (let x = PAS + 90; x < w; x++) { if (x > w - 250 && y > h - 70) break;      // prepínanie pohľadov sa neráta
      const f = px(x, y), s = Math.max(...f); if (s - Math.min(...f) < 25) { suma += s; if (s > naj && !priOsi(x, y)) naj = s; continue; }      // farebné sú len osi (ich okraj sa neráta)
      const o = osi['xyz'[f.indexOf(s)]] ||= {n: 0, r: 1e9, R: 0}, r = Math.hypot(x - w / 2, y - h / 2); o.n++; o.r = Math.min(o.r, r); o.R = Math.max(o.R, r); }      // X červená, Y zelená, Z modrá
    // sieť: v popredí po riadkoch – o koľko je čiara svetlejšia ako zem vedľa nej
    const J = []; for (let y = Math.round(h * 0.62); y < h * 0.8; y += 4) for (let x = PAS + 90; x < w - 8; x++) { const v = px(x, y)[1], vedla = Math.min(px(x - 6, y)[1], px(x + 6, y)[1]); if (v - vedla >= 5 && v >= px(x - 1, y)[1] && v > px(x + 1, y)[1]) J.push(v - vedla); }
    J.sort((a, b) => a - b); return {priemer: suma / ((w - PAS - 90) * h), naj, osi, ciar: J.length, jemnost: J[J.length >> 1] || 0, najciara: J.at(-1) || 0};
  }, b, PAS);
  const zaciatok = await snimka(), v = await zmeraj(zaciatok); console.log('vzhľad', JSON.stringify(v));
  chk('priestor je tmavý, nič okrem osí nesvieti', v.priemer < 45 && v.naj < 90, v); chk('bodky siete vidno, ale jemne', v.ciar > 20 && v.jemnost <= 40, v);
  chk('os X, Y aj Z začína v 0, 0, 0 v strede okna', ['x', 'y', 'z'].every(k => v.osi[k] && v.osi[k].n > 8 && v.osi[k].r < 8 && v.osi[k].R < 60), v.osi);

  // ── ovládanie pohľadu ako v appke
  const miesta = () => p.evaluate(() => { const V = window.__S.vrstva.position, P = (x, y, z) => window.__S.naObrazovku(V.clone().set(x, y, z)); return {nula: P(0, 0, 0), x: P(5, 0, 0), y: P(0, 5, 0), z: P(0, 0, 3)}; }), dlzka = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const tahaj = async (od, d, button) => { await p.mouse.move(...od); await p.mouse.down({button}); for (let i = 1; i <= 8; i++) { await p.mouse.move(od[0] + d[0] * i / 8, od[1] + d[1] * i / 8); await pockaj(16); } await p.mouse.up({button}); await pockaj(120); };
  const navrat = async () => { await p.mouse.move(...STRED); for (let i = 0; i < 2; i++) { await p.mouse.down({button: 'middle'}); await p.mouse.up({button: 'middle'}); await pockaj(40); } await pockaj(300); };
  const A = await miesta(); chk('0, 0, 0 je pri otvorení v strede okna', dlzka(A.nula, STRED) < 1, A);
  const pod = K => p.evaluate(K => { const b = window.__S.bodNaRovine({clientX: K[0], clientY: K[1]}, 0); return b && [b.x, b.y]; }, K);      // miesto na zemi pod kurzorom (m)
  await tahaj([300, 420], [180, 0], 'left'); const B = await miesta(), uhol = o => Math.atan2(o.x[1] - o.nula[1], o.x[0] - o.nula[0]); chk('ľavé tlačidlo otáča', Math.abs(uhol(B) - uhol(A)) > 0.2, [A, B]);
  await navrat(); const N = await miesta(); chk('dvojklik kolieskom vráti pohľad na začiatok', Object.keys(A).every(k => dlzka(A[k], N[k]) < 0.5), [A, N]); chk('po návrate je obraz presne taký istý', await snimka() === zaciatok);
  for (const button of ['right', 'middle']) { await navrat(); await pockaj(450); await tahaj([400, 420], [120, 60], button); const C = await miesta(), d = [C.nula[0] - A.nula[0], C.nula[1] - A.nula[1]]; chk(`${button}: priestor ide s myšou`, d[0] > 60 && d[0] < 200 && d[1] > 20 && d[1] < 130, d); }
  await navrat(); { const K = [640, 430], a = await pod(K); await p.mouse.move(...K); for (let i = 0; i < 3; i++) { await p.mouse.wheel({deltaY: -100}); await pockaj(60); } await pockaj(500); const b = await pod(K), D = await miesta();
    chk('koliesko približuje k miestu pod kurzorom', dlzka(D.nula, D.x) > 1.2 * dlzka(A.nula, A.x) && dlzka(a, b) < 0.1, [a, b, D]); }
  await navrat(); await tahaj([500, 200], [0, -330], 'left'); { const w = await zmeraj(await snimka()); chk('zospodu ostane sivá, sieť aj os', w.naj < 110 && w.osi.x && w.osi.y, w); }
  for (let i = 0; i < 30; i++) { await p.mouse.move(100 + (i * 137) % 800, 80 + (i * 91) % 480); await p.mouse.wheel({deltaY: i % 7 < 4 ? 300 : -300}); if (i % 5 === 0) await tahaj([200 + i * 17, 300], [(i * 53) % 240 - 120, (i * 31) % 160 - 80], ['left', 'right', 'middle'][i % 3]); }
  await pockaj(500); { const w = await zmeraj(await snimka()); chk('ani po divokom ovládaní nič nezasvieti', w.naj < 110, w); }

  // ── ľavý pás: rovnaké políčka na pevnom mieste, farbu má len zapnutá ikona
  await navrat(); await p.mouse.move(600, 300); await pockaj(400);
  const pas = () => p.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }, P = document.querySelector('.pas'), s = r(document.querySelector('.pas-svetlo'));
    return {pas: r(P), tien: getComputedStyle(P).boxShadow, tl: [...P.querySelectorAll('button')].map(b => ({k: b.dataset.pas, r: r(b), ikona: r(b.querySelector('svg')), zap: b.hasAttribute('aria-current'), farba: getComputedStyle(b).color})), svetlo: s, nazvy: [...P.querySelectorAll('span')].filter(e => getComputedStyle(e).opacity > 0.5).map(e => ({t: e.textContent, r: r(e)}))}; });
  const X = await pas(), stredy = X.tl.map(b => [b.r[0] + b.r[2] / 2, b.r[1] + b.r[3] / 2]), pevne = q => JSON.stringify(q.tl.map(b => [b.r, b.ikona]));
  chk('pás ide od vrchu po spodok pri ľavom okraji, bez tieňa a zakrivenia', X.pas.join() === `0,0,${PAS},${H}` && X.tien === 'none', X); chk('políčka sú rovnaké a ikony presne v ich strede', X.tl.every((b, i) => b.r[2] === PAS && b.r[3] === KUS && Math.abs(b.ikona[0] + b.ikona[2] / 2 - stredy[i][0]) < 0.6 && Math.abs(b.ikona[1] + b.ikona[3] / 2 - stredy[i][1]) < 0.6), X.tl);
  chk('poradie: hore domov, oznámenia, prehľad, správy, odspodu celá obrazovka, nastavenia, vzhľad, mriežka', X.tl.slice(0, 4).every((b, i) => b.r[1] === PAS + 8 + KUS * i) && X.tl.slice(4).every((b, i) => b.r[1] === H - 8 - (4 - i) * KUS), X.tl.map(b => b.r[1]));
  const farby = async B => { const b = await snimka(); return M.evaluate(async (b, B) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = new OffscreenCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); return B.map(([x, y]) => [...g.getImageData(x, y, 1, 1).data.slice(0, 3)]); }, b, B); }, sytost = f => (Math.max(...f) - Math.min(...f)) / Math.max(1, ...f);
  { const r = await farby([2, 20, 40, 62].map(x => [x, 350])); chk('pás je rovná plocha jednej farby', r.every(f => f.join() === r[0].join()), r); } { const [a, b] = await farby([[32, PAS + 18], [32, PAS + 8 + KUS + 6]]); chk('farbu má len krúžok pod zapnutou ikonou a ikona na ňom je biela', sytost(a) > 0.5 && sytost(b) < 0.3 && X.tl[0].farba === 'rgb(255, 255, 255)', [a, b, X.tl[0].farba]); }
  for (const k of ['prehlad', 'nastavenia', 'domov']) { await p.click(`[data-pas=${k}]`); await pockaj(380); const Y = await pas(), b = Y.tl.find(q => q.k === k); chk(k + ': krúžok je presne na zapnutej ikone', Y.tl.filter(q => q.zap).map(q => q.k).join() === k && Math.abs(Y.svetlo[1] - b.r[1]) < 0.6 && Y.svetlo[3] === KUS, [Y.svetlo, b.r]); chk(k + ': prepnutím sa nič nepohlo', pevne(Y) === pevne(X)); chk(k + ': pod kurzorom je vedľa pásu jeho názov, v strede výšky ikony', Y.nazvy.length === 1 && Y.nazvy[0].r[0] >= PAS + 12 && Math.abs(Y.nazvy[0].r[1] + Y.nazvy[0].r[3] / 2 - b.r[1] - KUS / 2) < 1, Y.nazvy); }
  await p.mouse.move(600, 300); await pockaj(250); chk('mimo pásu sa názov skryje', !(await pas()).nazvy.length); { const pred = await zmeraj(await snimka()); await p.click('[data-pas=mriezka]'); await p.mouse.move(600, 300); await pockaj(300); const bez = await zmeraj(await snimka()); await p.click('[data-pas=mriezka]'); await p.mouse.move(600, 300); await pockaj(300); const znova = await zmeraj(await snimka()); chk('mriežka skryje sieť a znova ju ukáže, svetlo a os ostanú', pred.ciar > 10 && !bez.ciar && znova.ciar === pred.ciar && Math.abs(bez.priemer - pred.priemer) < 1.5 && bez.osi.x, [pred, bez, znova]); }
  { const f = () => p.evaluate(() => !!document.fullscreenElement); await p.click('[data-pas=obrazovka]'); await pockaj(500); const a = await f(); await p.click('[data-pas=obrazovka]'); await pockaj(500); chk('celá obrazovka sa zapne aj vypne', a && !(await f())); }
  await p.click('[data-pas=vzhlad]'); await p.mouse.move(600, 300); await pockaj(300); { const w = await zmeraj(await snimka()); chk('svetlý vzhľad', w.priemer > 200, w); } await p.reload(); await p.waitForFunction(() => window.__S); chk('po obnovení stránky vzhľad ostane', await p.evaluate(() => document.documentElement.dataset.vzhlad) === 'svetly'); await p.click('[data-pas=vzhlad]');
  { const T = () => p.$$eval('.pohlady button', B => B.map(b => { const r = b.getBoundingClientRect(); return [r.left, r.top, r.width]; })), a = await T(); await p.click('[data-pohlad="2d"]'); await pockaj(300); const m = await miesta(); chk('2D je pohľad zhora', dlzka(m.nula, m.z) < 1 && Math.abs(m.nula[1] - m.x[1]) < 1, m); await p.click('[data-pohlad=vykres]'); const l = await p.$eval('.list', e => !e.hidden); await p.click('[data-pohlad="3d"]'); await pockaj(300); chk('výkres sa ukáže a 3D sa vráti; slová sa nepohli', l && await p.$eval('.list', e => e.hidden) && dlzka((await miesta()).nula, (await miesta()).z) > 20 && JSON.stringify(await T()) === JSON.stringify(a)); await navrat(); }
  { const pred = await miesta(); await tahaj([32, 450], [200, 60], 'left'); chk('ťahanie po páse nehýbe priestorom', JSON.stringify(await miesta()) === JSON.stringify(pred)); }

  // ── tablet: prsty a pero
  await p.setViewport({width: 1194, height: 834, deviceScaleFactor: 2, hasTouch: true, isMobile: true}); await p.reload(); await p.waitForFunction(() => window.__S); await pockaj(500);
  const C = await p.createCDPSession(), dotyk = (type, B) => C.send('Input.dispatchTouchEvent', {type, touchPoints: B.map(([x, y, id], i) => ({x, y, id: id ?? i}))}), pero = (type, x, y, buttons = 1) => C.send('Input.dispatchMouseEvent', {type, x, y, buttons, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'pen'});
  const ide = async (od, kam, n = 12) => { await dotyk('touchStart', od); for (let i = 1; i <= n; i++) { await dotyk('touchMove', od.map((a, k) => [a[0] + (kam[k][0] - a[0]) * i / n, a[1] + (kam[k][1] - a[1]) * i / n])); await pockaj(16); } await pockaj(60); }, pusti = async () => { await dotyk('touchEnd', []); await pockaj(60); };
  const oko = () => p.evaluate(() => window.__S.oko().map(v => Math.round(v))), kde = b => p.evaluate(b => window.__S.naObrazovku(window.__S.vrstva.position.clone().set(b[0], b[1], 0)), b), odznova = async () => { await p.evaluate(() => window.__S.domov(null)); await pockaj(80); }, rovnake = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 2);
  await odznova(); const O0 = await oko();
  { const b = await pod([610, 500]); await ide([[600, 500]], [[760, 500]], 16); const c = await oko(); await pusti(); chk('jeden prst otáča okolo miesta pod ním', !rovnake(c, O0) && dlzka(await kde(b), [610, 500]) < 9 && rovnake(await oko(), c), [O0, c, await kde(b)]); }
  await odznova(); { const b = await pod([600, 500]); await ide([[550, 500], [650, 500]], [[700, 420], [800, 420]]); chk('dva prsty posúvajú: miesto medzi nimi ide presne s nimi', dlzka(await kde(b), [750, 420]) < 1, await kde(b)); await pusti(); }
  await odznova(); { const [b, l, q] = [await pod([600, 500]), await pod([550, 500]), await pod([650, 500])]; await ide([[550, 500], [650, 500]], [[440, 520], [740, 520]]); chk('roztiahnutie približuje: čo je pod prstami, ostane pod prstami', dlzka(await kde(b), [590, 520]) < 1 && dlzka(await kde(l), [440, 520]) < 6 && dlzka(await kde(q), [740, 520]) < 6, [await kde(b), await kde(l), await kde(q)]);
    await dotyk('touchEnd', [[740, 520, 1]]); await pockaj(40); const c = await oko(); for (let i = 1; i <= 8; i++) { await dotyk('touchMove', [[440 + 20 * i, 520 - 15 * i]]); await pockaj(16); } chk('prst, ktorý ostal po zdvihnutí druhého, pohľadom nehýbe', rovnake(await oko(), c), [c, await oko()]); await pusti(); }
  await odznova(); { await ide([[500, 500]], [[560, 540]], 8); const c = await oko(); await dotyk('touchStart', [[560, 540], [760, 600]]); await pockaj(80); chk('druhý prst obraz neposunie', rovnake(await oko(), c), [c, await oko()]); await pusti(); }
  await odznova(); { await pero('mousePressed', 600, 300); for (let i = 1; i <= 14; i++) { await pero('mouseMoved', 600, 300 + 14 * i); await pockaj(16); } const c = await oko(); chk('pero otáča ako ľavé tlačidlo myši', !rovnake(c, O0), c); await dotyk('touchStart', [[800, 700]]); for (let i = 1; i <= 8; i++) { await dotyk('touchMove', [[800 - 20 * i, 700 - 10 * i]]); await pockaj(16); } chk('kým sa pero dotýka, dlaň nič nerobí', rovnake(await oko(), c), [c, await oko()]); await pusti(); await pero('mouseReleased', 600, 496, 0); await pockaj(60); }
  { const s = [600, 420], R = 130, K = a => [[s[0] + R * Math.cos(a), s[1] + R * Math.sin(a)], [s[0] - R * Math.cos(a), s[1] - R * Math.sin(a)]]; const b = await pod(s), q = await pod(K(0)[0]); await dotyk('touchStart', K(0)); for (let i = 1; i <= 30; i++) { await dotyk('touchMove', K(i / 30)); await pockaj(16); } await pockaj(60); const u = await kde(q), st = await kde(b), uhol = Math.atan2(u[1] - st[1], u[0] - st[0]); chk('krútenie dvoma prstami otáča zem s nimi, stred ostane', dlzka(st, s) < 2 && uhol > 0.7 && uhol < 1.05, [st, u, uhol]); await pusti(); }
  { const c = await oko(), tuk = async (x, y) => { await dotyk('touchStart', [[x, y]]); await pockaj(40); await dotyk('touchEnd', []); await pockaj(90); }; await tuk(700, 400); await pockaj(500); chk('jedno ťuknutie pohľadom nehýbe', rovnake(await oko(), c)); await tuk(700, 400); await tuk(706, 404); chk('dvojité ťuknutie vráti pohľad na začiatok', rovnake(await oko(), O0), [await oko(), O0]); }
  await p.tap('[data-pas=spravy]'); await pockaj(420); { const a = await pas(); await pockaj(1500); const b = await pas(); chk('ťuknutie na ikonu ju zapne a na chvíľu ukáže názov', a.tl.find(q => q.zap).k === 'spravy' && a.nazvy.map(n => n.t).join() === 'Správy' && !b.nazvy.length, [a.nazvy, b.nazvy]); }
  await p.tap('[data-pas=mriezka]'); await pockaj(300); chk('vypnutá mriežka po ťuknutí nesvieti', (await pas()).tl.find(q => q.k === 'mriezka').farba === (await pas()).tl.find(q => q.k === 'domov').farba, (await pas()).tl.map(q => q.farba));
  chk('stránka sa prstami nezväčší ani neposunie', await p.evaluate(() => visualViewport.scale === 1 && !scrollX && !scrollY && document.documentElement.scrollWidth <= innerWidth));

  // ── malé okno
  await p.setViewport({width: 390, height: 700}); await pockaj(400); const U = await p.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return [c.width, c.height, document.documentElement.scrollWidth]; }); chk('úzke okno: priestor ho presne vyplní, nič sa neposúva do strany', U.join() === '390,700,390', U);
  chk('žiadna chyba v konzole', !chyby.length, chyby);
} finally { await S.zavri(); }

// ── počítač bez 3D: zrozumiteľná veta, nie prázdna plocha
{ const T = await stranka({adresa: '/test/', sirka: 700, vyska: 500, pred: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (druh, ...a) { return /webgl/.test(druh) ? null : g.call(this, druh, ...a); }; }});
  try { await T.pockaj(600); const t = await T.p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('#priestor p') || document.body); const b = r.getBoundingClientRect(); return {text: document.body.innerText.trim(), okraje: [b.left, innerWidth - b.right, b.top, innerHeight - b.bottom].map(Math.round)}; }), [l, pr, h, d] = t.okraje; chk('bez 3D to stránka povie, v strede okna', /nevie zobraziť 3D/.test(t.text) && l >= 20 && Math.abs(l - pr) <= 2 && Math.abs(h - d) <= 2, t); }
  finally { await T.zavri(); } }

// ── prehliadač, v ktorom ostal service worker starej appky, ho pri prvom otvorení zahodí
{ let stary = true; const T = await stranka({adresa: '/test/stara.html', nahrady: {'/test/stara.html': '<!doctype html><title>stará</title>', '/test/sw.js': t => stary ? "self.addEventListener('fetch', () => {});" : t}});
  try { const kolko = () => T.p.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length); await T.p.evaluate(async () => { await navigator.serviceWorker.register('/test/sw.js', {scope: '/test/', updateViaCache: 'none'}); await navigator.serviceWorker.ready; }); const pred = await kolko(); stary = false; await T.p.goto(new URL('/test/', T.p.url()).href);
    let po = pred; for (let i = 0; i < 40 && po; i++) { await T.pockaj(250); po = await kolko(); } chk('service worker starej appky sa vypne sám', pred === 1 && po === 0, kto({pred, po})); chk('nová stránka sa pri tom otvorí', await T.p.evaluate(() => !!document.querySelector('#priestor canvas')) && !T.chyby.length, T.chyby); }
  finally { await T.zavri(); } }

console.log(`PRIESTOR: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
