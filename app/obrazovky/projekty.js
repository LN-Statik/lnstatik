// Výber zákazky – vzhľad ako v starej appke (karta „Otvoriť zákazku“, hľadanie, riadky číslo | názov + doplnok, „Umiestnenia na tomto počítači“).
// Zoznam = podpriečinky priečinka s projektmi v tomto PC; klient a miesto sa doplnia zo servera podľa čísla. Otvoriť zákazku sa zatiaľ nedá (20. 12. používateľ).
import {h, vymen, ikona} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';
import {vieVyberat, ulozeny, vyber, zabudni, pristup, projektyZPriecinka} from '../spolocne/priecinok.js';

const SK = 'lns_pj';   // údaje zo servera na túto kartu (zoznam sa ukáže hneď, server ho len doplní)
const zPamate = () => { try { return JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (e) { return null; } };

export async function projekty(koren) {
  const zoznam = h('div', {trieda: 'zk-zoznam'}), umiest = h('div', {trieda: 'zk-um-telo'});
  const hladaj = h('input', {type: 'search', placeholder: 'hľadať – číslo, názov, klient, miesto', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Hľadať'});
  const det = h('details', {trieda: 'zk-um'}, h('summary', {}, 'Umiestnenia na tomto počítači'), umiest, h('p', {trieda: 'zk-pozn'}, 'Priečinky ostávajú len v tomto prehliadači – na server sa nič neposiela. Z projektov sa len číta.'));
  const pod = h('p', {}, 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.');
  vymen(koren, h('section', {trieda: 'zk'}, h('div', {trieda: 'zk-hl'}, h('h1', {}, 'Otvoriť zákazku'), pod),
    h('label', {trieda: 'zk-hladaj'}, ikona('hladat', 18), hladaj), zoznam, det, h('p', {trieda: 'zk-pozn zk-stred'}, 'Otváranie zákaziek pripravujeme.')));

  let L = null, P = null, S = new Map((zPamate() || []).map(p => [p.cislo, p]));
  volaj('/projekty').then(j => { try { sessionStorage.setItem(SK, JSON.stringify(j.projekty)); } catch (e) { /* nič */ } S = new Map(j.projekty.map(p => [p.cislo, p])); if (L) kresli(); }).catch(() => { /* zoznam je z PC, server len dopĺňa */ });

  const info = t => vymen(zoznam, h('p', {trieda: 'zk-nn'}, t));
  function kresli() {
    const q = hladaj.value.trim().toLowerCase(), R = L.map(p => Object.assign({}, S.get(p.cislo) || {}, p));
    const V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto, p.cesta].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return info(L.length ? 'Nič nenájdené.' : 'V priečinku sa nenašli zákazky (priečinky s číslom, napr. 26ZK157).');
    vymen(zoznam, V.slice(0, 300).map(p => h('div', {trieda: 'zk-r', title: p.cesta ? p.cesta + ' / ' + p.priecinok : p.priecinok},
      h('b', {}, p.cislo || '—'), h('span', {}, p.nazov || '—'), h('small', {}, [p.klient, p.miesto].filter(Boolean).join(' · ') || p.cesta || ''))));
  }

  // riadok umiestnenia (ako v starej appke): ikona, Projekty + názov priečinka, Zmeniť / Vybrať priečinok, ×
  function riadok(stav) {
    const t = !P ? 'nenastavené' : stav === 'granted' ? P.name : P.name + ' · treba potvrdiť prístup';
    vymen(umiest, h('div', {trieda: 'zk-umr'}, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, 'Projekty'), h('small', {}, t)),
      P && stav !== 'granted' ? h('button', {type: 'button', onclick: povol}, 'Povoliť') : null,
      vieVyberat() ? h('button', {type: 'button', onclick: zmen}, P ? 'Zmeniť' : 'Vybrať priečinok') : null,
      P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'zrušiť', 'aria-label': 'zrušiť', onclick: zrus}, '×') : null));
  }
  async function nacitaj() {
    pod.textContent = 'Z priečinka „' + P.name + '“ na tomto počítači.'; riadok('granted'); info('Načítavam priečinok…');
    try { L = await projektyZPriecinka(P); } catch (e) { L = null; return info('Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.'); }
    kresli(); hladaj.focus();
  }
  async function zmen() { try { P = await vyber(); await nacitaj(); } catch (e) { if (e && e.name !== 'AbortError') info('Priečinok sa nepodarilo vybrať.'); } }
  async function povol() { if (await pristup(P, true) === 'granted') nacitaj(); }
  async function zrus() { await zabudni(); P = null; L = null; pod.textContent = 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.'; riadok(); det.open = true; info('Vyber priečinok s projektmi v Umiestneniach na tomto počítači.'); }

  hladaj.addEventListener('input', () => { if (L) kresli(); });
  if (!vieVyberat()) { riadok(); return info('Priečinok s projektmi sa dá vybrať v Chrome alebo Edge na počítači.'); }
  P = await ulozeny();
  if (!P) { riadok(); det.open = true; return info('Vyber priečinok s projektmi v Umiestneniach na tomto počítači.'); }
  const s = await pristup(P);
  if (s === 'granted') return nacitaj();
  riadok(s); det.open = true; info(`Povoľ prístup k priečinku „${P.name}“ (prehliadač sa pýta pri každom otvorení).`);
}
