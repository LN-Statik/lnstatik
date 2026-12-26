// Skúšobná stránka app.lnstatik.sk/test (25. 12. používateľ: „daj mi úplne čisté tmavé prostredie pre 3D modelový priestor.. a postupne ti budem hovoriť, čo kam dáme“) – tu sa skúša rozloženie skôr, než ide do appky.
//   Bez prihlásenia: nesiaha na jadro prihlásenia, server ani projekty (stráži tools/kontrola.mjs). Scéna (zakazka/scena.js) aj všetko okolo nej (obal/) je to isté ako v appke, len sa tu nič nestavia: čo je zvolené, vie volba.js.
import {scena} from '../zakazka/scena.js';
import {h} from '../spolocne/ui.js';
import {obal} from '../obal/obal.js';
import {volba} from './volba.js';

const PAMAT = 'lns_vzhlad', plocha = document.getElementById('priestor');
try { const S = scena(plocha); S.naDvojklikKolieska(() => S.domov(null));
  let vzhlad = 'tmavy'; try { if (sessionStorage.getItem(PAMAT) === 'svetly') vzhlad = 'svetly'; } catch (e) { /* pamäť prehliadača je vypnutá */ }
  const nastav = k => { vzhlad = k; document.documentElement.dataset.vzhlad = k; S.vzhlad(k); }; nastav(vzhlad);
  const V = volba({naSiet: on => S.mriezka(on), naCele: () => S.domov(null), naVzhlad() { nastav(vzhlad === 'tmavy' ? 'svetly' : 'tmavy'); try { sessionStorage.setItem(PAMAT, vzhlad); } catch (e) { /* nezapamätá sa */ } }}), O = obal(V), report = h('div', {trieda: 'list', hidden: true});      // report je zatiaľ len prázdny list
  plocha.before(O.hore); plocha.append(report, ...O.okolo);
  let pohlad = V.pohlad; V.naZmenu(() => { report.hidden = V.pohlad !== 'vykres'; if (V.pohlad !== pohlad && V.pohlad !== 'vykres') S.pohlad(V.pohlad); pohlad = V.pohlad; });
  // klik do priestoru zavrie ľavý panel (otáčanie nie); Esc zatvára po jednom a nakoniec ukončí kreslenie
  let dole = null; const platno = plocha.querySelector('canvas'); platno.addEventListener('pointerdown', ev => { dole = [ev.clientX, ev.clientY]; }, true); platno.addEventListener('pointerup', ev => { if (dole && Math.hypot(ev.clientX - dole[0], ev.clientY - dole[1]) < 5) V.zavriVlavo(); dole = null; }, true);
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') V.spat(); }); }
catch (e) { const p = document.createElement('p'); p.textContent = 'Tento počítač nevie zobraziť 3D plochu. Skús zapnúť hardvérové zrýchlenie v nastaveniach prehliadača.'; plocha.append(p); throw e; }
document.addEventListener('gesturestart', ev => ev.preventDefault());      // tablet: dva prsty hýbu priestorom, nezväčšujú stránku
