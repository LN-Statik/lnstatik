// Test názvov pohľadov na liste (26. 12. používateľ: „nadpisi chcem horem.. mierka má ísť zarovnanie vlavo pod nadpis tiež hrubou a tie nadpisi chcem vedieť posúvať podľa potreby“): sú nad pohľadom, ťahajú sa samy (myšou aj perom; prst posúva list ako všade), chytia sa pohľadu, dvojklik ich prepíše a dajú sa vrátiť.
//   Miesto názvu počíta model/vykresy/nazov.js – jeho pravidlá stráži vykresy.test.mjs.
import {skusobna} from './skusobna.mjs';

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const stena = (id, a, b) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2800, ref: 'os', pom: null, zak: {s: 500, v: 500, z: -600}}), model = {prvky: [stena('s1', [0, 0], [8000, 0]), stena('s2', [8000, 0], [8000, 6000]), stena('s3', [8000, 6000], [0, 6000]), stena('s4', [0, 6000], [0, 0])]};
const blizko = (a, b, o = 0.7) => Math.abs(a - b) <= o;
for (const tablet of [false, true]) {
  const S = await skusobna({model, sirka: tablet ? 1180 : 1536, vyska: tablet ? 820 : 760, tablet}), {p, pockaj} = S, kto = tablet ? 'pero: ' : 'myš: ', klik = async s => { await p.click(s); await pockaj(200); };
  const pohlad = () => p.evaluate(() => { const v = window.__P.S.p.model.vykresy; return v ? v.listy[0].prvky[0] : null; }), rovnako = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // texty názvu na obrazovke: [text, ľavý okraj, vrch, spodok, hrúbka písma] a rám pohľadu
  const nazov = () => p.evaluate(() => [...document.querySelectorAll('.vk-vrstvy > g[data-id=v1] text')].filter(e => +e.getAttribute('font-weight') === 600 && /^(Pôdorys|1:|Môj|Nový)/.test(e.textContent)).map(e => { const r = e.getBoundingClientRect(); return {t: e.textContent, x: r.left, h: r.top, d: r.bottom, s: r.width, b: +e.getAttribute('font-weight')}; }));
  const ram = () => p.$eval('.vk .vk-ram', e => { const r = e.getBoundingClientRect(); return {x: r.left, p: r.right, h: r.top, d: r.bottom}; });
  const cdp = tablet ? await p.createCDPSession() : null, pero = (type, [x, y]) => cdp.send('Input.dispatchMouseEvent', {type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen'});
  const tahaj = async ([x, y], [dx, dy], drz = null) => { const L = [0.2, 0.5, 0.8, 1].map(k => [x + dx * k, y + dy * k]); if (tablet) { await pero('mousePressed', [x, y]); for (const q of L) { await pero('mouseMoved', q); await pockaj(30); } await pero('mouseReleased', L[3]); return pockaj(150); }
    await p.mouse.move(x, y); await pockaj(60); await p.mouse.down(); for (const q of L) { await p.mouse.move(...q); await pockaj(30); } if (drz) { await p.keyboard.down(drz); await pockaj(40); } await p.mouse.up(); if (drz) await p.keyboard.up(drz); await pockaj(150); };
  try {
    await klik('[data-pohlad=vykres]'); await p.waitForSelector('.vk-papier'); await pockaj(500); await klik('[data-vloz=podorys]'); await p.evaluate(() => [...document.querySelectorAll('[data-vloz-podorys]')].find(e => e.dataset.vlozPodorys === 'p1').click()); await pockaj(700);
    let N = await nazov(), R = await ram(); chk(kto + 'názov je nad pohľadom, mierka pod ním, obe hrubo od ľavého okraja', N.length === 2 && N[1].t.startsWith('1:') && N[0].d <= N[1].h + 3 && N[1].d <= R.h && blizko(N[0].x, N[1].x, 1.5) && blizko(N[0].x, R.x, 2) && N.every(q => q.b === 600), [N, R]);
    const v0 = await pohlad(), stred = async () => { const [a] = await nazov(); return [a.x + a.s / 2, (a.h + a.d) / 2]; };
    if (!tablet) { await p.mouse.move(...await stred()); await pockaj(80); const r = await p.$eval('.vk .vk-nad', e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }).catch(() => null); chk(kto + 'pod kurzorom sa vyznačí len názov', !!r && r[0] <= N[0].x + 1 && r[2] >= N[0].x + N[0].s - 1 && r[3] <= R.h, [r, R]); }
    await tahaj(await stred(), [140, -8]); const v1 = await pohlad(), N1 = await nazov(); chk(kto + 'ťahaním sa posunie len názov aj s mierkou, pohľad stojí', !!v1.kn && rovnako(v1.o, v0.o) && blizko(N1[0].x - N[0].x, 140, 9) && blizko(N1[1].x - N[1].x, N1[0].x - N[0].x, 0.5) && blizko(N1[1].h - N1[0].h, N[1].h - N[0].h, 0.5), [v1.kn, N, N1]);
    chk(kto + 'v nastaveniach pohľadu pribudne návrat', !!await p.$('[data-nazov-spat]'));
    const telo = await ram(), T = [(telo.x + telo.p) / 2 + 60, (telo.h + telo.d) / 2 + 40]; await tahaj(T, [40, 30]); const N2 = await nazov(), v2 = await pohlad(); chk(kto + 'pohľad berie posunutý názov so sebou', !rovnako(v2.o, v1.o) && rovnako(v2.kn, v1.kn) && blizko(N2[0].x - N1[0].x, 40, 9) && blizko(N2[0].h - N1[0].h, 30, 9), [v1, v2, N1, N2]);
    if (!tablet) { const pred = await nazov(); await tahaj(await stred(), [60, -14], 'Shift'); const po = await nazov(); chk(kto + 'Shift ho drží rovno', blizko(po[0].h, pred[0].h, 0.5) && po[0].x > pred[0].x + 30, [pred[0], po[0]]); await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await pockaj(150); chk(kto + 'krok späť ho vráti', blizko((await nazov())[0].x, pred[0].x, 0.5)); }
    { const [a] = await nazov(), r = await ram(); await tahaj(await stred(), [r.x - a.x + 3, 0]); chk(kto + 'ľavý okraj názvu sa chytí okraja pohľadu', blizko((await nazov())[0].x, (await ram()).x, 2), [await nazov(), await ram()]); }
    if (!tablet) { const [x, y] = await stred(); await p.mouse.click(x, y, {clickCount: 2}); await pockaj(200); const pole = await p.$('.vk-pis'); chk(kto + 'dvojklik na názov ho dá prepísať', !!pole); if (pole) { await p.keyboard.type('Môj pôdorys'); await p.keyboard.press('Enter'); await pockaj(200); } chk(kto + 'prepísaný názov ostane na svojom mieste', (await nazov())[0].t === 'Môj pôdorys' && (await pohlad()).n === 'Môj pôdorys', await nazov()); await p.mouse.click(...await stred()); await pockaj(200); }
    if (!await p.$('[data-nazov-spat]')) await tahaj(await stred(), [50, -20]); await p.click('[data-nazov-spat]'); await pockaj(200); const N3 = await nazov(), R3 = await ram(); chk(kto + 'tlačidlo vráti názov nad pohľad a zmizne', !('kn' in await pohlad()) && blizko(N3[0].x, R3.x, 2) && N3[1].d <= R3.h && !await p.$('[data-nazov-spat]'), [N3, R3]);
    chk(kto + 'žiadna chyba v konzole', !S.chyby.length, S.chyby);
  } finally { await S.zavri(); }
}
console.log(`NÁZVY POHĽADOV: OK ${ok} · ZLE ${zle}`); process.exitCode = zle ? 1 : 0;
