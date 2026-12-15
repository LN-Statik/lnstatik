export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(50000);
  const o = await p.evaluate((EL) => { const S = window.__stat, D = S.anaData(), Z = S.zat(), e = D.find(x => x.tm === EL), K = S.combList(Z)[1], s = S.solveK(D, e, Z, K.f);
    return S.plateRun(e, s.md, s.r, 0.9).filter(q => !q.err).map(q => [q.n, q.dim, q.det.map(d => [d.id, Math.round(d.F), Math.round(d.A), +(d.tF||0).toFixed(2), +(d.fd||0).toFixed(2), Math.round((d.MA||0)/1000), +(d.tM||0).toFixed(2), +(d.f00||0).toFixed(2), Math.round((d.e1||0)*100), d.l ? Math.round(d.l) : null, d.sn ? +d.sn.toFixed(1) : null, d.Rn, Math.round((d.e2||0)*100)])]); }, process.env.EL || 'V11');
  console.log('PL', JSON.stringify(o));
}
