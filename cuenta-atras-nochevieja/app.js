/* utilidades comunes */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(cols,n){ if(RM) return; const cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
  const d=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*d; cv.height=innerHeight*d; const x=cv.getContext('2d'); x.scale(d,d);
  const P=[]; for(let i=0;i<(n||140);i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  let t=0; (function f(){ x.clearRect(0,0,innerWidth,innerHeight); P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<170) requestAnimationFrame(f); else cv.remove(); })(); }
async function shareText(t,btn){ try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(t); if(btn){ const o=btn.innerHTML; btn.innerHTML='✅ ¡Copiado!'; setTimeout(()=>btn.innerHTML=o,1800);} }catch(e){ prompt('Copia el texto:',t); } }
function waLink(t){ return 'https://wa.me/?text='+encodeURIComponent(t); }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function dayNum(){ const d=new Date(); return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5); }
let _ac=null; function beep(f=660,ms=120,type='sine',vol=.08){ try{ _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const o=_ac.createOscillator(),g=_ac.createGain(); o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(_ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,_ac.currentTime+ms/1000);o.stop(_ac.currentTime+ms/1000+.02);}catch(e){} }
function shuffle(a,r=Math.random){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }


(function(){"use strict";
const localTZ=Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Madrid';
const zoneSel=$('#zone');
function tz(){return zoneSel.value==='local'?localTZ:zoneSel.value;}
const fmtCache={};
function parts(ms,z){
 if(!fmtCache[z])fmtCache[z]=new Intl.DateTimeFormat('en-GB',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const o={};fmtCache[z].formatToParts(new Date(ms)).forEach(p=>{if(p.type!=='literal')o[p.type]=+p.value;});return o;
}
function newYear(y,z){
 const guess=Date.UTC(y,0,1,0,0,0);let t=guess;
 for(let i=0;i<3;i++){const p=parts(t,z);const wall=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);t+=guess-wall;}
 return t;
}
let ac=null,sound=false;
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();}catch(e){}return ac;}
function bell(quarter){
 const a=audio();if(!a)return;const now=a.currentTime,base=quarter?784:196;
 const partials=quarter?[[1,1],[2,.35],[3,.15]]:[[.5,.5],[1,1],[1.19,.55],[1.5,.4],[2,.45],[2.5,.2],[3,.12]];
 partials.forEach(([r,v])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=base*r;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.16*v,now+.008);g.gain.exponentialRampToValueAtTime(.0001,now+(quarter?1.1:2.8));o.connect(g);g.connect(a.destination);o.start(now);o.stop(now+3);});
}
let toastT;function toast(s){$('#toast').textContent=s;clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').textContent='',2600);}
const pad=n=>String(n).padStart(2,'0');
function setNum(id,v){const e=$(id);if(e.textContent!==v){e.textContent=v;e.classList.remove('tick');void e.offsetWidth;if(!RM)e.classList.add('tick');}}
let eaten=0,practiceTimers=[],practicing=false;
const grapes=$('#grapes');
for(let i=0;i<12;i++){const b=document.createElement('button');b.type='button';b.className='grape';b.textContent=i+1;b.setAttribute('aria-label','Uva '+(i+1));b.addEventListener('click',()=>{if(i===eaten){eaten++;renderGrapes();if(eaten===12){confetti(['#f2c96d','#ff6fae','#fff7e6'],90);}}});grapes.appendChild(b);}
function renderGrapes(){[...grapes.children].forEach((b,i)=>{b.classList.toggle('on',i<eaten);b.setAttribute('aria-pressed',i<eaten?'true':'false');});}
function stopPractice(){practiceTimers.forEach(clearTimeout);practiceTimers=[];practicing=false;$('#practice').textContent='▶ Ensayar campanadas';}
function resetGrapes(){stopPractice();eaten=0;renderGrapes();$('#bellStatus').textContent='Preparadas: 0 de 12 uvas.';}
$('#resetGrapes').onclick=resetGrapes;
$('#practice').onclick=()=>{
 if(practicing){stopPractice();$('#bellStatus').textContent='Ensayo detenido.';return;}
 resetGrapes();audio();practicing=true;$('#practice').textContent='■ Detener ensayo';
 for(let i=0;i<4;i++)practiceTimers.push(setTimeout(()=>{bell(true);$('#bellStatus').textContent='Cuarto '+(i+1)+' de 4… ¡prepara las uvas!';},i*1000));
 for(let i=0;i<12;i++)practiceTimers.push(setTimeout(()=>{bell(false);$('#bellStatus').textContent='Campanada '+(i+1)+' de 12 · Uvas tomadas: '+eaten;},(5+i*2)*1000));
 practiceTimers.push(setTimeout(()=>{stopPractice();$('#bellStatus').textContent='¡Fin del ensayo! Has tomado '+eaten+' de 12 uvas.';burst(innerWidth/2,innerHeight/3);},(5+24)*1000));
};
$('#sound').onclick=()=>{sound=!sound;if(sound){audio();bell(true);} $('#sound').setAttribute('aria-pressed',String(sound));$('#sound').textContent=sound?'🔔 Sonido activado':'🔕 Activar sonido';toast(sound?'Las campanadas sonarán al llegar el Año Nuevo':'Sonido desactivado');};
if(!document.documentElement.requestFullscreen)$('#fs').hidden=true;
$('#fs').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else{const p=$('#hero').requestFullscreen();if(p&&p.catch)p.catch(()=>toast('No se pudo abrir la pantalla completa'));}};

