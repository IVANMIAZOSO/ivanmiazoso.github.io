// Laberinto de Bola — inclina el tablero y lleva la canica a la meta sin caer en los agujeros. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const C=7,R=10,S=78,OX=27,OY=60,BR=15;
let walls,holes,goal,ball,lvl=1,state='menu',t=0,time=0,falls=0,tilt={x:0,y:0},drag=null,fallA=0,winA=0,totalT=0;
function gen(){const cl=[];for(let y=0;y<R;y++){cl.push([]);for(let x=0;x<C;x++)cl[y].push({n:true,e:true,s:true,w:true,v:false});}
  const st=[[0,0]];cl[0][0].v=true;while(st.length){const[x,y]=st[st.length-1];const nb=[[x+1,y,'e','w'],[x-1,y,'w','e'],[x,y+1,'s','n'],[x,y-1,'n','s']].filter(([a,b])=>a>=0&&b>=0&&a<C&&b<R&&!cl[b][a].v);if(!nb.length){st.pop();continue;}const[a,b,d,o]=nb[K.ri(0,nb.length-1)];cl[y][x][d]=false;cl[b][a][o]=false;cl[b][a].v=true;st.push([a,b]);}
  for(let k=0;k<4+lvl;k++){const x=K.ri(0,C-2),y=K.ri(0,R-1);cl[y][x].e=false;cl[y][x+1].w=false;}
  const dist=Array.from({length:R},()=>Array(C).fill(-1)),prev={};const q=[[0,0]];dist[0][0]=0;while(q.length){const[x,y]=q.shift();[[1,0,'e'],[-1,0,'w'],[0,1,'s'],[0,-1,'n']].forEach(([dx,dy,d])=>{const a=x+dx,b=y+dy;if(!cl[y][x][d]&&a>=0&&b>=0&&a<C&&b<R&&dist[b][a]<0){dist[b][a]=dist[y][x]+1;prev[a+','+b]=[x,y];q.push([a,b]);}});}
  let gx=0,gy=0;for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(dist[y][x]>dist[gy][gx]){gx=x;gy=y;}goal={x:OX+gx*S+S/2,y:OY+gy*S+S/2};
  const path=new Set();let k=gx+','+gy;while(k){path.add(k);const p=prev[k];k=p?p[0]+','+p[1]:null;}
  walls=[];const T=8;for(let y=0;y<R;y++)for(let x=0;x<C;x++){const c=cl[y][x],X0=OX+x*S,Y0=OY+y*S;if(c.n)walls.push([X0-T/2,Y0-T/2,S+T,T]);if(c.w)walls.push([X0-T/2,Y0-T/2,T,S+T]);if(y===R-1&&c.s)walls.push([X0-T/2,Y0+S-T/2,S+T,T]);if(x===C-1&&c.e)walls.push([X0+S-T/2,Y0-T/2,T,S+T]);}
  holes=[];const cand=[];for(let y=0;y<R;y++)for(let x=0;x<C;x++){if(path.has(x+','+y)||(x<2&&y<2))continue;cand.push([x,y]);}for(let i=cand.length-1;i>0;i--){const j=K.ri(0,i);[cand[i],cand[j]]=[cand[j],cand[i]];}
  cand.slice(0,Math.min(cand.length,5+lvl*2)).forEach(([x,y])=>holes.push({x:OX+x*S+S/2+K.rnd(-10,10),y:OY+y*S+S/2+K.rnd(-10,10)}));
  const pathCells=[...path].map(s=>s.split(',').map(Number)).filter(([x,y])=>dist[y][x]>2&&dist[y][x]<dist[gy][gx]-1);for(let i=0;i<Math.min(lvl-1,4)&&pathCells.length;i++){const[x,y]=pathCells.splice(K.ri(0,pathCells.length-1),1)[0];const ox=(Math.random()<0.5?-1:1)*22;holes.push({x:OX+x*S+S/2+ox,y:OY+y*S+S/2+(Math.random()<0.5?-1:1)*22});}
  place();time=0;}
