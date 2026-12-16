/* 16. 12.: načíta nakreslené (SP.drw) zo zákazky používateľa – kópia v /tmp/vzdata/<SRC>/sp.json (mimo repa) – do nového projektu a spraví snímky.
   SRC=26ZK000 ZK=NONE0000 NO3D=1 node vz.mjs "$PW" ./nakreslene.mjs   (OUT=/tmp/nk – priečinok snímok; KAM='x,y,z;tx,ty,tz' v m) */
import fs from 'fs';
export default async function () { const SRC = process.env.SRC || '26ZK000', OUT = process.env.OUT || '/tmp/nk'; fs.mkdirSync(OUT, {recursive: true});
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  const SP = JSON.parse(fs.readFileSync('/tmp/vzdata/' + SRC + '/sp.json', 'utf8'));
  await p.evaluate(() => { const b = document.querySelector('[data-pk2]') || document.querySelector('#ap-zk'); if (b) b.click(); }); await W(800);
  await p.evaluate(() => document.querySelector('[data-np]').click()); await W(400);
  await p.type('#vz-npc', 'T' + Date.now().toString(36).slice(-6).toUpperCase()); await p.type('#vz-npn', SRC); await p.click('[data-npgo]'); await W(6000);
  if (!(await p.evaluate(() => window.__vzk.drw.on))) { await p.evaluate(() => document.querySelector('[data-ans="drw"]').click()); await W(800); }
  await p.evaluate(L => window.__vzk.drw._load(L), SP.drw || []); await W(500);
  await p.evaluate(() => window.__vzk.drw.close()); await W(5000);
  const K = (process.env.KAM || '').split(';').filter(Boolean).map(s => s.split(',').map(Number));
  const vw = K.length ? [K] : [[[3, -17, 6], [7.8, -9, 2.8]], [[16, -14, 5], [7.8, -9.5, 2.8]], [[7.8, -15, 3.2], [7.8, -10, 3.2]]];
  for (let i = 0; i < vw.length; i++) { await p.evaluate(([c, t]) => { const A = window.__vzk; A.cam.position.set(...c); A.ctl.target.set(...t); A.ctl.update(); A.need && A.need(); }, vw[i]); await W(800); await p.screenshot({path: OUT + '/v' + i + '.png'}); }
  console.log('väzníky', JSON.stringify((await p.evaluate(() => window.__sps && window.__sps.SP.drw || [])).filter(d => d.tpl).map(d => d.mark + ' low=' + JSON.stringify(d.low))));
}
