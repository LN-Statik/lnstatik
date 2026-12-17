/* 17. 12.: stena po prvok nad – vrch steny pod spodok krokvy. NO3D=1 node vz.mjs "$PW" ./stena_po_prvok.mjs */
import fs from 'fs';
export default async function () { const OUT = '/tmp/sp'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'stena'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, lv: 1, pre: 'K', b: 80, h: 180, A: [0, 0, 2800], B: [0, 6000, 5800], mark: 'K1'}, {id: 2, lv: 1, pre: 'K', b: 80, h: 180, ref: 'os', A: [1000, 0, 2800], B: [1000, 6000, 5800], mark: 'K2'}, {id: 3, wall: 1, lv: 1, A: [-500, 3000, 0], B: [1500, 3000, 0], t: 300, hw: 2000}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(400);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(8, -4, 6); A.ctl.target.set(0.5, 3, 3); A.ctl.update(); A.need && A.need(); }); await W(500);
  await p.evaluate(() => window.__vzk.drw._sel(3)); await W(300);
  await p.evaluate(() => document.querySelector('[data-wup]').click()); await W(600);
  console.log('hw', await p.evaluate(() => window.__sps.SP.drw.find(d => d.wall).hw), 'flash', await p.evaluate(() => (document.querySelector('.dw-fl') || {}).innerText));
  await p.screenshot({path: OUT + '/0.png'}); }