function place(){ball={x:OX+S/2,y:OY+S/2,vx:0,vy:0};fallA=0;}
function reset(){lvl=1;falls=0;totalT=0;gen();state='play';}
function input(){let x=0,y=0;if(K.down('ArrowLeft','KeyA'))x-=1;if(K.down('ArrowRight','KeyD'))x+=1;if(K.down('ArrowUp','KeyW'))y-=1;if(K.down('ArrowDown','KeyS'))y+=1;if(drag){x=K.clamp((drag.x-drag.sx)/70,-1,1);y=K.clamp((drag.y-drag.sy)/70,-1,1);}tilt.x+=(x-tilt.x)*0.2;tilt.y+=(y-tilt.y)*0.2;}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);drag={sx:p.x,sy:p.y,x:p.x,y:p.y};});cv.addEventListener('pointermove',e=>{if(drag){const p=K.pos(e);drag.x=p.x;drag.y=p.y;}});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>drag=null));
function physics(dt){const A=900;ball.vx+=tilt.x*A*dt;ball.vy+=tilt.y*A*dt;ball.vx*=0.985;ball.vy*=0.985;const n=3;for(let k=0;k<n;k++){ball.x+=ball.vx*dt/n;ball.y+=ball.vy*dt/n;
  for(const w of walls){const cx=K.clamp(ball.x,w[0],w[0]+w[2]),cy=K.clamp(ball.y,w[1],w[1]+w[3]);const dx=ball.x-cx,dy=ball.y-cy,d=Math.hypot(dx,dy);if(d<BR&&d>0){const nx=dx/d,ny=dy/d;ball.x=cx+nx*BR;ball.y=cy+ny*BR;const vn=ball.vx*nx+ball.vy*ny;if(vn<0){ball.vx-=1.5*vn*nx;ball.vy-=1.5*vn*ny;if(vn<-150)K.tone(200,0.03,'triangle',Math.min(0.12,-vn/3000));}}}}
  for(const h of holes)if(Math.hypot(ball.x-h.x,ball.y-h.y)<14){fallA=1;falls++;ball.x=h.x;ball.y=h.y;K.sfx('lose');return;}
  if(Math.hypot(ball.x-goal.x,ball.y-goal.y)<16){winA=1;totalT+=time;K.sfx('win');K.burst(goal.x,goal.y,40,['#3dff8b','#ffd23f','#fff'],260,0.8,7);}}
function draw(){K.base();ctx.fillStyle='#ff7f50';ctx.fillRect(0,0,600,860);if(!walls)return;ctx.save();ctx.translate(300,450);ctx.transform(1,tilt.y*0.0,0,1,0,0);ctx.rotate(tilt.x*0.02);ctx.translate(-300,-450);
  const g=ctx.createLinearGradient(0,OY,0,OY+R*S);g.addColorStop(0,'#e8c38f');g.addColorStop(1,'#d9a866');ctx.fillStyle=g;K.rr(ctx,OX-14,OY-14,C*S+28,R*S+28,18);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.stroke();
  ctx.strokeStyle='rgba(120,70,20,.18)';ctx.lineWidth=2;for(let i=0;i<30;i++){ctx.beginPath();ctx.moveTo(OX,OY+i*27);ctx.bezierCurveTo(OX+150,OY+i*27+8,OX+350,OY+i*27-8,OX+C*S,OY+i*27+4);ctx.stroke();}
  holes.forEach(h=>{ctx.fillStyle='#111';ctx.beginPath();ctx.arc(h.x,h.y,19,0,7);ctx.fill();ctx.strokeStyle='#ff3d6e';ctx.lineWidth=3;ctx.stroke();});
  ctx.fillStyle='#22c55e';ctx.beginPath();ctx.arc(goal.x,goal.y,21,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,'★',goal.x,goal.y+1,22,'#ffd23f');
  walls.forEach(w=>{ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(w[0]+3,w[1]+4,w[2],w[3]);});walls.forEach(w=>{ctx.fillStyle='#7a4a24';ctx.fillRect(w[0],w[1],w[2],w[3]);});
  const s=fallA>0?fallA:1;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(ball.x+4,ball.y+5,BR*s,0,7);ctx.fill();const bg=ctx.createRadialGradient(ball.x-5,ball.y-6,2,ball.x,ball.y,BR*s);bg.addColorStop(0,'#fff');bg.addColorStop(0.4,'#b7c4d6');bg.addColorStop(1,'#4b5a70');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(ball.x,ball.y,BR*s,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();
  ctx.restore();K.text(ctx,'Nivel '+lvl+' · '+time.toFixed(1)+' s · Caídas: '+falls,300,30,26,'#fff');
  if(drag){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(drag.sx,drag.sy,70,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(drag.sx+tilt.x*70,drag.sy+tilt.y*70,22,0,7);ctx.fill();}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){input();if(fallA>0){fallA-=dt*2;if(fallA<=0)place();}else if(winA>0){winA-=dt;if(winA<=0){lvl++;if(lvl>8){state='over';const r=K.best('laberinto-bola',Math.round(totalT),true);K.menu({big:'🎱',title:'¡8 laberintos superados!',text:'Tiempo total: '+Math.round(totalT)+' s · Caídas: '+falls+(r.record?' · ¡Récord!':' · Mejor: '+r.best+' s'),btn:'↻ Jugar otra vez',onPlay:reset});}else gen();}}else{time+=dt;physics(dt);}}K.stepParts(dt,300);draw();});
K.menu({big:'🎱',title:'Laberinto de Bola',text:'Inclina el tablero de madera para llevar la canica hasta la estrella verde. Si cae en un agujero, vuelve a la salida. Hay 8 laberintos y cada uno tiene más agujeros que el anterior.',onPlay:reset,hint:'Flechas/WASD · arrastra el dedo como un joystick'});
window.__g={get state(){return state;},get ball(){return ball;},get goal(){return goal;},get lvl(){return lvl;},setTilt:(x,y)=>{drag={sx:0,sy:0,x:x*70,y:y*70};}};
})();
