/* 17. 12. používateľ: „keď prvý raz kliknem na krokvu 2×, označí sa strecha“. NO3D=1 node vz.mjs "$PW" ./vyber_krokva.mjs */
export default async function () { p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'vyber'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 3, wall: 1, lv: 1, A: [0, 0, 0], B: [0, 6000, 0], t: 300, hw: 2800}, {id: 4, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800},
    {id: 5, roof: 1, lv: 1, P: [[-650, -500], [5650, -500], [5650, 6500], [-650, 6500]], z: 2800, zr: 'val', zv: 2800, deg: 15, ov: 0, e: ['g', 's', 'g', 'g']},
    {id: 6, lv: 1, pre: 'K', b: 80, h: 180, rf: 1, ref: 'os', S1: [-500, 3000, 3000], S2: [5500, 3000, 3000], A: [-500, 3000, 3000], B: [5500, 3000, 3000], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(1200);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(8, -4, 10); A.ctl.target.set(2.5, 3, 3); A.ctl.update(); A.need && A.need(); }); await W(600);
  const K = await p.evaluate(() => window.__sps.SP.drw.find(d => d.pre === 'K'));
  const sc = async P => p.evaluate(P => { const A = window.__vzk, V = new A.cam.position.constructor(P[0] / 1000, P[1] / 1000, P[2] / 1000); A.cam.updateMatrixWorld(); V.project(A.cam); const r = document.querySelector('canvas').getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; }, P);
  const m = await sc([0, 1, 2].map(j => (K.A[j] + K.B[j]) / 2));
  const selNow = () => p.evaluate(() => window.__vzk.drw._selIds().map(id => { const d = window.__sps.SP.drw.find(x => x.id === id); return d ? (d.roof ? 'strecha' : d.wall ? 'stena' : d.mark) : id; }));
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Výber').click()); await W(300);
  await p.mouse.move(m[0], m[1]); await W(300); await p.screenshot({path: '/tmp/vk0.png'}); console.log('m', m, await p.evaluate(() => window.__vzk.drw.on));
  await p.mouse.click(m[0], m[1]); await W(400); console.log('1. klik', JSON.stringify(await selNow()));
  await p.mouse.click(m[0], m[1]); await W(400); console.log('2. klik', JSON.stringify(await selNow()));
  await p.mouse.click(m[0], m[1], {clickCount: 2}); await W(400); console.log('dvojklik', JSON.stringify(await selNow()));
  console.log('okno', await p.evaluate(() => { const e = document.querySelector('.dw-pm'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 200) : null; }));
  await p.screenshot({path: '/tmp/vk1.png'});
  await p.evaluate(() => { const i = document.querySelector('.dw-pm [data-pv="b"]'); i.value = '100'; i.dispatchEvent(new Event('change')); }); await W(500);
  await p.evaluate(() => { const i = document.querySelector('.dw-pm [data-pv="deg"]'); i.value = '20'; i.dispatchEvent(new Event('change')); }); await W(500);
  console.log('po zmene', JSON.stringify(await p.evaluate(() => window.__sps.SP.drw.filter(d => d.pre === 'K').map(d => [d.b, d.h, d.A, d.B, d.rf || 0]))));
}
