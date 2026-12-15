export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'warn') errs.push(m.text()); });
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(50000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(6000);
  await p.evaluate(() => { const b = document.querySelector('[data-anpt="pos"]'); if (b) b.click(); }); await W(4000); await p.screenshot({path: '/tmp/md0.png'});
  await p.evaluate(() => { const b = document.querySelector('.pq-l [data-anmd]'); if (b) b.click(); }); await W(2500); await p.screenshot({path: '/tmp/md1.png'});
  await p.evaluate(() => { const x = document.querySelector('[data-anmdx]'); if (x) x.click(); }); await W(1500);
  await p.evaluate(() => { const b = document.querySelector('[data-anmd="el"]'); if (b) b.click(); }); await W(2500); await p.screenshot({path: '/tmp/md2.png'});
  await p.evaluate(() => { const x = document.querySelector('[data-anmdx]'); if (x) x.click(); const b = document.querySelector('[data-anpt="ple"]'); if (b) b.click(); }); await W(3000); await p.screenshot({path: '/tmp/md4.png'}); await p.evaluate(() => { const b = document.querySelector('.pq-l [data-anmd="p11"]') || document.querySelector('.pq-l [data-anmd]'); if (b) b.click(); }); await W(2500); await p.screenshot({path: '/tmp/md3.png'}); await p.evaluate(() => { const d = document.querySelector('.an-md .ad-b'); if (d) d.scrollTop = 520; }); await W(800); await p.screenshot({path: '/tmp/md5.png'});
  console.log('ERR', errs.slice(0, 3).join(' ; '));
}
