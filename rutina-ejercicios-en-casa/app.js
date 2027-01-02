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

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function store(k,v){try{if(arguments.length>1)localStorage.setItem(k,JSON.stringify(v));else return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function group(id,items,get,set){
 const el=E(id);
 function draw(){el.innerHTML=items.map(it=>'<button type="button" data-v="'+esc(it[0])+'" aria-pressed="'+(String(get())===String(it[0]))+'">'+(it[2]?'<i class="sw" style="background:'+it[2]+'"></i>':'')+esc(it[1])+'</button>').join('');}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;set(b.dataset.v);draw();});
 draw();return draw;
}
function png(id,name,bg){
 const svg=E(id).cloneNode(true),vb=svg.viewBox.baseVal;
 svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',vb.width*2);svg.setAttribute('height',vb.height*2);
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));
 const im=new Image();
 im.onload=()=>{const c=document.createElement('canvas');c.width=vb.width*2;c.height=vb.height*2;const x=c.getContext('2d');x.fillStyle=bg||'#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
 c.toBlob(b=>{if(!b){say('No se ha podido crear la imagen.');return;}const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);say('Imagen descargada.');},'image/png');};
 im.onerror=()=>{URL.revokeObjectURL(url);say('No se ha podido crear la imagen.');};im.src=url;
}

