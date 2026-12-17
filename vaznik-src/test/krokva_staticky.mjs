/* 17. 12.: jedna krokva na dvoch stenách – stena po prvok, podpery z pomúrnic, F5 výpočet. NO3D=1 node vz.mjs "$PW" ./krokva_staticky.mjs */
import fs from 'fs';
export default async function () { const OUT = '/tmp/ks'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (/warn|error/.test(m.type())) console.log('CON', m.text().slice(0, 200)); });
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'krokva'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, lv: 1, pre: 'K', b: 80, h: 180, A: [0, -500, 2550], B: [0, 6000, 5800], mark: 'K1'},
    {id: 3, wall: 1, lv: 1, A: [-500, 300, 0], B: [1500, 300, 0], t: 300, hw: 2000}, {id: 4, wall: 1, lv: 1, A: [-500, 4000, 0], B: [1500, 4000, 0], t: 300, hw: 2000}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(400);
  for (const id of [3, 4]) { await p.evaluate(id => window.__vzk.drw._sel(id), id); await W(200); await p.evaluate(() => document.querySelector('[data-wup]').click()); await W(300); }
  console.log('steny', JSON.stringify(await p.evaluate(() => window.__sps.SP.drw.filter(d => d.wall).map(d => [d.id, d.hw]))));
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(9, -5, 7); A.ctl.target.set(0.5, 2.5, 3); A.ctl.update(); A.need && A.need(); }); await W(400);
  await p.screenshot({path: OUT + '/0_steny.png'});
  // statika
  await p.evaluate(() => { const D = window.__vzk.drw; if (D.on) document.querySelector('[data-ans="drw"]').click(); }); await W(800);
  await p.evaluate(() => { const a = document.querySelector('[data-ana]'); a && a.dispatchEvent(new PointerEvent('pointerdown', {button: 0, bubbles: true})); }); await W(2500);
  console.log('ana', await p.evaluate(() => !!window.__sps.ana));
  await p.evaluate(() => window.__sps._recalcAll && window.__sps._recalcAll()); await W(5000);
  console.log('toast', await p.evaluate(() => (document.querySelector('.an-toast') || {}).innerText));
  console.log('podpery', JSON.stringify(await p.evaluate(() => (window.__sps.SP.sup || []).map(u => [u.k, u.sit, u.P, u.d]))));
  console.log('chk', JSON.stringify(await p.evaluate(() => window.__sps.SP.chk || {})).slice(0, 400));
  await p.screenshot({path: OUT + '/1_statika.png'}); }
