// statika – výpis pre porovnanie s Pamirom: ZK=26ZK157 EL=V11 node vz.mjs <heslo> ./stat_dump.mjs
export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); });
  await W(9000);
  await p.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F5'}))); await W(+(process.env.F5W || 60000));
  if (process.env.LZD) await p.evaluate(v => { window.__sps.SP.proj.lzd = v; }, +process.env.LZD);
  const out = await p.evaluate((EL) => { const S = window.__stat; if (!S) return 'bez __stat'; const D = S.anaData(), Z = S.zat(); if (!D || !Z) return 'bez dát';
    const res = { cases: Z.cases.map(c => [c.id, c.n, c.q, c.off ? 'off' : 'on']), els: [] };
    D.filter(e => !EL || EL.split(',').includes(e.tm)).forEach(e => { const r = {tm: e.tm, k: e.k, bw: Math.round(S.tribW(D, e))};
      try { const env = S.combEnv(D, e, Z); r.r = [Math.round(env.r.eta * 100), env.r.cs, env.r.B, env.r.k]; r.d = [Math.round(env.d.eta * 100), env.d.cs]; r.p = [Math.round(env.p.eta * 100), env.p.cs, 'P' + env.p.n, env.p.B, env.p.k]; r.err = env.err; r.e0 = (env.per.find(q => q.err) || {}).err; r.ana = !!(window.__sps && window.__sps.ana); r.sup = ((window.__sps && window.__sps.SP && window.__sps.SP.sup) || []).filter(u => u.k === e.k).length;
        const K = S.combList(Z).find(q => q.nm === env.r.cs); if (K) { const s = S.solveK(D, e, Z, K.f); const ck = S.solCheck(s.md, s.r, null, {gam: 1, kmod: 0.9}); r.mem = ck.mem.map((q, i) => q ? ['B' + (i + 1), q.sec, Math.round(q.eta * 100), q.k, Math.round(s.md.info[i].L), Math.round(s.md.info[i].ly), Math.round(s.md.info[i].lz), +(q.d.Nc).toFixed(2), +(q.d.Nt).toFixed(2), +(q.d.M).toFixed(2)] : null); r.reac = s.r.reac.map(q => q.F.map(v => +v.toFixed(2))); }
        r.pl = (env.pl || []).filter(Boolean).map(q => q.err ? ['P' + q.n, q.type, q.err] : ['P' + q.n, q.type, Math.round(q.eta * 100), q.B, q.k]); } catch (er) { r.ex = String(er.stack).slice(0, 300); }
      res.els.push(r); });
    return res; }, process.env.EL || '');
  console.log(JSON.stringify(out, null, 0).replace(/\],\[/g, '],\n['));
}
