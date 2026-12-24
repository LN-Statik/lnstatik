// Panely okna detailu: vľavo údaje (z čoho detail je, od čoho sa ktorý kus meria, na čom držia dosky, kam sa dostane izolácia, kde je použitý), vpravo nastavenia vybratého kusa alebo celého detailu.
// Vlastník: tento súbor; zvonka udaje(c) a nastavenia(c) → riadky; c = {m (model), druh, kluc, nazov, vlastny, K, vyber (číslo kusa), nastroj, volby (nového kusa), zvol(i | null), zmen(K), premenuj(text), kopia(), zmaz(), zmazKus(), nastavVolby(zmeny) (detail.js), D (upravyDetailu.js), typy: [id, id], typ(poradie, id) (stenovy.js)}.
import {h, s} from '../spolocne/ui.js';
import {cast, hodnota, nadpis, pole, seg} from '../zakazka/polia.js';
import {mm, velke, riadokMiesta, riadkyDetailu, riadkyPouzitia} from './riadky.js';
import {doskyDetailu, dutiny} from '../model/podorysDetailu.js';
import {miesta, merane, kdeJe, zmenMiesto, uprav, otoc, lezi, cislo} from '../model/upravyDetailu.js';
import {ODREZKY} from '../model/detailSteny.js';
import {vsetkyTypy} from '../model/typSteny.js';

const DRUHY = [['stlpik', 'Stĺpik'], ['odrezky', 'Odrezky'], ['rozpery', 'Rozpery']], nazov = k => k.co === 'stlpik' ? lezi(k) ? 'Stĺpik naležato' : 'Stĺpik' : k.co === 'odrezky' ? 'Odrezky' : 'Rozpery';
const ZA = {kraj: ['na kraji steny', 'od kraja steny'], stena: ['hneď za druhou stenou', 'za druhou stenou'], os: ['na osi steny', 'od osi steny'], lic1: ['pri ľavom líci', 'od ľavého líca'], lic2: ['pri pravom líci', 'od pravého líca']};
// veta o mieste: „začína hneď za kusom 1, končí 40 za druhou stenou“
function popisMiesta(K, D, k) {
  const jedno = ({co, m, d}) => { const kus = typeof m.r === 'number', n = Math.round(Math.abs(d)), kde = kus ? ['pri kuse ' + cislo(K, m.r), 'od kusa ' + cislo(K, m.r)] : m.r === 'stena' && d < -0.5 ? ['', 'pred koncom druhej steny'] : ZA[m.r]; return (co === 'po' ? 'končí ' : co === 'str' ? 'stred ' : 'začína ') + (n ? mm(n) + ' ' + kde[1] : kde[0]); };
  return velke(merane(K, D, k.i).map(jedno).join(', ')) || 'Bez miesta';
}

export function udaje(c) {
  const {druh, K, D, vyber} = c, kde = i => kdeJe(K, D, i), skupina = (st, n) => { const L = K.filter(k => k.st === st); return L.length ? [h('div', {trieda: 'dt-sk'}, n), ...L.map(k => { const q = kde(k.i), kusov = q ? q.n : 0, T = D.T[st - 1], v = k.v == null ? T.h : typeof k.v === 'string' ? T[k.v] : k.v; return h('button', {type: 'button', trieda: vyber === k.i ? 'on' : '', 'data-kus-detailu': k.i, onclick: () => c.zvol(vyber === k.i ? null : k.i)}, h('b', {}, String(cislo(K, k.i))), h('span', {}, (kusov > 1 ? kusov + ' × ' : '') + nazov(k) + (q ? ' ' + mm(q.w / Math.max(1, kusov)) + ' × ' + mm(v) : ''), h('small', {}, popisMiesta(K, D, k)))); })] : []; };
  const dut = dutiny(druh, K, D.T);
  return [nadpis(druh === 'roh' ? 'Detail rohu' : 'Detail styku', c.nazov), h('div', {trieda: 'dt-vypis'}, ...skupina(1, druh === 'roh' ? 'Stena cez roh' : 'Priebežná stena'), ...skupina(2, 'Dosadajúca stena')),
    cast('Drevo pod okrajom dosky'), ...doskyDetailu(druh, K, D.T).map(d => { const r = hodnota(velke(d.co), d.mm === 'rozpery' ? 'rozpery' : mm(d.mm)); if (!d.ok) r.classList.add('zle'); return r; }),
    cast('Izolácia'), ...(dut.length ? dut.map(q => hodnota('Dutina ' + mm(q.x1 - q.x0) + ' × ' + mm(q.y1 - q.y0), q.kde === 'zvonka' ? 'len zvonka' : 'uzavretá')) : [hodnota('Všade zvnútra', '✓')]),
    ...riadkyPouzitia(c)];
}

