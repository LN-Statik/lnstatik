export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(50000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(6000); await p.evaluate(() => { window.__sps.anaPT = 'info'; window.__sps._redraw && window.__sps._redraw(); }); await W(1500); console.log('DBG', await p.evaluate(() => [!!window.__sps._elInfo, !!window.__sps.anaEd, typeof window.__sps._redraw, !!document.querySelector('.an-prop')]));
  for (const t of ['info', 'sily', 'pos', 'ple']) { await p.evaluate(t => { const b = document.querySelector(`[data-anpt="${t}"]`); if (b) b.click(); }, t); await W(3500); await p.screenshot({path: `/tmp/ed_${t}.png`}); }
  console.log('ERR', errs.slice(0, 3).join(' ; '), await p.evaluate(() => !!document.querySelector('.an-prop2')));
}
