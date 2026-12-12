/* LNStatik – sviatočné témy (Vianoce, Silvester, Veľká noc, Halloween).
   Zapínajú sa samy podľa dátumu, v profile sa dajú vypnúť alebo vyskúšať. */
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
const R=(a,b)=>a+Math.random()*(b-a);
let uid=0;const id=p=>p+(++uid);

// ================= VIANOCE =================
function garland(){const W=1200,hooks=[-10,180,390,600,810,1020,1210],C=['#ffcf7a','#e2685c','#8fd0a0','#ffe2a8','#9cc8f0','#e2685c','#ffcf7a'];
  let wire='',bul='',n=0;const g=id('gw');
  for(let h=0;h<hooks.length-1;h++){const x0=hooks[h],x1=hooks[h+1],sag=26+(h%2)*7,y0=3;
    wire+=`M${x0} ${y0}Q${(x0+x1)/2} ${y0+sag*2} ${x1} ${y0}`;
    const k=Math.round((x1-x0)/38);for(let j=1;j<k;j++){const t=j/k,x=x0+(x1-x0)*t,y=y0+2*(1-t)*t*sag*2,ang=Math.atan(2*(1-2*t)*sag*2/(x1-x0))*57.3*.55,c=C[n%C.length];n++;
      bul+=`<g class="ssb" style="--d:${(n*0.37)%4}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><circle class="ssh" cy="13" r="15" fill="url(#${g}${n%C.length})"/><rect x="-2.6" y="0" width="5.2" height="4.6" rx="1.2" fill="#2d2c29"/><rect x="-2.6" y="1.2" width="5.2" height=".7" fill="#4a4842"/><path d="M0 4.2c3.8 0 5 3.6 5 6.8 0 3.9-2.3 7.4-5 7.4s-5-3.5-5-7.4c0-3.2 1.2-6.8 5-6.8z" fill="${c}"/><path d="M0 4.2c3.8 0 5 3.6 5 6.8 0 3.9-2.3 7.4-5 7.4" fill="rgba(0,0,0,.18)"/><path d="M-2.1 7.4c.7-1.3 1.6-1.8 2.3-1.8" stroke="#fff" stroke-opacity=".7" stroke-width="1.1" stroke-linecap="round"/><circle cx="-1.6" cy="13.4" r=".8" fill="#fff" opacity=".35"/></g>`}}
  const defs=C.map((c,i)=>`<radialGradient id="${g}${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".45" stop-color="${c}" stop-opacity=".16"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
  return `<svg class="ssg" viewBox="0 0 1200 80" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${defs}</defs><path d="${wire}" fill="none" stroke="#1d2a20" stroke-width="2.2"/><path d="${wire}" fill="none" stroke="#3b5240" stroke-width="1" stroke-dasharray="3 4"/><path d="${wire}" fill="none" stroke="rgba(240,225,190,.14)" stroke-width=".6" transform="translate(0 -1)"/>${bul}</svg>`}
function snowcap(){const f=id('sf');let d='M0 0H1200V7';const ic=[];for(let x=1200;x>=0;x-=30){const y=7+((x*7919)%13)/2.4+((x/30)%4===0?4:0);d+=`Q${x+15} ${y+5} ${x} ${y}`;if((x*31)%7===0&&x>20&&x<1180)ic.push([x,y+2])}
  return `<svg class="sscap" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="${f}" x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter><linearGradient id="${f}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8fc" stop-opacity=".5"/><stop offset="1" stop-color="#f4f8fc" stop-opacity="0"/></linearGradient></defs><path d="${d}V0Z" fill="#eef3f8" fill-opacity=".16" filter="url(#${f})"/><path d="${d}V0Z" fill="#fff" fill-opacity=".05"/>${ic.map(([x,y],i)=>`<path d="M${x-2.2} ${y}L${x} ${y+8+(i%3)*5}L${x+2.2} ${y}Z" fill="url(#${f}i)"/>`).join('')}</svg>`}
function needles(x0,y0,x1,y1,n,len,col){let o='';for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,l=len*(1-t*.45),a=Math.atan2(y1-y0,x1-x0);
  for(const s of [-1,1])for(const k of [.55,1]){const aa=a+s*(0.9+k*.25);o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(aa)*l*k).toFixed(1)} ${(Math.sin(aa)*l*k).toFixed(1)}" stroke="${col[(i+k*2)%col.length|0]}" stroke-width="1.15" stroke-linecap="round"/>`}}return o}
