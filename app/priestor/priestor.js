// Nové prostredie od nuly (25. 12. používateľ: „daj mi úplne čisté tmavé prostredie pre 3D modelový priestor.. a postupne ti budem hovoriť, čo kam dáme“).
//   app.lnstatik.sk/test, bez prihlásenia: nesiaha na jadro prihlásenia, server ani projekty (stráži tools/kontrola.mjs). Pridáva sa sem len to, čo povie.
//   Pohľad sa ovláda presne ako v appke – je to tá istá scéna (zakazka/scena.js), len s vlastnou zemou.
import {scena} from '../zakazka/scena.js';
import {zem} from './zem.js';

const plocha = document.getElementById('priestor'), NAKLON = 0.38;      // rad: nižší pohľad pri otvorení, aby bolo vidno, ako sa zem stráca do diaľky
try { const S = scena(plocha, {zem: zem(), naklon: NAKLON}); S.naDvojklikKolieska(() => S.domov(null)); }
catch (e) { const p = document.createElement('p'); p.textContent = 'Tento počítač nevie zobraziť 3D plochu. Skús zapnúť hardvérové zrýchlenie v nastaveniach prehliadača.'; plocha.append(p); throw e; }
