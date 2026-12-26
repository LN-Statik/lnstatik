// Riadky výmeny v pravom paneli komína a strešného okna: tlačidlo, keď cez otvor ide krokva, potom prierez a zdvojenie krajných krokiev. Model: app/model/vymena.js.
// Vlastník: tento súbor; zvonka riadkyVymeny(c, P (vybraté prvky), prekaza (cez otvor ide krokva)) → riadky.
import {typKrovu} from '../model/krov.js';
import {cast, dvojica, prepinac, spolocne, tlacidlo, dole} from '../zakazka/polia.js';

export function riadkyVymeny(c, P, prekaza) {
  const zmen = fn => c.S.zmen(M => P.forEach(p => fn(M.prvky.find(q => q.id === p.id)))), maju = P.filter(p => p.vym), K = typKrovu(c.m.typy), sp = k => spolocne(maju, p => p.vym[k]), daj = k => v => zmen(p => { if (!p.vym) return; if (v) p.vym[k] = v; else delete p.vym[k]; });
  if (!maju.length) return prekaza ? [dole(tlacidlo('Vložiť výmenu', 'data-vymena', () => zmen(p => { p.vym = {}; })))] : [];
  return [cast('Výmena', {zap: maju.length === P.length ? true : null, zmen: z => zmen(p => { if (z) p.vym = p.vym || {}; else delete p.vym; })}),
    dvojica('Šírka × výška', [['šírka výmeny', sp('s'), daj('s'), {prazdne: true, placeholder: String(K.ks)}], ['výška výmeny', sp('v'), daj('v'), {prazdne: true, placeholder: String(K.kv)}]]), prepinac('Zdvojiť krokvy', maju.every(p => p.vym.zos), daj('zos'))];
}
