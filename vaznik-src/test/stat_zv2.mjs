export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  const o = await p.evaluate(() => { const S = window.__stat, Rr = S.R(), D = S.anaData(); const e = D.find(x => x.tm === 'V11'); const zv = S.zvOf(e.k);
    const BR = Rr.pmr.layout.braces.filter(q => !q.del); const bc = e.M.filter(x => /Doln/.test(x.kd)).map(x => [x.A.map(Math.round), x.B.map(Math.round)]);
    // distance of each brace line to bottom chord segments (closest approach in plan)
    const near = []; BR.forEach((q, bi) => { e.M.forEach((x, xi) => { const A = x.A, B = x.B; const d1 = [B[0]-A[0], B[1]-A[1]], d2 = [q.b[0]-q.a[0], q.b[1]-q.a[1]], den = d1[0]*d2[1]-d1[1]*d2[0]; if (Math.abs(den) < 1e-6) return; const w = [q.a[0]-A[0], q.a[1]-A[1]], t = (w[0]*d2[1]-w[1]*d2[0])/den, u = (w[0]*d1[1]-w[1]*d1[0])/den; if (t < 0 || t > 1 || u < -0.02 || u > 1.02) return; const zA = A[2] + (B[2]-A[2])*t, zB = q.a[2] + (q.b[2]-q.a[2])*u; near.push([bi, q.n, 'B'+(xi+1), x.kd, Math.round(zA), Math.round(zB)]); }); });
    return {zv: zv.length, bc, near: near.slice(0, 30)}; });
  console.log('ZV', JSON.stringify(o));
}
