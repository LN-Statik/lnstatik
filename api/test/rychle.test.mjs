// Rýchle kreslenie (23. 12. používateľ: „diagnostiku aj na rýchle kreslenie prvkov, či fungujú správne“): tá istá postupnosť klikov, čísel a kláves pomaly, bez čakania a v 3D musí dať ten istý model (kresba nakreslená v 3D má navyše značku v3d).
// Spustenie: node test/rychle.test.mjs [postup]
import {skusobna} from './skusobna.mjs';
const ktory = process.argv[2], POMALY = 140, H = 2800; let ok = 0, zle = 0; const chk = (n, v, x = '') => { if (v) ok++; else { zle++; console.log('ZLE:', n, x); } };
const KLAVES = {Enter: ['Enter', 13, '\r'], Escape: ['Escape', 27], Tab: ['Tab', 9], Delete: ['Delete', 46]}, VON = ['Escape', 'Escape'], obvod = (W, H) => [[0, 0], [W, 0], [W, H], [0, H], [0, 0], ...VON], strecha = (x, y) => ['n:strecha', [x, y, 2800], 'Enter', 'Enter', ...VON];
// [x, y, z] = klik (mm) · 'm:x,y,z' = pohyb · '#5000' = písanie · 'Enter' = kláves · 'n:stena' = nástroj · '^z' = Ctrl + Z · 'v:s1,s2' = výber
const POSTUPY = {
  steny: ['n:stena', ...obvod(12000, 8000), 'n:obdlznik', [1000, 1000], [3000, 2500], 'Escape'],
  stenyCislom: ['n:stena', [0, 0], 'm:3000,0', '#12000', 'Enter', 'm:12000,3000', '#8000', 'Enter', 'm:3000,8000', '#12000', 'Enter', 'm:0,3000', '#8000', 'Enter', ...VON],
  vazniky: ['n:stena', ...obvod(12000, 8000), ...strecha(6000, 4000), 'n:vaznik', [600, 0, H], [600, 8000, H], [11400, 4000, H], ...VON, '^z', '^y'],
  vaznikyCislom: ['n:stena', ...obvod(12000, 8000), ...strecha(6000, 4000), 'n:vaznik', [4500, 0, H], [4500, 8000, H], 'm:6000,4000,2800', '#3000', 'Enter', ...VON, 'n:panel', [5000, 2500, H], ...VON],
  krov: ['n:stena', ...obvod(10000, 8000), ...strecha(5000, 4000), 'n:krov', [5000, 0, H], [5000, 8000, H], [7000, 4000, H], ...VON, 'n:vaznica', [0, 2500, H], [10000, 2500, H], 'Enter', ...VON, 'n:komin', [5700, 3000], ...VON],
  // druhý klik bližšie k rohu ako ku kolmici: väzník aj väznica musia ísť kolmo na stenu
  kolmo: ['n:stena', ...obvod(12000, 8000), ...strecha(6000, 4000), 'n:vaznik', [2300, 0, H], [2290, 7960, H], 'Enter', [450, 0, H], [330, 7930, H], 'Enter', ...VON, 'n:vaznica', [0, 2600, H], [12000, 2730, H], 'Enter', ...VON],
  drevodom: ['n:dstena', ...obvod(10000, 8000).slice(0, 5), [4000, 0], [4000, 8000], ...VON, 'n:strop', [2000, 3000, H], ...VON, 'n:otvorStropu', [7000, 4000, H], ...VON, 'n:nosnik', [7000, 0, H], [7000, 8000, H], ...VON],
  prikazom: ['Escape', '#st', 'Enter', [0, 0], [8000, 0], [8000, 5000], ...VON, '#cia', 'Enter', [1000, 1000], [3000, 1000], [3000, 3000], 'Enter', 'Escape', '#kot', 'Enter', [0, 0], [8000, 0], [8000, -1500], ...VON],
  upravy: ['n:stena', [0, 0], [6000, 0], [6000, 4000], ...VON, 'v:s1,s2', '#c', [0, 0], 'm:0,5000', '#6000', 'Enter', ...VON, 'v:s1', '#v', [0, 0], [0, -1000], ...VON, 'v:s2', '#z', [0, 0], [0, 4000], ...VON, 'v:s2', 'Delete'],
};
async function spusti(L, rychlo, pohlad) {
  const X = await skusobna({sirka: 1920, vyska: 1000, pohlad}), {p} = X;
  try {
    await p.evaluate(() => { const b = window.__P.m3.obal(); b.min.set(-2, -2, 0); b.max.set(14, 10, 3); window.__P.SC.domov(b); }); await X.pockaj(400); const c = await p.createCDPSession(), mys = (type, [x, y], o = {}) => c.send('Input.dispatchMouseEvent', {type, x, y, ...o}), cas = () => rychlo ? null : X.pockaj(POMALY);
    const klaves = async (k, modifiers = 0) => { const [key, kod, text] = KLAVES[k] || [k, k.toUpperCase().charCodeAt(0), modifiers ? undefined : k], o = {key, windowsVirtualKeyCode: kod, modifiers}; await c.send('Input.dispatchKeyEvent', {type: text ? 'keyDown' : 'rawKeyDown', ...o, ...(text ? {text} : {})}); await c.send('Input.dispatchKeyEvent', {type: 'keyUp', ...o}); };
    const body = new Map(); for (const q of L) { const b = Array.isArray(q) ? q : /^m:/.test(q) ? q.slice(2).split(',').map(Number) : null; if (b) body.set(q, await X.px([b[0], b[1]], b[2] || 0)); }      // polohy vopred – počas kreslenia sa na nič nečaká
    for (const q of L) {
      if (body.has(q)) { const b = body.get(q); await mys('mouseMoved', b); await cas(); if (Array.isArray(q)) { await mys('mousePressed', b, {button: 'left', clickCount: 1, buttons: 1}); await mys('mouseReleased', b, {button: 'left', clickCount: 1}); } }
      else if (q[0] === '#') for (const z of q.slice(1)) await klaves(z); else if (q[0] === '^') await klaves(q[1], 2); else if (/^n:/.test(q)) await X.nastroj(q.slice(2)); else if (/^v:/.test(q)) { await X.nastroj('vyber'); await X.vyber(q.slice(2).split(',')); } else await klaves(q);
      await cas();
    }
    await X.pockaj(500); return {P: (await X.model()).prvky.map(q => JSON.stringify(q)), chyby: X.chyby.slice()};
  } finally { await X.zavri(); }
}
for (const [meno, L] of Object.entries(POSTUPY)) { if (ktory && ktory !== meno) continue;
  const [a, b, c] = [await spusti(L, false, '2d'), await spusti(L, true, '2d'), await spusti(L, true, '3d')], rozdiel = (A, B) => { const i = Array.from({length: Math.max(A.length, B.length)}, (_, i) => i).find(i => A[i] !== B[i]); return `${A.length} a ${B.length} prvkov: ${String(A[i]).slice(0, 240)} → ${String(B[i]).slice(0, 240)}`; };
  chk(meno + ': niečo sa nakreslilo', a.P.length > 0); if (meno === 'kolmo') { const Q = a.P.map(t => JSON.parse(t)).filter(q => /^va/.test(q.typ)); chk('väzník a väznica idú kolmo na stenu, aj keď je roh bližšie', Q.length === 3 && Q.every(q => q.a[0] === q.b[0] || q.a[1] === q.b[1]), JSON.stringify(Q.map(q => [q.a, q.b]))); } chk(meno + ': rýchlo to isté ako pomaly', a.P.join() === b.P.join(), rozdiel(a.P, b.P)); const D3 = c.P.map(t => t.replace(',"v3d":true', '')); chk(meno + ': v 3D to isté ako v 2D', a.P.join() === D3.join(), rozdiel(a.P, D3)); chk(meno + ': bez chýb v konzole', ![a, b, c].some(x => x.chyby.length), [a, b, c].flatMap(x => x.chyby)[0]); }
console.log(`RYCHLE: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
