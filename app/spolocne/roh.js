// Spoločné časti hornej lišty (rám výberu zákaziek aj lišta zákazky) – jeden vlastník, aby boli všade rovnaké:
//   logoMenu – logo LN, po kliknutí menu „Odhlásiť sa“ (zavrie sa klikom mimo)
//   roh      – pravý roh: obnoviť (načíta najnovšiu verziu appky) · celá obrazovka · koliesko s ohlásením (len správca)
import {h, s, logo, ikona} from './ui.js';

const ik = (vb, w, d) => s('svg', {viewBox: vb, width: w, height: w, class: 'ik', 'aria-hidden': 'true'}, s('path', {d}));

export function logoMenu({naOdhlasenie}) {
  const menu = h('div', {trieda: 'zl-menu', hidden: true}, h('button', {type: 'button', onclick: () => { menu.hidden = true; naOdhlasenie(); }}, 'Odhlásiť sa'));
  const prvok = h('div', {trieda: 'zl-lg'}, h('button', {trieda: 'zl-logo', type: 'button', title: 'menu', 'aria-label': 'menu', onclick: () => { menu.hidden = !menu.hidden; }}, logo(13)), menu);
  const mimo = ev => { if (!menu.hidden && !prvok.contains(ev.target)) menu.hidden = true; };
  document.addEventListener('pointerdown', mimo, true);
  return {prvok, zrus() { document.removeEventListener('pointerdown', mimo, true); }};
}

export function tlacidlo(ikon, title, akcia) { return h('button', {trieda: 'zl-ib', type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null}, ikon); }

export function roh({spravca, pred = []}) {
  const znacka = h('span', {trieda: 'zl-znacka', hidden: true});
  const cela = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); };
  const kol = spravca ? h('a', {trieda: 'zl-ib', href: '#/nastavenia', title: 'nastavenia', 'aria-label': 'nastavenia'}, ikona('koliesko', 17), znacka) : null;
  const prvok = h('div', {trieda: 'zl-vpravo'}, ...pred, pred.length ? h('i', {trieda: 'zl-isep'}) : null,
    tlacidlo(ik('0 0 24 24', 17, 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7'), 'obnoviť – načítať najnovšiu verziu appky', () => location.reload()),
    tlacidlo(ik('0 0 20 20', 16, 'M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5'), 'celá obrazovka (znova = späť)', cela), kol);
  return {
    prvok,
    ohlasenie(n) { znacka.hidden = !n; znacka.textContent = n > 9 ? '9+' : String(n || ''); },      // počet zariadení, ktoré čakajú na schválenie
    koliesko(on, spat) { if (!kol) return; kol.classList.toggle('on', !!on); kol.setAttribute('href', on ? spat : '#/nastavenia'); kol.title = on ? 'zavrieť nastavenia' : 'nastavenia'; },      // v nastaveniach koliesko vráti späť
  };
}
