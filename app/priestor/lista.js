// Lišta zvoleného nástroja vpravo od kruhu, nad 2D kreslením (25. 12. 19:31 „napravo od kruhu“, 20:02 „nad toto pôjde pomocná lišta pre prvky“): materiál, druh, rozmer, za čo sa prvok drží a pomôcky kreslenia. Vidno ju, len keď je zvolený nástroj.
//   Materiál je zoznam, ktorý sa otvorí hore presne nad svojím názvom; druhy sú slová, typy čiar a šrafy obrázky. Rozmer: koliesko.js.
// Vlastník: tento súbor; zvonka lista(V) → prvok.
import {h, s, vymen} from '../spolocne/ui.js';
import {MIERA, RADA, NASTROJE} from './nastroje.js';
import {OBRAZKY} from './obrazky.js';
import {znak} from './ikony.js';
import {koliesko} from './koliesko.js';

const POMOCKY = [['chyt', 'Chytanie'], ['orto', 'Rovno'], ['uhol', 'Po 30°'], ['zdom', 'Dĺžka pri kurzore']], obrazok = k => k === 'srafa' ? 'srafa' : ['ciara', 'obdlznik', 'kruh', 'obluk'].includes(k) ? 'ciara' : null, zap = on => on ? 'true' : null;
const kresba = (t, i) => s('svg', {viewBox: t === 'srafa' ? '0 0 32 24' : '0 0 32 20', class: t}, ...OBRAZKY[t][i].map(d => d[0] === '*' ? s('path', {d: d.slice(1), class: 'p'}) : s('path', {d})));

// obrázok, za čo sa prvok drží; klik na miesto ho zvolí
function drzanie(V) {
  const p = V.coJe().p; if (!p) return null; const i = V.miesto(), P = (d, c) => s('path', {d, class: c}), klik = (e, j) => { e.addEventListener('click', () => V.dajMiesto(j)); return e; };
  const obr = (...K) => h('div', {trieda: 'drz', title: p.L[i]}, s('svg', {viewBox: '0 0 60 44'}, ...K));
  if (p.typ === 'lice') return obr(P('M15 1h30v42H15z', 't'), ...[30, 15, 45].flatMap((x, j) => [P(`M${x} 1v42`, i === j ? 'on' : 'c'), klik(P(`M${x - 8} 0h16v44h-16z`, 'kl'), j)]));
  if (p.typ === 'bod') return obr(P('M12 4h36v36H12z', 't'), ...[4, 3, 0, 1, 2, 5, 8, 7, 6].flatMap((v, j) => { const cx = 12 + v % 3 * 18, cy = 4 + Math.floor(v / 3) * 18; return [s('circle', {cx, cy, r: i === j ? 4 : 2, class: i === j ? 'zap' : ''}), klik(s('circle', {cx, cy, r: 9, class: 'kl'}), j)]; }));
  const cele = j => klik(P('M0 0h60v44H0z', 'kl'), j); if (p.typ === 'panty') return obr(P('M2 34h12v7H2zM46 34h12v7H46z', 't'), P(i ? 'M46 34V4A30 30 0 0 0 16 34' : 'M14 34V4a30 30 0 0 1 30 30', 'on'), cele(1 - i));
  return obr(P('M10 2h40v40H10z', 't'), P(`M19 8h22v${26 - 4.5 * i}H19z`, 'c'), P(`M30 41V${36 - 4.5 * i}`, 'on'), cele((i + 1) % p.L.length));
}

