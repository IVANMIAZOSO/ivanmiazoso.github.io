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

let S={shape:'alas',color:'#c23d70',trim:'#f5c85b',pattern:'ondas',decor:'plumas',shine:2,bg:'#2b1648',name:'Mi noche de Carnaval'};
const saved0=store('d0101-mascara');if(saved0&&saved0.shape)S=Object.assign(S,saved0);
let history=[],syncs=[],wardrobe=store('d0101-vestidor')||[];
const shapes={
alas:'M55 190 Q90 105 190 145 Q250 170 300 180 Q350 170 410 145 Q510 105 545 190 Q535 275 450 292 Q360 305 300 245 Q240 305 150 292 Q65 275 55 190Z',
gato:'M65 100 Q135 125 175 150 Q245 160 300 180 Q355 160 425 150 Q465 125 535 100 Q555 220 505 270 Q420 320 300 245 Q180 320 95 270 Q45 220 65 100Z',
oval:'M60 210 Q60 140 170 140 Q245 140 300 175 Q355 140 430 140 Q540 140 540 210 Q540 300 440 300 Q350 300 300 248 Q250 300 160 300 Q60 300 60 210Z',
diamante:'M45 205 L130 135 L230 150 L300 120 L370 150 L470 135 L555 205 L485 290 L375 300 L300 245 L225 300 L115 290Z'
};
const eyes='M115 207 Q175 157 245 207 Q180 255 115 207Z M355 207 Q425 157 485 207 Q420 255 355 207Z';
let uid=0;
function feather(x,y,a,len,c,trim){
return '<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M0 0 C-48 '+(-len*.35)+' -35 '+(-len*.8)+' 0 '+(-len)+' C40 '+(-len*.75)+' 48 '+(-len*.3)+' 0 0Z" fill="'+c+'" stroke="'+trim+'" stroke-width="2"/><path d="M0 12 Q4 '+(-len*.5)+' 0 '+(-len+8)+'" fill="none" stroke="'+trim+'" stroke-width="2.5"/>'+
[1,2,3,4,5].map(i=>{const yy=-len*i/7;return '<path d="M2 '+yy+' L-23 '+(yy-24)+' M2 '+yy+' L24 '+(yy-27)+'" fill="none" stroke="'+trim+'" opacity=".65" stroke-width="1.5"/>';}).join('')+'</g>';
}
function star5(x,y,r,c){let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p.push((x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1));}return '<polygon points="'+p.join(' ')+'" fill="'+c+'"/>';}
function draw(v,patternOnly){
const id='m'+(++uid),d=shapes[v.shape]||shapes.alas;
if(patternOnly)return '<path d="'+d+' '+eyes+'" fill="white" fill-rule="evenodd" stroke="black" stroke-width="3"/><circle cx="83" cy="215" r="6" fill="white" stroke="black" stroke-width="2"/><circle cx="517" cy="215" r="6" fill="white" stroke="black" stroke-width="2"/>';
const light=['#f5dfb8','#fff4dc'].includes(v.bg),ink=light?'#302044':'#fff4dc';
let s='<defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath><mask id="'+id+'e"><rect width="600" height="540" fill="white"/><path d="'+eyes+'" fill="black"/></mask><linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>';
s+='<rect width="600" height="540" fill="'+v.bg+'"/>';
for(let i=0;i<12;i++){const a=i*Math.PI/6;s+='<path d="M300 280L'+(300+Math.cos(a)*600)+' '+(280+Math.sin(a)*600)+'L'+(300+Math.cos(a+.18)*600)+' '+(280+Math.sin(a+.18)*600)+'Z" fill="'+ink+'" opacity=".045"/>';}
let seed=19;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
for(let i=0;i<45;i++){const x=rnd()*600,y=rnd()*540;if(i%3===0)s+='<rect x="'+x+'" y="'+y+'" width="5" height="10" rx="1" fill="'+(i%2?v.trim:v.color)+'" opacity=".7" transform="rotate('+(i*37)+' '+x+' '+y+')"/>';else s+='<circle cx="'+x+'" cy="'+y+'" r="'+(1+rnd()*2)+'" fill="'+ink+'" opacity=".5"/>';}
s+='<circle cx="300" cy="265" r="205" fill="none" stroke="'+v.trim+'" opacity=".28" stroke-width="2"/><circle cx="300" cy="265" r="190" fill="none" stroke="'+v.trim+'" opacity=".22" stroke-dasharray="3 9"/>';
s+='<g transform="translate(0 55)">';
if(v.decor==='plumas'||v.decor==='pavo'){
 const fs=v.decor==='pavo'?[[300,165,-70,150],[300,160,-45,180],[300,155,-22,195],[300,150,0,205],[300,155,22,195],[300,160,45,180],[300,165,70,150]]:[[410,180,-8,145],[440,180,15,180],[465,185,36,170],[485,195,57,145],[505,200,77,110]];
 s+=fs.map((f,i)=>feather(...f,i%2?v.color:(v.decor==='pavo'?'#308c91':v.color),v.trim)+(v.decor==='pavo'?'<g transform="translate('+f[0]+' '+f[1]+') rotate('+f[2]+')"><ellipse cy="'+(-f[3]*.7)+'" rx="15" ry="23" fill="'+v.trim+'"/><ellipse cy="'+(-f[3]*.7)+'" rx="8" ry="14" fill="#211331"/></g>':'')).join('');
}else if(v.decor==='flores'){
 [[95,175,1],[125,145,.7],[505,175,1],[475,145,.7],[70,215,.65],[530,215,.65]].forEach(([x,y,k])=>{s+='<g transform="translate('+x+' '+y+') scale('+k+')">';for(let i=0;i<8;i++)s+='<ellipse cy="-23" rx="14" ry="25" fill="'+v.color+'" stroke="'+v.trim+'" stroke-width="2" transform="rotate('+i*45+')"/>';s+='<circle r="13" fill="'+v.trim+'"/></g>';});
}else if(v.decor==='corona'){
 s+='<path d="M215 170L190 75L250 115L300 40L350 115L410 75L385 180Z" fill="'+v.trim+'" stroke="'+ink+'" stroke-width="2"/><path d="M220 145H380" stroke="'+v.color+'" stroke-width="10"/>';
 [[190,70],[300,35],[410,70]].forEach(([x,y])=>s+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+v.trim+'"/>');
}
s+='<path d="M75 210Q25 180 20 245Q15 305 65 295M525 210Q575 180 580 245Q585 305 535 295" fill="none" stroke="'+v.trim+'" stroke-width="5"/>';
s+='<g mask="url(#'+id+'e)"><path d="'+d+'" fill="'+v.color+'"/><g clip-path="url(#'+id+')">';
if(v.pattern==='ondas'){
 for(let m=0;m<2;m++){s+='<g '+(m?'transform="translate(600 0) scale(-1 1)"':'')+' fill="none" stroke="'+v.trim+'" stroke-width="2.5" opacity=".85"><path d="M70 175Q90 130 130 145Q160 160 135 177Q115 185 113 167M65 240Q90 290 160 285Q235 285 275 230M300 185Q275 150 250 165Q240 185 265 190Q285 190 280 177M300 225Q315 190 300 180M85 205Q65 220 85 250"/></g>';}
}else if(v.pattern==='rombos'){
 for(let x=-100;x<700;x+=40)s+='<path d="M'+x+' 90L'+(x+240)+' 330M'+(x+240)+' 90L'+x+' 330" stroke="'+v.trim+'" stroke-width="2" opacity=".65"/>';
}else if(v.pattern==='lunares'){
 for(let y=100;y<320;y+=25)for(let x=45;x<560;x+=25)s+='<circle cx="'+(x+(y%2?10:0))+'" cy="'+y+'" r="4" fill="'+v.trim+'" opacity=".8"/>';
}else if(v.pattern==='estrellas'){
 for(let y=110;y<320;y+=43)for(let x=65;x<555;x+=48)s+=star5(x+(y%2?12:0),y,8,v.trim);
}
s+='<path d="'+d+'" fill="url(#'+id+'g)"/></g><path d="'+d+'" fill="none" stroke="'+v.trim+'" stroke-width="6"/></g>';
s+='<path d="'+eyes+'" fill="none" stroke="'+v.trim+'" stroke-width="4"/>';
const jewels=[[300,170],[300,230],[90,190],[510,190],[150,272],[450,272],[200,280],[400,280],[220,160],[380,160],[80,235],[520,235]];
const counts=[0,3,7,12];jewels.slice(0,counts[+v.shine]??7).forEach(([x,y],i)=>{const r=i<2?12:7;s+='<path d="M'+x+' '+(y-r)+'L'+(x+r*.7)+' '+y+'L'+x+' '+(y+r)+'L'+(x-r*.7)+' '+y+'Z" fill="'+v.trim+'" stroke="#fff4dc" stroke-width="1.5"/>';});
if(+v.shine>=2)s+=star5(535,355,13,v.trim)+star5(65,360,10,v.trim)+star5(490,75,9,v.trim);
s+='</g><path d="M150 440H450" stroke="'+v.trim+'" opacity=".5"/><text x="300" y="485" text-anchor="middle" font-family="Georgia,serif" font-size="'+(v.name.length>21?25:32)+'" fill="'+ink+'">'+esc(v.name)+'</text>';
return s;
}
function change(fn){history.push(JSON.stringify(S));if(history.length>30)history.shift();fn();render();}
const options={
shape:[['alas','Alas'],['gato','Gato'],['oval','Redondeado'],['diamante','Geométrico']],
color:[['#c23d70','Frambuesa','#c23d70'],['#6944a5','Violeta','#6944a5'],['#217f86','Turquesa','#217f86'],['#284b9b','Azul','#284b9b'],['#b83c35','Rojo','#b83c35'],['#e8dfc9','Marfil','#e8dfc9'],['#292530','Negro','#292530']],
trim:[['#f5c85b','Oro','#f5c85b'],['#e2e5ed','Plata','#e2e5ed'],['#ffb3cb','Rosa','#ffb3cb'],['#8fe0cf','Menta','#8fe0cf']],
pattern:[['liso','Liso'],['ondas','Arabescos'],['rombos','Rombos'],['lunares','Lunares'],['estrellas','Estrellas']],
decor:[['plumas','Plumas laterales'],['pavo','Abanico'],['flores','Flores'],['corona','Corona'],['nada','Sin decoración']]
};
Object.keys(options).forEach(k=>syncs.push(group(k,options[k],()=>S[k],v=>change(()=>S[k]=v))));
function render(){E('art').innerHTML=draw(S);E('patternArt').innerHTML=draw(S,true);E('shine').value=S.shine;E('bg').value=S.bg;E('name').value=S.name;E('undo').disabled=!history.length;syncs.forEach(f=>f());store('d0101-mascara',S);}
['shine','bg'].forEach(k=>E(k).onchange=e=>{const v=e.target.value;change(()=>S[k]=v);});
E('shine').oninput=e=>{S.shine=e.target.value;E('art').innerHTML=draw(S);};
E('name').oninput=e=>{S.name=e.target.value;E('art').innerHTML=draw(S);store('d0101-mascara',S);};
function randomize(){change(()=>{Object.keys(options).forEach(k=>{const a=options[k];S[k]=a[Math.floor(Math.random()*a.length)][0];});if(S.color==='#e8dfc9')S.trim='#6944a5';S.shine=1+Math.floor(Math.random()*3);});}
E('random').onclick=randomize;E('heroRandom').onclick=()=>{randomize();E('crear').scrollIntoView({behavior:'smooth'});};
E('undo').onclick=()=>{if(history.length){S=JSON.parse(history.pop());render();}};
E('download').onclick=()=>png('art','mi-antifaz-de-carnaval',S.bg);
E('print').onclick=()=>{E('patternArt').innerHTML=draw(S,true);window.print();};
function wardrobeDraw(){E('saved').innerHTML=wardrobe.map((v,i)=>'<article><svg viewBox="0 0 600 540" role="img" aria-label="'+esc(v.name||'Antifaz guardado')+'">'+draw(v)+'</svg><div class="actions"><button class="btn soft" data-load="'+i+'" type="button">Editar</button><button class="btn soft" data-del="'+i+'" type="button">Eliminar</button></div></article>').join('');store('d0101-vestidor',wardrobe);}
E('save').onclick=()=>{if(wardrobe.length>=12){say('El vestidor admite 12 antifaces. Elimina uno para guardar otro.');return;}wardrobe.push(Object.assign({},S));wardrobeDraw();say('Antifaz guardado en tu vestidor.');};
E('saved').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.load!==undefined){change(()=>S=Object.assign({},wardrobe[+b.dataset.load]));E('crear').scrollIntoView({behavior:'smooth'});}else if(b.dataset.del!==undefined){wardrobe.splice(+b.dataset.del,1);wardrobeDraw();}};
const outfits=[
['Explorador de otro planeta','Combina ropa metalizada o azul, un cinturón con bolsillos y unas estrellas de cartón.','Un mapa de planetas dibujado en papel.'],
['Visitante de Venecia','Usa una camisa amplia, una capa oscura y complementos dorados.','Un abanico o un bastón de cartón.'],
['Guardián del bosque','Viste de verde y marrón y añade hojas de papel cosidas o pegadas a una capa.','Una corona hecha con ramas pequeñas o cartulina.'],
['Personaje de un baile antiguo','Busca una chaqueta elegante, un pañuelo y encajes que ya tengas en casa.','Una carta sellada con papel de colores.'],
['Gato de los tejados','Combina ropa negra o gris con un pañuelo llamativo y bigotes pintados.','Una cola de tela desmontable.'],
['Artista de circo','Mezcla rayas y lunares, añade tirantes y un sombrero decorado.','Banderines de papel para acompañar al grupo.']
];
let last=-1;
E('outfit').onclick=()=>{let i=Math.floor(Math.random()*outfits.length);if(i===last)i=(i+1)%outfits.length;last=i;const o=outfits[i];E('outfitBox').hidden=false;E('outfitBox').innerHTML='<h3>'+o[0]+'</h3><p>'+o[1]+'</p><p><b>Complemento:</b> '+o[2]+'</p>';};
render();wardrobeDraw();
E('heroArt').innerHTML='<svg viewBox="0 0 600 460" aria-hidden="true">'+draw({shape:'alas',color:'#c23d70',trim:'#f5c85b',pattern:'ondas',decor:'plumas',shine:3,bg:'#341b49',name:''})+'</svg>';
