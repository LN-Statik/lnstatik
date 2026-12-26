// Lišta na kreslenie a úpravy vpravo od kruhu, nad 2D kreslením (25. 12. 19:31 „napravo od kruhu“, 20:02 „nad toto pôjde pomocná lišta pre prvky“; 26. 12. 11:52 „teda dole modelovanie, kreslenie, upravovanie“): pri nástroji materiál, druh, rozmer, za čo sa prvok drží a pomôcky kreslenia, pri vybratom prvku to isté pre neho a jeho úpravy.
//   Vľavo je, čo sa kreslí alebo čo je vybraté, v strede okna kruh s obrázkom, za čo sa prvok drží a aký je veľký (26. 12. 13:00 „Alternatíva 2“), vpravo úpravy a pomôcky – tie stoja vždy na mieste.
//   Materiál je zoznam, ktorý sa otvorí hore presne nad svojím názvom; druhy sú slová, typy čiar, šrafy a spoje obrázky. Rozmer: koliesko.js. Pravé tlačidlo alebo podržanie prsta na pomôcke = jej nastavenia.
// Vlastník: tento súbor; zvonka lista(V, naTvar() (lišta sa zmenila)) → {prvok, zrus()}. V.lista() → {n (názov nástroja), rada? (návod, keď nie je čo vyberať), nadpis? (pred druhmi, pri výbere sa nemení), popis? [kód, názov] (za druhmi – čo je zvolené, aby sa druhy pri výbere nepohli), kroky: [{n (materiál), klik, on, druhy: [{k, n, kratko, on, klik, obrazok?() → svg, text? (obrázok aj slovo), data?}…]}…], miera: {n, H: [text…], i, naHodnotu(i), naVlastnu(text) | null} | null, typ? (text namiesto rozmeru),
//     obr?: údaje obrázka v strede | null, drz?: {typ: 'lice' | 'bod' | 'panty' | 'parapet', akt, L: [[hodnota, názov]…], daj(hodnota)} | null, kresli?(obr, drz) → svg, polia?: [{n, x (px od stredu), v, daj(číslo)}…] (čísla pod obrázkom namiesto kolieska)} | null,
//   V.uprava?() → {pred, za, okno (prvky s úpravami vybratého alebo kresleného prvku), zmesti()} | null (zakazka/spodnyPanel.js),
//   V.pomocky() → [{k (znak), ik? (ikona nástroja namiesto znaku), n, zap, vyp?, klik, nastav?(prvok, pri ktorom sa okno otvorí)}…] | null (nevidno ich).
import {h, vymen} from '../spolocne/ui.js';
import {znak, ikonaNastroja} from './ikony.js';
import {koliesko} from './koliesko.js';
import {sleduj, tl} from './sleduj.js';

