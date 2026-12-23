// Nosník (trám, prievlak): vodorovný hranol na čiare a→b. Nesie krokvy, väzníky, strop alebo leží na stĺpoch – pre krov je podperou ako stena (podklad.js).
//   prvok {id: 'no1', typ: 'nosnik', pd, hl, a, b (koniec osi v pôdoryse), s: [šírka, výška], mat: 'drevo' | 'ocel' | 'beton', pf? (oceľový profil), c? (trieda betónu) – profily.js,
//     ref: 'vrch' | 'spodok' (ktorú hranu určuje z), od: 'steny' | 'podlaha' (odkiaľ sa z meria – vrch stien alebo podlaha podlažia), z, ul (uloženie v stene, mm)}
//   Koniec nakreslený na stene sa pri kreslení dotiahne o ul za jej líc (podopretie.js). V hĺbke uloženia je v stene kapsa (kolizie.js), hlbšie je to prienik.
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka NOSNIK, NOSNIK0 (predvolené hodnoty), vyskyNosnika(p, podlažie) → [spodok, vrch] (absolútne mm), zadajVysku(p, podlažie, {ref, od}) (hrana alebo miesto merania sa zmení, nosník ostane, kde je),
//   nastavVrch(p, podlažie, vrch).
import {odcitaj, jednotkovy, kolmy, dlzka} from './rovina.js';
import {platnyMaterial, plechy, profil} from './profily.js';

export const NOSNIK0 = {s: [140, 200], mat: 'drevo', ref: 'vrch', od: 'steny', z: 0, ul: 200};
const kladne = v => Number.isFinite(v) && v > 0, bod = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite), jedna = (v, L, z) => L.includes(v) ? v : z;
const zaklad = (p, pd) => pd.z + (p.od === 'podlaha' ? 0 : pd.h);

export const vyskyNosnika = (p, pd) => { const z = zaklad(p, pd) + p.z; return p.ref === 'spodok' ? [z, z + p.s[1]] : [z - p.s[1], z]; };
export function zadajVysku(p, pd, zmena) { const [z0, z1] = vyskyNosnika(p, pd); Object.assign(p, zmena); p.z = Math.round((p.ref === 'spodok' ? z0 : z1) - zaklad(p, pd)); }
export const nastavVrch = (p, pd, z1) => { p.z = Math.round(z1 - zaklad(p, pd) - (p.ref === 'spodok' ? p.s[1] : 0)); };

const prierez = p => { const f = profil(p.pf), [s, v] = p.s; return f ? plechy(f).map(q => ({...q, y0: q.y0 + v / 2, y1: q.y1 + v / 2})) : [{x0: -s / 2, x1: s / 2, y0: 0, y1: v}]; };      // od spodku; profil = pásnice a stojina

export const NOSNIK = {
  typ: 'nosnik', vReze: true, pred: 'no', meno: 'nosník', druhy: [['nosnik', 'nosníky', 'Stavba', 'nosnik']],
  platny(p) {
    if (!bod(p.a) || !bod(p.b) || dlzka(odcitaj(p.b, p.a)) < 1 || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false;
    platnyMaterial(p, true); p.ref = jedna(p.ref, ['vrch', 'spodok'], NOSNIK0.ref); p.od = jedna(p.od, ['steny', 'podlaha'], NOSNIK0.od); if (!Number.isFinite(p.z)) p.z = NOSNIK0.z; if (!Number.isFinite(p.ul) || p.ul < 0) p.ul = NOSNIK0.ul; return true;
  },
  body: p => [p.a, p.b],
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'nosnik').map(p => {
    const u = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(u), L = dlzka(odcitaj(p.b, p.a)), [z0, z1] = vyskyNosnika(p, podlazia.find(x => x.id === p.pd) || podlazia[0]);
    return {p, u, n, sirka: p.s[0], mat: p.mat, tvar: {S: [0, L], H: [[0, z1], [L, z1]], z0}, dreva: prierez(p).map(({x0, x1, y0, y1}) => ({meno: 'nosník', P: p.a, u, n, B: [[0, z0 + y0], [L, z0 + y0], [L, z0 + y1], [0, z0 + y1]], k0: x0, k1: x1, kapsa: p.ul}))}; }),
};
