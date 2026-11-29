#!/bin/sh
# pripne verzie modulov do index.html (prehliadač inak drží starý súbor až 10 min)
for m in xlcalc projekty ui server konta i18n home knowhow chat vyroba cenova panel viewas install sklad sklad3d season flat tim kons; do
  h=$(md5sum src/$m.js | cut -c1-8)
  sed -i -E "s#src/$m\.js(\?v=[0-9a-f]+)?\"#src/$m.js?v=$h\"#" index.html
done
sed -i -E "s#const C='lns-[^']*'#const C='lns-$(date +%s)'#" sw.js
grep -o 'src/[a-z]*\.js?v=[0-9a-f]*' index.html