const PODRZANIE = 500, zap = on => on ? 'true' : null;      // ms: prst na pomôcke
export function lista(V, naTvar = () => {}) {
  const volby = h('div', {trieda: 'sklo volby'}), zoznam = h('div', {trieda: 'sklo zoz', role: 'listbox', 'aria-label': 'materiál', hidden: true}), pom = h('div', {trieda: 'vol-pom', role: 'group', 'aria-label': 'Pomôcky kreslenia'}), vpravo = h('div', {trieda: 'vol-pravo'}), prvok = h('div', {trieda: 'listy'}, volby, zoznam), obraz = h('div', {trieda: 'obr-kresba'}), cisla = h('div', {trieda: 'obr-cisla'}); let kol = null, vyb = null, drzane = false;      // drzane = prst na pomôcke otvoril jej nastavenia, klik po ňom ju neprepne
  // všetky materiály ležia na sebe, aby sa lišta pri prepnutí nepohla; vidno len zvolený
  function druhy(q) {
    const K = q.kroky, g = Math.max(0, K.findIndex(o => o.on)); vyb = K.length > 1 ? h('button', {type: 'button', trieda: 'vol-vyber', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', onclick: () => otvor(zoznam.hidden)}, h('span', {}, K.map((o, j) => h('i', {'aria-hidden': j === g ? null : 'true'}, o.n, znak('sipka', 16))))) : null;
    const druh = (o, j, i) => h('button', {type: 'button', title: o.n, trieda: o.obrazok ? 'vol-obr' + (o.text ? ' vol-slovo' : '') : null, 'data-t': o.obrazok ? null : o.kratko, 'data-druh-volby': o.k, 'aria-current': zap(o.on), ...o.data, onclick: () => teraz().kroky[j].druhy[i].klik()}, o.obrazok ? o.obrazok() : null, !o.obrazok || o.text ? o.kratko : null);
    const R = K.map((o, j) => o.druhy.length < 2 && vyb ? [] : o.druhy.map((x, i) => druh(x, j, i))); return [vyb && h('div', {trieda: 'vol-mat'}, vyb), R.some(r => r.length) ? h('div', {trieda: 'vol-druhy'}, R.map((r, j) => h('div', {trieda: 'vol-sada', 'aria-hidden': j === g ? null : 'true', inert: j !== g}, r))) : null];
  }
  let U = null;
  const teraz = sleduj(V, () => { const q = V.lista(); U = V.uprava ? V.uprava() : null; return q && {...q, miera: q.miera && {...q.miera, i: undefined}, obr: !!q.obr, polia: q.polia && q.polia.length, drz: null, uprava: !!U}; }, q => {      // zmena samotného rozmeru lištu neprekreslí – koliesko sa práve ťahá
    otvor(false); vyb = kol = null; volby.classList.toggle('len-pom', !q); volby.classList.toggle('s-obr', !!q && !!q.obr); prvok.hidden = !q && !V.pomocky(); vymen(vpravo, U && U.za, pom); vymen(prvok, volby, zoznam, U && U.okno); if (!q) { vymen(volby, vpravo); return naTvar(); }
    kol = q.miera ? koliesko({hodnoty: q.miera.H, i: V.lista().miera.i, nazov: q.miera.n, naHodnotu: i => teraz().miera.naHodnotu(i), naVlastnu: q.miera.naVlastnu && (t => teraz().miera.naVlastnu(t)), vStrede: q.obr}) : null;
    const viac = q.kroky.length > 1 || q.kroky.length && q.kroky[0].druhy.length > 1;
    vymen(volby, h('div', {trieda: 'vol-lavo'}, viac && q.nadpis ? h('b', {}, q.nadpis) : null, viac ? [druhy(q), q.popis ? h('span', {trieda: 'vol-rada'}, h('b', {}, q.popis[0]), q.popis[1]) : null] : q.n ? [h('b', {}, q.n), q.rada ? h('span', {trieda: 'vol-rada'}, q.rada) : null] : U && U.pred), h('div', {trieda: 'vol-miera'}, q.obr ? h('div', {trieda: 'obr'}, obraz, q.polia ? cisla : q.typ ? h('b', {}, q.typ) : kol && kol.prvok) : q.typ ? h('b', {}, q.typ) : kol && kol.prvok), vpravo); zarovnaj(); naTvar();
  });
  // obrázok a čísla pod ním idú samy: koliesko sa pri ťahaní neprekreslí
  sleduj(V, () => { const q = V.lista(); return q && q.obr ? [q.obr, q.drz && {typ: q.drz.typ, akt: q.drz.akt}] : null; }, o => vymen(obraz, o && V.lista().kresli(o[0], V.lista().drz && {...V.lista().drz, daj: v => V.lista().drz.daj(v)})));
  sleduj(V, () => { const q = V.lista(); return q && q.polia; }, L => { if (!cisla.contains(document.activeElement)) vymen(cisla, (L || []).map((o, i) => { const e = h('input', {value: o.v.toLocaleString('sk-SK'), 'aria-label': o.n, title: o.n, inputmode: 'numeric', onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Escape') { if (ev.key === 'Escape') e.value = String(o.v); e.blur(); } }, onfocus: () => e.select(), onblur: () => { const v = +e.value.replace(/\s/g, '').replace(',', '.'); if (v > 0 && Math.round(v) !== o.v) V.lista().polia[i].daj(v); else e.value = o.v.toLocaleString('sk-SK'); }}); e.style.left = `calc(50% + ${o.x}px)`; return e; })); });
  V.naZmenu(() => { const q = V.lista(); if (kol && q && q.miera) kol.nastav(q.miera.i); });      // rozmer zmenený inde (koliesko s Ctrl na ploche, pravý panel)
  // pomôcky: rovnaké tlačidlá na rovnakom mieste, či je lišta vidno alebo nie
  const akcie = sleduj(V, () => V.pomocky(), q => { prvok.hidden = !q && !V.lista(); vymen(pom, (q || []).map((o, i) => { const b = tl({...o, data: {'data-pomocka': o.k, ...o.data}}, () => { if (!drzane) akcie()[i].klik(); drzane = false; }, null, o.ik ? ikonaNastroja(o.ik) : znak(o.k)), nastav = () => { const f = akcie()[i].nastav; if (f) f(pom); }; let c = 0;
    b.addEventListener('contextmenu', ev => { ev.preventDefault(); nastav(); }); b.addEventListener('pointerdown', ev => { drzane = false; if (ev.pointerType === 'touch') c = setTimeout(() => { drzane = true; nastav(); }, PODRZANIE); }); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => clearTimeout(c)); return b; })); });

  function otvor(on) { if (on === !zoznam.hidden) return; if (on && !vyb) return; zoznam.hidden = !on; if (vyb) vyb.setAttribute('aria-expanded', String(on)); if (!on) return; vymen(zoznam, teraz().kroky.map((o, j) => h('button', {type: 'button', role: 'option', 'data-t': o.n, 'aria-current': zap(o.on), onclick: () => { otvor(false); teraz().kroky[j].klik(); }}, o.n))); zarovnaj(); }
  // keď sa druhy nezmestia, slová sú tesnejšie a z obrázkov zmizne kód (zvolený je napísaný za nimi)
  function stesnaj() { for (const e of volby.querySelectorAll('.vol-sada')) { e.classList.remove('tesne'); e.classList.toggle('tesne', e.scrollWidth > e.clientWidth); } }
  function zarovnaj() { if (prvok.hidden) return; if (kol) kol.zmer(); stesnaj(); if (U) U.zmesti(); if (!zoznam.hidden) { const o = vyb.getBoundingClientRect(); zoznam.style.left = o.left + o.width / 2 - prvok.getBoundingClientRect().left + 'px'; } }
  volby.addEventListener('wheel', ev => { if (!ev.target.closest('.vol-mat')) return; ev.preventDefault(); const K = teraz().kroky, n = K.length; K[(K.findIndex(o => o.on) + n + Math.sign(ev.deltaY)) % n].klik(); }, {passive: false});
  const mimo = ev => { if (!zoznam.hidden && !zoznam.contains(ev.target) && !(vyb && vyb.contains(ev.target))) otvor(false); }, esc = ev => { if (ev.key === 'Escape' && !zoznam.hidden) { ev.stopImmediatePropagation(); otvor(false); } };
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true); new ResizeObserver(zarovnaj).observe(prvok);
  return {prvok, zrus() { document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }};
}
