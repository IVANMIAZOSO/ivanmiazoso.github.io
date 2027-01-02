// Futbolín de Madera — mueve tus barras de jugadores y chuta a la portería rival. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const F={x:50,y:110,w:500,h:680};
// barras: y, equipo (1 tú abajo, 2 rival arriba), nº muñecos
const RODS=[{y:740,t:1,n:1},{y:620,t:2,n:3},{y:520,t:1,n:3},{y:400,t:2,n:3},{y:300,t:1,n:3},{y:170,t:2,n:1}];
let state='menu',t=0,ball,my,ai,sc,kick,tx;
function reset(){sc=[0,0];my=300;ai=300;tx=300;serve(1);state='play';}
function serve(d){ball={x:300,y:450,vx:K.rnd(-120,120),vy:d*160};kick=0;}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;kick=0.15;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
function men(r,off){const sp=F.w/(r.n+1);const out=[];for(let i=0;i<r.n;i++)out.push(F.x+sp*(i+1)+(off-300)*(r.n===1?0.5:0.45));return out;}
function update(dt){if(K.down('ArrowLeft','KeyA'))tx-=420*dt;if(K.down('ArrowRight','KeyD'))tx+=420*dt;if(K.down('Space','ArrowUp'))kick=0.15;tx=K.clamp(tx,80,520);my+=(tx-my)*Math.min(1,dt*12);kick=Math.max(0,kick-dt);
  const want=ball.x+ (ball.vy<0?ball.vx*0.15:0);ai+=K.clamp(want-ai,-(240+sc[0]*30)*dt,(240+sc[0]*30)*dt);ai=K.clamp(ai,80,520);
  ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vx*=1-0.25*dt;ball.vy*=1-0.25*dt;if(ball.x<F.x+12){ball.x=F.x+12;ball.vx=Math.abs(ball.vx);K.tone(300,.02,'square',.05);}if(ball.x>F.x+F.w-12){ball.x=F.x+F.w-12;ball.vx=-Math.abs(ball.vx);K.tone(300,.02,'square',.05);}
  const inGoal=Math.abs(ball.x-300)<80;if(ball.y<F.y+12){if(inGoal){goal(0);return;}ball.y=F.y+12;ball.vy=Math.abs(ball.vy);}if(ball.y>F.y+F.h-12){if(inGoal){goal(1);return;}ball.y=F.y+F.h-12;ball.vy=-Math.abs(ball.vy);}
  if(Math.hypot(ball.vx,ball.vy)<60){ball.vx+=K.rnd(-40,40);ball.vy+=(ball.y>450?-60:60);}
  RODS.forEach(r=>{const off=r.t===1?my:ai;men(r,off).forEach(mx=>{if(Math.abs(ball.x-mx)<22&&Math.abs(ball.y-r.y)<20){const dir=r.t===1?-1:1;const strong=r.t===1?(kick>0?720:420):380+sc[0]*20;ball.vy=dir*strong;ball.vx=(ball.x-mx)*12+K.rnd(-40,40);ball.y=r.y+dir*21;K.tone(r.t===1?520:380,.04,'square',.1);}});});}
function goal(who){sc[who]++;K.sfx(who===0?'win':'bad');K.shake(6,.3);K.burst(300,who===0?120:780,24,who===0?['#e63946','#ffd166']:['#3a86ff'],200,.6,5);if(sc[who]>=5){state='over';const r=K.best('futbolin',sc[0]-sc[1]+10);setTimeout(()=>K.menu({big:'⚽',title:sc[0]+' – '+sc[1],text:(sc[0]>sc[1]?'¡Has ganado el partido!':'Gana el equipo azul.')+' Toca para chutar más fuerte en el momento en que la bola llega a tus muñecos.',btn:'↻ Revancha',onPlay:reset}),600);}else serve(who===0?1:-1);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#6f4518';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#99582a';K.rr(ctx,30,90,540,720,20);ctx.fill();ctx.fillStyle='#2d6a4f';ctx.fillRect(F.x,F.y,F.w,F.h);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;ctx.strokeRect(F.x+4,F.y+4,F.w-8,F.h-8);ctx.beginPath();ctx.moveTo(F.x,450);ctx.lineTo(F.x+F.w,450);ctx.stroke();ctx.beginPath();ctx.arc(300,450,60,0,7);ctx.stroke();ctx.fillStyle='#111';ctx.fillRect(220,F.y-10,160,12);ctx.fillRect(220,F.y+F.h-2,160,12);if(!ball)return;
  RODS.forEach(r=>{ctx.fillStyle='#ced4da';ctx.fillRect(0,r.y-3,600,6);const off=r.t===1?my:ai;men(r,off).forEach(mx=>{ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(mx-12,r.y-8,28,22);ctx.fillStyle=r.t===1?'#e63946':'#3a86ff';K.rr(ctx,mx-14,r.y-12,28,24,6);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(mx,r.y,7,0,7);ctx.fill();if(r.t===1&&kick>0){ctx.fillStyle='#fff';ctx.fillRect(mx-3,r.y-24,6,12);}});});
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y,11,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=1.5;ctx.stroke();
  K.text(ctx,'Tú '+sc[0]+' – '+sc[1]+' Azul',300,45,30,'#ffd166');K.text(ctx,'Arrastra para mover tus barras · toca para chutar fuerte',300,835,15,'#f1e3cf');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.03));K.stepParts(dt,300);draw(dt);});
K.menu({big:'⚽',title:'Futbolín de Madera',text:'Eres el equipo rojo. Arrastra a izquierda o derecha (o usa las flechas) para mover todas tus barras a la vez, y toca (o pulsa espacio) para chutar más fuerte. Gana quien marque 5 goles.',onPlay:reset,hint:'Arrastra y toca'});
window.__g={get state(){return state;},get sc(){return sc;},get ball(){return ball;}};
})();
