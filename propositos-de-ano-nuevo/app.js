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


const CATS=['Salud','Mente','Dinero','Personas','Hogar','Diversión'];
const IDEAS=[
['🚶','Salud','Caminar al menos 30 minutos','habit'],
['💧','Salud','Beber agua al levantarme','habit'],
['😴','Salud','Acostarme antes de las 23:30','habit'],
['🧘','Salud','Hacer 10 minutos de estiramientos','habit'],
['📚','Mente','Leer 20 páginas','habit'],
['🗣️','Mente','Practicar otro idioma 15 minutos','habit'],
['📖','Mente','Leer 12 libros durante el año','goal',12,'libros'],
['📵','Mente','Pasar una hora sin mirar el móvil','habit'],
['🪙','Dinero','Ahorrar para un proyecto personal','goal',1200,'euros'],
['🧾','Dinero','Anotar todos mis gastos del día','habit'],
['☕','Dinero','Preparar el desayuno en casa','habit'],
['☎️','Personas','Llamar a alguien de mi familia','goal',24,'llamadas'],
['🤝','Personas','Hacer un gesto amable con alguien','habit'],
['🍽️','Personas','Organizar comidas con amigos','goal',12,'comidas'],
['🧹','Hogar','Ordenar durante 10 minutos','habit'],
['🪴','Hogar','Cuidar mis plantas','habit'],
['♻️','Hogar','Dar o vender cosas que ya no uso','goal',30,'objetos'],
['🍳','Diversión','Cocinar recetas nuevas','goal',12,'recetas'],
['🗺️','Diversión','Visitar lugares que no conozco','goal',6,'lugares'],
['🎨','Diversión','Dedicar tiempo a crear algo','habit'],
['🎵','Diversión','Practicar música durante 15 minutos','habit'],
['🏃','Salud','Correr mis primeros kilómetros','goal',100,'km'],
['✍️','Mente','Escribir tres cosas que agradezco','habit'],
['🎬','Diversión','Ver películas que tenía pendientes','goal',12,'películas']
];
const KEY='proposito-ano-nuevo-v1',RKEY='proposito-ano-nuevo-balance';
let data=[];
try{const d=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(d))data=d.filter(x=>x&&typeof x.title==='string'&&CATS.includes(x.cat));}catch(e){}
data.forEach(x=>{if(!x.days||typeof x.days!=='object')x.days={};});
let filter='Todos',ideaFilter='Todos';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d;};
const num=n=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:2});
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){$('#msg').textContent='Este navegador no permite guardar los datos. Descarga tu lista para conservarla.';}}
function streak(x){let n=x.days[key(ago(0))]?0:1,s=0;while(x.days[key(ago(n))]){s++;n++;}return s;}
const complete=x=>x.type==='goal'&&x.count>=x.target;
function add(title,cat,type,target,unit){
 title=title.trim();if(!title)return false;
 if(data.some(x=>x.title.toLowerCase()===title.toLowerCase())){$('#msg').textContent='Ya tienes este propósito en tu jardín.';return false;}
 if(type==='goal'&&(!Number.isFinite(target)||target<1||target>10000)){$('#msg').textContent='Indica una cantidad entre 1 y 10.000.';return false;}
 data.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),title:title,cat:cat,type:type,target:type==='goal'?target:0,count:0,unit:unit||'veces',days:{}});
 $('#msg').textContent='';filter='Todos';save();render();return true;
}
function render(){
 const today=key(new Date());
 const habits=data.filter(x=>x.type==='habit');
 const doneToday=habits.filter(x=>x.days[today]).length;
 $('#sTotal').textContent=data.length;$('#sToday').textContent=doneToday+'/'+habits.length;$('#sDone').textContent=data.filter(complete).length;
 const actions=data.reduce((s,x)=>s+(x.type==='habit'?Object.keys(x.days).length:Math.min(x.count,x.target)/x.target),0);
 let weekDone=0;habits.forEach(x=>{for(let n=0;n<7;n++)if(x.days[key(ago(n))])weekDone++;});
 const pct=data.length?Math.round(100*data.reduce((s,x)=>s+(x.type==='goal'?Math.min(1,x.count/x.target):[0,1,2,3,4,5,6].filter(n=>x.days[key(ago(n))]).length/7),0)/data.length):0;
 $('#growthBar').style.width=pct+'%';
 $('#growthText').textContent=!data.length?'Tu jardín está listo para la primera semilla.':!actions?'Marca tu primer avance para que empiece a crecer.':'Tu jardín: '+pct+' % · cuenta los hábitos de los últimos 7 días y el avance de tus objetivos.';
 $('#filters').innerHTML=['Todos',...CATS.filter(c=>data.some(x=>x.cat===c))].map(c=>'<button type="button" data-filter="'+esc(c)+'" class="'+(filter===c?'on':'')+'">'+esc(c)+'</button>').join('');
 const shown=data.filter(x=>filter==='Todos'||x.cat===filter);
 $('#list').innerHTML=shown.length?shown.map(x=>{
 let body='';
 if(x.type==='habit'){
  body='<div class="week">';
  for(let n=6;n>=0;n--){const d=ago(n),k=key(d),on=!!x.days[k];body+='<button type="button" class="checkday noprint '+ (on?'done ':'')+(n===0?'today':'')+'" data-toggle="'+x.id+'" data-day="'+k+'" aria-pressed="'+on+'" aria-label="'+esc(x.title+': '+d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'}))+'">'+ (n===0?'Hoy':d.toLocaleDateString('es-ES',{weekday:'short'}).replace('.',''))+'<b>'+(on?'✓':d.getDate())+'</b></button>';}
  const st=streak(x);body+='</div><div class="meta"><span>🔥 Racha: '+st+(st===1?' día':' días')+'</span><span>Total: '+Object.keys(x.days).length+(Object.keys(x.days).length===1?' día':' días')+'</span></div>';
 }else{
  const p=Math.min(100,Math.round(x.count/x.target*100));
  body='<div class="goalbar"><i style="width:'+p+'%"></i></div><div class="meta"><span>'+num(x.count)+' / '+num(x.target)+' '+esc(x.unit)+' · '+p+' %'+(complete(x)?' 🌸 ¡Conseguido!':'')+'</span><div class="counter noprint"><form data-add="'+x.id+'"><input type="number" min="0.01" max="10000" step="any" value="1" aria-label="Cantidad que añadir"><button class="btn soft" type="submit">Sumar</button></form><button class="btn soft" type="button" data-minus="'+x.id+'" aria-label="Restar uno" '+(x.count?'':'disabled')+'>−1</button></div></div>';
 }
 return '<article class="item '+(complete(x)?'complete':'')+'"><div class="itemtop"><span class="tag">'+esc(x.cat)+'</span><button type="button" class="remove noprint" data-remove="'+x.id+'">Eliminar</button></div><h3>'+esc(x.title)+'</h3>'+body+'</article>';
 }).join(''):'<div class="empty"><span>🌱</span>Aún no hay propósitos aquí. Elige una idea o escribe el tuyo.</div>';
 $('#ideaFilters').innerHTML=['Todos',...CATS].map(c=>'<button type="button" data-ideafilter="'+c+'" class="'+(ideaFilter===c?'on':'')+'">'+c+'</button>').join('');
 $('#ideaGrid').innerHTML=IDEAS.map((x,i)=>{if(ideaFilter!=='Todos'&&x[1]!==ideaFilter)return '';const added=data.some(d=>d.title===x[2]);return '<button type="button" class="idea '+(added?'added':'')+'" data-idea="'+i+'" '+(added?'disabled':'')+'><span class="ic">'+x[0]+'</span><span><b>'+esc(x[2])+'</b><small>'+x[1]+' · '+(added?'Añadido ✓':x[3]==='habit'?'Hábito diario':'Objetivo')+'</small></span></button>';}).join('');
 document.querySelectorAll('[data-idea]').forEach(b=>{if(b.disabled)b.style.cursor='default';});
}
function addIdea(i){const x=IDEAS[i];return add(x[2],x[1],x[3],x[4]||0,x[5]);}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-toggle]');
 if(t){const x=data.find(d=>d.id===t.dataset.toggle);if(x.days[t.dataset.day])delete x.days[t.dataset.day];else x.days[t.dataset.day]=true;save();render();
  const today=key(new Date()),h=data.filter(d=>d.type==='habit');if(x.days[today]&&t.dataset.day===today&&h.every(d=>d.days[today]))confetti(['#527d4b','#e87562','#f4bd83'],90);return;}
 const m=e.target.closest('[data-minus]');if(m){const x=data.find(d=>d.id===m.dataset.minus);x.count=Math.max(0,Math.round((x.count-1)*100)/100);save();render();return;}
 const r=e.target.closest('[data-remove]');if(r){const x=data.find(d=>d.id===r.dataset.remove);if(confirm('¿Eliminar «'+x.title+'»?')){data=data.filter(d=>d!==x);if(!data.some(d=>d.cat===filter))filter='Todos';save();render();}return;}
 const f=e.target.closest('[data-filter]');if(f){filter=f.dataset.filter;render();return;}
 const g=e.target.closest('[data-ideafilter]');if(g){ideaFilter=g.dataset.ideafilter;render();return;}
 const i=e.target.closest('[data-idea]');if(i){addIdea(+i.dataset.idea);return;}
});
$('#list').addEventListener('submit',e=>{
 const f=e.target.closest('[data-add]');if(!f)return;e.preventDefault();
 const x=data.find(d=>d.id===f.dataset.add),v=Number(f.querySelector('input').value);
 if(!Number.isFinite(v)||v<=0||v>10000)return;
 const before=complete(x);x.count=Math.round((x.count+v)*100)/100;save();render();
 if(!before&&complete(x))confetti(['#527d4b','#e87562','#f4bd83'],140);
});
$('#cat').innerHTML=CATS.map(c=>'<option>'+c+'</option>').join('');
$('#type').onchange=()=>$('#goalFields').classList.toggle('hidden',$('#type').value!=='goal');
$('#form').onsubmit=e=>{e.preventDefault();if(add($('#title').value,$('#cat').value,$('#type').value,Number($('#target').value),$('#unit').value.trim()||'veces')){$('#title').value='';$('#mis').scrollIntoView({behavior:RM?'auto':'smooth'});}};
$('#random').onclick=()=>{const free=IDEAS.map((x,i)=>i).filter(i=>!data.some(d=>d.title===IDEAS[i][2])&&(ideaFilter==='Todos'||IDEAS[i][1]===ideaFilter));if(free.length){const i=free[Math.floor(Math.random()*free.length)];addIdea(i);$('#mis').scrollIntoView({behavior:RM?'auto':'smooth'});}};
let reviews={};try{reviews=JSON.parse(localStorage.getItem(RKEY)||'{}')||{};}catch(e){}
$$('[data-review]').forEach(t=>{t.value=reviews[t.dataset.review]||'';t.addEventListener('input',()=>{reviews[t.dataset.review]=t.value;try{localStorage.setItem(RKEY,JSON.stringify(reviews));}catch(e){}});});
$('#print').onclick=()=>print();
$('#download').onclick=()=>{
 let s='Mis propósitos de año nuevo\n\n';
 data.forEach((x,i)=>{s+=(i+1)+'. '+x.title+' ('+x.cat+')\n   '+(x.type==='habit'?Object.keys(x.days).length+' días cumplidos · racha actual: '+streak(x):num(x.count)+' / '+num(x.target)+' '+x.unit)+'\n';});
 const labels={proud:'¿De qué me siento orgulloso u orgullosa?',leave:'¿Qué me gustaría dejar atrás?',keep:'¿Qué quiero volver a hacer?'};
 if(Object.values(reviews).some(v=>v&&v.trim())){s+='\nMi balance\n';Object.keys(labels).forEach(k=>{if(reviews[k])s+='\n'+labels[k]+'\n'+reviews[k]+'\n';});}
 const u=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='mis-propositos.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
};
render();
