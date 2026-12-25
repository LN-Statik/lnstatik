// Nové prostredie od nuly (25. 12. používateľ: „daj mi úplne čisté tmavé prostredie pre 3D modelový priestor.. a postupne ti budem hovoriť, čo kam dáme“, 19:47 „a potom to zatiaľ nasaď na test“).
//   app.lnstatik.sk/test, bez prihlásenia: nesiaha na jadro prihlásenia, server ani projekty (stráži tools/kontrola.mjs). Pridáva sa sem len to, čo povie.
//   Je to tá istá scéna ako v appke (zakazka/scena.js) – myšou sa ovláda rovnako, navyše aj prstami a perom na tablete (zakazka/prsty.js). Rozloženie okolo nej je podľa návrhu: hore lišta, vľavo pod znakom podlažia, dole kruh, vedľa neho dole 2D kreslenie a nad ním lišta nástroja, vpravo okraj. Čo je zvolené, vie len volba.js.
import {scena} from '../zakazka/scena.js';
import {h} from '../spolocne/ui.js';
import {zem} from './zem.js';
import {volba} from './volba.js';
import {horna} from './horna.js';
import {kruh} from './kruh.js';
import {podlazia} from './podlazia.js';
import {lista} from './lista.js';
import {kresba} from './kresba.js';
import {panely} from './panely.js';
import {pohlady} from './pohlady.js';

const PAMAT = 'lns_vzhlad', plocha = document.getElementById('priestor'), NAKLON = 0.38;      // rad: nižší pohľad pri otvorení, aby bolo vidno, ako sa zem stráca do diaľky
try { const Z = zem(), S = scena(plocha, {zem: Z.objekt, naklon: NAKLON, dotyk: true, osi: []}), V = volba(), [koleso, stlpec] = kruh(V); S.naDvojklikKolieska(() => S.domov(null));
  let vzhlad = 'tmavy'; try { if (sessionStorage.getItem(PAMAT) === 'svetly') vzhlad = 'svetly'; } catch (e) { /* pamäť prehliadača je vypnutá */ }
  const nastav = k => { vzhlad = k; document.documentElement.dataset.vzhlad = k; Z.vzhlad(k); S.kresli(); }; nastav(vzhlad);
  const report = h('div', {trieda: 'list', hidden: true});      // report je zatiaľ len prázdny list
  document.body.append(report, horna(V, {naSiet: on => { Z.siet(on); S.kresli(); }, naVzhlad() { nastav(vzhlad === 'tmavy' ? 'svetly' : 'tmavy'); try { sessionStorage.setItem(PAMAT, vzhlad); } catch (e) { /* nezapamätá sa */ } }}), koleso, h('div', {trieda: 'lavy'}, podlazia(V), stlpec), kresba(V), lista(V), ...panely(V, {naCele: () => S.domov(null)}), pohlady(V));
  let pohlad = V.pohlad; V.naZmenu(() => { report.hidden = V.pohlad !== 'vykres'; if (V.pohlad !== pohlad && V.pohlad !== 'vykres') S.pohlad(V.pohlad); pohlad = V.pohlad; });
  // klik do priestoru zavrie otvorený zoznam alebo ľavý panel (otáčanie nie); Esc zatvára po jednom a nakoniec ukončí kreslenie
  let dole = null; const zavri = () => { if (V.materialy) V.ukazMaterialy(false); else if (V.vlavo) V.panelVlavo(V.vlavo); else return false; return true; };
  plocha.addEventListener('pointerdown', ev => { dole = [ev.clientX, ev.clientY]; }, true); plocha.addEventListener('pointerup', ev => { if (dole && Math.hypot(ev.clientX - dole[0], ev.clientY - dole[1]) < 5) zavri(); dole = null; }, true);
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !zavri()) { if (V.nastroj) V.koniec(); else if (V.vpravo) V.panelVpravo(V.vpravo); } }); }
catch (e) { const p = document.createElement('p'); p.textContent = 'Tento počítač nevie zobraziť 3D plochu. Skús zapnúť hardvérové zrýchlenie v nastaveniach prehliadača.'; plocha.append(p); throw e; }
document.addEventListener('gesturestart', ev => ev.preventDefault());      // tablet: dva prsty hýbu priestorom, nezväčšujú stránku
