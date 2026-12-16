// Caballero Saltarín — recorre el tablero en L sin repetir casilla (el problema del caballo). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const SIZES=[5,6,7,8];let lv=0,N,V,path,state='menu',t=0,anim=null,holes,undo=0,hint=null;const MV=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
function reset(){N=SIZES[lv];V=Array.from({length:N},()=>Array(N).fill(0));path=[];holes=new Set();anim=null;hint=null;undo=0;
  if(N===5||N===7){/* tableros impares: el recorrido existe empezando en esquina */}state='play';}
const S=()=>Math.floor(520/N),OX=()=>(600-S()*N)/2,OY=200;
const free=(r,c)=>r>=0&&c>=0&&r<N&&c<N&&!V[r][c];
const moves=(r,c)=>MV.map(([a,b])=>[r+a,c+b]).filter(([x,y])=>free(x,y));
function cur(){return path[path.length-1];}
function go(r,c){if(path.length){const[pr,pc]=cur();if(!MV.some(([a,b])=>pr+a===r&&pc+b===c))return K.sfx('bad');}if(!free(r,c))return;V[r][c]=path.length+1;path.push([r,c]);anim={f:path[path.length-2]||[r,c],t:0};hint=null;K.tone(330+path.length*12,0.07,'triangle',0.08);
  if(path.length===N*N){K.sfx('win');K.burst(300,460,80,['#ffadad','#ffd6a5','#caffbf','#9bf6ff'],330,1.2,6);const r2=K.best('caballo-'+N,undo,true);setTimeout(()=>K.menu({big:'♞',title:'¡Tablero '+N+'×'+N+' completo!',text:'Has pisado las '+(N*N)+' casillas · deshacer usado '+undo+' veces.'+(r2.record?' ¡Récord!':''),btn:lv<3?'▶ Tablero mayor':'↻ Otra vez',onPlay:()=>{if(lv<3)lv++;reset();}}),1300);}
  else if(!moves(r,c).length){K.sfx('lose');K.shake(6);}}
function back(){if(!path.length)return;const[r,c]=path.pop();V[r][c]=0;undo++;K.sfx('click');hint=null;}
function doHint(){if(!path.length)return;const[r,c]=cur();const m=moves(r,c);if(!m.length)return;m.sort((a,b)=>moves(...a).length-moves(...b).length);hint=m[0];undo++;}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e),s=S();const c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N)return go(r,c);
  if(p.y>760&&p.y<820){if(p.x<200)back();else if(p.x<400)doHint();else reset();}});
K.on('Backspace',back);K.on('KeyZ',back);K.on('KeyH',doHint);
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#fde2e4');g.addColorStop(1,'#e2ece9');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);K.text(ctx,'CABALLERO SALTARÍN',300,60,36,'#3d3d3d');if(!V)return;
  K.text(ctx,'Casillas: '+path.length+' / '+(N*N),300,110,24,'#3d3d3d');K.text(ctx,'Salta en «L» como el caballo y pisa todas sin repetir',300,145,16,'#6d6875');
  const s=S(),ox=OX(),oy=OY,c0=cur(),mv=c0?moves(...c0):[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s,y=oy+r*s;ctx.fillStyle=(r+c)%2?'#d8c3a5':'#fff8e7';ctx.fillRect(x,y,s,s);if(V[r][c]){ctx.fillStyle='rgba(155,93,229,'+(0.15+0.5*V[r][c]/(N*N))+')';ctx.fillRect(x,y,s,s);K.text(ctx,V[r][c]+'',x+s/2,y+s/2,s*.3,'#3d3d3d');}
    if(!path.length||mv.some(([a,b])=>a===r&&b===c)){ctx.strokeStyle='#06d6a0';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x+s/2,y+s/2,s*.22+Math.sin(t*5)*2,0,7);ctx.stroke();}
    if(hint&&hint[0]===r&&hint[1]===c){ctx.fillStyle='rgba(255,209,102,.7)';ctx.fillRect(x+3,y+3,s-6,s-6);}}
  ctx.strokeStyle='rgba(61,61,61,.35)';ctx.lineWidth=2;ctx.beginPath();path.forEach(([r,c],i)=>{const x=ox+c*s+s/2,y=oy+r*s+s/2;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
  ctx.strokeStyle='#3d3d3d';ctx.lineWidth=4;ctx.strokeRect(ox,oy,s*N,s*N);
  if(c0){let[r,c]=c0;let x=ox+c*s+s/2,y=oy+r*s+s/2;if(anim&&anim.t<1){anim.t=Math.min(1,anim.t+0.08);const[fr,fc]=anim.f;const fx=ox+fc*s+s/2,fy=oy+fr*s+s/2;x=fx+(x-fx)*anim.t;y=fy+(y-fy)*anim.t-Math.sin(anim.t*Math.PI)*30;}
    K.text(ctx,'♞',x,y,s*.75,'#5a189a');}
  if(c0&&!mv.length&&path.length<N*N)K.text(ctx,'¡Sin salida! Deshaz o reinicia',300,oy+N*s+28,20,'#e63946');
  ['↶ Deshacer','💡 Pista','↻ Reiniciar'].forEach((l,i)=>{ctx.fillStyle=['#ffd6a5','#fdffb6','#ffadad'][i];K.rr(ctx,20+i*190,762,180,56,16);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();K.text(ctx,l,110+i*190,790,22,'#3d3d3d');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'♞',title:'Caballero Saltarín',text:'Elige dónde empieza tu caballo y salta en «L» hasta pisar TODAS las casillas sin repetir ninguna. Truco: ve primero a las casillas con menos salidas (bordes y esquinas).',onPlay:reset,hint:'Toca las casillas marcadas en verde'});
window.__g={get state(){return state;},get path(){return path;},get N(){return N;},go,back,moves};
})();
