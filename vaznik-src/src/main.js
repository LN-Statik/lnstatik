// ================================================================== LNS Väzník v Tectume – vstup
// Otvára sa zo zákazky (Projekty → karta zákazky, Sklad → výpis) ako vaznik/index.html?zk=25ZK046.
// Zdrojový kód je v repozitári (vaznik-src/), build: npm run build → vaznik/app.js
import './vaznik.css';
import './dark.css';
import './ws.css';
// tmavý vzhľad podľa režimu Tectumu (otvára sa v okne appky)
try { const pd = parent && parent !== window && parent.document.documentElement; if (!pd || pd.classList.contains('dark') || (localStorage.getItem('lns_theme') || 'dark') === 'dark') document.documentElement.classList.add('dk'); } catch (e) { document.documentElement.classList.add('dk'); }
import {officeLoad, skladLoad} from './rozhranie/zadanie.js';
import {vzkOpen, vzkLoad} from './vaznik/vaznik.js';

const pg = document.getElementById('pg');
const st = document.getElementById('vzst');
window.addEventListener('lnsvz-status', e => { if (!st) return; st.textContent = e.detail.t; st.className = e.detail.bad ? 'bad' : (e.detail.t === 'Uložené' ? 'ok' : ''); });
(async () => {
  await Promise.all([officeLoad(), skladLoad()]);
  vzkOpen(pg);
  const zk = new URLSearchParams(location.search).get('zk');
  if (zk) vzkLoad(zk);
})();
