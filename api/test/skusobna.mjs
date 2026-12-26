// Skúšobňa: celá obrazovka zákazky v prehliadači nad zadaným modelom – bez prihlásenia a bez servera (rýchla skúška kreslenia a snímky).
//   Súbor projektu nahradí model v pamäti, ostatné je skutočná appka (lišty, panely, 2D aj 3D). Žiadne skutočné dáta zákaziek do repa.
// Zvonka: vlozit(p, k) – v reporte klikne na položku stĺpca Vložiť; naListy(p) – v ľavom paneli reportu sa vráti na zoznam výkresov; stranka({adresa, nahrady, sirka, vyska, pred, tablet (dotyková obrazovka)}) → {p, chyby, ziadosti [adresy, ktoré si stránka vypýtala], pockaj, zavri()} – ktorákoľvek stránka repa ako na webe
//   skusobna({model, sirka, vyska, pohlad, panel (nastavenia prvku vidno aj pri kreslení – predvolene áno, aby ich test mal po ruke; false = ako u nového používateľa)}) → {p (stránka), chyby [chyby v konzole], model() , nastroj(k), pohlad('2d' | '3d'), px([x, y], z) → [x, y] na obrazovke, klik([x, y], z, volby), pohyb([x, y], z), klaves(k), pis(text), material(názov), druh(kľúč), rozmer(text) (lišta nástroja), panel(), dole() (text pravého panela a úprav dole), sucast(názov), vyber(ids), vybrane(), cely() (tlačidlo „celý dom“), ukaz([x0, y0], [x1, y1], z) (táto časť plochy bude celá na voľnom mieste aj pri otvorenom pravom paneli – pred kreslením vedľa domu), snimka(cesta), pockaj(ms), zavri(), pohladSteny(id) → {px(s, z), pohyb(s, z), klik(s, z), nastroj(k), text() (nastavenia), udaje() (údaje a výpis kusov) – obe časti pravého panela} – pohľad na drevenú stenu, s po stene od bodu a, z od jej spodku}; body v mm, z = výška v mm. Klik alebo pohyb na bod, ktorý je práve pod lištou alebo mimo okna, skončí chybou s jej menom.
import http from 'http'; import {readFileSync, existsSync} from 'fs'; import path from 'path'; import puppeteer from 'puppeteer-core';
const KOREN = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const TYP = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml'};
const OCHRANA = /<meta http-equiv="Content-Security-Policy"[^>]*>/.exec(readFileSync(path.join(KOREN, 'index.html'), 'utf8'))[0];      // tá istá ochrana stránky ako v appke: čo by na webe nešlo, nejde ani v skúške
const STRANA = '<!doctype html><html lang="sk"><meta charset="utf-8">' + OCHRANA + '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><link rel="stylesheet" href="/vendor/fonts/fonts.css"><link rel="stylesheet" href="/app/spolocne/styl.css"><div id="appka"></div></html>';
const ULOZISKO = 'export const otvor = async () => ({projekt: window.__projekt, subor: {name: window.__projekt.cislo + ".lns"}}); export const uloz = async () => "ok"; export const povolUkladanie = async () => true; export const vytvor = null, importuj = null;';
// časti obrazovky sú vnútri zakazka.js – skúšobňa si ich odloží na window.__P
// výsledky z pamäte (model/pamat.js) sú spoločné – v skúšobni sú zmrazené, aby spadol každý, kto by ich menil
const zmrazeny = t => { const n = t.replace('r = spocitaj()', 'r = zmraz(spocitaj())'); if (n === t) throw new Error('skúšobňa: pamat.js sa zmenil'); return n + '\nfunction zmraz(o) { if (!o || typeof o !== "object" || Object.isFrozen(o)) return o; Object.freeze(o); (o instanceof Map ? [...o.values()] : Object.values(o)).forEach(zmraz); return o; }\n'; };
const pristupny = t => { const n = t.replace('P = {S, Z, m3, K,', 'P = window.__P = {SC, S, Z, m3, K,'); if (n === t) throw new Error('skúšobňa: zakazka.js sa zmenila'); return n; };

