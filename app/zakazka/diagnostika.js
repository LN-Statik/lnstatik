// Diagnostika (21. 12. používateľ: „budeš si to ukladať sám… vždy posledných 200 krokov… staršie rovno mazať“).
// Voľba: priečinok „Diagnostika“ v Správcovi → Umiestnenia; bez neho je vypnutá a nič sa nezbiera.
// Zapnutá: posledných KROKOV krokov (klik, kláves, nástroj, výber, zmena modelu, pohľad, chyba) + celý projekt do jedného súboru
// <číslo>-stav.json v tom priečinku. Súbor sa prepisuje (staršie kroky miznú samy), zapisuje sa len po zmene, najviac raz za ZAPIS_MS; chyba hneď.
// Do krokov sa nepíše text z políčok (len Enter / Esc / Tab).
// Vlastník: tento súbor; zvonka diagnostika({cislo, stav, kreslenie, zobrazenie, pohlad}) → {krok(co, udaje), zrus()},
//   riadokDiagnostiky() → riadok do Umiestnení, pridajKrok(kroky, k) (rad s limitom).
import {h, vymen, ikona} from '../spolocne/ui.js';
import {vieVyberat, ulozeny, vyber, pristup, zabudni} from '../spolocne/priecinok.js';
import {VERZIA} from '../verzia.js';

export const KROKOV = 200;
const ZAPIS_MS = 3000, KLUC = 'diag';

// rad krokov s limitom: najstaršie odpadnú
export function pridajKrok(kroky, k) { kroky.push(k); if (kroky.length > KROKOV) kroky.splice(0, kroky.length - KROKOV); return kroky; }

// priečinok (spoločný pre riadok v Umiestneniach aj pre zápis): {P, stav}
let U = null;
const nacitaj = async () => { if (!U) { const P = vieVyberat() ? await ulozeny(KLUC) : null; U = {P, stav: P ? await pristup(P, false, true).catch(() => 'chyba') : null}; } return U; };

export function riadokDiagnostiky() {
  const r = h('div', {trieda: 'zk-umr', 'data-umiestnenie': KLUC});
  const kresli = () => { const {P, stav} = U || {};
    vymen(r, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, 'Diagnostika'), h('small', {}, !P ? 'vypnutá' : stav === 'granted' ? P.name + ' · posledných ' + KROKOV + ' krokov' : P.name + ' · treba potvrdiť prístup')),
      P && stav !== 'granted' ? h('button', {type: 'button', onclick: async () => { U.stav = await pristup(P, true, true); kresli(); }}, 'Povoliť') : null,
      vieVyberat() ? h('button', {type: 'button', onclick: async () => { try { const N = await vyber(KLUC); U = {P: N, stav: await pristup(N, true, true)}; kresli(); } catch (e) { /* zrušené */ } }}, P ? 'Zmeniť' : 'Zapnúť') : null,
      P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'vypnúť', 'aria-label': 'vypnúť diagnostiku', onclick: async () => { await zabudni(KLUC); U = {P: null, stav: null}; kresli(); }}, '×') : null); };
  nacitaj().then(kresli); kresli();
  return r;
}

// čo je to, na čo sa kliklo (bez textu z políčok)
function popis(e) {
  const b = e.closest && e.closest('button, [role=option], input, select, label, a, canvas');
  if (!b) return e.tagName ? e.tagName.toLowerCase() : '?';
  if (b.tagName === 'CANVAS') return 'plocha';
  const d = Object.entries(b.dataset || {}).map(([k, v]) => k + (v ? '=' + v : '')).join(' ');
  return (b.tagName.toLowerCase() + ' ' + (d || b.getAttribute('aria-label') || (b.textContent || '').trim().slice(0, 40))).trim();
}

