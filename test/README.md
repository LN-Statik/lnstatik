# Stará appka (zmrazená) – app.lnstatik.sk/test

21. 12. 2026 používateľ: „spusti mi aj starú appku na app.lnstatik.sk/test, ale za žiadnych okolností to nemiešaj s týmto novým“.

- Je to presná kópia hotovej starej appky z vetvy `stara-appka` (bez úprav). Používa starý server (lnstatik-api).
- S novou appkou nezdieľa žiadny súbor ani kód. Nová appka sem neodkazuje a táto do novej tiež nie (stráži `node tools/kontrola.mjs`).
- Nemeniť. Ak treba novšiu kópiu: `rm -rf test/{index.html,sw.js,manifest.webmanifest,icons,vendor,vaznik} && git archive stara-appka index.html sw.js manifest.webmanifest icons vendor vaznik | tar -x -C test`.
