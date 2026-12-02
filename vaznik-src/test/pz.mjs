export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>document.querySelector('[data-zavt]').click());await W(1500);
await p.screenshot({path:'/tmp/wr/pz0.png'});
console.log('BR',await p.evaluate(()=>{const R=window.__vzk.R;return JSON.stringify(R.pmr.layout.braces.map(q=>[q.a.map(Math.round),q.b.map(Math.round)]).slice(0,49))}).then(s=>s.slice(0,2500)),'ERR',E.join('|'));}
