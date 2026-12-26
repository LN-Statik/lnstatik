// Lišta zvoleného nástroja vpravo od kruhu, nad 2D kreslením (25. 12. 19:31 „napravo od kruhu“, 20:02 „nad toto pôjde pomocná lišta pre prvky“): materiál, druh, rozmer, za čo sa prvok drží a pomôcky kreslenia. Vidno ju, len keď je zvolený nástroj; pri vybratom prvku ostanú na svojom mieste samotné pomôcky.
//   Materiál je zoznam, ktorý sa otvorí hore presne nad svojím názvom; druhy sú slová, typy čiar, šrafy a spoje obrázky. Rozmer: koliesko.js. Pravé tlačidlo alebo podržanie prsta na pomôcke = jej nastavenia.
// Vlastník: tento súbor; zvonka lista(V) → {prvok, zrus()}. V.lista() → {n (názov nástroja), rada? (návod, keď nie je čo vyberať), kroky: [{n (materiál), klik, on, druhy: [{k, n, kratko, on, klik, obrazok?() → svg, text? (obrázok aj slovo), data?}…]}…], miera: {n, H: [text…], i, naHodnotu(i), naVlastnu(text) | null} | null, typ? (text namiesto rozmeru), drz: {typ: 'lice' | 'bod' | 'panty' | 'parapet', akt, L: [[hodnota, názov]…], daj(hodnota)} | null} | null,
//   V.pomocky() → [{k (znak), ik? (ikona nástroja namiesto znaku), n, zap, vyp?, klik, nastav?(prvok, pri ktorom sa okno otvorí)}…] | null (nevidno ich).
import {h, s, vymen} from '../spolocne/ui.js';
import {znak, ikonaNastroja} from './ikony.js';
import {koliesko} from './koliesko.js';
import {sleduj, tl} from './sleduj.js';

const PODRZANIE = 500, zap = on => on ? 'true' : null;      // ms: prst na pomôcke
// obrázok, za čo sa prvok drží; klik na miesto ho zvolí
function drzanie(D, teraz) {
  const P = (d, c) => s('path', {d, class: c}), klik = (e, v) => { e.addEventListener('click', () => teraz().drz.daj(v)); return e; }, j = Math.max(0, D.L.findIndex(q => q[0] === D.akt)), dalsi = D.L[(j + 1) % D.L.length][0], cele = () => klik(P('M0 0h60v44H0z', 'kl'), dalsi);
  const obr = (...K) => h('div', {trieda: 'drz', title: D.L[j][1] + ' – Shift + koliesko na ploche = ďalšia poloha', 'data-poloha': D.typ}, s('svg', {viewBox: '0 0 60 44'}, ...K));
  if (D.typ === 'lice') return obr(P('M15 1h30v42H15z', 't'), ...D.L.flatMap(([v], i) => { const x = {os: 30, l: 15, p: 45}[v]; return [P(`M${x} 1v42`, i === j ? 'on' : 'c'), klik(P(`M${x - 8} 0h16v44h-16z`, 'kl'), v)]; }));
  if (D.typ === 'bod') return obr(P('M12 4h36v36H12z', 't'), ...D.L.flatMap(([v], i) => { const cx = 12 + v % 3 * 18, cy = 4 + Math.floor(v / 3) * 18; return [s('circle', {cx, cy, r: i === j ? 4 : 2, class: i === j ? 'zap' : ''}), klik(s('circle', {cx, cy, r: 9, class: 'kl'}), v)]; }));
  if (D.typ === 'panty') return obr(P('M2 34h12v7H2zM46 34h12v7H46z', 't'), P(j ? 'M46 34V4A30 30 0 0 0 16 34' : 'M14 34V4a30 30 0 0 1 30 30', 'on'), cele());
  const v = Math.min(26, D.akt / 1500 * 18); return obr(P('M10 2h40v40H10z', 't'), P(`M19 8h22v${26 - v}H19z`, 'c'), P(`M30 41V${36 - v}`, 'on'), cele());      // parapet: výška okna v stene
}

