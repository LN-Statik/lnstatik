// Nové prostredie na app.lnstatik.sk/test (25. 12. používateľ: „to staré vymažme už úplne.. a tam mi sprav tento modelovací priestor čistý.. zatiaľ bez prihlásenia sa“):
//   otvorí sa bez prihlásenia a bez spojenia so serverom, je v ňom len tmavá plocha, veľmi jemná sieť a os v 0, 0, 0; pohľad sa ovláda ako v appke; po starej appke nič neostalo.
// Spustenie: node test/priestor.test.mjs
import {readdirSync} from 'fs';
import {stranka} from './skusobna.mjs';

const W = 1000, H = 640, STRED = [W / 2, H / 2];
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const kto = o => Object.fromEntries(Object.entries(o).filter(([, v]) => !v));

chk('zo starej appky na /test nič neostalo', readdirSync(new URL('../../test/', import.meta.url)).sort().join() === 'index.html,sw.js');

// scéna je vnútri priestor.js – test si ju odloží, aby vedel, kde na obrazovke je ktorý bod
const pristupny = t => { const n = t.replace('S.naDvojklikKolieska(', 'globalThis.__S = S; S.naDvojklikKolieska('); if (n === t) throw new Error('priestor.js sa zmenil'); return n; };
const S = await stranka({adresa: '/test/', sirka: W, vyska: H, nahrady: {'/app/priestor/priestor.js': pristupny}}), {p, chyby, ziadosti, pockaj} = S;
try {
  await p.waitForFunction(() => window.__S, {timeout: 15000}); await pockaj(500);
  // ── čo na stránke je a čo nie je
  const co = await p.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return {text: document.body.innerText.trim(), ovladace: document.querySelectorAll('button,input,select,a,svg,img').length, deti: document.getElementById('priestor').children.length, platno: [c.left, c.top, c.width, c.height].join(), posuv: document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight}; });
  chk('na stránke je len priestor: žiadny text, tlačidlo ani lišta', !co.text && !co.ovladace && co.deti === 1, co); chk('priestor je cez celé okno, bez posuvníkov', co.platno === `0,0,${W},${H}` && !co.posuv, co);
  const domov = new URL(p.url()).origin; chk('nič sa nepýta mimo vlastnej adresy', ziadosti.every(u => u.startsWith(domov + '/')), ziadosti.filter(u => !u.startsWith(domov + '/')));
  chk('nečíta sa prihlásenie, projekty ani obrazovky appky', !ziadosti.some(u => /\/app\/(jadro|projekt|obrazovky|prvky|model)\//.test(u)) && ziadosti.length < 25, ziadosti);

  // ── vzhľad: meria sa zo snímky na vedľajšej strane (stránka sama obrázky z textu nepustí)
  const M = await p.browser().newPage(), snimka = () => p.screenshot({encoding: 'base64'}); await p.bringToFront();
  const zmeraj = b => M.evaluate(async b => {
    const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const w = i.width, h = i.height, c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, w, h).data, px = (x, y) => { const k = 4 * (y * w + x); return [d[k], d[k + 1], d[k + 2]]; };
    let suma = 0, naj = 0; const osi = {}, farebny = (x, y) => { const f = px(x, y); return Math.max(...f) - Math.min(...f) >= 25; }, priOsi = (x, y) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && farebny(x + i, y + j)) return true; return false; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const f = px(x, y), s = Math.max(...f); if (s - Math.min(...f) < 25) { suma += s; if (s > naj && !priOsi(x, y)) naj = s; continue; }      // farebné sú len osi (ich vyhladený okraj sa neráta)
      const o = osi['xyz'[f.indexOf(s)]] ||= {n: 0, r: 1e9, R: 0}, r = Math.hypot(x - w / 2, y - h / 2); o.n++; o.r = Math.min(o.r, r); o.R = Math.max(o.R, r); }      // X červená, Y zelená, Z modrá
    // sieť: v popredí po riadkoch – o koľko je čiara svetlejšia ako zem vedľa nej
    const J = []; for (let y = Math.round(h * 0.62); y < h * 0.8; y += 4) for (let x = 8; x < w - 8; x++) { const v = px(x, y)[1], vedla = Math.min(px(x - 6, y)[1], px(x + 6, y)[1]); if (v - vedla >= 5 && v >= px(x - 1, y)[1] && v > px(x + 1, y)[1]) J.push(v - vedla); }
    J.sort((a, b) => a - b); return {priemer: suma / (w * h), naj, osi, ciar: J.length, jemnost: J[J.length >> 1] || 0, najciara: J.at(-1) || 0};
  }, b);
  const zaciatok = await snimka(), v = await zmeraj(zaciatok); console.log('vzhľad', JSON.stringify(v));
  chk('priestor je tmavý (nič okrem osí nesvieti)', v.priemer < 40 && v.naj < 60, v); chk('sieť vidno, ale veľmi jemne', v.ciar > 60 && v.jemnost >= 5 && v.najciara <= 16, v);
  chk('os X, Y aj Z začína v 0, 0, 0 v strede okna', ['x', 'y', 'z'].every(k => v.osi[k] && v.osi[k].n > 20 && v.osi[k].r < 8 && v.osi[k].R < 60), v.osi);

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
  await navrat(); await tahaj([500, 200], [0, -330], 'left'); { const w = await zmeraj(await snimka()); chk('zospodu ostane tma, sieť aj os', w.naj < 60 && w.osi.x && w.osi.y, w); }
  for (let i = 0; i < 30; i++) { await p.mouse.move(100 + (i * 137) % 800, 80 + (i * 91) % 480); await p.mouse.wheel({deltaY: i % 7 < 4 ? 300 : -300}); if (i % 5 === 0) await tahaj([200 + i * 17, 300], [(i * 53) % 240 - 120, (i * 31) % 160 - 80], ['left', 'right', 'middle'][i % 3]); }
  await pockaj(500); { const w = await zmeraj(await snimka()); chk('ani po divokom ovládaní nič nezasvieti', w.naj < 60, w); }

  // ── malé okno
  await navrat(); await p.setViewport({width: 390, height: 700}); await pockaj(400); const U = await p.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return [c.width, c.height, document.documentElement.scrollWidth]; }); chk('úzke okno: priestor ho presne vyplní, nič sa neposúva do strany', U.join() === '390,700,390', U);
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
