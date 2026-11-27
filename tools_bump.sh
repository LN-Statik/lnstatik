#!/bin/sh
# pripne verziu modulu výpočtov do index.html (prehliadač inak drží starý súbor až 10 min)
h=$(md5sum src/xlcalc.js | cut -c1-8)
sed -i -E "s#src/xlcalc\.js(\?v=[0-9a-f]+)?\"#src/xlcalc.js?v=$h\"#" index.html
grep -o 'src/xlcalc.js?v=[0-9a-f]*' index.html
