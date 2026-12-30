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


const el=id=>document.getElementById(id);
let mode='manana',lastKey='';
const pad=n=>String(n).padStart(2,'0');
function zone(){const v=el('tz').value;return v==='local'?Intl.DateTimeFormat().resolvedOptions().timeZone:v;}
function parts(date,z=zone()){
 const o={};new Intl.DateTimeFormat('en-GB',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date).forEach(p=>{if(p.type!=='literal')o[p.type]=Number(p.value);});return o;
}
function zoned(y,m,d,h=0,mi=0,z=zone()){
 const guess=Date.UTC(y,m-1,d,h,mi,0);let t=guess;
 for(let i=0;i<3;i++){const p=parts(new Date(t),z);const shown=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);t+=guess-shown;}
 return new Date(t);
}
// La temporada termina al finalizar el 6 de enero en la zona elegida.
function seasonYear(now=new Date()){const p=parts(now);return p.month===1&&p.day<=6?p.year:p.year+1;}
function eventDate(y,k=mode){
 if(k==='cabalgata')return zoned(y,1,5,0,0);
 if(k==='noche')return zoned(y,1,5,20,0);
 return zoned(y,1,6,Number(el('wake').value),0);
}
function fmtDate(d,opts={weekday:'long',day:'numeric',month:'long'}){
 return new Intl.DateTimeFormat('es-ES',{timeZone:zone(),...opts}).format(d);
}
function full(d){return fmtDate(d,{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});}
function remainingText(ms){if(ms<=0)return '';const days=Math.floor(ms/86400000);if(days>=1)return 'Faltan '+days+(days===1?' día':' días');const h=Math.floor(ms/3600000);if(h>=1)return 'Faltan '+h+(h===1?' hora':' horas');return 'Queda menos de una hora';}
function tick(){
 const now=new Date(),y=seasonYear(now),p=parts(now),target=eventDate(y,mode);
 let diff=target-now;
 const names={manana:'la mañana de Reyes',cabalgata:'el día de la cabalgata',noche:'la noche de Reyes'};
 el('season').textContent='REYES MAGOS '+y;
 let message='';
 if(diff<=0){
   diff=0;
   if(p.month===1&&p.day===6)message='¡Hoy es el Día de Reyes! Que disfrutes de tus regalos.';
   else if(mode==='cabalgata')message='¡Hoy es el día de la cabalgata! Consulta el horario de tu localidad.';
   else message='¡Es la noche de Reyes! Ya solo queda esperar a mañana.';
 }
 el('targetText').textContent=diff>0?'Hasta '+names[mode]+' · '+full(target):message;
 const s=Math.ceil(diff/1000);
 el('days').textContent=pad(Math.floor(s/86400));
 el('hours').textContent=pad(Math.floor(s%86400/3600));
 el('mins').textContent=pad(Math.floor(s%3600/60));
 el('secs').textContent=pad(s%60);
 const today=Date.UTC(p.year,p.month-1,p.day),six=Date.UTC(y,0,6),nights=Math.round((six-today)/86400000);
 el('sleeps').textContent=nights<=0?'🌟 ¡Feliz Día de Reyes! 🌟':nights===1?'🛏️ ¡Solo queda 1 noche para dormir!':'🛏️ Quedan '+nights+' noches para dormir';
 const key=[y,zone(),el('wake').value,p.day,p.month,Math.floor(now/60000)].join('|');
 if(key!==lastKey){lastKey=key;renderTimeline(y,now);}
 el('zoneNote').textContent='Hora de referencia: '+zone().replaceAll('_',' ')+'. Después del 6 de enero, la cuenta pasa automáticamente al año siguiente.';
}
function renderTimeline(y,now){
 const data=[
 [zoned(y,1,5,0), '5 de enero','🎂 Día de la cabalgata','Las carrozas recorren las calles y reparten caramelos. Consulta el horario y el recorrido en tu localidad.'],
 [zoned(y,1,5,20),'5 de enero','🌙 Noche de Reyes','Una buena hora para dejar preparados los zapatos y algo de agua para los camellos. Hora orientativa: 20:00.'],
 [zoned(y,1,6,Number(el('wake').value)),'6 de enero','🎁 Día de Reyes','¡Llegó la mañana! Toca descubrir los regalos y compartir el roscón de Reyes.']
 ];
 const box=el('timeline');box.innerHTML='';
 data.forEach(([d,date,title,text],i)=>{
 const el=document.createElement('article');el.className='event';
 const a=document.createElement('span');a.className='date';a.textContent=date;
 const h=document.createElement('h3');h.textContent=title;
 const p=document.createElement('p');p.textContent=text;
 const w=document.createElement('span');w.className='when';
 const dp=parts(d),np=parts(now);const same=dp.year===np.year&&dp.month===np.month&&dp.day===np.day;
 w.textContent=same?'¡Es hoy!':d>now?fmtDate(d,{weekday:'long'})+' · '+remainingText(d-now).toLowerCase():'Ya ha pasado';
 if(d>now&&!same&&d-now<86400000)w.textContent=fmtDate(d,{weekday:'long'})+' · queda menos de un día';
 el.append(a,h,p,w);box.appendChild(el);
 });
}
document.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{mode=b.dataset.target;document.querySelectorAll('[data-target]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));});el('wake').disabled=mode!=='manana';tick();});
el('tz').onchange=()=>{lastKey='';tick();};
el('wake').onchange=()=>{lastKey='';tick();};
function celebrate(){confetti(['#ffd447','#ef765f','#7b6bd6','#6cc5b4','#203a70'],160);}
el('party').onclick=celebrate;
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(el('contador').requestFullscreen)await el('contador').requestFullscreen();else el('status').textContent='Tu navegador no permite activar la pantalla completa.';}catch(e){el('status').textContent='No se pudo activar la pantalla completa.';}};
el('ics').onclick=()=>{
 const y=seasonYear();const day=mode==='manana'?6:5;
 const title=mode==='manana'?'Día de Reyes':mode==='cabalgata'?'Cabalgata de Reyes':'Noche de Reyes';
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ya casi llegan//Reyes//ES','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:reyes-'+mode+'-'+y+'@ivanmiazoso.github.io','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+y+'01'+pad(day),'DTEND;VALUE=DATE:'+y+'01'+pad(day+1),'SUMMARY:'+title,'END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const u=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='reyes-'+y+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
 el('status').textContent='Archivo de calendario descargado: '+title+' '+y+'.';
};

