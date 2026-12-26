// Nápoveda po ukázaní na tlačidlo (22. 12. používateľ: „krátky stručný návod… v štýle appky, nie v nejakej windowsáckej tabuľke… nie že raz sa ukáže a raz nie“).
//   Text je v title prvku: „Názov – krok; krok; krok“ (krok = riadok, klávesy sa vyznačia samy). Kým je myš na prvku, title sa odloží, aby sa neukázala aj tabuľka prehliadača.
//   Ukáže sa vždy po ONESK ms od príchodu na prvok, aj keď sa myš hýbe; z prvku na prvok hneď. Funguje aj na stlmených tlačidlách. Zmizne po odchode, stlačení, klávese a kolieskom.
// Vlastník: tento súbor; zvonka napoveda() – zapne raz pre celú appku (start.js).
import {h, vymen} from './ui.js';

const ONESK = 350, HNED = 500, MEDZERA = 10, OKRAJ = 8;      // ms do ukázania; ms, počas ktorých sa ďalšia ukáže hneď; px od prvku a od okraja okna
const KLAVESY = /(Enter|Esc|Tab|Shift|Ctrl|Delete|F8)/;
const sKlavesami = t => t.split(KLAVESY).map((x, i) => i % 2 ? h('kbd', {}, x) : x);
const titul = e => e.getAttribute('title') || '', dajTitul = (e, t) => e.setAttribute('title', t);      // aj na prvkoch kresby
const velke = t => t[0].toUpperCase() + t.slice(1);

// „Posunúť (V) – bod odkiaľ; bod kam“ → {nazov, klaves, kroky}
export function rozober(text) {
  const i = text.indexOf(' – '), [, nazov, klaves] = /^(.*?)(?: \((V|C|F8|Esc|Enter)\))?$/s.exec(i < 0 ? text : text.slice(0, i));
  return {nazov: velke(nazov.trim() || text), klaves: klaves || null, kroky: i < 0 ? [] : text.slice(i + 3).split(/;\s*/).filter(Boolean)};
}

export function napoveda() {
  const box = h('div', {trieda: 'nap', role: 'tooltip', hidden: true}); document.body.append(box);
  let prvok = null, text = '', casovac = 0, skryta = -1e9, x = 0, y = 0, ticho = null;      // ticho = prvok, na ktorý sa kliklo – znova až po odchode
  const sleduj = new MutationObserver(() => { if (!prvok) return; if (!prvok.isConnected) return naBod(); if (titul(prvok)) { prevezmi(); if (!box.hidden) ukaz(); } });      // panel sa prekreslil pod myšou alebo sa zmenil text
  function prevezmi() { text = titul(prvok); dajTitul(prvok, ''); sleduj.takeRecords(); }
  function pusti() { clearTimeout(casovac); sleduj.disconnect(); if (prvok && !titul(prvok)) dajTitul(prvok, text); prvok = null; if (!box.hidden) { box.hidden = true; skryta = performance.now(); } }
  function ukaz() {
    const {nazov, klaves, kroky} = rozober(text); vymen(box, h('b', {}, nazov, klaves ? h('kbd', {}, klaves) : null), ...kroky.map(k => h('span', {}, ...sKlavesami(k)))); box.hidden = false;
    const r = prvok.getBoundingClientRect(), W = box.offsetWidth, H = box.offsetHeight, lavy = r.left < 70 && r.width < 200, pravy = r.right > innerWidth - 70 && r.width < 60 && r.top > 60, hore = r.top > innerHeight / 2;      // ľavý a pravý okraj: vedľa, spodok okna: nad, inak pod
    const px = lavy ? r.right + MEDZERA : pravy ? r.left - W - MEDZERA : r.left + r.width / 2 - W / 2, py = lavy || pravy ? r.top + r.height / 2 - H / 2 : hore ? r.top - H - MEDZERA : r.bottom + MEDZERA;
    box.style.left = Math.round(Math.max(OKRAJ, Math.min(innerWidth - W - OKRAJ, px))) + 'px'; box.style.top = Math.round(Math.max(OKRAJ, Math.min(innerHeight - H - OKRAJ, py))) + 'px';
  }
  function naBod(drzi = false) {
    const pod = document.elementFromPoint(x, y), p = pod && (prvok && prvok.contains(pod) ? prvok : pod.closest('[title]:not([title=""])')); if (p === prvok && p && p.isConnected) return;
    pusti(); if (ticho && !(pod && ticho.contains(pod))) ticho = null; if (!p || drzi || p === ticho) return;
    prvok = p; prevezmi(); sleduj.observe(document.body, {childList: true, subtree: true}); sleduj.observe(p, {attributes: true, attributeFilter: ['title']});
    if (rozober(text).kroky.length === 0 && p.textContent.trim().toLowerCase() === text.trim().toLowerCase()) return;      // to isté je napísané na prvku
    if (performance.now() - skryta < HNED) ukaz(); else casovac = setTimeout(ukaz, ONESK);
  }
  const zavri = () => { ticho = prvok || ticho; pusti(); skryta = -1e9; };
  const po = {capture: true, passive: true};
  addEventListener('pointermove', ev => { if (ev.pointerType === 'touch') return; x = ev.clientX; y = ev.clientY; naBod(ev.buttons > 0); }, po);
  for (const t of ['pointerdown', 'keydown', 'wheel', 'blur']) addEventListener(t, zavri, po);
  document.documentElement.addEventListener('pointerleave', pusti, po);
}
