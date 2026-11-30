#!/bin/bash
# spustí lokálne: statický web 8788, API (wrangler) 8787, mock zákaziek 8790. Servery medzi ťahmi zomierajú – spúšťaj pred každým testom.
H=$(cd "$(dirname "$0")" && pwd); R=$(cd "$H/../.." && pwd)
cd "$R"
curl -s -o /dev/null localhost:8788/index.html || (setsid nohup python3 -m http.server 8788 >/tmp/hs.log 2>&1 &)
curl -s -o /dev/null localhost:8787/api/health || (cd server && setsid nohup npx wrangler dev --local --port 8787 >/tmp/wd.log 2>&1 &)
curl -s -o /dev/null localhost:8790/api/health || (setsid nohup node "$H/mock.mjs" >/tmp/mock.log 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null localhost:8787/api/health && break; sleep 1; done
cd server && npx wrangler d1 execute lnstatik --local --command "DELETE FROM rate" >/dev/null 2>&1
