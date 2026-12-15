export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => { const b = [...document.querySelectorAll('button,a')].find(x => x.textContent.trim() === 'Projekt'); if (b) b.click(); }); await W(2500);
  await p.screenshot({path: '/tmp/pj.png'});
  await p.evaluate(() => { const b = document.querySelector('[data-ptab="3"]'); if (b) b.click(); }); await W(1000); await p.screenshot({path: '/tmp/pj2.png'});
  console.log('ERR', errs.join(';'));
}
