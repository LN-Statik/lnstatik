// Zadanie projektu (21. 12. používateľ: „základné informácie o stavbe… zaťaženie snehom, vetrom… stále a premenné… skladby uložiť a neskôr použiť“).
// Len údaje, ktoré zadá používateľ – žiadne výpočty ani hodnoty z noriem (know-how patrí na server, CLAUDE.md „ROZDELENIE“).
//   model.zadanie = {stavba: {nazov, miesto, nadmorska, druh, trieda, zivotnost}, sneh: {oblast, sk, expozicia, ct}, vietor: {vb0, teren, vyska},
//                    stale: [{id, n, skladba, gk, kde}], premenne: [{id, n, qk, kde}], skladby: [{id, n, vrstvy: [{m, t, g}]}]}  (t mm, g kN/m³)
// Vlastník: tento súbor; zvonka VOLBY (možnosti výberov), platneZadanie(z) → opravené zadanie, tiazSkladby(s) → kN/m² (súčet vrstiev).
export const VOLBY = {
  druh: ['Rodinný dom', 'Bytový dom', 'Občianska stavba', 'Priemyselná hala', 'Poľnohospodárska stavba', 'Garáž / prístrešok', 'Iná stavba'],
  trieda: ['CC1', 'CC2', 'CC3'], zivotnost: ['25', '50', '100'], oblast: ['1', '2', '3', '4', '5'],
  expozicia: [['veterna', 'veterná'], ['normalna', 'normálna'], ['chranena', 'chránená']], teren: ['0', 'I', 'II', 'III', 'IV'],
  kde: [['strecha', 'strecha'], ['podhlad', 'podhľad'], ['strop', 'strop'], ['stena', 'stena']],
};
const text = (v, max = 80) => typeof v === 'string' ? v.slice(0, max) : '';
const cislo = (v, min = 0, max = 1e6) => Number.isFinite(v) && v >= min && v <= max ? v : null;
const z = (v, L) => L.includes(v) ? v : null;
const id = v => typeof v === 'string' && /^[a-z]\d{1,6}$/.test(v) ? v : null;
const zoznam = (L, f, max = 200) => Array.isArray(L) ? L.slice(0, max).map(f).filter(x => x && x.id) : [];

// kontrola pri načítaní súboru a pred použitím: neznáme a chybné hodnoty preč
export function platneZadanie(x) {
  const o = x && typeof x === 'object' ? x : {}, s = o.stavba || {}, sn = o.sneh || {}, v = o.vietor || {}, kde = VOLBY.kde.map(k => k[0]);
  return {
    stavba: {nazov: text(s.nazov), miesto: text(s.miesto), nadmorska: cislo(s.nadmorska, -500, 9000), druh: z(s.druh, VOLBY.druh), trieda: z(s.trieda, VOLBY.trieda), zivotnost: z(s.zivotnost, VOLBY.zivotnost)},
    sneh: {oblast: z(sn.oblast, VOLBY.oblast), sk: cislo(sn.sk, 0, 50), expozicia: z(sn.expozicia, VOLBY.expozicia.map(k => k[0])), ct: cislo(sn.ct, 0, 5)},
    vietor: {vb0: cislo(v.vb0, 0, 100), teren: z(v.teren, VOLBY.teren), vyska: cislo(v.vyska, 0, 500)},
    stale: zoznam(o.stale, r => ({id: id(r && r.id), n: text(r.n), skladba: id(r.skladba), gk: cislo(r.gk, 0, 1000), kde: z(r.kde, kde)})),
    premenne: zoznam(o.premenne, r => ({id: id(r && r.id), n: text(r.n), qk: cislo(r.qk, 0, 1000), kde: z(r.kde, kde)})),
    skladby: zoznam(o.skladby, r => ({id: id(r && r.id), n: text(r.n), vrstvy: Array.isArray(r.vrstvy) ? r.vrstvy.slice(0, 40).map(w => ({m: text(w && w.m), t: cislo(w && w.t, 0, 5000), g: cislo(w && w.g, 0, 200)})) : []})),
  };
}
// plošná tiaž skladby (kN/m²) = súčet hrúbka (m) × objemová tiaž (kN/m³) vrstiev s oboma hodnotami
export const tiazSkladby = s => s.vrstvy.reduce((a, w) => a + (w.t != null && w.g != null ? w.t / 1000 * w.g : 0), 0);
