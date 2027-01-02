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

const K='pared-viva-v1';
const f=n=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(n);
let rooms=[{name:'Salón',l:4,w:3.5,h:2.5,doors:1,windows:1,ceiling:false}];
let cans=[{s:.75,p:8,on:true},{s:2.5,p:23,on:true},{s:4,p:34,on:true},{s:5,p:41,on:false},{s:15,p:105,on:true}];
const globals=[...document.querySelectorAll('[data-g]')];
const saved=store(K);
if(saved&&Array.isArray(saved.rooms)&&saved.rooms.length&&Array.isArray(saved.cans)&&saved.cans.length===5){
 rooms=saved.rooms.slice(0,20);cans=saved.cans;
 globals.forEach(el=>{const k=el.dataset.g;if(saved.g&&k in saved.g){if(el.type==='checkbox')el.checked=!!saved.g[k];else el.value=saved.g[k];}});
}
let summary='',valid=false,cacheKey='',cacheValue=null;
const colors=[['#e63e88','Fucsia'],['#16a6a0','Turquesa'],['#f7c948','Mostaza'],['#9bb49a','Salvia'],['#7895c8','Azul'],['#f1e6d2','Blanco cálido']];
function roomDraw(){
 E('rooms').innerHTML=rooms.map((r,i)=>'<article class="room" data-room="'+i+'"><div class="room-head"><input aria-label="Nombre de la habitación '+(i+1)+'" data-r="name" maxlength="50" value="'+esc(r.name)+'">'+(rooms.length>1?'<button type="button" class="remove" data-del="'+i+'">Eliminar</button>':'')+'</div><div class="fields">'+
 [['l','Largo (m)',.1,100,'any'],['w','Ancho (m)',.1,100,'any'],['h','Alto (m)',.1,20,'any'],['doors','Puertas',0,100,1],[ 'windows','Ventanas',0,100,1]].map(a=>'<label class="f">'+a[1]+'<input type="number" data-r="'+a[0]+'" min="'+a[2]+'" max="'+a[3]+'" step="'+a[4]+'" value="'+esc(r[a[0]])+'"></label>').join('')+
 '</div><div class="room-foot"><label class="check"><input type="checkbox" data-r="ceiling" '+(r.ceiling?'checked':'')+'> Pintar también el techo con la misma pintura</label><strong class="area" id="area'+i+'"></strong></div></article>').join('');
 E('addRoom').disabled=rooms.length>=20;
}
function canDraw(){
 E('cans').innerHTML=cans.map((c,i)=>'<div class="can"><label class="check"><input type="checkbox" data-c="'+i+'" data-ck="on" '+(c.on?'checked':'')+'> '+f(c.s)+' litros</label><label class="f">Precio por bote (€)<input type="number" min="0" max="10000" step="any" data-c="'+i+'" data-ck="p" value="'+esc(c.p)+'"></label></div>').join('');
}
function optimize(liters){
 const av=cans.filter(c=>c.on);if(!av.length)return null;
 const need=Math.ceil(liters*4-1e-8),key=JSON.stringify([need,av]);
 if(key===cacheKey)return cacheValue;
 const base=av.map(()=>0);let rest=need;
 const limited=need>1200;
 if(limited){
  let bi=0;av.forEach((c,i)=>{if(c.p/c.s<av[bi].p/av[bi].s)bi=i;});
  const size=Math.round(av[bi].s*4);
  base[bi]=Math.max(0,Math.floor((need-600)/size));rest=need-base[bi]*size;
 }
 const maxSize=Math.max(...av.map(c=>Math.round(c.s*4))),limit=rest+maxSize;
 const cost=new Float64Array(limit+1).fill(Infinity),count=new Uint32Array(limit+1),prev=new Int32Array(limit+1).fill(-1);
 cost[0]=0;
 for(let q=0;q<=limit;q++){
  if(!Number.isFinite(cost[q]))continue;
  for(let i=0;i<av.length;i++){const t=q+Math.round(av[i].s*4);if(t>limit)continue;
   const nc=cost[q]+Number(av[i].p);
   if(nc<cost[t]-1e-9||(Math.abs(nc-cost[t])<1e-9&&count[q]+1<count[t])){cost[t]=nc;count[t]=count[q]+1;prev[t]=i;}
  }
 }
 let best=-1;for(let q=rest;q<=limit;q++)if(Number.isFinite(cost[q])&&(best<0||cost[q]<cost[best]-1e-9))best=q;
 const counts=base.slice();for(let q=best;q>0;){const i=prev[q];counts[i]++;q-=Math.round(av[i].s*4);}
 const items=av.map((c,i)=>({s:c.s,n:counts[i],cost:counts[i]*Number(c.p)})).filter(x=>x.n);
 const out={items,limited,cost:items.reduce((a,x)=>a+x.cost,0),liters:items.reduce((a,x)=>a+x.n*x.s,0)};
 cacheKey=key;cacheValue=out;return out;
}
function calc(){
 const g={};globals.forEach(el=>{g[el.dataset.g]=el.type==='checkbox'?el.checked:el.value;});
 store(K,{rooms,cans,g});
 E('primerBox').hidden=!g.primer;
 ['wall','wallL','wallR'].forEach(id=>E(id).setAttribute('fill',g.color));
 E('wallL').setAttribute('opacity','.85');E('wallR').setAttribute('opacity','.72');
 E('colors').innerHTML=colors.map(c=>'<button type="button" data-color="'+c[0]+'" aria-label="'+c[1]+'" title="'+c[1]+'" aria-pressed="'+(g.color===c[0])+'" style="background:'+c[0]+'"></button>').join('');
 let error='';
 document.querySelectorAll('input[type=number]').forEach(el=>{
  if(el.dataset.g==='primerYield'&&!g.primer)return;
  if(el.dataset.c!==undefined&&!cans[Number(el.dataset.c)].on)return;
  const good=el.value!==''&&el.validity.valid&&Number.isFinite(Number(el.value));
  el.setAttribute('aria-invalid',String(!good));
  if(!good&&!error)error='Revisa las medidas, los rendimientos y los precios: hay un campo vacío o fuera de rango.';
 });
 let area=0,walls=0;const rows=[];
 if(!error)rooms.forEach((r,i)=>{
  const wall=2*(Number(r.l)+Number(r.w))*Number(r.h)-Number(r.doors)*Number(g.dw)*Number(g.dh)-Number(r.windows)*Number(g.ww)*Number(g.wh);
  if(wall<0)error='Las puertas y ventanas superan la superficie de las paredes de '+(r.name||'una habitación')+'.';
  const a=wall+(r.ceiling?Number(r.l)*Number(r.w):0);
  walls+=wall;area+=a;rows.push({name:r.name||'Habitación '+(i+1),a,liters:a*Number(g.coats)/Number(g.yield)*(1+Number(g.waste)/100)});
  E('area'+i).textContent=wall<0?'Revisa los huecos':f(a)+' m² para pintar';
 });
 valid=!error;
 ['download','print','copy'].forEach(id=>E(id).disabled=!valid);
 if(error){E('result').innerHTML='<p class="error">'+esc(error)+'</p>';summary='';return;}
 const per=area*Number(g.coats)/Number(g.yield),liters=per*(1+Number(g.waste)/100);
 const opt=optimize(liters);
 const primer=g.primer?walls/Number(g.primerYield)*(1+Number(g.waste)/100):0;
 E('result').innerHTML='<div class="big" id="liters">'+f(liters)+' L</div><p>de pintura para '+Number(g.coats)+' '+(Number(g.coats)===1?'mano':'manos')+', con un '+f(Number(g.waste))+' % de margen</p>'+
 '<div class="metrics"><div><b>'+f(area)+'</b><span>m² que vas a pintar</span></div><div><b>'+rooms.length+'</b><span>'+(rooms.length===1?'habitación':'habitaciones')+'</span></div><div><b id="cost">'+(opt?euro(opt.cost):'—')+'</b><span>coste de la pintura</span></div></div>'+
 '<div class="buy"><h3>'+(opt&&opt.limited?'Compra recomendada':'La compra más económica')+'</h3>'+(opt?'<ul>'+opt.items.map(x=>'<li><span>'+x.n+' × '+f(x.s)+' L</span><strong>'+euro(x.cost)+'</strong></li>').join('')+'</ul><p class="muted" style="margin-bottom:0">Compras '+f(opt.liters)+' L. Te sobrarían unos '+f(Math.max(0,opt.liters-per))+' L si usas solo la cantidad estimada sin gastar el margen.</p>':'<p>Selecciona al menos un tamaño de bote para calcular la compra.</p>')+'</div>'+
 (g.primer?'<p><strong>Imprimación:</strong> '+f(primer)+' L para una mano en las paredes. No incluida en el coste.</p>':'')+
 '<table class="detail"><thead><tr><th>Habitación</th><th>Pintura</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(r.name)+' · '+f(r.a)+' m²</td><td>'+f(r.liters)+' L</td></tr>').join('')+'</tbody></table>';
 summary='Pared Viva — lista de pintura\n'+rows.map(r=>'- '+r.name+': '+f(r.a)+' m², '+f(r.liters)+' L').join('\n')+'\n\nTotal: '+f(liters)+' L. '+g.coats+' manos, '+g.yield+' m²/L por mano, margen '+g.waste+' %.';
 if(opt)summary+='\nCompra: '+opt.items.map(x=>x.n+' × '+f(x.s)+' L').join(', ')+'. Coste: '+euro(opt.cost)+'.';
 if(g.primer)summary+='\nImprimación: '+f(primer)+' L (sin incluir en el coste).';
}
E('rooms').addEventListener('input',e=>{const el=e.target,box=el.closest('[data-room]');if(!box||!el.dataset.r)return;rooms[Number(box.dataset.room)][el.dataset.r]=el.type==='checkbox'?el.checked:el.value;calc();});
E('rooms').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;rooms.splice(Number(b.dataset.del),1);roomDraw();calc();});
E('addRoom').onclick=()=>{if(rooms.length<20){rooms.push({name:'Habitación '+(rooms.length+1),l:3,w:3,h:2.5,doors:1,windows:1,ceiling:false});roomDraw();calc();}};
E('cans').addEventListener('input',e=>{const el=e.target;if(el.dataset.c===undefined)return;cans[Number(el.dataset.c)][el.dataset.ck]=el.type==='checkbox'?el.checked:el.value;calc();});
globals.forEach(el=>el.addEventListener('input',calc));
E('colors').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(!b)return;document.querySelector('[data-g=color]').value=b.dataset.color;calc();});
E('download').onclick=()=>{if(valid)download31('lista-de-pintura.txt',summary);};
E('print').onclick=()=>window.print();
E('copy').onclick=()=>{if(valid)copy31(summary);};
roomDraw();canDraw();calc();
