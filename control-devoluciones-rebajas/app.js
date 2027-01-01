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

let items=store('d0101-devoluciones')||[],editing=null,filter='todos';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2],12);};
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d);};
const fmt=s=>parse(s).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'});
const diff=(a,b)=>{const x=a.split('-').map(Number),y=b.split('-').map(Number);return Math.round((Date.UTC(x[0],x[1]-1,x[2])-Date.UTC(y[0],y[1]-1,y[2]))/86400000);};
const deadline=x=>add(x.date,+x.days);
function state(x){
 if(x.status==='returned')return ['returned','Devuelto'];
 if(x.status==='kept')return ['closed','Me lo quedo'];
 const n=diff(deadline(x),iso(new Date()));
 if(n<0)return ['expired','Plazo terminado'];
 if(n===0)return ['today','Último día'];
 if(n<=3)return ['soon',n===1?'Queda 1 día':'Quedan '+n+' días'];
 return ['open','Quedan '+n+' días'];
}
const sync=group('filter',[['todos','Todas'],['abiertas','Plazo abierto'],['returned','Devueltas'],['kept','Me las quedo']],()=>filter,v=>{filter=v;render();});
function render(){
 const spent=items.filter(x=>x.status!=='returned').reduce((a,x)=>a+ +x.price,0);
 const refunded=items.filter(x=>x.status==='returned').reduce((a,x)=>a+ +x.price,0);
 const active=x=>['open','soon','today'].includes(state(x)[0]);
 E('spent').textContent=euro(spent);E('refunded').textContent=euro(refunded);E('pending').textContent=items.filter(active).length;
 const shown=items.filter(x=>filter==='todos'||(filter==='abiertas'?active(x):x.status===filter)).slice().sort((a,b)=>(Number(active(b))-Number(active(a)))||deadline(a).localeCompare(deadline(b)));
 E('list').innerHTML=shown.map(x=>{const st=state(x);return '<article class="purchase"><div class="info"><h3>'+esc(x.item)+'</h3><p>'+esc(x.shop)+' · '+(x.type==='online'?'Online':'Tienda física')+'</p>'+(x.note?'<p class="muted">'+esc(x.note)+'</p>':'')+'</div><div><p><b>'+euro(+x.price)+'</b></p><p class="muted">'+(x.type==='online'?'Recibido: ':'Comprado: ')+fmt(x.date)+'</p></div><div><span class="badge '+st[0]+'">'+st[1]+'</span><p class="muted">Hasta el '+fmt(deadline(x))+'</p></div><div class="actions"><button class="btn soft" type="button" data-act="edit" data-id="'+esc(x.id)+'">Editar</button>'+(x.status?'<button class="btn soft" type="button" data-act="reopen" data-id="'+esc(x.id)+'">Reabrir</button>':'<button class="btn soft" type="button" data-act="returned" data-id="'+esc(x.id)+'">Devuelto</button><button class="btn soft" type="button" data-act="kept" data-id="'+esc(x.id)+'">Me lo quedo</button>')+'<button class="btn soft" type="button" data-act="delete" data-id="'+esc(x.id)+'" aria-label="Eliminar '+esc(x.item)+'">Eliminar</button></div></article>';}).join('')||'<p class="empty">'+(items.length?'No hay compras en este apartado.':'Aún no has apuntado compras. Añade la primera para calcular su fecha límite.')+'</p>';
 budget();store('d0101-devoluciones',items);
}
function budget(){
 const v=E('budget').value,b=parseFloat(v),spent=items.filter(x=>x.status!=='returned').reduce((a,x)=>a+ +x.price,0);
 if(!v||!Number.isFinite(b)||b<0){E('bar').style.width='0';E('budgetText').textContent='Añade un presupuesto para seguir tus gastos.';return;}
 const p=b>0?spent/b*100:(spent>0?100:0);
 E('bar').style.width=Math.min(100,p)+'%';E('bar').parentElement.classList.toggle('over',spent>b);
 E('budgetText').textContent=spent>b?'Has superado tu presupuesto en '+euro(spent-b)+'.':'Te quedan '+euro(b-spent)+' de '+euro(b)+'.';
}
const savedBudget=store('d0101-presupuesto-rebajas');if(savedBudget!==null&&savedBudget!==undefined)E('budget').value=savedBudget;
E('budget').oninput=()=>{store('d0101-presupuesto-rebajas',E('budget').value);budget();};
function explain(){
 const online=E('type').value==='online';E('dateLabel').textContent=online?'Fecha de recepción':'Fecha de compra';
 E('explain').textContent=online?'Por defecto se usan 14 días naturales desde la recepción. Comprueba si tu producto tiene alguna excepción.':'Introduce el plazo que indique la tienda en su política de devoluciones.';
 const d=E('date').value,n=E('days').value;
 if(d&&n!==''&&+n>=0&&+n<=365)E('explain').textContent+=' Fecha límite calculada: '+fmt(add(d,Math.floor(+n)))+'.';
}
E('type').onchange=()=>{if(E('type').value==='online')E('days').value=14;else if(!editing)E('days').value='';explain();};
E('date').oninput=explain;E('days').oninput=explain;
function reset(){editing=null;E('form').reset();E('date').value=iso(new Date());E('days').value=14;E('submit').textContent='Guardar compra';E('cancel').classList.add('hidden');explain();}
E('form').onsubmit=e=>{
 e.preventDefault();
 const x={id:editing||String(Date.now()),item:E('item').value.trim(),shop:E('shop').value.trim(),price:Number(E('price').value),type:E('type').value,date:E('date').value,days:Number(E('days').value),note:E('note').value.trim(),status:''};
 if(!x.item||!x.shop||!x.date||!Number.isFinite(x.price)||x.price<0||E('days').value===''||!Number.isInteger(x.days)||x.days<0||x.days>365){say('Revisa los datos de la compra.');return;}
 if(editing){const i=items.findIndex(a=>a.id===editing);if(i>=0){x.status=items[i].status;items[i]=x;}}else items.push(x);
 filter='todos';sync();reset();render();say('Compra guardada.');
};
E('cancel').onclick=reset;
E('list').onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const x=items.find(a=>a.id===b.dataset.id);if(!x)return;
 const a=b.dataset.act;
 if(a==='edit'){editing=x.id;['item','shop','price','type','date','days','note'].forEach(k=>E(k).value=x[k]);E('submit').textContent='Guardar cambios';E('cancel').classList.remove('hidden');explain();E('nueva').scrollIntoView({behavior:'smooth'});return;}
 if(a==='delete'){if(!confirm('¿Eliminar esta compra?'))return;items=items.filter(i=>i.id!==x.id);}
 else x.status=a==='reopen'?'':a;
 render();
};
const NL=String.fromCharCode(10),CR=String.fromCharCode(13)+NL;
const BS=String.fromCharCode(92);
function icsEscape(s){return String(s).split(BS).join(BS+BS).split(';').join(BS+';').split(',').join(BS+',').split(NL).join(BS+'n');}
E('calendar').onclick=()=>{
 const a=items.filter(x=>!x.status&&diff(deadline(x),iso(new Date()))>=0);
 if(!a.length){say('No hay plazos abiertos para añadir al calendario.');return;}
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ticket al dia//Devoluciones//ES','CALSCALE:GREGORIAN'];
 a.forEach(x=>lines.push('BEGIN:VEVENT','UID:'+x.id+'@ticket-al-dia','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+deadline(x).split('-').join(''),'DTEND;VALUE=DATE:'+add(deadline(x),1).split('-').join(''),'SUMMARY:'+icsEscape('Último día para devolver: '+x.item+' ('+x.shop+')'),'BEGIN:VALARM','TRIGGER:PT9H','ACTION:DISPLAY','DESCRIPTION:Revisa tu devolución','END:VALARM','END:VEVENT'));
 lines.push('END:VCALENDAR');
 // Fold long content lines into chunks acceptable for calendar applications.
 const folded=lines.map(l=>{const chars=Array.from(l);let out='',chunk='';for(const c of chars){if(new TextEncoder().encode(chunk+c).length>70){out+=chunk+CR+' ';chunk='';}chunk+=c;}return out+chunk;});
 download31('devoluciones.ics',folded.join(CR)+CR,'text/calendar;charset=utf-8');say('Calendario descargado. Abre el archivo para importar las fechas.');
};
E('backup').onclick=()=>download31('mis-compras-rebajas.json',JSON.stringify({version:1,items,budget:E('budget').value},null,2),'application/json');
E('import').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
 const d=JSON.parse(await f.text());
 if(!d||!Array.isArray(d.items))throw Error('format');
 const valid=d.items.every(x=>x&&typeof x.id==='string'&&typeof x.item==='string'&&typeof x.shop==='string'&&Number.isFinite(x.price)&&x.price>=0&&['online','tienda'].includes(x.type)&&typeof x.date==='string'&&x.date.split('-').length===3&&!isNaN(parse(x.date))&&iso(parse(x.date))===x.date&&Number.isInteger(x.days)&&x.days>=0&&x.days<=365&&['','returned','kept'].includes(x.status)&&(x.note===undefined||typeof x.note==='string'));
 if(!valid||new Set(d.items.map(x=>x.id)).size!==d.items.length)throw Error('invalid');
 if(items.length&&!confirm('La copia sustituirá las compras actuales. ¿Continuar?'))return;
 items=d.items;if(typeof d.budget==='string'){E('budget').value=d.budget;store('d0101-presupuesto-rebajas',d.budget);}reset();render();say('Copia importada.');
 }catch(err){say('No se ha podido importar: el archivo no es una copia válida.');}
 finally{e.target.value='';}
};
reset();render();
