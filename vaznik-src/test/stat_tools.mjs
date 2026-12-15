export default async function () {
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(50000);
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); window.__sps.elSel = {t: 'm', k: e.k}; window.__sps._anaEdStart(e.k); }); await W(6000);
  await p.evaluate(() => { const b = document.querySelector('[data-anpt="pos"]'); if (b) b.click(); }); await W(4000); await p.screenshot({path: '/tmp/t0.png'});
  await p.evaluate(() => { const b = document.querySelector('[data-antl="nm"]'); if (b) b.click(); }); await W(1500); await p.screenshot({path: '/tmp/t1.png', clip: {x: 0, y: 900, width: 1600, height: 100}});
  // export model V11 – kombinácia MSÚ s najvyšším využitím
  const out = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'), Z = S.zat(), env = S.combEnv(D, e, Z); const K = S.combList(Z).find(k => k.nm === env.r.cs); const v = S.solveK(D, e, Z, K.f); const md = v.md, r = v.r;
    return {cs: env.r.cs, eta: env.r.eta, B: env.r.B, k: env.r.k, f: K.f, md: {nodes: md.nodes, mem: md.mem.map((m, mi) => ({i: m.i, j: m.j, E: m.E, A: m.A, I: m.I, hA: m.hA, hB: m.hB, q: m.q, P: m.P, info: md.info && md.info[mi] ? {bn: md.info[mi].bn, L: md.info[mi].L, ly: md.info[mi].ly, lz: md.info[mi].lz, sc: md.info[mi].sc, mt: md.info[mi].mt, rl: md.info[mi].rl} : null})), sup: md.sup, supM: md.supM, nl: md.nl}, res: r.ok ? {sumF: r.sumF, sumR: r.sumR, reac: r.reac, mx: r.mem.map(m => m && m.max)} : r.msg, mm: env.mm.filter(Boolean).map(q => ({bn: q.bn, eta: q.eta, k: q.k, cs: q.cs})) }; });
  (await import('fs')).writeFileSync('/tmp/v11md.json', JSON.stringify(out));
  const n0 = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); return e.M.length; });
  await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'); const SP = window.__sps.SP; const bot = e.M.filter(x => /Doln/.test(x.kd)).sort((a, b) => Math.hypot(b.B[1] - b.A[1], b.B[0] - b.A[0]) - Math.hypot(a.B[1] - a.A[1], a.B[0] - a.A[0]))[0], P1 = [0, 1, 2].map(i => (bot.A[i] * 0.3 + bot.B[i] * 0.7)); let P2 = null; e.M.filter(x => /Horn/.test(x.kd)).forEach(x => { const t = (P1[1] - x.A[1]) / ((x.B[1] - x.A[1]) || 1e-9); if (t > 0 && t < 1) P2 = [0, 1, 2].map(i => x.A[i] + (x.B[i] - x.A[i]) * t); }); const f = window.__sps._fromW; SP.geo = {V11: {add: [{a: f(e.k, P1), b: f(e.k, P2), bw: 45, h: 100}]}}; window.__tp = [P1, P2]; }); await W(500);
  const n1 = await p.evaluate(() => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === 'V11'), Z = S.zat(), env = S.combEnv(D, e, Z); const u = e.M[e.M.length - 1]; return [e.M.length, e.N.length, env.r.eta, env.r.B, env.err, (env.per[0] || {}).err, u.A.map(Math.round), u.B.map(Math.round), e.N.slice(0, 3).map(n => n.map(Math.round))]; });
  await p.evaluate(() => { delete window.__sps.SP.geo; });
  console.log('M', n0, '→', JSON.stringify(n1), 'gov', out.cs, out.eta, out.B, out.k);
  console.log('ERR', errs.slice(0, 3).join(' ; '));
}
