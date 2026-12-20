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
const br = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true});
const W = ms => new Promise(r => setTimeout(r, ms)), caka30 = async () => { const k = krokTeraz(); while (krokTeraz() === k) await W(500); };
async function karta(ctx) { const p = await ctx.newPage(); await p.setViewport({width: 1280, height: 800}); const E = []; p.on('pageerror', e => E.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/status of (401|403)/.test(m.text())) E.push(m.text()); });      /* 401/403 = očakávané odpovede pri zlom hesle */ p.on('dialog', d => { E.push('DIALÓG ' + d.message()); d.dismiss(); });
  await p.goto('http://localhost:8788/'); await p.evaluate(a => sessionStorage.setItem('lns_test_api', a), API); await p.reload(); await p.waitForSelector('input[name=meno]'); p.E = E; return p; }
const pis = async (p, n, t) => { await p.click(`input[name=${n}]`, {clickCount: 3}); await p.type(`input[name=${n}]`, t); };
const nadpis = p => p.$eval('h1', e => e.textContent).catch(() => '');
const cakajNadpis = async (p, t) => { for (let i = 0; i < 40; i++) { if (await nadpis(p) === t) return true; await W(250); } return false; };
const snimka = (p, n) => p.screenshot({path: `/tmp/appka-${n}.png`});
try {
  const A = await karta(await br.createBrowserContext());
  await snimka(A, '1-prihlasenie');
  await pis(A, 'meno', 'l.nagy'); await pis(A, 'heslo', 'zle'); await A.click('button[type=submit]'); await W(800);
  chk('zlé heslo hlási chybu', /Nesprávne/.test(await A.$eval('.pr-chyba', e => e.textContent)));
  await pis(A, 'heslo', HESLO0); await A.click('button[type=submit]');
  chk('prvé prihlásenie → overovacia appka', await cakajNadpis(A, 'Overovacia appka')); await snimka(A, '2-totp');
  const T = (await A.$eval('.pr-tajne', e => e.textContent)).replace(/\s/g, ''); chk('QR kód', !!(await A.$('.pr-qr svg path')));
  { const k = await kodPre(T, krokTeraz()); await pis(A, 'kod', k.slice(0, 3) + ' ' + k.slice(3)); chk('kód s medzerou → 6 číslic', await A.$eval('input[name=kod]', i => i.value) === k); } await A.click('button[type=submit]');
  chk('záložné kódy', await cakajNadpis(A, 'Záložné kódy')); const ZAL = await A.$$eval('.pr-kody li', L => L.map(x => x.textContent)); chk('10 kódov', ZAL.length === 10); await snimka(A, '3-zalozne');
  chk('pokračovať až po potvrdení', await A.$eval('.pr-tl button', b => b.disabled)); await A.click('.pr-ch input'); await A.click('.pr-tl button');
  chk('nútená zmena hesla', await cakajNadpis(A, 'Nové heslo'));
  await pis(A, 'stare', HESLO0); await pis(A, 'nove', HESLO1); await pis(A, 'nove2', HESLO1 + 'x'); await A.click('button[type=submit]'); await W(300);
  chk('heslá sa nezhodujú', /nezhodujú/.test(await A.$eval('.pr-chyba', e => e.textContent)));
  await pis(A, 'nove2', HESLO1); await A.click('button[type=submit]');
  chk('projekty', await cakajNadpis(A, 'Projekty')); await W(500);
  chk('bez priečinka výzva na výber', /Vyber priečinok/.test(await A.$eval('.pj-prazdne', e => e.textContent)));
  await A.evaluate(() => { const d = (name, deti = []) => ({kind: 'directory', name, async *entries() { for (const c of deti) yield [c.name, c]; }, queryPermission: async () => 'granted', requestPermission: async () => 'granted'});
    window.showDirectoryPicker = async () => d('Projekty', [d('26ZK001 Skúšobný projekt'), d('26ZK002 <img src=x onerror=alert(1)>'), d('2025', [d('25ZK010 Starší projekt')]), d('26ZK157_RD_Skusobny_dom'), d('Ostatné')]); });
  await A.click('.pj-prazdne .tl-hl'); await W(800); await snimka(A, '4-projekty');
  chk('zoznam z priečinka (aj z ročného podpriečinka)', (await A.$$('.pj-riadok')).length === 4 && (await A.$$eval('.pj-riadok', R => R.map(r => r.textContent).join('|'))).includes('26ZK157RD Skusobny dom'), String((await A.$$('.pj-riadok')).length));
  chk('doplnené zo servera (klient)', (await A.$$eval('.pj-riadok', R => R.map(r => r.textContent).join('|'))).includes('Klient s.r.o.'));
  chk('umiestnenie ukazuje priečinok', (await A.$eval('.pj-um span', e => e.textContent)) === 'Projekty');
  chk('text z dát sa nespustí (len text)', !(await A.$('.pj-riadok img')));
  await A.type('.pj-hladaj', 'nitra'); await W(200); chk('hľadanie', (await A.$$('.pj-riadok')).length === 1);
  chk('koliesko pre správcu', !!(await A.$('a[href="#/nastavenia"]')));
  // druhé zariadenie (iný prehliadač = iný kľúč)
  const B = await karta(await br.createBrowserContext());
  await pis(B, 'meno', 'l.nagy'); await pis(B, 'heslo', HESLO1); await B.click('button[type=submit]');
  chk('nové zariadenie pýta kód', await cakajNadpis(B, 'Nové zariadenie')); await snimka(B, '5-nove-zariadenie');
  await pis(B, 'kod', await kodPre(T, krokTeraz() + 1)); await B.click('button[type=submit]');
  chk('čaká na schválenie', await cakajNadpis(B, 'Čaká na schválenie')); await snimka(B, '6-caka');
  await A.evaluate(() => { location.hash = '#/projekty'; }); await W(1200);
  chk('ohlásenie na koliesku', await A.$eval('.ram-znacka', e => !e.hidden && e.textContent === '1'));
  await A.click('a[href="#/nastavenia"]'); await cakajNadpis(A, 'Vitajte v nastaveniach'); await snimka(A, '7-nastavenia');
  await A.click('.ns-nav button:nth-child(2)'); await A.waitForSelector('.ns-zar.caka'); await snimka(A, '8-zariadenia');
  await A.click('.ns-zar.caka .tl-hl'); await A.waitForSelector('.ok input'); await snimka(A, '9-potvrdenie');
  await caka30(); await A.type('.ok input', await kodPre(T, krokTeraz() + 1)); await A.click('.ok .tl-hl'); await W(1500);
  chk('okno sa zavrelo, nič nečaká', !(await A.$('.ok')) && !(await A.$('.ns-zar.caka')));
  chk('druhé zariadenie sa samo prihlásilo', await cakajNadpis(B, 'Projekty') || (await W(6000), await nadpis(B)) === 'Projekty');
  chk('druhý nie je správca-ikona ok', !!(await B.$('a[href="#/nastavenia"]')));
  // odhlásenie
  await B.click('button[title="Odhlásiť"]'); chk('odhlásenie', await cakajNadpis(B, 'Prihlásenie'));
  chk('bez chýb v prehliadači', !A.E.length && !B.E.length, [...A.E, ...B.E].join(' | '));
} catch (e) { zle++; console.log('CHYBA TESTU', e); }
finally { await br.close(); web.close(); stop(); }
console.log(`APPKA: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
