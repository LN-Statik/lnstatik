export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(40000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(5000);
  await p.evaluate(() => document.querySelector('[data-anpt="pos"]').click()); await W(4000); await p.screenshot({path: '/tmp/lb.png', clip: {x: 300, y: 350, width: 900, height: 380}});
}
