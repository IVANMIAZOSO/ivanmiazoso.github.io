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


const HOL=[["2027-01-01", "Año Nuevo"], ["2027-01-06", "Reyes Magos (Epifanía)"], ["2027-03-26", "Viernes Santo"], ["2027-05-01", "Fiesta del Trabajo"], ["2027-10-12", "Fiesta Nacional de España"], ["2027-11-01", "Todos los Santos"], ["2027-12-06", "Día de la Constitución"], ["2027-12-08", "Inmaculada Concepción"], ["2027-12-25", "Navidad"]], EXTRA=[["2027-01-05", "Noche de Reyes"], ["2027-02-14", "San Valentín"], ["2027-03-19", "Día del Padre"], ["2027-03-28", "Domingo de Resurrección"], ["2027-03-28", "Cambio al horario de verano"], ["2027-04-23", "Día del Libro"], ["2027-05-02", "Día de la Madre (primer domingo de mayo)"], ["2027-08-15", "Asunción (domingo)"], ["2027-10-31", "Cambio al horario de invierno"], ["2027-10-31", "Halloween"], ["2027-12-24", "Nochebuena"], ["2027-12-31", "Nochevieja"]];
const MONTHS=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const WD=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const KEY='calendario-2027-citas';
let events=[];
try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(v))events=v.filter(e=>e&&typeof e.text==='string'&&/^2027-\d\d-\d\d$/.test(e.date));}catch(e){}
let view='year',month=0,selected='2027-01-01';
const pad=n=>String(n).padStart(2,'0');
const iso=(y,m,d)=>y+'-'+pad(m+1)+'-'+pad(d);
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d));};
const fmt=s=>{const d=parse(s);return d.getUTCDate()+' de '+MONTHS[d.getUTCMonth()].toLowerCase();};
const long=s=>WD[parse(s).getUTCDay()]+', '+fmt(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const holidays=Object.fromEntries(HOL);
const now=new Date(),today=iso(now.getFullYear(),now.getMonth(),now.getDate());
if(now.getFullYear()===2027){month=now.getMonth();selected=today;}

function save(){try{localStorage.setItem(KEY,JSON.stringify(events));}catch(e){$('#status').textContent='No se han podido guardar las citas en este navegador. Exporta tus citas para conservarlas.';}}
function render(){
 const sun=$('#sunday').checked;
 const order=sun?[0,1,2,3,4,5,6]:[1,2,3,4,5,6,0];
 let h='';
 for(const m of view==='year'?[...Array(12).keys()]:[month]){
  const first=new Date(Date.UTC(2027,m,1)).getUTCDay(),off=order.indexOf(first),n=new Date(Date.UTC(2027,m+1,0)).getUTCDate();
  h+='<article class="month"><h3><button type="button" data-month="'+m+'" title="Ver '+MONTHS[m]+'">'+MONTHS[m]+'</button><span>'+pad(m+1)+'</span></h3><div class="days">';
  h+=order.map(d=>'<div class="dow" title="'+WD[d]+'">'+WD[d].slice(0,2)+'</div>').join('');
  h+='<span></span>'.repeat(off);
  for(let d=1;d<=n;d++){
   const s=iso(2027,m,d),wd=new Date(Date.UTC(2027,m,d)).getUTCDay(),ev=events.filter(e=>e.date===s);
   const cls=['day',wd===0||wd===6?'weekend':'',holidays[s]?'hol':'',ev.length?'ev':'',s===today?'today':'',s===selected?'selected':''].join(' ');
   const label=[long(s),holidays[s],...ev.map(e=>e.text)].filter(Boolean).join(' · ');
   h+='<button type="button" class="'+cls+'" data-date="'+s+'" title="'+esc(label)+'" aria-label="'+esc(label)+'"><span>'+d+'</span>';
   if(view==='month')h+=(holidays[s]?'<span class="evlabel">'+esc(holidays[s])+'</span>':'')+ev.map(e=>'<span class="evlabel">• '+esc(e.text)+'</span>').join('');
   h+='</button>';
  }
  h+='</div></article>';
 }
 $('#calendar').className=view==='month'?'monthly':'';
 $('#calendar').innerHTML=h;
 $('#monthnav').classList.toggle('hidden',view!=='month');
 $$('[data-view]').forEach(b=>{b.classList.toggle('on',b.dataset.view===view);b.setAttribute('aria-pressed',b.dataset.view===view);});
 $('#monthSelect').value=month;
 $('#calTitle').textContent=view==='year'?'El año 2027':MONTHS[month]+' de 2027';
 details();
}
function details(){
 $('#dayTitle').textContent=long(selected).replace(/^./,c=>c.toUpperCase());
 const ex=EXTRA.filter(e=>e[0]===selected).map(e=>e[1]);
 $('#dayHol').innerHTML=[...(holidays[selected]?['Festivo: '+holidays[selected]]:[]),...ex].map(x=>'<p>'+esc(x)+'</p>').join('');
 const day=events.filter(e=>e.date===selected);
 $('#dayEvents').innerHTML=day.map(e=>'<li><span>'+esc(e.text)+'</span><button class="del" type="button" data-del="'+esc(e.id)+'" aria-label="Borrar cita">×</button></li>').join('');
 const sorted=events.slice().sort((a,b)=>a.date.localeCompare(b.date));
 $('#allEvents').innerHTML=sorted.length?sorted.map(e=>'<div class="ag"><button type="button" data-go="'+esc(e.date)+'"><b>'+esc(fmt(e.date))+'</b> — '+esc(e.text)+'</button><button class="del" type="button" data-del="'+esc(e.id)+'" aria-label="Borrar cita">×</button></div>').join(''):'<p class="empty">Todavía no tienes citas. Elige un día en el calendario para añadir la primera.</p>';
 $('#eventCount').textContent=events.length;
}
function select(s,reveal){
 if(!s||!/^2027-/.test(s))return;
 selected=s;month=parse(s).getUTCMonth();$('#eventDate').value=s;render();
 if(reveal){$('#calendario').scrollIntoView({behavior:RM?'auto':'smooth'});if(innerWidth<=950)$('#detail').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});}
 else if(innerWidth<=950)$('#detail').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'});
}
$('#monthSelect').innerHTML=MONTHS.map((m,i)=>'<option value="'+i+'">'+m+'</option>').join('');
$('#holList').innerHTML=HOL.map(function(x){const s=x[0],n=x[1];return '<button type="button" class="holitem" data-go="'+s+'"><b>'+parse(s).getUTCDate()+'</b><span><strong>'+esc(n)+'</strong><small>'+WD[parse(s).getUTCDay()]+' '+fmt(s)+'</small></span></button>';}).join('');
$('#otherDates').innerHTML=EXTRA.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(function(x){const s=x[0],n=x[1];return '<button type="button" data-go="'+s+'">'+pad(parse(s).getUTCDate())+'/'+pad(parse(s).getUTCMonth()+1)+' · '+esc(n)+'</button>';}).join('');

