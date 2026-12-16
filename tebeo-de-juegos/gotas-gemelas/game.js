// Gotas Gemelas — junta 4 gotas del mismo color y encadena combos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const C=6,R=12,S=52,OX=40,OY=150;const COL=['#ff3d3d','#2b59c3','#3dff8b','#ffd23f','#c86bff'];const FACE=['😠','😎','😄','😮','😜'];
let g,pc,nxt,state='menu',t=0,fallT,score,chain,clearing=null,popT=0,lvl,cleared,msg='',msgT=0,blobs;
function rp(){return[K.ri(0,3+(lvl>3?1:0)),K.ri(0,3+(lvl>3?1:0))];}
function reset(){g=Array.from({length:R},()=>Array(C).fill(-1));lvl=1;score=0;cleared=0;nxt=rp();spawn();fallT=0;state='play';blobs=[];}
function spawn(){pc={x:2,y:0,r:0,c:nxt};nxt=rp();if(g[0][2]>=0||g[1][2]>=0){over();}}
const OFF=[[0,-1],[1,0],[0,1],[-1,0]];
function cells(p){const o=OFF[p.r];return[[p.x,p.y,p.c[0]],[p.x+o[0],p.y+o[1],p.c[1]]];}
function free(p){return cells(p).every(([x,y])=>x>=0&&x<C&&y<R&&(y<0||g[y][x]<0));}
function move(dx){if(!pc||clearing)return;const p={...pc,x:pc.x+dx};if(free(p)){pc=p;K.tone(500,0.03,'triangle',0.05);}}
function rot(){if(!pc||clearing)return;for(const dx of[0,-1,1]){const p={...pc,r:(pc.r+1)%4,x:pc.x+dx};if(free(p)){pc=p;K.tone(700,0.04,'sine',0.08);return;}}const p={...pc,r:(pc.r+2)%4};if(free(p))pc=p;}
function step(){const p={...pc,y:pc.y+1};if(free(p)){pc=p;return true;}lock();return false;}
function lock(){cells(pc).forEach(([x,y,c])=>{if(y>=0)g[y][x]=c;});pc=null;K.sfx('pop');chain=0;settle();}
function gravity(){let mv=false;for(let x=0;x<C;x++){let w=R-1;for(let y=R-1;y>=0;y--)if(g[y][x]>=0){if(w!==y){g[w][x]=g[y][x];g[y][x]=-1;mv=true;}w--;}}return mv;}
function settle(){gravity();const seen=Array.from({length:R},()=>Array(C).fill(false));const groups=[];
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){if(g[y][x]<0||seen[y][x])continue;const c=g[y][x],st=[[x,y]],grp=[];seen[y][x]=true;while(st.length){const[a,b]=st.pop();grp.push([a,b]);for(const[dx,dy]of OFF){const nx=a+dx,ny=b+dy;if(nx>=0&&nx<C&&ny>=0&&ny<R&&!seen[ny][nx]&&g[ny][nx]===c){seen[ny][nx]=true;st.push([nx,ny]);}}}if(grp.length>=4)groups.push(grp);}
  if(groups.length){chain++;const n=groups.reduce((a,b)=>a+b.length,0);const pts=n*10*chain*chain*(groups.length);score+=pts;cleared+=n;clearing=groups.flat();popT=0.35;msg=chain>1?chain+'× ¡CADENA!':'+'+pts;msgT=1;K.tone(400+chain*120,0.15,'square',0.12,1.6);if(chain>1)K.shake(4+chain*2,0.25);
    clearing.forEach(([x,y])=>K.burst(OX+x*S+S/2,OY+y*S+S/2,6,COL[g[y][x]],180,0.5,5));lvl=1+Math.floor(cleared/40);}
  else spawn();}
