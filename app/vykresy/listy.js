// Panel Listy vľavo (otvorí ho tlačidlo na karte listov): všetky listy pod sebou, zvolený má hneď pod sebou označenie, názov, kópiu a zmazanie; poradie sa mení ťahaním riadku.
// Vlastník: tento súbor; zvonka listy(A) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {nadpisPanela} from '../obal/panely.js';
import {text, tlacidlo} from './riadky.js';

const POHNUTE = 5;      // px
export function listy(A) {
  let tah = null; const telo = h('div', {trieda: 'vk-listy'}), prvok = h('div', {trieda: 'rp'}, nadpisPanela('Listy'), telo, h('button', {type: 'button', trieda: 'pridat', 'data-list-pridat': '', onclick: () => A.akcie.novyList()}, 'Pridať list'));
  function chyt(ev, id) {      // riadok sa pri ťahaní prekladá, preto myš drží panel
    if (ev.button) return; const r = ev.currentTarget, y0 = ev.clientY, KONIEC = ['pointerup', 'pointercancel'], riadky = () => [...telo.querySelectorAll('[data-list-riadok]')]; tah = {id, pohlo: false};
    const pohyb = e => { if (!tah.pohlo) { if (Math.abs(e.clientY - y0) < POHNUTE) return; tah.pohlo = true; telo.setPointerCapture(ev.pointerId); r.classList.add('taha'); } const L = riadky().filter(x => x !== r), za = L.filter(x => { const q = x.getBoundingClientRect(); return e.clientY > q.top + q.height / 2; }).length; if (riadky().indexOf(r) !== za) telo.insertBefore(r, L[za] || null); tah.kam = za; };
    const hore = () => { document.removeEventListener('pointermove', pohyb, true); KONIEC.forEach(t => document.removeEventListener(t, hore, true)); const t = tah; tah = null; r.classList.remove('taha'); if (t.pohlo && t.kam != null && t.kam !== A.V().listy.findIndex(l => l.id === id)) A.akcie.presunList(id, t.kam); else if (t.pohlo) kresli(); else if (A.l().id !== id) A.prepni(id); };
    document.addEventListener('pointermove', pohyb, true); KONIEC.forEach(t => document.addEventListener(t, hore, true));
  }
  function kresli() {
    if (tah || telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; const L = A.V().listy, akt = A.l().id;
    vymen(telo, L.map((l, i) => [h('button', {type: 'button', trieda: 'rad', 'data-list-riadok': l.id, 'aria-current': l.id === akt ? 'true' : null, onpointerdown: ev => chyt(ev, l.id), onkeydown: ev => { if (ev.key === 'Enter') A.prepni(l.id); }}, h('i', {}, l.oz || String(i + 1)), h('span', {}, l.n)),
      l.id === akt ? h('div', {trieda: 'vk-list-udaje'}, text('Označenie', l.oz, 'napr. ST01', t => A.akcie.oznacenieListu(l.id, t)), text('Názov', l.n, '', t => t && A.akcie.nazovListu(l.id, t), {'data-list-nazov': ''}), h('div', {trieda: 'rp-dvojica'}, tlacidlo('Kopírovať', () => A.akcie.kopiaListu(l.id), {'data-list-kopia': ''}), L.length > 1 ? tlacidlo('Zmazať', () => A.akcie.zmazList(l.id), {'data-list-zmaz': ''}, true) : null)) : null]));
  }
  const odhlas = A.naZmenu(kresli); kresli(); return {prvok, zrus: odhlas};
}
