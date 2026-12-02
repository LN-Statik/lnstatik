/* LNholz – po prihlásení ponúkne inštaláciu aplikácie (Android, tablet, PC; na iPhone/iPad návod) */
(function(){
let EV=null,shown=false;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: window-controls-overlay)').matches||navigator.standalone===true;
const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const iosSafari=()=>ios()&&/Safari/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
const snoozed=()=>{try{const t=+localStorage.getItem('lns_inst_no')||0;return Date.now()-t<14*864e5}catch(e){return false}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();EV=e;tryShow()});
addEventListener('appinstalled',()=>{EV=null;hide();try{localStorage.setItem('lns_inst_no',String(Date.now()+3650*864e5))}catch(e){}});
const ICON='<img src="icons/icon-192.png?v=2" alt="" width="44" height="44">';
function hide(){const b=document.getElementById('instb');if(b){b.classList.remove('on');setTimeout(()=>b.remove(),250)}}
function card(html){let b=document.getElementById('instb');if(!b){b=document.createElement('div');b.id='instb';document.body.appendChild(b)}b.innerHTML=html;requestAnimationFrame(()=>b.classList.add('on'))}
function tryShow(){if(shown||standalone()||snoozed()||!(window.AUTH&&AUTH.ok)||document.getElementById('mroot'))return;
  const edgeA=/Android/.test(navigator.userAgent)&&/EdgA/.test(navigator.userAgent);
  if(edgeA){shown=true;card(`${ICON}<div class="instt"><b>Nainštaluj si LNholz cez Chrome</b><span>Edge na Androide pridá na plochu len odkaz so značkou Edge. Otvor <b>app.lnstatik.sk</b> v <b>Google Chrome</b> a daj <b>⋮ → Inštalovať aplikáciu</b>.</span></div><div class="insta"><button class="btn sm" onclick="INST.no()">Rozumiem</button></div>`);return}
  if(EV){shown=true;card(`${ICON}<div class="instt"><b>Nainštaluj si aplikáciu LNholz</b><span>Otvorí sa rýchlo z plochy, na celú obrazovku – ako bežná aplikácia.</span></div><div class="insta"><button class="btn sm" onclick="INST.no()">Teraz nie</button><button class="btn p sm" onclick="INST.go()">Inštalovať</button></div>`)}
  else if(iosSafari()){shown=true;card(`${ICON}<div class="instt"><b>Pridaj si LNholz na plochu</b><span>Ťukni na <svg viewBox="0 0 24 24" class="insh"><path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> <b>Zdieľať</b> dole v Safari a vyber <b>Pridať na plochu</b>.</span></div><div class="insta"><button class="btn sm" onclick="INST.no()">Rozumiem</button></div>`)}}
window.INST={
  /* stav pre tlačidlo „Inštalovať“ v LNholz (3. 12.): installed = beží ako appka; can = dá sa nainštalovať hneď; ios = návod Safari; manual = asi už nainštalovaná / prehliadač nepodporuje */
  state(){return standalone()?'installed':EV?'can':iosSafari()?'ios':'manual'},
  async click(){const st=INST.state();if(st==='installed')return st;if(st==='can'){await INST.go();return st}
    shown=true;if(st==='ios')card(`${ICON}<div class="instt"><b>Pridaj si LNholz na plochu</b><span>Ťukni na <svg viewBox="0 0 24 24" class="insh"><path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> <b>Zdieľať</b> dole v Safari a vyber <b>Pridať na plochu</b>.</span></div><div class="insta"><button class="btn sm" onclick="INST.no()">Rozumiem</button></div>`);
    else card(`${ICON}<div class="instt"><b>LNholz je už asi nainštalovaná</b><span>Otvor ju z plochy alebo zo Štartu. Ak tam nie je: v Chrome alebo Edge klikni vpravo v paneli adresy na ikonu <b>Inštalovať</b> (alebo <b>⋮ → Inštalovať aplikáciu</b>).</span></div><div class="insta"><button class="btn sm" onclick="INST.no()">Rozumiem</button></div>`);
    const b=document.getElementById('instb');if(b)b.classList.add('ask');return st},
  async go(){if(!EV)return;hide();EV.prompt();try{const r=await EV.userChoice;if(r&&r.outcome!=='accepted')INST.no(true)}catch(e){}EV=null},
  no(q){try{localStorage.setItem('lns_inst_no',String(Date.now()))}catch(e){}if(!q)hide()}};
// po prihlásení chvíľu počkaj, nech to neruší pri štarte
setInterval(()=>{if(window.AUTH&&AUTH.ok&&!shown){if(!tryShow.t)tryShow.t=Date.now();if(Date.now()-tryShow.t>4000)tryShow()}},1000);
const css=document.createElement('style');css.textContent=`
html.vz-on #instb:not(.ask){display:none!important}#instb.ask{z-index:2147483000}#instb{position:fixed;left:50%;bottom:20px;z-index:1750;transform:translate(-50%,24px);opacity:0;transition:opacity .25s,transform .25s;width:min(520px,calc(100vw - 24px));box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:0 20px 50px -18px rgba(0,0,0,.6)}
#instb.on{opacity:1;transform:translate(-50%,0)}
#instb img{border-radius:11px;flex:none}
.instt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.instt>b{font-size:14.5px}.instt span{font-size:12.5px;color:var(--muted);line-height:1.45}.instt span b{color:var(--ink);font-weight:600}
.insh{width:15px;height:15px;vertical-align:-3px;fill:none;stroke:#4A8BE8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.insta{display:flex;gap:6px;flex:none}
html.va-on #instb{bottom:80px}
@media(max-width:560px){#instb{flex-wrap:wrap;bottom:12px}.insta{width:100%;justify-content:flex-end}}
@media(prefers-reduced-motion:reduce){#instb{transition:none}}`;
document.head.appendChild(css);
})();
