// Ponuka na ploche: „aj na 23 rovnakých – Enter“, „12× D02 → D03 – Enter“… aj s tým, čo nesadne a prečo. Vždy na tom istom mieste nad dolnou lištou; Enter alebo klik ju potvrdí, Esc zahodí, hocičo iné (nástroj, výber, iná značka) tiež.
// Vlastník: tento súbor; zvonka ponukaSpojov({plocha, stav, kreslenie, spoje}) → {zrus()}. Čo sa ponúka a čo sa zapíše, vie app/spoje/stav.js.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaZnacky} from './ikona.js';

export function ponukaSpojov({plocha, stav: S, kreslenie: K, spoje: SP}) {
  const prvok = h('div', {trieda: 'spj-ponuka', role: 'status', hidden: true}); plocha.append(prvok); ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const platna = () => { const p = SP.ponuka(); return p && (!p.stala || K.aktivny() === 'vyber') ? p : null; };      // návrhy (A) sa potvrdzujú, len keď nie je v ruke značka ani iný nástroj
  function kresli() {
    const p = platna(), chyba = SP.chyba(); prvok.hidden = !p && !chyba; if (prvok.hidden) return; if (!p) return vymen(prvok, h('span', {}, chyba)); const zle = p.zle.reduce((a, x) => a + x[1], 0), d = p.kod && SP.detail(p.kod);
    vymen(prvok, d ? ikonaZnacky(d, 18) : null, h('span', {}, p.text), zle ? h('span', {trieda: 'spj-nesadne'}, p.n === 1 ? p.zle[0][0] : zle + (zle === 1 ? ' nesadne' : zle < 5 ? ' nesadnú' : ' nesadne') + ': ' + p.zle.slice(0, 2).map(x => x[0]).join(', ')) : null, h('button', {type: 'button', 'data-ponuka-enter': '', onclick: () => SP.potvrd()}, 'Enter'));
  }
  // zmena nástroja, výberu alebo značky v ruke = iná práca, výslovná ponuka zmizne
  const podpis = () => JSON.stringify([K.aktivny(), K.vybrane()]); let pri = podpis();
  K.naZmenu(() => { const p = podpis(), o = SP.ponuka(), ina = K.aktivny() === 'spoj' && o && !o.stala && o.kod !== K.moznosti.spoj.kod; if (p !== pri || ina) { pri = p; SP.zahod(); } kresli(); }); SP.naZmenu(kresli); const odhlas = S.plocha.naZmenu(kresli);
  const klaves = ev => { if (!K.naPlochu(ev) || ev.ctrlKey || ev.metaKey || ev.altKey) return; const ano = ev.key === 'Enter' ? platna() && SP.potvrd() : ev.key === 'Escape' ? (K.aktivny() === 'vyber' ? K.volny() && SP.zrus() : SP.zahod()) : false; if (ano) { ev.preventDefault(); ev.stopImmediatePropagation(); } };
  document.addEventListener('keydown', klaves, true); kresli();
  return {zrus() { document.removeEventListener('keydown', klaves, true); odhlas(); prvok.remove(); }};
}
