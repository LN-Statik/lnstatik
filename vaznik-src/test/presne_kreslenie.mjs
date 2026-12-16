/* 16. 12.: presné kreslenie – kóta k susedovi (číslo + Enter = začiatok presne) a Rozmiestniť (rovnomerne po cieľ).
   NO3D=1 node vz.mjs "$PW" ./presne_kreslenie.mjs → snímky /tmp/pk */
import fs from 'fs';
export default async function () { const OUT = '/tmp/pk'; fs.mkdirSync(OUT, {recursive: true});
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'presne'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, lv: 1, pre: 'K', b: 80, h: 180, A: [0, 0, 3000], B: [0, 6000, 3000], mark: 'K1'}, {id: 2, lv: 1, pre: 'K', b: 80, h: 180, A: [5000, 0, 3000], B: [5000, 6000, 3000], mark: 'K1'}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(400);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(2.5, 3, 16); A.ctl.target.set(2.5, 3, 3); A.ctl.update(); A.need && A.need(); }); await W(600);
  const sc = async P => p.evaluate(P => { const A = window.__vzk, V = new A.cam.position.constructor(P[0] / 1000, P[1] / 1000, P[2] / 1000); A.cam.updateMatrixWorld(); V.project(A.cam); const r = document.querySelector('.ws-view canvas, canvas').getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; }, P);
  // prút: kóta pred prvým klikom
  await p.evaluate(() => document.querySelector('[data-t="prut"], [data-tool="prut"]')?.click()); await W(300);
  let m = await sc([800, 2000, 3000]); await p.mouse.move(m[0], m[1]); await W(300); await p.mouse.move(m[0] + 2, m[1]); await W(300);
  console.log('tip', await p.evaluate(() => document.querySelector('.dw-tip')?.innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: OUT + '/0_kota.png'});
  await p.keyboard.type('600'); await p.keyboard.press('Enter'); await W(300);
  m = await sc([600, 5000, 3000]); await p.mouse.move(m[0], m[1]); await W(200); await p.keyboard.type('3000'); await p.keyboard.press('Enter'); await W(400);
  let D = await p.evaluate(() => window.__sps.SP.drw.filter(d => d.A && !d.roof).map(d => [d.id, d.A, d.B]));
  console.log('prvky', JSON.stringify(D));
  // rozmiestniť: vyber K1 (id 1), cieľ prút id 2
  await p.keyboard.press('Escape'); await p.evaluate(() => window.__vzk.drw._sel(1)); await W(300);
  await p.evaluate(() => document.querySelector('[data-rozm]').click()); await W(300);
  m = await sc([5000, 3000, 3000]); await p.mouse.move(m[0], m[1]); await W(300); await p.mouse.click(m[0], m[1]); await W(400);
  console.log('tip', await p.evaluate(() => document.querySelector('.dw-tip')?.innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: OUT + '/1_rozm.png'});
  await p.keyboard.press('Enter'); await W(500);
  D = await p.evaluate(() => window.__sps.SP.drw.filter(d => d.A && !d.roof).map(d => d.A[0]).sort((a, b) => a - b));
  console.log('x po rozmiestnení', JSON.stringify(D));
  await p.screenshot({path: OUT + '/2_hotovo.png'});
}
