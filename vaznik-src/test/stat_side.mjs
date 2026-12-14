export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.screenshot({path: '/tmp/side0.png', clip: {x: 1150, y: 200, width: 450, height: 620}});
  await p.evaluate(() => { const b = document.querySelector('[data-ansxo="Zoff"]'); if (b) b.click(); }); await W(1500);
  await p.screenshot({path: '/tmp/side1.png', clip: {x: 1000, y: 200, width: 600, height: 620}});
}
