// Výberové okno na ploche (2D aj 3D): zľava doprava = len prvky celé vnútri (modré), sprava doľava = aj tie, ktorých sa dotkne (zelené, prerušované).
// Vlastník: tento súbor; zvonka vyberoveOkno({SC, plocha, moze() → či sa teraz vyberá, vyber([x0, y0, x1, y1], dotyk, ev)}) → {zrus()}.
import {h} from '../spolocne/ui.js';

export function vyberoveOkno({SC, plocha, moze, vyber}) {
  const okno = h('div', {trieda: 'zp-okno', hidden: true}); plocha.append(okno);
  SC.naOkno((st, [x0, y0, x1, y1], ev) => {
    if (!moze()) return; const R = [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)], dotyk = x1 < x0;
    if (st === 'pohyb') { Object.assign(okno.style, {left: R[0] + 'px', top: R[1] + 'px', width: (R[2] - R[0]) + 'px', height: (R[3] - R[1]) + 'px'}); okno.classList.toggle('dotyk', dotyk); okno.hidden = false; return; }
    okno.hidden = true; if (st === 'koniec') vyber(R, dotyk, ev);
  });
  return {zrus() { okno.remove(); }};
}