function branch(x,y,ang,len){const r=ang/57.3,x1=x+Math.cos(r)*len,y1=y+Math.sin(r)*len;return `<path d="M${x} ${y}L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#3a2c20" stroke-width="2.6" stroke-linecap="round"/>${needles(x,y,x1,y1,Math.round(len/3.6),14,['#355a3f','#46714f','#5b8a62','#3f6648'])}`}
function bauble(x,y,r,k){const g=id('bb'),C={r:['#e67a70','#8e2424','#5a1414'],g:['#f6dd9c','#b8893a','#6e4f1c'],b:['#9ec0dc','#34557a','#1b2d44']}[k];
  return `<g class="sssw" style="transform-origin:${x}px ${(y-r*2.8).toFixed(1)}px;--sw:${R(10,14).toFixed(1)}s"><defs><radialGradient id="${g}" cx="34%" cy="30%" r="75%"><stop offset="0" stop-color="${C[0]}"/><stop offset=".55" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></radialGradient></defs><path d="M${x} ${y-r*2.8}V${y-r}" stroke="rgba(230,210,170,.55)" stroke-width=".7"/><rect x="${x-r*.3}" y="${y-r*1.2}" width="${r*.6}" height="${r*.34}" rx="1" fill="#c9a86a"/><path d="M${x-r*.18} ${y-r*1.2}q${r*.18} ${-r*.35} ${r*.36} 0" fill="none" stroke="#c9a86a" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><path d="M${x-r*.96} ${y+r*.1}q${r*.96} ${r*.42} ${r*1.92} 0" stroke="#f2d79a" stroke-opacity=".55" stroke-width=".8" fill="none"/><path d="M${x-r*.9} ${y-r*.22}q${r*.9} ${r*.36} ${r*1.8} 0" stroke="#f2d79a" stroke-opacity=".3" stroke-width=".5" fill="none" stroke-dasharray="1.5 2"/><ellipse cx="${x-r*.36}" cy="${y-r*.42}" rx="${r*.3}" ry="${r*.17}" fill="#fff" opacity=".5" transform="rotate(-35 ${x-r*.36} ${y-r*.42})"/><circle cx="${x+r*.42}" cy="${y+r*.44}" r="${r*.1}" fill="#fff" opacity=".22"/></g>`}
function cone(x,y,s){let o=`<g transform="translate(${x} ${y}) scale(${s}) rotate(18)">`;for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){if(i===4&&j)continue;o+=`<ellipse cx="${j*4.2}" cy="${i*5.4}" rx="${4.4-i*.5}" ry="3.2" fill="${(i+j)%2?'#6a4528':'#7d5532'}" stroke="#3e2816" stroke-width=".5"/>`}return o+'</g>'}
function star(x,y,s){return `<g class="ssstar" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y-14*s}V${y-7*s}" stroke="rgba(230,210,170,.5)" stroke-width=".6"/><path d="M${x} ${y-7*s}l${2.1*s} ${4.4*s} ${4.8*s} .7-${3.5*s} ${3.4*s} .8 ${4.8*s}-${4.2*s}-${2.3*s}-${4.2*s} ${2.3*s}.8-${4.8*s}-${3.5*s}-${3.4*s} ${4.8*s}-.7z" fill="#e9c97f" stroke="#a9853f" stroke-width=".5"/></g>`}
const sparkle=(x,y,s,d)=>`<path class="ssspk" style="--d:${d}s" d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="#fff"/>`;
function xmasCorner(){const bow=`<g transform="translate(206 30)"><path d="M0 0c-12-10-22-3-17 5 4 6 12 2 17-5z" fill="#8f2a2a"/><path d="M0 0c12-10 22-3 17 5-4 6-12 2-17-5z" fill="#8f2a2a"/><path d="M0 0c-5 4-9 10-12 22l5-2 2 5c2-10 4-17 5-25zM0 0c5 4 8 10 10 22l-5-2-2 5c-1-10-2-17-3-25z" fill="#7a2222"/><path d="M-14 1c4-2 8-1 10 1M14 1c-4-2-8-1-10 1" stroke="#c4554f" stroke-width="1" fill="none"/><ellipse rx="4" ry="3.4" fill="#a33434"/></g>`;
  return `<svg class="ssc ssfir" viewBox="0 0 260 190" aria-hidden="true">${branch(262,10,166,120)}${branch(262,-2,150,96)}${branch(262,26,178,70)}${cone(178,40,.9)}${bauble(150,96,13,'r')}${bauble(184,78,9,'g')}${bauble(122,66,8,'b')}${star(206,112,1)}${bow}${sparkle(98,128,4,.4)}${sparkle(232,140,3,1.9)}${sparkle(140,150,2.6,3.1)}</svg>`}
function frost(){return `<div class="ssfrost"></div><svg class="ssspark" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">${[[90,170,3,.2],[300,190,2.4,1.4],[520,175,2.8,2.6],[760,196,2.2,.9],[880,160,2.6,3.3]].map(a=>sparkle(...a)).join('')}</svg>`}

