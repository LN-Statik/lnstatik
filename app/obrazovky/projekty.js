// Výber projektov: zoznam = podpriečinky priečinka s projektmi v tomto PC (používateľ ho vyberie sám).
// Klient, miesto a dátum sa doplnia zo servera podľa čísla, ak ho server pozná. Otvoriť projekt sa zatiaľ nedá (20. 12. používateľ).
import {h, vymen, ikona} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';
import {vieVyberat, ulozeny, vyber, pristup, projektyZPriecinka} from '../spolocne/priecinok.js';

const SK = 'lns_pj';   // údaje zo servera na túto kartu (zoznam sa ukáže hneď, server ho len doplní)
const zPamate = () => { try { return JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (e) { return null; } };

export async function projekty(koren) {
  const zoznam = h('div', {trieda: 'pj-zoznam'}), stav = h('p', {trieda: 'pj-pozn'});
  const hladaj = h('input', {trieda: 'pj-hladaj', type: 'search', placeholder: 'Hľadať číslo, názov, klienta, miesto', 'aria-label': 'Hľadať'});
  const umiestnenie = h('button', {trieda: 'tl pj-um', type: 'button', title: 'Priečinok s projektmi v tomto počítači', onclick: () => zmen()}, ikona('priecinok', 16), h('span', {}, 'Umiestnenie'));
  vymen(koren, h('section', {trieda: 'pj'},
    h('div', {trieda: 'pj-hore'}, h('h1', {}, 'Projekty'), h('label', {trieda: 'pj-hl'}, ikona('hladat', 16), hladaj), umiestnenie), stav, zoznam));

  let L = [], S = new Map((zPamate() || []).map(p => [p.cislo, p]));
  const doplnZoServera = () => volaj('/projekty').then(j => { try { sessionStorage.setItem(SK, JSON.stringify(j.projekty)); } catch (e) { /* nič */ } S = new Map(j.projekty.map(p => [p.cislo, p])); if (L.length) kresli(); }).catch(() => { /* zoznam je z PC, server len dopĺňa */ });

  function kresli() {
    const q = hladaj.value.trim().toLowerCase(), R = L.map(p => Object.assign({}, S.get(p.cislo) || {}, p)), V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return vymen(zoznam, h('p', {trieda: 'pj-prazdne'}, L.length ? 'Nič sa nenašlo' : 'V priečinku nie sú žiadne projekty'));
    vymen(zoznam, h('div', {trieda: 'pj-hlavicka'}, h('span', {}, 'Číslo'), h('span', {}, 'Názov'), h('span', {}, 'Klient'), h('span', {}, 'Miesto'), h('span', {}, 'Vytvorený')),
      V.map(p => h('div', {trieda: 'pj-riadok', title: p.priecinok}, h('b', {}, p.cislo || '–'), h('span', {}, p.nazov || '–'), h('span', {}, p.klient || '–'), h('span', {}, p.miesto || '–'), h('span', {}, p.datum || '–'))));
  }
  const prazdne = (text, tlacidlo, akcia) => vymen(zoznam, h('div', {trieda: 'pj-prazdne'}, h('p', {}, text), tlacidlo ? h('button', {trieda: 'tl tl-hl', type: 'button', onclick: akcia}, tlacidlo) : null));

  async function nacitaj(p) {
    umiestnenie.lastChild.textContent = p.name; stav.textContent = 'Otváranie projektov pripravujeme.';
    vymen(zoznam, h('p', {trieda: 'pj-prazdne'}, 'Načítavam priečinok…'));
    try { L = await projektyZPriecinka(p); } catch (e) { return prazdne('Priečinok sa nedá prečítať. Vyber ho znova.', 'Vybrať priečinok v PC', zmen); }
    kresli(); hladaj.focus();
  }
  async function zmen() {
    try { await nacitaj(await vyber()); } catch (e) { if (e && e.name !== 'AbortError') prazdne('Priečinok sa nepodarilo vybrať.', 'Skúsiť znova', zmen); }
  }

  hladaj.addEventListener('input', () => { if (L.length) kresli(); });
  doplnZoServera();
  if (!vieVyberat()) { umiestnenie.disabled = true; return prazdne('Tento prehliadač nevie vybrať priečinok v PC. Použi Chrome alebo Edge na počítači.'); }
  const p = await ulozeny();
  if (!p) return prazdne('Vyber priečinok, v ktorom máš projekty (napr. OneDrive – Projekty). Pamätá si ho tento počítač.', 'Vybrať priečinok v PC', zmen);
  const s = await pristup(p);
  if (s === 'granted') return nacitaj(p);
  umiestnenie.lastChild.textContent = p.name;
  prazdne(`Povoľ appke čítať priečinok „${p.name}“ (prehliadač sa pýta pri každom otvorení).`, 'Povoliť prístup', async () => { if (await pristup(p, true) === 'granted') nacitaj(p); else prazdne('Prístup nebol povolený.', 'Vybrať iný priečinok', zmen); });
}
