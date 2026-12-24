// Kreslenie textúr murovacích materiálov do app/textury/<meno>.webp (debniace tvárnice, keramika, tehly, pórobetón): v skutočnej mierke, bez viditeľného opakovania na kraji, odtiene šedej (farbu dáva materiál, tá istá kresba je aj jemný povrch).
//   Appka ich len načíta – kreslenie pri otvorení projektu zdržalo model o tretinu sekundy a viac (24. 12. používateľ: „oneskorene sa objavujú či načítavajú prvky“).
// Spustenie po zmene kresby: node tools/textury.mjs
import {createRequire} from 'module'; import {writeFileSync, mkdirSync} from 'fs'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), CIEL = path.join(ROOT, 'app/textury'), puppeteer = createRequire(path.join(ROOT, 'api/x.js'))('puppeteer-core'), KVALITA = 0.8;

// beží v prehliadači
const nakresli = kvalita => {
  let sem = 7; const nahoda = () => (sem = (sem * 1103515245 + 12345) % 2147483648) / 2147483648;
  const platno = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  // vrstva náhodných odtieňov n × m políčok, plynulá a na krajoch nadväzujúca (políčka za okrajom sú tie z druhej strany)
  function sum(g, n, m, sila, tmavost = 128) {
    const {width: W, height: H} = g.canvas, O = 2, [c, k] = platno(n + 2 * O, m + 2 * O), D = k.createImageData(c.width, c.height), V = Array.from({length: n * m}, nahoda);
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const v = V[(y - O + m) % m * n + (x - O + n) % n], i = (y * c.width + x) * 4, t = v < 0.5 ? 0 : 255; D.data[i] = D.data[i + 1] = D.data[i + 2] = t; D.data[i + 3] = Math.abs(v - 0.5) * 2 * 255 * tmavost / 128; }
    k.putImageData(D, 0, 0); g.save(); g.globalAlpha = sila; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, -O * W / n, -O * H / m, c.width * W / n, c.height * H / m); g.restore();
  }
  // to isté na všetkých stranách, aby kresba cez okraj pokračovala
  const dookola = (g, x, y, r, f) => { const {width: W, height: H} = g.canvas; for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) if (x + dx > -r && x + dx < W + r && y + dy > -r && y + dy < H + r) { g.save(); g.translate(x + dx, y + dy); f(); g.restore(); } };
  const zaklad = (w, h, t) => { const [, g] = platno(w, h); g.fillStyle = `rgb(${t},${t},${t})`; g.fillRect(0, 0, w, h); return g; };
  function pory(g, n, od, po, sila) { for (let i = 0; i < n; i++) { const r = od + (po - od) * nahoda() ** 3, x = nahoda() * g.canvas.width, y = nahoda() * g.canvas.height, a = sila * (0.5 + nahoda() / 2), u = nahoda() * 3; dookola(g, x, y, r * 2, () => { g.rotate(u); g.scale(1, 0.75); g.fillStyle = `rgba(20,20,22,${a})`; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = `rgba(255,255,255,${a * 0.5})`; g.lineWidth = r * 0.35; g.beginPath(); g.arc(0, 0, r * 1.05, 0.4, 2.7); g.stroke(); }); } }

  // debniace tvárnice 500 × 250 na väzbu: vlastný odtieň každej, zapustené škáry
  function tvarnice() {
    const g = zaklad(1024, 512, 214), W = 512, H = 256; for (const [n, s] of [[6, 0.10], [20, 0.10], [70, 0.12], [220, 0.16]]) sum(g, n * 2, n, s); sum(g, 1024, 512, 0.16);
    kusy(g, [[0, 0], [W, 0], [W / 2, H], [W * 1.5, H]], W, H, 7);
    pory(g, 420, 0.8, 3.4, 0.5); return g;
  }
  // kladené kusy: každý má vlastný odtieň, okolo je zapustená škára; K = [[x, y]…] ľavé horné rohy, w × h rozmer kusa, sk = šírka škáry (px)
  function kusy(g, K, w, h, sk, {odtien = 0.10, skara = 0.6} = {}) {
    const {width: W, height: H} = g.canvas; for (const [x, y] of K) { const t = nahoda() < 0.5 ? 0 : 255, a = 0.02 + nahoda() * odtien; for (const dx of [0, -W]) for (const dy of [0, -H]) { if (x + dx + w < 0 || y + dy + h < 0) continue; g.save(); g.translate(x + dx, y + dy); g.fillStyle = `rgba(${t},${t},${t},${a})`; g.fillRect(0, 0, w, h); g.fillStyle = `rgba(22,16,14,${skara})`; g.fillRect(0, 0, w, sk); g.fillRect(0, 0, sk, h); g.fillStyle = `rgba(22,16,14,${skara * 0.35})`; g.fillRect(0, sk, w, sk * 0.45); g.fillRect(sk, 0, sk * 0.45, h); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(sk, h - 2, w - sk, 2); g.restore(); } }
  }
  const palena = (g, n) => { for (const [k, s] of [[5, 0.12], [14, 0.12], [50, 0.10], [180, 0.12]]) sum(g, k * n, k, s); };
  // keramický preklad: tvarovky po 250 mm so škárou a pozdĺžnym ryhovaním
  function keramika() {
    const g = zaklad(1024, 512, 220); palena(g, 2); for (let y = 10; y < 512; y += 44) { g.fillStyle = 'rgba(30,14,8,.42)'; g.fillRect(0, y, 1024, 11); g.fillStyle = 'rgba(30,14,8,.18)'; g.fillRect(0, y + 11, 1024, 4); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, y + 17, 1024, 3); }
    kusy(g, [[0, 0], [512, 0]], 512, 512, 9, {odtien: 0.12, skara: 0.7}); sum(g, 1024, 512, 0.12); pory(g, 130, 0.8, 2.6, 0.45); return g;
  }
  // murivo komína: tehly 290 × 65 na väzbu, škára 10 mm
  function tehly() {
    const g = zaklad(1024, 512, 222), W = 512, H = 128; palena(g, 2); kusy(g, [0, 1, 2, 3].flatMap(r => [0, 1].map(i => [(i + (r % 2) / 2) * W, r * H])), W, H, 15, {odtien: 0.22, skara: 0.62}); sum(g, 1024, 512, 0.14); pory(g, 200, 0.8, 3, 0.45); return g;
  }
  // pórobetón: svetlý, drobné husté póry
  function porobeton() { const g = zaklad(768, 768, 232); for (const [n, s] of [[4, 0.06], [11, 0.06], [60, 0.05], [220, 0.10]]) sum(g, n, n, s); sum(g, 768, 768, 0.10); pory(g, 1500, 0.6, 2, 0.4); return g; }
  const K = {tvarnice, keramika, tehly, porobeton}; return Object.fromEntries(Object.entries(K).map(([k, f]) => [k, f().canvas.toDataURL('image/webp', kvalita).split(',')[1]]));
};
const br = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true}), p = await br.newPage(); mkdirSync(CIEL, {recursive: true});
for (const [k, v] of Object.entries(await p.evaluate(nakresli, KVALITA))) { const b = Buffer.from(v, 'base64'); writeFileSync(path.join(CIEL, k + '.webp'), b); console.log(k, Math.round(b.length / 1024) + ' kB'); }
await br.close();
