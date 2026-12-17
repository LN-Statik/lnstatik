/* 17. 12. používateľ: „stena po prvok – dvíhajú sa naraz dve steny“. Steny spojené v rohu. NO3D=1 node vz.mjs "$PW" ./stena_roh.mjs */
export default async function () { p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'roh'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, wall: 1, lv: 1, A: [0, 0, 0], B: [0, 6000, 0], t: 300, hw: 2800}, {id: 2, wall: 1, lv: 1, A: [0, 6000, 0], B: [5000, 6000, 0], t: 300, hw: 2800}, {id: 3, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800},
    {id: 6, lv: 1, pre: 'K', b: 80, h: 180, ref: 'os', A: [-500, 3000, 4600], B: [5500, 3000, 2990], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(800);
  const H = () => p.evaluate(() => window.__sps.SP.drw.filter(d => d.wall).map(d => 'S' + d.id + ':' + d.hw + (d.A[2] ? '@' + d.A[2] : '')).join(' '));
  console.log('pred', await H());
  await p.evaluate(() => window.__vzk.drw._sel(1)); await W(200); await p.evaluate(() => document.querySelector('[data-wup]').click()); await W(500);
  console.log('S1 po prvok', await H(), await p.evaluate(() => (document.querySelector('.dw-fl') || {}).innerText));
  await p.evaluate(() => window.__vzk.drw._sel(6)); await W(200); await p.evaluate(() => document.querySelector('[data-wun]').click()); await W(500);
  console.log('K1 steny pod', await H(), await p.evaluate(() => (document.querySelector('.dw-fl') || {}).innerText)); }
