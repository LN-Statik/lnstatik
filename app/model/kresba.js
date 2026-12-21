// Kresba (21. 12. používateľ: „funkcia kreslenia čiary… hrúbky, farby, typy čiar, mierka typu čiary… aj pre kruh či obdĺžnik“).
//   čiara / obdĺžnik: {typ: 'ciara', body: [[x, y]…], zavreta}  – obdĺžnik je uzavretá čiara so 4 bodmi
//   kruh:             {typ: 'kruh', s: [x, y], r}
//   štýl (každý prvok): hrubka (mm na výkrese), farba (#RRGGBB), ciara (kľúč z TYPY), mierka (typu čiary)
// Vlastník: tento súbor; zvonka STYL (predvolený), HRUBKY, FARBY, TYPY, VZORY, tvarKresby(nastroj, body, K), jeKresba(p), ciaryKresby(p) → [[bod…], zavreta], useky(p) → [[a, b]…] (čiarky typu čiary), dlzkaKresby(p), platnaKresba(p).

export const HRUBKY = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];      // mm (rad hrúbok čiar na výkresoch)
export const FARBY = ['#E6E9EE', '#9AA4AE', '#E5484D', '#F2D46B', '#5DCAA5', '#4A8CFF', '#AFA9EC'];      // bez oranžovej (zásady UI)
// typy čiar: kľúč, názov, krátky popis (na čo sa používa), vzor v mm pri mierke 1 (čiarka, medzera, čiarka, medzera…)
// poradie podľa toho, ako často sa v stavebnej praxi používajú (21. 12. používateľ: „najbežnejšie stavebné čiary… od najpoužívanejších“)
export const TYPY = [
  ['plna', 'plná', 'viditeľné hrany a obrysy', []],
  ['ciarkovana', 'čiarkovaná', 'zakryté hrany, konštrukcie nad rezom', [12, 3]],
  ['bodkociarkovana', 'bodkočiarkovaná', 'osi a stredové čiary', [24, 3, 0.6, 3]],
  ['bodkovana', 'bodkovaná', 'pomocné čiary', [0.6, 3]],
  ['dvojbodkociarkovana', 'dvojbodkočiarkovaná', 'hranica pozemku, susedné časti', [24, 3, 0.6, 3, 0.6, 3]],
  ['vlnovka', 'vlnovka', 'tepelná izolácia v reze', []],
  ['ciarkovanaKratka', 'čiarkovaná krátka', 'jemné zakryté hrany', [6, 3]],
  ['ciarkovanaDlha', 'čiarkovaná dlhá', 'búrané konštrukcie', [24, 6]],
  ['bodkociarkovanaKratka', 'bodkočiarkovaná krátka', 'osi malých prvkov', [12, 3, 0.6, 3]],
  ['ciarkaCiarka', 'dlhá a krátka čiarka', 'ochranné pásma, hranice', [18, 3, 6, 3]],
];
const VLNA = [4, 1.5];      // vlnovka: dĺžka vlny a výška kmitu (mm pri mierke 1)
export const VZORY = Object.fromEntries(TYPY.map(t => [t[0], t[3]]));
export const STYL = {hrubka: 0.25, farba: FARBY[0], ciara: 'plna', mierka: 20};
const KRUH_USEKY = 96, MAX_USEKOV = 20000;

// tvar počas kreslenia: obdĺžnik z dvoch protiľahlých rohov, kruh zo stredu a bodu na obvode, čiara z bodov a kurzora
export function tvarKresby(nastroj, body, K) {
  const a = body[0]; if (!a || !K) return null;
  if (nastroj === 'obdlznik') return {typ: 'ciara', body: [a, [K[0], a[1]], K, [a[0], K[1]]], zavreta: true};
  if (nastroj === 'kruh') return {typ: 'kruh', s: a, r: Math.round(Math.hypot(K[0] - a[0], K[1] - a[1]))};
  return {typ: 'ciara', body: body.concat([K]), zavreta: false};
}
export const jeKresba = p => p && (p.typ === 'ciara' || p.typ === 'kruh');
// lomené čiary prvku: kruh = mnohouholník s KRUH_USEKY úsekmi
export function ciaryKresby(p) {
  if (p.typ === 'kruh') return [Array.from({length: KRUH_USEKY}, (_, i) => { const u = i / KRUH_USEKY * 2 * Math.PI; return [p.s[0] + Math.cos(u) * p.r, p.s[1] + Math.sin(u) * p.r]; }), true];
  return [p.body, !!p.zavreta];
}
// úseky na kreslenie: plná = hrany lomenej čiary; prerušovaná = čiarky podľa vzoru × mierka, vzor plynule pokračuje cez vrcholy
// (priveľa čiarok, napr. drobný vzor na veľmi dlhej čiare, sa kreslí plnou – nič sa nezasekne)
export function useky(p) {
  const [B, zav] = ciaryKresby(p), n = B.length, H = []; for (let i = 0; i < n - (zav ? 0 : 1); i++) H.push([B[i], B[(i + 1) % n]]);
  if (p.ciara === 'vlnovka') return vlnovka(H, p.mierka);
  const V = (VZORY[p.ciara] || []).map(v => v * p.mierka), per = V.reduce((a, b) => a + b, 0);
  if (!per || dlzkaKresby(p) / per * V.length / 2 > MAX_USEKOV) return H;
  const out = []; let j = 0, zost = V[0];      // j = časť vzoru (párne = čiarka), zost = koľko z nej ešte ostáva
  for (const [a, b] of H) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = 0; const bod = u => [a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L];
    while (t < L) { const k = Math.min(L, t + zost); if (j % 2 === 0) out.push([bod(t), bod(k)]); zost -= k - t; t = k; if (zost <= 1e-9) { j = (j + 1) % V.length; zost = V[j]; } }
  }
  return out;
}
// vlnovka (izolácia): kľukatá čiara okolo každej hrany, kmit kolmo na hranu
function vlnovka(H, mierka) {
  const [L0, A0] = VLNA.map(v => v * mierka), out = [];
  for (const [a, b] of H) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-9) continue; const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], k = Math.max(1, Math.round(L / L0 * 2));
    if (k > MAX_USEKOV) { out.push([a, b]); continue; }
    let P = a; for (let i = 1; i <= k; i++) { const t = L * i / k, s = i === k ? 0 : (i % 2 ? A0 : -A0), Q = [a[0] + u[0] * t + n[0] * s, a[1] + u[1] * t + n[1] * s]; out.push([P, Q]); P = Q; } }
  return out;
}
export function dlzkaKresby(p) {
  if (p.typ === 'kruh') return 2 * Math.PI * p.r;
  const B = p.body, n = B.length; let L = 0; for (let i = 0; i < n - (p.zavreta ? 0 : 1); i++) { const a = B[i], b = B[(i + 1) % n]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  return L;
}
// kontrola pri načítaní súboru: chybné hodnoty štýlu sa nahradia predvolenými, nezmyselný tvar = prvok sa zahodí (false)
export function platnaKresba(p) {
  const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite);
  if (p.typ === 'kruh' ? !(bod(p.s) && p.r > 0) : !(Array.isArray(p.body) && p.body.length >= 2 && p.body.every(bod))) return false;
  if (!HRUBKY.includes(p.hrubka)) p.hrubka = STYL.hrubka;
  if (!/^#[0-9A-Fa-f]{6}$/.test(p.farba || '')) p.farba = STYL.farba;
  if (!TYPY.some(([k]) => k === p.ciara)) p.ciara = STYL.ciara;
  if (!(p.mierka > 0)) p.mierka = STYL.mierka;
  return true;
}
