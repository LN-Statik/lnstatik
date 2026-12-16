#!/bin/sh
# 16. 12. používateľ: rozpracovaná verzia ide na skúšobnú adresu app.lnstatik.sk/test (zelený štítok TEST); ostrá (vaznik/) až po overení.
# Pozor: TEST používa tie isté zákazky na serveri ako ostrá verzia.
cd "$(dirname "$0")/vaznik-src" && OUT=../test npm run build && cd .. && git add test vaznik-src && git commit -qm "${1:-TEST: rozpracovaná verzia}" && git -c push.negotiate=true push -q && echo "TEST nasadený: https://app.lnstatik.sk/test/"
