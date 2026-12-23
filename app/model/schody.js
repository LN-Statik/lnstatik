// Dolný pás po stenách rôznej výšky (na skutočných väzníkoch: na vyššej stene leží vyššie, od jej líca klesá šikmým kusom a vodorovný pás ide popod neho až k stene).
//   typ.sch = zapnuté · schu = sklon šikmého kusu (°) · schv = vôľa medzi nižším pásom a stenou. Schod sa robí, len keď je rozdiel výšok väčší ako výška pásu (inak by sa šikmý kus nad nižší pás nezmestil) – vtedy ostane pás na vyššej stene a kontrola ukáže medzeru.
// Vlastník: tento súbor (čistá geometria v reze); zvonka SCHOD (predvolené čísla), schody(podpery, typ) → {z0 (najnižšia úroveň), zA, zB (úroveň ľavého a pravého konca), C: [[s, z]…] (lomy spodku pásu), S: [{od, po (šikmý kus), z (nižšia úroveň), kraj (kde končí nižší pás pri stene), vpravo (nižší pás je vpravo)}]} | null.
export const SCHOD = {schu: 30, schv: 10};

export function schody(O, typ) {
  if (!typ.sch || O.length < 2) return null; const {schu, schv, dp} = {...SCHOD, ...typ}, naj = (f, zn) => O.reduce((a, b) => (f(b) - f(a)) * zn > 0 ? b : a), P = [naj(o => o.s0, -1), naj(o => o.s1, 1)]; if (P[0] === P[1]) return null;
  // medzi krajnými stenami rozhodujú len tie vnútorné, ktoré sú vyššie ako pás nad nimi; nižšia priečka pás nedvíha
  for (let i = 1; i < P.length; i++) { const z = Math.min(P[i - 1].z, P[i].z), V = O.filter(o => !P.includes(o) && o.s0 > P[i - 1].s0 && o.s1 < P[i].s1 && o.z - z > dp); if (V.length) { P.splice(i, 0, V.reduce((a, b) => b.z > a.z ? b : a)); i--; } }
  const S = P.slice(1).flatMap((q, i) => { const p = P[i], z = Math.min(p.z, q.z), najviac = Math.max(0, q.w0 - p.w1) * 0.45, sikmo = d => Math.min(najviac, d / Math.tan(schu * Math.PI / 180)); return [...(p.z - z > dp ? [{od: p.w1, po: p.w1 + sikmo(p.z - z), z, hore: p.z, kraj: p.w1 + schv, vpravo: true}] : []), ...(q.z - z > dp ? [{od: q.w0 - sikmo(q.z - z), po: q.w0, z, hore: q.z, kraj: q.w0 - schv, vpravo: false}] : [])]; });
  return S.length ? {z0: Math.min(...S.map(q => q.z)), zA: P[0].z, zB: P[P.length - 1].z, C: S.flatMap(q => q.vpravo ? [[q.od, q.hore], [q.po, q.z]] : [[q.od, q.z], [q.po, q.hore]]), S} : null;
}
