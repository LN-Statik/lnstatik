/* 17. 12.: uloženie – značky (zelená leží / červená medzera, zasahuje), rez v paneli, Osadiť na podpery. NO3D=1 node vz.mjs "$PW" ./ulozenie.mjs → /tmp/ul */
import fs from 'fs';
export default async function () { const OUT = '/tmp/ul'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'ulozenie'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 3, wall: 1, lv: 1, A: [0, 0, 0], B: [0, 6000, 0], t: 300, hw: 2800}, {id: 4, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800},
    {id: 8, lv: 1, pre: 'VS', b: 120, h: 160, A: [2500, 0, 3300], B: [2500, 6000, 3300], mark: 'V1'},
    {id: 6, lv: 1, pre: 'K', b: 80, h: 180, A: [-500, 3000, 4000], B: [5500, 3000, 2950], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(800);
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Výber').click()); await W(300);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(2.5, -6, 6); A.ctl.target.set(2.5, 3, 3); A.ctl.update(); A.need && A.need(); }); await W(500);
  console.log('značky', await p.evaluate(() => [...document.querySelectorAll('.dw-ov text')].map(t => t.textContent).filter(t => /↕|✕/.test(t)).join(' | ')), await p.evaluate(() => document.querySelectorAll('.dw-ov circle[r="4"]').length + ' zelených'));
  await p.screenshot({path: OUT + '/0.png'});
  const K = await p.evaluate(() => window.__sps.SP.drw.find(d => d.pre === 'K'));
  const sc = async P => p.evaluate(P => { const A = window.__vzk, V = new A.cam.position.constructor(P[0] / 1000, P[1] / 1000, P[2] / 1000); A.cam.updateMatrixWorld(); V.project(A.cam); const r = document.querySelector('canvas').getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; }, P);
  const m = await sc([0, 1, 2].map(j => K.A[j] + (K.B[j] - K.A[j]) * 0.3)); await p.mouse.move(m[0], m[1]); await W(200); await p.mouse.click(m[0], m[1], {clickCount: 2}); await W(600);
  console.log('panel', await p.evaluate(() => (document.querySelector('.dw-ul') || {}).innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: OUT + '/1.png'});
  await p.evaluate(() => document.querySelector('.dw-pm [data-pa="seat"]').click()); await W(600);
  console.log('po osadení', await p.evaluate(() => (document.querySelector('.dw-ul') || {}).innerText.replace(/\s+/g, ' ')), JSON.stringify(await p.evaluate(() => window.__sps.SP.drw.find(d => d.pre === 'K')).then(d => [d.A, d.B])));
  console.log('značky po', await p.evaluate(() => [...document.querySelectorAll('.dw-ov text')].map(t => t.textContent).filter(t => /↕|✕/.test(t)).join(' | ')), await p.evaluate(() => document.querySelectorAll('.dw-ov circle[r="4"]').length + ' zelených'));
  await p.screenshot({path: OUT + '/2.png'}); }
