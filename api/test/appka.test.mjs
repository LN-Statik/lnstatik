// Skúška celej appky v prehliadači (Chrome) proti lokálnemu serveru: prihlásenie, overovacia appka, záložné kódy, zmena hesla,
// projekty, nové zariadenie → čakanie → schválenie v nastaveniach → prihlásenie. Snímky do /tmp/appka-*.png.
import http from 'http'; import {readFileSync, existsSync} from 'fs'; import path from 'path'; import puppeteer from 'puppeteer-core';
import {kodPre, krokTeraz} from '../src/jadro/totp.js';
import {spustiServer, API, HESLO0, HESLO1} from './server.mjs';
const KOREN = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const TYP = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml'};
// statický server ako GitHub Pages; v CSP len vymení adresu servera na lokálny
const web = http.createServer((q, s) => { let f = path.join(KOREN, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(KOREN) || !existsSync(f)) { s.writeHead(404); return s.end(); }
  let b = readFileSync(f); if (f.endsWith('index.html')) b = b.toString().replace('https://lnstatik-jadro.lnstatika.workers.dev', API); s.writeHead(200, {'Content-Type': TYP[path.extname(f)] || 'application/octet-stream'}); s.end(b); }).listen(8788);
const stop = await spustiServer();
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const br = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], headless: true});
const W = ms => new Promise(r => setTimeout(r, ms)), caka30 = async () => { const k = krokTeraz(); while (krokTeraz() === k) await W(500); };
async function karta(ctx) { const p = await ctx.newPage(); await p.setViewport({width: 1280, height: 800}); const E = []; p.on('pageerror', e => E.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/status of (401|403)/.test(m.text())) E.push(m.text()); });      /* 401/403 = očakávané odpovede pri zlom hesle */ p.on('dialog', d => { E.push('DIALÓG ' + d.message()); d.dismiss(); }); p.U = []; p.on('request', q => p.U.push(q.url()));
  await p.evaluateOnNewDocument(a => sessionStorage.setItem('lns_test_api', a), API); await p.goto('http://localhost:8788/'); await p.waitForSelector('input[name=meno]');      /* skúšobný server ešte pred štartom appky */ p.E = E; return p; }
const pis = async (p, n, t) => { await p.click(`input[name=${n}]`, {clickCount: 3}); await p.type(`input[name=${n}]`, t); };
// úchopy na plátne (r = [x, y, šírka, výška]): tmavý stred v modrom krúžku, mimo panelov → zoznam bodov [x, y] v r
const uchopyNaPlatne = async (A, r, prah = 150) => { const b64 = await A.screenshot({clip: {x: r[0], y: r[1], width: r[2], height: r[3]}, encoding: 'base64'});
        return A.evaluate(async (b, prah) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = new OffscreenCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, i.width, i.height).data, B = [];
          for (let y = 1; y < i.height - 1; y++) for (let x = 1; x < i.width - 1; x++) { const k = (y * i.width + x) * 4; const jas = j => d[j] + d[j + 1] + d[j + 2], tmavy = j => jas(j) < 150, modry = j => jas(j) > jas(k) + prah;      // úchop = tmavý stred v svetlejšom krúžku (r = 3 px)
            if (x > 3 && y > 3 && x < i.width - 4 && y < i.height - 4 && tmavy(k) && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => [2, 3].some(r => modry(((y + b * r) * i.width + x + a * r) * 4)))) B.push([x, y]); }
          return B; }, b64, prah).then(B => A.evaluate((B, x0, y0) => B.filter(([x, y]) => !document.elementFromPoint(x0 + x, y0 + y)?.closest('.rp, .lp, .zl, .zd')), B, r[0], r[1])); };      // len na plátne (nie text panelov)
