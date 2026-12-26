// Podlažia vľavo hore, priamo na ploche a bez podkladu (26. 12. 13:00 „Alternatíva 2“, podlažia D1): výťah – podlažia sú zastávky na jednej čiare zhora nadol ako v dome, bordový krúžok stojí na zvolenom a pri ňom je jeho výška.
//   Klik prejde na podlažie, koliesko myši na ďalšie, dvojklik otvorí jeho nastavenia vpravo. Keď je podlaží viac ako miesta, zastávky sa priblížia; keď ani to nestačí, čiara sa posúva tak, aby bolo zvolené vidno.
// Vlastník: tento súbor; zvonka podlazia(V) → prvok. V.podlazia() → {n (názov), L: [{k, n, z (text výšky), popis, on, tlm (skryté), klik, dvojklik, data?}…] zhora nadol} | null.
import {h, vymen} from '../spolocne/ui.js';
import {sleduj, tl} from './sleduj.js';

const KRAJ = 16, NAJMENEJ = 22, POKOJ = 90;      // px nad prvou a pod poslednou zastávkou, najmenší rozostup zastávok, ms medzi dvoma podlažiami pri točení kolieskom
export function podlazia(V) {
  const ciara = h('u', {trieda: 'vy-ciara'}), kruzok = h('u', {trieda: 'vy-kruzok'}), vytah = h('div', {trieda: 'vytah'}), prvok = h('div', {trieda: 'podlazia', role: 'group'}, vytah); let kluce = '', B = [], tocene = 0;
  function rozloz() {
    const q = V.podlazia(); if (!q || !q.L.length || !prvok.clientHeight) return; const n = q.L.length, i = q.L.findIndex(o => o.on), riadok = parseFloat(getComputedStyle(prvok).getPropertyValue('--riadok')) || 36, R = Math.max(Math.min(NAJMENEJ, riadok), Math.min(riadok, n > 1 ? Math.floor((prvok.clientHeight - 2 * KRAJ) / (n - 1)) : riadok)), y = j => KRAJ + j * R, vyska = y(n - 1) + KRAJ, posuva = vyska > prvok.clientHeight + 1;
    vytah.style.height = vyska + 'px'; ciara.style.height = y(n - 1) - KRAJ + 'px'; B.forEach((b, j) => { b.style.top = y(j) + 'px'; b.style.height = R + 'px'; b.style.marginTop = -R / 2 + 'px'; }); kruzok.hidden = i < 0; if (i >= 0) kruzok.style.top = y(i) + 'px';
    prvok.classList.toggle('posuva', posuva); if (posuva && i >= 0) prvok.scrollTo({top: y(i) - prvok.clientHeight / 2, behavior: 'smooth'});
  }
  const teraz = sleduj(V, () => V.podlazia(), q => {
    prvok.hidden = !q; if (!q) return; prvok.setAttribute('aria-label', q.n); const k = q.L.map(o => o.k).join();
    if (k !== kluce) { kluce = k; B = q.L.map((o, i) => { const b = tl({n: o.n, data: o.data}, () => teraz().L[i].klik(), null, h('span'), h('i')); b.addEventListener('dblclick', () => teraz().L[i].dvojklik()); return b; }); vymen(vytah, ciara, B, kruzok); }
    q.L.forEach((o, i) => { const b = B[i]; vymen(b.firstChild, o.n); vymen(b.lastChild, o.z); b.title = o.popis; b.classList.toggle('tlm', !!o.tlm); if (o.on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); rozloz();
  });
  vytah.addEventListener('wheel', ev => { ev.preventDefault(); if (ev.timeStamp - tocene < POKOJ) return; const {L} = teraz(), j = L.findIndex(o => o.on) + Math.sign(ev.deltaY); if (!L[j]) return; tocene = ev.timeStamp; L[j].klik(); }, {passive: false});
  new ResizeObserver(rozloz).observe(prvok); return prvok;
}
