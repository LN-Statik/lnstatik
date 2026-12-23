// Písanie textu priamo na ploche (22. 12. používateľ): políčko je presne na mieste textu a rovnako veľké – nový text po bodoch, hotový dvojklikom.
//   Enter alebo klik do plochy = hotovo, Shift + Enter = ďalší riadok, Esc = zahodiť (spolocne/pisanka.js).
// Vlastník: tento súbor; zvonka pisanieTextu({SC, plocha, prvok(text) → prvok kresby, vyska(prvok) → mm, naZmenu(text), hotovo(text), zahod()}) → {otvor(text), otvorene(), text(), potvrd(), zavri(), umiestni() (po posunutí obrazu)}.
import * as THREE from '../vendor/three.module.min.js';
import {tvar, sirkaTextu} from '../model/kresbaTvary.js';
import {pisanka} from '../spolocne/pisanka.js';

const M = 0.001, NAJMENEJ = 13;      // px: menšie písmo sa nedá čítať
export function pisanieTextu({SC, plocha, prvok, vyska, naZmenu, hotovo, zahod}) {
  let pole = null; const zmena = t => { naZmenu(t); T.umiestni(); };
  const T = {
    otvorene: () => !!pole, text: () => pole ? pole.prvok.value : '', potvrd: () => hotovo(pole.text()),
    otvor(hodnota) { pole = pisanka({trieda: 'zp-text', hodnota, napoveda: 'text', zmena, hotovo, zahod}); plocha.append(pole.prvok); pole.prvok.focus(); pole.prvok.select(); zmena(hodnota); },
    zavri() { if (pole) { const e = pole.prvok; pole = null; e.remove(); } },
    umiestni() {
      if (!pole) return; const t = pole.prvok.value, p = prvok(t || ' '), {p: A, u, vp} = tvar(p).texty[0], z = vyska(p), bod = (x, y) => SC.naObrazovku(new THREE.Vector3((A[0] + x * Math.cos(u) - y * Math.sin(u)) * M, (A[1] + x * Math.sin(u) + y * Math.cos(u)) * M, z * M));
      const a = bod(0, 0), b = bod(0, vp), c = bod(vp, 0), px = Math.max(NAJMENEJ, Math.hypot(b[0] - a[0], b[1] - a[1])); pole.poloz({x: a[0], y: a[1], px, sirka: Math.max(px * 2, sirkaTextu(t, px) + px * 0.6), uhol: Math.atan2(c[1] - a[1], c[0] - a[0])});
    },
  };
  return T;
}
