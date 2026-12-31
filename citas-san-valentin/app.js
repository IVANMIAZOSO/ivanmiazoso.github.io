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


const E=id=>document.getElementById(id);
const euro=n=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(Number.isFinite(n)?n:0);
const num=(v,min=0,max=1e7)=>{const n=parseFloat(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):min;};
function say(t){E('status').textContent=t;}
function download31(name,data,type){const b=new Blob([data],{type:type||'text/plain;charset=utf-8'});const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
async function copy31(t){try{await navigator.clipboard.writeText(t);say('Copiado al portapapeles.');}catch(e){window.prompt('Copia el texto:',t);}}

// Actividades: título, descripción, lugar, tipos de ambiente, coste máximo orientativo.
const DATA=[
[
['Un brindis con dos notas','Preparad una bebida favorita y escribid una nota contando qué os gusta del otro.','home','romantic calm',4],
['Paseo sin mirar el móvil','Pasead juntos y elegid cada uno un detalle del camino que el otro no haya visto.','out','romantic calm',0],
['Duelo de música','Preparad una lista con tres canciones cada uno y contad por qué las habéis elegido.','home','fun calm',0],
['Café y retrato','Tomad café o té y dibujaos el uno al otro en una servilleta, sin preocuparos por el resultado.','out','fun calm',10],
['Picnic en el salón','Poned una manta en el suelo, preparad algo para picar y brindad por vuestros planes.','home','fun romantic',8],
['Aperitivo para compartir','Pedid dos tapas o un aperitivo diferente y probadlo a medias.','out','fun romantic',18],
['Masaje y velas','Apagad las pantallas, poned música suave y turnaos para daros un masaje.','home','calm romantic',5],
['Mercado de sorpresas','Recorred un mercado o una tienda y comprad un pequeño ingrediente que sorprenda al otro.','out','fun',10],
['Cápsula del tiempo','Escribid una carta para abrir juntos dentro de un año.','home','romantic calm',0],
['Flores para elegir','Visitad una floristería o un puesto de flores y escoged una flor para la otra persona.','out','romantic',8]
],
[
['Cena a ciegas','Cocinad juntos una receta nueva. Cada persona prepara una parte y el otro adivina los ingredientes.','home','fun romantic',25],
['Película con menú especial','Elegid una película importante para uno de los dos y preparad palomitas y bebidas.','home','calm romantic',8],
['Cena en un restaurante','Id a un restaurante que ninguno conozca y compartid un postre.','out','romantic',55],
['Taller de pintura casero','Pintad el mismo paisaje o una foto vuestra. Después intercambiad los dibujos a mitad del tiempo.','home','fun calm',10],
['Concierto o espectáculo','Buscad un concierto, una obra de teatro o un espectáculo local y disfrutadlo juntos.','out','fun romantic',60],
['Juegos de mesa en pareja','Organizad un torneo de juegos de mesa o cartas. El premio será elegir la siguiente cita.','home','fun',0],
['Excursión al atardecer','Id a un mirador, parque o paseo junto al agua con una bebida caliente.','out','romantic calm',6],
['Cine en pantalla grande','Elegid una película en el cine y sentaos con algo dulce para compartir.','out','calm fun',24],
['Spa casero','Preparad una rutina de cuidado con cremas, música y una infusión.','home','calm',12],
['Ruta de fotos','Haced una ruta por vuestro barrio tomando fotos con temas que elijáis: sonrisas, colores y rincones.','out','fun calm',0],
['Baile en casa','Despejad un espacio, poned vuestras canciones y aprended unos pasos de baile.','home','fun romantic',0],
['Experiencia de cocina','Reservad un taller de cocina o repostería para hacer algo que podáis llevaros a casa.','out','fun',70]
],
[
['Postre compartido','Preparad fruta con chocolate o compartid vuestro postre favorito.','home','romantic fun',6],
['Helado para llevar','Comprad un helado o una bebida dulce y volved paseando.','out','fun calm',8],
['Tres deseos','Cada uno cuenta tres cosas que le gustaría hacer juntos durante este año.','home','romantic calm',0],
['Mirar las estrellas','Buscad un lugar tranquilo y mirad el cielo, o encended una proyección de estrellas en casa.','home','calm romantic',0],
['Una copa tranquila','Terminad con una copa o una infusión en un local acogedor.','out','calm romantic',16],
['Regalo hecho a mano','Intercambiad un recuerdo pequeño: una nota, un dibujo o una foto impresa.','home','romantic',3],
['Paseo bajo las luces','Dad un paseo nocturno y acordaos de vuestra mejor cita hasta ahora.','out','romantic calm',0],
['Churros de despedida','Compartid una ración de churros con chocolate para terminar la cita.','out','fun',8]
]
];
const PREP={
home:['Poner música y preparar el espacio','Revisar los ingredientes o materiales','Silenciar las notificaciones del móvil','Dejar una nota o una pequeña sorpresa'],
out:['Comprobar horarios y el tiempo que hará','Reservar si el plan lo necesita','Planificar cómo ir y volver','Llevar una batería o abrigo si hace falta']
};
let plan=null,locked=[false,false,false],saved=[],checks={};
try{saved=JSON.parse(localStorage.getItem('citas-san-valentin-v1'))||[];if(!Array.isArray(saved))saved=[];}catch(e){saved=[];}
const pad=n=>String(n).padStart(2,'0');
function localDate(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
const today=new Date();let vy=today.getFullYear();if(localDate(today)>vy+'-02-14')vy++;
E('date').value=vy+'-02-14';
const pick=a=>a[Math.floor(Math.random()*a.length)];

function settings(){return {place:E('place').value,budget:Number(E('budget').value),duration:Number(E('duration').value),mood:E('mood').value};}
function getAct(ref){return DATA[ref[0]]?.[ref[1]];}
function compatible(a,place,mood){return a[2]===place&&(mood==='any'||a[3].split(' ').includes(mood));}
function costOf(acts){return acts.reduce((s,r)=>s+getAct(r)[4],0);}
function generate(){
 const s=settings();let candidates=[];
 const places=s.place==='any'?['home','out']: [s.place];
 for(let attempt=0;attempt<120;attempt++){
 const place=places[attempt%places.length];
 let acts=[];
 for(let i=0;i<3;i++){
 if(locked[i]&&plan&&plan.place===place){acts.push(plan.acts[i]);continue;}
 const opts=DATA[i].map((a,j)=>[i,j]).filter(r=>compatible(getAct(r),place,s.mood));
 const fallback=DATA[i].map((a,j)=>[i,j]).filter(r=>getAct(r)[2]===place);
 acts.push(pick(opts.length?opts:fallback));
 }
 if(locked.some((l,i)=>l&&plan&&plan.place!==place))continue;
 const cost=costOf(acts);
 if(cost<=s.budget){
 const same=plan&&acts.every((r,i)=>r[0]===plan.acts[i][0]&&r[1]===plan.acts[i][1]);
 if(!same||attempt>100){candidates.push({place,acts,duration:s.duration});break;}
 }
 }
 if(!candidates.length){
 // Prefer changing unlocked parts; try cheapest combinations while keeping locks.
 let best=null;
 for(const place of places){
 if(locked.some(l=>l)&&plan&&plan.place!==place)continue;
 const opts=DATA.map((arr,i)=>locked[i]&&plan?[plan.acts[i]]:arr.map((a,j)=>[i,j]).filter(r=>getAct(r)[2]===place));
 for(const a of opts[0])for(const b of opts[1])for(const c of opts[2]){
 const acts=[a,b,c],cost=costOf(acts);if(cost>s.budget)continue;
 const matches=acts.filter(r=>compatible(getAct(r),place,s.mood)).length;
 const rank=matches+Math.random();
 if(!best||rank>best.rank)best={place,acts,duration:s.duration,rank};
 }
 }
 if(best)candidates.push(best);
 }
 if(!candidates.length){say('No hemos encontrado una cita con esas opciones. Desbloquea alguna actividad o aumenta el presupuesto.');return;}
 plan=candidates[0];checks={};render();say('');
}
function times(){
 const ratios=[.2,.55,.25],dur=plan.duration;
 const parts=[Math.round(dur*ratios[0]/5)*5,Math.round(dur*ratios[1]/5)*5];parts.push(dur-parts[0]-parts[1]);
 const [h,m]=(E('time').value||'19:00').split(':').map(Number);let offset=0;
 return parts.map(p=>{const total=h*60+m+offset;offset+=p;return {time:pad(Math.floor(total/60)%24)+':'+pad(total%60),mins:p};});
}
function titleFor(){if(plan.customTitle)return plan.customTitle;return plan.place==='home'?['Una cita sin salir de casa','Nuestro refugio para dos','Planes bonitos en casa'][plan.acts[1][1]%3]:['Una cita para salir a descubrir','Aventura para dos','Una escapada para nosotros'][plan.acts[1][1]%3];}
function dateLabel(){const d=E('date').value;if(!d)return 'CUANDO QUERAIS';return new Date(d+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'}).toUpperCase();}
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function render(){
 if(!plan)return;
 E('planTitle').textContent=titleFor();E('ticketDate').textContent=dateLabel();
 E('planMeta').textContent=(plan.place==='home'?'🏠 En casa':'🌆 Fuera de casa')+' · tres momentos para compartir';
 const ol=E('steps');ol.replaceChildren();const ts=times();
 plan.acts.forEach((r,i)=>{const a=getAct(r),li=node('li'),div=node('div');li.append(node('span',ts[i].time,'hour'));
 div.append(node('h3',a[0]),node('p',a[1]),node('p',ts[i].mins+' min · '+(a[4]?'hasta '+euro(a[4]):'gratis')));
 const b=node('button',locked[i]?'🔒 Mantener esta actividad':'Mantener y cambiar las demás','lock noprint');b.type='button';b.setAttribute('aria-pressed',String(locked[i]));
 b.onclick=()=>{locked[i]=!locked[i];render();};div.append(b);li.append(div);ol.append(li);});
 E('total').textContent=costOf(plan.acts)?euro(costOf(plan.acts)):'Gratis';
 const d=plan.duration;E('totalTime').textContent=d<120?d/60+' h':(d%60?Math.floor(d/60)+' h '+d%60+' min':d/60+' h');
 if(d===60)E('totalTime').textContent='1 h';
 renderPrep();E('wa').href=waLink(asText());
}
function asText(){if(!plan)return '';const ts=times();return titleFor()+' — '+dateLabel()+'\n'+plan.acts.map((r,i)=>ts[i].time+' · '+getAct(r)[0]+': '+getAct(r)[1]).join('\n')+'\nCoste estimado: '+euro(costOf(plan.acts));}
function renderPrep(){const ul=E('prep');ul.replaceChildren();PREP[plan.place].forEach((t,i)=>{const li=node('li'),l=node('label'),c=node('input');c.type='checkbox';c.checked=!!checks[i];c.onchange=()=>checks[i]=c.checked;l.append(c,node('span',t));li.append(l);ul.append(li);});}
function persist(){try{localStorage.setItem('citas-san-valentin-v1',JSON.stringify(saved));}catch(e){say('No se ha podido guardar la cita en este navegador.');}}
function renderSaved(){const box=E('saved');box.replaceChildren();if(!saved.length){box.append(node('p','Todavía no has guardado ninguna cita.','muted'));return;}
 saved.forEach((p,i)=>{const d=node('div',undefined,'savedItem');d.append(node('h3',p.title),node('p',(p.plan.place==='home'?'En casa':'Fuera')+' · '+p.plan.acts.map(r=>getAct(r)[0]).join(' → ')));
 const ac=node('div',undefined,'actions'),open=node('button','Ver cita','btn soft small'),del=node('button','Eliminar','btn soft small');open.type=del.type='button';
 open.onclick=()=>{plan=JSON.parse(JSON.stringify(p.plan));locked=[false,false,false];checks={};if(p.date)E('date').value=p.date;if(p.time)E('time').value=p.time;render();E('plan').scrollIntoView({behavior:RM?'auto':'smooth'});};
 del.onclick=()=>{saved.splice(i,1);persist();renderSaved();};ac.append(open,del);d.append(ac);box.append(d);});}
E('generate').onclick=generate;
for(const id of ['place','budget','mood'])E(id).addEventListener('change',()=>{
 // Release locks that conflict with a newly selected location.
 if(plan&&E('place').value!=='any'&&E('place').value!==plan.place)locked=[false,false,false];
 generate();
});
E('duration').onchange=()=>{if(plan){plan.duration=Number(E('duration').value);render();}};
E('date').onchange=render;E('time').onchange=render;
E('save').onclick=()=>{if(!plan)return;const key=JSON.stringify(plan.acts)+E('date').value+E('time').value+plan.duration;
 if(saved.some(p=>p.key===key)){say('Esta cita ya está guardada.');return;}
 saved.unshift({key,title:titleFor(),plan:JSON.parse(JSON.stringify(plan)),date:E('date').value,time:E('time').value});persist();renderSaved();say('Cita guardada.');};
E('copy').onclick=()=>copy31(asText());E('print').onclick=()=>window.print();
function icsEscape(s){return String(s).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');}
function stamp(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';}
E('ics').onclick=()=>{if(!plan)return;if(!E('date').value||!E('time').value){say('Elige el día y la hora de la cita.');return;}
 const start=new Date(E('date').value+'T'+E('time').value+':00'),end=new Date(start.getTime()+plan.duration*60000);
 const utc=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Cita para dos//ES','BEGIN:VEVENT','UID:'+Date.now()+'@citas-san-valentin','DTSTAMP:'+utc,'DTSTART:'+stamp(start),'DTEND:'+stamp(end),'SUMMARY:'+icsEscape(titleFor()),'DESCRIPTION:'+icsEscape(asText()),'END:VEVENT','END:VCALENDAR'];
 download31('cita-san-valentin.ics',lines.join('\r\n')+'\r\n','text/calendar;charset=utf-8');say('Archivo de calendario descargado.');};
const Q={
light:['¿Qué canción pondrías si nuestra relación fuera una película?','¿Cuál es el pequeño detalle cotidiano que más te hace sonreír?','Si tuviéramos un día libre sin planes, ¿qué haríamos?','¿Qué comida te recuerda a un momento feliz?','¿Cuál ha sido nuestro momento más gracioso?','¿Qué superpoder compartirías conmigo?'],
deep:['¿Cuándo te has sentido más querido o querida por mí?','¿Qué sueño te gustaría que persiguiéramos juntos?','¿Qué cosa nueva has aprendido de ti este año?','¿Cómo prefieres recibir apoyo cuando tienes un mal día?','¿Qué recuerdo nuestro te gustaría revivir?','¿Qué te gustaría que hiciéramos más a menudo?']};
let lastQ='';
function question(){const t=E('qtype').value;let a=t==='all'?Q.light.concat(Q.deep):Q[t];a=a.filter(q=>q!==lastQ);lastQ=pick(a);E('question').textContent=lastQ;}
E('nextQ').onclick=question;E('qtype').onchange=question;question();
generate();renderSaved();