const cv=$('#sky'),cx=cv.getContext('2d');let W=0,H=0,particles=[],stars=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,p:Math.random()*6}));}
addEventListener('resize',resize);resize();
const colors=['#f2c96d','#ff6fae','#8de7ff','#fff7e6','#b99cff'];
function burst(x,y){if(RM)return;const c=colors[Math.floor(Math.random()*colors.length)];for(let i=0;i<70;i++){const a=i/70*Math.PI*2,v=1.2+Math.random()*3.4;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c:i%4?c:'#fff7e6'});}}
function randomBurst(){burst(W*(.1+Math.random()*.8),H*(.08+Math.random()*.4));}
$('#fire').onclick=()=>{randomBurst();setTimeout(randomBurst,250);setTimeout(randomBurst,500);};
function frame(t){cx.clearRect(0,0,W,H);for(const s of stars){cx.globalAlpha=.35+.35*Math.sin(t/900+s.p);cx.fillStyle='#fff7e6';cx.beginPath();cx.arc(s.x,s.y,s.r,0,7);cx.fill();}
 particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.035;p.life-=.012;cx.globalAlpha=Math.max(0,p.life);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();}cx.globalAlpha=1;if(!RM)requestAnimationFrame(frame);}
requestAnimationFrame(frame);
setInterval(()=>{if(!document.hidden)randomBurst();},2800);
setTimeout(()=>{burst(W*.15,H*.22);burst(W*.85,H*.18);},300);

