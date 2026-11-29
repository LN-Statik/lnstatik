/* LNStatik – sviatočné témy (Vianoce, Silvester, Veľká noc, Halloween): zapínajú sa samy podľa dátumu, dajú sa vypnúť v profile */
(function(){
const KEY='lns_season';
const pref=()=>{try{return localStorage.getItem(KEY)||'auto'}catch(e){return 'auto'}};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
function auto(now){now=now||new Date();const M=now.getMonth()+1,D=now.getDate();
  if((M===12&&D===31)||(M===1&&D===1))return 'nye';
  if(M===12||(M===1&&D<=6))return 'xmas';
  if((M===10&&D>=24)||(M===11&&D===1))return 'hall';
  const e=easter(now.getFullYear()),t=new Date(now.getFullYear(),M-1,D),df=Math.round((t-e)/864e5);if(df>=-14&&df<=1)return 'east';
  return ''}
const cur=()=>{const p=pref();return p==='off'?'':p==='auto'?auto():p};
const NAMES={xmas:'Vianoce',nye:'Silvester',east:'Veľká noc',hall:'Halloween'};
// ---------- dekorácie do banera a bočného panela ----------
function bulbs(){let o='<path d="M0 6 Q150 46 300 10 T600 12 T900 8 T1200 10" fill="none" stroke="rgba(210,190,160,.28)" stroke-width="1"/>';const C=['#e8c27a','#c9514f','#6fa77f','#e8c27a','#d9d3c7'];
  for(let i=0;i<=40;i++){const x=i*30;const seg=Math.floor(x/300),u=(x%300)/300;const y=(seg===0?6+(1-u)*(1-u)*0+2*(1-u)*u*40+u*u*4:10+2*(1-u)*u*(seg%2?-4:2)*6)+ (seg===0?0:6);
    o+=`<g class="sb${i%3}"><circle cx="${x}" cy="${y+5}" r="5.5" fill="${C[i%5]}" opacity=".18"/><circle cx="${x}" cy="${y+5}" r="2.2" fill="${C[i%5]}"/></g>`}return o}
const DEC={
 xmas:`<svg class="ssg" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">${bulbs()}</svg>
  <svg class="ssc" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M120 6C90 14 70 26 52 46" stroke="#4d6b55" stroke-width="2.2"/>${[[104,10],[92,14],[80,20],[70,27],[61,35]].map(([x,y],i)=>`<path d="M${x} ${y}l${-8+i} ${-7}M${x} ${y}l${-5} ${9}" stroke="#5f8268" stroke-width="1.4"/>`).join('')}<path d="M70 27v22" stroke="rgba(220,200,160,.5)" stroke-width=".8"/></g><circle cx="70" cy="58" r="9" fill="#9e3b3b"/><circle cx="67" cy="55" r="2.6" fill="#fff" opacity=".35"/><rect x="67" y="47" width="6" height="4" rx="1" fill="#c9a86a"/></svg>`,
 nye:`<svg class="ssc" viewBox="0 0 120 120" aria-hidden="true">${[[60,40,'#e8c27a'],[92,62,'#d9d3c7'],[34,74,'#e8c27a']].map(([x,y,c],k)=>`<g class="ssfw f${k}" style="transform-origin:${x}px ${y}px">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${x+Math.cos(a)*6} ${y+Math.sin(a)*6}L${x+Math.cos(a)*18} ${y+Math.sin(a)*18}" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/>`}).join('')}</g>`).join('')}</svg>`,
 east:`<svg class="ssc" viewBox="0 0 140 120" aria-hidden="true"><path d="M140 4C110 10 86 22 62 44" fill="none" stroke="#7a6a58" stroke-width="2" stroke-linecap="round"/>${[[118,10,1],[100,16,.8],[84,25,1],[70,36,.75]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-5" rx="3.6" ry="5" fill="#f1d4dc" transform="rotate(${a})"/>`).join('')}<circle r="2" fill="#e3b45c"/></g>`).join('')}<path d="M78 30q-4 10 2 16" stroke="#8aa678" stroke-width="1.6" fill="none"/><g transform="translate(58 70)"><ellipse rx="11" ry="14" fill="#cfd9c4"/><path d="M-11 0q5.5-4 11 0t11 0" stroke="#9fae8f" stroke-width="1.4" fill="none"/><path d="M-9.5 6q4.75 3 9.5 0t9.5 0" stroke="#d7a7b4" stroke-width="1.4" fill="none"/></g></svg>`,
 hall:`<svg class="ssc ssp" viewBox="0 0 120 140" aria-hidden="true"><path d="M60 0v70" stroke="rgba(220,220,220,.35)" stroke-width=".8"/><g class="ssspd"><ellipse cx="60" cy="80" rx="7" ry="8.5" fill="#1a1a1c" stroke="#3a3a3e" stroke-width=".8"/><circle cx="60" cy="70" r="4.4" fill="#1a1a1c" stroke="#3a3a3e" stroke-width=".8"/>${[-1,1].flatMap(s=>[[-6,0],[-2,3],[2,6],[6,9]].map(([y,d])=>`<path d="M${60+s*5} ${78+y/2}q${s*8} ${-6+d} ${s*12} ${4+d}" stroke="#3a3a3e" stroke-width="1.1" fill="none"/>`)).join('')}<circle cx="58.3" cy="69.5" r=".9" fill="#e07b2c"/><circle cx="61.7" cy="69.5" r=".9" fill="#e07b2c"/></g></svg>
  <svg class="ssbats" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">${[0,1,2].map(i=>`<path class="ssbat b${i}" d="M0 0q-6-6-14-4q4 3 2 7q-5-2-8 1q6 1 8 6q3-4 6-4l6 0q3 0 6 4q2-5 8-6q-3-3-8-1q-2-4 2-7q-8-2-14 4z" fill="#2e2622" stroke="rgba(224,123,44,.45)" stroke-width=".7"/>`).join('')}</svg>`
};
const SIDE={xmas:'<svg viewBox="0 0 40 30"><path d="M40 2C28 4 20 9 12 16" stroke="#4d6b55" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M30 5l-4-5M30 5l-2 6M22 9l-4-4M22 9l-1 6" stroke="#5f8268" stroke-width="1.1" stroke-linecap="round"/><path d="M16 13v8" stroke="rgba(220,200,160,.5)" stroke-width=".6"/><circle cx="16" cy="24" r="3.6" fill="#9e3b3b"/></svg>',
 nye:'',east:'<svg viewBox="0 0 40 30"><g transform="translate(26 10)">'+[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-3" rx="2.2" ry="3" fill="#f1d4dc" transform="rotate(${a})"/>`).join('')+'<circle r="1.3" fill="#e3b45c"/></g></svg>',hall:''};
function decorate(){const t=cur();document.documentElement.dataset.ssn=t;
  document.querySelectorAll('.nwb').forEach(b=>{let d=b.querySelector(':scope>.ssnd');if(!t){if(d)d.remove();return}if(d&&d.dataset.t===t)return;if(d)d.remove();b.insertAdjacentHTML('beforeend',`<div class="ssnd" data-t="${t}">${DEC[t]}</div>`)});
  const f=document.getElementById('sbFoot');if(f){let d=f.querySelector(':scope>.ssns');if(!t||!SIDE[t]){if(d)d.remove()}else if(!d||d.dataset.t!==t){if(d)d.remove();f.insertAdjacentHTML('afterbegin',`<div class="ssns" data-t="${t}">${SIDE[t]}</div>`)}}
  sky(t)}
// ---------- jemné padanie (sneh, lupienky, lístie, iskry) ----------
let cv,ctx,P=[],raf=0,kind='';
function sky(t){const want=matchMedia('(prefers-reduced-motion: reduce)').matches?'':t;if(want===kind)return;kind=want;cancelAnimationFrame(raf);P=[];
  if(!want){if(cv)cv.remove();cv=null;return}
  if(!cv){cv=document.createElement('canvas');cv.id='ssnSky';document.body.appendChild(cv);ctx=cv.getContext('2d');addEventListener('resize',size);size()}
  const n=want==='xmas'?46:want==='east'?16:want==='hall'?14:0;for(let i=0;i<n;i++)P.push(mk(true));loop()}
function size(){if(!cv)return;const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;ctx.setTransform(r,0,0,r,0,0)}
function mk(init){const W=innerWidth,H=innerHeight;return {x:Math.random()*W,y:init?Math.random()*H:-12,r:kind==='xmas'?.7+Math.random()*1.8:2.5+Math.random()*2.5,vy:kind==='xmas'?.15+Math.random()*.35:.25+Math.random()*.35,ph:Math.random()*6.28,rot:Math.random()*6.28,c:kind==='east'?['#f1d4dc','#f6eef0','#e8c9d2'][Math.floor(Math.random()*3)]:['#b4652a','#8a4a22','#c98a3a'][Math.floor(Math.random()*3)]}}
let fw=[],tk=0;
function loop(){if(!cv)return;const W=innerWidth,H=innerHeight;ctx.clearRect(0,0,W,H);
  if(!document.hidden){if(kind==='nye'){if(++tk%150===1&&fw.length<3){const x=W*(.25+Math.random()*.6),y=60+Math.random()*120,c=['#e8c27a','#d9d3c7','#e3b45c'][Math.floor(Math.random()*3)];for(let i=0;i<34;i++){const a=i/34*6.28,s=.6+Math.random()*1.4;fw.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}}
      fw.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.012;p.vx*=.985;p.l-=.011;ctx.globalAlpha=Math.max(0,p.l)*.55;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,1.3,0,6.28);ctx.fill()});fw=fw.filter(p=>p.l>0)}
    P.forEach((p,i)=>{p.y+=p.vy;p.ph+=.01;p.x+=Math.sin(p.ph)*.25;p.rot+=.008;if(p.y>H+12)P[i]=mk(false);
      if(kind==='xmas'){ctx.globalAlpha=.32+p.r*.12;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill()}
      else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=kind==='east'?.55:.4;ctx.fillStyle=p.c;ctx.beginPath();if(kind==='east')ctx.ellipse(0,0,p.r*.7,p.r,0,0,6.28);else{ctx.moveTo(0,-p.r*1.3);ctx.quadraticCurveTo(p.r,0,0,p.r*1.3);ctx.quadraticCurveTo(-p.r,0,0,-p.r*1.3)}ctx.fill();ctx.restore()}})}
  ctx.globalAlpha=1;raf=requestAnimationFrame(loop)}
