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

const colors=['#3456d6','#e7784c','#198b79','#a657b5','#c99b19','#d64f7a','#3d91bd','#6d8b32','#765dcc','#a8663d'];
function baseRows(){return [
['Vivienda','need'],['Suministros','need'],['Alimentación','need'],['Transporte','need'],['Salud y seguros','need'],['Ocio y restaurantes','want'],['Compras y suscripciones','want']
].map((a,i)=>({id:String(i+1),name:a[0],type:a[1],planned:0,actual:0}));}
function blank(){return {income:0,saving:0,goal:0,rule:'50,30,20',rows:baseRows()};}
const now=new Date();
function ym(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
let month=ym(now),store={};
try{const x=JSON.parse(localStorage.getItem('presupuesto-mensual-v1'));if(x&&typeof x==='object'&&!Array.isArray(x))store=x;}catch(e){}
function valid(d){return d&&Array.isArray(d.rows)&&d.rows.every(r=>r&&typeof r.name==='string');}
function current(){if(!valid(store[month]))store[month]=blank();return store[month];}
let data=current();
function save(){store[month]=data;try{localStorage.setItem('presupuesto-mensual-v1',JSON.stringify(store));}catch(e){say('No se ha podido guardar en este navegador. Descarga el CSV para conservar tus datos.');}}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function prevMonth(){const [y,m]=month.split('-').map(Number);return ym(new Date(y,m-2,1));}
function renderRows(){
 const box=E('expenses');box.replaceChildren();
 data.rows.forEach((r,i)=>{
 const row=el('div','expense'),cat=el('div','cat'),dot=el('i','dot');dot.style.background=colors[i%colors.length];cat.append(dot,el('span','',r.name));row.append(cat);
 for(const [key,label] of [['planned','Previsto (€)'],['actual','Real (€)']]){
 const wrap=el('label','money');wrap.dataset.label=label;
 const inp=el('input');inp.type='number';inp.min='0';inp.max='10000000';inp.step='.01';inp.inputMode='decimal';inp.value=num(r[key]);inp.setAttribute('aria-label',r.name+': '+label);inp.dataset.key=key;
 inp.addEventListener('input',()=>{r[key]=num(inp.value);changed();});wrap.append(inp);row.append(wrap);
 }
 const del=el('button','del','×');del.type='button';del.setAttribute('aria-label','Eliminar '+r.name);del.onclick=()=>{data.rows.splice(i,1);save();renderRows();summary();};row.append(del);box.append(row);
 });
}
function renderAll(){E('month').value=month;for(const k of ['income','saving','goal'])E(k).value=num(data[k]);E('rule').value=data.rule||'50,30,20';renderRows();summary();}
function changed(){save();summary();}
function summary(){
 const income=num(data.income),saving=num(data.saving);
 let planned=0,spent=0,need=0,want=0;
 data.rows.forEach((r,i)=>{planned+=num(r.planned);spent+=num(r.actual);if(r.type==='need')need+=num(r.actual);else want+=num(r.actual);
 const row=E('expenses').children[i];if(row)row.querySelector('[data-key=actual]').classList.toggle('over',num(r.actual)>num(r.planned)&&num(r.actual)>0);});
 const available=income-spent-saving;
 E('spent').textContent=euro(spent);E('planned').textContent='Previsto: '+euro(planned);
 E('available').textContent=euro(available);E('available').parentElement.classList.toggle('negative',available<0);
 const [y,m]=month.split('-').map(Number),totalDays=new Date(y,m,0).getDate();
 let days=0;
 if(month===ym(now))days=totalDays-now.getDate()+1;else if(month>ym(now))days=totalDays;
 E('daily').textContent=euro(days?Math.max(0,available)/days:0);
 E('daysText').textContent=days?'Para '+days+(days===1?' día':' días')+(month===ym(now)?' contando hoy':''):'Este mes ya ha terminado';
 let acc=0,stops=[];const legend=E('legend');legend.replaceChildren();
 data.rows.forEach((r,i)=>{const v=num(r.actual);if(!v)return;const start=acc;acc+=v/spent*100;stops.push(colors[i%colors.length]+' '+start+'% '+acc+'%');
 const l=el('div','legend'),d=el('i','dot');d.style.background=colors[i%colors.length];l.append(d,el('span','',r.name),el('b','',euro(v)));legend.append(l);});
 E('donut').style.background=stops.length?'conic-gradient('+stops.join(',')+')':'#e5e9f5';
 E('donutTotal').textContent=euro(spent);E('donutLabel').textContent=spent?'gastos reales':'sin gastos';
 const goal=num(data.goal),months=saving>0?Math.ceil(goal/saving):0;
 E('goalText').textContent=!goal?'Indica un objetivo para saber cuántos meses necesitas.':saving>0?'Ahorrando '+euro(saving)+' al mes, alcanzarás tu objetivo en '+months+(months===1?' mes.':' meses.'):'Aparta una cantidad mensual para calcular cuándo llegarás a tu objetivo.';
 const pct=(data.rule||'50,30,20').split(',').map(Number),rules=E('rules');rules.replaceChildren();
 [['Necesidades',need],['Ocio y otros',want],['Ahorro',saving]].forEach((a,i)=>{
 const target=income*pct[i]/100,d=el('div');d.append(el('span','',a[0]+' · '+pct[i]+' %'),el('b','',euro(target)));
 const pr=el('progress');pr.max=100;pr.value=target?Math.min(100,a[1]/target*100):0;pr.setAttribute('aria-label',a[0]);
 d.append(pr,el('p','muted',(i===2?'Apartado: ':'Gastado: ')+euro(a[1])));rules.append(d);});
}
E('month').onchange=()=>{const v=E('month').value;if(!/^\d{4}-\d{2}$/.test(v)||v<'2020-01'||v>'2100-12'){E('month').value=month;return;}month=v;data=current();renderAll();say('');};
for(const k of ['income','saving','goal'])E(k).oninput=()=>{data[k]=num(E(k).value);changed();};
E('rule').onchange=()=>{data.rule=E('rule').value;changed();};
function hasData(){return num(data.income)>0||num(data.saving)>0||num(data.goal)>0||data.rows.some(r=>num(r.actual)||num(r.planned));}
E('addForm').onsubmit=e=>{e.preventDefault();const name=E('newName').value.trim();if(!name)return;data.rows.push({id:String(Date.now()),name,type:E('newType').value,planned:0,actual:0});E('newName').value='';save();renderRows();summary();};
E('example').onclick=()=>{if(hasData()&&!confirm('¿Sustituir los datos de este mes por un ejemplo?'))return;
 data=blank();data.income=1800;data.saving=250;data.goal=1500;const p=[700,130,320,90,70,150,90],a=[700,145,210,90,0,85,35];data.rows.forEach((r,i)=>{r.planned=p[i];r.actual=a[i];});save();renderAll();say('Ejemplo cargado. Puedes cambiar todas las cantidades.');};
E('copyPrev').onclick=()=>{const p=store[prevMonth()];if(!valid(p)){say('No hay datos guardados del mes anterior.');return;}if(hasData()&&!confirm('¿Sustituir los datos de este mes por el presupuesto del mes anterior?'))return;
 data=JSON.parse(JSON.stringify(p));data.rows.forEach(r=>r.actual=0);save();renderAll();say('Presupuesto anterior copiado. Los gastos reales empiezan en cero.');};
E('clear').onclick=()=>{if(!confirm('¿Vaciar todos los datos de este mes?'))return;data=blank();save();renderAll();say('Mes vaciado.');};
function csvCell(v){let s=String(v);if(typeof v==='string'&&/^[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
E('csv').onclick=()=>{const n=v=>num(v).toFixed(2).replace('.',',');
 const rows=[['Mes','Concepto','Tipo','Previsto (€)','Real (€)'],...data.rows.map(r=>[month,r.name,r.type==='need'?'Necesidad':'Ocio y otros',n(r.planned),n(r.actual)]),[month,'Ingresos','',n(data.income),n(data.income)],[month,'Ahorro','',n(data.saving),n(data.saving)]];
 download31('presupuesto-'+month+'.csv','\ufeff'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');say('CSV descargado.');};
E('print').onclick=()=>window.print();
function small(){const v=num(E('smallCost').value,0,100000)*num(E('smallFreq').value,0,100);E('smallResult').textContent=euro(v*52/12)+' al mes · '+euro(v*52)+' al año';}
E('smallCost').oninput=small;E('smallFreq').oninput=small;small();renderAll();
