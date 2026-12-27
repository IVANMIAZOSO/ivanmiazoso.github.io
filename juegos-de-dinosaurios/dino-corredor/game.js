// Dino Corredor — el dinosaurio de plastilina corre por el desierto: salta cactus y agáchate ante los pterodáctilos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const GY=420;
let state='menu',t=0,d,obs,sp,score,next,duck;
function reset(){d={y:GY,vy:0};obs=[];sp=380;score=0;next=1;duck=false;state='play';}
function jump(){if(state!=='play'||!K.playing)return;if(d.y>=GY){d.vy=-760;K.tone(600,.06,'square',.06);}}
let sy=null;cv.addEventListener('pointerdown',e=>{e.preventDefault();sy=K.pos(e).y;if(sy<GY-40||!true)jump();else{duck=true;}});window.addEventListener('pointerup',()=>{duck=false;});
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();jump();}if(e.code==='ArrowDown')duck=true;});window.addEventListener('keyup',e=>{if(e.code==='ArrowDown')duck=false;});
function update(dt){sp+=dt*8;score+=dt*sp/40;d.vy+=2100*dt*(duck&&d.y<GY?2:1);d.y+=d.vy*dt;if(d.y>GY){d.y=GY;d.vy=0;}next-=dt;if(next<=0){next=K.rnd(.8,1.6)*380/sp*1.6;obs.push(score>150&&Math.random()<.3?{x:1000,k:'p',y:GY-K.ri(0,1)*45-62,w:50,h:30}:{x:1000,k:'c',y:GY,w:K.ri(1,3)*22,h:K.ri(40,70)});}
  obs.forEach(o=>o.x-=sp*dt);obs=obs.filter(o=>o.x>-80);const dh=duck&&d.y>=GY?40:70,dw=duck&&d.y>=GY?70:46;
  for(const o of obs){const ox=o.x,oy=o.k==='c'?o.y-o.h:o.y;if(150<ox+o.w&&150+dw>ox&&d.y-dh<oy+o.h&&d.y>oy){state='over';K.sfx('lose');const r=K.best('dino-corredor',Math.floor(score));setTimeout(()=>K.menu({big:'🦕',title:Math.floor(score)+' puntos',text:'Toca la parte de arriba para saltar y mantén pulsada la de abajo para agacharte (o usa ↑ y ↓). '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Correr otra vez',onPlay:reset}),500);return;}}
  if(Math.floor(score)%100===0&&Math.floor(score)>0&&Math.floor(score-dt*sp/40)%100!==0)K.sfx('coin');}
function draw(){K.base();ctx.fillStyle='#ffe8d6';ctx.fillRect(0,0,960,540);ctx.fillStyle='#ffb4a2';ctx.beginPath();ctx.arc(780,120,60,0,7);ctx.fill();ctx.fillStyle='#ddbea9';ctx.fillRect(0,GY,960,120);for(let i=0;i<20;i++){ctx.fillStyle='#cb997e';ctx.fillRect(((i*97-t*(sp||380))%1000+1000)%1000-20,GY+20+(i*13)%60,14,5);}if(!d)return;
  obs.forEach(o=>{if(o.k==='c'){ctx.fillStyle='#52b788';for(let i=0;i<o.w/22;i++){K.rr(ctx,o.x+i*22,o.y-o.h,18,o.h,9);ctx.fill();}}else{ctx.fillStyle='#9d4edd';ctx.beginPath();ctx.ellipse(o.x+25,o.y+15,22,10,0,0,7);ctx.fill();const f=Math.sin(t*14)*14;ctx.beginPath();ctx.moveTo(o.x+10,o.y+12);ctx.lineTo(o.x+30,o.y-f);ctx.lineTo(o.x+40,o.y+12);ctx.fill();}});
  const dk=duck&&d.y>=GY;ctx.fillStyle='#7bd389';if(dk){K.rr(ctx,150,d.y-40,70,40,18);ctx.fill();ctx.beginPath();ctx.arc(220,d.y-26,18,0,7);ctx.fill();}else{K.rr(ctx,150,d.y-60,46,60,18);ctx.fill();ctx.beginPath();ctx.arc(196,d.y-62,22,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(150,d.y-30);ctx.lineTo(120,d.y-10);ctx.lineTo(150,d.y-14);ctx.fill();}ctx.fillStyle='#111';ctx.beginPath();ctx.arc(dk?226:204,dk?d.y-30:d.y-68,4,0,7);ctx.fill();ctx.fillStyle='#52b788';const l=d.y<GY?0:Math.sin(t*20)*6;ctx.fillRect(158,d.y-4,10,6+l);ctx.fillRect(180,d.y-4,10,6-l);
  K.text(ctx,Math.floor(score)+'',880,40,30,'#3a2e39');ctx.fillStyle='rgba(0,0,0,.05)';ctx.fillRect(0,GY,960,2);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));draw();});
K.menu({big:'🦕',title:'Dino Corredor',text:'El dinosaurio corre cada vez más rápido. Toca la parte de arriba de la pantalla (o ↑/espacio) para saltar los cactus, y mantén pulsada la parte de abajo (o ↓) para agacharte cuando vengan pterodáctilos.',onPlay:reset,hint:'Arriba salta · abajo agáchate'});
window.__g={get state(){return state;},get score(){return score;},jump};
})();