const nadpis = p => p.$eval('h1', e => e.textContent).catch(() => '');
const cakajNadpis = async (p, t) => { for (let i = 0; i < 40; i++) { if (await nadpis(p) === t) return true; await W(250); } return false; };
const snimka = (p, n) => p.screenshot({path: `/tmp/appka-${n}.png`});
try {
  const A = await karta(await br.createBrowserContext());
  const pomocka = async (k, o) => { await A.click('[data-pomocky]'); await A.click(`.zd-vysk [data-pomocka=${k}], .zd-vysk [data-pohlad=${k}]`, o); if (await A.$eval('.zd-vysk', e => !e.hidden)) await A.click('[data-pomocky]'); };      // pomôcka vo vyskakovacej lište
  await snimka(A, '1-prihlasenie');
  chk('automaticky vyplnené heslo bez bieleho pozadia', await A.evaluate(() => [...document.styleSheets].some(z => { try { return [...z.cssRules].some(r => /autofill/.test(r.selectorText || '') && /#08080A|rgb\(8, 8, 10\)/i.test(r.cssText)); } catch (e) { return false; } })));
  await pis(A, 'meno', 'l.nagy'); await pis(A, 'heslo', 'zle'); await A.click('button[type=submit]'); await W(800);
  chk('zlé heslo hlási chybu', /Nesprávne/.test(await A.$eval('.pr-chyba', e => e.textContent)));
  await pis(A, 'heslo', HESLO0); await A.click('button[type=submit]');
  chk('prvé prihlásenie → overovacia appka', await cakajNadpis(A, 'Overovacia appka')); await snimka(A, '2-totp');
  const T = (await A.$eval('.pr-tajne', e => e.textContent)).replace(/\s/g, ''); chk('QR kód', !!(await A.$('.pr-qr svg path')));
  { const k = await kodPre(T, krokTeraz()); await pis(A, 'kod', k.slice(0, 3) + ' ' + k.slice(3)); chk('kód s medzerou → 6 číslic', await A.$eval('input[name=kod]', i => i.value) === k); } await A.click('button[type=submit]');
  chk('záložné kódy', await cakajNadpis(A, 'Záložné kódy')); const ZAL = await A.$$eval('.pr-kody li', L => L.map(x => x.textContent)); chk('10 kódov', ZAL.length === 10); await snimka(A, '3-zalozne');
  chk('pokračovať až po potvrdení', await A.$eval('.pr-ok', b => b.disabled)); await A.click('.pr-rm input'); await A.click('.pr-ok');
  chk('nútená zmena hesla', await cakajNadpis(A, 'Nové heslo'));
  await pis(A, 'stare', HESLO0); await pis(A, 'nove', HESLO1); await pis(A, 'nove2', HESLO1 + 'x'); await A.click('button[type=submit]'); await W(300);
  chk('heslá sa nezhodujú', /nezhodujú/.test(await A.$eval('.pr-chyba', e => e.textContent)));
  await pis(A, 'nove2', HESLO1); await A.click('button[type=submit]');
  chk('po prihlásení obrazovka načítavania', !!(await A.waitForSelector('.nc .nc-pas', {timeout: 3000}).catch(() => null))); await snimka(A, '3b-nacitavanie');
  { const v = () => A.$eval('.nc-pas', e => e.style.transform).catch(() => 'x'), a = await v(); await W(150); const b = await v(); chk('pás načítavania sa stále hýbe', a !== b, a + ' / ' + b); }
  chk('3D knižnica sa pred prihlásením nesťahuje', !A.U.slice(0, A.U.findIndex(u => u.includes('/jadro/ja'))).some(u => u.includes('three.module')));
  chk('po prihlásení rovno pracovné prostredie so Správcom projektu', !!(await A.waitForSelector('.zpn-spravca', {timeout: 12000}).catch(() => null)) && !!(await A.$('.zp canvas')));
  chk('Správca bez projektu sa nedá zavrieť (bez ×, Esc nič)', !(await A.$('.zpn-spravca button.zpn-x')) && (await A.keyboard.press('Escape'), await W(200), !!(await A.$('.zpn-spravca'))));
  const neprekryva = () => A.evaluate(() => { const l = document.querySelector('.zl-taby').getBoundingClientRect(), p = document.querySelector('.zl-stred').getBoundingClientRect(); return l.right + 8 <= p.left; });
  chk('bez projektu sa kresliť nedá, pri čísle len ikona Správcu', await A.$eval('[data-nastroj~=stena]', b => b.disabled) && !(await A.$('.zl-zk span')));
  chk('lišta: ľavá časť neprekrýva panely (bez projektu)', await neprekryva());
  chk('verzia programu v Správcovi', /verzia \d{4}\.\d\d\.\d\d-\d+/.test(await A.$eval('.sp-verzia', e => e.textContent)));
  chk('karty Správcu (správca vidí aj Licencie)', (await A.$$eval('[data-karta-sp]', B => B.map(b => b.textContent).join(','))) === 'Projekt,Otvoriť,Import,Umiestnenia,Licencie'); await snimka(A, '4-spravca');
  chk('bežný používateľ: karta Licencie sa vôbec nevytvorí', await A.evaluate(async () => { const {spravca} = await import('/app/zakazka/spravca.js'), d = document.createElement('div'); document.body.append(d);
    const P = spravca(d, {projekt: null, jeSpravca: false, naZavri() {}}), ok = !/Licencie/.test(d.textContent) && !d.querySelector('[data-karta-sp=licencie]'); P.zavri(); d.remove(); return ok; }));
  await W(500);
  chk('bez priečinka výzva na výber', /Vyber priečinok/.test(await A.$eval('.zk-nn', e => e.textContent)));
  await A.evaluate(() => {      // priečinok v pamäti (čítanie aj zápis ako v prehliadači); 26ZK003 má poškodený súbor projektu
    const nenajdene = () => new DOMException('nie je', 'NotFoundError');
    const subor = (name, data = new Uint8Array()) => { const f = {kind: 'file', name, data, queryPermission: async () => window.__povolenie || 'granted', requestPermission: async () => { window.__povolenie = 'granted'; return 'granted'; }, async getFile() { return new Blob([f.data]); }, async createWritable() { const k = []; return {write: async b => { k.push(b); }, close: async () => { f.data = new Uint8Array(await new Blob(k).arrayBuffer()); }, abort: async () => {}}; }}; return f; };
    const d = (name, deti = []) => { const m = new Map(deti.map(c => [c.name, c])); return {kind: 'directory', name, async *entries() { for (const x of [...m]) yield x; }, queryPermission: async () => 'granted', requestPermission: async () => 'granted',
      async getDirectoryHandle(n, o = {}) { let c = m.get(n); if (c && c.kind === 'directory') return c; if (c || !o.create) throw nenajdene(); c = d(n); m.set(n, c); return c; },
      async getFileHandle(n, o = {}) { let c = m.get(n); if (c && c.kind === 'file') return c; if (c || !o.create) throw nenajdene(); c = subor(n); m.set(n, c); return c; }}; };
    const zly = new Uint8Array(60); zly.set([0x4C, 0x4E, 0x53, 0x1A, 1]);
    const koren = d('Projekty', [d('26ZK001 Skúšobný projekt'), d('26ZK002 <img src=x onerror=alert(1)>'), d('2025', [d('25ZK010 Starší projekt')]), d('26ZK157_RD_Skusobny_dom'), d('26ZK003 Poškodený', [subor('26ZK003.lns', zly)]), d('Ostatné')]);
    const lnsKoren = d('Moje LNS');
    window.__diag = d('Diagnostika');
    window.showDirectoryPicker = async o => o && o.id === 'lnstatik-lns' ? lnsKoren : o && o.id === 'lnstatik-diag' ? window.__diag : koren; });
  await A.$eval('[data-karta-sp=umiestnenia]', b => b.click()); await A.click('.zk-umr button'); await W(800); await A.$eval('[data-karta-sp=otvorit]', b => b.click()); await W(300); await snimka(A, '4-projekty');
  chk('lupa je vnútri vyhľadávacieho poľa', await A.evaluate(() => { const i = document.querySelector('.zk-hladaj input').getBoundingClientRect(), k = document.querySelector('.zk-hladaj .ik').getBoundingClientRect(), y = k.top + k.height / 2; return y > i.top && y < i.bottom && k.left > i.left; }));
  chk('Otvoriť: len projekty .lns', (await A.$$('.zk-r')).length === 1 && /26ZK003/.test(await A.$eval('.zk-r', e => e.textContent)));
  await A.$eval('[data-karta-sp=import]', b => b.click()); await W(200);
  chk('Import: zákazky bez .lns (aj z ročného podpriečinka)', (await A.$$('.zk-r')).length === 4 && (await A.$$eval('.zk-r', R => R.map(r => r.textContent).join('|'))).includes('26ZK157RD Skusobny dom'), String((await A.$$('.zk-r')).length));
  chk('doplnené zo servera (klient)', (await A.$$eval('.zk-r', R => R.map(r => r.textContent).join('|'))).includes('Klient s.r.o.'));
  await A.$eval('[data-karta-sp=umiestnenia]', b => b.click()); chk('umiestnenie ukazuje priečinok', (await A.$eval('.zk-umt small', e => e.textContent)) === 'Projekty');
  chk('diagnostika: predvolene vypnutá', /vypnutá/.test(await A.$eval('[data-umiestnenie=diag]', e => e.textContent)));
  await A.$eval('[data-umiestnenie=diag] button', b => b.click()); await W(400); await snimka(A, '4e-diagnostika'); chk('diagnostika: zapnutá do priečinka', /Diagnostika · posledných 200 krokov/.test(await A.$eval('[data-umiestnenie=diag]', e => e.textContent)) && !/null/.test(await A.$eval('[data-umiestnenie=diag]', e => e.textContent)), await A.$eval('[data-umiestnenie=diag]', e => e.textContent)); await A.$eval('[data-karta-sp=import]', b => b.click()); await W(200);
  chk('text z dát sa nespustí (len text)', !(await A.$('.zk-r img')));
  await snimka(A, '4d-import'); await A.type('.zk-hladaj input', 'nitra'); await W(200); chk('hľadanie', (await A.$$('.zk-r')).length === 1);
  chk('koliesko pre správcu', !!(await A.$('a[href="#/nastavenia"]')));
  // zákazka: horná lišta, 2D / 3D, späť na zákazky
  await A.evaluate(() => { const i = document.querySelector('.zk-hladaj input'); i.value = ''; i.dispatchEvent(new Event('input')); }); await W(200);
  // nový projekt: priečinok „číslo názov“ + súbor .lns, otvorí sa; rovnaké číslo sa odmietne; poškodený súbor = veta, nie pád
  await A.click('[data-import="26ZK157"]'); await A.waitForFunction(() => /26ZK157/.test(document.querySelector('.zl-zk').textContent) && !document.querySelector('.zpn-spravca'), {timeout: 8000}).catch(() => null); await W(800);
  chk('Import: vytvoril .lns v priečinku zákazky a otvoril ho', (await A.$eval('.zl-zk', e => e.title)).includes('26ZK157 · RD Skusobny dom') && await A.evaluate(async () => { const k = await window.showDirectoryPicker(), d = await k.getDirectoryHandle('26ZK157_RD_Skusobny_dom'), f = await (await d.getFileHandle('26ZK157.lns')).getFile(); const p = await (await import('/app/projekt/subor.js')).rozbal(await f.arrayBuffer()); return p.zdroj === 'import' && p.cislo === '26ZK157'; }));
  await A.click('.zl-zk'); await A.waitForSelector('.zpn-spravca');
  // Správca sa po otvorení prekreslí (zoznam) – klik v jednom kroku
  await A.$eval('[data-karta-sp=projekt]', b => b.click()); await W(200);
  chk('Projekt pri otvorenom projekte: len údaje a tlačidlo Nový projekt (bez formulára)', !(await A.$('.sp input[name=cislo]')) && !!(await A.$('[data-novy]')));
  await A.click('[data-novy]'); await A.waitForSelector('.sp input[name=cislo]'); await snimka(A, '4b-novy-projekt');
  await A.type('.sp input[name=cislo]', '26zk001'); await A.click('.sp-akcie .tl-hl'); await W(300);
  chk('nový projekt: rovnaké číslo sa odmietne', /už existuje/.test(await A.$eval('.sp-akcie .pr-chyba', e => e.textContent)));
  await A.$eval('.sp input[name=cislo]', e => { e.value = ''; }); await A.type('.sp input[name=cislo]', '26ZK168'); await A.type('.sp input[name=nazov-novy]', 'Dom: skúška/1'); await A.type('.sp input[name=klient-novy]', 'Klient');
  await A.click('.sp-akcie .tl-hl'); await A.waitForFunction(() => /26ZK168/.test(document.querySelector('.zl-zk').textContent) && !document.querySelector('.zpn-spravca'), {timeout: 8000}); await W(1500);
  chk('nový projekt sa otvoril zo súboru, Správca sa zavrel', (await A.$eval('.zl-zk', e => e.title)).includes('26ZK168 · Dom: skúška/1'), await A.$eval('.zl-zk', e => e.title));
  chk('súbor a priečinok na disku', await A.evaluate(async () => { const k = await window.showDirectoryPicker(), d = await k.getDirectoryHandle('26ZK168 Dom skúška 1'), f = await (await d.getFileHandle('26ZK168.lns')).getFile(), b = new Uint8Array(await f.arrayBuffer()); return b[0] === 0x4C && b[3] === 0x1A && !new TextDecoder('latin1').decode(b).includes('Dom'); }));
  { // kreslenie v novom projekte: steny 10 × 6 m (orto + napísané dĺžky), strecha po rohoch (prichytenie), výber, úprava, zmazanie, späť, uloženie
    const subor = () => A.evaluate(async () => { const k = await window.showDirectoryPicker(), d = await k.getDirectoryHandle('26ZK168 Dom skúška 1'), f = await (await d.getFileHandle('26ZK168.lns')).getFile();
      return (await import('/app/projekt/subor.js')).rozbal(await f.arrayBuffer()); }), suborKde = async fn => { let p = null; for (let i = 0; i < 15 && !(p && fn(p)); i++) { if (i) await W(200); p = await subor(); } return p; };      // zápis na disk môže na vyťaženom počítači meškať
    const R = await A.$eval('.zp', e => { const b = e.getBoundingClientRect(); return {x: b.left + b.width / 2, y: b.top + b.height / 2}; });
    await A.click('.zl-seg button'); await W(300);      // 2D: stred plochy = počiatok
    // v lište sú len nástroje otvorenej úrovne – hociktorý sa zapne napísaním mena do príkazového poľa
    const nastrojK = async k => { const n = await A.evaluate(async x => (await import('/app/zakazka/nastroje.js')).vsetkyNastroje().find(n => n.k === x).n, k); await A.click('[data-prikaz]'); await A.keyboard.type(n); await W(60); await A.click('[data-prikaz-n=' + k + ']'); await W(150); };
    await A.click('[data-rezim-l=stavba]'); await W(100);
    chk('dolná lišta: nástroje podlažia v poradí, ako sa stavia, ikona pri každom', await A.evaluate(() => { const B = [...document.querySelectorAll('.zd-nas [data-miesto]')]; return B.map(b => b.dataset.miesto + (b.disabled ? '-' : '')).join() === 'stena,stlp,strop,okno,dvere,otvorStropu,preklad,nosnik,veniec,komin,oplast' && B.every(b => b.querySelector('svg')) && document.querySelectorAll('.zd-nas .zd-sk').length === 3; }));
    chk('dolná lišta: nástroje zapnuté v projekte', await A.$eval('[data-nastroj~=stena]', b => !b.disabled));
    { const poloha = () => A.$$eval('.zd-panel, .zd-g', O => O.map(e => Math.round(e.getBoundingClientRect().left)).join()), pred = await poloha();
      await A.click('.lp-hore .lp-hl'); await W(200); const zbal = await poloha(); await A.click('.lp-hore .lp-hl'); await W(200);
      chk('dolná lišta sa nepohne pri skrytí ľavého panela', zbal === pred && (await poloha()) === pred, pred + ' / ' + zbal); }
    const otvorLavy = async () => { if (await A.$eval('.lp-vys', e => e.hidden)) { await A.click('.lp-hore .lp-hl'); await W(200); } };
    const kartaLavy = async k => { await otvorLavy(); if (await A.$eval('.lp-karty', e => e.hidden)) { await A.click('.lp-hore .lp-hl'); await A.click('.lp-hore .lp-hl'); await W(150); } await A.click('[data-karta=' + k + ']'); await W(150); };
    await otvorLavy(); chk('ľavá lišta: karta sa vysunie (Prvky · Podlažia · Hladiny)', (await A.$$eval('.lp-karty button', B => B.map(b => b.textContent).join())) === 'Prvky,Podlažia,Hladiny' && !(await A.$eval('.lp-vys', e => e.hidden)) && (await A.$eval('.lp', e => Math.round(e.getBoundingClientRect().width))) === 44);
    await snimka(A, 'k0-lista'); await A.click('.lp-cip[data-podlazie=p1]', {clickCount: 2}); await W(200); chk('dvojklik na čip = úprava podlažia (1.NP)', /1\.NP/.test(await A.$eval('.lp-telo', e => e.textContent)) && !!(await A.$('.lp-karty [data-karta=podlazia].on')) && !!(await A.$('.lp-telo .lp-uprava')));
    await A.mouse.click(R.x + 200, R.y + 200); await A.keyboard.press('Escape'); await W(200); chk('karta ostáva otvorená pri kliku do plochy aj Esc', !(await A.$eval('.lp-vys', e => e.hidden))); await A.click('.lp-hore .lp-hl'); await W(200); chk('kartu zatvorí jej ikona', await A.$eval('.lp-vys', e => e.hidden));
    await A.evaluate(() => { window.__povolenie = 'prompt'; });
    await nastrojK('stena'); await pomocka('orto'); chk('pravý panel pri nástroji Stena', /Hrúbka/.test(await A.$eval('.rp', e => e.textContent)), await A.evaluate(() => [...document.querySelectorAll('[data-nastroj]')].map(b => b.dataset.nastroj + (b.classList.contains('on') ? '*' : '')).join() + ' rp=' + document.querySelectorAll('.rp').length));
    const klik = async (x, y) => { await A.mouse.move(x, y); await W(60); await A.mouse.down(); await A.mouse.up(); await W(120); };
    const napis = async (t, x, y) => { await A.mouse.move(x, y); await W(60); await A.keyboard.type(t); await A.keyboard.press('Enter'); await W(150); };
    { // kurzor späť na predošlom bode reťaze (len chytá vodiacu čiaru): hotové steny ostanú, nová sa nepridá ani klikom
      await klik(R.x - 100, R.y + 100); await klik(R.x + 100, R.y + 100); await klik(R.x + 100, R.y - 60); await A.mouse.move(R.x + 100, R.y + 100, {steps: 5}); await W(200); await snimka(A, 'k1a-spat-po-retazi'); await klik(R.x + 100, R.y + 100); await A.mouse.move(R.x + 100, R.y - 60); await W(100);
      await A.keyboard.press('Escape'); await W(200); const bz = 'button[aria-label^="späť"], button[title^="späť"]', spat = async () => { await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(200); }; await spat(); const po1 = await A.$eval(bz, e => e.disabled); await spat(); const po2 = await A.$eval(bz, e => e.disabled); chk('stena: návrat na bod reťaze nepridá ďalšiu stenu (práve dva kroky späť)', !po1 && po2, [po1, po2].join()); }
    await klik(R.x, R.y); await napis('6000', R.x + 200, R.y + 3); await napis('4000', R.x + 300, R.y - 200); await napis('6000', R.x + 50, R.y - 200);
    await klik(R.x, R.y);      // klik na prvý bod (prichytenie) uzavrie
    await snimka(A, 'k1-steny-2d');
    chk('výzva na povolenie ukladania', !!(await A.waitForSelector('.zp-chyba .tl', {timeout: 3000}).catch(() => null)));
    await A.click('.zp-chyba .tl'); await W(800);
    let p = await subor(), W4 = p.model.prvky.filter(x => x.typ === 'stena');
    chk('4 steny uložené v súbore', W4.length === 4, JSON.stringify(p.model.prvky.map(x => [x.a, x.b])));
    chk('rozmery 6 × 4 m (orto + číslo)', JSON.stringify(W4.map(w => w.b)) === JSON.stringify([[6000, 0], [6000, 4000], [0, 4000], [0, 0]]), JSON.stringify(W4.map(w => w.b)));
    chk('podlažie, hladina a predvolené hodnoty', W4.every(w => w.pd === 'p1' && w.hl === 'h1' && w.t === 300 && w.v === 2800 && w.pom && w.pom.s === 145 && w.pom.v === 45));      // pomúrnica pre väzníky 145 × 45
    // strecha: rohy stien (prichytenie), klik na prvý bod = hotovo
    const mpp = await A.$eval('.zp', e => 30 * 2 * Math.tan(17.5 * Math.PI / 180) / e.getBoundingClientRect().height * 1000), px = (x, y) => [R.x + x / mpp, R.y - y / mpp];      // 2D po prepnutí z 3D: mierka z 3D pohľadu (vzdialenosť 30 m, FOV 35°)
    await nastrojK('strecha'); await pomocka('orto');
    for (const [x, y] of [[0, 0], [6000, 0], [6000, 4000], [0, 4000], [0, 0]]) await klik(...px(x, y));
    await W(300); chk('strecha: pás pri kurzore – sklon, presah, odkvap (SP: 120 = dolný pás, od vrchu pomúrnice)', await A.$$eval('.zp-pas input', L => L.map(i => i.value).join()) === '35,500,120' && /pomúrnicou/.test(await A.$eval('.zp-pas', e => e.textContent)), await A.$$eval('.zp-pas input', L => L.map(i => i.value).join()).catch(() => 'nie je')); await snimka(A, 'k4a-strecha-pas');
    await A.keyboard.press('Tab'); await A.keyboard.press('Tab'); await A.keyboard.type('200'); await A.keyboard.press('Tab'); chk('strecha: výška odkvapu sa zadá číslom, panel ukazuje to isté', await A.$eval('.rp input[aria-label="Odkvap nad pomúrnicou"]', e => e.value) === '200'); await A.click('.rp [data-uloz=sp]'); await W(200); await A.keyboard.press('Enter');
    await W(700); p = await subor(); const S1 = p.model.prvky.find(x => x.typ === 'strecha');
    chk('strecha: 4 body, proti smeru hodín, sklon 35°, presah 500', S1 && S1.body.length === 4 && S1.hrany.every(h => h.d === 'sklon' && h.u === 35) && S1.presah === 500 && S1.uloz === 'sp' && S1.dz === 515, JSON.stringify(S1));
    { // strecha: úchopy rohov a hrán (2D), posun hrany číslom, pridanie bodu, zlúčenie rohov, tvar L
      const R1 = async () => (await subor()).model.prvky.find(x => x.typ === 'strecha'), zpat = async () => { await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(600); };
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 2000)); await W(300);
      chk('strecha: klik do strechy ju vyberie', /Strecha R1/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')));
      // plocha strechy: ďalší klik na vybratú strechu vyberie plochu; polvalba; zmazanie plochy = štít
      await klik(...px(3000, 700)); await W(300); chk('strecha: ďalší klik vyberie plochu', /Plocha strechy R1/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')), await A.$eval('.rp .rp-h', e => e.textContent).catch(() => ''));
      await A.click('.rp [data-druh=polvalba]'); await W(700); chk('plocha: polvalba (s výškou)', (await R1()).hrany[0].d === 'polvalba' && /Výška polvalby/.test(await A.$eval('.rp', e => e.textContent)), JSON.stringify((await R1()).hrany[0]));
      await snimka(A, 'k4c-polvalba');
      await A.keyboard.press('Delete'); await W(700); chk('plocha: Delete = hrana štít, strecha ostane', (await R1()).hrany[0].d === 'stit');
      await zpat(); await zpat(); chk('plocha: späť = valba', (await R1()).hrany.every(x => x.d === 'sklon'));
      await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 2000)); await W(600);
      const rp = await A.$eval('.zp canvas', c => { const b = c.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; });
      await W(400); chk('strecha: úchopy rohov a hrán (4 + 4)', (await uchopyNaPlatne(A, rp)).length >= 8, (await uchopyNaPlatne(A, rp)).length);
      await A.mouse.move(...px(3000, 0)); await A.mouse.down(); await A.mouse.up(); await A.mouse.move(...px(3000, -800), {steps: 4}); await W(200); await snimka(A, 'k4-strecha-hrana');
      await A.keyboard.type('500'); await A.keyboard.press('Enter'); await W(700); let r = await R1();
      chk('strecha: hrana posunutá o 500 (oba jej rohy)', JSON.stringify(r.body[0]) === '[0,-500]' && JSON.stringify(r.body[1]) === '[6000,-500]', JSON.stringify(r.body)); await zpat();
      await A.mouse.move(...px(3000, 0)); await A.mouse.down(); await A.mouse.up(); await A.mouse.move(...px(3000, 6000), {steps: 6}); await W(300); await snimka(A, 'k4e-strecha-neplatna');
      chk('strecha: neplatný obrys pri ťahaní – veta pri kurzore (strecha nezmizne potichu)', /krížiť/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent));
      await A.keyboard.press('Escape'); await W(300);
      chk('panel strechy bez zoznamu hrán (hrany cez plochu)', !(await A.$('.rp [data-pridaj-bod]')) && /Sklon/.test(await A.$eval('.rp', e => e.textContent)));
      { // presahy na ploche: číslo pri každej strane – klik, napísať, Tab ďalšia, Enter; okraj sa dá aj zobrať klikom a položiť; panel ich nemá
        const cisla = () => A.$$eval('.zp-presahy [data-presah]', L => L.map(e => e.textContent || e.value).join()); chk('sklony plôch: decentné čísla na ploche', await A.$$eval('.zp-presahy [data-uhol]', L => L.length === 4 && L.every(e => /^35°$/.test(e.textContent) && getComputedStyle(e).backgroundColor === 'rgba(0, 0, 0, 0)' && parseFloat(getComputedStyle(e).fontSize) <= 11))); await A.click('[data-uhol="0"]'); await A.keyboard.type('40'); await A.keyboard.press('Enter'); await W(700); chk('sklon jednej roviny číslom na ploche', (await R1()).hrany.map(q => q.u).join() === '40,35,35,35', JSON.stringify((await R1()).hrany)); await zpat();
        chk('presahy: čísla pri všetkých stranách, v paneli nie sú', await cisla() === '500,500,500,500' && !(await A.$('.rp svg.rp-schema')), await cisla());
        await A.click('[data-presah="1"]'); await A.keyboard.type('900'); await A.keyboard.press('Tab'); await A.keyboard.type('650'); await A.keyboard.press('Enter'); await W(700); r = await R1();
        chk('strecha: presah strán číslom na ploche (Tab = ďalšia)', r.hrany[1].p === 900 && r.hrany[2].p === 650 && r.presah === 500 && r.hrany[0].p === undefined && await cisla() === '500,900,650,500' && await A.$eval('.rp input[aria-label="Presah všade"]', e => e.value) === '', JSON.stringify(r.hrany)); await snimka(A, 'k4f-presah-stran');
        await klik(...px(3000, -500)); await A.mouse.move(...px(3000, -900), {steps: 4}); await W(150); chk('presah: pri ťahaní je hodnota pri kurzore', /presah/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent)); await A.keyboard.type('750'); await A.keyboard.press('Enter'); await W(700); r = await R1();
        chk('strecha: okraj ťahaný klik – klik, číslo platí presne', r.hrany[0].p === 750, JSON.stringify(r.hrany));
        await A.click('.zl-seg button:nth-child(2)'); await W(700); await snimka(A, 'k4g-presah-3d'); chk('presahy: čísla aj v 3D', await cisla() === '750,900,650,500'); await A.click('[data-presah="3"]'); await A.keyboard.type('400'); await A.keyboard.press('Enter'); await W(700); chk('presah z 3D sa uloží', (await R1()).hrany[3].p === 400); await A.click('.zl-seg button'); await W(700);
        for (let i = 0; i < 4; i++) await zpat(); }
      await klik(...px(3000, 700)); await W(300); await snimka(A, 'k4d-plocha-panel');
      await A.$eval('.rp [data-pridaj-bod="0"]', b => b.click()); await W(700); r = await R1(); chk('strecha: + pri hrane pridá bod do stredu', r.body.length === 5 && JSON.stringify(r.body[1]) === '[3000,0]' && r.hrany.length === 5, JSON.stringify(r.body));
      await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 2000)); await W(300);      // znova celá strecha (úchopy)
      await A.mouse.move(...px(3000, 0)); await A.mouse.down(); await A.mouse.up(); await A.mouse.move(...px(500, 0), {steps: 4}); await A.mouse.move(...px(0, 0), {steps: 2}); await W(200); await A.mouse.click(...px(0, 0)); await W(700);
      r = await R1(); chk('strecha: roh pustený na susedný roh sa zlúči (bod preč)', r.body.length === 4 && r.hrany.length === 4, JSON.stringify(r.body)); await zpat(); await zpat();
      r = await R1(); chk('strecha: späť vráti pôvodný obrys', r.body.length === 4 && JSON.stringify(r.body[0]) === '[0,0]', JSON.stringify(r.body));
      await A.keyboard.press('Escape'); await W(150); await nastrojK('strecha');
      for (const [x, y] of [[0, 0], [6000, 0], [6000, 2000], [3000, 2000], [3000, 4000], [0, 4000], [0, 0]]) await klik(...px(x, y));
      await W(200); await A.keyboard.press('Enter'); await W(700); const L = (await subor()).model.prvky.filter(x => x.typ === 'strecha');
      chk('strecha tvaru L sa nakreslí (6 bodov)', L.length === 2 && L[1].body.length === 6, JSON.stringify(L.map(x => x.body))); await snimka(A, 'k4b-strecha-L');
      await zpat(); await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      { // väzníky (22. 12.): čiara zo steny na stenu + rad číslom, výber, rez dvojklikom, ťahanie uzla, 3D, späť
        const VZ = async () => (await subor()).model.prvky.filter(x => x.typ === 'vaznik'), typ = async () => (await subor()).model.typy, kroky = async n => { for (let i = 0; i < n; i++) await zpat(); };
        await nastrojK('vaznik'); await A.click('[data-prepinac="Rad"]'); await W(100); if (!(await A.$eval('[data-pomocka=orto]', b => b.classList.contains('on')))) await pomocka('orto');
        await klik(...px(1500, 0)); await A.mouse.move(...px(1500, 3990), {steps: 4}); await W(200); await snimka(A, 'v1-vaznik-ciara'); await klik(...px(1500, 4000)); await A.mouse.move(...px(4300, 2300), {steps: 6}); await W(200); await snimka(A, 'v2-vaznik-rad');
        chk('väzníky: popis radu pri kurzore (počet)', /\d+ ks/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent));
        await A.keyboard.type('3000'); await A.keyboard.press('Enter'); await W(700); let v = await VZ();
        chk('väzníky: rad 3 000 po 1 000 = 4 kusy jedného typu', v.length === 4 && v.every(x => x.tid === 'V1') && Math.abs(v[3].a[0] - v[0].a[0]) === 3000 && (await typ()).length === 1, JSON.stringify(v.map(x => [x.a, x.b])));
        { // námetok a zavetrovací väzník (22. 12.): druh vpravo, koniec sa skráti sám; panel jedným klikom
          await A.click('[data-poddruh=N]'); await W(200); await klik(...px(0, 2000)); await A.mouse.move(...px(1490, 2000), {steps: 4}); await klik(...px(1500, 2000)); await A.keyboard.press('Enter'); await W(700); const N = (await VZ()).find(x => x.tid === 'N1');
          chk('námetok: od steny po bok nosného väzníka', N && N.a.join() === '0,2000' && Math.abs(N.b[0] - 1477.5) < 0.2 && N.rb == null, JSON.stringify(N)); await snimka(A, 'v2b-nametok'); await zpat(); await A.click('[data-poddruh=V]'); await W(150);
          await nastrojK('panel'); await A.mouse.move(...px(2000, 900), {steps: 3}); await W(200); await snimka(A, 'v2c-panel'); await klik(...px(2000, 900)); await W(700); const P = (await subor()).model.prvky.find(x => x.typ === 'panel'); chk('zavetrovací väzník: klik medzi dva väzníky', P && P.tid === 'W1' && Math.abs(P.w - 954) < 1, JSON.stringify(P)); if (P) await zpat(); await nastrojK('vaznik'); }
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(px(v[1].a[0], 0)[0] + 3, px(0, 1400)[1]); await W(300);
        chk('väzník: klik kúsok vedľa ho vyberie, panel (rez len dvojklikom)', /Väzník/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')) && !(await A.$('.rp [data-rez]'))); await snimka(A, 'v3-vaznik-vybraty'); { await A.keyboard.press('Escape'); await A.mouse.move(5, 5); await W(300); await snimka(A, 'v3b-znacky'); await A.click('[data-kolizie]'); await W(300); await snimka(A, 'v3c-kolizie'); chk('kontrola modelu: okno bez kolízií, strecha mimo líca stien má opravu', /nie je na líci stien.*Zarovnať na steny/.test(await A.$eval('.kz', e => e.textContent)) && !/Kolízie/.test(await A.$eval('.kz', e => e.textContent)), await A.$eval('.kz', e => e.textContent)); await A.click('[data-kolizie]'); await W(150); chk('kolízie: druhý klik okno zavrie', !(await A.$('.kz'))); }
        { await kartaLavy('prvky'); await A.click('.lp-r[data-druh=vaznik] .lp-roz'); await W(200); const L = await A.$$eval('.lp-pr', L => L.map(e => e.textContent)); chk('ľavá karta: rovnaké väzníky sú jeden riadok s počtom', L.length < 4 && L.some(x => /V1.*mm\d+ ×/.test(x)), L.join('|')); await snimka(A, 'v3a-karta-vazniky'); await A.click('.lp-r[data-druh=vaznik] .lp-roz'); await A.click('.lp-hore .lp-hl'); await W(200); }
        const ks = +/· (\d+) ks/.exec(await A.$eval('.rp', e => e.textContent))[1]; await A.$eval('.rp [data-vsetky]', b => b.click()); await W(300); chk('väzník: vybrať všetky s rovnakou značkou', ks > 1 && ks < 4 && await A.$eval('.rp .rp-h', e => e.textContent) === 'Vybraté ' + ks, [ks, await A.$eval('.rp .rp-h', e => e.textContent)].join()); await snimka(A, 'v3b-vaznik-rad');
        await A.keyboard.press('Escape'); await W(150); { const [x, y] = [px(v[1].a[0], 0)[0], px(0, 1400)[1]]; await A.mouse.move(x, y); await A.mouse.click(x, y, {clickCount: 2}); await W(600); }
        chk('väzník: dvojklik otvorí rez', !!(await A.$('.rz .rz-prut')) && /^V\d/.test(await A.$eval('.zl-rez', e => !e.hidden && e.textContent)) && await A.$$eval('.zp > .zd, .zp > .lp, .zp > .zp-prikaz', L => L.every(e => e.offsetParent === null))); await snimka(A, 'v4-rez');
        chk('rez: bez výberu len značka, žiadna tabuľka', !(await A.$('.rz-bok input'))); await A.evaluate(k => { document.querySelector('[data-rez-filter]').click(); document.querySelector(`[data-filter=\"${k}\"]`).click(); }, 'di'); await W(200); chk('rez: filter Diagonály vyberie len diagonály, ostatné stlmí', await A.$$eval('.rz-prut', L => L.every(e => e.classList.contains(e.dataset.druh === 'di' ? 'on' : 'mimo')))); await snimka(A, 'v4b-rez-filter');
        { const i = await A.$('.rz-bok input[aria-label="Najväčšie pole"]'); await i.click({clickCount: 3}); await A.keyboard.type('1000'); await A.keyboard.press('Enter'); await W(600); }
        await A.evaluate(k => { document.querySelector('[data-rez-filter]').click(); document.querySelector(`[data-filter=\"${k}\"]`).click(); }, 'di'); await W(200); const uz = await A.$('.rz-uzol[data-uzol^=ud]'), ub = await uz.boundingBox(); await A.mouse.click(ub.x + ub.width / 2, ub.y + ub.height / 2); await A.mouse.move(ub.x + 31, ub.y + 9, {steps: 5}); await W(150); { await A.mouse.wheel({deltaY: -100}); await W(500); await A.mouse.move(ub.x + 37, ub.y + 9); await W(150); const L = await A.$$eval('.rz-uzol[data-uzol^=ud]', L => L.map(e => { const b = e.getBoundingClientRect(); return b.x + b.width / 2; })), d = Math.min(...L.map(q => Math.abs(q - ub.x - 37))); chk('rez: bod v ruke ostane pod kurzorom aj po točení kolieskom, kurzor nevidno', d <= 11 && await A.$eval('.rz-obr', e => getComputedStyle(e).cursor) === 'none', String(d)); await A.mouse.wheel({deltaY: 100}); await W(500); await A.mouse.move(ub.x + 31, ub.y + 9); await W(150); }
        const pt = await A.$eval('.rz .zp-tip', e => !e.hidden && e.textContent), typV = async () => { const m = (await subor()).model, {tid} = m.prvky.find(x => x.id === v[1].id); return m.typy.find(t => t.id === tid); }, nedrzane = !(await typV()).pruty; await A.mouse.click(ub.x + 31, ub.y + 9); await W(700);
        chk('rez: uzol ide za kurzorom bez držania tlačidla, uloží sa až ďalším klikom', nedrzane && /^Posun\s*\d+/.test(pt), pt); chk('rez: nitkový kríž aj nad uzlom', await A.$$eval('.rz-obr, .rz-obr *', L => L.filter(e => !e.closest('.pis')).every(e => /kriz/.test(getComputedStyle(e).cursor))));
        chk('rez: ťahanie uzla upraví len kusy s rovnakou značkou', !!(await typV()).pruty && (await typ()).some(t => /^V/.test(t.id) && !t.pruty), JSON.stringify(await typ())); await snimka(A, 'v5-rez-uzol');
        chk('rez: bez vodorovného posuvníka', await A.$eval('.rz', e => [...e.querySelectorAll('*')].every(x => x.scrollWidth <= x.clientWidth + 1 || getComputedStyle(x).overflowX !== 'auto')));
        { // presné kreslenie: prút medzi uzlami pásov, dĺžka číslom, výber, výška, zrkadlenie, zmazanie, meranie, späť
          const V1 = typV, stred = sel => A.$eval(sel, e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }), bod = async sel => { await W(100); const [x, y] = await stred(sel); await A.mouse.move(x - 20, y + 20); await A.mouse.move(x, y, {steps: 3}); await A.mouse.click(x, y); await W(150); };
          await A.click('[data-rez-nastroj=di]'); await A.mouse.move(600, 400); const pocet = (await A.$$('.rz-vyber[data-prut]')).length; await bod('.rz-uzol[data-uzol=ud0]', 0); await bod('.rz-uzol[data-uzol=uh3]', 0); await W(600); await snimka(A, 'v5b-rez-prut');
          let P = (await V1()).pruty; chk('rez: nakreslený prút leží medzi pásmi a patrí typu', P && P.length === pocet + 1 && P[pocet].a[1] === 'dv' && P[pocet].b[1] === 'hs', JSON.stringify(P && P.slice(-1)));
          await A.keyboard.press('Escape'); await bod('.rz-uzol[data-uzol=ud1]', 0); { const [x, y] = await stred('.rz-uzol[data-uzol=ud1]', 0); await A.mouse.move(x + 60, y - 60, {steps: 3}); } await A.keyboard.type('200'); await A.keyboard.press('Enter'); await W(600); P = (await V1()).pruty; const T = P[P.length - 1];
          chk('rez: prút s napísanou dĺžkou končí voľne vo výške', P.length === pocet + 2 && T.b[1] === 'z' && Math.abs(T.b[2] - 120 - 141) < 25, JSON.stringify(T)); await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await A.keyboard.press('Escape');
          await A.click('[data-rez-nastroj=meranie]'); await bod('.rz-uzol[data-uzol=ud0]', 0); await bod('.rz-uzol[data-uzol=ud1]', 0); chk('rez: meranie dvoch bodov', /mm · 0,0°/.test(await A.$eval('.rz .zp-tip', e => e.textContent)), await A.$eval('.rz .zp-tip', e => e.textContent)); await A.keyboard.press('Escape'); await A.keyboard.press('Escape');
          await W(200); { const [x, y] = await A.$eval('.rz-vyber[data-prut="' + (P.length - 1) + '"]', e => { const b = e.getBBox(), r = e.ownerSVGElement.getBoundingClientRect(); return [r.x + b.x + b.width / 2, r.y + b.y + b.height / 2]; }); await A.mouse.click(x, y); await W(200); }
          chk('rez: klik vyberie prút', !!(await A.$('.rz-vyber.on')) && !!(await A.$('.rz-bok [data-zmaz-prut]'))); await A.click('[data-rez-nastroj=zrkadlo]'); await W(500); const Z = (await V1()).pruty.slice(-1)[0]; chk('rez: zrkadlenie na druhú stranu', Math.abs(Z.a[0] + T.a[0] - 1) < 1e-6, JSON.stringify(Z)); await snimka(A, 'v5c-rez-vyber');
          await A.keyboard.press('Delete'); await W(500); chk('rez: Delete zmaže len vybratý prút', (await V1()).pruty.length === pocet + 2 && (await V1()).pruty.every(p => JSON.stringify(p) !== JSON.stringify(T)));
          const n0 = await A.$eval('.rz-mini b', e => e.textContent); await A.click('.rz-mini button[title="ďalšia"]').catch(() => {}); await W(300); chk('rez: šípka prejde na ďalší väzník', await A.$eval('.rz-mini b', e => e.textContent) !== n0, n0); await A.click('.rz-mini button[title="predchádzajúca"]').catch(() => {}); await W(300);
          await kroky(4); chk('rez: späť vráti výplň', (await V1()).pruty.length === pocet && !!(await A.$('.rz .rz-prut')));
          { // uzol z vrchu preč a späť presne na vrch
            const pol = async () => A.$$eval('.rz-uzol[data-uzol^=uh]', L => L.map(e => +e.getAttribute('cx'))), P0 = await pol(), vrch = Math.round(P0.length / 2 - 0.5), c = await stred(`.rz-uzol[data-uzol=uh${vrch}]`), f0 = (await V1()).pruty.map(p => p.a[0]);
            await A.mouse.click(...c); await A.mouse.move(c[0] + 40, c[1] + 25, {steps: 4}); await A.mouse.click(c[0] + 40, c[1] + 25); await W(600); chk('rez: uzol z vrchu sa dá odsunúť', Math.max(...(await V1()).pruty.map((p, i) => Math.abs(p.a[0] - f0[i]))) > 0.01);
            const d = await stred(`.rz-uzol[data-uzol=uh${vrch}]`); await A.mouse.click(...d); await A.mouse.move(c[0] + 4, c[1] + 3, {steps: 4}); await A.mouse.click(c[0] + 4, c[1] + 3); await W(600); chk('rez: a späť sa chytí presne na vrch', (await V1()).pruty.every((p, i) => Math.abs(p.a[0] - f0[i]) < 1e-6), JSON.stringify([f0, (await V1()).pruty.map(p => p.a[0])])); await kroky(2); }
          { // dolný pás: klik → jeho nastavenia; stred úseku hore = nový lom, číslo, Delete
            const {x, y} = await A.$eval('.rz-prut[data-druh=dp]', e => { const b = e.getBoundingClientRect(); return {x: b.x + b.width * 0.1, y: b.y + b.height / 2}; }); await A.keyboard.press('Escape'); await A.mouse.click(x, y); await W(200);
            chk('rez: klik na dolný pás otvorí jeho nastavenia', /Dolný pás · V\d/.test(await A.$eval('.rz-bok', e => e.textContent)) && !!(await A.$('.rz-bok input[aria-label="výška dolného pásu"]')) && !!(await A.$('.rz-uzol[data-uzol=dpM1]')));
            await A.click('[data-tvar-pasu=obluk]'); await W(600); await snimka(A, 'v5n-rez-obluk'); chk('rez: oblúkový spodný pás jedným klikom', ((await V1()).dl || []).length === 9); await A.click('[data-tvar-pasu=rovina]'); await W(600); await snimka(A, 'v5m-rez-strop'); chk('rez: tvar spodného pásu – s rovinou jedným klikom', ((await V1()).dl || []).length === 4 && !!(await A.$('.rz-bok input[aria-label="Šírka roviny"]'))); await zpat(); await zpat(); await W(500);
            const c = await stred('.rz-uzol[data-uzol=dpM1]'); await A.mouse.click(...c); await A.mouse.move(c[0], c[1] - 60, {steps: 4}); await A.mouse.click(c[0], c[1] - 60); await W(600); await snimka(A, 'v5d-rez-dolny-pas'); let dl = (await V1()).dl; chk('rez: dolný pás zdvihnutý v strede (lom patrí typu)', dl && dl.length === 3 && dl[0][1] === 0 && dl[1][1] > 200 && dl[2][1] === 0 && !!(await A.$('[data-zmaz-lom]')) && !/medzera|zasahuje/.test(await A.$eval('.rz-bok', e => e.textContent)), JSON.stringify(dl));
            { const i = await A.$('.rz-bok input[aria-label="Zdvih"]'); await i.click({clickCount: 3}); await A.keyboard.type('350'); await A.keyboard.press('Enter'); await W(600); } chk('rez: zdvih číslom presne', (await V1()).dl[1][1] === 350, JSON.stringify((await V1()).dl));
            await A.keyboard.press('Delete'); await W(600); chk('rez: Delete zmaže lom', (await V1()).dl.every(q => q[1] === 0), JSON.stringify((await V1()).dl)); await kroky(3); }
          { // pomúrnica: klik → rozmer; strecha a väzník idú s ňou, nič neprekrýva
            const M0 = (await subor()).model, dz0 = M0.prvky.find(x => x.typ === 'strecha').dz; await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await W(200); const [px0, py0] = await stred('.rz-pom'); await A.mouse.click(px0, py0); await W(200); chk('rez: klik na pomúrnicu otvorí jej nastavenia', /Pomúrnica S/i.test(await A.$eval('.rz-bok', e => e.textContent)), await A.$eval('.rz-bok', e => e.textContent));
            const i = await A.$('.rz-bok input[aria-label="výška pomúrnice"]'); await i.click({clickCount: 3}); await A.keyboard.type('100'); await A.keyboard.press('Enter'); await W(700); await snimka(A, 'v5e-rez-pomurnica'); const M1 = (await subor()).model;
            chk('pomúrnica z rezu: všetky na podlaží 100, strecha zdvihnutá o rozdiel, väzník leží', M1.prvky.filter(x => x.typ === 'stena').every(x => x.pom.v === 100) && M1.prvky.find(x => x.typ === 'strecha').dz === dz0 + 55 && !/medzera|zasahuje|cez seba/.test(await A.$eval('.rz-bok', e => e.textContent)), await A.$eval('.rz-bok', e => e.textContent)); await kroky(1); }
          { // vybratý prvok má pod kurzorom tú istú farbu
            const f = () => A.$eval('.rz-prut[data-druh=dp]', e => getComputedStyle(e).fill), b = await A.$eval('.rz-prut[data-druh=dp]', e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await A.keyboard.press('Escape'); await W(100); const f0 = await f(); await A.mouse.click(...b); await W(200); const f1 = await f(); await A.mouse.move(b[0], b[1] + 200); await W(100); const f2 = await f(); chk('rez: vybratý kus vyzerá pod kurzorom rovnako', f1 === f2 && f1 !== f0, [f0, f1, f2].join(' ')); await A.keyboard.press('Escape'); await W(100); }
          { // diagonála má na koncoch šípky: v osi = celý / zarezaný, bočné = čo ide uzlom; rovnako aj v paneli
            const okno = async (width, height) => { await A.setViewport({width, height}); await W(250); await A.click('[data-rez-cely]'); await W(250); }; await okno(1700, 900);      // šípky sú len na prúte, ktorý je na obrazovke dosť dlhý
            await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await W(150); const body = () => A.$$eval('.rz-uzol:not([data-uzol=pm])', L => L.map(e => [e.getAttribute('class').replace(' on', ''), Math.round(e.getAttribute('cx')), Math.round(e.getAttribute('cy'))].join()).sort().join('|')), b0 = await body();
            const b = await A.$$eval('.rz-prut[data-druh=di]', L => { const r = L[Math.floor(L.length / 2)].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await A.keyboard.press('Escape'); await W(100); await A.mouse.click(...b); await W(300); await snimka(A, 'v5k-rez-sipky');
            chk('rez: výber diagonály nemení body (počet, farba, miesto), pribudne len stred celého prúta', await body() === b0 && (await A.$$('.rz-uzol[data-uzol=pm]')).length === 1, b0); const S = await A.$$eval('.rz-sipka', L => L.map(e => [e.dataset.koniec, e.dataset.co, e.classList.contains('plna'), e.getAttribute('title')])); chk('rez: šípky na koncoch diagonály', S.length >= 5 && S.filter(q => q[1] === 'l').length === 2 && S.every(q => q[3]), JSON.stringify(S));
            const p = S.find(q => q[1] === 'os'), klikS = async (k, c) => { const r = await A.$eval(`.rz-sipka[data-koniec=${k}][data-co=${c}] .rz-sipka-d`, e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await A.mouse.click(...r); await W(400); };
            await klikS(p[0], 'os'); const plna = await A.$eval(`.rz-sipka[data-koniec=${p[0]}][data-co=os]`, e => e.classList.contains('plna')); chk('rez: šípka v osi prepne celý / zarezaný', plna !== p[2]); const co = await A.$eval(`.rz-sipka.bok:not(.on)[data-koniec=${p[0]}]`, e => e.dataset.co); await klikS(p[0], co); chk('rez: bočná šípka mení, čo ide uzlom', !!(await A.$(`.rz-sipka.on[data-koniec=${p[0]}][data-co=${co}]`)) && (await V1()).pruty.some(q => q.oa || q.ob) && !!(await A.$('[data-styk-auto]'))); await snimka(A, 'v5l-rez-sipky-zmena');
            await A.click('[data-styk-auto]'); await W(700); chk('rez: konce automaticky', (await V1()).pruty.filter(q => q.oa || q.ob).length === 0); await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await kroky(3);
            await W(300); await A.mouse.click(...b); await W(60); await A.mouse.click(...b); await W(300); const vsetky = (await A.$$('.rz-prut.on[data-druh=di]')).length; await A.keyboard.press('Delete'); await W(700); chk('rez: dvojklikom vybraté diagonály zmaže Delete', vsetky > 3 && (await A.$$('.rz-prut[data-druh=di][data-prut]')).length === 0, String(vsetky)); await kroky(1); await W(300); chk('rez: zmazané diagonály vráti späť', (await A.$$('.rz-prut[data-druh=di]')).length === vsetky); await okno(1280, 800); }
          { // SP / HP / Diag: každý druh má svoju štandardnú výšku a kreslí sa rovno s ňou; body obrysu (modré) a uzly (červené); koniec sa chytí na hranu dreva
            await A.keyboard.press('Escape'); await W(150);
            chk('rez: modré body obrysu na vonkajšej hrane, červené spoločné uzly, jemné osi', (await A.$$('.rz-uzol.obrys')).length >= 4 && (await A.$$('.rz-uzol.spolocny')).length > 3 && (await A.$$('.rz-osa')).length > 4 && await A.$$eval('.rz-uzol.obrys', L => new Set(L.map(e => e.getAttribute('cy'))).size > 1)); await snimka(A, 'v5h-rez-body');
            const n0 = (await V1()).pruty.length; await A.click('[data-rez-nastroj=hp]'); await W(150); { const i = await A.$('.rz-bok input[aria-label="Štandardná výška"]'); await i.click({clickCount: 3}); await A.keyboard.type('145'); await A.keyboard.press('Enter'); await W(150); }
            const ub = await stred('.rz-uzol[data-uzol=ud1]'); await A.mouse.move(ub[0] + 2, ub[1] - 60); await A.mouse.click(ub[0] + 2, ub[1] - 60); await A.mouse.move(ub[0] + 90, ub[1] - 60, {steps: 4}); await A.mouse.click(ub[0] + 90, ub[1] - 60); await W(500); const p = (await V1()).pruty; chk('rez: nový kus HP so štandardnou výškou 145', p.length === n0 + 1 && p[n0].d === 'hp' && p[n0].v === 145, JSON.stringify(p[n0])); await snimka(A, 'v5i-rez-hp');
            await A.keyboard.press('Escape'); await A.click('[data-rez-nastroj=di]'); await W(150); chk('rez: diagonála má vlastnú štandardnú výšku', await A.$eval('.rz-bok input[aria-label="Štandardná výška"]', e => e.value) === '80'); await A.click('[data-rez-nastroj=hp]'); await W(150); chk('rez: štandard HP sa pamätá', await A.$eval('.rz-bok input[aria-label="Štandardná výška"]', e => e.value) === '145'); await A.keyboard.press('Escape'); await A.keyboard.press('Escape');
            const h = await A.$eval('.rz-prut[data-druh=dp]', e => { const P = e.getAttribute('points').split(' ').map(q => q.split(',').map(Number)), r = e.ownerSVGElement.getBoundingClientRect(), y = Math.min(...P.map(q => q[1])), x = Math.min(...P.map(q => q[0])); return [r.x + x + 95, r.y + y]; }); await A.click('[data-rez-nastroj=di]'); await A.mouse.click(h[0], h[1] - 3); await A.mouse.move(h[0] + 30, h[1] - 70, {steps: 3}); await A.keyboard.type('300'); await A.keyboard.press('Enter'); await W(500); const q = (await V1()).pruty.slice(-1)[0]; chk('rez: koniec prúta sa chytí na hranu pásu', q.a[1] === 'dv', JSON.stringify(q)); await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await kroky(2); }
          { // horný pás: klik = len ten kus, dvojklik = všetky; os súmernosti: uzol zo stredu ide na obe strany, vypnutá nemení nič navyše
            await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); const kus = () => A.$eval('.rz-prut[data-druh=hp]', e => { const P = e.getAttribute('points').split(' ').map(p => p.split(',').map(Number)), r = e.ownerSVGElement.getBoundingClientRect(); return [r.x + P.reduce((s, p) => s + p[0], 0) / P.length, r.y + P.reduce((s, p) => s + p[1], 0) / P.length]; }), on = () => A.$$eval('.rz-prut.on', L => L.length);
            const n = (await A.$$('.rz-prut[data-druh=hp]')).length, b = await kus(); await A.mouse.click(b[0] + 14, b[1] - 9); await W(200); const jeden = await on(); await snimka(A, 'v5f-rez-jeden-kus'); await W(400); await A.mouse.click(b[0] + 14, b[1] - 9); await W(60); await A.mouse.click(b[0] + 14, b[1] - 9); await W(200); chk('rez: klik na horný pás vyberie len ten kus, dvojklik všetky', n > 1 && jeden === 1 && await on() === n, [n, jeden, await on()].join());
            await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); const pred = (await V1()).pruty; chk('os súmernosti je predvolene vypnutá', !(await A.$('.rz-sumernost'))); await A.click('[data-rez-os]'); await W(200); chk('os súmernosti: zapnutá je v kresbe', !!(await A.$('.rz-sumernost')) && await A.$eval('[data-rez-os]', e => e.classList.contains('on')));
            const N = await A.$$eval('.rz-uzol[data-uzol^=uh]', L => L.length), c = await stred(`.rz-uzol[data-uzol=uh${Math.round(N / 2 - 0.5)}]`); await A.mouse.click(...c); await A.mouse.move(c[0] + 45, c[1], {steps: 4}); await W(150); await snimka(A, 'v5g-rez-os'); await A.mouse.click(c[0] + 45, c[1]); await W(600);
            const f0 = pred.map(p => p.a[0]), P = (await V1()).pruty, zm = P.map((p, i) => p.a[0] - f0[i]).filter(d => Math.abs(d) > 1e-4); chk('os súmernosti: uzol zo stredu ťahá oba prúty od seba rovnako', zm.length === 2 && Math.abs(zm[0] + zm[1]) < 1e-3 && Math.abs(zm[0]) > 0.02, JSON.stringify(zm)); await kroky(1); await A.click('[data-rez-os]'); await W(200); chk('os súmernosti sa dá vypnúť', !(await A.$('.rz-sumernost'))); }
          { // kóty držia pri približovaní pevné miesto voči kresbe
            const pomer = () => A.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect(), d = q('.rz-prut[data-druh=dp]'), L = [...document.querySelectorAll('.rz-kota path')].map(e => e.getBoundingClientRect()), z = Math.max(...L.map(k => k.y + k.height / 2)); return (z - d.bottom) / d.width; }), p0 = await pomer(); await A.mouse.move(500, 520); await A.mouse.wheel({deltaY: 100}); await W(600); const p1 = await pomer(); chk('rez: kóty sa pri približovaní voči väzníku nehýbu', Math.abs(p0 - p1) < 0.003, [p0, p1].join()); await A.click('[data-rez-cely]'); await W(300); } }
        await A.keyboard.press('Escape'); await W(200); chk('rez: Esc ho nezavrie, 3D áno', !!(await A.$('.rz'))); await A.click('.zl-seg button:nth-child(2)'); await W(900); chk('rez: prepnutím na 3D zmizne aj značka hore', !(await A.$('.rz')) && await A.$eval('.zl-rez', e => e.hidden)); await snimka(A, 'v6-vaznik-3d'); await A.keyboard.press('Escape'); await W(300); await snimka(A, 'v7-vaznik-3d-vyber'); await A.click('.zl-seg button'); await W(700);
        await kroky(3); chk('väzníky: späť ich odstráni', (await VZ()).length === 0, (await VZ()).length); if (await A.$eval('[data-pomocka=orto]', b => b.classList.contains('on'))) await pomocka('orto'); await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      }
      { // klasický krov (22. 12.): príprava pomúrnic a strechy tlačidlom, priečne väzby, väznica = väzba v druhom smere, typ s klieštinami, rez (väznica do strán aj na výšku), 3D, späť
        const M = async () => (await subor()).model, K = async () => (await M()).prvky.filter(x => x.typ === 'krov'), Wz = async () => (await M()).prvky.filter(x => x.typ === 'vaznica'), pred = JSON.stringify((await M()).prvky), nadp = () => A.$eval('.rp .rp-h', e => e.textContent).catch(() => '');
        if (!(await A.$eval('[data-pomocka=orto]', b => b.classList.contains('on')))) await pomocka('orto');
        await nastrojK('krov'); await A.$eval('.rp [data-osadit]', b => b.click()); await W(700); chk('krov: pomúrnice na klasiku a osadenie zdvihne odkvap', (await M()).prvky.filter(x => x.typ === 'stena').every(x => x.pom.v === 140) && (await M()).prvky.find(x => x.typ === 'strecha').dz > 50 && !(await A.$('.rp [data-osadit]'))); await A.click('[data-prepinac="Rad"]'); await W(100);
        await klik(...px(2000, 0)); await klik(...px(2000, 4000)); await A.mouse.move(...px(3500, 2500), {steps: 5}); await W(200); await snimka(A, 'v8-krov-rad'); chk('krov: rad sa ťahá kolmo aj pri zapnutom orto', /[2-9] ks/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent));
        await A.keyboard.type('2000'); await A.keyboard.press('Enter'); await W(700); const kr = await K(); chk('krov: rad 2 000 po 1 000 = 3 väzby', kr.length === 3, JSON.stringify(kr));
        await nastrojK('vaznica'); await A.click('[data-prepinac="Rad"]'); await W(100); await klik(...px(1700, 1300)); await A.mouse.move(...px(4300, 1300), {steps: 4}); await W(200); chk('väznica: pri kurzore vzdialenosť od hrebeňa', /od hrebeňa/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent));
        await klik(...px(4300, 1300)); await A.mouse.move(...px(4000, 2300), {steps: 3}); await A.keyboard.type('1400'); await A.keyboard.press('Enter'); await W(700); const w = await Wz();
        chk('väznica: druhá presne 1 400 vedľa, nič navyše', w.length === 2 && Math.abs(w[1].a[1] - w[0].a[1]) === 1400 && w.every(x => x.tid === 'P1' && x.z > 0), JSON.stringify(w));
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(2500, w[0].a[1])); await W(300); chk('väznica: výber', /Pozdĺžna väzba/.test(await nadp()), await nadp());
        chk('krov: bez prieniku (žiadna červená veta)', !(await A.$('.rp .rp-kol')), await A.$eval('.rp', e => e.textContent)); await A.click('.rp input[aria-label="Stĺpiky"]'); await W(500); await A.click('.rp input[aria-label="Pásiky"]'); await W(600); await snimka(A, 'v9-vaznica-vyber');
        await A.keyboard.press('Escape'); await W(150); { const [x, y] = px(2500, w[0].a[1]); await A.mouse.move(x, y); await A.mouse.click(x, y); await A.mouse.click(x, y, {clickCount: 2}); await W(600); } chk('väznica: vlastný rez so stĺpikmi', /Pozdĺžna/.test(await A.$eval('.rz-info', e => e.textContent)) && (await A.$$('.rz .rz-prut')).length >= 3); await snimka(A, 'v9b-vaznica-rez'); await A.click('.zl-seg button'); await W(400);
        await A.keyboard.press('Escape'); await W(150); { const [x, y] = px(kr[1].a[0], 700); await A.mouse.move(x, y); await A.mouse.click(x, y); await A.mouse.click(x, y, {clickCount: 2}); await W(600); }
        chk('krov: dvojklik otvorí rez s väznicami', (await A.$$('.rz .rz-uzol')).length === 2); await A.click('.rz-bok input[aria-label="Klieštiny 2 ×"]'); await W(600); { const i = await A.$('.rz-bok input[aria-label="Výška nad stenou"]'); await i.click({clickCount: 3}); await A.keyboard.type('900'); await A.keyboard.press('Enter'); await W(600); }
        chk('krov: klieštiny sú v type', (await M()).typy.find(t => t.id === 'K1').kl === true && (await A.$$('.rz .rz-vpredu')).length === 2); await snimka(A, 'v10-krov-rez');
        { const ub = await (await A.$('.rz-uzol')).boundingBox(), y0 = JSON.stringify(await Wz()); await A.mouse.click(ub.x + ub.width / 2, ub.y + ub.height / 2); await A.mouse.move(ub.x + 39, ub.y + 69, {steps: 4}); await A.mouse.click(ub.x + 39, ub.y + 69); await W(700); const p1 = JSON.parse(y0), p2 = await Wz();
          chk('rez krovu: väznica sa ťahá do strán aj na výšku', p1.some((x, i) => x.a[1] !== p2[i].a[1] && x.z > p2[i].z), JSON.stringify([p1, p2])); await zpat(); }
        { // priečna väzba má to isté čo väzník: os súmernosti, vlastné druhy dreva so štandardným rozmerom, uzly, ponuka len toho, čo na nej je
          const sir = () => A.$eval('.rz-lista .zd-panel', e => Math.round(e.getBoundingClientRect().width)), p0 = await Wz(), s0 = await sir(), K1 = async () => (await M()).typy.find(t => t.id === 'K1');
          await A.click('[data-rez-filter]'); await W(150); const pon = await A.$$eval('.rz-zoz [data-filter]', L => L.map(e => e.dataset.filter)); chk('rez krovu: ponuka prvkov ukáže len to, čo na väzbe je', pon.includes('krokva') && pon.includes('klieština') && pon.includes('vaz') && !pon.includes('väzný trám') && !pon.includes('prút'), pon.join()); await snimka(A, 'v10b-krov-filter');
          await A.click('[data-filter=vaz]'); await W(200); chk('rez krovu: filter Väznice, lišta má rovnakú šírku', await sir() === s0 && (await A.$$('.rz-prut.on[data-druh=vaz]')).length === 2, [s0, await sir()].join()); await A.keyboard.press('Escape'); await W(100);
          await A.click('[data-rez-os]'); await W(150); const u = await (await A.$('.rz-uzol.obrys')).boundingBox(), ux = u.x + u.width / 2, uy = u.y + u.height / 2; await A.mouse.click(ux, uy); await A.mouse.move(ux + 25, uy + 3, {steps: 5}); await A.mouse.click(ux + 25, uy + 3); await W(600);
          const p1 = await Wz(), dy = p1.map((q, i) => q.a[1] - p0[i].a[1]); chk('rez krovu: os súmernosti posunie obe väznice', dy.every(d => d) && Math.abs(dy[0] + dy[1]) <= 2, JSON.stringify(dy)); await zpat(); await W(200);
          await A.keyboard.press('Escape'); await A.click('[data-rez-nastroj=kl]'); await W(150); { const i = await A.$('.rz-bok input[aria-label="výška"]'); await i.click({clickCount: 3}); await A.keyboard.type('140'); await A.keyboard.press('Enter'); await W(150); }
          const vx = Math.max(...await A.$$eval('.rz-uzol.obrys', L => L.map(e => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }))); await A.mouse.move(ux + 30, uy - 40); await A.mouse.click(ux + 30, uy - 40); await A.mouse.move(vx - 27, uy - 37, {steps: 4}); await A.mouse.click(vx - 27, uy - 37); await W(500);      // druhý koniec na protiľahlej krokve približne v tej istej výške – chytí sa vodorovne, preto je kus jeden, nie dva zrkadlové await snimka(A, 'v10c-krov-kliestina');
          const P = (await K1()).pruty || []; chk('rez krovu: nakreslená klieština (2 kusy) so štandardným rozmerom', P.length === 1 && P[0].d === 'kl' && P[0].v === 140 && P[0].s === 60 && (await A.$$('.rz-prut[data-prut="0"][data-druh="klieština"]')).length === 2, JSON.stringify(P)); await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await zpat(); await W(200); await A.click('[data-rez-os]'); await W(150); }
        { const b = await (await A.$('.rz-uzol')).boundingBox(); await A.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await W(60); await A.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await W(500); chk('rez krovu: dvojklik na väznicu otvorí jej rez', /Pozdĺžna/.test(await A.$eval('.rz-info', e => e.textContent)) && await A.$eval('.zl-rez', e => e.textContent) === 'P1'); }
        await A.keyboard.press('Escape'); await W(300); await A.click('.zl-seg button:nth-child(2)'); await W(900); await A.keyboard.press('Escape'); await W(300); await snimka(A, 'v11-krov-3d'); await A.click('.zl-seg button'); await W(700);
        for (let i = 0; i < 7; i++) await zpat(); chk('krov: späť vráti pôvodný stav', JSON.stringify((await M()).prvky) === pred);
        await pomocka('orto'); await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      }
      { // prichytenie na stred hrany pomúrnice; vodiace čiary (zapínajú sa v nastaveniach pomôcok – pravé tlačidlo na prichytení)
        const ciara = async () => (await subor()).model.prvky.filter(x => x.typ === 'ciara').slice(-1)[0];
        await nastrojK('ciara'); await A.mouse.move(...px(3000, -400), {steps: 3}); await klik(...px(3000, -76)); await klik(...px(3000, -1500)); await A.keyboard.press('Enter'); await W(700);
        let c = await ciara(); chk('prichytenie: stred hrany pomúrnice', c && c.body[0][0] === 3000 && Math.abs(c.body[0][1] + 72.5) <= 1, JSON.stringify(c && c.body)); await zpat();
        if (await A.$eval('[data-pomocka=orto]', b => b.classList.contains('on'))) await pomocka('orto');
        if (!(await A.$eval('[data-nastroj~=ciara]', b => b.classList.contains('on')))) await nastrojK('ciara');
        await klik(...px(2000, 2000)); await A.mouse.move(...px(2100, 162), {steps: 4}); await W(150); await snimka(A, 'k11c-kolmo'); await klik(...px(2100, 162)); await A.keyboard.press('Enter'); await W(700);
        c = await ciara(); chk('prichytenie kolmo: päta kolmice na líc steny', c && JSON.stringify(c.body[1]) === '[2000,150]', JSON.stringify(c && c.body)); await zpat();
        await pomocka('prichytenie', {button: 'right'}); await W(200);
        chk('nastavenia pomôcok: okno pravým tlačidlom (druhy prichytenia + vodiace čiary)', (await A.$$('.zd-okno [data-volba]')).length === 11 && !(await A.$eval('.zd-okno [data-volba=vodiace]', i => i.checked)));
        await snimka(A, 'k11-pomocky'); await A.click('.zd-okno [data-volba=vodiace]'); await W(200);
        chk('vodiace čiary zapnuté a zapamätané', await A.evaluate(async () => (await import('/app/spolocne/skratky.js')).volbyPomocok().vodiace));
        await A.mouse.move(...px(-6000, 2000)); await A.mouse.down(); await A.mouse.up(); await W(200); chk('okno pomôcok sa zatvorí klikom mimo', !(await A.$('.zd-okno')));
        await A.mouse.move(...px(6150, -150), {steps: 4}); await W(200); await A.mouse.move(...px(8000, -125), {steps: 6}); await W(200); await snimka(A, 'k11b-vodiace');
        await klik(...px(8000, -125)); await klik(...px(8000, -2000)); await A.keyboard.press('Enter'); await W(700);
        c = await ciara(); chk('vodiace čiary: bod na vodorovnej čiare z rohu steny', c && JSON.stringify(c.body[0]) === '[8000,-150]', JSON.stringify(c && c.body)); await zpat();
        await A.mouse.move(...px(6150, -150), {steps: 4}); await W(200); await klik(...px(9000, -2000)); await A.mouse.move(...px(9040, -140), {steps: 6}); await W(200); await snimka(A, 'k11c-kolmo-vodiaca');
        await klik(...px(9040, -140)); await A.keyboard.press('Enter'); await W(700);
        c = await ciara(); chk('kolmo na vodiacu čiaru: päta kolmice z posledného bodu', c && JSON.stringify(c.body[1]) === '[9000,-150]', JSON.stringify(c && c.body)); await zpat();
        await pomocka('prichytenie', {button: 'right'}); await W(200); await A.click('.zd-okno [data-volba=vodiace]'); await W(150); await A.keyboard.press('Escape'); await W(100);
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); }
      // stena: prichytenie na roh líca a na líc existujúcej steny (napojenie) – 21. 12. používateľ
      await nastrojK('stena'); await W(150); await klik(...px(3000, 2000)); await A.mouse.move(...px(3000, 330), {steps: 4}); await W(150); await klik(...px(3000, 330)); await A.keyboard.press('Escape'); await W(700);
      let Ns = (await subor()).model.prvky.filter(x => x.typ === 'stena'); chk('stena sa prichytí na líc existujúcej steny (orto priesečník)', Ns.length === 5 && JSON.stringify(Ns[4].b) === '[3000,150]', JSON.stringify(Ns[4]));
      await zpat(); await klik(...px(-1000, -2000)); await A.mouse.move(...px(-140, -160), {steps: 3}); await W(150); await klik(...px(-140, -160)); await A.keyboard.press('Escape'); await W(700);
      Ns = (await subor()).model.prvky.filter(x => x.typ === 'stena'); chk('stena sa prichytí na vonkajší roh líca', Ns.length === 5 && JSON.stringify(Ns[4].b) === '[-150,-150]', JSON.stringify(Ns[4]));
      await zpat(); await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      // kresba: čiara (3 body + Enter), štýl v paneli, výber klikom, úchop vrcholu, obdĺžnik, kruh s číslom, Delete
      const kr = async () => (await subor()).model.prvky.filter(x => x.typ === 'ciara' || x.typ === 'kruh');
      await nastrojK('ciara'); await W(150); chk('čiara: tlačidlo nástroja svieti', await A.$eval('[data-nastroj~=ciara]', b => b.classList.contains('on'))); chk('čiara: panel štýlu pri nástroji', /Hrúbka/.test(await A.$eval('.rp', e => e.textContent)) && !!(await A.$('.rp [data-farba]')));
      for (const [x, y] of [[1000, 1000], [5000, 1000], [5000, 3000]]) await klik(...px(x, y)); await A.keyboard.press('Enter'); await W(700);
      let k = await kr(); chk('čiara: 3 body, predvolený štýl (0,25 mm, plná, mierka 20)', k.length === 1 && k[0].body.length === 3 && k[0].hrubka === 0.25 && k[0].ciara === 'plna' && k[0].mierka === 20, JSON.stringify(k));
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 1000)); await W(300);
      chk('čiara: klik na čiaru ju vyberie', /Čiara C1/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')), await A.$eval('.rp .rp-h', e => e.textContent).catch(() => ''));
      await A.select('.rp [data-hrubka]', '0.5'); await W(500); await A.click('.rp [data-farba="#E5484D"]'); await W(500); await A.click('.rp [data-typy]'); await W(200);
      chk('typ čiary: zoznam po skupinách s ukážkou, názvom a popisom', (await A.$$('.rp-zoz-plav [data-skupina]')).length >= 3 && (await A.$$('.rp-zoz-plav [data-typ]')).length >= 5 && await A.$$eval('.rp-zoz-plav [data-typ]', E => E.every(e => e.querySelector('svg') && e.querySelector('small'))) && await A.evaluate(() => { const z = document.querySelector('.rp-zoz-plav'), p = document.querySelector('.rp'); return !p.contains(z) && z.getBoundingClientRect().right <= p.getBoundingClientRect().left; })); await snimka(A, 'k9e-typy');
      await A.click('.rp .rp-h'); await W(200); chk('typ čiary: klik mimo zoznam zatvorí', !(await A.$('.rp-zoz-plav')) && /Čiara C1/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')));
      await A.click('.rp [data-typy]'); await W(200); await A.click('.rp-zoz-plav [data-typ=ciarkovana]'); await W(700);
      k = await kr(); chk('čiara: štýl zmenený v paneli (0,5 mm, červená, čiarkovaná)', k[0].hrubka === 0.5 && k[0].farba === '#E5484D' && k[0].ciara === 'ciarkovana' && !!(await A.$('.rp input[aria-label="mierka typu"]')), JSON.stringify(k[0]));
      await A.evaluate(() => { const i = document.querySelector('.rp [data-vlastna]'); i.value = '#12a4b6'; i.dispatchEvent(new Event('change', {bubbles: true})); }); await W(600);
      k = await kr(); chk('vlastná farba čiary (aj ako vzorka v paneli)', k[0].farba === '#12A4B6' && await A.$eval('.rp [data-farba="#12A4B6"]', b => b.classList.contains('on')).catch(() => false), k[0].farba);
      await A.click('.rp [data-farba="#E5484D"]'); await W(500);
      await snimka(A, 'k9-ciara');
      await A.mouse.move(...px(5000, 3000)); await A.mouse.down(); await A.mouse.up(); await A.mouse.move(...px(6000, 3500), {steps: 3}); await A.mouse.click(...px(6000, 3500)); await W(700);
      k = await kr(); chk('čiara: úchop vrcholu posunie bod', Math.abs(k[0].body[2][0] - 6000) < 300 && Math.abs(k[0].body[2][1] - 3500) < 300, JSON.stringify(k[0].body));
      await A.keyboard.press('Escape'); await nastrojK('obdlznik'); await klik(...px(1000, 2800)); await klik(...px(2500, 3500)); await W(700);
      k = await kr(); chk('obdĺžnik: uzavretá čiara so 4 bodmi', k.length === 2 && k[1].zavreta && k[1].body.length === 4, JSON.stringify(k[1]));
      // Posunúť (V): bez výberu len veta; vybratý obdĺžnik – bod odkiaľ (roh, prichytenie), kam = číslo v smere kurzora; ostane vybratý
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await A.keyboard.press('v'); await W(200);
      chk('Posunúť bez výberu: veta, nástroj ostane Výber', /Najprv vyber prvky/.test(await A.$eval('.zp-chyba', e => e.textContent).catch(() => '')) && await A.$eval('[data-nastroj~=vyber]', b => b.classList.contains('on')));
      await klik(...px(1750, 3500)); await W(300); await A.keyboard.press('v'); await W(150); await klik(...px(1000, 2800)); await A.mouse.move(...px(-500, 2800), {steps: 4}); await W(150); await snimka(A, 'k12-posun');
      await A.keyboard.type('1000'); await A.keyboard.press('Enter'); await W(700); k = await kr();
      chk('Posunúť: obdĺžnik o 1000 mm (bod z rohu, číslo), ostane vybratý', JSON.stringify(k[1].body[0]) === '[0,2800]' && JSON.stringify(k[1].body[2]) === '[1500,3500]' && /Obdĺžnik C2/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')), JSON.stringify(k[1].body));
      await zpat(); await A.keyboard.press('Escape'); await W(150);
      { // Kopírovať (C): bez výberu veta; vybratý obdĺžnik – bod odkiaľ, číslo = kópia, klik = ďalšia, Esc ukončí; späť po jednej
        const n0 = (await kr()).length; await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await A.keyboard.press('c'); await W(200); chk('Kopírovať bez výberu: veta', /Najprv vyber prvky/.test(await A.$eval('.zp-chyba', e => e.textContent).catch(() => '')));
        await klik(...px(1750, 3500)); await W(300); await A.keyboard.press('c'); await W(150); await klik(...px(1000, 2800)); await A.mouse.move(...px(-500, 2800), {steps: 4}); await W(150); await snimka(A, 'k12b-kopia'); await A.keyboard.type('2000'); await A.keyboard.press('Enter'); await W(500); await klik(...px(-4000, 2800)); await W(700); k = await kr();
        chk('Kopírovať: dve kópie, pôvodný ostal', k.length === n0 + 2 && JSON.stringify(k[1].body[0]) === '[1000,2800]' && JSON.stringify(k[n0].body[0]) === '[-1000,2800]' && k[n0 + 1].body[0][0] < -3900 && new Set(k.map(x => x.id)).size === k.length, JSON.stringify(k.map(x => x.body && x.body[0])));
        await A.keyboard.press('Escape'); await A.keyboard.press('Escape'); await zpat(); await zpat(); chk('Kopírovať: späť vráti po jednej', (await kr()).length === n0); await A.keyboard.press('Escape'); await W(150); }
      // obdĺžnik zadaný rozmermi: šírka, Tab, výška, Enter; náhľad počas písania ostane pri kurzore
      await nastrojK('obdlznik'); await klik(...px(-3000, -3000)); await A.mouse.move(...px(-4000, -2200), {steps: 3}); await W(150);
      await A.keyboard.type('2000'); await A.keyboard.press('Tab'); await A.keyboard.type('1500'); await W(150);
      chk('obdĺžnik: pri kurzore oba rozmery (šírka × výška)', /2\s?000 × 1500 mm/.test(await A.$eval('.zp-tip', e => e.textContent)), await A.$eval('.zp-tip', e => e.textContent));
      await A.keyboard.press('Enter'); await W(700); k = await kr();
      chk('obdĺžnik: presné rozmery 2000 × 1500 v smere kurzora', JSON.stringify(k[k.length - 1].body) === '[[-3000,-3000],[-5000,-3000],[-5000,-1500],[-3000,-1500]]', JSON.stringify(k[k.length - 1].body));
      await zpat(); await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      await nastrojK('kruh'); await klik(...px(3000, 2000)); await A.mouse.move(...px(3800, 2000), {steps: 2}); await A.keyboard.type('1000'); await A.keyboard.press('Enter'); await W(700);
      k = await kr(); chk('kruh: stred a polomer napísaný číslom', k.length === 3 && k[2].typ === 'kruh' && k[2].r === 1000 && JSON.stringify(k[2].s) === '[3000,2000]', JSON.stringify(k[2]));
      await snimka(A, 'k9b-kresba');
      await A.click('.zl-seg button:nth-child(2)'); await W(700); await snimka(A, 'k9c-kresba-3d');
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      const hlavicka = () => A.$eval('.rp .rp-h', e => e.textContent).catch(() => '');
      // kresba z pôdorysu sa v 3D neukazuje ani nevyberá (22. 12.); čo sa nakreslí v 3D, vidno a dá sa vybrať
      for (const [x, y] of [[716, 376], [716, 336], [680, 356], [752, 356], [716, 378], [716, 374], [716, 334], [716, 338], [678, 356], [754, 356]]) { await klik(x, y); await W(250); if (/Kruh/.test(await hlavicka())) break; }
      await W(150); chk('kresba z pôdorysu sa v 3D nevyberie', !/Kruh/.test(await hlavicka()), await hlavicka());
      await A.keyboard.press('Escape'); await nastrojK('ciara'); await klik(300, 560); await klik(420, 600); await A.keyboard.press('Enter'); await W(600); const v3 = (await kr()).slice(-1)[0];
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(360, 580); await W(300); chk('čiara nakreslená v 3D je v 3D vidno a dá sa vybrať', v3.v3d === true && /Čiara/.test(await hlavicka()), JSON.stringify(v3) + await hlavicka());
      await snimka(A, 'k9d-kresba-3d-vyber'); await A.keyboard.press('Delete'); await W(500); await A.keyboard.press('Escape'); await A.click('.zl-seg button:first-child'); await W(700);
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 3000)); await W(300); await A.keyboard.press('Delete'); await W(700);
      chk('kruh: klik na obvod ho vyberie, Delete zmaže', (await kr()).length === 2, JSON.stringify(await kr()));
      { // 22. 12. používateľ: oblúk, šrafa, pomocná, kóty, popis, text, výšková kóta – v 2D aj 3D
        const nove = async t => (await subor()).model.prvky.filter(x => x.typ === t);
        await nastrojK('obluk'); await klik(...px(-3500, 500)); await klik(...px(-2500, 1000)); await klik(...px(-1500, 500)); await W(600);
        let n = await nove('obluk'); chk('oblúk: tri body', n.length === 1 && n[0].body.length === 3 && n[0].id[0] === 'o', JSON.stringify(n));
        await nastrojK('pomocna'); await klik(...px(-3500, 1500)); await klik(...px(-1500, 1500)); await W(600);
        n = await nove('pomocna'); chk('pomocná čiara: dva body', n.length === 1 && n[0].body.length === 2, JSON.stringify(n));
        await nastrojK('kota'); await klik(...px(-3500, 2000)); await klik(...px(-1500, 2000)); await klik(...px(-2500, 2500)); await W(600);
        n = await nove('kota'); chk('kóta: dva body a poloha, vodorovná', n.length === 1 && n[0].smer === 'h' && n[0].body.length === 3 && n[0].vp > 0, JSON.stringify(n));
        chk('kóta: odstup od bodu je násobok rozostupu (250)', n[0].body[2][1] === 2500, JSON.stringify(n[0].body)); chk('kóta: rozostup je v paneli', /Rozostup kót/.test(await A.$eval('.rp', e => e.textContent)));
        // reťaz: ďalší bod = ďalšia kóta na tej istej úrovni, aj keď je bod inde; Esc reťaz ukončí, nástroj ostane
        await klik(...px(-500, 1700)); await W(500); n = await nove('kota'); chk('kóta: reťaz pokračuje ďalším bodom na tej istej úrovni', n.length === 2 && n[1].body[2][1] === 2500 && n[1].body[0][0] === -1500 && n[1].body[1][0] === -500, JSON.stringify(n));
        await A.mouse.move(...px(-200, 1700), {steps: 3}); await W(200); await snimka(A, 'k12e-kota-retaz'); await A.keyboard.press('Escape'); await W(200);
        await klik(...px(-4500, -2500)); await klik(...px(-3500, -2100)); await A.mouse.move(...px(-4100, -1900), {steps: 3}); await W(150); await klik(...px(-4100, -1900)); await W(500);
        n = await nove('kota'); chk('kóta: pri šikmej úsečke zblízka zarovnaná', n[2].smer === 'z', JSON.stringify(n[2])); await zpat(); await A.keyboard.press('Escape'); await W(150);
        await klik(...px(-4500, -2500)); await klik(...px(-3500, -2100)); await A.mouse.move(...px(-4100, -1900), {steps: 3}); await A.keyboard.press('Tab'); await W(150); await klik(...px(-4100, -1900)); await W(500);
        n = await nove('kota'); chk('kóta: Tab prepne smer', n[2].smer === 'h', JSON.stringify(n[2])); await zpat(); await A.keyboard.press('Escape'); await W(150);
        // druhá kóta nad prvou: o rozostup od nej; ďalšia vedľa: presne na úrovni už položenej
        await klik(...px(-3500, 2000)); await klik(...px(-500, 1700)); await klik(...px(-2000, 2790)); await W(500); await A.keyboard.press('Escape'); await W(150);
        n = await nove('kota'); chk('kóta: druhá o 250 nad prvou', n.length === 3 && n[2].body[2][1] === 2750, JSON.stringify(n[2]));
        await klik(...px(-5500, 1900)); await klik(...px(-4500, 1900)); await A.mouse.move(...px(-5000, 2540), {steps: 3}); await W(200); await snimka(A, 'k12f-kota-uroven'); await klik(...px(-5000, 2540)); await W(500); await A.keyboard.press('Escape'); await W(150);
        n = await nove('kota'); chk('kóta: nová presne na úrovni už položenej', n.length === 4 && n[3].body[2][1] === 2500, JSON.stringify(n[3])); await snimka(A, 'k12g-koty');
        // úprava hotovej kóty: odstup v paneli posunie celý rad; „Pridať ďalšie body“ pokračuje v rade; ťahanie za bod polohy
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(200); await klik(...px(-3000, 2500)); await W(300);
        const odst = await A.$('.rp input[aria-label="Odstup"]'); chk('kóta: vybratá má v paneli Odstup', !!odst); await odst.click({clickCount: 3}); await A.keyboard.type('250'); await A.keyboard.press('Enter'); await W(600);
        n = await nove('kota'); chk('kóta: zmena odstupu posunie celý rad', n[0].body[2][1] === 2250 && n[1].body[2][1] === 2250 && n[2].body[2][1] === 2750, JSON.stringify(n));
        await A.click('.rp [data-kota-dalej]'); await W(200); await klik(...px(-4000, 1950)); await W(500); await A.keyboard.press('Escape'); await W(150); n = await nove('kota');
        chk('kóta: do hotového radu sa dá pridať bod', n.length === 5 && n[4].body[2][1] === 2250, JSON.stringify(n[4]));
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(200); await klik(...px(-3000, 2250)); await W(300); await klik(...px(-2500, 2250)); await A.mouse.move(...px(-2500, 2990), {steps: 4}); await W(250); await snimka(A, 'k12h-kota-tahanie'); await klik(...px(-2500, 2990)); await W(600);
        n = await nove('kota'); chk('kóta: ťahanie polohy posunie rad na rozostup od inej kóty', n[0].body[2][1] === 3000 && n[1].body[2][1] === 3000 && n[4].body[2][1] === 3000, JSON.stringify(n)); await A.keyboard.press('Escape'); await W(200);
        await nastrojK('kotaR'); await klik(...px(-2000, -800)); await klik(...px(-1200, -800)); await W(600);
        n = await nove('kotaR'); chk('kóta polomeru', n.length === 1, JSON.stringify(n));
        await nastrojK('text'); await klik(...px(-3500, 3000)); await W(200); chk('text: políčko na písanie', !!(await A.$('.zp-text')));
        await A.keyboard.type('Pokus'); await W(150); await snimka(A, 'k12a-text-pisanie'); await A.keyboard.press('Enter'); await W(600);
        n = await nove('text'); chk('text: napísaný a uložený', n.length === 1 && n[0].t === 'Pokus' && !(await A.$('.zp-text')), JSON.stringify(n));
        await nastrojK('popis'); await klik(...px(-1000, 2300)); await klik(...px(-600, 2800)); await A.keyboard.type('Pozn'); await A.keyboard.press('Enter'); await W(600);
        n = await nove('popis'); chk('popis: šípka, koleno, text', n.length === 1 && n[0].t === 'Pozn' && n[0].body.length === 2, JSON.stringify(n));
        chk('popis: čiara neprečnieva za text (0,2 výšky písma)', await A.evaluate(async p => { const {tvar} = await import('/app/model/kresbaTvary.js'), {sirkaPisma} = await import('/app/spolocne/pismo.js'), c = tvar(p).ciary[0].B; return Math.abs(Math.abs(c[2][0] - c[1][0]) - sirkaPisma(p.t, p.vp) - 0.4 * p.vp) < 1; }, n[0]));
        await nastrojK('vyska'); await klik(...px(-1000, 3500)); await W(600);
        n = await nove('vyska'); chk('výšková kóta: úroveň podlažia', n.length === 1 && n[0].v === 0, JSON.stringify(n));
        await nastrojK('srafa'); await klik(...px(-1200, 600)); await klik(...px(-500, 600)); await klik(...px(-500, 1200)); await A.keyboard.press('Enter'); await W(600);
        n = await nove('srafa'); chk('šrafa: obrys a vzor', n.length === 1 && n[0].body.length === 3 && n[0].vzor === 'sikma', JSON.stringify(n));
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(450); await klik(...px(-900, 700)); await W(300); await A.click('.rp [data-vzory]'); await W(200);
        chk('šrafa: zoznam druhov s ukážkou (aj stavebné skupiny)', (await A.$$('.rp-zoz-plav [data-skupina]')).length >= 4 && await A.$$eval('.rp-zoz-plav [data-vzor]', E => E.length >= 4 && E.every(e => e.querySelector('svg'))) && !(await A.$('.rp [data-typy]')), String((await A.$$('.rp-zoz-plav [data-vzor]')).length));
        await snimka(A, 'k12d-srafy-zoznam'); { const g = await A.$$eval('.rp-zoz-plav [data-skupina]', E => E.map(e => e.dataset.skupina)); for (const k of g) { await A.click(`.rp-zoz-plav [data-skupina="${k}"]`); await W(60); if (await A.$('.rp-zoz-plav [data-vzor=murivo]')) break; } } await A.click('.rp-zoz-plav [data-vzor=murivo]'); await W(500);
        n = await nove('srafa'); chk('šrafa: výber murivo zo zoznamu', n[0].vzor === 'murivo', JSON.stringify(n)); await A.keyboard.press('Escape'); await W(450);
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(200); await snimka(A, 'k12b-kresba-nove');
        await klik(...px(-3300, 3080)); await W(300); chk('klik na text ho vyberie, text sa v paneli nepíše', /Text/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')) && !(await A.$('.rp [data-text]')));
        await A.keyboard.press('Escape'); await W(500); { const [x, y] = px(-3300, 3080); await A.mouse.click(x, y, {clickCount: 1}); await A.mouse.click(x, y, {clickCount: 2}); } await W(250);
        chk('dvojklik na text: píše sa priamo na ploche, na mieste textu', await A.evaluate(([x, y]) => { const v = document.querySelector('.zp-text'), r = v && v.getBoundingClientRect(); return !!v && v.value === 'Pokus' && Math.abs(r.left - x) < 3 && Math.abs(r.bottom - y) < 6; }, px(-3500, 3000)), JSON.stringify(await A.$eval('.zp-text', e => { const r = e.getBoundingClientRect(); return [r.left, r.bottom]; }).catch(() => null)));
        await A.keyboard.type('Zmena'); await W(200); await snimka(A, 'k12j-text-uprava'); await A.keyboard.press('Enter'); await W(500);
        chk('text: zmena dvojklikom na ploche', (await nove('text'))[0].t === 'Zmena'); await A.keyboard.press('Escape'); await W(150);
        const zoom = async d => { await A.mouse.move(540, 317); for (let i = 0; i < 12; i++) { await A.mouse.wheel({deltaY: d}); await W(100); } await W(700); }; await zoom(-100); await snimka(A, 'k12i-text-zblizka'); await zoom(100);
        await A.click('.zl-seg button:nth-child(2)'); await W(800); await snimka(A, 'k12c-kresba-nove-3d'); await A.click('.zl-seg button:first-child'); await W(700);
      }
      const vsetkaKresba = async () => (await subor()).model.prvky.filter(x => x.typ !== 'stena' && x.typ !== 'strecha');
      for (let i = 0; i < 30 && (await vsetkaKresba()).length; i++) await zpat(); chk('kresba: späť až po začiatok', (await vsetkaKresba()).length === 0, JSON.stringify(await vsetkaKresba()));
      await A.keyboard.press('Escape'); await W(150); }
    // výber steny klikom (stred spodnej steny), úprava hrúbky, zmazanie, späť
    await A.click('[data-nastroj~=vyber]'); await klik(...px(3000, 0)); 
    chk('výber steny: pravý panel', /Stena S1/.test(await A.$eval('.rp', e => e.textContent)), await A.$eval('.rp', e => e.textContent).catch(() => ''));
    await snimka(A, 'k3-vyber');
    chk('panel steny: časti Stena, Pomúrnica, Veniec a Základový pás, hrúbka × výška v jednom poli', await A.$$eval('.rp .rp-sk span', E => E.map(e => e.textContent).join()) === 'Stena,Pomúrnica,Veniec,Základový pás' && !!(await A.$('.rp .rp-dv input[aria-label="výška"]')), await A.$$eval('.rp .rp-sk span', E => E.map(e => e.textContent).join()));
    chk('panel steny ako schválená ukážka: hodnoty v jednom stĺpci, pravé okraje zarovnané, bez „mm“', await A.evaluate(() => { const R = [...document.querySelectorAll('.rp .rp-r:not(.rp-posun) > input:not(.rp-prep), .rp .rp-dv, .rp .rp-refr .rp-seg')].map(e => Math.round(e.getBoundingClientRect().right)), L = [...document.querySelectorAll('.rp .rp-r:not(.rp-posun) > input:not(.rp-prep), .rp .rp-dv, .rp .rp-refr .rp-seg')].map(e => Math.round(e.getBoundingClientRect().width)); return R.length >= 4 && R.every(x => Math.abs(x - R[0]) <= 1) && L.every(w => Math.abs(w - 128) <= 1) && !/\bmm\b/.test(document.querySelector('.rp').textContent.replace(/Posunúť o/, '')); }), await A.evaluate(() => JSON.stringify([...document.querySelectorAll('.rp .rp-r:not(.rp-posun) > input:not(.rp-prep), .rp .rp-dv, .rp .rp-refr .rp-seg')].map(e => [e.className, Math.round(e.getBoundingClientRect().right), Math.round(e.getBoundingClientRect().width)]))));
    await A.click('.rp [data-prepinac=Pomúrnica]'); await W(600); chk('prepínač Pomúrnica vypne pomúrnicu steny', !(await subor()).model.prvky.find(x => x.id === 's1').pom);
    await A.click('.rp [data-prepinac=Pomúrnica]'); await W(600); chk('prepínač Pomúrnica ju znova zapne (145 × 45)', JSON.stringify((await subor()).model.prvky.find(x => x.id === 's1').pom) === '{"s":145,"v":45}', JSON.stringify((await subor()).model.prvky.find(x => x.id === 's1').pom));
    await A.click('.rp input[aria-label="hrúbka"]', {clickCount: 3}); await A.keyboard.type('400'); await A.keyboard.press('Enter'); await W(700);
    p = await subor(); chk('hrúbka zmenená a uložená', p.model.prvky.find(x => x.id === 's1').t === 400);
    await A.keyboard.press('Delete'); await W(700); p = await subor(); chk('Delete zmaže', p.model.prvky.filter(x => x.typ === 'stena').length === 3);
    await W(3500); const dg = await A.evaluate(async () => JSON.parse(await (await (await window.__diag.getFileHandle('26ZK168-stav.json')).getFile()).text()));
    chk('diagnostika: súbor s krokmi (klik, kláves, nástroj, model) a celým projektom', dg.projekt.cislo === '26ZK168' && ['klik', 'klaves', 'nastroj', 'model', 'vyber'].every(c => dg.kroky.some(k => k.co === c)) && dg.kroky.some(k => k.co === 'model' && k.zmazane.includes('s1')) && dg.kroky.length <= 200 && !!dg.verzia, JSON.stringify(dg.kroky.slice(-5)));
    chk('diagnostika: najviac 200 krokov, najstaršie odpadnú', await A.evaluate(async () => { const {pridajKrok} = await import('/app/zakazka/diagnostika.js'), K = []; for (let i = 0; i < 250; i++) pridajKrok(K, {i}); return K.length === 200 && K[0].i === 50 && K[199].i === 249; }));
    await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(700); p = await subor(); chk('Ctrl+Z vráti', p.model.prvky.filter(x => x.typ === 'stena').length === 4);
    chk('späť/dopredu v lište', await A.evaluate(() => { const b = [...document.querySelectorAll('.zl-ib')]; return !b[0].disabled && !b[1].disabled; }));
    { // 2D výber ako v starej appke: okno zľava = celé vnútri, sprava = aj dotyk; klik pridá, Shift + klik odoberie; posun len stredným tlačidlom
      const tahaj = async (a, b, tl = 'left') => { await A.mouse.move(...a); await A.mouse.down({button: tl}); for (let k = 1; k <= 6; k++) await A.mouse.move(a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6); await W(80); await A.mouse.up({button: tl}); await W(250); };
      const nadpis = () => A.$eval('.rp', e => e.hidden ? '' : e.querySelector('.rp-h').textContent).catch(() => '');
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150);
      await tahaj(px(-1500, -1500), px(7500, 5500)); chk('okno zľava: všetko z otvorenej úrovne celé vnútri (4 steny)', await nadpis() === 'Vybraté 4', await nadpis());
      const rp = await A.$eval('.zp canvas', c => { const b = c.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }); chk('výber oknom: úchopy všetkých stien hneď viditeľné (4 rohy + 4 stredy)', (await uchopyNaPlatne(A, rp)).length >= 8, (await uchopyNaPlatne(A, rp)).length);
      await A.keyboard.press('Escape'); await W(150);
      await tahaj(px(-1000, -1000), px(3000, 5500)); chk('okno zľava: čiastočne zasiahnuté sa nevyberú (len ľavá stena)', /Stena S4/.test(await nadpis()), await nadpis());
      await A.keyboard.press('Escape'); await W(150);
      await tahaj(px(3200, 3700), px(2800, 4600)); chk('okno sprava: aj dotyk (horná stena; strecha je iná úroveň)', /Stena S3/.test(await nadpis()), await nadpis());
      const shiftKlik = async P => { await A.keyboard.down('Shift'); await klik(...P); await A.keyboard.up('Shift'); };
      await klik(...px(1500, 0)); chk('klik vyberie len túto stenu (predošlý výber sa zruší)', /Stena S1/.test(await nadpis()), await nadpis());
      await klik(...px(6000, 2000)); chk('klik na inú stenu: vybratá len tá', /Stena S2/.test(await nadpis()), await nadpis());
      await shiftKlik(px(3000, 0)); await shiftKlik(px(0, 2000)); chk('Shift + klik pridá (3 steny)', await nadpis() === 'Vybraté 3', await nadpis());
      await shiftKlik(px(3000, 0)); chk('Shift + klik na vybratú stenu ju odoberie', await nadpis() === 'Vybraté 2', await nadpis());
      await tahaj(px(-1000, -1000), px(3000, 5500)); chk('okno bez Shiftu: nový výber (len ľavá stena)', /Stena S4/.test(await nadpis()), await nadpis());
      await A.keyboard.down('Shift'); await tahaj(px(3200, 3700), px(2800, 4600)); await A.keyboard.up('Shift'); chk('Shift + okno pridá k výberu', await nadpis() === 'Vybraté 2', await nadpis());
      await klik(...px(-4000, -3000)); chk('klik mimo zruší výber', await nadpis() === '');
      { // 3D: Ctrl + ľavé ťahanie = výberové okno (otáča ľavé); kolízie sa dajú vypnúť; sklad reziva
        await A.click('.zl-seg button:nth-child(2)'); await W(600); await A.keyboard.down('Control'); await tahaj([R.x - 420, R.y - 250], [R.x + 420, R.y + 260]); await A.keyboard.up('Control'); chk('3D: Ctrl + okno zľava vyberie všetko vnútri', await nadpis() === 'Vybraté 5', await nadpis()); await snimka(A, 'k6b-okno-3d'); await A.keyboard.press('Escape'); await W(150);
        await A.click('.zl-seg button'); await W(500); await A.click('[data-kolizie]'); await W(200); await A.click('[data-kontrola-nastavenie]'); await W(150); await snimka(A, 'k6c-kolizie'); await A.click('[data-kolizie-model]'); await W(200); const vyp = await A.evaluate(() => JSON.parse(localStorage.getItem('lns_skratky')).kolizie === false); await A.click('[data-kolizie-model]'); chk('kolízie: červená v modeli sa dá vypnúť a zapnúť', vyp && await A.evaluate(() => JSON.parse(localStorage.getItem('lns_skratky')).kolizie === true)); await A.click('[data-kolizie]'); await W(150);
        await A.click('[data-panel=sklad]'); await W(400); await snimka(A, 'k6d-sklad'); chk('sklad: deliace body 470 … 4 970 a prierezy', /470 · 970 .* 4 970/.test((await A.$eval('[data-sklad-body]', e => e.textContent)).replace(/\u00a0/g, ' ')) && (await A.$$('[data-prierez]')).length >= 6); { const i = await A.$('.sk input[aria-label="Najväčšia výška"]'); await i.click(); await A.keyboard.type('2700'); await A.keyboard.press('Enter'); await W(700); } chk('sklad: prepravná výška sa uloží do projektu', (await subor()).model.rezivo.vyska === 2700, JSON.stringify((await subor()).model.rezivo)); await A.keyboard.press('Escape'); await W(200); await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(400); }
      const obr1 = () => A.screenshot({clip: {x: 400, y: 100, width: 500, height: 500}}).then(b => Buffer.from(b)), obr = async () => { let a = await obr1(); for (let i = 0; i < 15; i++) { await W(150); const b = await obr1(); if (b.equals(a)) return b; a = b; } return a; }, o0 = await obr();      // ustálený obraz
      await tahaj(px(8000, 8000), px(9000, 9000)); chk('ľavé ťahanie v 2D neposúva', (await obr()).equals(o0));
      await tahaj([R.x + 200, R.y + 200], [R.x + 260, R.y + 240], 'middle'); chk('stredné tlačidlo posúva', !(await obr()).equals(o0));
      await tahaj([R.x + 260, R.y + 240], [R.x + 200, R.y + 200], 'middle');
      // koliesko: zárez dnu a zárez von na tom istom mieste = presne pôvodný obraz (presný krok, bod pod kurzorom ostáva)
      const o1 = await obr(); await A.mouse.move(R.x + 120, R.y + 80); await A.mouse.wheel({deltaY: -100}); await W(600); const o2 = await obr(); await A.mouse.wheel({deltaY: 100}); await W(600);
      chk('koliesko 2D: zárez priblíži, opačný zárez vráti presne späť', !o2.equals(o1) && (await obr()).equals(o1)); }
    { // úpravy stien: úchop konca (napojený roh ide s ním), posun líca o vzdialenosť, hrúbka s lícom na mieste, kreslenie po líci
      const stena = async id => (await subor()).model.prvky.find(x => x.id === id), spat = async () => { await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(600); };
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(6000, 2000)); await W(200);
      chk('úchopy: vybratá stena S2', /Stena S2/.test(await A.$eval('.rp .rp-h', e => e.textContent)));
      await klik(...px(6000, 4000)); await A.mouse.move(...px(6000, 4800)); await W(150); await snimka(A, 'k7-uchop'); await A.keyboard.type('5000'); await A.keyboard.press('Enter'); await W(700);
      let s2 = await stena('s2'), s3 = await stena('s3');
      chk('úchop + 5000 Enter: koniec steny aj napojený roh', JSON.stringify(s2.b) === '[6000,5000]' && JSON.stringify(s3.a) === '[6000,5000]', JSON.stringify([s2.b, s3.a]));
      await spat(); await A.keyboard.press('Escape'); await W(150);
      // stredný úchop: posun celej steny (náhľad = skutočné steny), Esc zruší, číslo + Enter posunie o presnú hodnotu
      await klik(...px(3000, 0)); await W(200); await klik(...px(3000, 0)); await A.mouse.move(...px(3000, -900)); await W(250); await snimka(A, 'k7b-stred-uchop');
      chk('stredný úchop: popis posunu pri kurzore', /posun \d/.test(await A.$eval('.zp-tip', e => e.textContent)));
      await A.keyboard.press('Escape'); await W(500); chk('Esc zruší úpravu bez zmeny', JSON.stringify((await stena('s1')).a) === '[0,0]');
      await klik(...px(3000, 0)); await A.mouse.move(...px(3000, -900)); await W(150); await A.keyboard.type('500'); await A.keyboard.press('Enter'); await W(700);
      chk('stredný úchop + 500 Enter: stena aj napojené rohy o 500', JSON.stringify([(await stena('s1')).a, (await stena('s2')).a]) === '[[0,-500],[6000,-500]]', JSON.stringify([(await stena('s1')).a, (await stena('s2')).a]));
      await spat(); await A.keyboard.press('Escape'); await W(150);
      await klik(...px(3000, 0)); await W(200); await A.type('.rp input[aria-label="Posunúť o"]', '-500'); await A.keyboard.press('Enter'); await W(700);
      const s1 = await stena('s1'), s2b = await stena('s2'), s4 = await stena('s4');
      chk('posun líca o 500: stena aj rohy napojených stien', JSON.stringify([s1.a, s1.b, s2b.a, s4.b]) === '[[0,-500],[6000,-500],[6000,-500],[0,-500]]', JSON.stringify([s1.a, s1.b, s2b.a, s4.b]));
      await spat();
      await A.click('.rp [data-ref=p]'); await W(800); chk('čiara steny os → pravý líc: stena sa preloží (os o pol hrúbky 400)', JSON.stringify((await stena('s1')).a) === '[0,200]', JSON.stringify((await stena('s1')).a)); await A.click('.rp input[aria-label="hrúbka"]', {clickCount: 3}); await A.keyboard.type('500'); await A.keyboard.press('Enter'); await W(700);
      const s1b = await stena('s1'); chk('hrúbka 400 → 500 s pravým lícom na mieste: os o 50 dnu', s1b.t === 500 && s1b.ref === 'p' && JSON.stringify(s1b.a) === '[0,250]', JSON.stringify(s1b));      // S1 má 400 z predchádzajúcej kontroly
      await spat(); await spat(); await A.keyboard.press('Escape'); await W(150);
      { // Tab pri ťahaní konca steny (22. 12.): predĺži sa sama, susedná ostane; prepnutie je pri kurzore
        await A.keyboard.press('Escape'); await W(150); await klik(...px(3000, 0)); await W(200); await klik(...px(6000, 0)); await A.mouse.move(...px(7000, 0), {steps: 4}); await W(150);
        const t1 = await A.$eval('.zp-tip', e => e.textContent); await A.keyboard.press('Tab'); await W(150); const t2 = await A.$eval('.zp-tip', e => e.textContent); await snimka(A, 'k7f-stena-samostatne');
        await A.keyboard.type('7000'); await A.keyboard.press('Enter'); await W(700); const a1 = await stena('s1'), a2 = await stena('s2');
        chk('Tab: stena sa predĺži samostatne, susedná ostane', /so susednou/.test(t1) && /samostatne/.test(t2) && JSON.stringify([a1.b, a2.a]) === '[[7000,0],[6000,0]]', JSON.stringify([t1, t2, a1.b, a2.a])); await spat(); await A.keyboard.press('Escape'); await W(150); }
      { // šípka pomúrnice v pravouhlom rohu: pri vybratej S1 je na skrátenej S2; klik = S2 predĺžená, S1 skrátená
        await A.keyboard.press('Escape'); await W(150); await klik(...px(1500, 0)); await W(300); await snimka(A, 'k8c-sipky');
        await klik(...px(6000, 72 + 160 + 130)); await W(700); const s1p = (await stena('s1')).pom, s2p = (await stena('s2')).pom;
        chk('šípka pomúrnice v rohu: klik predĺži túto a skráti druhú', s2p.rohy && s2p.rohy.a === 'p' && s1p.rohy && s1p.rohy.b === 's', JSON.stringify([s1p, s2p]));
        await spat(); await A.keyboard.press('Escape'); await W(150); }
      { // pomúrnica ako samostatný prvok: v 2D druhý klik na vybratú stenu vyberie jej pomúrnicu; predĺženie, rozdelenie, naviazanie späť, zmazanie
        const pomS1 = async () => (await stena('s1')).pom, nad = () => A.$eval('.rp .rp-h', e => e.textContent).catch(() => '');
        await A.keyboard.press('Escape'); await W(150); await klik(...px(1500, 0)); await W(200); await klik(...px(1500, 0)); await W(300);
        chk('pomúrnica: druhý klik na vybratú stenu vyberie jej pomúrnicu', /Pomúrnica S1/.test(await nad()), await nad());
        chk('pomúrnica naviazaná (bez vlastných kusov)', !(await pomS1()).kusy);
        // kolízia: skrátená pomúrnica S2 (v rohu so staršou S1) predĺžená späť do rohu zasiahne do S1
        await A.keyboard.press('Escape'); await W(150); await klik(...px(6000, 1200)); await W(200); await klik(...px(6000, 1200)); await W(300);
        const pole0 = async (popis, hodn) => { for (const r of await A.$$('.rp-r')) if (await r.evaluate((e, p) => e.querySelector('span')?.textContent === p, popis)) { const inp = await r.$('input'); await inp.click({clickCount: 3}); await A.keyboard.type(hodn); await A.keyboard.press('Enter'); await W(700); return; } };
        await pole0('Predĺžiť začiatok', '300'); await snimka(A, 'k8b-kolizia');
        const okK = async () => { await A.click('[data-kolizie]'); await W(200); const t = await A.$eval('.kz', e => e.textContent); await A.click('[data-kolizie]'); await W(150); return t; };
        chk('kolízia: pomúrnica predĺžená do rohu je v okne kolízií s dôvodom, panel ostáva čistý', /Pomúrnica S1 × Pomúrnica S2|Pomúrnica S2 × Pomúrnica S1/.test(await okK()) && !/zasahuje|cez seba/.test(await A.$eval('.rp', e => e.textContent)), await okK());
        await spat(); await A.keyboard.press('Escape'); await W(150); await klik(...px(1500, 0)); await W(200); await klik(...px(1500, 0)); await W(300);
        const pole = async (popis, hodn) => { const i = await A.$$('.rp-r'); for (const r of i) { if (await r.evaluate((e, p) => e.querySelector('span')?.textContent === p, popis)) { const inp = await r.$('input'); await inp.click({clickCount: 3}); await A.keyboard.type(hodn); await A.keyboard.press('Enter'); await W(700); return; } } };
        chk('panel: podlažie prvku (dá sa zmeniť)', await A.$eval('.rp [data-podlazie-prvku]', e => e.value) === 'p1');
        await pole('Posun od osi', '-60'); let pm = await pomS1();      // 22. 12.: excentrický posun – ostáva naviazaná, konce napojené
        chk('pomúrnica: posun od osi ostáva naviazaná (e = −60), bez kolízie', pm.e === -60 && !pm.kusy && !/zasahuje/.test(await A.$eval('.rp', e => e.textContent)), JSON.stringify(pm)); await snimka(A, 'k8d-pom-excentricky');
        await spat(); await W(300); await A.keyboard.press('Escape'); await W(150);
        await A.mouse.move(...px(1500, 0)); await A.mouse.click(...px(1500, 0), {clickCount: 1}); await A.mouse.click(...px(1500, 0), {clickCount: 2}); await W(400);
        chk('dvojklik na stenu vyberie všetky steny', /Vybraté\s*4/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')), await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')); await snimka(A, 'k8e-dvojklik');
        await A.keyboard.press('Escape'); await W(150); await klik(...px(1500, 0)); await W(200); await klik(...px(1500, 0)); await W(300);
        await pole('Predĺžiť koniec', '500'); pm = await pomS1();
        chk('pomúrnica: predĺženie konca o 500 ju prevezme ako vlastný kus', pm.kusy && pm.kusy.length === 1 && Math.round(Math.hypot(pm.kusy[0].b[0] - pm.kusy[0].a[0], pm.kusy[0].b[1] - pm.kusy[0].a[1])) > 6000, JSON.stringify(pm));
        await snimka(A, 'k8a-pomurnica-panel'); await A.$eval('.rp [data-rozdel]', b => b.click()); await W(700); pm = await pomS1(); chk('pomúrnica: rozdelenie na 2 kusy (v strede)', pm.kusy && pm.kusy.length === 2, JSON.stringify(pm));
        await snimka(A, 'k8-pomurnica');
        await A.$eval('.rp [data-naviaz]', b => b.click()); await W(700); pm = await pomS1(); chk('pomúrnica: naviazať na stenu zruší ručné úpravy', pm && !pm.kusy, JSON.stringify(pm));
        chk('po naviazaní ostáva vybratá pomúrnica', /Pomúrnica S1/.test(await nad())); await A.keyboard.press('Delete'); await W(700); chk('pomúrnica: Delete zmaže len pomúrnicu, stena ostane', !(await pomS1()) && !!(await stena('s1')));
        for (let k = 0; k < 4; k++) await spat(); chk('pomúrnica: späť vráti pôvodný stav', JSON.stringify(await pomS1()) === JSON.stringify({s: 145, v: 45}), JSON.stringify(await pomS1()));
        await A.keyboard.press('Escape'); await W(150); }
      { // Shift + koliesko: os → ľavý → pravý líc pri vybratých stenách (viacero naraz) aj pri kreslení
        const shiftKoliesko = async (dy = 100) => { await A.mouse.move(...px(3000, 2000)); await A.keyboard.down('Shift'); await A.mouse.wheel({deltaY: dy}); await A.keyboard.up('Shift'); await W(500); };
        await klik(...px(3000, 0)); await A.keyboard.down('Shift'); await klik(...px(3000, 4000)); await A.keyboard.up('Shift'); await W(200); const y0 = (await stena('s1')).a[1];
        await shiftKoliesko(); const a1 = await stena('s1'), a3 = await stena('s3');
        chk('Shift + koliesko: obe vybraté steny na ľavý líc, stena sa preloží', a1.ref === 'l' && a3.ref === 'l' && a1.a[1] < y0, JSON.stringify([a1.ref, a3.ref, y0, a1.a]));
        chk('Shift + koliesko: prepínač v paneli ukazuje Ľavý líc', await A.$eval('.rp [data-ref=l]', b => b.classList.contains('on')));
        await spat(); await A.keyboard.press('Escape'); await W(150);
        await nastrojK('stena'); await W(150); await shiftKoliesko();
        chk('Shift + koliesko pri kreslení: Ľavý líc', await A.$eval('.rp [data-ref=l]', b => b.classList.contains('on')));
        await shiftKoliesko(-100); chk('Shift + koliesko späť: Os', await A.$eval('.rp [data-ref=os]', b => b.classList.contains('on')));
        await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); }
      await nastrojK('stena'); await W(150); chk('kreslenie steny: pomúrnica pre väzníky 145 × 45 predvolene', await A.$eval('.rp [data-pom=vazniky]', b => b.classList.contains('on')));
      await A.click('.rp [data-pom=klasika]'); await W(150); chk('pomúrnica pre klasiku: 140 × 140', await A.$eval('.rp [data-pom=klasika]', b => b.classList.contains('on')) && (await A.$$eval('.rp-r input', I => I.map(i => i.value))).includes('140'));
      await A.click('.rp [data-pom=vazniky]'); await W(150);
      await A.click('.rp [data-ref=l]'); await W(150);
      chk('čiara steny sa pamätá (ďalšie kreslenie začne ľavým lícom)', await A.evaluate(async () => (await import('/app/spolocne/skratky.js')).posledneLice() === 'l'));
      await klik(...px(-6000, -2000)); await A.mouse.move(...px(-4000, -2000 + 10)); await W(100); await A.keyboard.down('Shift'); await A.mouse.move(...px(-4000, -1990)); await W(100); await A.keyboard.type('3000'); await A.keyboard.press('Enter'); await A.keyboard.up('Shift'); await W(150);
      await A.keyboard.press('Escape'); await W(700); const nw = (await subor()).model.prvky.filter(x => x.typ === 'stena').slice(-1)[0];
      chk('kreslenie po ľavom líci: os o polovicu hrúbky vedľa', JSON.stringify([nw.a, nw.b, nw.ref]) === '[[-6000,-2150],[-3000,-2150],"l"]', JSON.stringify([nw.a, nw.b, nw.ref]));
      // ďalšia stena po líci zo rohu líca voľného konca = roh L (osi sa stretnú), nie posunutá vedľa
      await klik(...px(-3000, -2000)); await A.mouse.move(...px(-3000, -500), {steps: 3}); await W(200); await snimka(A, 'k10-roh-nahlad'); await klik(...px(-3000, -500)); await A.keyboard.press('Escape'); await W(700);
      const [w1, w2] = (await subor()).model.prvky.filter(x => x.typ === 'stena').slice(-2);
      chk('kreslenie po líci z rohu líca: roh L so stenou', JSON.stringify(w1.b) === JSON.stringify(w2.a) && JSON.stringify(w2.a) === "[-2850,-2150]", JSON.stringify([w1.a, w1.b, w2.a, w2.b]));
      // koniec steny pustený úchopom na roh líca voľného konca inej steny = roh L (21. 12. používateľ: „pri opätovnom spájaní sa to nespojilo“)
      await spat(); await A.click('.rp [data-ref=os]'); await W(150);
      await klik(...px(-2000, -1000)); await A.mouse.move(...px(-2000, 500), {steps: 3}); await klik(...px(-2000, 500)); await A.keyboard.press('Escape'); await W(500);
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await klik(...px(-2000, -300)); await W(300);
      await A.mouse.move(...px(-2000, -1000)); await A.mouse.down(); await A.mouse.up(); await A.mouse.move(...px(-2900, -1900), {steps: 4}); await A.mouse.move(...px(-3000, -2000), {steps: 2}); await W(200); await A.mouse.click(...px(-3000, -2000)); await W(700);
      const [v1, v2] = (await subor()).model.prvky.filter(x => x.typ === 'stena').slice(-2);
      chk('úchop steny pustený na roh inej steny = spojené (roh L)', JSON.stringify(v1.b) === JSON.stringify(v2.a), JSON.stringify([v1.a, v1.b, v2.a, v2.b]));
      for (let i = 0; i < 6 && (await subor()).model.prvky.filter(x => x.typ === 'stena').length > 4; i++) await spat();
      await A.keyboard.press('Escape'); await W(150); await A.keyboard.press('Escape'); await W(150); }
    { // Skratky: pravé tlačidlo = Enter (koniec príkazu), znova pravé = posledný príkaz
      const prave = async (x, y) => { await A.mouse.move(x, y); await W(60); await A.mouse.down({button: 'right'}); await A.mouse.up({button: 'right'}); await W(250); };
      const akt = () => A.$eval('.zd [data-nastroj].on', b => b.dataset.nastroj.split(' ')[0]);
      await nastrojK('stena'); await prave(...px(1000, -2000)); chk('skratky predvolene vypnuté – pravé nič neukončí', await akt() === 'stena');
      await A.evaluate(() => localStorage.setItem('lns_skratky', JSON.stringify({pravyEnter: true, pravyOpakuj: true})));
      await klik(...px(0, -1500)); await klik(...px(3000, -1500)); await prave(...px(3000, -1500));
      chk('pravé = Enter: stena hotová, príkaz ukončený', await akt() === 'vyber' && (await subor()).model.prvky.filter(x => x.typ === 'stena').length === 5);
      await prave(...px(1000, -2500)); chk('znova pravé = posledný príkaz (Stena)', await akt() === 'stena'); await A.keyboard.press('Escape'); await nastrojK('strecha'); await A.keyboard.press('Escape'); await W(150); await prave(...px(1000, -2500)); chk('pravé tlačidlo strešnú rovinu nezopakuje', await akt() === 'vyber', await akt()); await nastrojK('stena');
      await A.keyboard.press('Escape'); await W(100); await A.keyboard.press('Escape'); await W(100); await klik(...px(3000, 4000)); await W(200); await klik(...px(6000, 4000)); await A.mouse.move(...px(7000, 4500)); await W(200);
      await prave(...px(7000, 4500)); chk('pravé počas úpravy úchopom (2D): úprava skončí bez zmeny', JSON.stringify((await subor()).model.prvky.find(x => x.id === 's3').a) === '[6000,4000]' && !(await A.$eval('.zp-tip', e => !e.hidden)));
      await A.keyboard.press('Escape'); await W(100); await nastrojK('stena'); await W(100);
      await klik(...px(0, -3500)); await A.mouse.move(...px(2000, -3500)); await W(150); await prave(...px(2000, -3500));
      chk('pravé počas ťahania steny: príkaz skončí, úsek sa zahodí', await akt() === 'vyber' && (await subor()).model.prvky.filter(x => x.typ === 'stena').length === 5);
      await prave(...px(1000, -2500)); await klik(...px(0, -3500)); await A.mouse.move(...px(2000, -3500)); await W(150); await A.keyboard.press('Enter'); await W(250);
      chk('Enter (klávesa) počas ťahania steny: príkaz skončí', await akt() === 'vyber');
      const orto = () => A.$eval('[data-pomocka=orto]', b => b.classList.contains('on')), o0 = await orto();
      await A.keyboard.press('F8'); await W(150); const o1 = await orto(); await A.keyboard.press('F8'); await W(150);
      chk('F8 prepína orto', o1 === !o0 && (await orto()) === o0);
      // Shift = smer X, dĺžka podľa záchytného bodu (roh 6000,4000) → koniec steny (6000, 1000); Ctrl = smer Y → (−2000, 4000)
      const posledna = async () => (await subor()).model.prvky.filter(x => x.typ === 'stena').slice(-1)[0];
      await nastrojK('stena'); await klik(...px(-2000, 1000)); await A.keyboard.down('Shift'); await A.mouse.move(...px(6000, 4000)); await W(150); await snimka(A, 'k6-shift-vodidlo'); chk('kreslenie steny: bordová kreslená čiara (ako líc vybratej steny)', await A.evaluate(async b => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = new OffscreenCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, i.width, i.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - 176) < 25 && Math.abs(d[k + 1] - 58) < 25 && Math.abs(d[k + 2] - 72) < 25) n++; return n > 20; }, await A.screenshot({encoding: 'base64'})));
      chk('kurzor plochy: nitkový kríž', /kriz\.svg/.test(await A.$eval('.zp canvas', c => getComputedStyle(c).cursor))); await klik(...px(6000, 4000)); await A.keyboard.up('Shift');
      await A.keyboard.press('Escape'); await W(700); let w = await posledna();
      chk('Shift: smer X, dĺžka podľa záchytného bodu', JSON.stringify([w.a, w.b]) === '[[-2000,1000],[6000,1000]]', JSON.stringify([w.a, w.b]));
      // Stena ostala zapnutá (Esc ukončil len reťaz)
      await klik(...px(-2000, 1000)); await A.keyboard.down('Control'); await A.mouse.move(...px(0, 4000)); await W(150); await klik(...px(0, 4000)); await A.keyboard.up('Control');
      await A.keyboard.press('Escape'); await W(700); w = await posledna();
      chk('Ctrl: smer Y, dĺžka podľa záchytného bodu', JSON.stringify([w.a, w.b]) === '[[-2000,1000],[-2000,4000]]', JSON.stringify([w.a, w.b]));
      for (let i = 0; i < 2; i++) { await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(300); } await W(500);
      await A.keyboard.press('Escape');
      await A.keyboard.press('Escape'); await W(200); await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(700);
      await A.evaluate(() => localStorage.removeItem('lns_skratky')); }
    await A.click('.zl-seg button:nth-child(2)'); await W(400); await A.click('[data-pohlad=cely]'); await W(700); await snimka(A, 'k2-3d');
    await kartaLavy('prvky'); await A.$$eval('.lp-r', R => { const r = R.find(x => /strešné roviny/i.test(x.textContent)); r.querySelector('[data-vid]').click(); }); await W(500); await snimka(A, 'k2c-3d-rohy');
    { // 3D (strecha skrytá): klik na pomúrnicu vyberie len ju; vybratá ostáva plná – snímka
      let naj = null; for (let y = 440; y <= 500; y += 2) { await A.mouse.click(685, y); await W(300); const t = await A.$eval('.rp .rp-h', e => e.textContent).catch(() => ''); if (/Pomúrnica S1/.test(t)) { naj = t; break; } }
      await snimka(A, 'k7e-3d-pomurnica'); chk('3D: klik na pomúrnicu vyberie len ju', !!naj); await A.keyboard.press('Escape'); await W(200); } await A.mouse.move(470, 540); for (let i = 0; i < 6; i++) { await A.mouse.wheel({deltaY: -100}); await W(60); } await W(900); await snimka(A, 'k2d-roh-zblizka'); await A.click('[data-pohlad=cely]'); await W(700);
    await A.$$eval('.lp-r', R => { const r = R.find(x => /strešné roviny/i.test(x.textContent)); r.querySelector('[data-vid]').click(); }); await A.keyboard.press('Escape'); await W(300);
    chk('plné telesá: všetky plochy lícom von (aj teleso v smere hodín)', await A.evaluate(async () => { const {hranol} = await import('/app/zakazka/murivo3d.js'), {obrys} = await import('/app/model/obrys.js');
      return [[[0, -150], [0, 150], [5850, 150], [6150, -150]], [[0, -150], [6150, -150], [5850, 150], [0, 150]]].every(B => { const {plochy} = hranol(B, 0, 100, obrys([B])[0]), p = plochy.attributes.position.array, c = [B.reduce((s, q) => s + q[0], 0) / B.length / 1000, B.reduce((s, q) => s + q[1], 0) / B.length / 1000, 0.05];
        for (let i = 0; i < p.length; i += 9) { const A = [p[i], p[i + 1], p[i + 2]], Bv = [p[i + 3], p[i + 4], p[i + 5]], C = [p[i + 6], p[i + 7], p[i + 8]], u = Bv.map((x, k) => x - A[k]), v = C.map((x, k) => x - A[k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], t = [0, 1, 2].map(k => (A[k] + Bv[k] + C[k]) / 3 - c[k]);
          if (n[0] * t[0] + n[1] * t[1] + n[2] * t[2] <= 0) return false; } return true; }); }));
    chk('výber nemení podstatu prvku: plné ostane plné, priesvitné priesvitné (2D aj 3D)', await A.evaluate(async () => { const {VZHLAD: V} = await import('/app/zakazka/materialy.js');
      return ['3d', '2d'].every(k => { const M = V[k].MAT; return [['stena', 'vyber'], ['pom', 'vyberPom'], ['drevo', 'vyberPom'], ['strecha', 'vyberStrechy']].every(([a, b]) => !!M[a].transparent === !!M[b].transparent); }); }));
    chk('vzhľad ako v starej appke: stena priesvitná sivá bez textúry, pomúrnica plná, v 2D presné farby', await A.evaluate(async () => { const {VZHLAD: V} = await import('/app/zakazka/materialy.js'), a = V['3d'].MAT, b = V['2d'].MAT;
      return a.stena.color.getHex() === 0x6B737D && a.stena.opacity === 0.32 && !a.stena.map && a.pom.color.getHex() === 0x9C948A && !a.pom.map && !a.pom.transparent && b.pom.color.getHex() === 0xA1A19F && V['2d'].HRANA.stena.color.getHex() === 0x667480; }));
    { // koliesko pri stene: približuje sa k stene pod kurzorom – pod kurzorom ostáva stena (nie pozadie za ňou)
      const farba = async ([x, y]) => { const b64 = await A.screenshot({encoding: 'base64'});      // celá snímka – výrez 1 × 1 občas zachytil plátno prázdne
        return A.evaluate(async (b, x, y) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = new OffscreenCanvas(1, 1), g = c.getContext('2d'); g.drawImage(i, -x, -y); return [...g.getImageData(0, 0, 1, 1).data.slice(0, 3)]; }, b64, x, y); };
      const pozadie = f => Math.max(...f) < 45;      // tmavá plocha
      const r0 = await A.evaluate(() => { const r = document.querySelector('.zp canvas').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
      let bod = null, pred = null;      // prvý bod na stene (nie pozadie) v strednom stĺpci
      for (const k of [0.7, 0.65, 0.75, 0.6, 0.55, 0.8, 0.5]) { const b = [Math.round(r0[0] + r0[2] / 2), Math.round(r0[1] + r0[3] * k)], f = await farba(b); if (!pozadie(f)) { bod = b; pred = f; break; } }
      chk('koliesko pri stene: stena na obraze', !!bod); bod = bod || [Math.round(r0[0] + r0[2] / 2), Math.round(r0[1] + r0[3] * 0.7)]; pred = pred || [0, 0, 0];
      await A.mouse.move(...bod); for (let i = 0; i < 8; i++) { await A.mouse.wheel({deltaY: -100}); await W(80); } await W(900); await snimka(A, 'k2b-koliesko-stena');
      const po = await farba(bod);
      chk('koliesko pri stene: stena ostáva pod kurzorom', !pozadie(pred) && !pozadie(po), JSON.stringify([pred, po]));
      await A.click('[data-pohlad=cely]'); await W(700);
      { // koliesko tesne vedľa väzníka: za ním je ďaleko stena, pred ním strešná rovina – približuje sa k väzníku, neprekročí ho
        const v = await A.evaluate(async () => { const T = await import('/app/vendor/three.module.min.js'), {scena} = await import('/app/zakazka/scena.js'), cakaj = ms => new Promise(r => setTimeout(r, ms)), box = document.createElement('div'); box.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:600px;z-index:999'; document.body.append(box);
          const S = scena(box), el = box.querySelector('canvas'), M = new T.MeshBasicMaterial({side: T.DoubleSide}), out = {}, drevo = new T.Mesh(new T.BoxGeometry(0.05, 0.2, 0.2), M), stena = new T.Mesh(new T.BoxGeometry(60, 60, 0.3), M), rovina = new T.Mesh(new T.PlaneGeometry(60, 60), M); rovina.userData.strecha = true;
          S.vrstva.add(drevo, stena, rovina); S.domov(new T.Box3(new T.Vector3(-4, -4, -4), new T.Vector3(4, 4, 4))); await cakaj(100);
          const stred = [400, 300], kam = new T.Vector3(); { const s = new T.Vector3(Math.cos(0.62) * Math.cos(-Math.PI * 0.62), Math.cos(0.62) * Math.sin(-Math.PI * 0.62), Math.sin(0.62)); stena.position.copy(s).multiplyScalar(-40); stena.lookAt(kam); rovina.position.copy(s).multiplyScalar(3); rovina.lookAt(kam); }
          const px = () => { const a = S.naObrazovku(new T.Vector3(0, 0, -0.1)), b = S.naObrazovku(new T.Vector3(0, 0, 0.1)); return Math.hypot(a[0] - b[0], a[1] - b[1]); }, p0 = px(); let max = 0;
          for (let i = 0; i < 16; i++) { el.dispatchEvent(new WheelEvent('wheel', {clientX: stred[0] + 8, clientY: stred[1], deltaY: -100, cancelable: true})); await cakaj(60); max = Math.max(max, px()); } await cakaj(500); max = Math.max(max, px()); S.zrus(); box.remove(); return {p0, max}; });
        chk('3D: koliesko tesne vedľa väzníka ho priblíži, neprekročí', v.max > 80 && v.p0 < 20, JSON.stringify(v)); }
      { // otáčanie a medze: po priblížení k stene sa točí okolo nej (ostane pod kurzorom), model sa nedá odsunúť ani oddialiť preč
        const v = await A.evaluate(async () => { const T = await import('/app/vendor/three.module.min.js'), {scena} = await import('/app/zakazka/scena.js'), cakaj = ms => new Promise(r => setTimeout(r, ms)), box = document.createElement('div'); box.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:600px;z-index:999'; document.body.append(box);
          const S = scena(box), el = box.querySelector('canvas'), dom = new T.Mesh(new T.BoxGeometry(10, 6, 5), new T.MeshBasicMaterial()); dom.position.set(100, 50, 2.5); S.vrstva.add(dom); const obal = new T.Box3().setFromObject(S.vrstva); S.domov(obal); await cakaj(100);
          el.setPointerCapture = el.releasePointerCapture = () => {}; const ev = (t, x, y, b) => el.dispatchEvent(new PointerEvent(t, {clientX: x, clientY: y, button: b, ctrlKey: false, pointerId: 1, bubbles: true})), kol = (x, y, d) => el.dispatchEvent(new WheelEvent('wheel', {clientX: x, clientY: y, deltaY: d, cancelable: true}));
          const tah = (x, y, dx, dy, b, n = 20) => { ev('pointerdown', x, y, b); for (let i = 1; i <= n; i++) ev('pointermove', x + dx * i / n, y + dy * i / n, b); ev('pointerup', x + dx, y + dy, b); }, pod = (x, y) => { const z = S.zasahy({clientX: x, clientY: y}, [dom])[0]; return z && z.point; }, vidno = () => { const L = [0, 1, 2, 3, 4, 5, 6, 7].map(i => S.naObrazovku(new T.Vector3(i & 1 ? obal.max.x : obal.min.x, i & 2 ? obal.max.y : obal.min.y, i & 4 ? obal.max.z : obal.min.z))), r = k => [Math.min(...L.map(p => p[k])), Math.max(...L.map(p => p[k]))], [a, b] = r(0), [c, d] = r(1); return {je: b > 0 && a < 800 && d > 0 && c < 600, vel: Math.max(b - a, d - c)}; };
          const st = S.naObrazovku(new T.Vector3(100, 50, 2.5)); tah(700, 40, 150, 60, 0); const st2 = S.naObrazovku(new T.Vector3(100, 50, 2.5)), stred = Math.hypot(st[0] - st2[0], st[1] - st2[1]); S.domov(obal);
          for (let i = 0; i < 14; i++) { kol(430, 300, -100); await cakaj(30); } await cakaj(500); const P = pod(430, 300); if (!P) return {chyba: 'bod'}; tah(430, 300, 200, 30, 0); const Q = S.naObrazovku(P), bod = Math.hypot(Q[0] - 430, Q[1] - 300);
          const V = {}; for (const k of ['3d', '2d']) { S.domov(obal); S.pohlad(k); for (let i = 0; i < 12; i++) tah(400, 300, 380, 280, 1, 4); const p = vidno(); for (let i = 0; i < 60; i++) kol(100, 100, 100); await cakaj(900); V[k] = [p.je, vidno()]; } S.zrus(); box.remove(); return {stred, bod, V}; });
        chk('3D: celý model na obraze sa točí okolo svojho stredu', v.stred < 1, JSON.stringify(v)); chk('3D: po priblížení sa točí okolo miesta pod kurzorom', v.bod < 1, JSON.stringify(v));
        chk('2D aj 3D: model sa nedá odsunúť mimo obrazu ani oddialiť na bodku', !!v.V && ['3d', '2d'].every(k => v.V[k][0] && v.V[k][1].je && v.V[k][1].vel > 25), JSON.stringify(v)); }
      { // otáčanie dookola aj cez vrch a zospodu; po celej otáčke ten istý obraz (0,006 rad na px)
        const obr = () => A.screenshot({clip: {x: r0[0] + 400, y: r0[1] + 60, width: 500, height: 560}, encoding: 'base64'}), o1 = await obr(), X = r0[0] + 640;
        const ty = async d => { const y = r0[1] + 60; for (let z = d; z > 0; z -= 500) { await A.mouse.move(X, y); await A.mouse.down(); await A.mouse.move(X, y + 5); await A.mouse.move(X, y + Math.min(500, z), {steps: 5}); await A.mouse.up(); } await A.mouse.move(5, 5); await W(400); };
        await ty(524); await snimka(A, 'k7c-3d-zospodu'); const o2 = await obr(); await ty(523); const o3 = await obr();
        const rozdiel = (a, b) => A.evaluate(async (a, b) => { const D = []; for (const x of [a, b]) { const i = new Image(); i.src = 'data:image/png;base64,' + x; await i.decode(); const c = new OffscreenCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); D.push(g.getImageData(0, 0, i.width, i.height).data); } let n = 0; for (let k = 0; k < D[0].length; k += 4) if (Math.abs(D[0][k] - D[1][k]) > 60) n++; return n / (D[0].length / 4); }, a, b);
        const p = await rozdiel(o1, o2), c = await rozdiel(o1, o3); chk('3D: otočenie o 360° aj cez vrch (polovica = iný pohľad, celá = pôvodný)', p > c * 2 && c < 0.03, [p, c].join()); await A.click('[data-pohlad=cely]'); await W(700); }
      { // koliesko nad prázdnom pri vodorovnom pohľade: jeden zárez = malý krok (22. 12.: bral sa bod na zemi ďaleko za domom)
        const X = r0[0] + 640, y = r0[1] + 300; await A.mouse.move(X, y); await A.mouse.down(); await A.mouse.move(X, y - 5); await A.mouse.move(X, y - 95, {steps: 5}); await A.mouse.up(); await A.mouse.move(X, y - 60); await W(400);
        const sirka = () => A.screenshot({encoding: 'base64'}).then(b => A.evaluate(async (b, x0, y0) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = new OffscreenCanvas(600, 620), g = c.getContext('2d'); g.drawImage(i, -x0, -y0); const d = g.getImageData(0, 0, 600, 620).data; let a = 1e9, z = 0; for (let k = 0; k < d.length; k += 4) if (d[k] > 88 && Math.abs(d[k] - d[k + 2]) < 90) { const x = (k / 4) % 600; a = Math.min(a, x); z = Math.max(z, x); } return z - a; }, b, r0[0] + 340, r0[1] + 60));
        const s0 = await sirka(); await snimka(A, 'k7c2-vodorovne'); for (const [dx, dy] of [[0, -60], [0, 20], [150, -80]]) { await A.mouse.move(X + dx, y + dy); await A.mouse.wheel({deltaY: 100}); await W(700); } const s1 = await sirka(), pomer = s0 / s1; chk('koliesko nad prázdnom: krok primeraný (3 zárezy ≈ × 1,8)', pomer > 1.3 && pomer < 2.4, [s0, s1].join()); await A.click('[data-pohlad=cely]'); await W(700); }
      // 2D = 3D: aj v 3D klik vyberie stenu, úchopy sa ukážu, ťahanie ukazuje náhľad, Esc zruší bez zmeny
      const uchopyNaObraze = () => uchopyNaPlatne(A, r0, 100);
      const pred3 = JSON.stringify((await subor()).model.prvky);
      await A.click('[data-nastroj~=vyber]'); await A.keyboard.press('Escape'); await W(150); await A.mouse.click(...bod); await W(300);
      chk('3D: klik vyberie stenu', /Stena S/.test(await A.$eval('.rp .rp-h', e => e.textContent).catch(() => '')));
      await snimka(A, 'k7d-3d-vyber'); const B = await uchopyNaObraze(); chk('3D: úchopy vybratej steny sú na obraze', B.length > 0, B.length);
      if (B.length) { const g = [r0[0] + B[0][0], r0[1] + B[0][1]]; await A.mouse.move(...g); await W(150);
        chk('3D: nad úchopom ostáva nitkový kríž', await A.$eval('.zp canvas', c => getComputedStyle(c).cursor) !== 'move');
        // klik na úchop a malý pohyb: bod neodskočí (ťahá sa vo výške úchopu, nie na podlahe)
        await A.mouse.click(...g); await A.mouse.move(g[0] + 3, g[1] + 2, {steps: 2}); await W(150); await A.mouse.click(g[0] + 3, g[1] + 2); await W(600);
        const P0 = JSON.parse(pred3), P1 = (await subor()).model.prvky, skok = Math.max(0, ...P1.filter(p => p.typ === 'stena').flatMap(w => { const v = P0.find(x => x.id === w.id); return [Math.hypot(w.a[0] - v.a[0], w.a[1] - v.a[1]), Math.hypot(w.b[0] - v.b[0], w.b[1] - v.b[1])]; }));
        chk('3D: úchop po kliknutí neodskočí (malý pohyb myši = malá zmena)', skok < 200, Math.round(skok) + ' mm');
        if (JSON.stringify(P1) !== pred3) { await A.keyboard.down('Control'); await A.keyboard.press('z'); await A.keyboard.up('Control'); await W(600); }      // bez zmeny nie je krok späť
        chk('3D: späť vráti úpravu', JSON.stringify((await subor()).model.prvky) === pred3);
        await A.mouse.click(...g); await A.mouse.move(g[0] + 40, g[1] + 30, {steps: 4}); await W(250); await snimka(A, 'k7c-3d-uchop');
        chk('3D: pri ťahaní úchopu popis pri kurzore', /\d/.test(await A.$eval('.zp-tip', e => e.textContent)));
        await A.keyboard.press('Escape'); await W(500); chk('3D: Esc zruší úpravu bez zmeny', JSON.stringify((await subor()).model.prvky) === pred3); }
      await A.keyboard.press('Escape'); await W(150); }
    // ľavý panel: prvky (počty, skryť), podlažia (+), hladiny (+)
    await kartaLavy('prvky');
    chk('prvky: bez počtov v riadkoch', !/murované steny\d/i.test(await A.$eval('.lp-telo', e => e.textContent)));
    { const D = () => A.$$eval('.lp-telo [data-druh]', R => R.map(r => r.dataset.druh)), d0 = (await A.click('[data-rozsah=uroven]'), await W(200), await D()); await A.click('[data-rozsah=vsetko]'); await W(200); const d1 = await D(); chk('prvky: len to, čo je nakreslené – na otvorenej úrovni, alebo v celom dome zhora nadol', d0.join() === 'stena,pom' && d1.join() === 'strecha,stena,pom', d0.join() + ' / ' + d1.join()); }
    const pocty = () => A.$$eval('.lp-telo [data-druh]', R => R.map(r => { const n = r.nextElementSibling, v = n && n.querySelector('[data-vsetky] b'); return r.dataset.druh + ':' + (v ? v.textContent.trim() : n && n.matches('.lp-uprava') ? n.querySelectorAll('.lp-pr').length : '-'); }).join());
    for (let i = 0; i < 8; i++) { const b = await A.$('.lp-telo .lp-roz:not(.otv)'); if (!b) break; await b.click(); await W(120); }
    let t = await pocty();
    chk('prvky: počet až v rozbalení (4 steny, 4 pomúrnice, 1 strecha)', /stena:4 ×/.test(t) && /pom:4 ×/.test(t) && /strecha:1/.test(t), t);
    { const G = await A.$$eval('.lp-telo [data-druh=stena] + .lp-uprava .lp-pr:not([data-vsetky])', L => L.map(e => e.textContent.replace(/\s/g, ' '))); chk('prvky: rovnaké steny sú jeden riadok s počtom', G.length < 4 && G.some(t => /^300 × 2800 · .*mm ?2 ×$/.test(t)), G.join('|')); await A.$$eval('.lp-telo [data-druh=stena] + .lp-uprava .lp-pr:not([data-vsetky])', L => L.find(e => /×$/.test(e.textContent)).click()); await W(200); chk('prvky: klik na skupinu vyberie všetky', /Vybraté\s*2/.test(await A.$eval('.rp', e => e.textContent))); await A.keyboard.press('Escape'); await W(200); }
    chk('prvky: názvy druhov sa zmestia celé', await A.$$eval('.lp-telo [data-druh] .lp-meno', N => N.every(e => e.scrollWidth <= e.clientWidth)), await A.$$eval('.lp-telo [data-druh] .lp-meno', N => N.filter(e => e.scrollWidth > e.clientWidth).map(e => e.textContent).join()));
    chk('prvky: v riadku oko, len tento a zámok', !!(await A.$('.lp-telo .lp-r [data-vid=stena]')) && !!(await A.$('.lp-telo .lp-r [data-len=stena]')) && !!(await A.$('.lp-telo .lp-r [data-zamok=stena]')));
    await A.$eval('.lp-telo [data-zamok=stena]', i => i.click()); await W(200); chk('zámok v riadku zamkne druh', await A.evaluate(() => !!document.querySelector('.lp-telo [data-zamok=stena].on'))); await A.$eval('.lp-telo [data-zamok=stena]', i => i.click()); await W(200);
    await A.$eval('.lp-telo [data-len=pom]', i => i.click()); await W(300); await snimka(A, 'k4b-len-pom'); chk('len tento: ostatné druhy skryté', await A.evaluate(() => !!document.querySelector('.lp-telo [data-len=pom].on') && !!document.querySelector('.lp-r.otv [data-len=pom].on, .lp-r [data-len=pom].on'))); await A.$eval('.lp-telo [data-len=pom]', i => i.click()); await W(200);
    await snimka(A, 'k4-prvky');
    await A.click('.lp-cip[data-podlazie=p1]', {clickCount: 2}); await W(200); await A.click('.lp-plus'); await W(600); p = await subor();
    chk('nové podlažie 2.NP na +2 800', p.model.podlazia.length === 2 && p.model.podlazia[1].z === 2800, JSON.stringify(p.model.podlazia));
    chk('dolná lišta bez výberu podlažia (je v ľavej lište)', !(await A.$('.zd-pod')) && (await A.$$('.lp-cip[data-podlazie]')).length === 2);
    await A.click('[data-siroka]'); await W(200); chk('lišta: podlažia sa rozbalia na názvy a úrovne', /2\.NP/.test(await A.$eval('.lp-cipy', e => e.textContent)) && (await A.$eval('.lp', e => Math.round(e.getBoundingClientRect().width))) > 150);
    await snimka(A, 'k0b-lista-siroka'); await A.click('[data-siroka]'); await W(200);
    chk('karta Podlažia: najvyššie hore (ako lišta)', /2\.NP[\s\S]*1\.NP/.test(await A.$eval('.lp-telo', e => e.textContent)));
    chk('ľavá lišta: čipy podlaží (najvyššie hore), aktívne zvýraznené', (await A.$$eval('.lp-cip[data-podlazie]', B => B.map(b => b.textContent + (b.classList.contains('on') ? '*' : '')).join())) === '2*,1');
    await A.click('.lp-cip[data-podlazie=p1]'); await W(300); chk('klik na čip = aktívne podlažie', await A.$eval('.lp-cip.on[data-podlazie]', b => b.dataset.podlazie) === 'p1'); await A.click('.lp-cip[data-podlazie=p2]'); await W(300);
    await kartaLavy('prvky'); t = await pocty(); chk('prvky: celý dom ukáže všetko aj z iných podlaží', /stena:4 ×/.test(t), t); await A.click('[data-rozsah=uroven]'); await W(200); t = await pocty(); chk('prvky: len otvorené podlažie (2.NP je prázdne)', t === '', t);
    { // J4 (21. 12. používateľ): režim Spoje = čip aktívneho podlažia + použité značky, vedľa karta s knižnicou; šípka ostáva na mieste (samotné spoje skúša spoje.test.mjs)
      const sip = () => A.$eval('[data-siroka]', b => Math.round(b.getBoundingClientRect().top)), s0 = await sip();
      await A.click('[data-rezim=spoje]'); await W(300);
      chk('spoje: jeden čip podlažia (aktívne) a karta s knižnicou', (await A.$$eval('.lp-cip[data-podlazie]', B => B.map(b => b.dataset.podlazie).join())) === 'p2' && await A.$eval('.lp-vys', e => e.hidden) && await A.$eval('.lp-vys.spj', e => !e.hidden && e.querySelectorAll('.spj-r').length > 35));
      await A.$eval('.spj-r[data-kod=B01] .spj-vezmi', b => b.click()); await W(200); chk('spoje: klik na riadok = značka v ruke (aj v úzkej lište)', await A.$eval('.lp-sym[data-symbol=B01]', b => b.classList.contains('on')));
      await A.click('[data-siroka]'); await W(200); await snimka(A, 'k0c-spoje-siroka'); chk('spoje: rozbalené – značka s názvom', /2 skrutky hore/.test(await A.$eval('.lp-cipy', e => e.textContent))); await A.click('[data-siroka]'); await W(150);
      await A.click('.lp-cip[data-podlazie=p2]'); await W(200); chk('spoje: čip podlažia sa rozbalí na všetky', (await A.$$eval('.lp-cip[data-podlazie]', B => B.map(b => b.dataset.podlazie).join())) === 'p2,p1'); await snimka(A, 'k0e-spoje-podlazia'); await A.click('.lp-cip[data-podlazie=p1]'); await W(300);
      chk('spoje: výber podlažia ho zbalí', (await A.$$('.lp-cip[data-podlazie]')).length === 1 && await A.$eval('.lp-cip[data-podlazie]', b => b.dataset.podlazie) === 'p1'); await snimka(A, 'k0d-spoje');
      chk('šípka na rovnakom mieste v oboch režimoch', (await sip()) === s0); await A.click('[data-rezim=model]'); await W(200);
      chk('zo Spojov na Model: jeho karta sa hneď otvorí, značka z ruky preč', !(await A.$eval('.lp-vys', e => e.hidden)) && await A.$eval('.lp-vys.spj', e => e.hidden) && (await A.$$('.lp-sym')).length === 0); await A.click('[data-rezim=model]'); await W(200); chk('ďalší klik na ikonu ju zavrie', await A.$eval('.lp-vys', e => e.hidden)); }
    await kartaLavy('hladiny'); await A.click('.lp-plus'); await W(600); p = await subor(); chk('nová hladina', p.model.hladiny.length === 2);
    await A.$eval('.lp-telo [data-vlastnosti=h1]', b => b.click()); await W(300); await A.$eval('.lp-telo [data-prieh=h1]', i => { i.value = '50'; i.dispatchEvent(new Event('change', {bubbles: true})); }); await W(600);
    await A.$eval('.lp-telo [data-tlac=h1]', i => i.click()); await W(600); await snimka(A, 'k4h-hladina-vlastnosti'); p = await suborKde(p => p.model.hladiny[0].tlac === false);
    chk('hladina: vlastnosti – priehľadnosť 50 %, netlačiť, počet prvkov v rozbalení', p.model.hladiny[0].prieh === 50 && p.model.hladiny[0].tlac === false && /\d+ prvk/.test(await A.$eval('.lp-telo', e => e.textContent)), JSON.stringify(p.model.hladiny[0]));
    await A.$eval('.lp-telo [data-prieh=h1]', i => { i.value = '0'; i.dispatchEvent(new Event('change', {bubbles: true})); }); await W(400); await A.$eval('.lp-telo [data-tlac=h1]', i => i.click()); await W(400);
    await A.keyboard.press('Escape'); await W(200);
  }
  await A.click('.zl-zk'); await A.waitForSelector('.zpn-spravca'); chk('ikona pri čísle otvorí Správcu (s projektom sa dá zavrieť)', !!(await A.$('.zpn-spravca button.zpn-x'))); await A.$eval('[data-karta-sp=otvorit]', b => b.click()); await W(600);
  chk('Otvoriť: nový aj importovaný projekt', await A.$$eval('.zk-r', R => ['26ZK168', '26ZK157', '26ZK003'].every(c => R.some(r => r.title.startsWith(c) || r.textContent.startsWith(c)))) && (await A.$$('.zk-r')).length === 3);
  // vlastný priečinok pre súbory .lns: nový projekt ide tam, zoznam je z oboch priečinkov
  await A.$eval('[data-karta-sp=umiestnenia]', b => b.click()); await W(200);
  chk('umiestnenie .lns zatiaľ „ako Projekty“', /ako Projekty/.test(await A.$eval('[data-umiestnenie=lns]', e => e.textContent)));
  await A.click('[data-umiestnenie=lns] button'); await W(800); await A.$eval('[data-karta-sp=otvorit]', b => b.click()); await W(200);
  chk('zoznam z dvoch priečinkov', /priečinkov „Projekty“ a „Moje LNS“/.test(await A.$eval('.sp-pod', e => e.textContent)), await A.$eval('.sp-pod', e => e.textContent));
  await A.$eval('[data-karta-sp=projekt]', b => b.click()); await W(200);
  chk('karta Projekt: údaje otvoreného projektu', (await A.$eval('.sp input[name=nazov]', e => e.value)) === 'Dom: skúška/1');
  await A.click('[data-novy]'); await A.waitForSelector('.sp input[name=cislo]'); chk('formulár hovorí, kam sa uloží', /Moje LNS/.test(await A.$eval('.sp form', e => e.textContent)));
  await A.type('.sp input[name=cislo]', '26ZK169'); await A.type('.sp input[name=nazov-novy]', 'Druhy'); await A.click('.sp-akcie .tl-hl'); await A.waitForFunction(() => /26ZK169/.test(document.querySelector('.zl-zk').textContent), {timeout: 8000}); await W(1200);
  chk('projekt v priečinku .lns sa otvoril', (await A.$eval('.zl-zk', e => e.title)).includes('26ZK169'));
  chk('súbor je v priečinku .lns, nie v Projektoch', await A.evaluate(async () => { const L = await window.showDirectoryPicker({id: 'lnstatik-lns'}), P = await window.showDirectoryPicker();
    const v = async (k, n) => { try { await k.getDirectoryHandle(n); return true; } catch (e) { return false; } }; return await v(L, '26ZK169 Druhy') && !(await v(P, '26ZK169 Druhy')); }));
  await A.click('.zl-zk'); await A.waitForSelector('.zpn-spravca'); await A.$eval('[data-karta-sp=umiestnenia]', b => b.click()); await W(300); await snimka(A, 'k5-umiestnenia'); await A.$eval('[data-karta-sp=otvorit]', b => b.click()); await W(400);
  chk('v zozname oba projekty .lns', await A.$$eval('.zk-r', R => ['26ZK168', '26ZK169'].every(c => R.some(r => r.textContent.startsWith(c)))));
  await snimka(A, '4c-lns'); await A.$$eval('.zk-r', R => R.find(r => r.textContent.startsWith('26ZK003')).click()); await A.waitForSelector('.zp-chyba', {timeout: 8000}).catch(() => null);
  chk('poškodený súbor = zrozumiteľná veta a Správca', /poškodený/.test(await A.$eval('.zp-chyba', e => e.textContent).catch(() => '')) && !!(await A.$('.zpn-spravca')));
  await A.$eval('[data-karta-sp=otvorit]', b => b.click()); await W(400); await A.$$eval('.zk-r', R => R.find(r => r.textContent.startsWith('26ZK169')).click()); await A.waitForFunction(() => !document.querySelector('.zpn-spravca'), {timeout: 8000}); await W(1500);
  chk('lišta: ľavá časť neprekrýva panely (s projektom)', await neprekryva());
  chk('projekt otvorený (lišta + plocha)', (await A.$eval('.zl-zk span', e => e.textContent)) === '26ZK169' && !!(await A.$('.zp canvas')));
  { // panely: okno v strede s „Pripravujeme“, zvýraznený panel bez posunu; zavretie ×, Esc, klik mimo, znova ten istý
    const poloha = () => A.$$eval('.zl-stred button', B => B.map(b => Math.round(b.getBoundingClientRect().x)).join(','));
    const pred = await poloha(); chk('panelov je 9, všetky zapnuté', await A.$$eval('.zl-stred button', B => B.length === 9 && B.every(b => !b.disabled)));
    await A.click('[data-panel=projekt]'); await W(300); await snimka(A, 'z0-panel');
    chk('panel Projekt: okno v strede s kartami zadania', await A.$eval('.zpn', e => { const b = e.getBoundingClientRect(), p = document.querySelector('.zp').getBoundingClientRect(); return /Stavba/.test(e.textContent) && /Skladby/.test(e.textContent) && Math.abs(b.left + b.width / 2 - (p.left + p.width / 2)) <= 2; }));
    await A.type('.pk input[aria-label="názov stavby"]', 'Rodinný dom'); await A.keyboard.press('Enter'); await W(300);
    await A.$eval('[data-karta-pk=sneh]', b => b.click()); await W(200); await A.$eval('.pk [data-oblast="3"]', b => b.click()); await W(200);
    await A.click('.pk input[aria-label="zaťaženie snehom sk"]'); await A.keyboard.type('1,5'); await A.keyboard.press('Enter'); await W(300);
    await A.$eval('[data-karta-pk=skladby]', b => b.click()); await W(200); await A.$eval('.pk [data-nova-skladba]', b => b.click()); await W(200); await A.$eval('[data-prazdna-skladba]', b => b.click()); await W(300);
    await A.type('.pk [data-skladba] input[aria-label="názov skladby"]', 'Strecha'); await A.keyboard.press('Enter'); await W(200); await A.$eval('.pk [data-riadok="0"] .pk-x', b => b.click()); await W(200); await A.$eval('.pk [data-vrstva-nova]', b => b.click()); await W(200); await A.$eval('[data-latka-vyber]', b => b.click()); await W(300);
    await A.click('.pk [data-skladba] input[aria-label="hrúbka"]', {clickCount: 3}); await A.keyboard.type('20'); await A.keyboard.press('Enter'); await A.click('.pk [data-skladba] input[aria-label="objemová tiaž"]', {clickCount: 3}); await A.keyboard.type('25'); await A.keyboard.press('Enter'); await W(300);
    chk('skladba: súčet vrstiev 0,02 m × 25 kN/m³ = 0,5 kN/m²', /0,50? kN\/m²/.test(await A.$eval('.pk [data-skladba] .pk-sucet', e => e.textContent)), await A.$eval('.pk [data-skladba] .pk-sucet', e => e.textContent));
    await A.$eval('.pk [data-do-kniznice]', b => b.click()); await W(400); chk('skladba uložená do knižnice počítača', /Uložené v počítači/.test(await A.$eval('.pk [data-do-kniznice]', e => e.textContent)));
    await A.$eval('[data-karta-pk=stale]', b => b.click()); await W(200); await A.$eval('.pk [data-pridaj-zataz]', b => b.click()); await W(300); await A.select('.pk [data-zataz] select[aria-label="skladba"]', 's1'); await W(300);
    chk('stále zaťaženie zo skladby (tiaž sa doplní)', /0,50? kN\/m²/.test(await A.$eval('.pk [data-zataz]', e => e.textContent)));
    await snimka(A, 'z0b-projekt'); await A.keyboard.press('Escape'); await W(200); await A.click('[data-panel=projekt]'); await W(300);
    chk('zadanie ostane po zatvorení (stavba, sneh)', (await A.$eval('.pk input[aria-label="názov stavby"]', i => i.value)) === 'Rodinný dom'); await A.$eval('[data-karta-pk=sneh]', b => b.click()); await W(200);
    chk('sneh: oblasť 3, sk 1,5', await A.$eval('.pk [data-oblast="3"]', b => b.classList.contains('on')) && (await A.$eval('.pk input[aria-label="zaťaženie snehom sk"]', i => i.value)) === '1,5');
    chk('panel zvýraznený, tlačidlá sa neposunuli', (await A.$eval('[data-panel=projekt]', b => b.classList.contains('on'))) && (await poloha()) === pred);
    await A.keyboard.press('Escape'); await W(200); chk('Esc zavrie panel', !(await A.$('.zpn')) && !(await A.$('.zl-stred .on')));
    await A.click('[data-panel=spoje]'); await W(200); await A.click('[data-panel=sklad]'); await W(200); chk('naraz len jeden panel', (await A.$$('.zpn')).length === 1 && /Sklad/.test(await A.$eval('.zpn', e => e.textContent)));
    await A.mouse.click(30, 300); await W(200); chk('klik mimo zavrie panel', !(await A.$('.zpn')));
    await A.click('[data-panel=tlac]'); await W(200); await A.click('.zpn-x'); await W(200); chk('× zavrie panel', !(await A.$('.zpn')));
    await A.click('[data-panel=stavy]'); await W(200); await A.click('[data-panel=stavy]'); await W(200); chk('znova ten istý panel = zavrieť', !(await A.$('.zpn'))); }
  const stredListy = await A.evaluate(() => { const n = document.querySelector('.zl-stred').getBoundingClientRect(); return Math.round(n.left + n.width / 2 - innerWidth / 2); }); chk('panely v strede lišty', Math.abs(stredListy) <= 1, String(stredListy));
  const bod = async () => A.evaluate(() => { const c = document.querySelector('.zp canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); return !!g; });
  chk('3D plátno beží', await bod()); await snimka(A, 'z1-3d'); await W(300); const snap = async () => Buffer.from(await A.screenshot({clip: {x: 0, y: 60, width: 1280, height: 600}})), obraz = async () => { let a = await snap(); for (let i = 0; i < 15; i++) { await W(200); const b = await snap(); if (b.equals(a)) return b; a = b; } return a; };      /* počká, kým sa obraz ustáli (pomalé kreslenie bez grafickej karty) */ const zac = await obraz();
  { // 3D posun kolieskom: miesto, za ktoré sa ťahá, ostane pod kurzorom – aj keď je stred otáčania ďaleko za ním (22. 12.: „občas sa to posúva dosť rýchlo“)
    await A.evaluate(async () => { const T = await import('/app/vendor/three.module.min.js'), {scena} = await import('/app/zakazka/scena.js'), d = document.createElement('div'); d.id = 'sk'; d.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:600px;z-index:999;background:#111'; document.body.append(d);
      const s = scena(d); window.__sk = {s, p: new T.Vector3()}; const m = new T.Mesh(new T.SphereGeometry(0.4), new T.MeshBasicMaterial()); s.vrstva.add(m); s.pohlad('3d'); s.domov(null);
      m.position.set(0, 0, 0); m.updateMatrixWorld(true); const el = d.querySelector('canvas'), b = [400, 300], v = s.bodNaRovine({clientX: 400, clientY: 480}, 3); m.position.copy(v); m.updateMatrixWorld(true); window.__sk.m = m; });
    const kde = () => A.evaluate(() => window.__sk.s.naObrazovku(window.__sk.m.position)), k0 = await kde(); await A.mouse.move(...k0); await A.mouse.down({button: 'middle'}); await A.mouse.move(k0[0] + 60, k0[1] - 90, {steps: 6}); await A.mouse.up({button: 'middle'}); const k1 = await kde();
    chk('3D: pri posune ostane chytené miesto pod kurzorom', Math.hypot(k1[0] - k0[0] - 60, k1[1] - k0[1] + 90) < 4, JSON.stringify([k0, k1])); await A.evaluate(() => { document.getElementById('sk').remove(); delete window.__sk; }); }
  chk('čiary nebehajú: vzor je pevný v modeli pri každom priblížení, drobný vzor sa kreslí plný', await A.evaluate(async () => { const T = await import('/app/vendor/three.module.min.js'), {objektyKresby} = await import('/app/zakazka/kresba3d.js');
    const kota = {typ: 'kota', smer: 'h', body: [[0, 0], [2000, 0], [1000, 900]], vp: 150, hrubka: 0.25, farba: '#E6E9EE', ciara: 'plna', mierka: 20}, ciara = {typ: 'ciara', body: [[0, 0], [5000, 0]], hrubka: 0.25, farba: '#E6E9EE', ciara: 'ciarkovana', mierka: 20};
    const r = {getSize: v => v.set(1000, 1000)}, stavy = O => [100, 10, 2, 1].map(h => { const k = new T.OrthographicCamera(-h, h, h, -h); return O.map(o => { o.onBeforeRender(r, null, k); const m = o.material; return [m.dashScale, m.dashSize, m.gapSize, o.geometry.instanceCount].join(); }); });
    const Q = stavy(objektyKresby(kota, 0, null).filter(o => o.material.dashed)), C = stavy(objektyKresby(ciara, 0, null)); return Q[0][0] === '1,0.02,0,2' && Q[2][0] === Q[3][0] && Q[3][0] === '1,0.02,0.05,2' && C.length === 4 && /,0$/.test(C[0][0]) && !/,0$/.test(C[0][1]) && !/,0$/.test(C[3][0]) && /,0$/.test(C[3][1]) && C[2].join() === C[3].join(); }));
  { // nápoveda v štýle appky: ukáže sa zakaždým (aj na stlmenom tlačidle), z tlačidla na tlačidlo hneď, po odchode zmizne; tabuľka prehliadača sa neukáže
    const nap = () => A.$eval('.nap', e => e.hidden ? null : e.textContent), T = await A.$$eval('.zd-panel button', L => L.filter(e => e.title && e.offsetWidth).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, e.title.split(' – ')[0].replace(/ \(.*/, ''), e.disabled]; })), zle = []; let stlm = 0;
    for (const kolo of [0, 1]) for (const [x, y, n, dis] of T) { await A.mouse.move(640, 300); await W(kolo ? 20 : 560); await A.mouse.move(x, y, {steps: 3}); await A.mouse.move(x + 1, y); await W(420); const v = await nap(); if (!v || !v.toLowerCase().startsWith(n.toLowerCase())) zle.push([kolo, n, v]); if (dis) stlm++; }
    chk('nápoveda sa ukáže na každom tlačidle lišty', T.length > 10 && !zle.length, JSON.stringify([T.length, stlm, zle])); await snimka(A, 'n1-napoveda');
    chk('nápoveda: kým svieti, prvok nemá title', await A.evaluate(([x, y]) => !document.elementFromPoint(x, y).closest('button').title, T[T.length - 1])); await A.mouse.move(640, 300); await W(60); chk('nápoveda po odchode zmizne a title sa vráti', await nap() === null && (await A.$$eval('.zd-panel button', L => L.filter(e => e.title).length)) >= T.length);
    chk('nápoveda ostáva v okne', await A.evaluate(() => { const r = document.querySelector('.nap').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })); }
  chk('dolná lišta presne v strede plochy, ľavý panel končí nad ňou', await A.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), z = r('.zp'), d = r('.zd-panel'), l = r('.lp'); return Math.abs(z.left + z.right - d.left - d.right) < 1 && l.bottom < d.top - 20; }));
  chk('dolná lišta ako schválená ukážka V2: jeden panel 1220 × 52 v strede', await A.evaluate(() => { const E = document.querySelectorAll('.zd-panel'), k = E[0].getBoundingClientRect();
    return E.length === 1 && k.width === 1220 && k.height === 52 && Math.abs((k.left + k.right) / 2 - innerWidth / 2) <= 1 && Math.abs(innerHeight - k.bottom - 12) <= 1; }));
  { // 22. 12.: pomôcky v spoločnej vyskakovacej lište; vždy vidno krok uhla, podlažie, kolízie, celý pohľad
    const vid = () => A.$$eval('.zd-stav button, .zd-stav input', L => L.filter(e => e.offsetWidth).map(e => e.dataset.pomocka || e.dataset.pohlad || (e.dataset.kolizie != null ? 'kolizie' : e.dataset.pomocky != null ? 'pomocky' : 'krok')).join()), v0 = await vid(); await A.click('[data-pomocky]'); await W(100); const v1 = await vid(), str = await A.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), a = r('[data-pomocky]'), b = r('.zd-vysk'); return [Math.abs(a.left + a.right - b.left - b.right), a.top - b.bottom]; }); await snimka(A, 'z5b-pomocky');
    await A.keyboard.press('Escape'); chk('dolná lišta: pomôcky v jednej vyskakovacej lište nad ikonou, Esc ju zavrie', v0 === 'pomocky,krok,len,kolizie,cely' && v1 === 'pomocky,prichytenie,orto,uhol,mriezka,krok,len,kolizie,cely' && str[0] < 1 && str[1] > 0 && await vid() === v0, [v0, v1, str].join(' | ')); }
  { const sir = () => A.$$eval('.zd-panel, .zd-g, .zd-stav button', E => E.map(e => { const r = e.getBoundingClientRect(); return Math.round(r.left * 10) + ':' + Math.round(r.width * 10); }).join()), w0 = await sir(), W2 = [];
    for (const r of ['kresba', 'upravy', 'stavba']) { await A.click('[data-rezim-l=' + r + ']'); await W(100); W2.push(await sir()); }
    chk('dolná lišta: pri prepnutí režimu sa nič nepohne', W2.every(x => x === w0), w0 + ' / ' + W2.join()); await snimka(A, 'z5-kapsula'); }
  { await A.hover('.zp-prikaz'); await A.click('[data-prikaz]'); await A.keyboard.type('sraf'); await W(150); await snimka(A, 'z6-prikaz');
    chk('príkazové pole: nájde šrafu', (await A.$$eval('.zp-prikaz-zoz [data-prikaz-n]', B => B.map(b => b.dataset.prikazN))).join() === 'srafa');
    await A.keyboard.press('Enter'); await W(200); chk('príkazové pole: Enter zapne nástroj a prepne režim', await A.$eval('[data-nastroj~=srafa]', b => b.classList.contains('on')) && await A.$eval('[data-rezim-l=kresba]', b => b.classList.contains('on')));
    await A.keyboard.press('Escape'); await W(150); }
  const sx = await A.$eval('.zl-seg button', b => b.getBoundingClientRect().x);
  await A.click('.zl-seg button'); await W(600); chk('prepnuté na 2D', await A.$eval('.zl-seg button', b => b.classList.contains('on'))); await snimka(A, 'z2-2d');
  { // touchpad v 2D: dva prsty posúvajú (tam a späť = ten istý obraz), roztiahnutie prstov približuje
    const koliesko = (o) => A.evaluate(o => { const c = document.querySelector('.zp canvas'), b = c.getBoundingClientRect(); c.dispatchEvent(new WheelEvent('wheel', Object.assign({bubbles: true, cancelable: true, clientX: b.left + b.width / 2, clientY: b.top + b.height / 2}, o))); }, o);
    const pred = await obraz(); await koliesko({deltaX: 37, deltaY: 23}); const po = await obraz();
    await W(300); await koliesko({deltaX: -37, deltaY: -23}); const spat = await obraz();
    chk('touchpad: dva prsty posunú 2D', !po.equals(pred)); chk('touchpad: posun späť = ten istý obraz', spat.equals(pred));
    await W(300); await koliesko({deltaY: -12, ctrlKey: true}); chk('touchpad: roztiahnutie prstov približuje', !(await obraz()).equals(spat));
    await A.click('.zl-seg button:nth-child(2)'); await W(300); const p3 = await obraz(); await koliesko({deltaX: 25, deltaY: 15}); chk('touchpad: dva prsty posunú 3D', !(await obraz()).equals(p3));
    await A.click('.zl-seg button'); await W(300); }
  await A.mouse.move(700, 450); await A.mouse.wheel({deltaY: -400}); await A.mouse.down({button: 'right'}); await A.mouse.move(760, 480); await A.mouse.up({button: 'right'}); await W(400);
  chk('2D tlačidlo ostalo na mieste', (await A.$eval('.zl-seg button', b => b.getBoundingClientRect().x)) === sx);
  await A.click('.zl-seg button:nth-child(2)'); await W(400); await A.mouse.move(700, 450); await A.mouse.down(); await A.mouse.move(780, 420); await A.mouse.up(); await W(400); await snimka(A, 'z3-3d-otocene');
  chk('otočené = iný pohľad', !(await obraz()).equals(zac));
  await A.click('[data-pohlad=cely]'); await W(500); chk('celý pohľad = späť na začiatok', (await obraz()).equals(zac)); await snimka(A, 'z4-cely-pohlad');
  await A.mouse.move(700, 450); await A.mouse.down(); await A.mouse.move(760, 430); await A.mouse.up(); await W(300); await A.mouse.wheel({deltaY: -300}); await W(400);
  for (let i = 0; i < 2; i++) { await A.mouse.down({button: 'middle'}); await A.mouse.up({button: 'middle'}); await W(60); } await A.mouse.move(1180, 700, {steps: 8}); await W(500);      /* kurzor na prázdne miesto – bez zvýraznenia prvku pod ním */
  const dk = await obraz(); await snimka(A, 'z4b-dvojklik'); await A.click('[data-pohlad=cely]'); await A.mouse.move(1180, 700, {steps: 8}); await W(500); const ck = await obraz();
  chk('dvojklik kolieskom = celý pohľad (rovnaký obraz ako tlačidlo)', dk.equals(ck), dk.equals(zac) + ' ' + ck.equals(zac));
  chk('mriežka zapnutá pri otvorení', await A.$eval('[data-pohlad=mriezka]', b => b.classList.contains('on')));
  await pomocka('mriezka'); await W(400); chk('mriežka vypnutá – iný obraz', !(await A.$eval('[data-pohlad=mriezka]', b => b.classList.contains('on'))) && !(await obraz()).equals(zac)); await snimka(A, 'z5-bez-mriezky');
  await pomocka('mriezka'); await W(400); chk('mriežka znova zapnutá – ten istý obraz', (await obraz()).equals(zac));
  chk('roh vpravo: len toto podlažie', !!(await A.$('[data-pohlad=len]')));
  await A.click('.zl-zk'); await A.waitForSelector('.zpn-spravca'); await A.$eval('.sp input[name=nazov]', e => { e.value = 'Druhy upravený'; e.dispatchEvent(new Event('change')); }); await W(800);
  chk('Správca: úprava názvu sa uloží do súboru', await A.evaluate(async () => { const L = await window.showDirectoryPicker({id: 'lnstatik-lns'}), d = await L.getDirectoryHandle('26ZK169 Druhy'), f = await (await d.getFileHandle('26ZK169.lns')).getFile(); return (await (await import('/app/projekt/subor.js')).rozbal(await f.arrayBuffer())).nazov === 'Druhy upravený'; }));
  await A.keyboard.press('Escape'); await W(300); chk('Esc zavrie Správcu (projekt je otvorený)', !(await A.$('.zpn-spravca')));
  // druhé zariadenie (iný prehliadač = iný kľúč)
  const B = await karta(await br.createBrowserContext());
  await pis(B, 'meno', 'l.nagy'); await pis(B, 'heslo', HESLO1); await B.click('button[type=submit]');
  chk('nové zariadenie pýta kód', await cakajNadpis(B, 'Nové zariadenie')); await snimka(B, '5-nove-zariadenie');
  await pis(B, 'kod', await kodPre(T, krokTeraz() + 1)); await B.click('button[type=submit]');
  chk('čaká na schválenie', await cakajNadpis(B, 'Čaká na schválenie')); await snimka(B, '6-caka');
  await A.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await W(1200);      /* návrat k appke = obnoví ohlásenie */
  chk('ohlásenie na koliesku', await A.$eval('.zl-znacka', e => !e.hidden && e.textContent === '1'));
  await A.click('a[href="#/nastavenia"]'); await cakajNadpis(A, 'Vitajte v nastaveniach'); await snimka(A, '7-nastavenia');
  await A.click('.ns-nav button:nth-child(2)'); await A.waitForSelector('.ns-zar.caka'); await snimka(A, '8-zariadenia');
  await A.click('.ns-zar.caka .tl-hl'); await A.waitForSelector('.ok input'); await snimka(A, '9-potvrdenie');
  await caka30(); await A.type('.ok input', await kodPre(T, krokTeraz() + 1)); await A.click('.ok .tl-hl'); await W(1500);
  chk('okno sa zavrelo, nič nečaká', !(await A.$('.ok')) && !(await A.$('.ns-zar.caka')));
  // výstup z nastavení: ×, Esc, znova koliesko – späť tam, odkiaľ prišiel
  await A.click('.ns-zavri'); chk('× zavrie nastavenia', !!(await A.waitForSelector('.zl-zk', {timeout: 15000}).catch(() => null)));
  await A.click('a[href="#/nastavenia"]'); await cakajNadpis(A, 'Vitajte v nastaveniach'); await A.keyboard.press('Escape'); chk('Esc zavrie nastavenia', !!(await A.waitForSelector('.zl-zk', {timeout: 15000}).catch(() => null)));
  await A.click('a[href="#/nastavenia"]'); await cakajNadpis(A, 'Vitajte v nastaveniach'); await A.click('.zl-ib.on'); chk('koliesko znova = späť', !!(await A.waitForSelector('.zl-zk', {timeout: 5000}).catch(() => null)));
  chk('udalosti v nastaveniach nie sú', await A.evaluate(async () => { location.hash = '#/nastavenia'; await new Promise(r => setTimeout(r, 800)); return ![...document.querySelectorAll('.ns-nav button')].some(b => /Udalosti/.test(b.textContent)); }));
  await A.evaluate(() => { location.hash = '#/nastavenia'; }); await cakajNadpis(A, 'Vitajte v nastaveniach'); await A.$$eval('.ns-nav button', B => B.find(b => b.textContent === 'Skratky').click()); await W(300);
  { const rozmer = () => A.$eval('.ns', e => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round).join(); }), R = [];
    for (const n of ['Vitajte', 'Zariadenia', 'Skratky']) { await A.$$eval('.ns-nav button', (B, n) => B.find(b => b.textContent === n).click(), n); await W(500); R.push(await rozmer()); }
    chk('nastavenia: rovnaká poloha a veľkosť vo všetkých oddieloch', R.every(r => r === R[0]), R.join(' | ')); }
  chk('Skratky: pravé tlačidlo predvolene vypnuté, F8 v zozname kláves', await A.$$eval('.ns-prep', P => P.map(p => p.classList.contains('on')).join() === 'false,false') && /F8/.test(await A.$eval('.ns-obsah', e => e.textContent)));
  await A.click('[data-skratka=pravyEnter]'); chk('Skratky: zapnutie sa zapamätá', await A.evaluate(() => JSON.parse(localStorage.getItem('lns_skratky')).pravyEnter === true)); await snimka(A, '7b-skratky');
  await A.click('[data-skratka=pravyEnter]'); await A.click('.ns-zavri'); await W(400);
  await A.evaluate(() => { location.hash = '#/zakazka/26ZK169'; }); await A.waitForSelector('.zl-zk'); await A.click('.zl-vpravo a[href="#/nastavenia"]'); await cakajNadpis(A, 'Vitajte v nastaveniach');
  await A.click('.ns-zavri'); await W(1200); chk('z nastavení späť do zákazky', !!(await A.$('.zl-zk')));
  await A.evaluate(() => { location.hash = '#/nastavenia'; }); await cakajNadpis(A, 'Vitajte v nastaveniach');
  chk('druhé zariadenie sa samo prihlásilo', !!(await B.waitForSelector('.zpn-spravca', {timeout: 15000}).catch(() => null)));
  chk('druhý nie je správca-ikona ok', !!(await B.$('a[href="#/nastavenia"]')));
  // odhlásenie
  await B.click('.zl-logo'); await B.click('.zl-menu button'); chk('odhlásenie', await cakajNadpis(B, 'Sign in'));
  // známe zariadenie: po kliknutí hneď obrazovka načítavania, prihlásenie beží pod ňou
  await pis(B, 'meno', 'l.nagy'); await pis(B, 'heslo', HESLO1); const t0 = Date.now(); await B.click('button[type=submit]'); await B.waitForSelector('.nc', {timeout: 2000}).catch(() => null);
  chk('po kliknutí hneď načítavanie', Date.now() - t0 < 400, (Date.now() - t0) + ' ms'); chk('potom pracovné prostredie so Správcom', !!(await B.waitForSelector('.zpn-spravca', {timeout: 12000}).catch(() => null)));
  chk('bez chýb v prehliadači', !A.E.length && !B.E.length, [...A.E, ...B.E].join(' | '));
} catch (e) { zle++; console.log('CHYBA TESTU', e); }
finally { await br.close(); web.close(); stop(); }
console.log(`APPKA: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
