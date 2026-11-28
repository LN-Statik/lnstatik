# LNS Väzník – modul Tectumu

Zdrojový kód programu LNS Väzník (väzníkové strechy MiTek Pamir → 3D, kladenie spojovacích prostriedkov, výpis do Skladu).
Pôvodne súčasť LNS Model; od 28. 11. 2026 žije tu v repozitári Tectumu, aby sa už nikdy nestratil.

- `src/vaznik/` – karta Väzník (načítanie zákazky, 3D, pôdorys, väzník, výpis spojov, kontrola), knižnica spojov
- `src/apps/vazniky/` – čítanie Pamiru (.pmr), geometria prútov a dosiek
- `src/tectum/`, `src/rozhranie/zadanie.js` – napojenie na server Tectumu (prihlásenie, databáza spojov firmy)
- `src/main.js` – vstup; otvára sa ako `vaznik/index.html?zk=25ZK046`

Build: `npm install` a `npm run build` → hotové súbory v `../vaznik/` (tie sa nasadzujú).

Ochrana údajov spojov (server `/api/vaz`): každé uloženie nesie verziu, predchádzajúca verzia ide do histórie
(posledných 60 na zákazku, `op: sp_hist`), uloženie nad cudzou zmenou sa odmietne, prázdny zoznam neprepíše uložené spoje,
neuložené zmeny sa držia v prehliadači a ukladanie sa opakuje.
