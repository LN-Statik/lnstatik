// Projekty – zoznam na výber. Len čítanie z databázy projektov (env.DATA). Do jadra prihlásenia nesiaha – dostane len overeného používateľa.
// Otváranie projektov zatiaľ nie je (20. 12. používateľ: „nech sa viem dostať k výberu projektov, ale nech neviem ešte otvoriť žiadny projekt“).
export async function projekty(req, env, cesta, u) {
  if (cesta !== '/projekty' || req.method !== 'GET') return null;
  if (!u.spravca) return {projekty: []};   // licencie a práva pre ostatných prídu neskôr – dovtedy nevidia nič
  if (!env.DATA) return {projekty: []};
  const rs = await env.DATA.prepare("SELECT id, data FROM items WHERE ws='tectum' AND kind='proj' AND deleted=0").all();
  const L = [];
  for (const r of rs.results) { let d; try { d = JSON.parse(r.data); } catch (e) { continue; } if (!d || d.typ === 'cp' || !d.no) continue;
    L.push({id: String(r.id), cislo: String(d.no), nazov: String(d.title || ''), klient: String(d.client || ''), miesto: String(d.place || ''), stav: String(d.status || ''), datum: String(d.created || '').slice(0, 10)}); }
  L.sort((a, b) => b.cislo.localeCompare(a.cislo, 'sk', {numeric: true}));
  return {projekty: L};
}
