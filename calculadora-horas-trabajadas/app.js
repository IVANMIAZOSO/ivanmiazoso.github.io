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

const K='reloj-entrada-v1';
const names=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const iso=d=>d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0');
const parse=s=>new Date(s+'T00:00:00Z');
function add(s,n){const d=parse(s);d.setUTCDate(d.getUTCDate()+n);return iso(d);}
function monday(s){const d=parse(s);return add(s,-((d.getUTCDay()+6)%7));}
const now=new Date();let current=monday(now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0'));
const clone=x=>JSON.parse(JSON.stringify(x));
const fmtDate=(s,full=false)=>new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',day:'numeric',month:full?'long':'short',...(full?{year:'numeric'}:{})}).format(parse(s));
function emptyWeek(example=false){return {days:names.map((n,i)=>({on:example&&i<5,s1:'09:00',e1:'18:00',split:false,s2:'16:00',e2:'19:00',pause:60})),contract:40,rate:12,extra:0};}
let db=store(K);if(!db||typeof db!=='object'||Array.isArray(db))db={};
db[current]=db[current]||emptyWeek(true);
let W=db[current],text='',csvData='',valid=false,dirty=!!Object.keys(store(K)||{}).length;
E('clockticks').innerHTML=Array.from({length:12},(_,i)=>'<line x1="0" y1="-84" x2="0" y2="'+(i%3===0?-69:-75)+'" stroke-width="'+(i%3===0?6:3)+'" stroke-linecap="round" transform="rotate('+(i*30)+')"/>').join('');
function dur(m){const sign=m<0?'−':'';m=Math.round(Math.abs(m));return sign+Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min';}
function short(m){return Math.floor(m/60)+':'+String(Math.round(m%60)).padStart(2,'0');}
function mins(t){if(!/^\d{2}:\d{2}$/.test(t||''))return NaN;const a=t.split(':').map(Number);return a[0]*60+a[1];}
function dayCalc(d){
 if(!d.on)return {total:0,night:false};
 let total=0,night=false;
 const pairs=d.split?[['s1','e1'],['s2','e2']]:[['s1','e1']];
 let previousEnd=null,offset=0;
 for(const [a,b] of pairs){
  let s=mins(d[a]),e=mins(d[b]);
  if(!Number.isFinite(s)||!Number.isFinite(e))return {error:'Introduce la hora de entrada y de salida.'};
  if(s===e)return {error:'La entrada y la salida no pueden ser iguales.'};
  s+=offset;e+=offset;
  if(previousEnd!==null&&s<previousEnd){s+=1440;e+=1440;offset+=1440;}
  if(e<s){e+=1440;offset+=1440;}
  if(e>=1440)night=true;
  total+=e-s;previousEnd=e;
 }
 const p=Number(d.pause);
 if(d.pause===''||!Number.isFinite(p)||p<0||p>1440)return {error:'Introduce un descanso válido en minutos.'};
 if(p>total)return {error:'El descanso es mayor que el tiempo trabajado.'};
 if(previousEnd!==null){const first=mins(d.s1);if(previousEnd-first>=2880)return {error:'Revisa el orden de los turnos.'};}
 return {total:total-p,night};
}
function weekCalc(w){
 let error='';const rows=w.days.map((d,i)=>{const r=dayCalc(d);if(r.error&&!error)error=names[i]+': '+r.error;return r;});
 for(const [k,max] of [['contract',168],['rate',10000],['extra',500]]){const n=Number(w[k]);if(w[k]===''||!Number.isFinite(n)||n<0||n>max)error='Revisa las horas contratadas, el precio por hora y el recargo.';}
 const total=rows.reduce((a,r)=>a+(r.total||0),0),limit=Number(w.contract)*60;
 const normal=Math.min(total,limit),over=Math.max(0,total-limit),missing=Math.max(0,limit-total);
 const pay=normal/60*Number(w.rate),payExtra=over/60*Number(w.rate)*(1+Number(w.extra)/100);
 return {rows,total,normal,over,missing,pay,payExtra,error};
}
function draw(){
 E('week').value=current;
 E('weekLabel').textContent='Del '+fmtDate(current)+' al '+fmtDate(add(current,6),true);
 ['contract','rate','extra'].forEach(k=>E(k).value=W[k]);
 E('days').innerHTML=W.days.map((d,i)=>{
 const shift=(n,label)=>'<div class="shift"><span>'+label+'</span><input type="time" data-d="'+i+'" data-k="s'+n+'" aria-label="'+names[i]+', entrada '+(n===1?'del primer turno':'del segundo turno')+'" value="'+esc(d['s'+n])+'" '+(d.on?'':'disabled')+'><span aria-hidden="true">→</span><input type="time" data-d="'+i+'" data-k="e'+n+'" aria-label="'+names[i]+', salida '+(n===1?'del primer turno':'del segundo turno')+'" value="'+esc(d['e'+n])+'" '+(d.on?'':'disabled')+'></div>';
 return '<div class="day '+(d.on?'':'off')+'"><label class="check"><input type="checkbox" data-d="'+i+'" data-k="on" '+(d.on?'checked':'')+'>'+names[i]+'<small>'+fmtDate(add(current,i))+'</small></label><div class="shifts">'+shift(1,d.split?'Turno 1':'Horario')+(d.split?shift(2,'Turno 2'):'')+(d.on?'<button type="button" class="addshift" data-split="'+i+'">'+(d.split?'Quitar segundo turno':'+ Añadir segundo turno')+'</button>':'')+'</div><label class="f pause">Descanso (min)<input type="number" min="0" max="1440" step="any" data-d="'+i+'" data-k="pause" value="'+esc(d.pause)+'" '+(d.on?'':'disabled')+'></label><div class="daytotal" id="day'+i+'"></div></div>';
 }).join('');
 E('previous').disabled=!db[add(current,-7)];
}
function calc(){
 if(dirty)store(K,db);
 const r=weekCalc(W);valid=!r.error;
 r.rows.forEach((d,i)=>E('day'+i).innerHTML=d.error?'Revisar':W.days[i].on?short(d.total)+(d.night?'<small>☾ Turno que cruza medianoche</small>':'<small>horas</small>'):'<small>Día libre</small>');
 ['csv','print','copy'].forEach(k=>E(k).disabled=!valid);
 document.querySelectorAll('#days input[type=number],#contract,#rate,#extra').forEach(el=>el.setAttribute('aria-invalid',String(!el.disabled&&(el.value===''||!el.validity.valid))));
 if(r.error){E('summary').innerHTML='<div class="error">'+esc(r.error)+'</div>';}
 else{
 E('summary').innerHTML='<div class="big" id="total">'+dur(r.total)+'</div><p>'+new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(r.total/60)+' horas en formato decimal</p><div class="metrics"><div><b id="over">'+short(r.over)+'</b><span>Horas extra</span></div><div><b>'+short(r.missing)+'</b><span>Por completar</span></div><div><b>'+W.days.filter(d=>d.on).length+'</b><span>Días trabajados</span></div></div><div class="lines"><div><span>Horas ordinarias</span><strong>'+euro(r.pay)+'</strong></div><div><span>Horas extra</span><strong id="payExtra">'+euro(r.payExtra)+'</strong></div><div><strong>Total bruto estimado</strong><strong id="pay">'+euro(r.pay+r.payExtra)+'</strong></div></div>';
 text='Reloj de Entrada — '+E('weekLabel').textContent+'\n'+W.days.map((d,i)=>names[i]+' '+add(current,i)+': '+(d.on?dur(r.rows[i].total):'Libre')).join('\n')+'\nTotal: '+dur(r.total)+'\nHoras extra: '+dur(r.over)+'\nTotal bruto estimado: '+euro(r.pay+r.payExtra);
 const dec=n=>String(Number(n)||0).replace('.',',');
 csvData='\ufeff'+[['Fecha','Día','Entrada 1','Salida 1','Entrada 2','Salida 2','Descanso (min)','Horas trabajadas','Horas decimales']].concat(W.days.map((d,i)=>[add(current,i),names[i],d.on?d.s1:'',d.on?d.e1:'',d.on&&d.split?d.s2:'',d.on&&d.split?d.e2:'',d.on?dec(d.pause):'0',short(r.rows[i].total),dec(r.rows[i].total/60)])).concat([['','Total','','','','','',short(r.total),dec(r.total/60)]]).map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');
 }
 const max=Math.max(60,...r.rows.map(d=>d.total||0));
 E('chart').innerHTML=r.rows.map((d,i)=>'<div class="barrow"><span>'+names[i]+'</span><div class="track"><i style="width:'+((d.total||0)/max*100)+'%"></i></div><strong>'+(d.error?'—':short(d.total))+'</strong></div>').join('');
 historyDraw();
}
function historyDraw(){
 const keys=Object.keys(db).sort().reverse();
 E('history').innerHTML=dirty?keys.map(k=>{const r=weekCalc(db[k]);return '<div class="historyrow"><div><strong>Semana del '+fmtDate(k,true)+'</strong><br><span class="muted">'+(r.error?'Revisar datos':dur(r.total)+' · '+euro(r.pay+r.payExtra))+'</span></div><div class="actions"><button class="btn soft" data-open="'+esc(k)+'">'+(k===current?'Actual':'Abrir')+'</button><button class="btn soft" data-remove="'+esc(k)+'">Eliminar</button></div></div>';}).join(''):'<p class="empty">Tus semanas se guardarán automáticamente cuando cambies cualquier dato.</p>';
}
E('days').addEventListener('input',e=>{const el=e.target;if(el.dataset.d===undefined)return;const d=W.days[Number(el.dataset.d)];d[el.dataset.k]=el.type==='checkbox'?el.checked:el.value;dirty=true;if(el.type==='checkbox')draw();calc();});
E('days').addEventListener('click',e=>{const b=e.target.closest('[data-split]');if(!b)return;const d=W.days[Number(b.dataset.split)];d.split=!d.split;dirty=true;draw();calc();});
['contract','rate','extra'].forEach(k=>E(k).addEventListener('input',()=>{W[k]=E(k).value;dirty=true;calc();}));
E('week').onchange=()=>{if(!E('week').value){E('week').value=current;return;}const next=monday(E('week').value);dirty=true;store(K,db);current=next;if(!db[current]){db[current]=emptyWeek(false);['contract','rate','extra'].forEach(k=>db[current][k]=W[k]);}W=db[current];draw();calc();};
E('repeat').onclick=()=>{for(let i=1;i<5;i++)W.days[i]=clone(W.days[0]);dirty=true;draw();calc();say('Horario del lunes copiado de martes a viernes.');};
E('clear').onclick=()=>{W.days.forEach(d=>d.on=false);dirty=true;draw();calc();};
E('previous').onclick=()=>{const p=db[add(current,-7)];if(!p)return;if(!confirm('¿Sustituir los datos de esta semana por los de la anterior?'))return;W=clone(p);db[current]=W;dirty=true;draw();calc();};
E('history').onclick=e=>{const o=e.target.closest('[data-open]'),d=e.target.closest('[data-remove]');if(o){current=o.dataset.open;W=db[current];draw();calc();E('semana').scrollIntoView();}if(d){if(!confirm('¿Eliminar esta semana guardada?'))return;const k=d.dataset.remove;delete db[k];if(k===current){W=emptyWeek(false);db[k]=W;}dirty=true;draw();calc();}};
E('csv').onclick=()=>{if(valid)download31('horas-'+current+'.csv',csvData,'text/csv;charset=utf-8');};
E('print').onclick=()=>window.print();
E('copy').onclick=()=>{if(valid)copy31(text);};
draw();calc();
