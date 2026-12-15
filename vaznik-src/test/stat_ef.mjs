export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(60000);
  const o = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), Z = S.zat(), e = D.find(x => x.tm === 'V11'), K = S.combList(Z)[1], s = S.solveK(D, e, Z, K.f), So = S.R().sol[e.k];
    const pr = S.plateRun(e, s.md, s.r, 0.9); return [7, 9].map(i => { const q = pr[i], pl = So.plates[i]; return {n: q.n, at: pl.at.map(Math.round), l: pl.l, w: pl.w, a: pl.a, det: q.det.map(d => ({id: d.id, A: Math.round(d.A), ef: (d.efS || []).map(v => v.map(Math.round)), jl: d.jlS && d.jlS.map(v => v.map(Math.round)), e1: d.e1 && +d.e1.toFixed(2), e2: d.e2 && +d.e2.toFixed(2), tF: d.tF && +d.tF.toFixed(2), fd: d.fd && +d.fd.toFixed(2), F: Math.round(d.F)}))}; }); });
  console.log(JSON.stringify(o));
}
