export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  const o = await p.evaluate(() => { const s = document.querySelector('[data-anlc]'); return s ? [...s.querySelectorAll('optgroup')].map(g => g.label + ':' + g.children.length).join(' | ') + ' || ' + [...s.options].slice(-3).map(o => o.text).join(' / ') : 'bez výberu'; });
  console.log('SEL', o, 'ERR', errs.slice(0, 3).join(' ; '));
}
