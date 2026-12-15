export default async function () {
  const cl = await p.createCDPSession(); await cl.send('Profiler.enable'); await cl.send('Profiler.setSamplingInterval', {interval: 200});
  const t0 = Date.now(); await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(5000);
  await p.evaluate(t => document.querySelector('[data-anpt="' + t + '"]').click(), process.env.TAB || 'pos'); await W(4000);
  await cl.send('Profiler.start');
  await p.evaluate(() => { window.__fr = []; let l = performance.now(); const f = t => { window.__fr.push(t - l); l = t; if (window.__fr.length < 400) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const cv = await p.$('canvas'); const bb = await cv.boundingBox(); const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
  await p.mouse.move(cx, cy); await p.mouse.down({button: 'right'}); for (let i = 0; i < 60; i++) { await p.mouse.move(cx + i * 4, cy + i); await W(16); } await p.mouse.up({button: 'right'});
  await p.mouse.move(cx, cy); await p.mouse.down(); for (let i = 0; i < 60; i++) { await p.mouse.move(cx - i * 4, cy); await W(16); } await p.mouse.up();
  const {profile} = await cl.send('Profiler.stop');
  const fr = await p.evaluate(() => window.__fr.slice(2)); fr.sort((a, b) => a - b); console.log('FRAMES n', fr.length, 'median', fr[fr.length >> 1].toFixed(1), 'p90', fr[Math.floor(fr.length * 0.9)].toFixed(1), 'max', fr[fr.length - 1].toFixed(1));
  const self = new Map(), byId = new Map(profile.nodes.map(n => [n.id, n])); const dt = profile.timeDeltas; profile.samples.forEach((id, i) => { const n = byId.get(id), k = n.callFrame.functionName + ' ' + (n.callFrame.url || '').split('/').pop() + ':' + n.callFrame.lineNumber; self.set(k, (self.get(k) || 0) + (dt[i] || 0)); });
  [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).forEach(([k, v]) => console.log('P', (v / 1000).toFixed(0), 'ms', k));
}
