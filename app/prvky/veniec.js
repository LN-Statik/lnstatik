// Voľný veniec na obrazovke: bez steny, alebo odpojený od nej (23. 12. používateľ: „musím vedieť kresliť prvky aj ručne, ak by som mal veniec bez steny“). Kreslí ho nástroj Veniec (murivo.js), v rohoch a stykoch sa spája s ostatnými vencami.
// Vlastník: tento súbor; model: app/model/veniec.js. Zvonka ZVEN_UI, riadkyVolneho(h, daj, vrch?) (vrch = výška stien podlažia, keď ešte nie je zadaná).
import {stenaPodVencom, naviazVeniec} from '../model/murivo.js';
import {dvojica, pole, spolocne, dalsie, tlacidlo, dole} from '../zakazka/polia.js';
import {riadkyVystuze, hodnotyVenca} from '../zakazka/pravyMurivo.js';
import {vyberBetonu} from './material.js';
import {usecka, riadokDlzky} from './usecka.js';

export const riadkyVolneho = (o, daj, vrch = null) => [dole(dvojica('Šírka × výška', [['šírka venca', o.s, v => daj(q => { q.s = v; }), {min: 50, max: 2000}], ['výška venca', o.v, v => daj(q => { q.v = v; }), {min: 50, max: 2000}]]), 'miera'),
  dole(pole('Vrch nad podlahou', o.z, 'mm', v => daj(q => { q.z = v; }), {min: -2e4, max: 1e5, ...(vrch == null ? {} : {prazdne: true, placeholder: String(vrch)})})), vyberBetonu(o.c, v => daj(q => { q.c = v; })), ...dalsie('veniec', riadkyVystuze(o, daj))];
export const ZVEN_UI = {
  typ: 'zven', nazov: 'Veniec',
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), uprava = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f);
    return [...riadkyVolneho({...hodnotyVenca(sp), s: sp(p => p.s), z: sp(p => p.z)}, uprava), riadokDlzky(P, uprava),
      P.some(p => stenaPodVencom(c.m.prvky, p)) ? dole(tlacidlo('Naviazať na stenu', 'data-naviaz-veniec', () => { let N = []; c.S.zmen(M => { N = P.map(p => naviazVeniec(M, p.id)); }); c.K.vyber(P.map((p, i) => N[i] ? N[i] + ':ven' : p.id)); })) : null].filter(Boolean);
  },
  ...usecka((p, pd) => pd.z + p.z),
};