const ikona = d => s('svg', {viewBox: '0 0 18 12', width: 18, height: 12, 'aria-hidden': 'true'}, s('path', {d: 'M1 1h16M1 11h16', stroke: 'currentColor', 'stroke-opacity': 0.45, fill: 'none'}), s('path', {d, fill: 'currentColor'}));
const OTOCENIE = [['v', ikona('M7 1h4v10H7z'), 'Na výšku steny'], ['l', ikona('M4 1h10v4H4z'), 'Naležato pri líci']], LICA = [['von', 'Zvonka'], ['stred', 'Stred'], ['dnu', 'Zvnútra']];
// od čoho sa kus meria: pri druhej stene a pri lícach samo o presah, aby mala doska pod okrajom drevo
const miesto = (c, k, co, n) => { const {K, D} = c; return riadokMiesta({nazov: n, co, L: miesta(K, D, k.st, k.i), P: merane(K, D, k.i).find(q => q.co === co), hrana: h => h === 'l' ? 'začiatok' : 'koniec', samo: N => ['stena', 'lic1', 'lic2'].includes(N.r) && co !== 'str' ? {o: 'presah'} : {}, zmen: m => c.zmen(zmenMiesto(K, D, k.i, co, m))}); };

export function nastavenia(c) {
  const {druh, K, D, vyber} = c, k = K.find(q => q.i === vyber), zmen = z => c.zmen(uprav(K, k.i, z)); if (c.nastroj !== 'vyber') return [nadpis(DRUHY.find(q => q[0] === c.nastroj)[1]), ...(c.nastroj === 'stlpik' ? [seg('Otočenie', c.volby.lezi ? 'l' : 'v', OTOCENIE, v => c.nastavVolby({lezi: v === 'l'}), 'data-otocenie')] : [])];
  if (!k) { const T = vsetkyTypy(c.m.typy), skus = (i, n) => { const e = h('select', {trieda: 'rp-sel', 'aria-label': n, 'data-skus-typ': i, onchange: () => c.typ(i, e.value)}, ...T.map(t => h('option', {value: t.id, selected: t.id === c.typy[i]}, t.n + ' ' + t.b + ' × ' + t.h))); return h('div', {trieda: 'rp-r dt-siroky'}, h('span', {}, n), e); };
    return riadkyDetailu(c, [cast('Vyskúšať na stenách'), skus(0, druh === 'roh' ? 'Cez roh' : 'Priebežná'), skus(1, 'Dosadajúca')]); }
  const T = D.T[k.st - 1], q = kdeJe(K, D, k.i), cislom = v => typeof v === 'number' ? v : null, najmenej = k.od && k.po && k.w != null, sirka = najmenej ? {b: T.b, h: T.h, roh: T.roh}[k.w] : q ? q.w / q.n : T.b;
  return [nadpis('Kus č. ' + cislo(K, k.i)), seg('Druh', k.co, DRUHY, co => zmen({co, ks: null, dl: null, roz: null, n: co === 'stlpik' ? k.n : null}), 'data-druh-kusu'), k.co === 'odrezky' ? null : seg('Otočenie', lezi(k) ? 'l' : 'v', OTOCENIE, v => (v === 'l') !== lezi(k) && c.zmen(otoc(K, k.i)), 'data-otocenie'),
    cast('Miesto po stene'), miesto(c, k, 'od', 'Začiatok'), k.co === 'rozpery' ? null : miesto(c, k, 'po', 'Koniec'), druh === 'styk' && k.st === 1 && k.co === 'stlpik' ? miesto(c, k, 'str', 'Stred') : null,
    cast('Rozmer'), pole(najmenej ? 'Šírka najmenej' : 'Šírka po stene', cislom(k.w), 'mm', w => zmen({w: w || (lezi(k) ? 'h' : 'b')}), {prazdne: true, min: 10, max: 2000, placeholder: mm(sirka || 0)}), pole('V hrúbke steny', cislom(k.v), 'mm', v => zmen({v: v || (lezi(k) ? 'b' : null), l: v || lezi(k) ? k.l || 'dnu' : null}), {prazdne: true, min: 10, max: 2000, placeholder: lezi(k) ? mm(T.b) : 'celá'}),
    lezi(k) ? seg('Pri líci', k.l || 'dnu', LICA, l => zmen({l, lo: l === 'stred' ? null : k.lo}), 'data-lice') : null, lezi(k) && k.l !== 'stred' ? pole('Od líca', k.lo || null, 'mm', lo => zmen({lo: lo || null}), {prazdne: true, min: 0, max: 1000, placeholder: '0'}) : null,
    k.co === 'stlpik' && k.n !== 'po' ? pole('Vedľa seba', cislom(k.n), '', n => zmen({n: n > 1 ? n : null}), {prazdne: true, max: 9, placeholder: q ? String(q.n) : '1'}) : null,
    k.co === 'odrezky' ? pole('Počet nad sebou', cislom(k.ks), '', ks => zmen({ks}), {prazdne: true, max: 20, placeholder: String(ODREZKY.ks)}) : null, k.co === 'odrezky' ? pole('Dĺžka', cislom(k.dl), 'mm', dl => zmen({dl}), {prazdne: true, min: 40, max: 5000, placeholder: String(ODREZKY.dl)}) : null, k.co === 'rozpery' ? pole('Rozostup', cislom(k.roz), 'mm', roz => zmen({roz}), {prazdne: true, min: 100, max: 5000, placeholder: mm(T.rb)}) : null,
    h('button', {trieda: 'rp-zmaz', type: 'button', 'data-zmaz-kus-detailu': '', onclick: c.zmazKus}, 'Zmazať kus')].filter(Boolean);
}
