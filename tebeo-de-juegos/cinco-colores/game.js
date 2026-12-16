// Cinco Colores — mueve las bolas y alinea 5 del mismo color antes de que se llene el tablero. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=9,S=60,OX=30,OY=230;const COL=['#ff3d3d','#2b59c3','#2fd16b','#ffd23f','#c86bff','#ff8c1a','#00d1ff'];
let g,sel=null,anim=null,nextB,score,state='menu',t=0,msg='',msgT=0,pops=[],ncol;
function reset(){g=Array.from({length:N},()=>Array(N).fill(-1));score=0;sel=null;anim=null;ncol=5;nextB=gen();place(5);nextB=gen();state='play';}
function gen(){return[0,1,2].map(()=>K.ri(0,ncol-1));}
function empties(){const e=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]<0)e.push([x,y]);return e;}
function place(n){for(let i=0;i<n;i++){const e=empties();if(!e.length)break;const[x,y]=e[K.ri(0,e.length-1)];g[y][x]=i<3&&nextB?nextB[i]:K.ri(0,ncol-1);pops.push({x,y,t:0.3});checkAt(x,y,false);}}
function path(sx,sy,tx,ty){const prev=new Map(),q=[[sx,sy]],k=(x,y)=>y*N+x;prev.set(k(sx,sy),null);while(q.length){const[x,y]=q.shift();if(x===tx&&y===ty){const p=[];let c=k(x,y);while(c!=null){p.unshift([c%N,Math.floor(c/N)]);c=prev.get(c);}return p;}for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N||g[ny][nx]>=0||prev.has(k(nx,ny)))continue;prev.set(k(nx,ny),k(x,y));q.push([nx,ny]);}}return null;}
function checkAt(x,y,scoreIt){const c=g[y][x];if(c<0)return 0;const rm=new Set([y*N+x]);for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const line=[];for(const s of[1,-1]){let nx=x+dx*s,ny=y+dy*s;while(nx>=0&&ny>=0&&nx<N&&ny<N&&g[ny][nx]===c){line.push(ny*N+nx);nx+=dx*s;ny+=dy*s;}}if(line.length>=4)line.forEach(v=>rm.add(v));}
  if(rm.size<5)return 0;const n=rm.size;rm.forEach(v=>{const a=v%N,b=Math.floor(v/N);K.burst(OX+a*S+S/2,OY+b*S+S/2,10,COL[g[b][a]],200,0.6,5);g[b][a]=-1;});const pts=n*n*2;score+=pts;msg='¡'+n+' en línea! +'+pts;msgT=1.2;K.sfx('coin');K.tone(880,0.12,'square',0.1,1.5);if(score>300)ncol=6;if(score>900)ncol=7;return n;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||anim)return;const p=K.pos(e);const x=Math.floor((p.x-OX)/S),y=Math.floor((p.y-OY)/S);if(x<0||y<0||x>=N||y>=N)return;
  if(g[y][x]>=0){sel=[x,y];K.sfx('click');return;}if(!sel)return;const pa=path(sel[0],sel[1],x,y);if(!pa){msg='No hay camino';msgT=0.8;K.tone(150,0.12,'sawtooth',0.1);return;}anim={p:pa,i:0,c:g[sel[1]][sel[0]],f:0};g[sel[1]][sel[0]]=-1;sel=null;});
function finishMove(x,y,c){g[y][x]=c;if(!checkAt(x,y,true)){place(3);nextB=gen();if(!empties().length){over();}}}
function over(){state='over';const rb=K.best('cinco',score);K.sfx('lose');K.menu({big:'🔴',title:score+' puntos',text:'¡El tablero se ha llenado! '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otra partida',onPlay:reset});}
function update(dt){if(msgT>0)msgT-=dt;pops.forEach(p=>p.t-=dt);pops=pops.filter(p=>p.t>0);if(anim){anim.f+=dt*22;while(anim&&anim.f>=1){anim.f-=1;anim.i++;K.tone(500+anim.i*20,0.02,'sine',0.04);if(anim.i>=anim.p.length-1){const[x,y]=anim.p[anim.p.length-1];const c=anim.c;anim=null;finishMove(x,y,c);}}}}
function ball(x,y,c,r){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.arc(x+2,y+3,r,0,7);ctx.fill();const gr=ctx.createRadialGradient(x-r/3,y-r/3,2,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(0.3,COL[c]);gr.addColorStop(1,COL[c]);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();}
function draw(){K.base();ctx.fillStyle='#00b4d8';ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(255,255,255,.2)';for(let y=0;y<860;y+=20)for(let x=(y/20%2)*10;x<600;x+=20){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}
  ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,20,20,560,110,18);ctx.fill();ctx.stroke();K.text(ctx,'CINCO COLORES',170,52,32,'#ff3d3d','center','Bangers, "Lilita One", sans-serif');K.text(ctx,'Puntos: '+(score||0),170,98,24,'#111');
  K.text(ctx,'Próximas:',400,52,18,'#111');if(nextB)nextB.forEach((c,i)=>ball(380+i*50,95,c,16));K.text(ctx,'Toca una bola y luego una casilla libre',300,170,20,'#fff');
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=5;K.rr(ctx,OX-8,OY-8,N*S+16,N*S+16,14);ctx.fill();ctx.stroke();
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){ctx.fillStyle=(x+y)%2?'#f1f1f1':'#e3f4ff';ctx.fillRect(OX+x*S,OY+y*S,S,S);}
  if(!g)return;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=g[y][x];if(c<0)continue;const isSel=sel&&sel[0]===x&&sel[1]===y;const pp=pops.find(p=>p.x===x&&p.y===y);const r=(pp?22*(1-pp.t/0.3):22)*(isSel?1+Math.abs(Math.sin(t*8))*0.12:1);ball(OX+x*S+S/2,OY+y*S+S/2-(isSel?Math.abs(Math.sin(t*8))*6:0),c,Math.max(2,r));}
  if(anim){const a=anim.p[anim.i],b=anim.p[Math.min(anim.i+1,anim.p.length-1)];ball(OX+(a[0]+(b[0]-a[0])*anim.f)*S+S/2,OY+(a[1]+(b[1]-a[1])*anim.f)*S+S/2,anim.c,22);}
  K.drawParts(ctx);if(msgT>0){ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,130,790,340,50,25);ctx.fill();ctx.stroke();K.text(ctx,msg,300,815,24,'#ff3d3d');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'🔴',title:'Cinco Colores',text:'Toca una bola y después una casilla libre para moverla (necesita un camino despejado). Alinea 5 o más del mismo color en horizontal, vertical o diagonal para quitarlas. Cada movimiento que no forma línea trae 3 bolas nuevas. ¡Que no se llene el tablero!',onPlay:reset,hint:'Toca o haz clic: primero la bola, luego el destino'});
window.__g={get state(){return state;},get g(){return g;},get score(){return score;},path};
})();
