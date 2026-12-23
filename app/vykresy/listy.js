// Čipy listov vľavo – rovnaká lišta ako čipy podlaží: klik = list, + = nový, dvojklik = názov, ťahaním poradie, pravé tlačidlo = kopírovať / zmazať. Pri každom otvorení výkresov je rozbalená s názvami, šípka ju zbalí (23. 12. používateľ).
// Vlastník: tento súbor; zvonka listy(A) → {prvok, siroka() (rozbalená)}.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {menoListu} from '../model/vykresy/udaje.js';

export function listy(A) {
  let siroka = true, tah = null, ponuka = null, pise = null; const cipy = h('div', {trieda: 'lp-cipy'}), sirka = h('button', {trieda: 'lp-hl lp-sir', type: 'button', 'data-listy-sirka': '', onclick: () => { siroka = !siroka; kresli(); }}, ikonaK('dalej', 12)), prvok = h('aside', {trieda: 'lp vk-lp'}, h('div', {trieda: 'lp-hore'}, sirka), h('i', {trieda: 'lp-odd'}), cipy);
  const mimo = ev => { if (ponuka && !ponuka.contains(ev.target)) zavriPonuku(); }, zavriPonuku = () => { if (ponuka) { ponuka.remove(); ponuka = null; document.removeEventListener('pointerdown', mimo, true); } };
  function otvorPonuku(c, l) { zavriPonuku(); const b = (t, f, data) => h('button', {type: 'button', ...data, onclick: () => { zavriPonuku(); f(); }}, t); ponuka = h('div', {trieda: 'zd-okno vk-ponuka vk-ponuka-l'}, b('Premenovať', () => premenuj(l.id), {'data-list-nazov': ''}), b('Kopírovať list', () => A.akcie.kopiaListu(l.id), {'data-list-kopia': ''}), A.V().listy.length > 1 ? b('Zmazať list', () => A.akcie.zmazList(l.id), {'data-list-zmaz': ''}) : null); prvok.append(ponuka); ponuka.style.top = c.offsetTop + 'px'; document.addEventListener('pointerdown', mimo, true); }
  // názov sa píše vedľa čipu; Enter alebo klik mimo = uložiť, Esc = nechať
  function premenuj(id) { const c = cipy.querySelector(`[data-list="${id}"]`), l = A.V().listy.find(q => q.id === id); if (!c || pise) return; let hotovo = false; const daj = ok => { if (hotovo) return; hotovo = true; const t = pise.value.trim(); pise.remove(); pise = null; if (ok && t && t !== l.n) A.akcie.nazovListu(id, t); };
    pise = h('input', {trieda: 'vk-nazov', value: l.n, 'aria-label': 'názov listu', maxlength: 80, spellcheck: 'false', onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter') daj(true); else if (ev.key === 'Escape') daj(false); }, onblur: () => daj(true)}); prvok.append(pise); pise.style.top = c.offsetTop + 'px'; pise.focus(); pise.select(); }
  function chyt(ev, id) {
    if (ev.button) return; const c = ev.currentTarget, y0 = ev.clientY; tah = {id, pohlo: false}; const MIMO = ['pointerup', 'pointercancel'];      // čip sa pri ťahaní prekladá, preto myš drží lišta, nie čip
    const pohyb = e => { if (!tah.pohlo) { if (Math.abs(e.clientY - y0) < 5) return; tah.pohlo = true; prvok.setPointerCapture(ev.pointerId); c.classList.add('taha'); } const L = [...cipy.querySelectorAll('[data-list]')].filter(x => x !== c), za = L.filter(x => { const r = x.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; }).length; if ([...cipy.querySelectorAll('[data-list]')].indexOf(c) !== za) cipy.insertBefore(c, L[za] || cipy.querySelector('.lp-cip-plus')); tah.kam = za; };
    const hore = () => { document.removeEventListener('pointermove', pohyb, true); MIMO.forEach(t => document.removeEventListener(t, hore, true)); c.classList.remove('taha'); const t = tah; tah = null; if (t.pohlo && t.kam != null && t.kam !== A.V().listy.findIndex(l => l.id === id)) A.akcie.presunList(id, t.kam); else if (t.pohlo) kresli(); else if (A.l().id !== id) A.prepni(id); };
    document.addEventListener('pointermove', pohyb, true); MIMO.forEach(t => document.addEventListener(t, hore, true));
  }
  function kresli() {
    if (tah || pise) return; prvok.classList.toggle('siroka', siroka); sirka.title = siroka ? 'zbaliť' : 'rozbaliť – názvy listov'; sirka.setAttribute('aria-label', sirka.title); const akt = A.l().id;
    vymen(cipy, A.V().listy.map((l, i) => h('button', {trieda: 'lp-cip' + (l.id === akt ? ' on' : ''), type: 'button', 'data-list': l.id, title: siroka ? null : menoListu(l), onpointerdown: ev => chyt(ev, l.id), ondblclick: () => premenuj(l.id), oncontextmenu: ev => { ev.preventDefault(); otvorPonuku(ev.currentTarget, l); }}, siroka ? [h('b', {}, l.oz || String(i + 1)), h('small', {}, l.n)] : String(i + 1))),
      h('button', {trieda: 'lp-cip lp-cip-plus', type: 'button', title: 'nový list – formát a pečiatku prevezme z tohto', 'data-list-novy': '', onclick: () => A.akcie.novyList()}, '+'));
  }
  A.naZmenu(kresli); kresli(); return {prvok, premenuj, siroka: () => siroka};
}
