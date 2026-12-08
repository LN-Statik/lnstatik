// kotvy A01 z pravidla 3D: koľko je na väzníku (má byť 0) a medián vzdialenosti od väzníka (≈ polovica rozostupu) – ZK=26ZK071 node vz.mjs <heslo> ./kotvy_pole.mjs
export default async function () {
  const r = await p.evaluate(() => { const L = (window.__vzk || {}).spL, std = window.__vzkStd, SPS = window.__sps; const keep = SPS.SP.list; SPS.SP.list = keep.slice(); let out;
    try { std.autoApply(L, std.getRules(), 'all'); const K = SPS.SP.list.filter(x => x.t === 'A01');
      // stred kotvy vs najbližší väzník na pomúrnici (ul)
      const U = L.C.filter(c => c.kd === 'ul'); const d = K.map(x => { const P = std.center('A01', L.byKey[x.key], x.dp); return Math.min(...U.map(c => Math.hypot(c.at[0] - P[0], c.at[1] - P[1]))); });
      out = {spolu: K.length, naVazniku_do60mm: d.filter(v => v < 60).length, medianOdVaznika: Math.round(d.sort((a, b) => a - b)[d.length >> 1])}; } finally { SPS.SP.list = keep; } return out; });
  console.log(JSON.stringify(r)); }
