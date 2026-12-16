// Pista de Hielo — el pingüino patina hasta chocar: llega a la bandera. Niveles generados con solución comprobada. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const C=9,R=12,S=60,OX=30,OY=110;
let g,pl,goal,fish,lvl=0,moves=0,minM=0,state='menu',t=0,anim=null,got=0,stars=0;
function slide(x,y,dx,dy,G){while(true){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=C||ny>=R||G[ny][nx]===1)return[x,y];x=nx;y=ny;if(G[y][x]===2)return[x,y];}}
function bfs(G,s,e){const q=[[s[0],s[1],0]],seen=new Set([s.join()]);while(q.length){const[x,y,n]=q.shift();if(x===e[0]&&y===e[1])return n;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=slide(x,y,dx,dy,G);const k=p.join();if(!seen.has(k)){seen.add(k);q.push([p[0],p[1],n+1]);}}}return -1;}
function gen(){const need=Math.min(4+lvl,14);for(let tries=0;tries<2000;tries++){const G=Array.from({length:R},()=>Array(C).fill(0));const n=14+Math.min(lvl*2,14);for(let i=0;i<n;i++)G[K.ri(0,R-1)][K.ri(0,C-1)]=1;
    if(lvl>2){for(let i=0;i<2;i++){const x=K.ri(0,C-1),y=K.ri(0,R-1);if(!G[y][x])G[y][x]=2;}}
    const s=[K.ri(0,C-1),R-1],e=[K.ri(0,C-1),K.ri(0,3)];if(G[s[1]][s[0]]||G[e[1]][e[0]])continue;G[e[1]][e[0]]=2;const m=bfs(G,s,e);if(m>=need){g=G;pl=s;goal=e;minM=m;return;}}
  g=Array.from({length:R},()=>Array(C).fill(0));pl=[0,R-1];goal=[C-1,0];g[0][C-1]=2;minM=2;}
function load(){gen();moves=0;anim=null;fish=[];for(let i=0;i<3;i++){const x=K.ri(0,C-1),y=K.ri(1,R-2);if(!g[y][x]&&!(x===pl[0]&&y===pl[1]))fish.push([x,y]);}}
function reset(){lvl=0;stars=0;load();state='play';}
function go(dx,dy){if(state!=='play'||anim||!K.playing)return;const p=slide(pl[0],pl[1],dx,dy,g);if(p[0]===pl[0]&&p[1]===pl[1]){K.tone(150,0.06,'square',0.05);return;}anim={a:pl.slice(),b:p,t:0,dx};moves++;K.noise(0.25,0.1,4000);}
function arrive(){pl=anim.b;const a=anim.a;anim=null;fish=fish.filter(f=>{const on=(f[0]===pl[0]&&f[1]===pl[1])||(a[0]===pl[0]&&f[0]===pl[0]&&(f[1]-a[1])*(f[1]-pl[1])<=0)||(a[1]===pl[1]&&f[1]===pl[1]&&(f[0]-a[0])*(f[0]-pl[0])<=0);if(on){K.sfx('coin');}return !on;});
  if(pl[0]===goal[0]&&pl[1]===goal[1]){const st=moves<=minM?3:moves<=minM+2?2:1;stars+=st;K.sfx('win');K.burst(OX+(pl[0]+0.5)*S,OY+(pl[1]+0.5)*S,40,['#ffd23f','#ff5a5f','#fff'],260,0.8,7);lvl++;
    if(lvl>=15){state='over';const r=K.best('hielo',stars);setTimeout(()=>K.menu({big:'🐧',title:'¡15 pistas superadas!',text:'Estrellas: '+stars+' de 45'+(r.record?' · ¡Récord!':''),btn:'↻ Jugar otra vez',onPlay:reset}),700);}else setTimeout(load,700);}}
