/* 17. 12. používateľ (snímka): dve steny, strecha nad nimi, krokva cez obe – „nefunguje nijako“. NO3D=1 node vz.mjs "$PW" ./krokva_strecha.mjs */
import fs from 'fs';
export default async function () { const OUT = '/tmp/kr'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'krokva2'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const V = process.env.VAR || 'pult';
  const L = [{id: 3, wall: 1, lv: 1, A: [0, 0, 0], B: [0, 6000, 0], t: 300, hw: 2800}, {id: 4, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800},
    {id: 5, roof: 1, lv: 1, P: [[-650, -500], [5650, -500], [5650, 6500], [-650, 6500]], z: 2800, zr: process.env.ZR || 'auto', zv: 2800, deg: 15, ov: 0, e: V === 'pult' ? ['g', 's', 'g', 'g'] : ['g', 's', 'g', 's']},
    {id: 6, lv: 1, pre: 'K', b: 80, h: 180, rf: 1, ref: 'os', S1: [-500, 3000, 3000], S2: [5500, 3000, 3000], A: [-500, 3000, 3000], B: [5500, 3000, 3000], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(1200);
  console.log('krokva', JSON.stringify(await p.evaluate(() => window.__sps.SP.drw.filter(d => d.pre === 'K').map(d => [d.A, d.B]))));
  if (process.env.FIX) { await p.evaluate(() => window.__vzk.drw._sel(6)); await W(200); await p.evaluate(() => document.querySelector('[data-wun]').click()); await W(600); console.log('fix', await p.evaluate(() => (document.querySelector('.dw-fl') || {}).innerText)); console.log('krokva po', JSON.stringify(await p.evaluate(() => window.__sps.SP.drw.filter(d => d.pre === 'K').map(d => [d.A, d.B])))); }
  console.log('pomúrnice top', JSON.stringify(await p.evaluate(() => (window.__vzk.R.pmr.layout.walls || []).map(w => [w.name, w.zt]))));
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(9, -6, 9); A.ctl.target.set(2.5, 3, 2.5); A.ctl.update(); A.need && A.need(); }); await W(400);
  await p.screenshot({path: OUT + '/0_' + V + '.png'});
  await p.evaluate(() => { if (window.__vzk.drw.on) document.querySelector('[data-ans="drw"]').click(); }); await W(800);
  await p.evaluate(() => { const a = document.querySelector('[data-ana]'); a && a.dispatchEvent(new PointerEvent('pointerdown', {button: 0, bubbles: true})); }); await W(2500);
  await p.evaluate(() => window.__sps._recalcAll && window.__sps._recalcAll()); await W(5000);
  console.log('toast', await p.evaluate(() => (document.querySelector('.an-toast') || {}).innerText));
  console.log('toastAll', await p.evaluate(() => (document.querySelector('.an-toast') || {}).innerText.replace(/\n/g, ' | '))); console.log('plates', JSON.stringify(await p.evaluate(() => { try { return (window.__vzk.R.pmr.layout.walls || []).map(w => [w.name, w.zt, w.pq && w.pq.length]); } catch (e) { return String(e); } }))); console.log('podpery', JSON.stringify(await p.evaluate(() => (window.__sps.SP.sup || []).map(u => [u.k, u.sit, u.P]))));
  await p.screenshot({path: OUT + '/1_' + V + '.png'}); }
