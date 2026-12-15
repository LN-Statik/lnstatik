export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(9000);
  await p.screenshot({path: '/tmp/br.png'}); console.log('ERR', errs.slice(0, 2).join(';'), await p.evaluate(() => !!document.querySelector('[data-ans="BRoff"]')));
}
