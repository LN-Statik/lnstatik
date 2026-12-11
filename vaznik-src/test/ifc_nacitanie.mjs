// zákazka z exportu Pamiru (.ifc + .dxf + .json v /tmp/vzdata/<ZK>/: <ZK>.ifc, e.dxf, e.json): ZK=26ZK153 node vz.mjs <heslo> ./ifc_nacitanie.mjs → kroky načítania, snímky /tmp/ifc2d_<ZK>.png, /tmp/ifc3d_<ZK>.png
export default async function () {
  const z = process.env.ZK;
  const info = await p.evaluate(() => { const V = window.__vz; if (!V) return 'bez __vzk'; const R = V.R; return {err: V.err, steps: (V.steps || []).map(s => s.k + ':' + s.st + (s.t ? ' ' + s.t.slice(0, 60) : '')), ifc: R && R.ifc, sol: R && R.sol && R.sol.length, warn: V.warn, used: Object.fromEntries(Object.entries(V.used || {}).filter(([k, v]) => v && v.rel).map(([k, v]) => [k, v.rel]))}; });
  console.log(z, JSON.stringify(info, null, 1));
  await p.screenshot({path: `/tmp/ifc2d_${z}.png`});
  await p.evaluate(() => document.querySelector('.ws-vw [data-m="spoje"]')?.click()); await W(6000);
  await p.screenshot({path: `/tmp/ifc3d_${z}.png`});
}