// nahrady {adresa: text | (obsah súboru) → text} dá stránke namiesto súboru niečo iné; pred = čo sa v nej spustí skôr než jej vlastný kód
export async function stranka({adresa = '/', nahrady = {}, sirka = 1400, vyska = 860, pred = null, tablet = false} = {}) {
  const web = http.createServer((q, s) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
    if (u === '/favicon.ico') { s.writeHead(204); return s.end(); }
    const f = path.join(KOREN, u), N = nahrady[u]; if (typeof N !== 'string' && (!f.startsWith(KOREN) || !existsSync(f))) { s.writeHead(404); return s.end(); }
    s.writeHead(200, {'Content-Type': TYP[path.extname(u)] || 'application/octet-stream'}); s.end(typeof N === 'string' ? N : N ? N(readFileSync(f, 'utf8')) : readFileSync(f)); });
  await new Promise(ok => web.listen(0, '127.0.0.1', ok));
  const br = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], headless: true});
  const p = await br.newPage(), chyby = [], ziadosti = []; await p.setViewport({width: sirka, height: vyska, ...(tablet ? {deviceScaleFactor: 2, hasTouch: true, isMobile: true} : {})}); p.on('request', q => ziadosti.push(q.url())); p.on('pageerror', e => chyby.push(String(e.stack || e).split('\n').slice(0, 5).map(r => r.replace(/https?:\/\/[^/]+/, '').trim()).join(' ← '))); p.on('console', m => { const u = m.location().url || ''; if (m.type() === 'error' && !(/^Failed to load resource: net::/.test(m.text()) && /^https:/.test(u))) chyby.push(m.text()); });      // náš server v skúšobni nie je – márna otázka naň nie je chyba stránky
  const pockaj = ms => new Promise(r => setTimeout(r, ms)), zavri = async () => { await br.close(); web.close(); };
  await p.evaluateOnNewDocument(() => { const povodna = console.error; console.error = (...a) => povodna.call(console, ...a, ' ← ' + String(new Error().stack).split('\n').slice(2, 8).map(r => r.replace(/https?:\/\/[^/]+/, '').trim()).join(' ← ')); });      // pri chybe v konzole aj miesto, odkiaľ prišla
  if (pred) await p.evaluateOnNewDocument(pred);
  await p.goto(`http://127.0.0.1:${web.address().port}${adresa}`);
  return {p, chyby, ziadosti, pockaj, zavri};
}

// report: stĺpec Vložiť na pravom okraji a v ňom položka k ('podorys' | 'prvok' | 'd3' | 'detail' | 'tabulka'); výber, čo presne, sa otvorí vedľa neho
export async function vlozit(p, k) { await p.waitForSelector('.vk-papier'); await p.click(`[data-vloz=${k}]`); }
// report: ľavý panel späť až na zoznam výkresov (karta vybratého prvku → karta výkresu → zoznam)
export async function naListy(p) { while (await p.$('[data-na-listy]')) { await p.click('[data-na-listy]'); await new Promise(r => setTimeout(r, 60)); } }