document.addEventListener('click',e=>{
 const d=e.target.closest('[data-date]');if(d){select(d.dataset.date);return;}
 const m=e.target.closest('[data-month]');if(m){month=+m.dataset.month;view='month';render();return;}
 const v=e.target.closest('[data-view]');if(v){view=v.dataset.view;render();return;}
 const g=e.target.closest('[data-go]');if(g){select(g.dataset.go,true);return;}
 const del=e.target.closest('[data-del]');if(del){events=events.filter(x=>String(x.id)!==del.dataset.del);save();render();}
});
$('#prev').onclick=()=>{month=(month+11)%12;render();};
$('#next').onclick=()=>{month=(month+1)%12;render();};
$('#monthSelect').onchange=e=>{month=+e.target.value;render();};
$('#sunday').onchange=render;
$('#eventDate').onchange=e=>{if(/^2027-/.test(e.target.value)){selected=e.target.value;render();}};
$('#eventForm').onsubmit=e=>{
 e.preventDefault();const s=$('#eventDate').value,t=$('#eventText').value.trim();
 if(!/^2027-\d{2}-\d{2}$/.test(s)||isNaN(parse(s))||parse(s).getUTCFullYear()!==2027){$('#status').textContent='Elige una fecha de 2027.';return;}
 if(!t)return;
 events.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),date:s,text:t});
 selected=s;month=parse(s).getUTCMonth();$('#eventText').value='';$('#status').textContent='';save();render();
};
$('#print').onclick=$('#printHero').onclick=()=>window.print();
$('#export').onclick=()=>{
 if(!events.length){$('#status').textContent='Añade al menos una cita para exportarla.';return;}
 const slash=String.fromCharCode(92);
 const escI=s=>s.split(slash).join(slash+slash).replace(/\n/g,slash+'n').replace(/,/g,slash+',').replace(/;/g,slash+';');
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Alma2027//Calendario 2027//ES','CALSCALE:GREGORIAN'];
 for(const e of events){const nx=parse(e.date);nx.setUTCDate(nx.getUTCDate()+1);lines.push('BEGIN:VEVENT','UID:'+e.id+'@calendario-2027','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+e.date.replace(/-/g,''),'DTEND;VALUE=DATE:'+nx.toISOString().slice(0,10).replace(/-/g,''),'SUMMARY:'+escI(e.text),'END:VEVENT');}
 lines.push('END:VCALENDAR');
 const folded=lines.map(l=>{const enc=new TextEncoder();let out='',part='';for(const ch of l){if(enc.encode(part+ch).length>73){out+=part+'\r\n ';part='';}part+=ch;}return out+part;}).join('\r\n')+'\r\n';
 const url=URL.createObjectURL(new Blob([folded],{type:'text/calendar;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='mis-citas-2027.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 $('#status').textContent='Citas exportadas. Puedes importar el archivo en tu aplicación de calendario.';
};
function working(a,b){let n=0;for(let d=parse(a);d<=parse(b);d.setUTCDate(d.getUTCDate()+1)){const w=d.getUTCDay(),s=d.toISOString().slice(0,10);if(w!==0&&w!==6&&!holidays[s])n++;}return n;}
$('#workDays').textContent=working('2027-01-01','2027-12-31');
function calcWork(){
 const a=$('#from').value,b=$('#to').value;
 if(!/^2027-/.test(a)||!/^2027-/.test(b)||a>b){$('#workOut').textContent='Elige un periodo válido dentro de 2027.';return;}
 const n=working(a,b),extra=Math.max(0,Math.floor(Number($('#localDays').value)||0)),res=Math.max(0,n-extra);
 const total=Math.round((parse(b)-parse(a))/86400000)+1;
 $('#workOut').textContent=res+(res===1?' día laborable':' días laborables')+' de '+total+(total===1?' día':' días')+' en total';
}
['from','to','localDays'].forEach(id=>$('#'+id).addEventListener('input',calcWork));
const bridges=[
 ['1 al 3 de enero','Año Nuevo cae en viernes: tres días seguidos de descanso.'],
 ['26 al 28 de marzo','Viernes Santo seguido del fin de semana de Resurrección.'],
 ['30 de octubre al 1 de noviembre','Todos los Santos cae en lunes: tres días de fin de semana.'],
 ['4 al 8 de diciembre','Con el lunes 6 y el miércoles 8 festivos, puedes unir cinco días descansando también el martes 7.']
];
$('#bridgeList').innerHTML=bridges.map(x=>'<div class="bridge"><b>'+x[0]+'</b><p>'+x[1]+'</p></div>').join('');
function tick(){const t=new Date(2027,0,1)-new Date();if(t>0){const days=Math.floor(t/86400000),hours=Math.floor(t%86400000/3600000);$('#countdown').textContent='Faltan '+days+(days===1?' día':' días')+' y '+hours+(hours===1?' hora':' horas')+' para 2027';}else{const d=new Date();$('#countdown').textContent=d.getFullYear()===2027?'Hoy es '+d.getDate()+' de '+MONTHS[d.getMonth()].toLowerCase()+' de 2027':'Calendario del año 2027';}}
tick();setInterval(tick,60000);calcWork();$('#eventDate').value=selected;render();
