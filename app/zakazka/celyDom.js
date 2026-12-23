// Celý dom jedným klikom: kurzor vnútri uzavretých stien aktívneho podlažia → vonkajší líc stien (obrys strechy alebo stropu). Kde už taký prvok je, nič neponúka.
// Vlastník: tento súbor; zvonka celyDom({S, Z}) → pod(bod, typ prvku) → [[x, y]…] | null. Obrysy sa počítajú raz po zmene modelu alebo zobrazenia.
import {obrysyDomu, domPod} from '../model/obrysDomu.js';

export function celyDom({S, Z}) {
  let domy = null; S.naZmenu(() => { domy = null; }); Z.naZmenu(() => { domy = null; });
  return (bod, typ) => { const m = S.p.model, pd = Z.podlazie(), P = m.prvky.filter(p => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]) === pd); if (P.some(p => p.typ === typ && domPod([p.body], bod))) return null;
    if (!domy) domy = obrysyDomu(P.filter(p => p.typ === 'stena' && Z.viditelny(p, 'stena'))); return domPod(domy, bod); };
}
