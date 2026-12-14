export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(60000);
  const o = await p.evaluate((EL) => { const S = window.__stat, D = S.anaData(), Z = S.zat(), e = D.find(x => x.tm === EL), K = S.combList(Z)[1], s = S.solveK(D, e, Z, K.f), Rr = S.R(), So = Rr.sol[e.k];
    const pr = S.plateRun(e, s.md, s.r, 0.9); const dbg = pr.slice(2,6).map(q => q.dbg);
    const p3 = {len: pr[2].det.length, d0: pr[2].det[0]};
    return {dbg: JSON.stringify(dbg), K: K.nm, ok: s.r.ok, p3: JSON.stringify(p3).slice(0, 600), nodes: s.md.nodes.length, nm: s.md.mem.length, info0: JSON.stringify(s.md.info[0]).slice(0, 200)}; }, process.env.EL);
  console.log(JSON.stringify(o, null, 1));
}