// ================= SILVESTER =================
function nye(){const y=new Date().getMonth()===11?new Date().getFullYear()+1:new Date().getFullYear(),g=id('yg');
  const conf=Array.from({length:10},(_,i)=>`<i style="left:${R(2,98).toFixed(1)}%;--d:${R(0,9).toFixed(1)}s;--t:${R(14,22).toFixed(1)}s;--r:${R(-180,180)|0}deg;background:${['#e8c27a','#f3dca6','#d9d3c7','#b8893a'][i%4]};width:${R(3,6)|0}px;height:${R(6,10)|0}px"></i>`).join('');
  const glass=(x,r)=>`<g transform="translate(${x} 150) rotate(${r})"><path d="M-16 -62q16 22 32 0z" fill="rgba(243,220,166,.22)" stroke="#e9d4a4" stroke-width="1.1"/><path d="M-13 -58q13 16 26 0" fill="rgba(240,200,120,.35)"/><path d="M0 -46V-8M-12 -6h24" stroke="#e9d4a4" stroke-width="1.1"/>${[0,1,2,3].map(k=>`<circle class="ssbub" style="--d:${(k*0.7+x/100).toFixed(1)}s" cx="${(k%2?3:-3)+R(-3,3)}" cy="-54" r="${R(.8,1.5).toFixed(1)}" fill="#fff6dc"/>`).join('')}</g>`;
  return `<svg class="ssyr" viewBox="0 0 420 130" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#b8893a" stop-opacity=".25"/><stop offset=".45" stop-color="#fff2cc" stop-opacity=".95"/><stop offset=".55" stop-color="#f3dca6" stop-opacity=".9"/><stop offset="1" stop-color="#b8893a" stop-opacity=".25"/><animateTransform attributeName="gradientTransform" type="translate" from="-1 0" to="1 0" dur="14s" repeatCount="indefinite"/></linearGradient></defs><text x="210" y="104" text-anchor="middle" font-size="112" font-weight="200" letter-spacing="8" fill="none" stroke="url(#${g})" stroke-width="1.3" font-family="inherit">${y}</text></svg>
   <svg class="ssc ssgl" viewBox="0 0 200 160" aria-hidden="true">${glass(80,-12)}${glass(122,12)}<g class="ssclink">${[0,1,2,3,4].map(k=>`<path d="M101 ${76-k}l${(Math.cos(k*.8-2)*12).toFixed(1)} ${(Math.sin(k*.8-2)*12).toFixed(1)}" stroke="#f3dca6" stroke-width="1" stroke-linecap="round"/>`).join('')}</g></svg><div class="ssconf">${conf}</div>`}

