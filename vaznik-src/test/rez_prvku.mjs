/* 17. 12.: pohľad zboku – rez v osi prvku, hĺbka = prvok + priložené (kliešťina). NO3D=1 node vz.mjs "$PW" ./rez_prvku.mjs → /tmp/rz */
import fs from 'fs';
export default async function () { const OUT = '/tmp/rz'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'rez'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 3, wall: 1, lv: 1, A: [0, -1000, 0], B: [0, 4000, 0], t: 300, hw: 2800}, {id: 4, wall: 1, lv: 1, A: [6000, 4000, 0], B: [6000, -1000, 0], t: 300, hw: 2800},
    {id: 8, lv: 1, pre: 'VS', b: 120, h: 160, A: [3000, -1000, 4100], B: [3000, 4000, 4100], mark: 'V1'}];
  [0, 900, 1800, 2700].forEach((y, i) => L.push({id: 20 + i, lv: 1, pre: 'K', b: 80, h: 180, A: [-500, y, 2800 - 500 * 0.5], B: [6500, y, 2800 + 7000 * 0.5 - 250], mark: 'K1'}));
  L.push({id: 30, lv: 1, pre: 'KL', b: 50, h: 160, A: [1500, 65, 3600], B: [4500, 65, 3600], mark: 'KL1'});
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(800);
  if (process.env.NP2) { await p.evaluate(() => { window.__sps.SP.lvl = [{id: 1, n: '1.NP', z: 0, h: 2800}, {id: 2, n: '2.NP', z: 3050, h: 2800}]; }); await W(200); }
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(12, -9, 9); A.ctl.target.set(3, 1.5, 3); A.ctl.update(); A.need && A.need(); }); await W(500);
  await p.screenshot({path: OUT + '/0_3d.png'});
  await p.evaluate(() => window.__vzk.drw._sel(20)); await W(300);
  await p.evaluate(() => document.querySelector('[data-secv]').click()); await W(900);
  console.log('krokva viditeľná', await p.evaluate(() => { const R = window.__vzk.renderer || null; return 'planes ' + JSON.stringify((window.__vzk.drw._clip && window.__vzk.drw._clip()) || ''); }));
  console.log('rez', await p.evaluate(() => (document.querySelector('.dw-sec') || {}).innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: OUT + '/1_rez.png'});
  await p.keyboard.press('ArrowRight'); await W(800);
  console.log('→', await p.evaluate(() => (document.querySelector('.dw-sec') || {}).innerText.replace(/\s+/g, ' ')), JSON.stringify(await p.evaluate(() => window.__vzk.drw._selIds())));
  await p.screenshot({path: OUT + '/2_dalsi.png'});
  await p.keyboard.press('Escape'); await W(600);
  console.log('esc', await p.evaluate(() => !!document.querySelector('.dw-sec')));
  await p.screenshot({path: OUT + '/3_spat.png'}); }