function over(){state='over';pc=null;const rb=K.best('gotas',score);K.sfx('lose');K.menu({big:'💧',title:score+' puntos',text:'¡Las gotas han llegado arriba! '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otra partida',onPlay:reset});}
K.on('ArrowLeft',()=>move(-1));K.on('ArrowRight',()=>move(1));K.on('ArrowUp',rot);K.on('KeyX',rot);K.on('Space',()=>{if(!pc||clearing)return;while(pc&&step());});
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'⟳',k:'ArrowUp',pos:'r'},{l:'▼',k:'ArrowDown',pos:'r'}]);
K.swipe(cv,d=>{if(d==='left')move(-1);else if(d==='right')move(1);else if(d==='down'){if(pc&&!clearing)while(pc&&step());}else rot();});
function update(dt){if(msgT>0)msgT-=dt;if(clearing){popT-=dt;if(popT<=0){clearing.forEach(([x,y])=>g[y][x]=-1);clearing=null;settle();}return;}if(!pc)return;
  fallT+=dt*(K.down('ArrowDown')?14:1);const sp=Math.max(0.12,0.75-lvl*0.07);while(fallT>sp&&pc){fallT-=sp;step();}}
function drop(x,y,c,sc,a){ctx.save();ctx.translate(x,y);ctx.scale(sc,sc*(1+Math.sin(t*6+x)*0.04));ctx.globalAlpha=a;ctx.fillStyle=COL[c];ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,3,S*0.42,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-8,-8,7,4,-0.6,0,7);ctx.fill();K.text(ctx,FACE[c],0,6,20,'#111');ctx.restore();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);ctx.fillStyle='#ffe14d';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,61,61,.25)';for(let y=0;y<900;y+=18)for(let x=(y/18%2)*9;x<620;x+=18){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=5;K.rr(ctx,OX-8,OY-8,C*S+16,R*S+16,14);ctx.fill();ctx.stroke();ctx.fillStyle='#e9f6ff';ctx.fillRect(OX,OY,C*S,R*S);ctx.strokeStyle='rgba(0,0,0,.06)';ctx.lineWidth=1;for(let x=0;x<=C;x++){ctx.beginPath();ctx.moveTo(OX+x*S,OY);ctx.lineTo(OX+x*S,OY+R*S);ctx.stroke();}
  ctx.strokeStyle='#ff3d3d';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(OX,OY+2*S);ctx.lineTo(OX+C*S,OY+2*S);ctx.stroke();ctx.setLineDash([]);
  if(g){for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(g[y][x]>=0){const pop=clearing&&clearing.some(([a,b])=>a===x&&b===y);drop(OX+x*S+S/2,OY+y*S+S/2,g[y][x],pop?1+Math.sin(popT*40)*0.15:1,pop?Math.max(0.2,popT/0.35):1);}
    if(pc){let gh={...pc};while(free({...gh,y:gh.y+1}))gh.y++;cells(gh).forEach(([x,y,c])=>{if(y>=0)drop(OX+x*S+S/2,OY+y*S+S/2,c,0.6,0.25);});cells(pc).forEach(([x,y,c])=>{if(y>=0)drop(OX+x*S+S/2,OY+y*S+S/2,c,1,1);});}}
  K.drawParts(ctx);ctx.restore();
  ctx.fillStyle='#ff3d3d';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,20,20,560,100,18);ctx.fill();ctx.stroke();K.text(ctx,'GOTAS GEMELAS',150,50,30,'#fff','center','Bangers, "Lilita One", sans-serif');K.text(ctx,'Puntos: '+(score||0),150,90,24,'#ffd23f');
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,400,30,160,80,12);ctx.fill();ctx.stroke();K.text(ctx,'Siguiente',450,70,16,'#111');if(nxt){drop(520,50,nxt[1],0.6,1);drop(520,90,nxt[0],0.6,1);}
  K.text(ctx,'Nivel '+(lvl||1),300,90,18,'#fff');
  if(msgT>0){ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(300,460,150,50,0,0,7);ctx.fill();ctx.stroke();K.text(ctx,msg,300,460,34,'#ff3d3d','center','Bangers, "Lilita One", sans-serif');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw(dt);});
K.menu({big:'💧',title:'Gotas Gemelas',text:'Caen gotas de dos en dos. Muévelas y gíralas: cuando se juntan 4 o más del mismo color, explotan. Si al caer forman otro grupo, ¡cadena! y los puntos se multiplican. Que no lleguen a la línea roja de arriba.',onPlay:reset,hint:'← → mover · ↑ o X girar · ↓ bajar · Espacio soltar · en móvil: desliza o usa los botones'});
window.__g={get state(){return state;},get g(){return g;},get pc(){return pc;},get score(){return score;},move,rot,step};
})();
