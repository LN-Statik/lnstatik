export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(5000);
  const r = await p.evaluate(() => [...document.querySelectorAll('*')].filter(e => { const c = getComputedStyle(e); return (c.backdropFilter && c.backdropFilter !== 'none') && e.offsetParent !== null; }).map(e => e.tagName + '.' + [...e.classList].join('.') + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height) + ' ' + getComputedStyle(e).backdropFilter));
  console.log('BF', r.length); r.forEach(x => console.log('BF', x));
  const t = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), Z = S.zat(); const t0 = performance.now(); let n = 0; D.forEach(e => { if (n > 40) return; n++; S.combEnv(D, e, Z); }); return [n, Math.round(performance.now() - t0)]; });
  console.log('ENV', t);
  const sp = await p.evaluate(() => { let n = 0, m = 0; const sc = window.__vzScene || null; return sc ? 1 : 0; });
}
