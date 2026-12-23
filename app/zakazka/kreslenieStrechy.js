// Strecha pri kreslení: z uzavretého obrysu vznikne návrh, pás pri kurzore pýta sklon, presah a odkvap a plocha ukazuje strechu tak, ako bude; Enter alebo klik do plochy ju uloží.
// Vlastník: tento súbor; zvonka kreslenieStrechy({S, Z, plocha, moznosti() → nastavenie strechy, nastav(kľúč, hodnota), hotovo(), zahod(), hlas(text)}) → {otvor(body, udalosť myši | null) → či je obrys v poriadku, otvorene(), prvok(), obnov(), uloz(), zavri()}.
import {noveId} from '../projekt/model.js';
import {obrysStrechy, uprat, plochyStrechy} from '../model/strecha.js';
import {novaStrecha, vyskaOdkvapu, nazovOdkvapu} from '../model/odkvap.js';
import {pasStrechy} from './pasStrechy.js';

export function kreslenieStrechy({S, Z, plocha, moznosti, nastav, hotovo, zahod, hlas}) {
  let pas = null, body = [];
  const prvok = () => { const s = {id: noveId(S.p.model.prvky, 'r'), ...novaStrecha(S.p.model, moznosti(), {pd: Z.podlazie().id, hl: Z.hladina().id, body: obrysStrechy(body)})}; uprat(s); return s; };
  const R = {
    otvorene: () => !!pas, prvok, obnov: () => pas && pas.obnov(),
    otvor(B, ev) {
      body = B; const {chyba} = plochyStrechy(prvok(), 0); if (chyba) { hlas(chyba); return false; }
      const r = plocha.getBoundingClientRect(), miesto = ev ? [ev.clientX - r.left, ev.clientY - r.top] : [r.width / 2, r.height / 2];
      pas = pasStrechy(plocha, miesto, {hodnoty: () => ({u: moznosti().u, presah: moznosti().presah, vyska: vyskaOdkvapu(S.p.model, prvok()), nazov: nazovOdkvapu(moznosti())}), zmen: nastav, hotovo: () => R.uloz(), zahod}); return true;
    },
    uloz() { const s = prvok(); R.zavri(); S.zmen(m => { m.prvky.push(s); }); hotovo(); },
    zavri() { if (pas) { const x = pas; pas = null; x.zrus(); } },
  };
  return R;
}
