// skutočný výstup tlačidla A (3D + 2D) proti ručnému výkresu SM.dwg: ZK=26ZK037 node vz.mjs <heslo> ./a_vs_sm.mjs  → /tmp/vzdata/<ZK>/A.json
import fs from 'fs';
export default async function () {
  const z = process.env.ZK; await p.evaluate(() => document.querySelector('.ws-vw [data-m="plan"]').click());
  let S = null; for (let i = 0; i < 80 && !S; i++) { await W(500); S = await p.evaluate(() => window.__p2dGen ? window.__p2dGen() : null); }
  if (!S) { console.log(z, 'bez výstupu A'); return; } fs.writeFileSync(`/tmp/vzdata/${z}/A.json`, JSON.stringify(S)); console.log(z, 'A navrhlo', S.length, 'symbolov'); }
