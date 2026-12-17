/* 17. 12.: ručná podpera klikom na prút (nie len do uzla). Pultová strecha, krokva len na nižšej stene → klik podpera pri vyššej stene → F5 vyhovuje.
   NO3D=1 node vz.mjs "$PW" ./podpera_klik.mjs */
import fs from 'fs';
export default async function () { const OUT = '/tmp/pp'; fs.mkdirSync(OUT, {recursive: true}); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'podpera'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 4, wall: 1, lv: 1, A: [5000, 6000, 0], B: [5000, 0, 0], t: 300, hw: 2800},
    {id: 5, roof: 1, lv: 1, P: [[-650, -500], [5650, -500], [5650, 6500], [-650, 6500]], z: 2800, zr: 'val', zv: 2800, deg: 15, ov: 0, e: ['g', 's', 'g', 'g']},
    {id: 6, lv: 1, pre: 'K', b: 80, h: 180, rf: 1, ref: 'os', S1: [-500, 3000, 3000], S2: [5500, 3000, 3000], A: [-500, 3000, 3000], B: [5500, 3000, 3000], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(1200);
  await p.evaluate(() => { if (window.__vzk.drw.on) document.querySelector('[data-ans="drw"]').click(); }); await W(800);
  await p.evaluate(() => { const a = document.querySelector('[data-ana]'); a && a.dispatchEvent(new PointerEvent('pointerdown', {button: 0, bubbles: true})); }); await W(2500);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(2.5, -7, 6); A.ctl.target.set(2.5, 3, 3.5); A.ctl.update(); A.need && A.need(); }); await W(600);
  const K = await p.evaluate(() => window.__sps.SP.drw.find(d => d.pre === 'K')); console.log('K', JSON.stringify([K.A, K.B]));
  const sc = async P => p.evaluate(P => { const A = window.__vzk, V = new A.cam.position.constructor(P[0] / 1000, P[1] / 1000, P[2] / 1000); A.cam.updateMatrixWorld(); V.project(A.cam); const r = document.querySelector('canvas').getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; }, P);
  const at = f => [0, 1, 2].map(j => K.A[j] + (K.B[j] - K.A[j]) * f);
  console.log('D', JSON.stringify(await p.evaluate(() => { const D = window.__sps._anaData(); return D.map(e => [e.k, e.tm, !!window.__vzk.R.sol[e.k]]); })));
  let m; await p.evaluate(() => { const D = window.__sps._anaData(); window.__sps._anaEdStart(D[0].k); }); await W(1500);
  console.log('ed', await p.evaluate(() => !!window.__sps.anaEd), await p.evaluate(() => [...document.querySelectorAll('[data-antl]')].map(b => b.dataset.antl).join(',')));
  console.log('tools', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.an-tools, .an-ed, [data-antl], .an-edp, .an-side')].map(e => [e.className, getComputedStyle(e).display, e.getBoundingClientRect().width|0]).slice(0, 8))));
  await p.screenshot({path: OUT + '/ed.png'});
  await p.evaluate(() => document.querySelector('[data-antl="sup"]').click()); await W(400);
  m = await sc(at((500 + 0) / 6000)); await p.mouse.click(m[0], m[1]); await W(800);
  m = await sc(at(5500 / 6000)); await p.mouse.click(m[0], m[1]); await W(800);
  console.log('podpery', JSON.stringify(await p.evaluate(() => (window.__sps.SP.sup || []).map(u => [u.i, u.mi, u.t, u.P, u.auto ? 'auto' : 'ručná']))));
  await p.screenshot({path: OUT + '/0.png'});
  await p.keyboard.press('Escape'); await W(300);
  await p.evaluate(() => window.__sps._recalcAll && window.__sps._recalcAll()); await W(5000);
  console.log('toastAll', await p.evaluate(() => (document.querySelector('.an-toast') || {}).innerText.replace(/\n/g, ' | ')));
  console.log('podpery po F5', JSON.stringify(await p.evaluate(() => (window.__sps.SP.sup || []).map(u => [u.i, u.mi, u.P, u.auto ? 'auto' : 'ručná'])))); }