// ---------- štýly ----------
const st=document.createElement('style');st.textContent=`
#ssnSky{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40}
.nwb{position:relative}.ssnd{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:1}
.ssnd .ssg{position:absolute;left:0;top:0;width:100%;height:44px}
.ssnd .ssc{position:absolute;top:0;right:4%;width:110px;height:110px}
.ssnd .ssp{right:22%;width:70px;height:120px}
.ssg .sb0{animation:ssTw 3.2s ease-in-out infinite}.ssg .sb1{animation:ssTw 3.2s ease-in-out 1.1s infinite}.ssg .sb2{animation:ssTw 3.2s ease-in-out 2.2s infinite}
@keyframes ssTw{0%,100%{opacity:1}50%{opacity:.35}}
.ssfw{animation:ssFw 3.6s ease-out infinite;opacity:0}.ssfw.f1{animation-delay:1.2s}.ssfw.f2{animation-delay:2.4s}
@keyframes ssFw{0%{transform:scale(.2);opacity:0}15%{opacity:1}60%{transform:scale(1);opacity:.7}100%{transform:scale(1.1);opacity:0}}
.ssspd{animation:ssBob 5s ease-in-out infinite}@keyframes ssBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.ssbats{position:absolute;inset:0;width:100%;height:100%}
.ssbat{animation:ssBat 22s linear infinite}.ssbat.b1{animation-duration:28s;animation-delay:-9s}.ssbat.b2{animation-duration:34s;animation-delay:-20s}
@keyframes ssBat{0%{transform:translate(-40px,70px) scale(.9)}25%{transform:translate(300px,40px) scale(1)}50%{transform:translate(620px,78px) scale(.85)}75%{transform:translate(900px,30px) scale(1)}100%{transform:translate(1260px,60px) scale(.9)}}
html[data-ssn=hall] .nwb{box-shadow:inset 0 -60px 80px -60px rgba(224,123,44,.18)}
html[data-ssn=xmas] .nwb{box-shadow:inset 0 -60px 80px -60px rgba(158,59,59,.14)}
html[data-ssn=east] .nwb{box-shadow:inset 0 -60px 80px -60px rgba(241,212,220,.10)}
#sbFoot{position:relative}.ssns{position:absolute;right:10px;top:-14px;width:40px;height:30px;pointer-events:none}.ssns svg{width:100%;height:100%}
@media (max-width:700px){.ssnd .ssc{width:70px;height:70px;right:2%}.ssnd .ssp{right:30%;width:46px;height:80px}}
@media (prefers-reduced-motion:reduce){.ssg g,.ssfw,.ssspd,.ssbat{animation:none!important}.ssfw{opacity:.7}}
`;document.head.appendChild(st);
window.SEASON={pref,set(v){try{localStorage.setItem(KEY,v)}catch(e){}decorate()},cur,auto,NAMES};
const go=()=>{decorate();const m=document.getElementById('main');if(m)new MutationObserver(()=>decorate()).observe(m,{childList:true});const a=document.querySelector('aside');if(a)new MutationObserver(()=>decorate()).observe(a,{childList:true,subtree:false})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