// bohato = plný vzhľad 3D aj bez grafickej karty (pomalé – len na snímky)
export async function skusobna({model = {}, sirka = 1400, vyska = 860, pohlad = '2d', cislo = 'SKUSKA', bohato = false, panel = true, tablet = false} = {}) {
  const {p, chyby, pockaj, zavri} = await stranka({sirka, vyska, tablet, pred: `globalThis.__bohato = ${bohato}; if (${panel} && !localStorage.getItem('lns_skratky')) localStorage.setItem('lns_skratky', '{"panel":{"nastroj":true}}');`, nahrady: {'/index.html': STRANA, '/app/projekt/ulozisko.js': ULOZISKO, '/app/zakazka/zakazka.js': pristupny, '/app/model/pamat.js': zmrazeny}});
  await p.evaluate(async (m, cislo, pohlad) => { sessionStorage.setItem('lns_pohlad', pohlad); const {novyProjekt, doplnModel} = await import('/app/projekt/model.js'), {zakazka} = await import('/app/zakazka/zakazka.js');
    const x = novyProjekt({cislo, nazov: 'Skúška'}); Object.assign(x.model, m); window.__projekt = doplnModel(x); zakazka(document.getElementById('appka'), {cislo, spravca: false, caka: 0, naOdhlasenie() {}}); }, model, cislo, pohlad).catch(async e => { await zavri(); throw e; });
  await p.waitForFunction(() => window.__P && window.__P.prvok, {timeout: 15000}); await pockaj(300);
  const px = ([x, y], z = 0) => p.evaluate((x, y, z) => { const V = window.__P.m3.obal().min.clone().set(x / 1000, y / 1000, z / 1000), [a, b] = window.__P.SC.naObrazovku(V), r = document.querySelector('.zp').getBoundingClientRect(); return [r.left + a, r.top + b]; }, x, y, z);
  const S = {p, chyby, px, pockaj, zavri, model: () => p.evaluate(() => window.__P.S.p.model), nastroj: k => p.evaluate(k => window.__P.K.nastroj(k), k), vyber: ids => p.evaluate(i => window.__P.K.vyber(i), ids), vybrane: () => p.evaluate(() => window.__P.K.vybrane()),
    async pohyb(b, z) { const q = await px(b, z), lista = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.closest('.panel,.pas,.podklad,.spodna,.listy,.kruh,.stlpec,.vytah,.kraj,.pohlady')?.className : 'mimo okna'; }, q); if (lista) throw new Error(`skúšobňa: bod ${b} je pod lištou (${lista}) – pred ním ukaz()`); await p.mouse.move(...q); await pockaj(40); }, async klik(b, z, volby) { await S.pohyb(b, z); await p.mouse.click(...await px(b, z), volby); await pockaj(60); },
    // lišta nástroja: materiál zo zoznamu, druh podľa kľúča, rozmer z kolieska v kruhu s obrázkom (číslo, ktoré je v ponuke)
    async material(n) { await p.click('.vol-vyber'); await p.evaluate(n => [...document.querySelectorAll('.zoz [role=option]')].find(e => e.textContent === n).click(), n); await pockaj(80); }, async druh(k) { await p.click(`.vol-sada:not([aria-hidden]) [data-druh-volby="${k}"]`); await pockaj(80); },
    async rozmer(n) { await p.evaluate(n => { const e = [...document.querySelectorAll('.kol span')].find(q => q.textContent === n), r = e.getBoundingClientRect(), o = {bubbles: true, pointerId: 1, clientX: r.left + r.width / 2, clientY: r.top + 10}, k = e.closest('.kol'); k.setPointerCapture = () => {}; k.dispatchEvent(new PointerEvent('pointerdown', o)); k.dispatchEvent(new PointerEvent('pointerup', o)); }, n); await pockaj(80); },
    // čo píše pravý panel a čo úpravy v spodnej lište; sucast(názov) otvorí kartu súčasti prvku (Pomúrnica, Veniec…)
    panel: () => p.$eval('.panel.vpravo', e => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => ''), dole: () => p.$$eval('.rp.up', L => L.map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ')), async sucast(n) { await p.click(`[data-sucast="${n}"]`); await pockaj(100); },
    // tlačidlo alebo pole úprav v spodnej lište; čo sa do nej nezmestí, je pod ···
    async uprava(q) { if (!await p.evaluate(q => [...document.querySelectorAll('.rp.up ' + q)].some(e => e.getClientRects().length), q)) { await p.click('[data-dalsie-upravy]'); await pockaj(60); } await p.evaluate(q => [...document.querySelectorAll(`.rp.up ${q}, .up-okno ${q}`)].find(e => e.getClientRects().length).click(), q); await pockaj(100); },
    klaves: k => p.keyboard.press(k), pis: t => p.keyboard.type(t), async pohlad(k) { await p.click(`button[title^="${k.toUpperCase()} –"]`); await pockaj(500); },
    async pohladSteny(id) {
      await S.vyber([id]); await pockaj(150); await p.click('[data-pohlad-steny]'); await pockaj(450);
      // miesto na obrazovke podľa nakresleného dolného prahu (body mnohouholníka sú v poradí obrysu kusa)
      const px = (s, z) => p.evaluate(async (id, s, z) => { const {drevaModelu} = await import('/app/model/dreva.js'), m = window.__P.S.p.model, x = drevaModelu(m.prvky, m.typy, m.podlazia).find(q => q.p.id === id), d = x.dreva.find(q => q.meno === 'prah'), {B} = d, P = document.querySelector(`.rz-prut[data-kus="${d.kluc}"]`).getAttribute('points').split(' ').map(t => t.split(',').map(Number)), r = document.querySelector('.rz-obr').getBoundingClientRect(), k = i => { const j = B.findIndex(b => b[i] !== B[0][i]); return (P[j][i] - P[0][i]) / (B[j][i] - B[0][i]); }; return [r.left + P[0][0] + (s - B[0][0]) * k(0), r.top + P[0][1] + (z + x.tvar.z0 - B[0][1]) * k(1)]; }, id, s, z), hyb = async (s, z) => { const q = await px(s, z); await p.mouse.move(q[0] - 3, q[1]); await p.mouse.move(...q); await pockaj(60); return q; }, klik = async (s, z, o) => { await p.mouse.click(...await hyb(s, z), o); await pockaj(140); };
      return {px, pohyb: hyb, klik, async nastroj(k) { await p.click(`[data-rez-nastroj=${k}]`); await pockaj(80); }, text: () => p.$eval('.rz-bok', e => e.textContent), udaje: () => p.$eval('.rz-info', e => e.textContent)};
    },
    async cely() { await p.click('[data-okraj=cely]'); await pockaj(600); },
    async ukaz([x0, y0], [x1, y1], z = 0) { await p.evaluate((x0, y0, x1, y1, z) => { const {SC, m3} = window.__P, B = m3.obal().clone(), k = innerWidth / Math.max(300, innerWidth - 700); B.min.set(x0 / 1000, y0 / 1000, z / 1000); B.max.set((x0 + (x1 - x0) * k) / 1000, y1 / 1000, z / 1000); SC.domov(B); }, x0, y0, x1, y1, z); await pockaj(200); }, async snimka(cesta) { await p.screenshot({path: cesta}); return cesta; }};
  return S;
}
