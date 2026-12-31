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

const NS='http://www.w3.org/2000/svg';
let style='clasico',center='clasico',seed=7,calc={};
const fmt=n=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:n<10?1:0}).format(n);
function weight(g){return g>=1000?new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(g/1000)+' kg':Math.round(g)+' g';}
const fills={nata:['Nata para montar',150],crema:['Crema pastelera',150],trufa:['Trufa de chocolate',140],chocolate:['Chocolate para fundir',120]};
let shopping=[];
function calculate(){
 const a=Math.round(num(E('adults').value,0,200)),k=Math.round(num(E('kids').value,0,200)),p=num(E('occasion').value);
 const grams=(a*p+k*p*.6)*(E('extra').checked?1.1:0||1);
 const size=num(E('size').value,500),price=num(E('price').value,0,1000);
 const count=grams>0?Math.ceil((grams-0.00001)/size):0,bought=count*size,cost=bought/1000*price;
 calc={a,k,grams,count,bought,cost};
 E('weight').textContent=weight(grams);
 E('people').textContent=(a+k)?a+(a===1?' adulto y ':' adultos y ')+k+(k===1?' niño':' niños')+' · '+p+' g por adulto y '+Math.round(p*.6)+' g por niño.':'Añade al menos una persona.';
 E('cakes').textContent=count;E('cost').textContent=euro(cost);E('per').textContent=euro(a+k?cost/(a+k):0);
 E('leftover').textContent=count?'Comprarás '+weight(bought)+' en total'+(bought-grams>=1?' y sobrarán unos '+weight(bought-grams):', justo lo necesario')+'. El precio es orientativo: cámbialo por el de tu pastelería.':'';
 const f=.001; // ingredientes expresados por kilo de resultado aproximado
 const basis=E('recipeMode').value==='exact'?grams:bought;
 // Los rellenos se descuentan de forma aproximada para no duplicar su peso.
 const fill=fills[E('filling').value],fillFactor=fill?fill[1]/500:0;
 const dough=basis/(1+fillFactor),u=dough/1000;
 const base=[['Harina de fuerza',650],['Leche',150],['Azúcar',150],['Mantequilla',120],['Levadura fresca',22],['Sal',5],['Agua de azahar',5]];
 shopping=[];
 if(basis>0){
 for(const [n,q] of base)shopping.push([n,q*u,'g']);
 shopping.splice(3,0,['Huevos',2*u,'ud']);
 shopping.push(['Fruta escarchada o almendras para decorar',60*u,'g']);
 if(fill)shopping.push([fill[0],basis-dough,'g']);
 }
 const ul=E('ingredients');ul.replaceChildren();
 for(const it of shopping){const li=document.createElement('li'),n=document.createElement('span'),v=document.createElement('b');n.textContent=it[0];v.textContent=ing(it);li.append(n,v);ul.append(li);}
 if(!shopping.length){const li=document.createElement('li');li.textContent='Añade personas para ver los ingredientes.';ul.append(li);}
}
function ing(it){if(it[2]==='ud')return fmt(it[1])+' aprox.';if(it[0]==='Leche'||it[0]==='Agua de azahar')return fmt(it[1])+' ml';return it[1]>=1000?weight(it[1]):fmt(it[1])+' g';}
for(const id of ['adults','kids','occasion','filling','size','price','extra','recipeMode'])E(id).addEventListener('input',calculate);