export function lista(V) {
  const volby = h('div', {trieda: 'sklo volby'}), zoznam = h('div', {trieda: 'sklo zoz', role: 'listbox', 'aria-label': 'materiál'}), prvok = h('div', {trieda: 'listy'}, volby, zoznam); let kol = null, vyb = null;
  const druhTl = (n, on, onclick, ...x) => h('button', {type: 'button', 'data-t': x.length ? null : n, title: n, trieda: x.length ? 'obr' : null, 'aria-current': zap(on), onclick}, x.length ? x : n);
  function druhy() {      // všetky materiály ležia na sebe, aby sa lišta pri prepnutí nepohla; vidno len zvolený
    const K = V.kroky(), g = V.krok(), t = obrazok(V.nastroj), D = V.druhy(), typy = i => V.nastroj === 'stena' && i === 4;
    vyb = K.length > 1 ? h('button', {type: 'button', trieda: 'vyb', 'aria-haspopup': 'listbox', 'aria-expanded': String(V.materialy), onclick: () => V.ukazMaterialy()}, h('span', {}, K.map(([n], j) => h('i', {'aria-hidden': j === g ? null : 'true'}, n))), znak('sipka')) : null;
    const riadok = L => typy(L[0]) ? D[L[0]].r.map((n, j) => druhTl(n, V.druh() === L[0] && V.rozmer() === j, () => V.vyberDruh(L[0], j))) : L.length < 2 && vyb ? [] : L.map(i => { const b = druhTl(V.kratko(i), i === V.druh(), () => V.vyberDruh(i), ...(t ? [kresba(t, i)] : [])); b.title = D[i].n; return b; });
    const R = K.map(([, L]) => riadok(L)); return [vyb && h('div', {trieda: 'vm' + (R[g].length ? ' dalej' : '')}, vyb), R.some(r => r.length) ? h('div', {trieda: 'vd'}, R.map((r, j) => h('div', {trieda: 'sk', 'aria-hidden': j === g ? null : 'true', inert: j !== g}, r))) : null];
  }
  function kresli() {
    prvok.hidden = !V.nastroj; if (!V.nastroj) return; const R = V.rozmery(), ramy = V.ramy(), meno = MIERA[V.nastroj] || 'hrúbka';
    kol = R && !ramy ? koliesko({hodnoty: R, i: V.rozmer(), nazov: meno, naHodnotu: i => V.dajRozmer(i), naVlastnu: t => V.pridajRozmer(t)}) : null;
    vymen(volby, V.druhy().length > 1 ? druhy() : (vyb = null, h('div', {trieda: 'vd'}, h('b', {}, NASTROJE.find(q => q.k === V.nastroj).n), RADA[V.nastroj] ? h('span', {trieda: 'rada'}, RADA[V.nastroj]) : null)),
      h('div', {trieda: 'vk'}, ramy ? h('b', {}, ramy[V.rozmer()]) : kol && kol.prvok), h('div', {trieda: 'vp'}, drzanie(V)), h('div', {trieda: 'pom'}, POMOCKY.map(([k, n]) => h('button', {type: 'button', 'data-pom': k, title: n, 'aria-label': n, 'aria-pressed': String(V.pom[k]), onclick: () => V.prepniPomocku(k)}, znak(k)))));
    zoznam.hidden = !V.materialy || !vyb; if (!zoznam.hidden) vymen(zoznam, V.kroky().map(([n], j) => h('button', {type: 'button', role: 'option', 'data-t': n, 'aria-current': zap(j === V.krok()), onclick: () => V.vyberKrok(j)}, n)));
    zarovnaj();
  }
  function zarovnaj() { if (prvok.hidden) return; if (kol) kol.zmer(); if (!zoznam.hidden) { const o = vyb.getBoundingClientRect(); zoznam.style.left = o.left + o.width / 2 - prvok.getBoundingClientRect().left + 'px'; } }
  volby.addEventListener('wheel', ev => { if (ev.target.closest('.vm')) { ev.preventDefault(); const n = V.kroky().length; V.vyberKrok((V.krok() + n + Math.sign(ev.deltaY)) % n); } }, {passive: false});
  new ResizeObserver(zarovnaj).observe(prvok); requestAnimationFrame(() => V.naZmenu(kresli)); return prvok;
}
