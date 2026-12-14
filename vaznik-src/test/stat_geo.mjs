export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  const o = await p.evaluate((EL) => { const S = window.__stat, D = S.anaData(), e = D.find(x => x.tm === EL); const md = S.solModel(D, e, S.zat(), S.zat().cases[1]);
    const N = e.N.map(n => n.map(Math.round)); const inner = []; e.M.forEach((x, mi) => { const A = x.A, B = x.B, L = Math.hypot(B[0]-A[0], B[1]-A[1], B[2]-A[2]); e.N.forEach((n, ni) => { if (n === A || n === B) return; const t = ((n[0]-A[0])*(B[0]-A[0])+(n[1]-A[1])*(B[1]-A[1])+(n[2]-A[2])*(B[2]-A[2]))/(L*L); if (t < 0.01 || t > 0.99) return; const q = [0,1,2].map(j => A[j]+(B[j]-A[j])*t); if (Math.hypot(q[0]-n[0], q[1]-n[1], q[2]-n[2]) < 30) inner.push(['B'+(mi+1), 'N'+(ni+1), t.toFixed(2)]); }); });
    return {nN: N.length, M: e.M.map((x, i) => ['B'+(i+1), 'N'+(e.N.indexOf(x.A)+1), 'N'+(e.N.indexOf(x.B)+1), x.kd, x.mi]), inner, loads: md.mem.map((m, i) => [i, m.q.length, m.q.map(q => q.q0.map(v => +v.toFixed(3)))].slice(0,3)).filter(x => x[1]), nl: md.nl.length}; }, process.env.EL);
  console.log(JSON.stringify(o));
}
