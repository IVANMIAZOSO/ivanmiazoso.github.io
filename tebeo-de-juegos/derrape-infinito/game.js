// Derrape Infinito — mantén pulsado para girar y derrapa por una carretera sin fin. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const RW=110;let pts,car,cam,hold=false,state='menu',t=0,score,marks,gems,dead=0,dirSign=1,best=K.load('best-derrape',0);
function extend(){let l=pts[pts.length-1],a=l.a;while(pts.length<l.i+0||pts[pts.length-1].y>cam.y-900){l=pts[pts.length-1];if(!l.turnLeft){l.turnLeft=K.ri(25,60);l.turnRate=(Math.random()<0.5?-1:1)*K.rnd(0.015,0.045);if(Math.abs(l.a)>1.1)l.turnRate=-Math.sign(l.a)*Math.abs(l.turnRate);}
    const na=K.clamp(l.a+l.turnRate,-1.4,1.4);const p={x:l.x+Math.sin(na)*14,y:l.y-Math.cos(na)*14,a:na,turnLeft:l.turnLeft-1,turnRate:l.turnRate};if(p.turnLeft<=0)p.turnLeft=0;pts.push(p);if(Math.random()<0.04)gems.push({x:p.x+K.rnd(-30,30),y:p.y,g:false});}
  while(pts.length>400&&pts[0].y>cam.y+1200)pts.shift();}
function reset(){pts=[];for(let i=0;i<30;i++)pts.push({x:300,y:700-i*14,a:0,turnLeft:0,turnRate:0});pts[pts.length-1].turnLeft=10;car={x:300,y:650,h:0,vh:0,sp:260};cam={x:300,y:650};score=0;marks=[];gems=[];dead=0;extend();state='play';}
function nearestDist(x,y){let bd=1e9;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(Math.abs(a.y-y)>200)continue;const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;let u=((x-a.x)*dx+(y-a.y)*dy)/l;u=K.clamp(u,0,1);const d=Math.hypot(a.x+dx*u-x,a.y+dy*u-y);if(d<bd)bd=d;}return bd;}
function update(dt){if(dead>0){dead-=dt;if(dead<=0){state='over';const r=K.best('derrape',score);best=Math.max(best,score);K.menu({big:'🏎️',title:'¡Te has salido!',text:'Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Otra vez',onPlay:reset});}return;}
  const turn=(hold||K.down('Space','ArrowRight','ArrowLeft'))?1:0;const tgt=turn?(K.down('ArrowLeft')?-1:K.down('ArrowRight')?1:dirSign)*3.2:0;car.vh+=(tgt-car.vh)*Math.min(1,dt*6);car.h+=car.vh*dt;
  car.sp=Math.min(520,car.sp+dt*8);const mv=car.h;car.x+=Math.sin(mv)*car.sp*dt;car.y-=Math.cos(mv)*car.sp*dt;
  if(!turn){const ahead=pts.find(p=>p.y<car.y-60);if(ahead){const want=Math.atan2(ahead.x-car.x,car.y-ahead.y);dirSign=want>car.h?1:-1;}}
  if(Math.abs(car.vh)>1.5&&Math.random()<0.8){marks.push({x:car.x,y:car.y,h:car.h,l:2});}marks.forEach(m=>m.l-=dt);marks=marks.filter(m=>m.l>0);
  cam.x+=(car.x-cam.x)*Math.min(1,dt*4);cam.y+=(car.y-180-cam.y)*Math.min(1,dt*4);extend();score=Math.max(score,Math.floor((650-car.y)/10));
  gems.forEach(g=>{if(!g.g&&Math.hypot(g.x-car.x,g.y-car.y)<30){g.g=true;score+=25;K.sfx('coin');K.burst(g.x,g.y,12,['#00e5ff','#fff'],180,0.5,5);}});
  if(Math.abs(car.vh)>1.5&&Math.random()<0.1)K.noise(0.08,0.03,2500);
  if(nearestDist(car.x,car.y)>RW/2+6){dead=1.2;K.sfx('boom');K.shake(12,0.4);K.burst(car.x,car.y,30,['#ff5a5f','#ffd23f','#333'],260,0.8,6);}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=K.pos(e);dirSign=p.x<300?-1:1;hold=true;});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>hold=false));
function draw(dt){K.base();ctx.fillStyle='#7ccf5a';ctx.fillRect(0,0,600,860);if(!pts)return;ctx.save();K.applyShake(ctx,dt);ctx.translate(300-cam.x,560-cam.y-180+180);
  ctx.fillStyle='rgba(60,140,50,.5)';for(let i=0;i<60;i++){const x=Math.floor(cam.x/60)*60+((i*137)%900)-450,y=Math.floor(cam.y/60)*60+((i*263)%1200)-700;ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();}
  ctx.lineCap='round';ctx.lineJoin='round';const path=()=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));};
  path();ctx.strokeStyle='#111';ctx.lineWidth=RW+10;ctx.stroke();path();ctx.strokeStyle='#ff5a5f';ctx.lineWidth=RW+6;ctx.setLineDash([20,20]);ctx.stroke();ctx.setLineDash([]);path();ctx.strokeStyle='#4a4a58';ctx.lineWidth=RW-4;ctx.stroke();path();ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.setLineDash([24,22]);ctx.stroke();ctx.setLineDash([]);
  marks.forEach(m=>{ctx.fillStyle='rgba(20,20,20,'+(m.l/2*0.5)+')';ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.h);ctx.fillRect(-12,8,6,6);ctx.fillRect(6,8,6,6);ctx.restore();});
  gems.forEach(g=>{if(g.g)return;ctx.fillStyle='#00e5ff';ctx.beginPath();ctx.moveTo(g.x,g.y-12);ctx.lineTo(g.x+9,g.y);ctx.lineTo(g.x,g.y+12);ctx.lineTo(g.x-9,g.y);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();});
  ctx.save();ctx.translate(car.x,car.y);ctx.rotate(car.h+car.vh*0.12);ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,-13,-20,30,46,8);ctx.fill();ctx.fillStyle='#ff3d3d';K.rr(ctx,-15,-24,30,48,9);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#bde7ff';K.rr(ctx,-11,-12,22,12,4);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(-3,-24,6,48);ctx.fillStyle='#111';[[-17,-16],[11,-16],[-17,8],[11,8]].forEach(([x,y])=>ctx.fillRect(x,y,6,10));ctx.restore();
  K.drawParts(ctx);ctx.restore();K.text(ctx,score+'',300,50,44,'#fff');K.text(ctx,'Récord: '+best,520,30,20,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw(dt);});
K.menu({big:'🏎️',title:'Derrape Infinito',text:'El coche acelera solo. Mantén pulsado para girar y derrapar en las curvas, y suelta para ir recto. Toca la mitad izquierda o derecha para elegir hacia dónde giras. Recoge cristales y no te salgas de la carretera.',onPlay:reset,hint:'Mantén pulsado a la izquierda o a la derecha · ← → en el teclado'});
window.__g={get state(){return state;},get car(){return car;},get score(){return score;}};
})();
