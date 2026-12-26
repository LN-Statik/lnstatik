// Riadky materiálu nosníka a stĺpa: drevo · oceľ (profil z tabuľky alebo vlastný rozmer) · betón (trieda, okrúhly stĺp). Model: app/model/profily.js.
// Vlastník: tento súbor; zvonka riadkyMaterialu(h, daj, nosnik) → riadky; h = {mat, pf, c, kruh, s0, s1} (null = rôzne), daj(fn) zapíše zmenu; po každej zmene platí platnyMaterial.
import {h as el} from '../spolocne/ui.js';
import {MATERIALY, PROFILY, profil, najblizsiProfil, platnyMaterial} from '../model/profily.js';
import {BETONY} from '../model/veniec.js';
import {seg, dvojica, pole, prepinac, dole} from '../zakazka/polia.js';

const vyber = (nazov, data, volby, zmen) => { const sel = el('select', {trieda: 'rp-sel', 'aria-label': nazov, [data]: '', onchange: () => zmen(sel.value)}, ...volby); return el('div', {trieda: 'rp-r'}, el('span', {}, nazov), sel); }, moznost = (k, n, akt) => el('option', {value: k, selected: k === akt}, n), rozne = zap => zap ? [el('option', {value: '', selected: true, disabled: true}, 'rôzne')] : [];
export const vyberBetonu = (c, zmen) => vyber('Betón', 'data-beton', [...rozne(c == null), ...BETONY.map(b => moznost(b, b, c))], zmen);
export function riadkyMaterialu(h, daj, nosnik) {
  const zapis = fn => daj((p, ...x) => { fn(p, ...x); platnyMaterial(p, nosnik); }), zVysky = p => najblizsiProfil(nosnik ? p.s[1] : p.s[0], nosnik ? 'IPE' : 'Jakl');
  const miera = e => dole(e, 'miera');
  return [dole(seg('Druh', h.mat, MATERIALY, v => zapis(p => { if (p.mat === v) return; p.mat = v; if (v === 'ocel') p.pf = zVysky(p); }), 'data-material'), 'druh'),
    h.mat === 'ocel' ? miera(vyber('Profil', 'data-profil', [...rozne(h.pf === null), moznost('-', 'Vlastný rozmer', h.pf === undefined ? '-' : ''), ...PROFILY.filter(([s]) => !nosnik || s !== 'Rúrka').map(([s, L]) => el('optgroup', {label: s}, ...L.map(n => moznost(n, n + ' · ' + String(profil(n).kg).replace('.', ',') + ' kg/m', h.pf))))], v => zapis(p => { if (v === '-') delete p.pf; else p.pf = v; }))) : null,
    h.mat === 'ocel' && h.pf ? null : miera(h.kruh ? pole('Priemer', h.s0, 'mm', v => zapis(p => { p.s = [v, v]; })) : dvojica(nosnik ? 'Šírka × výška' : 'Rozmer', [['šírka', h.s0, v => zapis(p => { p.s = [v, p.s[1]]; })], [nosnik ? 'výška' : 'hĺbka', h.s1, v => zapis(p => { p.s = [p.s[0], v]; })]])),
    h.mat === 'beton' ? vyberBetonu(h.c, v => zapis(p => { p.c = v; })) : null, h.mat === 'beton' && !nosnik ? prepinac('Okrúhly', !!h.kruh, v => zapis(p => { p.kruh = v; })) : null].filter(Boolean);
}
