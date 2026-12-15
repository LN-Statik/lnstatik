export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => { const b = document.querySelector('[data-ansx="Zoff"]') || [...document.querySelectorAll('.an-side button')].find(x => /Zaťaženie/.test(x.title || '')); if (b && !b.classList.contains('on')) b.click(); }); await W(2000);
  for (const t of ['S', 'G', 'W']) { await p.evaluate(t => { const Z = window.__stat.zat(); const c = Z.cases.find(x => x.typ === t); if (c) Z.act = c.id; window.__sps._redraw && window.__sps._redraw(); const s = document.querySelector('[data-anlc]'); if (s) { s.value = c.id; s.dispatchEvent(new Event('change')); } }, t); await W(4000); await p.screenshot({path: '/tmp/z' + t + '.png'}); }
  console.log('ERR', errs.join(';'));
}
