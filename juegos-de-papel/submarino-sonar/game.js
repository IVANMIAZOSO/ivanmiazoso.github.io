// Submarino Sonar — en la oscuridad, lanza pulsos de sonar para ver minas y rocas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,sub,obj,pings,dist,score,energy,cool;
function reset(){sub={x:180,y:270,vy:0};obj=[];pings=[];dist=0;score=0;energy=100;cool=0;state='play';}
function ping(){if(state!=='play'||cool>0||energy<12)return;energy-=12;cool=0.5;pings.push({x:sub.x,y:sub.y,r:0});K.tone(1200,0.25,'sine',0.12);setTimeout(()=>K.tone(900,0.3,'sine',0.06),200);}
let up=false;cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.x>760&&p.y>420)return ping();up=true;});window.addEventListener('pointerup',()=>up=false);
window.addEventListener('keydown',e=>{if(e.code==='ArrowUp'||e.code==='KeyW')up=true;if(e.code==='Space'){e.preventDefault();ping();}});window.addEventListener('keyup',e=>{if(e.code==='ArrowUp'||e.code==='KeyW')up=false;});
function over(){state='over';K.sfx('lose');K.shake(12,0.5);K.burst(sub.x,sub.y,50,['#ffbe0b','#ff595e','#fff'],300,1,6);const r=K.best('sonar',Math.floor(score));setTimeout(()=>K.menu({big:'🛥️',title:'¡Choque en las profundidades!',text:'Has recorrido '+Math.floor(dist/10)+' m · '+Math.floor(score)+' puntos. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Sumergirse otra vez',onPlay:reset}),1000);}
function update(dt){const sp=120+dist/80;dist+=sp*dt;score+=dt*5;cool-=dt;energy=Math.min(100,energy+dt*6);sub.vy+=(up?-380:240)*dt;sub.vy*=1-2*dt;sub.y+=sub.vy*dt;if(sub.y<40||sub.y>500)return over();
  if(Math.random()<dt*(1.1+dist/4000)){const k=Math.random();obj.push(k<0.6?{k:'mina',x:1000,y:K.rnd(60,480),r:18,seen:0}:k<0.85?{k:'roca',x:1050,y:Math.random()<.5?40:500,r:K.rnd(50,90),seen:0}:{k:'perla',x:1000,y:K.rnd(70,470),r:14,seen:0});}
  obj.forEach(o=>{o.x-=sp*dt;o.seen=Math.max(0,o.seen-dt*0.5);if(o.k==='mina')o.y+=Math.sin(t*2+o.x*0.01)*10*dt;});obj=obj.filter(o=>o.x>-120);
  pings.forEach(p=>{p.r+=520*dt;obj.forEach(o=>{if(Math.abs(Math.hypot(o.x-p.x,o.y-p.y)-p.r)<30)o.seen=1;});p.x-=sp*dt;});pings=pings.filter(p=>p.r<900);
  for(const o of obj){const d=Math.hypot(o.x-sub.x,o.y-sub.y);if(o.k==='perla'){if(d<o.r+24){o.x=-999;score+=30;energy=Math.min(100,energy+25);K.sfx('coin');}}else if(d<o.r+18)return over();}}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#03111f';ctx.fillRect(-20,-20,1000,580);if(!sub)return;
  pings.forEach(p=>{ctx.strokeStyle='rgba(46,196,182,'+Math.max(0,1-p.r/900)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.stroke();});
  const g=ctx.createRadialGradient(sub.x+40,sub.y,10,sub.x+40,sub.y,130);g.addColorStop(0,'rgba(120,200,255,.25)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(sub.x-100,sub.y-140,300,280);
  obj.forEach(o=>{const near=Math.hypot(o.x-sub.x,o.y-sub.y)<130?0.6:0;const a=Math.max(o.seen,near);if(a<=0.02)return;ctx.globalAlpha=a;if(o.k==='mina'){ctx.fillStyle='#ff595e';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,7);ctx.fill();ctx.strokeStyle='#ff595e';ctx.lineWidth=3;for(let i=0;i<8;i++){const an=i*Math.PI/4;ctx.beginPath();ctx.moveTo(o.x+Math.cos(an)*o.r,o.y+Math.sin(an)*o.r);ctx.lineTo(o.x+Math.cos(an)*(o.r+9),o.y+Math.sin(an)*(o.r+9));ctx.stroke();}}
    else if(o.k==='roca'){ctx.fillStyle='#5c677d';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,7);ctx.fill();}else{ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,7);ctx.fill();}ctx.globalAlpha=1;});
  ctx.fillStyle='#ffbe0b';ctx.beginPath();ctx.ellipse(sub.x,sub.y,40,17,0,0,7);ctx.fill();ctx.fillRect(sub.x-8,sub.y-30,18,16);ctx.fillStyle='#4cc9f0';[-14,2,18].forEach(dx=>{ctx.beginPath();ctx.arc(sub.x+dx,sub.y,5,0,7);ctx.fill();});ctx.fillStyle='#ff7a6b';ctx.fillRect(sub.x-48,sub.y-10,8,20);
  K.text(ctx,Math.floor(dist/10)+' m · '+Math.floor(score)+' pts',150,30,22,'#c9f0e4');ctx.fillStyle='rgba(255,255,255,.15)';K.rr(ctx,330,20,300,18,9);ctx.fill();ctx.fillStyle='#2ec4b6';K.rr(ctx,330,20,3*energy,18,9);ctx.fill();K.text(ctx,'sonar',680,29,16,'#c9f0e4');
  ctx.fillStyle=energy>=12?'rgba(46,196,182,.5)':'rgba(255,255,255,.1)';K.rr(ctx,770,430,170,90,24);ctx.fill();K.text(ctx,'📡 SONAR',855,475,24,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,0);draw(dt);K.drawParts(ctx);});
K.menu({big:'🛥️',title:'Submarino Sonar',text:'Las profundidades están a oscuras. Mantén pulsado para subir y suelta para bajar. Lanza un pulso de sonar para ver las minas y rocas que tienes delante (gasta energía). Las perlas recargan el sonar.',onPlay:reset,hint:'Mantén para subir · botón SONAR o Espacio'});
window.__g={get state(){return state;},get sub(){return sub;},get score(){return score;},ping};
})();
