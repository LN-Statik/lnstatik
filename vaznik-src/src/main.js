// ================================================================== LNS Väzník v Tectume – vstup
// Otvára sa zo zákazky (Projekty → karta zákazky, Sklad → výpis) ako vaznik/index.html?zk=25ZK046.
// Zdrojový kód je v repozitári (vaznik-src/), build: npm run build → vaznik/app.js
import './vaznik.css';
import {officeLoad} from './rozhranie/zadanie.js';
import {vzkOpen, vzkLoad} from './vaznik/vaznik.js';

const pg = document.getElementById('pg');
const st = document.getElementById('vzst');
window.addEventListener('lnsvz-status', e => { if (!st) return; st.textContent = e.detail.t; st.className = e.detail.bad ? 'bad' : (e.detail.t === 'Uložené' ? 'ok' : ''); });
(async () => {
  await officeLoad();
  vzkOpen(pg);
  const zk = new URLSearchParams(location.search).get('zk');
  if (zk) vzkLoad(zk);
})();
