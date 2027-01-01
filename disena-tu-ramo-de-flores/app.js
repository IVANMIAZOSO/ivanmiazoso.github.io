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

const F={
rosa:{n:'Rosa',m:'Amor y admiración',p:'Flores',c:'#c94f58'},
tulipan:{n:'Tulipán',m:'Cariño y nuevos comienzos',p:'',c:'#e9a04b'},
margarita:{n:'Margarita',m:'Sinceridad y ternura',p:'',c:'#fff9e9'},
peonia:{n:'Peonía',m:'Belleza y buenos deseos',p:'',c:'#eaa3ad'},
girasol:{n:'Girasol',m:'Alegría y lealtad',p:'',c:'#edba3e'},
lavanda:{n:'Lavanda',m:'Calma y serenidad',p:'',c:'#9984bf'}
};
function petals(n,rx,ry,dist,col){let s='';for(let i=0;i<n;i++)s+='<ellipse cx="0" cy="'+(-dist)+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" stroke="rgba(40,50,30,.18)" stroke-width="1" transform="rotate('+(i*360/n)+')"/>';return s;}
function bloom(type,c){
 if(type==='rosa')return petals(8,19,25,23,c)+'<circle r="32" fill="'+c+'"/><path d="M-27-8Q-25-30 0-29Q29-28 29-3Q29 27 0 30Q-29 28-29 5M-19-12Q-8-25 15-16Q24 5 8 17Q-17 23-20 0Q-17-14 3-12Q15-6 6 6Q-4 11-8 1" fill="none" stroke="rgba(65,25,30,.36)" stroke-width="3.5" stroke-linecap="round"/><path d="M-34 2Q-43-18-27-26M12 28Q33 19 37 3" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="4" stroke-linecap="round"/>';
 if(type==='tulipan')return '<path d="M-30-32Q-15-24-12-12L0-43L14-12Q25-28 32-34Q38 7 23 25Q10 39-3 36Q-34 31-30-32Z" fill="'+c+'" stroke="rgba(40,50,30,.2)"/><path d="M-30-30Q-23 15 0 36Q24 12 30-32M-12-12Q-14 16 0 35Q15 12 14-12" fill="none" stroke="rgba(65,35,30,.3)" stroke-width="2.5"/>';
 if(type==='margarita')return petals(14,9,23,24,c)+'<circle r="14" fill="#e5b541" stroke="#c99b31"/>'+[0,1,2,3,4,5].map(i=>'<circle cx="'+(Math.cos(i)*7)+'" cy="'+(Math.sin(i)*7)+'" r="1.6" fill="#936c25"/>').join('');
 if(type==='peonia')return petals(9,22,26,23,c)+petals(7,18,21,14,c)+'<g fill="none" stroke="rgba(255,255,255,.48)" stroke-width="3"><path d="M-23 4Q-29-20-8-23Q0-34 16-18Q30-9 21 13Q9 28-12 19Q-26 13-15-3Q-5-17 10-8Q18 5 4 11Q-10 12-7 0"/></g>';
 if(type==='girasol')return petals(16,10,22,28,c)+'<circle r="23" fill="#70502e" stroke="#513b25" stroke-width="3"/><circle r="15" fill="none" stroke="#b18a4d" stroke-width="4" stroke-dasharray="2 4"/><circle r="7" fill="#9d7540"/>';
 let s='<path d="M0 48V-38" stroke="#557754" stroke-width="4"/>';
 for(let i=0;i<6;i++){const y=30-i*13,w=13-i*1.4;s+='<ellipse cx="'+(-w*.6)+'" cy="'+y+'" rx="'+w+'" ry="7" fill="'+c+'" transform="rotate(-35 '+(-w*.6)+' '+y+')"/><ellipse cx="'+(w*.6)+'" cy="'+(y-5)+'" rx="'+w+'" ry="7" fill="'+c+'" transform="rotate(35 '+(w*.6)+' '+(y-5)+')"/>';}
 return s+'<ellipse cy="-43" rx="5" ry="10" fill="'+c+'"/>';
}
const icon=t=>'<svg viewBox="-52 -52 104 104" aria-hidden="true">'+bloom(t,F[t].c)+'</svg>';
const presets={
amor:{items:[['rosa','#bd3f4c'],['peonia','#efafa9'],['rosa','#bd3f4c'],['rosa','#d87578'],['peonia','#efafa9'],['rosa','#bd3f4c'],['rosa','#d87578'],['rosa','#bd3f4c'],['peonia','#efafa9']],paper:'#f0d5c6',ribbon:'#9c3d43'},
campo:{items:[['margarita','#fff9e9'],['tulipan','#f3c96c'],['lavanda','#9984bf'],['rosa','#efafa9'],['margarita','#fff9e9'],['tulipan','#efafa9'],['lavanda','#9984bf'],['margarita','#fff9e9'],['peonia','#fff9e9']],paper:'#fff9ec',ribbon:'#527b60'},
calma:{items:[['lavanda','#9984bf'],['peonia','#fff9e9'],['tulipan','#b5a4d4'],['lavanda','#9984bf'],['margarita','#fff9e9'],['peonia','#b5a4d4'],['tulipan','#fff9e9']],paper:'#e5dfed',ribbon:'#625485'},
sol:{items:[['girasol','#edba3e'],['margarita','#fff9e9'],['tulipan','#e9934e'],['girasol','#edba3e'],['tulipan','#edba3e'],['margarita','#fff9e9'],['girasol','#edba3e'],['rosa','#e9934e']],paper:'#cba77d',ribbon:'#355f49'}
};
const initial=()=>({items:presets.amor.items.map(a=>({t:a[0],c:a[1]})),color:'#c94f58',wrap:'papel',paper:'#f0d5c6',ribbon:'#9c3d43',leaves:true,to:'Para ti',message:'Contigo todo florece'});
let S=initial(),history=[],redraws=[];
const saved=store('d0101-ramo');if(saved&&Array.isArray(saved.items)&&saved.items.every(x=>F[x.t])&&saved.items.length<=15)S=Object.assign(initial(),saved);
function change(fn){history.push(JSON.stringify(S));if(history.length>40)history.shift();fn();render();}
const palette=[['#bd3f4c','Rojo'],['#efafa9','Rosa'],['#fff9e9','Blanco'],['#edba3e','Amarillo'],['#e9934e','Naranja'],['#9984bf','Lila'],['#739db0','Azul']];
const cn=c=>(palette.find(x=>x[0]===c)||[c,({ '#c94f58':'Rojo','#d87578':'Coral','#f3c96c':'Amarillo claro','#b5a4d4':'Lila claro'})[c]||'Personalizado'])[1];
function opt(id,items,key){redraws.push(group(id,items,()=>S[key],v=>change(()=>S[key]=v)));}
opt('colors',palette.map(p=>[p[0],p[1],p[0]]),'color');
opt('wrap',[['papel','Papel'],['jarron','Jarrón'],['manojo','Solo tallos']],'wrap');
opt('paper',[['#f0d5c6','Salmón','#f0d5c6'],['#cba77d','Kraft','#cba77d'],['#fff9ec','Marfil','#fff9ec'],['#668d79','Verde','#668d79'],['#e5dfed','Lila','#e5dfed'],['#354e46','Oscuro','#354e46']],'paper');
opt('ribbon',[['#9c3d43','Granate','#9c3d43'],['#527b60','Verde','#527b60'],['#fff9ec','Marfil','#fff9ec'],['#d5a84e','Dorado','#d5a84e'],['#625485','Malva','#625485']],'ribbon');

// Positions fill the bouquet from the centre outwards.
const pos=[[260,220],[190,170],[330,170],[260,120],[140,240],[380,240],[260,300],[190,290],[330,290],[200,90],[320,90],[110,155],[410,155],[260,375],[140,330]];
function art(){
 let s='<defs><linearGradient id="glassShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".4" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient></defs>';
 if(S.wrap==='papel')s+='<path d="M65 260L125 185L260 260L405 180L455 280L320 510H200Z" fill="'+S.paper+'"/><path d="M65 260L125 185L260 260L405 180L455 280" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>';
 if(S.leaves){
 const ls=[[110,110,-40],[410,110,40],[85,285,-65],[435,285,65],[260,48,0],[155,355,-50],[365,355,50]];
 ls.forEach(([x,y,a],i)=>{s+='<path d="M260 490Q'+(x+260)/2+' 330 '+x+' '+y+'" fill="none" stroke="#527653" stroke-width="3"/>';
 for(let j=-1;j<=1;j++){const xx=x+(260-x)*Math.abs(j)*.12,yy=y+(490-y)*Math.abs(j)*.12;s+='<g transform="translate('+xx+' '+yy+') rotate('+(a+j*48)+')"><path d="M0 30Q-29-3 0-43Q29-3 0 30" fill="'+(i%2?'#78977b':'#537c60')+'"/><path d="M0 27V-32" stroke="#c5d3b3" opacity=".65"/></g>';}});
 }
 S.items.forEach((it,i)=>{const [x,y]=pos[i];s+='<path d="M'+x+' '+y+'Q260 350 '+(245+(i%5)*7)+' 530" fill="none" stroke="#527653" stroke-width="4"/>';});
 const order=S.items.map((it,i)=>i).sort((a,b)=>pos[a][1]-pos[b][1]);
 order.forEach(i=>{const it=S.items[i],[x,y]=pos[i];const sc=S.items.length>9?.91:1.08;s+='<g data-i="'+i+'" role="button" tabindex="0" aria-label="'+F[it.t].n+', '+cn(it.c)+'. Cambiar color"><g transform="translate('+x+' '+y+') rotate('+((x-260)/18)+') scale('+sc+')">'+bloom(it.t,it.c)+'</g></g>';});
 if(S.wrap==='papel'){
 s+='<path d="M85 285Q170 340 260 350Q365 325 440 280L315 515Q260 535 207 515Z" fill="'+S.paper+'" stroke="rgba(30,45,35,.16)"/>';
 s+='<path d="M85 285L285 400L207 515Z" fill="#000" opacity=".08"/><path d="M440 280L230 410L315 515Z" fill="#fff" opacity=".18"/>';
 }else if(S.wrap==='jarron'){
 s+='<path d="M215 355H305V385Q375 410 355 535Q350 550 335 550H185Q170 550 165 535Q145 410 215 385Z" fill="'+S.paper+'" stroke="rgba(30,45,35,.2)" stroke-width="2"/><path d="M215 355H305V385Q375 410 355 535Q350 550 335 550H185Q170 550 165 535Q145 410 215 385Z" fill="url(#glassShade)"/><rect x="208" y="350" width="104" height="12" rx="6" fill="'+S.paper+'" stroke="rgba(30,45,35,.2)"/><path d="M169 475H351" stroke="'+S.ribbon+'" stroke-width="9"/>';
 }
 if(S.wrap!=='jarron')s+='<g transform="translate(260 425)"><path d="M-3 0L-32 65L-12 56L0 70L10 2L30 62L43 47L60 50L8-4Z" fill="'+S.ribbon+'"/><path d="M0 0C-80-48-88 37-4 10ZM0 0C80-48 88 37 4 10Z" fill="'+S.ribbon+'"/><ellipse rx="10" ry="12" fill="'+S.ribbon+'" stroke="rgba(255,255,255,.3)" stroke-width="2"/></g>';
 if(S.to||S.message){
 s+='<rect x="45" y="555" width="430" height="65" rx="4" fill="#fbf9f0"/>';
 s+='<text x="260" y="'+(S.message?577:595)+'" text-anchor="middle" font-family="Georgia,serif" font-size="21" fill="#214e3c">'+esc(S.to)+'</text>';
 if(S.message)s+='<text x="260" y="604" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="'+(S.message.length>30?16:19)+'" fill="#536b5d">'+esc(S.message)+'</text>';
 }
 if(!S.items.length)s+='<text x="260" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="23" fill="#214e3c">Añade tu primera flor</text>';
 return s;
}
function list(){const counts={};S.items.forEach(it=>{const k=F[it.t].n+' · '+cn(it.c).toLowerCase();counts[k]=(counts[k]||0)+1;});return Object.entries(counts);}
function render(){
 E('art').innerHTML=art();
 E('flowers').innerHTML=Object.keys(F).map(t=>{const n=S.items.filter(x=>x.t===t).length;return '<div class="flower">'+icon(t)+'<span class="fname">'+F[t].n+'</span><button type="button" data-remove="'+t+'" aria-label="Quitar '+F[t].n+'" '+(!n?'disabled':'')+'>−</button><output>'+n+'</output><button type="button" data-add="'+t+'" aria-label="Añadir '+F[t].n+'" '+(S.items.length>=15?'disabled':'')+'>+</button></div>';}).join('');
 E('leaves').checked=S.leaves;E('to').value=S.to;E('message').value=S.message;
 E('summary').innerHTML='<h3>Tu ramo: '+S.items.length+' '+(S.items.length===1?'flor':'flores')+'</h3>'+(S.items.length?'<ul class="hints">'+list().map(([k,n])=>'<li>'+n+' × '+esc(k)+'</li>').join('')+'</ul>':'<p class="muted">Elige las flores del catálogo.</p>');
 redraws.forEach(f=>f());E('undo').disabled=!history.length;store('d0101-ramo',S);
}
E('flowers').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add){const t=b.dataset.add;if(S.items.length<15)change(()=>S.items.push({t,c:S.color}));}else if(b.dataset.remove){const t=b.dataset.remove;change(()=>{for(let i=S.items.length-1;i>=0;i--)if(S.items[i].t===t){S.items.splice(i,1);break;}});}};
function cycle(e){const g=e.target.closest('[data-i]');if(!g)return;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const i=+g.dataset.i;change(()=>{const j=palette.findIndex(p=>p[0]===S.items[i].c);S.items[i].c=palette[(j+1)%palette.length][0];});if(e.type==='keydown'){const n=E('art').querySelector('[data-i="'+i+'"]');if(n)n.focus();}}
E('art').addEventListener('click',cycle);E('art').addEventListener('keydown',cycle);
E('presets').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=presets[b.dataset.p];change(()=>{S.items=p.items.map(a=>({t:a[0],c:a[1]}));S.paper=p.paper;S.ribbon=p.ribbon;});};
E('leaves').onchange=e=>{const v=e.target.checked;change(()=>S.leaves=v);};
['to','message'].forEach(k=>E(k).oninput=e=>{S[k]=e.target.value;store('d0101-ramo',S);E('art').innerHTML=art();});
E('random').onclick=()=>change(()=>{const ps=shuffle(palette).slice(0,3),fs=shuffle(Object.keys(F)).slice(0,3),n=7+Math.floor(Math.random()*6);S.items=Array.from({length:n},(_,i)=>({t:fs[i%3],c:ps[Math.floor(Math.random()*3)][0]}));});
E('undo').onclick=()=>{if(history.length){S=JSON.parse(history.pop());render();}};
E('clear').onclick=()=>change(()=>S.items=[]);
E('download').onclick=()=>png('art','mi-ramo-de-flores','#dce4d1');
E('copy').onclick=()=>copy31(['Mi ramo de flores ('+S.items.length+')',...list().map(([k,n])=>n+' × '+k),'Presentación: '+({papel:'Papel',jarron:'Jarrón',manojo:'Solo tallos'}[S.wrap]),S.leaves?'Con eucalipto':'',S.message?S.to+': '+S.message:''].filter(Boolean).join(String.fromCharCode(10)));
E('meanings').innerHTML=Object.keys(F).map(t=>'<div class="meaning">'+icon(t)+'<div><h3>'+F[t].n+'</h3><p>'+F[t].m+'</p></div></div>').join('');
render();
// Hero keeps the original composition.
const hc=document.createElement('div');hc.innerHTML='<svg>'+art().replaceAll('glassShade','heroShade')+'</svg>';
hc.querySelectorAll('[data-i]').forEach(g=>{['data-i','role','tabindex','aria-label'].forEach(k=>g.removeAttribute(k));});
let root=hc.querySelector('svg');
let card=[...root.children].find(e=>e.tagName.toLowerCase()==='rect'&&e.getAttribute('y')==='555');
if(card){while(card){let next=card.nextElementSibling;card.remove();card=next;}}
let hero=root.innerHTML;
E('heroArt').innerHTML='<svg viewBox="60 30 400 510" aria-hidden="true">'+hero+'</svg>';
