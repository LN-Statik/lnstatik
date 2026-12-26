// Okno otvorené tlačidlom (vzorkovník čiar a šráf, látky, skladby): vedľa panela, v ktorom tlačidlo je, inak pod tlačidlom. Zatvorí ho výber, klik mimo alebo Esc.
// Vlastník: tento súbor; zvonka oknoVedla(tlačidlo, trieda, obsah(zavri) → [prvky]) – klik na tlačidlo okno otvorí a zatvorí.
import {h} from '../spolocne/ui.js';

const OKRAJ = 8;      // px: od panela a od kraja obrazovky
export function oknoVedla(tl, trieda, obsah) {
  let okno = null; const zavri = () => { if (!okno) return; okno.remove(); okno = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); };
  const mimo = ev => { if (!okno.contains(ev.target) && !tl.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
  tl.addEventListener('click', () => {
    if (okno) return zavri(); const panel = tl.closest('.panel'), kon = tl.closest(panel ? '.zp' : '.sp'); okno = h('div', {trieda: 'rp-zoz-plav ' + trieda}, ...obsah(zavri)); kon.append(okno);
    const K = kon.getBoundingClientRect(), r = tl.getBoundingClientRect(), P = panel && panel.getBoundingClientRect(), medze = (x, od, po) => Math.round(Math.max(od, Math.min(x, po))) + 'px', w = okno.offsetWidth, v = okno.offsetHeight, najviac = parseFloat(getComputedStyle(okno).maxHeight);      // vedľa panela má okno miesto ako najvyšší panel, aby nezakrylo lišty dole
    const vlavo = P && P.left - K.left - w - OKRAJ;      // panel reportu je pri ľavom kraji, tam ide okno vpravo od neho
    okno.style.left = medze(!P ? r.left - K.left : vlavo >= OKRAJ ? vlavo : P.right - K.left + OKRAJ, OKRAJ, K.width - w - OKRAJ); okno.style.top = P ? medze(r.top - K.top - OKRAJ, P.top - K.top, P.top - K.top + najviac - v) : medze(r.bottom - K.top + 4, OKRAJ, K.height - v - OKRAJ);
    document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  });
}
