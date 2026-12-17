// Sopa de Letras — encuentra las palabras escondidas en 8 direcciones. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const TH={'Animales':['LEON','TIGRE','JIRAFA','CEBRA','PANDA','DELFIN','AGUILA','CABALLO','CONEJO','TORTUGA','PINGUINO','ELEFANTE','ARDILLA','LOBO'],
 'Frutas':['MANZANA','PERA','UVA','MELON','SANDIA','KIWI','FRESA','PLATANO','CEREZA','LIMON','NARANJA','MANGO','PIÑA','HIGO'],
 'Deportes':['FUTBOL','TENIS','GOLF','RUGBY','KARATE','BOXEO','JUDO','NATACION','CICLISMO','ESQUI','REMO','VOLEY','PADEL','SURF'],
 'Colores':['ROJO','AZUL','VERDE','AMARILLO','NEGRO','BLANCO','ROSA','GRIS','MARRON','VIOLETA','NARANJA','TURQUESA','DORADO','PLATA'],
 'Cocina':['PAELLA','TORTILLA','GAZPACHO','CROQUETA','CHURROS','JAMON','QUESO','ACEITE','AJO','ARROZ','PAN','SOPA','FLAN','LENTEJAS'],
 'Profesiones':['MEDICO','BOMBERO','PROFESOR','PILOTO','COCINERO','PINTOR','ACTOR','JUEZ','POLICIA','DENTISTA','CARTERO','GRANJERO','MUSICO','SASTRE']};
const N=12,S=46,OX=24,OY=120,COLS=['#ff5a5f','#2b59c3','#2f8a3c','#e0a800','#9b30ff','#00a6a6','#ff7f11','#d6287a','#4a6bff','#14a37f'];
let grid,words,found,theme,sel=null,state='menu',t=0,time=0,round=0,total=0;
const DIRS=[[1,0],[0,1],[1,1],[-1,1],[-1,0],[0,-1],[-1,-1],[1,-1]];
function build(){const keys=Object.keys(TH);theme=keys[round%keys.length];const pool=TH[theme].slice();for(let i=pool.length-1;i>0;i--){const j=K.ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}
  for(let tries=0;tries<50;tries++){grid=Array.from({length:N},()=>Array(N).fill(''));words=[];for(const w of pool){if(words.length>=10)break;let ok=false;for(let k=0;k<120&&!ok;k++){const d=DIRS[K.ri(0,round<1?3:7)],x=K.ri(0,N-1),y=K.ri(0,N-1);const ex=x+d[0]*(w.length-1),ey=y+d[1]*(w.length-1);if(ex<0||ey<0||ex>=N||ey>=N)continue;
      let fit=true;for(let i=0;i<w.length;i++){const c=grid[y+d[1]*i][x+d[0]*i];if(c&&c!==w[i]){fit=false;break;}}if(!fit)continue;for(let i=0;i<w.length;i++)grid[y+d[1]*i][x+d[0]*i]=w[i];words.push({w,x,y,d,f:false});ok=true;}}
    if(words.length>=8)break;}
  const AB='ABCDEFGHIJLMNOPRSTUVZÑ';for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!grid[y][x])grid[y][x]=AB[K.ri(0,AB.length-1)];found=[];time=0;}
function reset(){round=0;total=0;build();state='play';}
function cell(p){return{x:Math.floor((p.x-OX)/S),y:Math.floor((p.y-OY)/S)};}
function line(a,b){const dx=b.x-a.x,dy=b.y-a.y;if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return null;const n=Math.max(Math.abs(dx),Math.abs(dy));return{n,sx:Math.sign(dx),sy:Math.sign(dy)};}
function check(a,b){const l=line(a,b);if(!l)return;let s='';for(let i=0;i<=l.n;i++)s+=grid[a.y+l.sy*i][a.x+l.sx*i];
  const w=words.find(o=>!o.f&&(o.w===s||o.w===[...s].reverse().join('')));if(w){w.f=true;found.push({a,b,c:COLS[found.length%COLS.length]});total++;K.sfx('coin');K.burst(OX+(b.x+0.5)*S,OY+(b.y+0.5)*S,20,['#ffd23f','#ff5a5f','#00d1ff'],220,0.6,6);
    if(words.every(o=>o.f)){K.sfx('win');round++;if(round>=3){state='over';const r=K.best('sopa',Math.round(time),true);setTimeout(()=>K.menu({big:'🔎',title:'¡Tres sopas resueltas!',text:'Palabras: '+total+' · Tiempo: '+Math.round(time)+' s'+(r.record?' · ¡Récord!':''),btn:'↻ Jugar otra vez',onPlay:reset}),700);}else setTimeout(()=>{const tt=time;build();time=tt;},900);}}
  else K.tone(180,0.08,'square',0.05);}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const c=cell(K.pos(e));if(c.x<0||c.y<0||c.x>=N||c.y>=N)return;sel={a:c,b:c};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!sel)return;const c=cell(K.pos(e));sel.b={x:K.clamp(c.x,0,N-1),y:K.clamp(c.y,0,N-1)};});
const up=()=>{if(!sel)return;if(sel.a.x!==sel.b.x||sel.a.y!==sel.b.y)check(sel.a,sel.b);sel=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>sel=null);
function stroke(a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(OX+(a.x+0.5)*S,OY+(a.y+0.5)*S);ctx.lineTo(OX+(b.x+0.5)*S,OY+(b.y+0.5)*S);ctx.stroke();}
function draw(){K.base();ctx.fillStyle='#9be15d';ctx.fillRect(0,0,600,880);ctx.fillStyle='rgba(255,255,255,.2)';for(let y=0;y<880;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!grid)return;K.text(ctx,'SOPA DE LETRAS · '+theme.toUpperCase(),300,40,30,'#fff');K.text(ctx,'Sopa '+(round+1)+'/3 · '+Math.floor(time)+' s',300,84,22,'#111');
  ctx.fillStyle='#fff';K.rr(ctx,OX-8,OY-8,N*S+16,N*S+16,18);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  ctx.globalAlpha=0.45;found.forEach(f=>stroke(f.a,f.b,f.c,36));if(sel){const l=line(sel.a,sel.b);stroke(sel.a,l?sel.b:sel.a,'#ffd23f',36);}ctx.globalAlpha=1;
  ctx.fillStyle='#111';ctx.font='bold 26px Bangers,"Lilita One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';for(let y=0;y<N;y++)for(let x=0;x<N;x++)ctx.fillText(grid[y][x],OX+(x+0.5)*S,OY+(y+0.5)*S+1);
  words.forEach((o,i)=>{const x=40+(i%3)*190,y=700+Math.floor(i/3)*40;ctx.font='bold 22px Nunito,sans-serif';ctx.textAlign='left';ctx.fillStyle=o.f?'rgba(0,0,0,.35)':'#111';ctx.fillText(o.w,x,y);if(o.f){ctx.strokeStyle='#ff5a5f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+ctx.measureText(o.w).width+4,y);ctx.stroke();}});
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)time+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🔎',title:'Sopa de Letras',text:'Encuentra las palabras del tema escondidas en la sopa. Pueden ir en horizontal, en vertical o en diagonal, y a partir de la segunda sopa también al revés. Resuelve tres sopas lo más rápido que puedas.',onPlay:reset,hint:'Arrastra de la primera a la última letra'});
window.__g={get state(){return state;},get words(){return words;},check,get round(){return round;}};
})();