['ArrowLeft','KeyA'].forEach(k=>K.on(k,()=>go(-1,0)));['ArrowRight','KeyD'].forEach(k=>K.on(k,()=>go(1,0)));['ArrowUp','KeyW'].forEach(k=>K.on(k,()=>go(0,-1)));['ArrowDown','KeyS'].forEach(k=>K.on(k,()=>go(0,1)));
K.on('KeyR',()=>{if(state==='play'&&!anim){const s=JSON.stringify([g,goal]);load();}});
K.swipe(cv,d=>({left:()=>go(-1,0),right:()=>go(1,0),up:()=>go(0,-1),down:()=>go(0,1)})[d]());
let start=null;cv.addEventListener('pointerdown',e=>{start=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!start||K.isTouch)return;const p=K.pos(e);const dx=p.x-start.x,dy=p.y-start.y;start=null;if(Math.hypot(dx,dy)<20)return;if(Math.abs(dx)>Math.abs(dy))go(Math.sign(dx),0);else go(0,Math.sign(dy));});
function peng(x,y,dx){ctx.save();ctx.translate(x,y);if(dx<0)ctx.scale(-1,1);ctx.fillStyle='#1b1b2f';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,4,20,24,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(3,8,13,17,0,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(6,-10,5,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(7,-10,2.5,0,7);ctx.fill();ctx.fillStyle='#ff9a2e';ctx.beginPath();ctx.moveTo(14,-6);ctx.lineTo(24,-3);ctx.lineTo(14,0);ctx.fill();ctx.fillRect(-10,26,8,4);ctx.fillRect(4,26,8,4);ctx.fillStyle='#ff5a5f';ctx.fillRect(-14,-16,26,6);ctx.restore();}
function draw(){K.base();ctx.fillStyle='#bde7ff';ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(255,255,255,.4)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!g)return;K.text(ctx,'PISTA DE HIELO · '+(lvl+1)+'/15',300,40,32,'#2b59c3');K.text(ctx,'Movimientos: '+moves+' · mínimo '+minM+' · ⭐ '+stars,300,82,20,'#111');
  ctx.fillStyle='#e9f7ff';K.rr(ctx,OX-6,OY-6,C*S+12,R*S+12,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='rgba(120,180,220,.5)';ctx.lineWidth=2;for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(OX+(i*97)%(C*S),OY+(i*151)%(R*S));ctx.lineTo(OX+(i*97)%(C*S)+30,OY+(i*151)%(R*S)+12);ctx.stroke();}
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const px=OX+x*S,py=OY+y*S;if(g[y][x]===1){ctx.fillStyle='#8a94a6';ctx.beginPath();ctx.moveTo(px+6,py+S-6);ctx.lineTo(px+12,py+14);ctx.lineTo(px+30,py+6);ctx.lineTo(px+S-8,py+18);ctx.lineTo(px+S-5,py+S-6);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(px+12,py+14);ctx.lineTo(px+30,py+6);ctx.lineTo(px+S-8,py+18);ctx.lineTo(px+30,py+20);ctx.fill();}
    else if(g[y][x]===2&&!(x===goal[0]&&y===goal[1])){ctx.fillStyle='#c9a27a';K.rr(ctx,px+6,py+6,S-12,S-12,10);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText('nieve',px+S/2,py+S/2+4);}}
  const gx=OX+goal[0]*S,gy=OY+goal[1]*S;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(gx+S/2,gy+S-12,20,8,0,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx+S/2,gy+S-12);ctx.lineTo(gx+S/2,gy+8);ctx.stroke();ctx.fillStyle='#ff5a5f';ctx.beginPath();ctx.moveTo(gx+S/2,gy+8);ctx.lineTo(gx+S/2+24+Math.sin(t*6)*3,gy+16);ctx.lineTo(gx+S/2,gy+26);ctx.fill();ctx.stroke();
  fish.forEach(([x,y])=>{const px=OX+x*S+S/2,py=OY+y*S+S/2+Math.sin(t*4+x)*3;ctx.fillStyle='#ff9a2e';ctx.beginPath();ctx.ellipse(px,py,14,8,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(px-12,py);ctx.lineTo(px-22,py-8);ctx.lineTo(px-22,py+8);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(px+7,py-2,2,0,7);ctx.fill();});
  let px=pl[0],py=pl[1],dx=1;if(anim){const k=Math.min(1,anim.t);px=anim.a[0]+(anim.b[0]-anim.a[0])*k;py=anim.a[1]+(anim.b[1]-anim.a[1])*k;dx=anim.dx||1;}peng(OX+(px+0.5)*S,OY+(py+0.5)*S-4,dx);K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(anim){const d=Math.abs(anim.b[0]-anim.a[0])+Math.abs(anim.b[1]-anim.a[1]);anim.t+=dt*14/Math.max(1,d);if(anim.t>=1)arrive();}K.stepParts(dt,300);draw();});
K.menu({big:'🐧',title:'Pista de Hielo',text:'El pingüino no puede frenar en el hielo: patina hasta chocar con una roca o con el borde, y la nieve sí lo detiene. Llega a la bandera con los menos movimientos posibles para sacar 3 estrellas y recoge peces por el camino.',onPlay:reset,hint:'Flechas/WASD · desliza el dedo o el ratón'});
window.__g={get state(){return state;},get pl(){return pl;},get goal(){return goal;},get lvl(){return lvl;},go,solve:()=>bfs(g,pl,goal)};
})();
