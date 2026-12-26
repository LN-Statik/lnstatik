// Karta Podlažie vpravo: nastavenia podlažia, ktoré je zapnuté vľavo (26. 12. 11:33 „pre aktuálne podlažie nech je vždy nastavenie na pravej strane v tabuľke ako karta“) – Strecha a Základy majú svoje. Sekcie Nastavenia · Zobrazenie · Pomôcky.
//   (23. 12. používateľ: „tie nastavenia podlaží sú zatiaľ slabé“, „podlažia sú dôležité.. pomocou nich sa viem ľahšie orientovať po stavbe a jednoduchšie by som mal vedieť selektovať“.)
//   Mazanie podlažia s obsahom sa potvrdí druhým klikom na to isté tlačidlo; všetko sa dá vrátiť krokom späť. Zatvorí ju len jej ikona, nie klik na plochu ani Esc (22. 12.).
// Vlastník: tento súbor; model: podlazia.js, urovne.js, zaklady.js. Zvonka podlaziePanel({stav, zobrazenie, kreslenie}) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {prvkyUrovne, vyskaUrovne, vyskaM} from '../model/urovne.js';
import {pridajPodlazie, zmenVyskuStien, kopirujPodlazie, presunStrechu, zmazPodlazie, pocetPrvkov} from '../model/podlazia.js';
import {zalozenie} from '../model/zaklady.js';
import {nadpis, cast, pole, poleTextu, prepinac} from './polia.js';

const prvkov = n => n + (n === 1 ? ' prvok' : n > 1 && n < 5 ? ' prvky' : ' prvkov'), DALEKO = 1e6;
export function podlaziePanel({stav: S, zobrazenie: Z, kreslenie: K}) {
  const prvok = h('div', {trieda: 'rp'}), m = () => S.p.model; let naZmazanie = null;      // id podlažia s obsahom, ktorého zmazanie čaká na druhý klik
  const prejdi = id => Z.nastav(st => { st.uroven = id; st.skryteU.delete(id); }), tlac = (t, data, klik, zle = false) => h('button', {trieda: 'rp-zmaz' + (zle ? '' : ' rp-naviaz'), type: 'button', [data]: '', onclick: klik}, t), dvoje = (...x) => h('div', {trieda: 'rp-dvojica'}, ...x), pridaj = kde => { let id = null; S.zmen(M => { id = pridajPodlazie(M, kde); }); prejdi(id); };

  function nastavenia(u) {
    if (u.druh === 'strecha') return [h('div', {trieda: 'rp-r'}, h('span', {}, 'Nad podlažím'), h('select', {trieda: 'rp-sel', 'aria-label': 'strecha nad podlažím', 'data-strecha-nad': '', onchange: ev => { const kam = ev.target.value; S.zmen(M => presunStrechu(M, u.pd, kam)); prejdi('S:' + kam); }}, ...m().podlazia.map(p => h('option', {value: p.id, selected: p.id === u.pd}, p.n))))];
    if (u.druh === 'zaklady') { const D = zalozenie(m()), uloz = k => v => S.zmen(M => { M.zadanie = M.zadanie || {}; M.zadanie.stavba = {...M.zadanie.stavba, [k]: v}; }); return [pole('Terén pod podlahou', D.teren, 'mm', uloz('teren'), {min: -DALEKO}), pole('Nezámrzná hĺbka', D.mraz, 'mm', uloz('mraz'), {min: -DALEKO})]; }
    const p = m().podlazia.find(x => x.id === u.pd), zmen = fn => S.zmen(M => fn(M.podlazia.find(x => x.id === p.id)));
    return [poleTextu('Názov', p.n, t => { if (!t) return false; zmen(x => { x.n = t.slice(0, 20); }); return true; }), pole('Podlaha', p.z, 'mm', v => zmen(x => { x.z = v; }), {min: -DALEKO}), pole('Výška stien', p.h, 'mm', v => S.zmen(M => zmenVyskuStien(M, p.id, v)))];
  }
  const mnozina = (k, u, je) => zap => Z.nastav(s => { if (k === 'skryteU' || k === 'zamknuteU') zap === je ? s[k].add(u.id) : s[k].delete(u.id); else s[k] = zap; });
  const zobrazenie = u => [prepinac('Vidno', !Z.st.skryteU.has(u.id), mnozina('skryteU', u, false)), prepinac('Len toto podlažie', Z.st.lenPodlazie, mnozina('lenPodlazie', u)), prepinac('Zamknuté', Z.st.zamknuteU.has(u.id), mnozina('zamknuteU', u, true))];
  function pomocky(u) {
    const ids = prvkyUrovne(u, m()), vsetko = ids.length ? tlac('Vybrať všetko', 'data-vyber-uroven', () => { K.nastroj('vyber'); K.vyber(ids); }) : null, nove = dvoje(tlac('Pridať hore', 'data-pridaj-hore', () => pridaj('hore')), tlac('Pridať dole', 'data-pridaj-dole', () => pridaj('dole')));
    if (u.druh !== 'podlazie') return [nove, vsetko]; const pocet = pocetPrvkov(m(), u.pd), potvrd = naZmazanie === u.pd;
    return [nove, dvoje(vsetko, tlac('Kopírovať', 'data-kopia-podlazia', () => { let id = null; S.zmen(M => { id = kopirujPodlazie(M, u.pd); }); prejdi(id); })),
      m().podlazia.length > 1 ? tlac(potvrd ? 'Zmazať aj s obsahom (' + prvkov(pocet) + ')' : 'Zmazať podlažie', 'data-zmaz-podlazie', () => { if (pocet && !potvrd) { naZmazanie = u.pd; return kresli(); } naZmazanie = null; K.vyber([]); S.zmen(M => zmazPodlazie(M, u.pd)); }, true) : null];
  }
  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const u = Z.uroven(), z = vyskaUrovne(u, m()); if (naZmazanie !== u.pd) naZmazanie = null;
    vymen(prvok, nadpis(u.n, null, z == null ? null : vyskaM(z)), cast('Nastavenia'), nastavenia(u), cast('Zobrazenie'), zobrazenie(u), cast('Pomôcky'), pomocky(u));
  }
  kresli(); const odhlas = [S, Z].map(x => x.naZmenu(kresli)); return {prvok, zrus() { odhlas.forEach(f => f()); }};
}