export function lista(V) {
  const volby = h('div', {trieda: 'sklo volby'}), zoznam = h('div', {trieda: 'sklo zoz', role: 'listbox', 'aria-label': 'materiál', hidden: true}), pom = h('div', {trieda: 'vol-pom', role: 'group', 'aria-label': 'Pomôcky kreslenia'}), prvok = h('div', {trieda: 'listy'}, volby, zoznam); let kol = null, vyb = null, drzane = false;      // drzane = prst na pomôcke otvoril jej nastavenia, klik po ňom ju neprepne
  // všetky materiály ležia na sebe, aby sa lišta pri prepnutí nepohla; vidno len zvolený
  function druhy(q) {
    const K = q.kroky, g = Math.max(0, K.findIndex(o => o.on)); vyb = K.length > 1 ? h('button', {type: 'button', trieda: 'vol-vyber', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', onclick: () => otvor(zoznam.hidden)}, h('span', {}, K.map((o, j) => h('i', {'aria-hidden': j === g ? null : 'true'}, o.n))), znak('sipka')) : null;
    const druh = (o, j, i) => h('button', {type: 'button', title: o.n, trieda: o.obrazok ? 'vol-obr' + (o.text ? ' vol-slovo' : '') : null, 'data-t': o.obrazok ? null : o.kratko, 'data-druh-volby': o.k, 'aria-current': zap(o.on), ...o.data, onclick: () => teraz().kroky[j].druhy[i].klik()}, o.obrazok ? o.obrazok() : null, !o.obrazok || o.text ? o.kratko : null);
    const R = K.map((o, j) => o.druhy.length < 2 && vyb ? [] : o.druhy.map((x, i) => druh(x, j, i))); return [vyb && h('div', {trieda: 'vol-mat' + (R[g].length ? ' dalej' : '')}, vyb), R.some(r => r.length) ? h('div', {trieda: 'vol-druhy'}, R.map((r, j) => h('div', {trieda: 'vol-sada', 'aria-hidden': j === g ? null : 'true', inert: j !== g}, r))) : null];
  }
  const teraz = sleduj(V, () => { const q = V.lista(); return q && {...q, miera: q.miera && {...q.miera, i: undefined}}; }, q => {      // zmena samotného rozmeru lištu neprekreslí – koliesko sa práve ťahá
    otvor(false); vyb = kol = null; volby.classList.toggle('len-pom', !q); prvok.hidden = !q && !V.pomocky(); if (!q) return vymen(volby, pom);
    kol = q.miera ? koliesko({hodnoty: q.miera.H, i: V.lista().miera.i, nazov: q.miera.n, naHodnotu: i => teraz().miera.naHodnotu(i), naVlastnu: q.miera.naVlastnu && (t => teraz().miera.naVlastnu(t))}) : null;
    const viac = q.kroky.length > 1 || q.kroky.length && q.kroky[0].druhy.length > 1;
    vymen(volby, viac && q.nadpis ? h('div', {trieda: 'vol-nadpis'}, h('b', {}, q.nadpis)) : null, viac ? druhy(q) : h('div', {trieda: 'vol-druhy'}, h('b', {}, q.n), q.rada ? h('span', {trieda: 'vol-rada'}, q.rada) : null), h('div', {trieda: 'vol-miera'}, q.typ ? h('b', {}, q.typ) : kol && kol.prvok), h('div', {trieda: 'vol-drz'}, q.drz ? drzanie(q.drz, () => teraz()) : null), pom); zarovnaj();
  });
  V.naZmenu(() => { const q = V.lista(); if (kol && q && q.miera) kol.nastav(q.miera.i); });      // rozmer zmenený inde (koliesko s Ctrl na ploche, pravý panel)
  // pomôcky: rovnaké tlačidlá na rovnakom mieste, či je lišta vidno alebo nie
  const akcie = sleduj(V, () => V.pomocky(), q => { prvok.hidden = !q && !V.lista(); vymen(pom, (q || []).map((o, i) => { const b = tl({...o, data: {'data-pomocka': o.k, ...o.data}}, () => { if (!drzane) akcie()[i].klik(); drzane = false; }, null, o.ik ? ikonaNastroja(o.ik, 18) : znak(o.k)), nastav = () => { const f = akcie()[i].nastav; if (f) f(pom); }; let c = 0;
    b.addEventListener('contextmenu', ev => { ev.preventDefault(); nastav(); }); b.addEventListener('pointerdown', ev => { drzane = false; if (ev.pointerType === 'touch') c = setTimeout(() => { drzane = true; nastav(); }, PODRZANIE); }); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => clearTimeout(c)); return b; })); });

  function otvor(on) { if (on === !zoznam.hidden) return; if (on && !vyb) return; zoznam.hidden = !on; if (vyb) vyb.setAttribute('aria-expanded', String(on)); if (!on) return; vymen(zoznam, teraz().kroky.map((o, j) => h('button', {type: 'button', role: 'option', 'data-t': o.n, 'aria-current': zap(o.on), onclick: () => { otvor(false); teraz().kroky[j].klik(); }}, o.n))); zarovnaj(); }
  function zarovnaj() { if (prvok.hidden) return; if (kol) kol.zmer(); if (!zoznam.hidden) { const o = vyb.getBoundingClientRect(); zoznam.style.left = o.left + o.width / 2 - prvok.getBoundingClientRect().left + 'px'; } }
  volby.addEventListener('wheel', ev => { if (!ev.target.closest('.vol-mat')) return; ev.preventDefault(); const K = teraz().kroky, n = K.length; K[(K.findIndex(o => o.on) + n + Math.sign(ev.deltaY)) % n].klik(); }, {passive: false});
  const mimo = ev => { if (!zoznam.hidden && !zoznam.contains(ev.target) && !(vyb && vyb.contains(ev.target))) otvor(false); }, esc = ev => { if (ev.key === 'Escape' && !zoznam.hidden) { ev.stopImmediatePropagation(); otvor(false); } };
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true); new ResizeObserver(zarovnaj).observe(prvok);
  return {prvok, zrus() { document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }};
}
