// Projekty – zoznam na výber. Len čítanie z databázy projektov (env.DATA). Do jadra prihlásenia nesiaha – dostane len overeného používateľa.
// Otváranie projektov zatiaľ nie je (20. 12. používateľ: „nech sa viem dostať k výberu projektov, ale nech neviem ešte otvoriť žiadny projekt“).
export async function projekty(req, env, cesta, u) {
  if (cesta !== '/projekty' || req.method !== 'GET') return null;
  if (!u.spravca) return {projekty: []};   // licencie a práva pre ostatných prídu neskôr – dovtedy nevidia nič
  if (!env.DATA) return {projekty: []};
  // len potrebné polia priamo v databáze (záznamy projektov sú veľké – celé by sa zbytočne prenášali a čítali)
  const rs = await env.DATA.prepare("SELECT id, json_extract(data,'$.no') no, json_extract(data,'$.title') t, json_extract(data,'$.client') c, json_extract(data,'$.place') pl, json_extract(data,'$.status') st, substr(json_extract(data,'$.created'),1,10) d FROM items WHERE ws='tectum' AND kind='proj' AND deleted=0 AND json_valid(data) AND IFNULL(json_extract(data,'$.typ'),'')<>'cp' AND json_extract(data,'$.no') IS NOT NULL").all();
  const L = rs.results.map(r => ({id: String(r.id), cislo: String(r.no), nazov: String(r.t || ''), klient: String(r.c || ''), miesto: String(r.pl || ''), stav: String(r.st || ''), datum: String(r.d || '')}));
  L.sort((a, b) => b.cislo.localeCompare(a.cislo, 'sk', {numeric: true}));
  return {projekty: L};
}
