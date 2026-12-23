// Uzavretá plocha pod kurzorom v pôdoryse – šrafa jedným klikom dovnútra: ohraničujú ju steny, stĺpy, komín a čiary kresby aktívneho podlažia. Strešné roviny až vtedy, keď ju bez nich nič neuzavrie (strecha je nad miestnosťami).
// Vlastník: tento súbor; zvonka oblastKurzora({S, Z, m3}) → pod(bod) → {body, diery} | null. Čiary sa zoberú raz po zmene modelu alebo zobrazenia.
import {oblasti, hranicePodorysu} from '../model/oblast.js';
import {podorys} from '../model/dreva.js';
import {plochyStrechy} from '../model/strecha.js';
import {hranyRovin} from '../model/hranyStrechy.js';
import {PRVKY} from '../model/prvky.js';

export function oblastKurzora({S, Z, m3}) {
  let bez = null, so = null; const zabudni = () => { bez = so = null; }; S.naZmenu(zabudni); Z.naZmenu(zabudni);
  function hranice() {
    const m = S.p.model, pd = Z.podlazie(), P = m.prvky.filter(p => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]) === pd), viditelny = (p, d) => Z.viditelny(p, d), T = new Set(P.filter(p => (PRVKY.get(p.typ) || {}).hranica && viditelny(p, p.typ)).map(p => p.id));
    return {P, viditelny, telesa: T.size ? m3.krov().filter(x => T.has(x.p.id)).map(podorys) : []};
  }
  return bod => {
    if (!bez) { const {P, viditelny, telesa} = hranice(); bez = oblasti(hranicePodorysu(P, {viditelny, telesa})); so = null; } const O = bez.najdi(bod); if (O) return O;
    if (!so) { const {P, viditelny, telesa} = hranice(), strechy = P.filter(p => p.typ === 'strecha' && viditelny(p, 'strecha')); so = oblasti([...hranicePodorysu(P, {viditelny, telesa}), ...strechy.flatMap(r => hranyRovin(plochyStrechy(r, 0).plochy || []).map(([a, b]) => [a, b]))]); } return so.najdi(bod);
  };
}
