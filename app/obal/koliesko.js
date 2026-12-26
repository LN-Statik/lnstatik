// Koliesko rozmerov: hodnota pri bordovej ryske platí. Mení sa klikom na číslo, ťahaním do strán (myš, prst, pero), kolieskom myši a šípkami; klik na zvolené číslo dovolí napísať vlastné.
//   Keď sa zmestia všetky hodnoty, stoja na mieste a hýbe sa len ryska; inak ryska stojí a hodnoty idú pod ňou.
// Vlastník: tento súbor; zvonka koliesko({hodnoty, i, nazov, naHodnotu(i), naVlastnu(text) | null (iné číslo sa napísať nedá), vStrede? (zvolené číslo je vždy v strede – pod obrázkom)}) → {prvok, zmer() – po vložení do stránky a po zmene šírky, nastav(i) – hodnota sa zmenila inde}.
import {h} from '../spolocne/ui.js';

export function koliesko({hodnoty: H, i, nazov, naHodnotu, naVlastnu, vStrede = false}) {
  const znakov = Math.max(...H.map(t => t.length)), velke = znakov < 6 ? 19 : znakov < 10 ? 15.5 : 13, w = Math.max(42, Math.round(vStrede ? znakov * velke * 0.58 + 9 : znakov * 7.3 + 18)), cisla = H.map(t => { const e = h('span', {}, t); e.style.width = w + 'px'; return e; }), pruh = h('div', {}, cisla); let tah = null, pevne = false;
  const prvok = h('div', {trieda: 'kol', role: 'slider', tabindex: 0, 'aria-label': nazov, title: nazov[0].toUpperCase() + nazov.slice(1), 'aria-valuemin': 0, 'aria-valuemax': H.length - 1}, pruh), n = H.length, oznac = j => cisla.forEach((e, x) => e.classList.toggle('on', x === j));
  if (vStrede) prvok.style.setProperty('--velke', velke + 'px');
  function zobraz() { pevne = !vStrede && n * w <= prvok.clientWidth; prvok.classList.toggle('pevne', pevne); prvok.style.setProperty('--z', pevne ? (i - (n - 1) / 2) * w + 'px' : '0px'); pruh.style.transform = `translateX(${pevne ? -n * w / 2 : -(i + 0.5) * w}px)`; oznac(i); prvok.setAttribute('aria-valuenow', i); prvok.setAttribute('aria-valuetext', H[i]); }
  function daj(j) { i = Math.max(0, Math.min(n - 1, j)); naHodnotu(i); zobraz(); }
  function napis() { const v = h('input', {'aria-label': 'vlastný rozmer', autocomplete: 'off', maxlength: 12, value: H[i], onblur: () => v.remove(), onpointerdown: ev => ev.stopPropagation(), onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter' && v.value.trim()) naVlastnu(v.value.trim()); else if (ev.key === 'Escape') v.blur(); }}), sirka = Math.max(72, w); v.style.width = sirka + 'px'; v.style.marginLeft = `calc(${-sirka / 2}px + var(--z))`; prvok.append(v); v.focus(); v.select(); }
  prvok.addEventListener('pointerdown', ev => { if (ev.button) return; prvok.setPointerCapture(ev.pointerId); prvok.classList.add('plyn'); tah = {x: ev.clientX, i, f: i, pohol: false}; });
  prvok.addEventListener('pointermove', ev => { if (!tah) return; const d = ev.clientX - tah.x; if (Math.abs(d) > 4) tah.pohol = true; if (!tah.pohol) return;
    if (pevne) { const j = Math.floor((ev.clientX - pruh.getBoundingClientRect().left) / w); if (j !== i) daj(j); tah.f = i; return; } prvok.classList.add('tah'); tah.f = Math.max(-0.3, Math.min(n - 0.7, tah.i - d / w)); pruh.style.transform = `translateX(${-(tah.f + 0.5) * w}px)`; oznac(Math.round(tah.f)); });
  const pusti = ev => { if (!tah) return; const t = tah; tah = null; prvok.classList.remove('tah'); if (t.pohol) return daj(Math.round(t.f)); if (ev.type === 'pointercancel') return; const j = Math.floor((ev.clientX - pruh.getBoundingClientRect().left) / w); if (j === i) { if (naVlastnu) napis(); } else if (j >= 0 && j < n) daj(j); };
  prvok.addEventListener('pointerup', pusti); prvok.addEventListener('pointercancel', pusti);
  prvok.addEventListener('wheel', ev => { ev.preventDefault(); prvok.classList.add('plyn'); daj(i + Math.sign(ev.deltaY || ev.deltaX)); }, {passive: false});
  prvok.addEventListener('keydown', ev => { const d = {ArrowLeft: -1, ArrowRight: 1}[ev.key]; if (d) { ev.preventDefault(); daj(i + d); } });
  return {prvok, nastav(j) { if (j === i || tah) return; prvok.classList.add('plyn'); i = j; zobraz(); }, zmer() { prvok.classList.add('tah'); prvok.classList.remove('plyn'); zobraz(); void prvok.offsetWidth; prvok.classList.remove('tah'); }};
}
