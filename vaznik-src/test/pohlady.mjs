/* 17. 12.: klávesy 1 pôdorys, 2 rez, 3–6 pohľady. NO3D=1 node vz.mjs "$PW" ./pohlady.mjs → /tmp/ph */
import fs from 'fs';
export default async function () { const OUT = '/tmp/ph'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'pohlady'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 3, wall: 1, lv: 1, A: [0, -1000, 0], B: [0, 4000, 0], t: 300, hw: 2800}, {id: 4, wall: 1, lv: 1, A: [6000, 4000, 0], B: [6000, -1000, 0], t: 300, hw: 2800}];
  [0, 900, 1800, 2700].forEach((y, i) => L.push({id: 20 + i, lv: 1, pre: 'K', b: 80, h: 180, A: [-500, y, 2550], B: [6500, y, 5800], mark: 'K1'}));
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(800);
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Výber').click()); await W(300);
  for (const k of ['1', '3', '4']) { await p.keyboard.press(k); await W(700); console.log(k, await p.evaluate(() => { const c = window.__vzk.cam; return [c.fov, +c.position.x.toFixed(1), +c.position.y.toFixed(1), +c.position.z.toFixed(1)].join(' '); })); await p.screenshot({path: OUT + '/' + k + '.png'}); }
  await p.evaluate(() => window.__vzk.drw._sel(21)); await p.keyboard.press('2'); await W(700); console.log('2', await p.evaluate(() => (document.querySelector('.dw-sec') || {}).innerText.replace(/\s+/g, ' ')));
  await p.keyboard.press('Escape'); await W(400); await p.keyboard.press('Escape'); await W(400);
  console.log('esc fov', await p.evaluate(() => window.__vzk.cam.fov)); }