function S(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function drawCake(){
 const svg=E('cake');svg.replaceChildren();
 const defs=S('defs',{},svg),g=S('radialGradient',{id:'dough',cx:'35%',cy:'30%',r:'75%'},defs);
 for(const [o,c] of [['0%','#f6c77c'],['65%','#dfa052'],['100%','#b96d2d']])S('stop',{offset:o,'stop-color':c},g);
 S('circle',{cx:250,cy:238,r:228,fill:'#fffdf5',stroke:'#e4c7a5','stroke-width':4},svg);
 S('circle',{cx:250,cy:238,r:211,fill:'none',stroke:'#d9b6cf','stroke-width':2,'stroke-dasharray':'3 9'},svg);
 S('circle',{cx:250,cy:234,r:137,fill:'none',stroke:'#a65d29','stroke-width':133},svg);
 S('circle',{cx:250,cy:228,r:137,fill:'none',stroke:'url(#dough)','stroke-width':132},svg);
 if(center==='trenza')for(let i=0;i<24;i++){const a=i*15;S('path',{d:'M224 65Q255 100 276 160',transform:'rotate('+a+' 250 228) translate(0 25)',fill:'none',stroke:'#c9853b','stroke-width':5,'stroke-linecap':'round',opacity:.7},svg);}
 const rnd=rng(seed);let target=svg;
 for(let i=0;i<110;i++){const a=rnd()*Math.PI*2,r=83+rnd()*107;S('circle',{cx:250+Math.cos(a)*r,cy:228+Math.sin(a)*r,rx:0,r:1+rnd()*2.8,fill:'#fff5d9',opacity:.9},svg);}
 const n=16;
 for(let i=0;i<n;i++){
 const a=(i/n)*Math.PI*2,r=137+(rnd()-.5)*45,x=250+Math.cos(a)*r,y=228+Math.sin(a)*r;
 const gr=S('g',{transform:'translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(a*180/Math.PI+90+(rnd()-.5)*40).toFixed(1)+')'},target);
 if(style==='clasico'){
 const cs=['#c83d3d','#e58b25','#6e9c3e','#b83c65'];
 if(i%2===0)S('rect',{x:-17,y:-12,width:34,height:25,rx:7,fill:cs[(i/2)%4]},gr);
 else{S('ellipse',{cx:0,cy:0,rx:9,ry:19,fill:'#fff0ca',stroke:'#d7b482','stroke-width':1.5},gr);}
 }else if(style==='almendra'){
 S('ellipse',{cx:0,cy:0,rx:10,ry:22,fill:'#fff0ca',stroke:'#c99c61','stroke-width':2},gr);
 S('ellipse',{cx:24,cy:13,rx:8,ry:17,fill:'#f8dfad',transform:'rotate(30 24 13)'},gr);
 }else if(style==='chocolate'){
 S('path',{d:'M-35-20Q-10 20 5-15T35 18',fill:'none',stroke:'#51291e','stroke-width':8,'stroke-linecap':'round'},gr);
 S('circle',{cx:0,cy:25,r:6,fill:'#6d3b28'},gr);
 }else{
 S('circle',{cx:-9,cy:0,r:12,fill:'#b72f50'},gr);S('circle',{cx:10,cy:5,r:11,fill:'#d94452'},gr);S('circle',{cx:2,cy:-14,r:9,fill:'#625080'},gr);
 if(i%3===0)S('ellipse',{cx:23,cy:-16,rx:12,ry:6,fill:'#54864a',transform:'rotate(-30 23 -16)'},gr);
 }
 }
 if(E('filling').value!=='0'){
 const fc={nata:'#fffdf4',crema:'#f6d978',trufa:'#68402f',chocolate:'#513027'}[E('filling').value];
 S('circle',{cx:250,cy:228,r:72,fill:'none',stroke:fc,'stroke-width':10},svg);
 }
 const msg=S('text',{x:250,y:482,fill:'#762d68','font-family':'Patrick Hand, sans-serif','font-size':32,'font-weight':700,'text-anchor':'middle'},svg);msg.textContent=E('message').value;
 if(E('message').value){svg.setAttribute('viewBox','0 0 500 540');}
 // Place text inside the lower part of the plate.
 msg.setAttribute('y','510');
 S('rect',{},defs).remove();
 const bg=S('rect',{x:90,y:478,width:320,height:46,rx:23,fill:'#fffdf5'},svg);
 if(!E('message').value)bg.remove();svg.append(msg);
 measure(msg,bg);
}
function measure(msg,bg){
 // Keep long messages inside the central lower label by scaling.
 const len=(msg.textContent||'').length;msg.setAttribute('font-size',len>20?'23':'29');
}
E('styles').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;style=b.dataset.style;sync();});
$$('[data-center]').forEach(b=>b.onclick=()=>{center=b.dataset.center;sync();});
function sync(){$$('[data-style]').forEach(b=>{b.classList.toggle('on',b.dataset.style===style);b.setAttribute('aria-pressed',String(b.dataset.style===style));});$$('[data-center]').forEach(b=>{b.classList.toggle('on',b.dataset.center===center);b.setAttribute('aria-pressed',String(b.dataset.center===center));});drawCake();}
E('message').oninput=drawCake;E('filling').addEventListener('change',drawCake);
E('remix').onclick=()=>{seed=Math.floor(Math.random()*100000)+1;drawCake();};
E('download').onclick=async()=>{
 try{
 const clone=E('cake').cloneNode(true);clone.setAttribute('xmlns',NS);clone.setAttribute('width','1000');clone.setAttribute('height','1080');
 const blob=new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob);
 const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=1000;c.height=1080;const x=c.getContext('2d');x.fillStyle='#fff1df';x.fillRect(0,0,1000,1000);x.drawImage(im,0,0,1000,1080);URL.revokeObjectURL(url);
 c.toBlob(b=>{if(!b){say('No se ha podido crear la imagen.');return;}const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='mi-roscon-de-reyes.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);say('Imagen del roscón descargada.');},'image/png');};
 im.onerror=()=>{URL.revokeObjectURL(url);say('No se ha podido crear la imagen.');};im.src=url;
 }catch(e){say('No se ha podido crear la imagen.');}
};
E('share').onclick=()=>copy31('Roscón de Reyes para '+(calc.a+calc.k)+' personas: '+weight(calc.grams)+'. Compraríamos '+calc.count+(calc.count===1?' roscón':' roscones')+' ('+weight(calc.bought)+'), por unos '+euro(calc.cost)+'.');
E('copyRecipe').onclick=()=>copy31(shopping.length?'Lista de la compra para el roscón de Reyes:\n'+shopping.map(i=>'- '+i[0]+': '+ing(i)).join('\n'):'Añade al menos una persona.');
E('printRecipe').onclick=()=>window.print();
const d=new Date(),year=d.getMonth()===0&&d.getDate()<=6?d.getFullYear():d.getFullYear()+1;
E('serve').value=year+'-01-06T10:00';
function schedule(){const v=E('serve').value;if(!v){E('schedule').textContent='';return;}const t=new Date(v);if(isNaN(t))return;
 const f=h=>new Date(t.getTime()-h*3600000).toLocaleString('es-ES',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
 E('schedule').textContent='Para tenerlo listo sin madrugar, puedes empezar la tarde anterior: '+f(16)+'. Tras la primera fermentación, da forma al roscón, tápalo y déjalo en la nevera durante la noche. Sácalo unas 3 horas antes de comerlo ('+f(3)+'), deja que termine de levar, hornéalo y deja que se enfríe. Los tiempos dependen de la temperatura.';}
E('serve').oninput=schedule;
E('draw').onclick=()=>{const names=E('names').value.split('\n').map(s=>s.trim()).filter(Boolean);
 const out=E('drawResult');out.replaceChildren();
 if(names.length<2){const p=document.createElement('p');p.textContent='Escribe al menos dos nombres.';out.append(p);return;}
 const sh=shuffle(names),c=document.createElement('span');c.className='crown';c.textContent='👑';
 const h=document.createElement('h3');h.textContent=sh[0]+' encuentra la figura';
 const p=document.createElement('p');p.textContent='🫘 '+sh[1]+' encuentra el haba';out.append(c,h,p);confetti(['#ffda86','#762d68','#e58b25','#6e9c3e'],70);};
calculate();drawCake();schedule();
const hero=E('cake').cloneNode(true);hero.removeAttribute('id');hero.setAttribute('aria-hidden','true');hero.removeAttribute('role');
// A separate prefix prevents duplicate SVG gradient ids.
hero.querySelectorAll('[id]').forEach(e=>e.id='hero-'+e.id);hero.querySelectorAll('[fill="url(#dough)"]').forEach(e=>e.setAttribute('fill','url(#hero-dough)'));
E('heroArt').append(hero);
