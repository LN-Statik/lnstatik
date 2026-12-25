// Nové prostredie od nuly (25. 12. používateľ: „daj mi úplne čisté tmavé prostredie pre 3D modelový priestor.. a postupne ti budem hovoriť, čo kam dáme“).
//   app.lnstatik.sk/test, bez prihlásenia: nesiaha na jadro prihlásenia, server ani projekty (stráži tools/kontrola.mjs). Pridáva sa sem len to, čo povie.
//   Je to tá istá scéna ako v appke (zakazka/scena.js) – myšou sa ovláda rovnako, navyše aj prstami a perom na tablete (zakazka/prsty.js). Vlastná je zem, farby osí a ľavý pás.
import {scena} from '../zakazka/scena.js';
import {zem} from './zem.js';
import {pas} from './pas.js';

const PAMAT = 'lns_vzhlad', plocha = document.getElementById('priestor'), NAKLON = 0.38, OSI = [0xE0405C, 0x3DB86C, 0x3D8FEE].map(color => ({color, px: 2, toneMapped: false}));      // rad: nižší pohľad pri otvorení, aby bolo vidno, ako sa zem stráca do diaľky
try { const Z = zem(), S = scena(plocha, {zem: Z.objekt, naklon: NAKLON, dotyk: true, osi: OSI}); S.naDvojklikKolieska(() => S.domov(null)); 
  let vzhlad = 'tmavy'; try { if (sessionStorage.getItem(PAMAT) === 'svetly') vzhlad = 'svetly'; } catch (e) { /* pamäť prehliadača je vypnutá */ }
  const nastav = k => { vzhlad = k; document.documentElement.dataset.vzhlad = k; Z.vzhlad(k); S.kresli(); }; nastav(vzhlad);
  document.body.append(pas({naSiet: on => { Z.siet(on); S.kresli(); }, naVzhlad() { nastav(vzhlad === 'tmavy' ? 'svetly' : 'tmavy'); try { sessionStorage.setItem(PAMAT, vzhlad); } catch (e) { /* nezapamätá sa */ } }})); }
catch (e) { const p = document.createElement('p'); p.textContent = 'Tento počítač nevie zobraziť 3D plochu. Skús zapnúť hardvérové zrýchlenie v nastaveniach prehliadača.'; plocha.append(p); throw e; }
document.addEventListener('gesturestart', ev => ev.preventDefault());      // tablet: dva prsty hýbu priestorom, nezväčšujú stránku