const cities=[['Madrid','Europe/Madrid'],['Canarias','Atlantic/Canary'],['Buenos Aires','America/Argentina/Buenos_Aires'],['Ciudad de México','America/Mexico_City'],['Tokio','Asia/Tokyo']];
function targetInfo(now,z){
 const p=parts(now,z),start=newYear(p.year,z);
 if(now>=start&&now<start+10*60*1000)return {year:p.year,target:start,celebrating:true};
 const y=p.year+1;return {year:y,target:newYear(y,z),celebrating:false};
}
function remaining(ms){const s=Math.max(0,Math.ceil(ms/1000));return {d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60,total:s};}
let lastEvent='',currentYear=0;
function tick(){
 const now=Date.now(),z=tz(),info=targetInfo(now,z),y=info.year;
 if(y!==currentYear){currentYear=y;$('#year').textContent=y;$('#wishYear').textContent=y;loadWishes();}
 const r=remaining(info.target-now);
 setNum('#d',pad(r.d));setNum('#h',pad(r.h));setNum('#m',pad(r.m));setNum('#s',pad(r.s));
 const p=parts(now,z);
 $('#hand').setAttribute('transform','rotate('+(p.second*6)+' 60 60)');
 const status=info.celebrating?'¡Feliz Año Nuevo '+y+'! 🎉':r.total<=10?'¡'+r.total+'…!':'Hora actual: '+pad(p.hour)+':'+pad(p.minute)+':'+pad(p.second)+' · '+zoneSel.selectedOptions[0].textContent;
 if($('#status').textContent!==status)$('#status').textContent=status;
 const prev=newYear(y-1,z),pct=Math.min(100,Math.max(0,(now-prev)/(info.target-prev)*100));
 $('#prog').style.width=pct.toFixed(2)+'%';
 $('#progressText').textContent=info.celebrating?'Empieza un nuevo año.':'Ha pasado el '+pct.toLocaleString('es-ES',{maximumFractionDigits:1})+' % de '+(y-1)+'.';
 $('#eyebrow').textContent=info.celebrating?'¡Bienvenido, '+y+'!':'Despide '+p.year;
 // Cuatro cuartos antes de medianoche y doce campanadas desde las 00:00.
 const next=newYear(p.year+1,z),cur=newYear(p.year,z);
 let ev=null;
 const before=Math.ceil((next-now)/1000),after=Math.floor((now-cur)/1000);
 if(before===16||before===12||before===8||before===4)ev={key:next+'-q'+before,q:true};
 else if(after>=0&&after<36&&after%3===0)ev={key:cur+'-b'+after,q:false,n:after/3+1};
 if(ev&&ev.key!==lastEvent){lastEvent=ev.key;if(sound)bell(ev.q);if(!ev.q){$('#bellStatus').textContent='Campanada '+ev.n+' de 12 · Uvas tomadas: '+eaten;randomBurst();if(ev.n===1)confetti(colors,140);}}
 $('#world').innerHTML=cities.map(([name,zone])=>{const q=parts(now,zone),it=targetInfo(now,zone),rr=remaining(it.target-now);return '<li><span>'+name+'<small>'+(it.celebrating?'¡Feliz '+it.year+'!':'Faltan '+rr.d+' d '+rr.h+' h '+rr.m+' min')+'</small></span><b>'+pad(q.hour)+':'+pad(q.minute)+':'+pad(q.second)+'</b></li>';}).join('');
}
try{const saved=localStorage.getItem('nochevieja-zona');if(saved&&[...zoneSel.options].some(o=>o.value===saved))zoneSel.value=saved;}catch(e){}
zoneSel.addEventListener('change',()=>{try{localStorage.setItem('nochevieja-zona',zoneSel.value);}catch(e){}tick();});

let wishes=[];
function wkey(){return 'nochevieja-propositos-'+currentYear;}
function loadWishes(){try{wishes=JSON.parse(localStorage.getItem(wkey())||'[]');if(!Array.isArray(wishes))wishes=[];}catch(e){wishes=[];}renderWishes();}
function saveWishes(){try{localStorage.setItem(wkey(),JSON.stringify(wishes));}catch(e){toast('No se pudo guardar en este navegador');}renderWishes();}
function renderWishes(){const ul=$('#wishes');ul.textContent='';if(!wishes.length){const li=document.createElement('li');li.textContent='Todavía no has añadido ningún propósito.';li.style.color='var(--muted)';ul.appendChild(li);return;}
 wishes.forEach((w,i)=>{const li=document.createElement('li'),lab=document.createElement('label'),cb=document.createElement('input'),sp=document.createElement('span'),del=document.createElement('button');
 cb.type='checkbox';cb.checked=!!w.done;sp.textContent=w.text;if(w.done)sp.className='done';cb.onchange=()=>{w.done=cb.checked;saveWishes();};
 del.type='button';del.className='del';del.textContent='×';del.setAttribute('aria-label','Borrar propósito');del.onclick=()=>{wishes.splice(i,1);saveWishes();};
 lab.append(cb,sp);li.append(lab,del);ul.appendChild(li);});}
$('#wishForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#wish').value.trim();if(!v)return;if(wishes.length>=30){toast('Máximo 30 propósitos');return;}wishes.push({text:v,done:false});$('#wish').value='';saveWishes();});
async function copy(text){try{await navigator.clipboard.writeText(text);toast('Copiado');}catch(e){const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}t.remove();toast(ok?'Copiado':'No se pudo copiar');}}
$('#copyWishes').onclick=()=>{if(!wishes.length){toast('Añade primero un propósito');return;}copy('Mis propósitos para '+currentYear+':\n'+wishes.map(w=>(w.done?'✓ ':'• ')+w.text).join('\n'));};
$('#share').onclick=async()=>{const url='https://ivanmiazoso.github.io/cuenta-atras-nochevieja/';if(navigator.share){try{await navigator.share({title:'Cuenta atrás para Año Nuevo',url});return;}catch(e){if(e.name==='AbortError')return;}}copy(url);};
tick();setInterval(tick,250);
})();
