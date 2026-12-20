// Plynulosť (20. 12.): čas načítania, najdlhšie úlohy pri 2D↔3D a otáčaní. V prehliadači bez GPU sú časy kreslenia oveľa vyššie ako u používateľa – porovnávať len medzi verziami.
export default async function () {
  if (await p.$('input[name=p]')) { await p.evaluate(() => { document.querySelector('input[name=u]').value = ''; document.querySelector('input[name=p]').value = ''; }); await p.type('input[name=u]', 'ln'); await p.type('input[name=p]', process.env.PW); await p.click('.lgok'); }
  const t0 = Date.now(); for (let i = 0; i < 120; i++) { if (await p.evaluate(() => !!(window.__vz && window.__vz.R && !window.__vz.busy))) break; await W(250); } console.log('načítanie zákazky', Date.now() - t0, 'ms'); await W(4000);
  const lt = () => p.evaluate(() => { window.__lt = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push(Math.round(e.duration)))).observe({type: 'longtask'}); } catch (e) { } });
  const sw = async (lbl, f) => { await lt(); const t = Date.now(); await f(); await W(5000); const L = await p.evaluate(() => window.__lt); console.log(lbl, 'najdlhšia úloha', Math.max(0, ...L), 'ms, spolu blokované', L.reduce((a, b) => a + b, 0), 'ms, úloh', L.length); };
  for (let i = 0; i < 2; i++) {
    await sw('→2D', () => p.evaluate(() => document.querySelector('[data-top]').click()));
    await sw('→3D', () => p.mouse.click(240, 21));
  }
  await sw('otočenie 3D', async () => { await p.mouse.move(900, 500); await p.mouse.down({button: 'left'}); for (let i = 0; i < 20; i++) await p.mouse.move(900 + i * 10, 500 + i * 3); await p.mouse.up({button: 'left'}); });
}
