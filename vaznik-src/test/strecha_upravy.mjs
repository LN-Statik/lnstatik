/* 16. 12.: úpravy strešnej roviny – klik na číslo hrany (štít, polvalba, sklon, presah, pult) a rýchly tvar.
   NO3D=1 node vz.mjs "$PW" ./strecha_upravy.mjs → snímky /tmp/su */
import fs from 'fs';
export default async function () { const OUT = '/tmp/su'; fs.mkdirSync(OUT, {recursive: true});
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', 'strecha'); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  const L = [{id: 1, roof: 1, lv: 1, lvz: 0, P: [[0, 0], [12000, 0], [12000, 8000], [0, 8000]], z: 3000, zr: 'val', zv: 2800, deg: 35, ov: 500, e: ['s', 's', 's', 's']}];
  await p.evaluate(L => window.__vzk.drw._load(L), L); await W(400);
  await p.evaluate(() => { const A = window.__vzk; A.cam.position.set(-6, -10, 14); A.ctl.target.set(6, 4, 3); A.ctl.update(); A.need && A.need(); }); await W(500);
  await p.evaluate(() => window.__vzk.drw._sel(1)); await W(500);
  const lab = async i => p.evaluate(i => { const c = [...document.querySelectorAll('.dw-ov circle')].filter(x => +x.getAttribute('r') >= 9)[i]; if (!c) return null; const r = c.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, i);
  const shot = async n => { await W(400); await p.screenshot({path: OUT + '/' + n + '.png'}); };
  await shot('0_valba');
  let m = await lab(1); await p.mouse.click(...m); await shot('1_menu');
  await p.evaluate(() => document.querySelector('.dw-rm [data-rt="g"]').click()); await W(300);
  m = await lab(3); await p.mouse.click(...m); await p.evaluate(() => document.querySelector('.dw-rm [data-rt="g"]').click()); await shot('2_sedlo');
  await p.evaluate(() => document.querySelector('.dw-rm [data-rt="p"]').click()); await shot('3_polvalba1');
  await p.keyboard.press('Escape');
  await p.evaluate(() => { const s = document.querySelector('[data-rshape]'); s.value = 'pul'; s.dispatchEvent(new Event('change')); }); await shot('4_pult');
  console.log('drw', JSON.stringify((await p.evaluate(() => window.__sps && window.__sps.SP.drw || [])).filter(d => d.roof).map(d => [d.e, d.ph, d.oe])));
}