const defaults=['Escribir la carta a los Reyes Magos','Comprobar el horario de la cabalgata','Encargar o preparar el roscón','Dejar los zapatos preparados','Preparar agua para los camellos'];
const KEY='cuenta-atras-reyes-'+seasonYear();
function initial(){return defaults.map((text,i)=>({id:String(i),text,done:false}));}
let tasks=initial();
try{const saved=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(saved))tasks=saved.filter(t=>t&&typeof t.text==='string');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(tasks));}catch(e){}}
function renderTasks(){
 const ul=el('tasks');ul.innerHTML='';
 tasks.forEach((t,i)=>{const li=document.createElement('li');if(t.done)li.className='done';
 const l=document.createElement('label'),c=document.createElement('input'),sp=document.createElement('span');
 c.type='checkbox';c.checked=!!t.done;sp.textContent=t.text;
 c.onchange=()=>{t.done=c.checked;save();renderTasks();if(tasks.length&&tasks.every(x=>x.done))celebrate();};
 l.append(c,sp);
 const b=document.createElement('button');b.type='button';b.className='del noprint';b.textContent='×';b.setAttribute('aria-label','Eliminar: '+t.text);
 b.onclick=()=>{tasks.splice(i,1);save();renderTasks();};li.append(l,b);ul.appendChild(li);});
 const done=tasks.filter(t=>t.done).length,pc=tasks.length?Math.round(done/tasks.length*100):0;
 el('progress').firstElementChild.style.width=pc+'%';el('progress').setAttribute('aria-valuenow',String(pc));
 el('progressText').textContent=tasks.length?done+' de '+tasks.length+' preparativos completados':'Añade tu primer preparativo.';
}
el('addTask').onsubmit=e=>{e.preventDefault();const v=el('newTask').value.trim();if(!v)return;tasks.push({id:String(Date.now()),text:v,done:false});el('newTask').value='';save();renderTasks();};
el('resetTasks').onclick=()=>{tasks=initial();save();renderTasks();};
el('printTasks').onclick=()=>window.print();
renderTasks();tick();setInterval(tick,1000);document.addEventListener('visibilitychange',tick);
