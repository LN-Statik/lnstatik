export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(50000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(6000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'), Z = S.zat(); window.__sps.anaLd = 'c:' + Z.act + '|' + e.k + '|' + e.M[0].mi; window.__sps.anaPT = 'info'; window.__sps._redraw && window.__sps._redraw(); }); await W(500);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'Shift'}))); await p.mouse.move(800, 500); await p.mouse.move(810, 505); await W(4000);
  await p.screenshot({path: '/tmp/ld.png'});
  const t0 = Date.now(); for (const k of ['sily', 'pos', 'ple', 'info']) { await p.evaluate(k => { const b = document.querySelector(`[data-anpt="${k}"]`); if (b) b.click(); }, k); await W(50); } console.log('prepínanie 4 záložiek ms', Date.now() - t0);
  const tm = await p.evaluate(async () => { const r = []; for (const k of ['pos', 'ple', 'sily', 'info']) { const t = performance.now(); document.querySelector(`[data-anpt="${k}"]`).click(); await new Promise(r2 => requestAnimationFrame(() => requestAnimationFrame(r2))); r.push(k + ' ' + Math.round(performance.now() - t)); } return r; });
  console.log('TM', tm.join(', '));
  console.log('ERR', errs.slice(0, 3).join(' ; '));
}
