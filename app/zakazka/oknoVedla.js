// Okno otvorené tlačidlom (vzorkovník čiar a šráf, látky, skladby): vľavo od panela, v ktorom tlačidlo je, inak pod tlačidlom. Zatvorí ho výber, klik mimo alebo Esc.
// Vlastník: tento súbor; zvonka oknoVedla(tlačidlo, trieda, obsah(zavri) → [prvky]) – klik na tlačidlo okno otvorí a zatvorí.
import {h} from '../spolocne/ui.js';

const OKRAJ = 8;      // px: od panela a od kraja obrazovky
export function oknoVedla(tl, trieda, obsah) {
  let okno = null; const zavri = () => { if (!okno) return; okno.remove(); okno = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); };
  const mimo = ev => { if (!okno.contains(ev.target) && !tl.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
  tl.addEventListener('click', () => {
    if (okno) return zavri(); const panel = tl.closest('.rp'), kon = panel ? panel.parentNode : tl.closest('.sp'); okno = h('div', {trieda: 'rp-zoz-plav ' + trieda}, ...obsah(zavri)); kon.append(okno);
    const K = kon.getBoundingClientRect(), r = tl.getBoundingClientRect(), v = okno.offsetHeight, w = okno.offsetWidth, medze = (x, max) => Math.round(Math.max(OKRAJ, Math.min(x, max - OKRAJ)));
    okno.style.left = medze(panel ? panel.getBoundingClientRect().left - K.left - w - OKRAJ : r.left - K.left, K.width - w) + 'px'; okno.style.top = medze(panel ? r.top - K.top - OKRAJ : r.bottom - K.top + 4, K.height - v) + 'px';
    document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  });
}