export function diagnostika({cislo, stav: S, kreslenie: K, zobrazenie: Z, pohlad}) {
  const kroky = []; let zmena = false, casovac = 0, rad = Promise.resolve(), naposledy = 0;
  const zap = () => U && U.P && U.stav === 'granted';
  const zapis = () => { casovac = 0; if (!zap() || !zmena) return; zmena = false; naposledy = Date.now();
    const obsah = JSON.stringify({verzia: VERZIA, cas: new Date().toISOString(), pohlad: pohlad(), nastroj: K.aktivny(), vybrane: K.vybrane(), okno: [innerWidth, innerHeight], kroky, projekt: S.p});
    rad = rad.then(async () => { const f = await U.P.getFileHandle(cislo + '-stav.json', {create: true}), w = await f.createWritable(); await w.write(obsah); await w.close(); }).catch(() => { /* priečinok nedostupný – skúsi sa pri ďalšej zmene */ }); };
  const krok = (co, udaje = {}, hned = false) => {
    if (!zap()) return;
    pridajKrok(kroky, Object.assign({t: new Date().toISOString().slice(11, 23), co}, udaje)); zmena = true;
    if (hned) { clearTimeout(casovac); zapis(); } else if (!casovac) casovac = setTimeout(zapis, Math.max(0, ZAPIS_MS - (Date.now() - naposledy)));
  };
  // zmena modelu: ktoré prvky pribudli, ubudli, zmenili sa
  let pred = new Map(S.p.model.prvky.map(p => [p.id, JSON.stringify(p)]));
  S.naZmenu(() => { if (!zap()) return; const ted = new Map(S.p.model.prvky.map(p => [p.id, JSON.stringify(p)]));
    const nove = [...ted.keys()].filter(id => !pred.has(id)), zmazane = [...pred.keys()].filter(id => !ted.has(id)), zmenene = [...ted.keys()].filter(id => pred.has(id) && pred.get(id) !== ted.get(id));
    pred = ted; krok('model', {nove, zmazane, zmenene}); });
  let nastroj = K.aktivny(), vyb = JSON.stringify(K.vybrane());
  K.naZmenu(() => { const n = K.aktivny(), v = JSON.stringify(K.vybrane()); if (n !== nastroj) { nastroj = n; krok('nastroj', {n}); } if (v !== vyb) { vyb = v; krok('vyber', {ids: K.vybrane()}); } });
  Z.naZmenu(() => krok('zobrazenie', {podlazie: Z.podlazie().id, hladina: Z.hladina().id}));
  const klik = ev => krok('klik', {na: popis(ev.target), x: ev.clientX, y: ev.clientY, tl: ev.button, shift: ev.shiftKey || null, ctrl: ev.ctrlKey || null});
  const klaves = ev => { const pole = ev.target.closest && ev.target.closest('input, select, textarea');
    if (pole && !['Enter', 'Escape', 'Tab'].includes(ev.key)) return; if (['Shift', 'Control', 'Alt', 'Meta'].includes(ev.key)) return;
    krok('klaves', {k: (ev.ctrlKey ? 'Ctrl+' : '') + (ev.shiftKey ? 'Shift+' : '') + ev.key, pole: pole ? pole.getAttribute('aria-label') || pole.name || null : null}); };
  const chyba = ev => krok('chyba', {sprava: String((ev.error && ev.error.message) || ev.message || (ev.reason && (ev.reason.message || ev.reason)) || '?'), kde: String((ev.error && ev.error.stack) || (ev.reason && ev.reason.stack) || '').slice(0, 1500)}, true);
  document.addEventListener('pointerdown', klik, true); document.addEventListener('keydown', klaves, true);
  window.addEventListener('error', chyba); window.addEventListener('unhandledrejection', chyba);
  nacitaj().then(() => krok('otvorenie', {cislo}, true));
  return {
    krok: (co, udaje) => krok(co, udaje),
    zrus() { document.removeEventListener('pointerdown', klik, true); document.removeEventListener('keydown', klaves, true); window.removeEventListener('error', chyba); window.removeEventListener('unhandledrejection', chyba); if (casovac) { clearTimeout(casovac); zapis(); } },
  };
}