const poses={
squat:'M120 66V119M120 119L88 151 120 176M120 119L151 151 151 190M120 83L160 91 187 85M120 83L87 101 99 123',
stand:'M120 66V124M120 124L96 190M120 124L145 190M120 84L76 53M120 84L164 53',
lunge:'M120 66V121M120 121L158 143 164 190M120 121L91 165 65 190M120 84L91 112 112 130M120 84L148 111 130 132',
march:'M120 66V124M120 124L151 143 151 183M120 124L105 190M120 84L91 111 111 91M120 84L151 103 165 79',
curl:'M120 66V124M120 124L98 190M120 124L143 190M120 84L87 121 103 91M120 84L153 121 140 91',
stretch:'M120 66V124M120 124L101 190M120 124L144 190M120 84L94 46 111 18M120 84L145 46 132 18'
};
const EX=[
['sentadilla','Sentadillas','legs','','0','squat','Lleva la cadera hacia atrás y flexiona las rodillas sin levantar los talones. Sube empujando el suelo.'],
['zancada','Zancada atrás alterna','legs','','0','lunge','Da un paso atrás y flexiona ambas rodillas de forma controlada. Vuelve al centro y cambia de pierna.'],
['puente','Puente de glúteos','legs','','0','bridge','Tumbado boca arriba, flexiona las rodillas. Eleva la cadera apretando los glúteos y baja despacio.'],
['gemelos','Elevación de talones','legs','','0','stand','De pie, eleva los talones y baja con control. Apóyate en una pared si necesitas equilibrio.'],
['pared','Flexiones en la pared','upper','','0','pushWall','Apoya las manos en la pared, acerca el pecho doblando los codos y vuelve a empujar.'],
['flexion','Flexiones con rodillas','upper','','0','push','Apoya manos y rodillas en el suelo. Mantén el cuerpo alineado desde la cabeza hasta las rodillas y flexiona los codos.'],
['angeles','Brazos en W y Y','upper','','0','stretch','De pie, flexiona los brazos formando una W y extiéndelos hacia arriba formando una Y. Repite sin arquear la espalda.'],
['plancha','Plancha de antebrazos','core','','0','plank','Apoya los antebrazos y las puntas de los pies o las rodillas. Mantén abdomen y glúteos activos sin contener la respiración.'],
['bicho','Bicho muerto','core','','0','dead','Boca arriba, eleva brazos y piernas flexionadas. Extiende un brazo y la pierna contraria sin despegar la zona lumbar.'],
['rodilla','Toques de rodilla alternos','core','','0','march','Eleva una rodilla y acerca la mano contraria. Alterna de lado manteniendo el tronco estable.'],
['bird','Perro de caza','core','','0','bird','A cuatro apoyos, extiende el brazo derecho y la pierna izquierda. Vuelve y cambia de lado sin girar la cadera.'],
['marcha','Marcha rápida','cardio','','0','march','Marcha en el sitio moviendo los brazos con energía. Mantén un ritmo cómodo y aterriza suavemente.'],
['jump','Saltos de tijera','cardio','','1','stand','Separa piernas y brazos con un salto suave y vuelve a juntarlos. Amortigua cada aterrizaje.'],
['step','Pasos laterales','cardio','','0','squat','Da un paso a un lado juntando después el otro pie. Alterna direcciones y acompaña con los brazos.'],
['boxeo','Boxeo al aire','cardio','','0','curl','Con las rodillas ligeramente flexionadas, lanza golpes suaves al aire alternando los brazos. No bloquees los codos.'],
['lateral','Zancadas laterales','legs','','0','squat','Da un paso amplio a un lado, lleva la cadera atrás y vuelve al centro. Cambia de pierna.'],
['silla','Sentarse y levantarse','legs','chair','0','squat','Usa una silla estable contra la pared. Siéntate despacio y levántate sin impulsarte.'],
['remo','Remo con mancuernas','upper','weights','0','curl','Inclina ligeramente el tronco con la espalda recta. Lleva los codos hacia atrás y baja las mancuernas con control.'],
['press','Press de hombros','upper','weights','0','stretch','Empieza con las mancuernas a la altura de los hombros. Empújalas hacia arriba y baja de forma controlada.'],
['peso','Peso muerto con mancuernas','legs','weights','0','squat','Con una mancuerna en cada mano, lleva la cadera atrás flexionando un poco las rodillas. Mantén la espalda neutra.'],
['biceps','Curl de bíceps','upper','weights','0','curl','Mantén los codos junto al cuerpo. Flexiónalos para subir las mancuernas y baja lentamente.']
].map(a=>({id:a[0],name:a[1],zone:a[2],eq:a[3],impact:a[4]==='1',pose:a[5],tip:a[6]}));
const warm={id:'warm',name:'Calentamiento',zone:'Movilidad suave',pose:'march',tip:'Marcha suavemente y mueve hombros, brazos y tobillos con amplitud cómoda.'};
const cool={id:'cool',name:'Vuelta a la calma',zone:'Estiramientos',pose:'stretch',tip:'Respira despacio. Estira piernas, pecho y brazos sin rebotes y sin llegar a sentir dolor.'};
const restEx={id:'rest',name:'Descanso',zone:'Recupera',pose:'stand',tip:'Respira con calma y prepárate para el siguiente ejercicio.'};
const levels={beginner:{name:'Principiante',work:25,rest:20},middle:{name:'Intermedio',work:35,rest:15},advanced:{name:'Avanzado',work:45,rest:15}};
const focuses=[['full','Cuerpo completo'],['legs','Piernas y glúteos'],['upper','Tren superior'],['core','Abdomen y core'],['cardio','Cardio']];
const zones={legs:'Piernas',upper:'Tren superior',core:'Core',cardio:'Cardio'};
let cfg=Object.assign({level:'beginner',focus:'full',duration:'15',equip:'none',quiet:false,sound:true},store('d0201-entreno-config')||{});
if(!levels[cfg.level])cfg.level='beginner';
let plan=[],phaseIndex=-1,remaining=0,running=false,started=false,last=0;
const fmt=s=>{s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
function save(){store('d0201-entreno-config',cfg);}
function pool(){return EX.filter(e=>(cfg.focus==='full'||e.zone===cfg.focus)&&(!e.eq||cfg.equip==='all'||cfg.equip===e.eq)&&(!cfg.quiet||!e.impact)&&(cfg.level!=='beginner'||e.id!=='flexion'));}
function sync(){E('duration').value=cfg.duration;E('equip').value=cfg.equip;E('quiet').checked=cfg.quiet;E('sound').checked=cfg.sound;}
function change(k,v){
 if(started&&!confirm('Cambiar la configuración detendrá el entrenamiento actual. ¿Continuar?')){sync();dl();df();return;}
 cfg[k]=v;save();generate();
}
function dl(){return group('level',Object.entries(levels).map(([k,v])=>[k,v.name]),()=>cfg.level,v=>change('level',v));}
function df(){return group('focus',focuses,()=>cfg.focus,v=>change('focus',v));}
dl();df();
function generate(){
 stopTimer(false);
 const p=pool(),lv=levels[cfg.level],duration=+cfg.duration*60;
 const w=+cfg.duration<=10?90:120,c=w;
 const n=Math.max(3,Math.round((duration-w-c+lv.rest)/(lv.work+lv.rest)));
 const rest=lv.rest,work=Math.max(15,Math.round((duration-w-c-(n-1)*rest)/n));
 let seq=[],bag=[];
 while(seq.length<n){
  if(!bag.length){bag=shuffle(p);if(bag.length>1&&seq.length&&bag[0].id===seq[seq.length-1].id)bag.push(bag.shift());}
  if(cfg.focus==='full'&&seq.length){const z=seq[seq.length-1].zone;const j=bag.findIndex(e=>e.zone!==z);if(j>0){const [e]=bag.splice(j,1);bag.unshift(e);}}
  seq.push(bag.shift());
 }
 plan=[{type:'warm',ex:warm,sec:w}];
 seq.forEach((e,i)=>{plan.push({type:'work',ex:e,sec:work});if(i<seq.length-1)plan.push({type:'rest',ex:restEx,sec:rest});});
 plan.push({type:'cool',ex:cool,sec:c});
 phaseIndex=-1;render();
}
function exerciseDraw(e){
 let head=[120,43],d=poses[e.pose]||poses.stand;
 const special={
 push:{h:[177,91],d:'M157 105L65 139 39 169M151 110L157 180M65 139L39 180'},
 pushWall:{h:[143,47],d:'M134 69L104 125 83 188M104 125L119 188M130 82L185 83M130 82L183 101'},
 plank:{h:[183,105],d:'M160 116L47 143 31 181M153 122L153 179 184 179'},
 bridge:{h:[43,164],d:'M65 165L124 132 161 139 183 184M65 165L111 184'},
 dead:{h:[43,170],d:'M64 172L151 172M91 169L91 112M112 169L139 121 171 105M151 172L183 145 206 171'},
 bird:{h:[181,102],d:'M157 111L76 116M143 113L143 181M88 116L88 180 113 180M143 113L205 119M83 116L32 119'}
 };
 if(special[e.pose]){head=special[e.pose].h;d=special[e.pose].d;}
 E('exerciseArt').innerHTML='<circle cx="120" cy="111" r="96" fill="#282624"/><path d="M25 194H215" stroke="#ff5a1f" stroke-width="4" stroke-linecap="round"/>'+(e.pose==='pushWall'?'<path d="M193 40V192" stroke="#777" stroke-width="7"/>':'')+'<g class="ex-body"><circle cx="'+head[0]+'" cy="'+head[1]+'" r="15" fill="#fff4e8"/><path d="'+d+'" fill="none" stroke="#fff4e8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>';
 E('exerciseArt').setAttribute('aria-label','Ilustración: '+e.name);
}
function elapsed(){return phaseIndex<0?0:plan.slice(0,phaseIndex).reduce((a,p)=>a+p.sec,0)+(plan[phaseIndex]?plan[phaseIndex].sec-remaining:0);}
function render(){
 const total=plan.reduce((a,p)=>a+p.sec,0),work=plan.filter(p=>p.type==='work');
 E('total').textContent=fmt(total);E('count').textContent=work.length;E('rest').textContent=levels[cfg.level].rest+' s';
 E('list').innerHTML=plan.map((p,i)=>p.type==='rest'?'':'<li class="'+(i===phaseIndex?'current':'')+'"><div><strong>'+esc(p.ex.name)+'</strong><small>'+esc(zones[p.ex.zone]||p.ex.zone)+' · '+p.sec+' segundos</small></div>'+(p.type==='work'?'<button class="swap" data-swap="'+i+'" '+(started?'disabled':'')+' aria-label="Cambiar '+esc(p.ex.name)+'">Cambiar</button>':'')+'</li>').join('');
 const p=phaseIndex>=0?plan[phaseIndex]:work[0];
 if(p){E('phase').textContent=phaseIndex>=0?p.ex.name:'Preparado para empezar';exerciseDraw(p.ex);E('instruction').textContent=p.ex.tip;E('clock').textContent=fmt(phaseIndex>=0?remaining:total);}
 E('progress').style.width=(Math.min(1,elapsed()/total)*100)+'%';
 const ni=phaseIndex<0?0:phaseIndex+1;
 E('next').textContent=ni<plan.length?(phaseIndex<0?'Primera fase: ':'Siguiente: ')+plan[ni].ex.name:'Última fase: termina con calma.';
 E('start').textContent=running?'Ⅱ Pausar':started?'▶ Continuar':'▶ Empezar entrenamiento';
 E('skip').disabled=!started;E('stop').disabled=!started;E('entrenar').classList.toggle('running',running);
}
E('list').addEventListener('click',e=>{const b=e.target.closest('[data-swap]');if(!b||started)return;const i=+b.dataset.swap;const alternatives=pool().filter(x=>x.id!==plan[i].ex.id);if(!alternatives.length){say('No hay otro ejercicio disponible con esta configuración.');return;}plan[i].ex=alternatives[Math.floor(Math.random()*alternatives.length)];render();});
let audio;
function tone(f=660){if(!cfg.sound)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.frequency.value=f;g.gain.setValueAtTime(.08,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.18);o.start();o.stop(audio.currentTime+.2);}catch(e){}}
function beginPhase(i){if(i>=plan.length){finish();return;}phaseIndex=i;remaining=plan[i].sec;tone(plan[i].type==='rest'?440:760);render();}
function stopTimer(reset=true){running=false;started=false;phaseIndex=-1;if(reset)render();}
E('start').onclick=()=>{if(running){tick();running=false;render();return;}last=Date.now();running=true;if(!started){started=true;beginPhase(0);}else render();};
function tick(){if(!running)return;const now=Date.now();let dt=(now-last)/1000;last=now;const before=Math.ceil(remaining);remaining-=dt;
 while(running&&remaining<=0){const extra=-remaining;beginPhase(phaseIndex+1);if(running)remaining-=extra;}
 if(running){const after=Math.ceil(remaining);if(after!==before&&after>0&&after<=3)tone(520);E('clock').textContent=fmt(remaining);E('progress').style.width=Math.min(100,elapsed()/plan.reduce((a,p)=>a+p.sec,0)*100)+'%';}
}
setInterval(tick,200);
E('skip').onclick=()=>{if(!started)return;last=Date.now();beginPhase(phaseIndex+1);};
E('stop').onclick=()=>{if(confirm('¿Quieres terminar este entrenamiento sin guardarlo?'))stopTimer();};
function finish(){running=false;started=false;tone(990);const h=store('d0201-entreno-historial');const arr=Array.isArray(h)?h:[];arr.unshift({date:new Date().toISOString(),duration:plan.reduce((a,p)=>a+p.sec,0),level:levels[cfg.level].name,focus:(focuses.find(f=>f[0]===cfg.focus)||focuses[0])[1]});store('d0201-entreno-historial',arr.slice(0,100));phaseIndex=-1;render();E('phase').textContent='¡Entrenamiento completado!';E('clock').textContent='00:00';E('instruction').textContent='Buen trabajo. Tu sesión se ha guardado en el historial.';E('progress').style.width='100%';historyRender();say('Entrenamiento completado y guardado.');}
function historyRender(){let h=store('d0201-entreno-historial');if(!Array.isArray(h))h=[];E('history').innerHTML=h.length?h.slice(0,20).map(x=>'<div class="history-row"><span>'+esc(new Date(x.date).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}))+'</span><span>'+esc(x.focus)+' · '+esc(x.level)+' · '+fmt(x.duration)+'</span></div>').join(''):'<p class="empty">Todavía no has completado ningún entrenamiento.</p>';}
E('clear').onclick=()=>{if(confirm('¿Borrar todo el historial de entrenamientos?')){store('d0201-entreno-historial',[]);historyRender();}};
E('generate').onclick=()=>{if(started&&!confirm('¿Detener el entrenamiento y generar otra rutina?'))return;generate();say('Nueva rutina generada.');};
for(const k of ['duration','equip'])E(k).onchange=e=>change(k,e.target.value);
E('quiet').onchange=e=>change('quiet',e.target.checked);
E('sound').onchange=e=>{cfg.sound=e.target.checked;save();};
E('export').onclick=()=>download31('mi-entrenamiento.txt','MI ENTRENAMIENTO EN CASA\n\n'+plan.filter(p=>p.type!=='rest').map((p,i)=>(i+1)+'. '+p.ex.name+' — '+p.sec+' s\n'+p.ex.tip).join('\n\n'));
sync();generate();historyRender();
