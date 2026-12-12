#!/bin/sh
# 12. 12. 2026: Tectum je v archíve – ostal len Väzník (verzie súborov rieši jeho build). Zmení sa verzia service workera, aby sa prehliadač pozrel po novej verzii.
sed -i -E "s#const C='lns-[^']*'#const C='lns-$(date +%s)'#" sw.js
