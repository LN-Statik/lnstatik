// Prostriedky, z ktorých sa skladajú detaily spojov: názov do výpisu a rozmery (mm) na osadenie a kreslenie.
//   diel {id, n (názov), t (tvar): uholnik {a, b (ramená), w (šírka)} · spojka {l, w} · strmen {w, h} · pas {l, w} · patka {w, h} · skrutka, klinec, kotva, svornik {p (priemer), l (dĺžka)} · tyc, hmozdinka, chemia, podlozka, matica (len vo výpise)}
// Vlastník: tento súbor (čisté údaje); zvonka DIELY (Map id → diel), diel(id), kratko(id) → názov do úzkeho výberu (Uholník 90 × 90 × 65), VYBER {tvar: [id…]} (čo sa ponúka pri skladaní detailu), SKUPINY_DIELOV (poradie a nadpisy vo výpise materiálu).
const L = [
  ['UH70', 'Malý uholník 70 × 70 × 55', 'uholnik', {a: 70, b: 70, w: 55}], ['UH90', 'Stredný uholník 90 × 90 × 65', 'uholnik', {a: 90, b: 90, w: 65}], ['UH105', 'Veľký uholník 105 × 105 × 90', 'uholnik', {a: 105, b: 105, w: 90}], ['UH135', 'Uholník 135 × 135 × 60', 'uholnik', {a: 135, b: 135, w: 60}],
  ['SPJ170', 'Krokvová spojka 170', 'spojka', {l: 170, w: 35}], ['PAS300', 'Zavetrovací pás 40 × 300', 'pas', {l: 300, w: 40}],
  ...[[50, 135], [60, 120], [80, 120], [100, 135], [140, 140], [140, 200]].map(([w, h]) => [`ST${w}x${h}`, `Strmeň ${w} × ${h}`, 'strmen', {w, h}]), ['PAT140', 'Pätka stĺpa 140', 'patka', {w: 140, h: 150}],
  ...[[6, [80, 100, 120, 180]], [8, [80, 100, 120, 140, 160, 180, 200, 240, 260, 280, 300, 320, 360, 400]]].flatMap(([p, D]) => D.map(l => [`T${p}x${l}`, `THT Ø${p} × ${l}`, 'skrutka', {p, l}])),
  ...[40, 50, 60].map(l => [`K4x${l}`, `Klinec Ø4 × ${l}`, 'klinec', {p: 4, l}]),
  ...[[10, 120], [12, 180], [12, 220], [12, 280], [16, 200]].map(([p, l]) => [`KO${p}x${l}`, `Kotva M${p} × ${l}`, 'kotva', {p, l}]), ['TY12', 'Závitová tyč M12 × 1 m', 'tyc', {p: 12, l: 1000}], ['TY16', 'Závitová tyč M16 × 1 m', 'tyc', {p: 16, l: 1000}], ['HM12', 'Mosadzná rozperná kotva M12', 'hmozdinka', {p: 12, l: 50}], ['CHEM', 'Chemická kotva', 'chemia', {}],
  ...[[10, [120, 160]], [12, [120, 160, 180, 200, 240, 280]], [16, [200, 240, 280]]].flatMap(([p, D]) => D.map(l => [`SV${p}x${l}`, `Skrutka M${p} × ${l}`, 'svornik', {p, l}])),
  ...[10, 12, 16].flatMap(p => [[`PO${p}`, `Veľká podložka M${p}`, 'podlozka', {p}], [`PM${p}`, `Malá podložka M${p}`, 'podlozka', {p}], [`MA${p}`, `Matica M${p}`, 'matica', {p}]]),
];
export const DIELY = new Map(L.map(([id, n, t, r]) => [id, {id, n, t, ...r}]));
export const diel = id => DIELY.get(id) || {id, n: id, t: 'iny'};
export const kratko = id => { const x = diel(id); return x.t === 'uholnik' ? `Uholník ${x.a} × ${x.b} × ${x.w}` : x.t === 'pas' ? `Pás ${x.w} × ${x.l}` : x.n; };
export const VYBER = Object.fromEntries(['uholnik', 'spojka', 'strmen', 'pas', 'patka', 'skrutka', 'klinec', 'kotva', 'svornik'].map(t => [t, L.filter(x => x[2] === t).map(x => x[0])]));
export const SKUPINY_DIELOV = [['Kovanie', ['uholnik', 'spojka', 'strmen', 'pas', 'patka']], ['Skrutky a klince', ['skrutka', 'klinec', 'svornik']], ['Kotvenie', ['kotva', 'tyc', 'hmozdinka', 'chemia']], ['Podložky a matice', ['podlozka', 'matica']], ['Iné', ['iny']]];