// ================= VEĽKÁ NOC =================
function petal(a,s,c1,c2){return `<path d="M0 0C${-5*s} ${-5*s} ${-5*s} ${-12*s} 0 ${-14*s}C${5*s} ${-12*s} ${5*s} ${-5*s} 0 0" fill="${c1}" stroke="${c2}" stroke-width=".4" transform="rotate(${a})"/>`}
function blossom(x,y,s,o){return `<g transform="translate(${x} ${y})" opacity="${o}">${[0,72,144,216,288].map(a=>petal(a,s,'#f8e3e8','#e3b2c0')).join('')}${[0,72,144,216,288].map(a=>petal(a+36,s*.55,'#f3cbd6','#e3b2c0')).join('')}${[0,40,80,120,160,200,240,280,320].map(a=>`<path d="M0 0l0 ${-5*s}" stroke="#d6a04e" stroke-width=".5" transform="rotate(${a})"/><circle cy="${-5.2*s}" r=".6" fill="#e8b85c" transform="rotate(${a})"/>`).join('')}<circle r="${1.8*s}" fill="#e8c46c"/></g>`}
function leaf(x,y,a,s){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C6 -4 14 -3 18 0C14 3 6 4 0 0Z" fill="#8bab78"/><path d="M0 0H16" stroke="#6f8f5e" stroke-width=".5"/></g>`}
function egg(x,y,r,f,s,t,rot){const p=t==='z'?`<path d="M${-r*.8} -2l${r*.27} -3 ${r*.27} 3 ${r*.27} -3 ${r*.27} 3 ${r*.27} -3 ${r*.26} 3" stroke="${s}" stroke-width="1.1" fill="none"/><path d="M${-r*.78} 4h${r*1.56}" stroke="${s}" stroke-width=".7"/>`:t==='b'?`<path d="M${-r*.78} 1h${r*1.56}M${-r*.72} 5h${r*1.44}" stroke="${s}" stroke-width="1.1"/><path d="M${-r*.6} -4h${r*1.2}" stroke="${s}" stroke-width=".6" stroke-dasharray="1.5 1.5"/>`:[[-3,-4],[3,-2],[-1,2],[4,5],[-4,6],[1,-7]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.2" fill="${s}"/>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${r*.8}" ry="${r}" fill="${f}"/>${p}<ellipse cx="${-r*.25}" cy="${-r*.45}" rx="${r*.17}" ry="${r*.28}" fill="#fff" opacity=".4"/><ellipse cx="${r*.3}" cy="${r*.3}" rx="${r*.5}" ry="${r*.7}" fill="#000" opacity=".06"/></g>`}
function nest(){let st='';for(let i=0;i<34;i++){const a=R(-1,1),y=R(-6,8);st+=`<path d="M${R(-46,-20).toFixed(1)} ${(y+R(-2,2)).toFixed(1)}Q${R(-10,10).toFixed(1)} ${(y+R(4,10)).toFixed(1)} ${R(20,46).toFixed(1)} ${(y+a*3).toFixed(1)}" stroke="${['#b99459','#a07c45','#cdae73','#8c6a3a'][i%4]}" stroke-width="${R(.6,1.3).toFixed(1)}" fill="none"/>`}
  return `<g transform="translate(150 132)"><ellipse cy="10" rx="50" ry="9" fill="#000" opacity=".3"/>${egg(-16,-8,14,'#d6e2c9','#8ea67c','z',-14)}${egg(14,-9,13,'#f2d6de','#c98a9b','b',10)}${egg(0,-4,11,'#ece1c4','#c9a86a','d',0)}${st}</g>`}
function butterfly(i){return `<g class="ssbf b${i}"><g class="ssbfw"><path d="M0 0C-8 -10 -16 -8 -14 0C-16 6 -8 8 0 2Z" fill="${i?'#f3d59a':'#cfe0f2'}" opacity=".9"/><path d="M0 0C8 -10 16 -8 14 0C16 6 8 8 0 2Z" fill="${i?'#f3d59a':'#cfe0f2'}" opacity=".9"/><path d="M-9 -3a2 2 0 1 0 .1 0M9 -3a2 2 0 1 0 .1 0" fill="${i?'#c48d3a':'#7d9cbd'}"/></g><path d="M0 -4V5" stroke="#3b3530" stroke-width="1.4" stroke-linecap="round"/></g>`}
function easterScene(){return `<svg class="ssc sseast" viewBox="0 0 240 170" aria-hidden="true"><path d="M244 2C200 8 166 24 132 52C116 66 106 80 100 98" fill="none" stroke="#6b5a48" stroke-width="2.6" stroke-linecap="round"/><path d="M176 18c-8 12-6 24 4 32M140 44c-12 2-20 12-17 24M118 72c-10-2-18 4-20 14" stroke="#6b5a48" stroke-width="1.5" fill="none" stroke-linecap="round"/>${leaf(184,22,-140,.9)}${leaf(150,40,-120,.8)}${leaf(126,62,160,.75)}${leaf(110,88,-160,.7)}${[[214,9,1,1],[192,15,.8,1],[174,24,1.05,1],[156,36,.75,.95],[180,50,.7,.9],[134,52,.9,1],[122,64,.6,.85],[106,92,.75,1],[98,86,.5,.8]].map(a=>blossom(...a)).join('')}${[[164,30],[146,49],[102,98]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.8" fill="#eab8c6"/><path d="M${x} ${y+3}q-3 3-6 2" stroke="#8aa678" stroke-width="1.2" fill="none"/>`).join('')}${nest()}</svg><svg class="ssbfs" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">${butterfly(0)}</svg>`}

// ================= HALLOWEEN =================
function bat(i){return `<g class="ssbat b${i}"><g class="sswing"><path d="M0 0C-4 -6 -10 -8 -19 -6C-15 -4 -14 -1 -15 2C-11 0 -8 1 -5 4C-3 1 -1 1 0 2C1 1 3 1 5 4C8 1 11 0 15 2C14 -1 15 -4 19 -6C10 -8 4 -6 0 0Z" fill="#141217"/></g><path d="M-1.6 -2l.5 -3.2 1.1 1.6 1.1-1.6.5 3.2" fill="#141217"/></g>`}
function pumpkin(x,y,s,k){const g=id('pg');return `<g transform="translate(${x} ${y}) scale(${s})"><defs><radialGradient id="${g}" cx="50%" cy="40%"><stop offset="0" stop-color="#ffd27a"/><stop offset=".6" stop-color="#ff9a2e"/><stop offset="1" stop-color="#c2571a"/></radialGradient><radialGradient id="${g}l"><stop offset="0" stop-color="#ffb347" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><ellipse class="ssglow" cy="-10" rx="46" ry="34" fill="url(#${g}l)"/><ellipse cy="3" rx="24" ry="3.4" fill="#000" opacity=".4"/><path d="M-1 -27q2 -7 7 -8" stroke="#56683a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M4 -33q6 -2 9 2" stroke="#56683a" stroke-width="1" fill="none"/><ellipse cx="-12" cy="-12" rx="11" ry="14" fill="#8f4512"/><ellipse cx="12" cy="-12" rx="11" ry="14" fill="#8f4512"/><ellipse cx="-5" cy="-12" rx="9" ry="15" fill="#a9521a"/><ellipse cx="5" cy="-12" rx="9" ry="15" fill="#a9521a"/><ellipse cy="-12" rx="7" ry="15.4" fill="#b85d1d"/><g class="ssflk" fill="url(#${g})">${k?`<path d="M-10 -17l4 -5 4 5zM3 -17l4 -5 4 5z"/><path d="M-11 -7q11 8 22 0l-3.5 3.5-3.5-2.4-4 2.6-3.5-2.6-3.5 2.4z"/>`:`<path d="M-9 -18l3 -3 3 3-3 2zM4 -18l3 -3 3 3-3 2z"/><path d="M-9 -8q9 5 18 0l-2 4-3-2-2 3-2-3-3 2z"/>`}</g></g>`}
function web(){const sp=[0,15,30,45,60,75,90];return `<g stroke="rgba(230,230,240,.2)" stroke-width=".7" fill="none">${sp.map(a=>`<path d="M0 0L${(Math.cos(a/57.3)*120).toFixed(1)} ${(Math.sin(a/57.3)*120).toFixed(1)}"/>`).join('')}${[16,30,46,63,82,102].map(r=>`<path d="${sp.map((a,i)=>`${i?'Q'+(Math.cos((a-7.5)/57.3)*r*.88).toFixed(1)+' '+(Math.sin((a-7.5)/57.3)*r*.88).toFixed(1)+' ':'M'}${(Math.cos(a/57.3)*r).toFixed(1)} ${(Math.sin(a/57.3)*r).toFixed(1)}`).join(' ')}"/>`).join('')}</g><circle cx="44" cy="30" r="1" fill="rgba(255,255,255,.35)"/><circle cx="70" cy="62" r=".8" fill="rgba(255,255,255,.3)"/>`}
function hallScene(){const mg=id('mg');return `<svg class="ssmoon" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${mg}"><stop offset=".42" stop-color="#f1d9a8" stop-opacity=".2"/><stop offset="1" stop-color="#f1d9a8" stop-opacity="0"/></radialGradient><radialGradient id="${mg}m" cx="40%" cy="38%"><stop offset="0" stop-color="#fbeac4"/><stop offset="1" stop-color="#d9bf86"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="url(#${mg})"/><circle cx="100" cy="100" r="38" fill="url(#${mg}m)"/><circle cx="86" cy="88" r="7" fill="#cdb27a" opacity=".55"/><circle cx="112" cy="114" r="10" fill="#cdb27a" opacity=".45"/><circle cx="114" cy="84" r="4" fill="#cdb27a" opacity=".55"/><circle cx="92" cy="118" r="3" fill="#cdb27a" opacity=".5"/><g class="sscloud"><path d="M30 120q8-14 24-8q6-12 22-6q14-4 18 10q12 2 10 12H32q-10-2-2-8z" fill="#1d1b20" opacity=".85"/></g></svg>
  <svg class="ssweb" viewBox="0 0 130 130" aria-hidden="true">${web()}</svg>
  <svg class="ssc ssp" viewBox="0 0 60 160" aria-hidden="true"><path class="ssthr" d="M30 0v96" stroke="rgba(230,230,240,.32)" stroke-width=".7"/><g class="ssspd"><ellipse cx="30" cy="114" rx="8" ry="9.5" fill="#121115" stroke="#3a383e" stroke-width=".7"/><path d="M26 110q4-3 8 0" stroke="#6b2a2a" stroke-width=".9" fill="none"/><circle cx="30" cy="101" r="5.4" fill="#121115" stroke="#3a383e" stroke-width=".7"/>${[-1,1].flatMap(s=>[[-5,0],[-1,3],[3,6],[7,9]].map(([y,d])=>`<path d="M${30+s*5} ${110+y/2}q${s*9} ${-7+d} ${s*14} ${5+d}" stroke="#3a383e" stroke-width="1.15" fill="none"/>`)).join('')}<circle cx="28" cy="100.5" r="1.1" fill="#ff8a2a"/><circle cx="32" cy="100.5" r="1.1" fill="#ff8a2a"/></g></svg>
  <svg class="ssbats" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">${[0,1].map(bat).join('')}</svg>
  <svg class="sspump" viewBox="0 0 180 80" aria-hidden="true">${pumpkin(60,70,1.05,1)}${pumpkin(118,72,.74,0)}</svg><div class="ssfog"><i></i><i></i></div>`}

const DEC={xmas:()=>`${snowcap()}${garland()}${xmasCorner()}${frost()}`,nye,east:easterScene,hall:hallScene};
// jemný pás v hlavičke Kancelárie
function strip(t){if(t==='xmas')return `<div class="sskx">${Array.from({length:40},(_,i)=>`<i style="left:${(i+.5)*2.5}%;--d:${(i*.29)%4}s;background:${['#ffcf7a','#e2685c','#8fd0a0','#9cc8f0'][i%4]}"></i>`).join('')}</div>`;
  if(t==='east')return `<svg class="sske" viewBox="0 0 1000 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q500 14 1000 2" stroke="rgba(200,190,170,.35)" fill="none"/>${Array.from({length:20},(_,i)=>{const x=25+i*50,y=2+12*(1-Math.pow((x-500)/500,2))*0.95;return `<path d="M${x-9} ${y}L${x+9} ${y}L${x} ${y+12}Z" fill="${['#f2d6de','#d6e2c9','#ece1c4','#cfe0f2'][i%4]}" opacity=".75"/>`}).join('')}</svg>`;
  if(t==='hall')return `<div class="sskh"></div>`;
  if(t==='nye')return `<div class="sskn"></div>`;return ''}
const SIDE={xmas:()=>`<svg viewBox="0 0 70 46">${branch(72,4,165,46)}${bauble(36,30,6,'r')}${star(52,30,.5)}</svg>`,
  east:()=>`<svg viewBox="0 0 70 46">${blossom(50,14,.6,1)}${blossom(34,22,.45,.9)}${leaf(42,18,150,.6)}</svg>`,nye:()=>'',hall:()=>''};

function decorate(){const t=cur();document.documentElement.dataset.ssn=t;
  document.querySelectorAll('.nwb').forEach(b=>{let d=b.querySelector(':scope>.ssnd');if(!t){if(d)d.remove();return}if(d&&d.dataset.t===t)return;if(d)d.remove();b.insertAdjacentHTML('beforeend',`<div class="ssnd" data-t="${t}">${DEC[t]()}</div>`)});
  document.querySelectorAll('.mph2').forEach(b=>{let d=b.querySelector(':scope>.ssk');if(!t){if(d)d.remove();return}if(d&&d.dataset.t===t)return;if(d)d.remove();b.insertAdjacentHTML('afterbegin',`<div class="ssk" data-t="${t}">${strip(t)}</div>`)});
  const f=document.getElementById('sbFoot');if(f){let d=f.querySelector(':scope>.ssns');const h='';if(!h){if(d)d.remove()}else if(!d||d.dataset.t!==t){if(d)d.remove();f.insertAdjacentHTML('afterbegin',`<div class="ssns" data-t="${t}">${h}</div>`)}}
  sky(t)}

// ---------- padanie: sneh veľmi jemne, lupienky, lístie, ohňostroj ----------
let cv,ctx,P=[],raf=0,kind='';
function sky(t){const want=matchMedia('(prefers-reduced-motion: reduce)').matches?'':t;if(want===kind)return;kind=want;cancelAnimationFrame(raf);P=[];fw=[];
  if(!want){if(cv)cv.remove();cv=null;return}
  if(!cv){cv=document.createElement('canvas');cv.id='ssnSky';document.body.appendChild(cv);ctx=cv.getContext('2d');addEventListener('resize',size);size()}
  const n=want==='xmas'?Math.round(Math.min(22,innerWidth/70)):want==='east'?6:want==='hall'?5:0;for(let i=0;i<n;i++)P.push(mk(true));loop()}
function size(){if(!cv)return;const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;ctx.setTransform(r,0,0,r,0,0)}
function mk(init){const W=innerWidth,H=innerHeight,z=Math.random();return {x:Math.random()*W,y:init?Math.random()*H:-12,z,r:kind==='xmas'?.5+z*1.1:2.4+z*2.4,vy:kind==='xmas'?.06+z*.16:.14+z*.22,ph:Math.random()*6.28,fl:Math.random()*6.28,rot:Math.random()*6.28,c:kind==='east'?['#f6dfe5','#f3e9ec','#ebc6d1'][Math.floor(Math.random()*3)]:['#b4652a','#8a4a22','#c98a3a','#6d3a1c'][Math.floor(Math.random()*4)]}}
let fw=[],tk=0,wind=0;
function loop(){if(!cv)return;const W=innerWidth,H=innerHeight;ctx.clearRect(0,0,W,H);
  if(document.hidden||document.getElementById('vazov')){raf=0;setTimeout(()=>{if(!raf&&cv)raf=requestAnimationFrame(loop)},1500);return}      /* 11. 12.: pod otvoreným Väzníkom (alebo skrytá karta) sa sneh nekreslí – kreslenie každú snímku brzdilo YouTube a pod. */
  if(!document.hidden){tk++;wind=Math.sin(tk/1100)*.25;
    if(kind==='nye'){if(tk%900===1&&fw.length<120){const x=W*(.35+Math.random()*.55),y=40+Math.random()*110,c=['#f3dca6','#e9e2d3','#e8c27a','#d9b56f'][Math.floor(Math.random()*4)];for(let i=0;i<40;i++){const a=i/40*6.28+Math.random()*.1,s=.4+Math.random()*1.3;fw.push({x,y,px:x,py:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}}
      ctx.lineCap='round';fw.forEach(p=>{p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;p.vy+=.013;p.vx*=.982;p.vy*=.985;p.l-=.01;ctx.globalAlpha=Math.max(0,p.l)*.25;ctx.strokeStyle=p.c;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(p.px-(p.x-p.px)*3,p.py-(p.y-p.py)*3);ctx.lineTo(p.x,p.y);ctx.stroke()});fw=fw.filter(p=>p.l>0)}
    P.forEach((p,i)=>{p.y+=p.vy;p.ph+=.006+p.z*.004;p.x+=Math.sin(p.ph)*(.12+p.z*.18)+wind*(.3+p.z*.6);p.rot+=.005+p.z*.008;p.fl+=.025;if(p.y>H+14||p.x<-30||p.x>W+30)P[i]=mk(false);
      if(kind==='xmas'){ctx.globalAlpha=.04+p.z*.08;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill()}
      else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(Math.cos(p.fl),1);ctx.globalAlpha=(kind==='east'?.22:.18)+p.z*.12;ctx.fillStyle=p.c;ctx.beginPath();
        if(kind==='east'){ctx.moveTo(0,-p.r);ctx.bezierCurveTo(p.r*.9,-p.r*.6,p.r*.6,p.r*.7,0,p.r);ctx.bezierCurveTo(-p.r*.6,p.r*.7,-p.r*.9,-p.r*.6,0,-p.r)}
        else{ctx.moveTo(0,-p.r*1.4);ctx.quadraticCurveTo(p.r*1.1,-p.r*.2,0,p.r*1.4);ctx.quadraticCurveTo(-p.r*1.1,-p.r*.2,0,-p.r*1.4)}
        ctx.fill();ctx.restore()}})}
  ctx.globalAlpha=1;raf=requestAnimationFrame(loop)}

// ---------- štýly ----------
const st=document.createElement('style');st.textContent=`
#ssnSky{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40}
.nwb,.mph2{position:relative}.ssnd{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:1}
.ssnd .ssg{position:absolute;left:0;top:-3px;width:100%;height:78px}
.ssnd .sscap{position:absolute;left:0;top:0;width:100%;height:26px}
.ssnd .ssc{position:absolute;top:0;right:0;width:260px;height:190px}
.ssb .ssh{animation:ssGl 10s ease-in-out infinite;animation-delay:var(--d)}
@keyframes ssGl{0%,100%{opacity:1}50%{opacity:.88}}
.ssb{animation:ssBl 10s ease-in-out infinite;animation-delay:var(--d)}@keyframes ssBl{0%,100%{filter:none}50%{filter:brightness(.95)}}
.sssw{animation:ssSw var(--sw,6s) ease-in-out infinite}@keyframes ssSw{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
.ssstar{animation:ssStar 14s ease-in-out infinite}@keyframes ssStar{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.82)}}
.ssspk{opacity:0;animation:ssSpk 9s ease-in-out infinite;animation-delay:var(--d);transform-box:fill-box;transform-origin:center}@keyframes ssSpk{0%,70%,100%{opacity:0;transform:scale(.3)}82%{opacity:.35;transform:scale(1)}}
.ssfrost{position:absolute;left:0;right:0;bottom:0;height:46px;background:linear-gradient(0deg,rgba(220,232,245,.07),transparent)}
.ssspark{position:absolute;inset:0;width:100%;height:100%}
.ssyr{position:absolute;right:20%;top:50%;transform:translateY(-50%);width:380px;height:118px}
.ssgl{right:2%!important;width:200px!important;height:160px!important;top:auto!important;bottom:0}
.ssbub{animation:ssBub 6s linear infinite;animation-delay:var(--d);opacity:0}@keyframes ssBub{0%{transform:translateY(0);opacity:0}15%{opacity:.45}100%{transform:translateY(-28px);opacity:0}}
.ssclink{opacity:0;animation:ssCl 12s ease-out infinite}@keyframes ssCl{0%,8%{opacity:0}12%{opacity:.35}30%,100%{opacity:0}}
.ssconf i{position:absolute;top:-12px;border-radius:1px;opacity:0;animation:ssCf var(--t) linear infinite;animation-delay:var(--d)}
@keyframes ssCf{0%{transform:translateY(0) rotate(0);opacity:0}8%{opacity:.3}100%{transform:translateY(240px) rotate(var(--r));opacity:0}}
.ssnd .sseast{width:240px;height:170px;top:-2px}
.ssbfs{position:absolute;inset:0;width:100%;height:100%}
.ssbf{animation:ssBf 70s linear infinite}.ssbf.b1{animation-duration:38s;animation-delay:-16s}
@keyframes ssBf{0%{transform:translate(-30px,110px)}25%{transform:translate(260px,60px)}50%{transform:translate(560px,100px)}75%{transform:translate(860px,40px)}100%{transform:translate(1240px,90px)}}
.ssbfw{animation:ssBfw .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes ssBfw{to{transform:scaleX(.55)}}
.ssmoon{position:absolute;right:9%;top:-30px;width:180px;height:180px;opacity:.72}
.sscloud{animation:ssCld 70s ease-in-out infinite alternate}@keyframes ssCld{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
.ssweb{position:absolute;left:0;top:0;width:120px;height:120px}
.ssnd .ssp{right:27%;width:60px;height:160px;top:0}
.ssspd,.ssthr{animation:ssBob 14s ease-in-out infinite}.ssthr{transform-origin:30px 0;animation-name:ssThr}
@keyframes ssBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}@keyframes ssThr{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.906)}}
.ssbats{position:absolute;inset:0;width:100%;height:100%}
.ssbat{animation:ssBat 60s linear infinite}.ssbat.b1{animation-duration:75s;animation-delay:-20s}.ssbat.b2{animation-duration:41s;animation-delay:-22s}.ssbat.b3{animation-duration:47s;animation-delay:-31s}
.sswing{animation:ssWing .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes ssWing{from{transform:scaleY(1)}to{transform:scaleY(.6)}}
@keyframes ssBat{0%{transform:translate(-40px,80px) scale(.75)}20%{transform:translate(240px,46px) scale(1)}45%{transform:translate(560px,92px) scale(.65)}70%{transform:translate(880px,34px) scale(.9)}100%{transform:translate(1260px,70px) scale(.75)}}
.sspump{position:absolute;right:31%;bottom:0;width:180px;height:80px}
.ssflk{animation:ssFlk 2.6s steps(1) infinite}@keyframes ssFlk{0%,100%{opacity:1}18%{opacity:.9}21%{opacity:1}57%{opacity:.94}60%{opacity:1}}
.ssglow{animation:ssGlw 7s ease-in-out infinite}@keyframes ssGlw{0%,100%{opacity:.8}45%{opacity:.9}55%{opacity:.75}}
.ssfog i{position:absolute;bottom:-26px;height:70px;width:70%;border-radius:50%;background:radial-gradient(closest-side,rgba(200,200,215,.08),transparent);animation:ssFog 60s ease-in-out infinite alternate}.ssfog i+i{left:35%;animation-duration:80s;animation-direction:alternate-reverse}
@keyframes ssFog{from{transform:translateX(-12%)}to{transform:translateX(12%)}}
html[data-ssn=hall] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(224,123,44,.22)}
html[data-ssn=xmas] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(158,59,59,.14)}
html[data-ssn=east] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(241,212,220,.1)}
html[data-ssn=nye] .nwb{box-shadow:inset 0 -70px 90px -70px rgba(232,194,122,.14)}
html[data-ssn=hall] .nwb .htr,html[data-ssn=nye] .nwb .htr{opacity:.45;transition:opacity .4s}
.ssk{position:absolute;left:0;right:0;top:0;height:20px;pointer-events:none;overflow:hidden;border-radius:18px 18px 0 0}
.sskx{position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(200,190,160,.18) 10%,rgba(200,190,160,.18) 90%,transparent) 0 3px/100% 1px no-repeat}
.sskx i{position:absolute;top:3px;width:4px;height:6px;margin-left:-2px;border-radius:0 0 3px 3px;box-shadow:0 0 6px 1px currentColor;animation:ssGl 10s ease-in-out infinite;animation-delay:var(--d);opacity:.7}
.sske{position:absolute;left:3%;width:94%;top:0;height:18px}
.sskh{position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(224,123,44,.6),transparent)}
.sskn{position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,#f3dca6,transparent);background-size:200% 100%;animation:ssSh 12s linear infinite}@keyframes ssSh{from{background-position:200% 0}to{background-position:-200% 0}}
#sbFoot{position:relative}.ssns{position:absolute;right:0;top:-30px;width:70px;height:46px;pointer-events:none}.ssns svg{width:100%;height:100%}
@media (max-width:700px){.ssnd .ssc,.ssnd .ssfir,.ssnd .sseast{width:130px;height:96px}.ssgl{width:110px!important;height:88px!important}.ssyr{right:30%;width:180px;height:56px}.ssmoon{width:100px;height:100px;right:3%;top:-16px}.ssnd .ssp{right:34%;width:36px;height:96px}.sspump{right:30%;width:100px;height:44px}.ssweb{width:64px;height:64px}}
@media (prefers-reduced-motion:reduce){.ssnd *,.ssk *{animation:none!important}.ssspk{opacity:.6}}
`;document.head.appendChild(st);
/* 12. 12. používateľ („zapína sa ventilátor“): sviatočné animácie (svetielka, trblietky…) bežali ďalej aj pod otvoreným Väzníkom, kde ich nevidno – pod Väzníkom sa zastavia */
{const ps=document.createElement('style');ps.textContent='html.vzopen *,html.vzopen *::before,html.vzopen *::after{animation-play-state:paused!important}';document.head.appendChild(ps);
  setInterval(()=>{const on=!!document.getElementById('vazov');if(document.documentElement.classList.contains('vzopen')!==on)document.documentElement.classList.toggle('vzopen',on)},1000);}
window.SEASON={pref,set(v){try{localStorage.setItem(KEY,v)}catch(e){}decorate()},cur,auto,NAMES};
let qd=0;const later=()=>{if(qd)return;qd=requestAnimationFrame(()=>{qd=0;decorate()})};const go=()=>{decorate();const m=document.getElementById('main');if(m)new MutationObserver(later).observe(m,{childList:true});const a=document.querySelector('aside');if(a)new MutationObserver(later).observe(a,{childList:true});setInterval(later,4000)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
