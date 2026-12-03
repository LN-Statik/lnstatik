// testovacia sada (node sada.mjs 25WW22 25ZK046 …): všetky zákazky v /tmp/vzdata – súhrn kontrol podkladov navzájom
import {loadJob} from './job.mjs';
const jobs=process.argv.slice(2);let tot=0,bad=0;
for(const z of jobs){try{const J=await loadJob(z);const C=J.R.zdr.checks;const B=C.filter(c=>!c.ok);tot+=C.length;bad+=B.length;
 console.log(`${z}: ${C.length-B.length}/${C.length} ✓  (${J.R.sol.length} kusov${J.R.pmr.wallsMx?', steny z MXF':''})`);B.forEach(c=>console.log('   ✗',c.co,'|',(c.det||'').slice(0,230)));}catch(e){console.log(z,'CHYBA',e.message);bad++}}
console.log('SPOLU',tot-bad,'/',tot);
