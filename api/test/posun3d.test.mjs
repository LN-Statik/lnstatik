// Test posúvania v 3D (23. 12. používateľ: „keď je kurzor na objekte, vtedy je fajn… v priestore je to pomalšie“): model ide s myšou rovnako rýchlo, či sa chytí na prvku, vedľa domu, nad ním alebo pri podlahe – aj po priblížení (bližší roh ide v perspektíve o niečo rýchlejšie).
import {skusobna} from './skusobna.mjs';
import {valba} from './spoje-modely.mjs';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const S = await skusobna({model: valba(), sirka: 1536, vyska: 860, pohlad: '3d'}), {p, pockaj} = S;
try {
  const roh = () => S.px([0, 0], 2800), hreben = () => S.px([9000, 5500], 5000), tahaj = async (od, d) => { const [a, b] = [await roh(), await hreben()]; await p.mouse.move(...od); await pockaj(40); await p.mouse.down({button: 'middle'}); for (let i = 1; i <= 6; i++) await p.mouse.move(od[0] + d[0] * i / 6, od[1] + d[1] * i / 6); await p.mouse.up({button: 'middle'}); await pockaj(80); const [c, e] = [await roh(), await hreben()]; return [[c[0] - a[0], c[1] - a[1]], [e[0] - b[0], e[1] - b[1]]].map(v => Math.hypot(...v)); };
  await S.cely(); const pohlady = [['celý dom', async () => {}], ['priblížený', async () => { const q = await S.px([9000, 5500], 3000); await p.mouse.move(...q); for (let i = 0; i < 4; i++) await p.mouse.wheel({deltaY: -120}); await pockaj(500); }]];
  for (const [n, priprav] of pohlady) { await S.cely(); await priprav(); const stred = await S.px([9000, 5500], 3000), D = [120, 60], L = Math.hypot(...D); for (const [kde, bod] of [['na dome', stred], ['vedľa domu', [230, 620]], ['nad domom', [760, 110]], ['vpravo dole', [1180, 640]], ['pri kraji', [1500, 150]]]) {
    const v = await tahaj(bod, D), naj = Math.max(...v), min = Math.min(...v); await tahaj([bod[0] + D[0], bod[1] + D[1]], [-D[0], -D[1]]); chk(n + ', ' + kde + ': dom ide s myšou (' + L.toFixed(0) + ' px)', min > L * 0.72 && naj < L * 1.8, [v.map(Math.round), Math.round(L)]); } }
  chk('žiadna chyba v konzole', !S.chyby.length, S.chyby);
} finally { await S.zavri(); }
console.log(`POSUN V 3D: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
