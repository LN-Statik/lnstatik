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
// girlanda: reťazová krivka medzi háčikmi, žiarovky v tvare kvapky s objímkou a žiarou
function garland(){const W=1200,hooks=[0,170,360,560,760,960,1200],C=['#f2c46d','#d65a50','#7fb98f','#f2c46d','#e9e2d3','#d65a50','#9bc2e6'];let path='',bul='',n=0;
  for(let h=0;h<hooks.length-1;h++){const x0=hooks[h],x1=hooks[h+1],sag=20+(h%2)*6,y0=4;path+=`M${x0} ${y0}Q${(x0+x1)/2} ${y0+sag*2} ${x1} ${y0}`;
    const k=Math.round((x1-x0)/42);for(let j=1;j<k;j++){const t=j/k,x=x0+(x1-x0)*t,y=y0+2*(1-t)*t*sag*2,dy=2*(1-2*t)*sag*2/(x1-x0),ang=Math.atan(dy)*57.3;const c=C[n%C.length],cl='sb'+(n%4);n++;
      bul+=`<g class="${cl}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang*.6).toFixed(1)})"><circle cy="11" r="11" fill="url(#gw${n%C.length})"/><rect x="-2.2" y="0" width="4.4" height="4" rx="1" fill="#3b3a36"/><path d="M0 3.6c3.4 0 4.4 3.2 4.4 6 0 3.4-2 6.4-4.4 6.4s-4.4-3-4.4-6.4c0-2.8 1-6 4.4-6z" fill="${c}"/><path d="M-1.8 6.2c.6-1 1.4-1.4 2-1.4" stroke="#fff" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/></g>`}}
  const defs=C.map((c,i)=>`<radialGradient id="gw${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
  return `<svg class="ssg" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${defs}</defs><path d="${path}" fill="none" stroke="#2f3a31" stroke-width="1.6"/><path d="${path}" fill="none" stroke="rgba(230,215,180,.12)" stroke-width=".6" transform="translate(0 -.8)"/>${bul}</svg>`}
function snowcap(){let d='M0 0H1200V6';for(let x=1200;x>=0;x-=40){const y=6+((x*7919)%11)/2+((x/40)%3===0?5:0);d+=`Q${x+20} ${y+4} ${x} ${y}`}return `<svg class="sscap" viewBox="0 0 1200 22" preserveAspectRatio="none" aria-hidden="true"><path d="${d}V0Z" fill="#eef2f6" fill-opacity=".12"/><path d="${d.replace('M0 0H1200V6','M1200 6')}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/></svg>`}
const fir=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0L-70 30" stroke="#3b4a3c" stroke-width="2.4" stroke-linecap="round"/>${Array.from({length:14},(_,i)=>{const t=i/13,px=-70*t,py=30*t,l=13-t*5;return `<path d="M${px} ${py}l${-l*.5} ${-l}M${px} ${py}l${-l*.9} ${l*.35}M${px} ${py}l${-l*.2} ${l*.95}" stroke="${i%2?'#4f7258':'#5f8a67'}" stroke-width="1.3" stroke-linecap="round"/>`}).join('')}</g>`;
const ball=(x,y,r,c,c2)=>`<g class="sssw" style="transform-origin:${x}px ${y-r*2.6}px"><path d="M${x} ${y-r*2.6}V${y-r}" stroke="rgba(230,210,170,.55)" stroke-width=".7"/><rect x="${x-r*.28}" y="${y-r*1.16}" width="${r*.56}" height="${r*.32}" rx="1" fill="#c9a86a"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#bl${c2})"/><ellipse cx="${x-r*.35}" cy="${y-r*.4}" rx="${r*.28}" ry="${r*.18}" fill="#fff" opacity=".35" transform="rotate(-30 ${x-r*.35} ${y-r*.4})"/><path d="M${x-r} ${y}q${r} ${r*.35} ${r*2} 0" stroke="#e8c27a" stroke-opacity=".5" stroke-width=".8" fill="none"/></g>`;
const XD=`<defs><radialGradient id="blr" cx="35%" cy="30%"><stop offset="0" stop-color="#d0605a"/><stop offset="1" stop-color="#6e2424"/></radialGradient><radialGradient id="blg" cx="35%" cy="30%"><stop offset="0" stop-color="#f0d08a"/><stop offset="1" stop-color="#8a6526"/></radialGradient><radialGradient id="blb" cx="35%" cy="30%"><stop offset="0" stop-color="#7d9cb8"/><stop offset="1" stop-color="#26394d"/></radialGradient></defs>`;
function eggs(){const E=[[0,0,13,'#cfdac3','#9fae8f','z'],[24,4,11,'#f0d3db','#c98a9b','b'],[-22,5,10,'#e9dfc6','#c9a86a','d']];
  return E.map(([x,y,r,f,s,t])=>`<g transform="translate(${x} ${y})"><ellipse rx="${r*.8}" ry="${r}" fill="${f}"/>${t==='z'?`<path d="M${-r*.8} -2l${r*.27} -3 ${r*.27} 3 ${r*.27} -3 ${r*.27} 3 ${r*.27} -3 ${r*.26} 3" stroke="${s}" stroke-width="1.1" fill="none"/>`:t==='b'?`<path d="M${-r*.78} 2h${r*1.56}M${-r*.7} 5h${r*1.4}" stroke="${s}" stroke-width="1"/>`:[[-3,-3],[3,-1],[-1,3],[4,5],[-4,6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.2" fill="${s}"/>`).join('')}<ellipse cx="${-r*.25}" cy="${-r*.45}" rx="${r*.18}" ry="${r*.28}" fill="#fff" opacity=".35"/></g>`).join('')}
const blossom=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${[0,72,144,216,288].map(a=>`<path d="M0 0C-4 -4 -4 -10 0 -12C4 -10 4 -4 0 0" fill="#f6dfe5" stroke="#e7b9c5" stroke-width=".5" transform="rotate(${a})"/>`).join('')}${[0,60,120,180,240,300].map(a=>`<path d="M0 0l0 -4.5" stroke="#d9a35a" stroke-width=".6" transform="rotate(${a})"/>`).join('')}<circle r="1.8" fill="#e8b85c"/></g>`;
const bat=i=>`<g class="ssbat b${i}"><g class="sswing"><path d="M0 0C-4 -6 -10 -8 -18 -6C-14 -4 -13 -1 -14 2C-10 0 -7 1 -5 4C-3 1 -1 1 0 2C1 1 3 1 5 4C7 1 10 0 14 2C13 -1 14 -4 18 -6C10 -8 4 -6 0 0Z" fill="#17151a"/></g><path d="M-1.5 -2l.5 -3 1 1.5 1 -1.5 .5 3" fill="#17151a"/></g>`;
const pumpkin=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="22" ry="3" fill="#000" opacity=".35"/><path d="M-1 -26q2 -6 6 -7" stroke="#5a6b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-11" cy="-12" rx="10" ry="13" fill="#9a4a14"/><ellipse cx="11" cy="-12" rx="10" ry="13" fill="#9a4a14"/><ellipse cy="-12" rx="11" ry="14" fill="#b85a18"/><path d="M-8 -16l3 -4 3 4zM2 -16l3 -4 3 4z" class="ssflk" fill="#ffb347"/><path d="M-9 -7q9 6 18 0l-3 3-3-2-3 2-3-2-3 2z" class="ssflk" fill="#ffb347"/></g>`;
const web=`<g stroke="rgba(230,230,235,.16)" stroke-width=".7" fill="none">${[0,15,30,45,60,75,90].map(a=>`<path d="M0 0L${Math.cos(a/57.3)*110} ${Math.sin(a/57.3)*110}"/>`).join('')}${[22,42,64,88].map(r=>`<path d="${[0,15,30,45,60,75,90].map((a,i)=>`${i?'Q'+(Math.cos((a-7.5)/57.3)*r*.86).toFixed(1)+' '+(Math.sin((a-7.5)/57.3)*r*.86).toFixed(1)+' ':'M'}${(Math.cos(a/57.3)*r).toFixed(1)} ${(Math.sin(a/57.3)*r).toFixed(1)}`).join(' ')}"/>`).join('')}</g>`;
const DEC={
 xmas:()=>`${snowcap()}${garland()}<svg class="ssc ssfir" viewBox="0 0 200 150" aria-hidden="true">${XD}${fir(200,6,1.15,8)}${fir(196,0,.9,32)}${ball(120,78,11,'r','r')}${ball(146,64,8,'g','g')}${ball(98,56,7,'b','b')}<g transform="translate(176 22)"><path d="M0 0c-10-8-18-2-14 4 3 4 10 2 14-4zM0 0c10-8 18-2 14 4-3 4-10 2-14-4z" fill="#8f2d2d"/><path d="M0 0l-6 16M0 0l5 15" stroke="#8f2d2d" stroke-width="3" stroke-linecap="round"/><circle r="3" fill="#a83a3a"/></g></svg>`,
 nye:()=>{const y=new Date().getMonth()===11?new Date().getFullYear()+1:new Date().getFullYear();return `<svg class="ssyr" viewBox="0 0 400 120" aria-hidden="true"><defs><linearGradient id="yg" x1="0" x2="1"><stop offset="0" stop-color="#e8c27a" stop-opacity=".05"/><stop offset=".5" stop-color="#f3dca6" stop-opacity=".5"/><stop offset="1" stop-color="#e8c27a" stop-opacity=".05"/></linearGradient></defs><text x="200" y="96" text-anchor="middle" font-size="104" font-weight="200" letter-spacing="6" fill="none" stroke="url(#yg)" stroke-width="1.2" font-family="inherit">${y}</text></svg><svg class="ssc" viewBox="0 0 160 120" aria-hidden="true">${[[80,46,'#f3dca6',22],[126,70,'#e9e2d3',16],[40,76,'#e8c27a',14]].map(([x,y,c,R],k)=>`<g class="ssfw f${k}" style="transform-origin:${x}px ${y}px">${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return `<path d="M${(x+Math.cos(a)*R*.3).toFixed(1)} ${(y+Math.sin(a)*R*.3).toFixed(1)}L${(x+Math.cos(a)*R).toFixed(1)} ${(y+Math.sin(a)*R).toFixed(1)}" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/><circle cx="${(x+Math.cos(a)*R*1.12).toFixed(1)}" cy="${(y+Math.sin(a)*R*1.12).toFixed(1)}" r=".9" fill="${c}"/>`}).join('')}</g>`).join('')}</svg>`},
 east:()=>`<svg class="ssc sseast" viewBox="0 0 220 150" aria-hidden="true"><path d="M220 2C180 8 150 22 118 50C104 62 96 74 92 88" fill="none" stroke="#6d5d4c" stroke-width="2.4" stroke-linecap="round"/><path d="M160 20c-6 10-4 20 4 26M128 42c-10 2-16 10-14 20" stroke="#6d5d4c" stroke-width="1.4" fill="none" stroke-linecap="round"/>${[[196,8,1,1],[176,13,.8,1],[160,22,1.05,1],[140,34,.75,.95],[164,45,.7,.9],[120,52,.9,1],[112,62,.6,.9],[100,78,.7,1]].map(a=>blossom(...a)).join('')}${[[150,28],[133,47],[96,86]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="3.6" fill="#e7b9c5"/><path d="M${x} ${y+3}q-3 3-6 2" stroke="#8aa678" stroke-width="1.2" fill="none"/>`).join('')}<path d="M104 70q8-4 16 2-8 2-16-2z" fill="#8aa678"/><path d="M152 30q6-8 14-6-6 6-14 6z" fill="#8aa678"/><g transform="translate(150 116)"><path d="M-44 6q10-18 6-26M-30 6q6-16 12-22M-14 6q-2-14 4-20M10 6q6-14 2-24M30 6q4-12 12-16M44 6q-4-12 4-20" stroke="#6f8a5c" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>${eggs()}</g></svg>`,
 hall:()=>`<svg class="ssmoon" viewBox="0 0 160 160" aria-hidden="true"><defs><radialGradient id="mg"><stop offset=".45" stop-color="#f1d9a8" stop-opacity=".22"/><stop offset="1" stop-color="#f1d9a8" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="80" r="78" fill="url(#mg)"/><circle cx="80" cy="80" r="34" fill="#e9d3a2"/><circle cx="68" cy="70" r="6" fill="#d6bd88" opacity=".6"/><circle cx="92" cy="92" r="9" fill="#d6bd88" opacity=".5"/><circle cx="90" cy="66" r="3.5" fill="#d6bd88" opacity=".6"/></svg>
  <svg class="ssweb" viewBox="0 0 120 120" aria-hidden="true">${web}</svg>
  <svg class="ssc ssp" viewBox="0 0 60 150" aria-hidden="true"><path class="ssthr" d="M30 0v86" stroke="rgba(230,230,235,.3)" stroke-width=".7"/><g class="ssspd"><ellipse cx="30" cy="104" rx="7.5" ry="9" fill="#141316" stroke="#38363c" stroke-width=".7"/><circle cx="30" cy="92" r="5" fill="#141316" stroke="#38363c" stroke-width=".7"/>${[-1,1].flatMap(s=>[[-5,0],[-1,3],[3,6],[7,9]].map(([y,d])=>`<path d="M${30+s*5} ${100+y/2}q${s*9} ${-7+d} ${s*13} ${5+d}" stroke="#38363c" stroke-width="1.1" fill="none"/>`)).join('')}<circle cx="28.2" cy="91.5" r="1" fill="#ff8a2a"/><circle cx="31.8" cy="91.5" r="1" fill="#ff8a2a"/></g></svg>
  <svg class="ssbats" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">${[0,1,2,3].map(bat).join('')}</svg>
  <svg class="sspump" viewBox="0 0 160 70" aria-hidden="true">${pumpkin(54,62,1)}${pumpkin(104,64,.72)}</svg><div class="ssfog"></div>`
};
const SIDE={xmas:`<svg viewBox="0 0 60 40">${XD}${fir(60,2,.5,10)}${ball(30,26,5.5,'r','r')}</svg>`,
 nye:'',east:`<svg viewBox="0 0 60 40">${blossom(44,12,.55,1)}${blossom(30,18,.4,.9)}</svg>`,hall:''};
function decorate(){const t=cur();document.documentElement.dataset.ssn=t;
  document.querySelectorAll('.nwb').forEach(b=>{let d=b.querySelector(':scope>.ssnd');if(!t){if(d)d.remove();return}if(d&&d.dataset.t===t)return;if(d)d.remove();b.insertAdjacentHTML('beforeend',`<div class="ssnd" data-t="${t}">${DEC[t]()}</div>`)});
  const f=document.getElementById('sbFoot');if(f){let d=f.querySelector(':scope>.ssns');if(!t||!SIDE[t]){if(d)d.remove()}else if(!d||d.dataset.t!==t){if(d)d.remove();f.insertAdjacentHTML('afterbegin',`<div class="ssns" data-t="${t}">${SIDE[t]}</div>`)}}
  sky(t)}
// ---------- jemné padanie (sneh, lupienky, lístie, iskry) ----------
let cv,ctx,P=[],raf=0,kind='';
function sky(t){const want=matchMedia('(prefers-reduced-motion: reduce)').matches?'':t;if(want===kind)return;kind=want;cancelAnimationFrame(raf);P=[];
  if(!want){if(cv)cv.remove();cv=null;return}
  if(!cv){cv=document.createElement('canvas');cv.id='ssnSky';document.body.appendChild(cv);ctx=cv.getContext('2d');addEventListener('resize',size);size()}
  const n=want==='xmas'?Math.round(Math.min(90,innerWidth/18)):want==='east'?18:want==='hall'?12:0;for(let i=0;i<n;i++)P.push(mk(true));loop()}
function size(){if(!cv)return;const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;ctx.setTransform(r,0,0,r,0,0)}
function mk(init){const W=innerWidth,H=innerHeight,z=Math.random();return {x:Math.random()*W,y:init?Math.random()*H:-14,z,r:kind==='xmas'?.6+z*2.2:2.6+z*2.6,vy:kind==='xmas'?.12+z*.5:.22+z*.4,ph:Math.random()*6.28,fl:Math.random()*6.28,rot:Math.random()*6.28,c:kind==='east'?['#f6dfe5','#f3e9ec','#ebc6d1'][Math.floor(Math.random()*3)]:['#b4652a','#8a4a22','#c98a3a','#6d3a1c'][Math.floor(Math.random()*4)]}}
let fw=[],tk=0,wind=0;
function loop(){if(!cv)return;const W=innerWidth,H=innerHeight;ctx.clearRect(0,0,W,H);
  if(!document.hidden){tk++;wind=Math.sin(tk/900)*.35;
    if(kind==='nye'){if(tk%170===1&&fw.length<260){const x=W*(.3+Math.random()*.6),y=50+Math.random()*130,c=['#f3dca6','#e9e2d3','#e8c27a','#d9b56f'][Math.floor(Math.random()*4)];for(let i=0;i<46;i++){const a=i/46*6.28+Math.random()*.1,s=.5+Math.random()*1.5;fw.push({x,y,px:x,py:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}}
      ctx.lineCap='round';fw.forEach(p=>{p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;p.vy+=.014;p.vx*=.982;p.vy*=.985;p.l-=.0095;ctx.globalAlpha=Math.max(0,p.l)*.6;ctx.strokeStyle=p.c;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p.px-(p.x-p.px)*3,p.py-(p.y-p.py)*3);ctx.lineTo(p.x,p.y);ctx.stroke();if(Math.random()<.04){ctx.globalAlpha=p.l;ctx.fillStyle='#fff';ctx.fillRect(p.x,p.y,1.2,1.2)}});fw=fw.filter(p=>p.l>0)}
    P.forEach((p,i)=>{p.y+=p.vy;p.ph+=.008+p.z*.006;p.x+=Math.sin(p.ph)*(.15+p.z*.25)+wind*(.4+p.z);p.rot+=.006+p.z*.01;p.fl+=.03;if(p.y>H+14||p.x<-30||p.x>W+30)P[i]=mk(false);
      if(kind==='xmas'){ctx.globalAlpha=.18+p.z*.5;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();if(p.z>.85){ctx.globalAlpha=.08;ctx.beginPath();ctx.arc(p.x,p.y,p.r*2.4,0,6.28);ctx.fill()}}
      else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(Math.cos(p.fl),1);ctx.globalAlpha=(kind==='east'?.45:.38)+p.z*.25;ctx.fillStyle=p.c;ctx.beginPath();
        if(kind==='east'){ctx.moveTo(0,-p.r);ctx.bezierCurveTo(p.r*.9,-p.r*.6,p.r*.6,p.r*.7,0,p.r);ctx.bezierCurveTo(-p.r*.6,p.r*.7,-p.r*.9,-p.r*.6,0,-p.r)}
        else{ctx.moveTo(0,-p.r*1.4);ctx.quadraticCurveTo(p.r*1.1,-p.r*.2,0,p.r*1.4);ctx.quadraticCurveTo(-p.r*1.1,-p.r*.2,0,-p.r*1.4)}
        ctx.fill();if(kind!=='east'){ctx.globalAlpha*=.6;ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,-p.r*1.3);ctx.lineTo(0,p.r*1.3);ctx.stroke()}ctx.restore()}})}
  ctx.globalAlpha=1;raf=requestAnimationFrame(loop)}
// ---------- štýly ----------
const st=document.createElement('style');st.textContent=`
#ssnSky{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40}
.nwb{position:relative}.ssnd{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:1}
.ssnd .ssg{position:absolute;left:0;top:-2px;width:100%;height:70px}
.ssnd .sscap{position:absolute;left:0;top:0;width:100%;height:14px}
.ssnd .ssc{position:absolute;top:0;right:2%;width:200px;height:150px}
.ssnd .ssfir{right:0;top:-4px}
.sssw{animation:ssSw 6s ease-in-out infinite}.sssw:nth-of-type(2n){animation-duration:7.5s;animation-delay:-2s}
@keyframes ssSw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.ssg .sb0{animation:ssTw 4s ease-in-out infinite}.ssg .sb1{animation:ssTw 4s ease-in-out -1s infinite}.ssg .sb2{animation:ssTw 4s ease-in-out -2s infinite}.ssg .sb3{animation:ssTw 4s ease-in-out -3s infinite}
@keyframes ssTw{0%,100%{opacity:1}45%{opacity:1}60%{opacity:.4}75%{opacity:.95}}
.ssyr{position:absolute;right:16%;top:50%;transform:translateY(-50%);width:340px;height:110px;opacity:.9}
.ssfw{animation:ssFw 4.2s cubic-bezier(.2,.7,.3,1) infinite;opacity:0}.ssfw.f1{animation-delay:1.4s}.ssfw.f2{animation-delay:2.8s}
@keyframes ssFw{0%{transform:scale(.1);opacity:0}10%{opacity:1}55%{transform:scale(1);opacity:.8}100%{transform:scale(1.15) translateY(6px);opacity:0}}
.ssnd .sseast{right:0;width:220px;height:150px;top:-2px}
.ssmoon{position:absolute;right:9%;top:-22px;width:150px;height:150px;opacity:.62}
.ssweb{position:absolute;left:0;top:0;width:110px;height:110px}
.ssnd .ssp{right:26%;width:60px;height:150px;top:0}
.ssspd,.ssthr{animation:ssBob 6s ease-in-out infinite}.ssthr{transform-origin:30px 0;animation-name:ssThr}
@keyframes ssBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px)}}@keyframes ssThr{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.745)}}
.ssbats{position:absolute;inset:0;width:100%;height:100%}
.ssbat{animation:ssBat 26s linear infinite}.ssbat.b1{animation-duration:31s;animation-delay:-9s}.ssbat.b2{animation-duration:37s;animation-delay:-21s}.ssbat.b3{animation-duration:44s;animation-delay:-30s}
.sswing{animation:ssWing .32s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes ssWing{from{transform:scaleY(1)}to{transform:scaleY(.35)}}
@keyframes ssBat{0%{transform:translate(-40px,80px) scale(.8)}20%{transform:translate(240px,46px) scale(1)}45%{transform:translate(560px,90px) scale(.7)}70%{transform:translate(880px,36px) scale(.95)}100%{transform:translate(1260px,70px) scale(.8)}}
.sspump{position:absolute;right:30%;bottom:0;width:160px;height:70px}
.ssflk{animation:ssFlk 2.4s steps(1) infinite}@keyframes ssFlk{0%,100%{opacity:1}20%{opacity:.7}23%{opacity:1}61%{opacity:.82}64%{opacity:1}}
.ssfog{position:absolute;left:-20%;right:-20%;bottom:-20px;height:60px;background:radial-gradient(40% 60% at 30% 70%,rgba(200,200,215,.07),transparent),radial-gradient(35% 50% at 70% 80%,rgba(200,200,215,.06),transparent);animation:ssFog 24s ease-in-out infinite alternate}
@keyframes ssFog{to{transform:translateX(8%)}}
html[data-ssn=hall] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(224,123,44,.22)}
html[data-ssn=xmas] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(158,59,59,.16)}
html[data-ssn=east] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(241,212,220,.10)}
html[data-ssn=nye] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(232,194,122,.14)}
html[data-ssn] .nwb .htr{transition:opacity .4s}html[data-ssn=hall] .nwb .htr,html[data-ssn=nye] .nwb .htr{opacity:.45}
#sbFoot{position:relative}.ssns{position:absolute;right:6px;top:-22px;width:60px;height:40px;pointer-events:none}.ssns svg{width:100%;height:100%}
@media (max-width:700px){.ssnd .ssc,.ssnd .ssfir,.ssnd .sseast{width:110px;height:84px}.ssyr{right:4%;width:170px;height:56px}.ssmoon{width:90px;height:90px;right:4%;top:-14px}.ssnd .ssp{right:32%;width:36px;height:90px}.sspump{right:34%;width:100px;height:44px}.ssweb{width:60px;height:60px}}
@media (prefers-reduced-motion:reduce){.ssnd *{animation:none!important}.ssfw{opacity:.7}}
`;document.head.appendChild(st);
window.SEASON={pref,set(v){try{localStorage.setItem(KEY,v)}catch(e){}decorate()},cur,auto,NAMES};
const go=()=>{decorate();const m=document.getElementById('main');if(m)new MutationObserver(()=>decorate()).observe(m,{childList:true});const a=document.querySelector('aside');if(a)new MutationObserver(()=>decorate()).observe(a,{childList:true,subtree:false})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
