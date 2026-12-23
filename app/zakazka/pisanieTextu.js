// Písanie textu priamo na ploche (22. 12. používateľ): políčko je presne na mieste textu a rovnako veľké – nový text po bodoch, hotový dvojklikom.
//   Enter alebo klik do plochy = hotovo, Esc = zahodiť.
// Vlastník: tento súbor; zvonka pisanieTextu({SC, plocha, prvok(text) → prvok kresby, vyska(prvok) → mm, naZmenu(text), hotovo(text), zahod()}) → {otvor(text), otvorene(), text(), potvrd(), zavri(), umiestni() (po posunutí obrazu)}.
import * as THREE from '../vendor/three.module.min.js';
import {h} from '../spolocne/ui.js';
import {tvar} from '../model/kresbaTvary.js';
import {sirkaPisma} from '../spolocne/pismo.js';

const M = 0.001, NAJMENEJ = 13, RIADOK = 1.3;      // px: menšie písmo sa nedá čítať; výška políčka k písmu
export function pisanieTextu({SC, plocha, prvok, vyska, naZmenu, hotovo, zahod}) {
  let pole = null;
  const T = {
    otvorene: () => !!pole, text: () => pole ? pole.value : '', potvrd: () => hotovo(pole.value.trim()),
    otvor(hodnota) {
      pole = h('input', {trieda: 'zp-text', placeholder: 'text', 'aria-label': 'text', maxlength: 200, value: hodnota}); pole.addEventListener('input', zmena);
      pole.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); T.potvrd(); } else if (ev.key === 'Escape') { ev.preventDefault(); zahod(); } });
      plocha.append(pole); pole.focus(); pole.select(); zmena();
    },
    zavri() { if (pole) { pole.remove(); pole = null; } },
    umiestni() {
      if (!pole) return; const p = prvok(pole.value || ' '), {p: A, u, vp} = tvar(p).texty[0], z = vyska(p), bod = (x, y) => SC.naObrazovku(new THREE.Vector3((A[0] + x * Math.cos(u) - y * Math.sin(u)) * M, (A[1] + x * Math.sin(u) + y * Math.cos(u)) * M, z * M));
      const a = bod(0, 0), b = bod(0, vp), c = bod(vp, 0), px = Math.max(NAJMENEJ, Math.hypot(b[0] - a[0], b[1] - a[1])), v = px * RIADOK;
      Object.assign(pole.style, {fontSize: px + 'px', height: v + 'px', width: Math.max(px * 2, sirkaPisma(pole.value, px) + px * 0.3) + 'px', left: a[0] + 'px', top: (a[1] - v + px * 0.15) + 'px', transform: `rotate(${Math.atan2(c[1] - a[1], c[0] - a[0])}rad)`});
    },
  };
  const zmena = () => { naZmenu(pole.value); T.umiestni(); };
  return T;
}
