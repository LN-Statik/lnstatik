/* 17. 12.: systém podlaží – tabuľka podlaží, pracovná rovina, výška pri kurzore, posun prvkov so zmenou podlažia. NO3D=1 node vz.mjs "$PW" ./podlazia.mjs → /tmp/pl */
import fs from 'fs';
export default async function () { const OUT = '/tmp/pl'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'podlazia'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, wall: 1, lv: 1, A: [0, 0, 0], B: [0, 6000, 0], t: 300, hw: 2800}, {id: 2, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800}, {id: 7, wall: 1, lv: 1, A: [2500, 0, 0], B: [2500, 6000, 0], t: 200, hw: 2500},
    {id: 5, roof: 1, lv: 1, lvz: 0, P: [[-650, -500], [5650, -500], [5650, 6500], [-650, 6500]], z: 2800, zr: 'val', zv: 2800, deg: 15, ov: 0, e: ['g', 's', 'g', 's']},
    {id: 8, lv: 1, pre: 'VD', b: 120, h: 160, A: [0, 0, 2800], B: [0, 6000, 2800], mark: 'P1'}, {id: 9, lv: 1, pre: 'S', b: 120, h: 120, ref: 'os', A: [2500, 3000, 0], B: [2500, 3000, 2800], mark: 'S1'}, {id: 10, lv: 1, pre: 'T', b: 100, h: 200, A: [0, 3000, 1500], B: [5000, 3000, 1500], mark: 'T1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(800);
  const D = () => p.evaluate(() => window.__sps.SP.drw.map(d => d.wall ? 'S' + d.id + ' z' + d.A[2] + ' h' + d.hw : d.roof ? 'R zv' + d.zv : (d.mark || d.id) + ' ' + d.A[2] + '→' + d.B[2]).join(' | '));
  console.log('pred', await D());
  // pracovná rovina pri prúte
  await p.evaluate(() => [...document.querySelectorAll('.dw-tb')].find(b => /Prút/.test(b.innerText)).click()); await W(300);
  console.log('lišta', await p.evaluate(() => (document.querySelector('.dw-lv') || {}).innerText.replace(/\s+/g, ' ')));
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(9, -6, 8); A.ctl.target.set(2.5, 3, 1.5); A.ctl.update(); A.need && A.need(); }); await W(400);
  await p.mouse.move(800, 600); await W(200); await p.mouse.move(805, 600); await W(300);
  console.log('tip', await p.evaluate(() => (document.querySelector('.dw-tip') || {}).innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: OUT + '/0.png'});
  // tabuľka podlaží: 1.NP výška stien 3000
  await p.evaluate(() => document.querySelector('[data-lvt]').click()); await W(300);
  await p.evaluate(() => { const i = document.querySelector('.dw-lt [data-lk="h"]'); i.value = '3000'; i.dispatchEvent(new Event('change')); }); await W(600);
  console.log('h=3000', await D());
  await p.evaluate(() => document.querySelector('.dw-lt [data-ladd]').click()); await W(400);
  console.log('podlažia', JSON.stringify(await p.evaluate(() => window.__sps.SP.lvl)));
  await p.evaluate(() => { const i = document.querySelector('.dw-lt [data-lk="z"]'); i.value = '200'; i.dispatchEvent(new Event('change')); }); await W(600);
  console.log('podlaha 1.NP +200', await D(), JSON.stringify(await p.evaluate(() => window.__sps.SP.lvl.map(l => [l.n, l.z]))));
  await p.screenshot({path: OUT + '/1.png'}); }
