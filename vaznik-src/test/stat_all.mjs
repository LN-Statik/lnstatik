export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000); if (process.env.CHJ) await p.evaluate(v => { window.__sps.SP.proj = Object.assign(window.__sps.SP.proj || {}, {chj: v}); }, process.env.CHJ);
  const r = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), Z = S.zat(), out = []; D.filter(e => /^V/.test(e.tm)).forEach(e => { if (out.some(o => o.tm === e.tm)) return; const env = S.combEnv(D, e, Z); out.push({tm: e.tm, eta: Math.round(env.r.eta * 1000) / 10, B: env.r.B, k: env.r.k, d: Math.round(env.d.eta * 1000) / 10, err: env.err, msg: (env.per.find(q => q.err) || {}).err}); }); return out; });
  r.forEach(o => console.log('R', JSON.stringify(o)));
}
