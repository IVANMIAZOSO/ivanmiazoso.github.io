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

const units={
weight:{base:'kg',list:[['g','g',.001],['kg','kg',1]]},
volume:{base:'l',list:[['ml','ml',.001],['cl','cl',.01],['l','l',1]]},
unit:{base:'ud.',list:[['ud','ud.',1],['dozen','docenas',12]]}
};
const offers=[['none','Sin oferta'],['pct','Descuento directo (%)'],['second','Segunda unidad con descuento'],['3x2','3 × 2'],['2x1','2 × 1']];
let state=store('d0201-precios');
function defaults(){return {kind:'weight',consumption:2,products:[
{name:'Envase pequeño',price:1.8,amount:500,unit:'g',packs:2,offer:'none',discount:0},
{name:'Envase grande',price:3.2,amount:1,unit:'kg',packs:2,offer:'none',discount:0},
{name:'Envase en oferta',price:2.4,amount:750,unit:'g',packs:3,offer:'3x2',discount:0}
]};}
if(!state||!Array.isArray(state.products)||!units[state.kind])state=defaults();
const precise=n=>new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:3}).format(n);
function persist(){store('d0201-precios',state);}
function calc(p){
 const u=units[state.kind].list.find(u=>u[0]===p.unit);
 const price=Number(p.price),amount=Number(p.amount),packs=Number(p.packs),d=Number(p.discount);
 if(String(p.price).trim()===''||String(p.amount).trim()===''||!u||!Number.isFinite(price)||price<0||!Number.isFinite(amount)||amount<=0||!Number.isInteger(packs)||packs<1||packs>1000)return null;
 let factor=packs;
 if(['pct','second'].includes(p.offer)&&(!Number.isFinite(d)||d<0||d>100))return null;
 if(p.offer==='pct')factor-=packs*d/100;
 if(p.offer==='second')factor-=Math.floor(packs/2)*d/100;
 if(p.offer==='3x2')factor-=Math.floor(packs/3);
 if(p.offer==='2x1')factor-=Math.floor(packs/2);
 const total=price*factor,quantity=amount*u[2]*packs;
 return {total,quantity,unit:total/quantity,discount:price*packs-total};
}
function results(){return state.products.map((p,i)=>({p,i,c:calc(p)})).filter(x=>x.c).sort((a,b)=>a.c.unit-b.c.unit);}
function field(i,k,label,type='number',extra=''){return '<label class="f">'+label+'<input data-i="'+i+'" data-k="'+k+'" type="'+type+'" '+(type==='number'?'min="0" step="any" inputmode="decimal" ':'')+'value="'+esc(state.products[i][k])+'" '+extra+'></label>';}
function draw(){
 E('kind').value=state.kind;
 E('products').innerHTML=state.products.map((p,i)=>'<article class="product" id="product-'+i+'"><div class="product-head"><span class="letter">'+String.fromCharCode(65+i)+'</span><input aria-label="Nombre del producto '+(i+1)+'" data-i="'+i+'" data-k="name" maxlength="60" value="'+esc(p.name)+'">'+(state.products.length>2?'<button class="remove" data-remove="'+i+'" aria-label="Eliminar producto '+(i+1)+'">×</button>':'')+'</div><div class="fields">'+
 field(i,'price','Precio por envase (€)')+
 '<label class="f">Contenido por envase<span class="pair"><input aria-label="Contenido del producto '+(i+1)+'" data-i="'+i+'" data-k="amount" type="number" min="0" step="any" value="'+esc(p.amount)+'"><select aria-label="Unidad del producto '+(i+1)+'" data-i="'+i+'" data-k="unit">'+units[state.kind].list.map(u=>'<option value="'+u[0]+'" '+(p.unit===u[0]?'selected':'')+'>'+u[1]+'</option>').join('')+'</select></span></label>'+
 field(i,'packs','Número de envases','number','max="1000"')+
 '<label class="f">Oferta<select data-i="'+i+'" data-k="offer">'+offers.map(o=>'<option value="'+o[0]+'" '+(p.offer===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></label>'+
 (['pct','second'].includes(p.offer)?field(i,'discount','Descuento (%)','number','max="100"'):'')+
 '</div><div class="product-price" id="price-'+i+'"></div></article>').join('');
 E('add').disabled=state.products.length>=6;
 update();
}
function update(){
 persist();
 const rs=results(),base=units[state.kind].base;
 const best=rs.length?rs[0].c.unit:0;
 state.products.forEach((p,i)=>{const c=calc(p),el=E('product-'+i);if(!el)return;el.classList.toggle('bad',!c);el.classList.toggle('best',!!c&&rs.length>1&&Math.abs(c.unit-best)<1e-9);
 E('price-'+i).innerHTML=c?'<span>Pagas <strong>'+euro(c.total)+'</strong> por '+precise(c.quantity)+' '+base+(c.discount>0?'<br><small>Descuento aplicado: '+euro(c.discount)+'</small>':'')+'</span><b>'+precise(c.unit)+' €/'+base+'</b>':'<span class="invalid">Introduce un precio válido, un contenido mayor que cero y un número entero de envases (1–1000).</span>';});
 if(rs.length<2){E('winner').innerHTML='<h2>Completa al menos dos productos</h2><p>Introduce los precios y las cantidades para comparar.</p>';E('forecast').textContent='—';}
 else{
 const a=rs[0],z=rs[rs.length-1],diff=z.c.unit-a.c.unit;
 const ties=rs.filter(x=>Math.abs(x.c.unit-a.c.unit)<1e-9);
 E('winner').innerHTML='<h2>'+esc(ties.map(x=>x.p.name||'Producto '+(x.i+1)).join(' y '))+'</h2><div class="big">'+precise(a.c.unit)+' €/'+base+'</div><p>'+(ties.length===rs.length?'Todos los productos válidos cuestan lo mismo por unidad de medida.':'Cuesta un '+precise(z.c.unit?100*diff/z.c.unit:0)+' % menos por '+base+' que '+esc(z.p.name||'el producto más caro')+'.')+'</p>';
 const n=Number(E('consumption').value);
 E('forecast').textContent=Number.isFinite(n)&&n>=0?euro(diff*n)+' al mes · '+euro(diff*n*12)+' al año':'Introduce un consumo válido.';
 }
 const max=rs.length?Math.max(...rs.map(x=>x.c.unit)):0;
 E('ranking').innerHTML=rs.length?rs.map(x=>'<div class="rank"><span>'+String.fromCharCode(65+x.i)+'. '+esc(x.p.name||'Producto '+(x.i+1))+'</span><div class="track"><i style="width:'+(max?Math.max(2,x.c.unit/max*100):2)+'%"></i></div><strong>'+precise(x.c.unit)+' €/'+base+'</strong></div>').join(''):'<p class="empty">No hay productos válidos.</p>';
 E('consumptionLabel').textContent='Consumo mensual ('+base+')';
}
E('products').addEventListener('input',e=>{const el=e.target;if(el.dataset.i===undefined)return;const p=state.products[+el.dataset.i];p[el.dataset.k]=el.value;
if(el.dataset.k==='offer'){draw();const replacement=document.querySelector('[data-i="'+el.dataset.i+'"][data-k="offer"]');if(replacement)replacement.focus();}else update();});
E('products').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){state.products.splice(+b.dataset.remove,1);draw();}});
E('kind').onchange=()=>{
 const old=state.kind,next=E('kind').value;state.kind=next;
 state.products.forEach(p=>{p.unit=units[next].list[0][0];});
 draw();if(old!==next)say('Has cambiado el tipo de producto. Revisa las cantidades y unidades de cada envase.');
};
E('add').onclick=()=>{if(state.products.length>=6)return;state.products.push({name:'Producto '+(state.products.length+1),price:'',amount:'',unit:units[state.kind].list[0][0],packs:1,offer:'none',discount:0});draw();};
E('clear').onclick=()=>{state.products.forEach(p=>{p.price='';p.amount='';p.packs=1;p.offer='none';p.discount=0;});draw();say('Introduce tus propios productos.');};
E('consumption').value=state.consumption??2;
E('consumption').oninput=()=>{state.consumption=E('consumption').value;update();};
function summary(){return 'Comparación de precios\n'+results().map((x,j)=>(j+1)+'. '+(x.p.name||'Producto '+(x.i+1))+': '+precise(x.c.unit)+' €/'+units[state.kind].base+' — total '+euro(x.c.total)+' por '+precise(x.c.quantity)+' '+units[state.kind].base).join('\n');}
E('copy').onclick=()=>{if(results().length<2){say('Completa al menos dos productos.');return;}copy31(summary());};
function saved(){const s=store('d0201-precios-guardados');return Array.isArray(s)?s:[];}
function drawSaved(){const s=saved();E('saved').innerHTML=s.length?s.map((x,i)=>'<div class="saved-row"><div><strong>'+esc(x.state.products.map(p=>p.name||'Producto').join(' / '))+'</strong><div class="muted">'+esc(new Date(x.date).toLocaleDateString('es-ES'))+'</div></div><div class="actions"><button class="btn soft" data-load="'+i+'">Abrir</button><button class="btn soft" data-delete="'+i+'">Eliminar</button></div></div>').join(''):'<p class="empty">Aún no has guardado ninguna comparación.</p>';}
E('save').onclick=()=>{if(results().length<2){say('Completa al menos dos productos.');return;}const s=saved();s.unshift({date:new Date().toISOString(),state:JSON.parse(JSON.stringify(state))});store('d0201-precios-guardados',s.slice(0,30));drawSaved();say('Comparación guardada en este navegador.');};
E('saved').onclick=e=>{const l=e.target.closest('[data-load]'),d=e.target.closest('[data-delete]');const s=saved();
if(l){state=JSON.parse(JSON.stringify(s[+l.dataset.load].state));E('consumption').value=state.consumption??2;draw();E('comparador').scrollIntoView({behavior:'smooth'});say('Comparación recuperada.');}
if(d){s.splice(+d.dataset.delete,1);store('d0201-precios-guardados',s);drawSaved();}};
draw();drawSaved();
