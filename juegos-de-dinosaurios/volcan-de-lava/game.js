// Volcán de Lava — esquiva las rocas de lava que escupe el volcán y recoge gemas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,px,tx,rocks,gems,score,sp,alive;
function reset(){px=300;tx=300;rocks=[];gems=[];score=0;sp=0;alive=0;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
function update(dt){alive+=dt;if(K.down('ArrowLeft','KeyA'))tx=px-60;if(K.down('ArrowRight','KeyD'))tx=px+60;tx=K.clamp(tx,30,570);px+=(tx-px)*Math.min(1,dt*10);
  sp-=dt;if(sp<=0){sp=Math.max(.18,.7-alive*.01);rocks.push({x:300,y:230,vx:K.rnd(-240,240),vy:K.rnd(-520,-300),r:K.ri(14,26)});if(Math.random()<.25)gems.push({x:K.ri(40,560),y:-20});}
  rocks.forEach(r=>{r.vy+=600*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;if(r.x<r.r||r.x>600-r.r)r.vx*=-1;});gems.forEach(g=>g.y+=150*dt);score=Math.floor(alive)+(score%1000-Math.floor(score%1000))+(state==='play'?0:0);
  for(const r of rocks)if(r.y>650&&Math.hypot(r.x-px,r.y-735)<r.r+22){over();return;}
  rocks=rocks.filter(r=>{if(r.y>760){K.burst(r.x,760,6,['#ff7b00','#ffba08'],120,.4,4);return false;}return true;});gems=gems.filter(g=>{if(Math.hypot(g.x-px,g.y-735)<36){alive+=5;K.sfx('coin');return false;}return g.y<800;});}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(10,.4);const s=Math.floor(alive);const r=K.best('volcan-de-lava',s);setTimeout(()=>K.menu({big:'🌋',title:s+' puntos',text:'Un punto por segundo y cinco por gema. Las rocas rebotan en los bordes: mira bien hacia dónde caen. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffb703');g.addColorStop(1,'#fb8500');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#6d4c41';ctx.beginPath();ctx.moveTo(120,520);ctx.lineTo(250,230);ctx.lineTo(350,230);ctx.lineTo(480,520);ctx.fill();ctx.fillStyle='#ff5400';ctx.beginPath();ctx.ellipse(300,232,52,14,0,0,7);ctx.fill();ctx.fillRect(285,232,30,120+Math.sin(t*3)*10);ctx.fillStyle='#8d6e63';ctx.fillRect(-20,760,640,120);if(!rocks)return;
  gems.forEach(g=>K.text(ctx,'💎',g.x,g.y,30,'#000'));rocks.forEach(r=>{ctx.fillStyle='#d00000';ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,7);ctx.fill();ctx.fillStyle='#ffba08';ctx.beginPath();ctx.arc(r.x-r.r/3,r.y-r.r/3,r.r/3,0,7);ctx.fill();});
  ctx.fillStyle='#4361ee';K.rr(ctx,px-22,710,44,50,20);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(px,700,18,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(px-6,698,3,0,7);ctx.arc(px+6,698,3,0,7);ctx.fill();
  K.text(ctx,Math.floor(alive)+' pts',300,50,32,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🌋',title:'Volcán de Lava',text:'¡El volcán ha despertado! Arrastra (o usa las flechas) para moverte y esquivar las rocas de lava que caen. Cada segundo vale un punto y cada gema, cinco.',onPlay:reset,hint:'Arrastra para esquivar'});
window.__g={get state(){return state;},get alive(){return alive;}};
})();
