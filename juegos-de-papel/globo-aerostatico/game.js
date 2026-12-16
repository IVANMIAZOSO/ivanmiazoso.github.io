// Globo Aerostático — calienta el aire para subir, déjalo enfriar para bajar; esquiva y recoge estrellas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let b,obs,stars,clouds,state='menu',t=0,dist,score,heat,fuel,spd,spawn,sp2;
function reset(){b={y:270,vy:0};obs=[];stars=[];clouds=Array.from({length:8},(_,i)=>({x:i*140,y:K.rnd(30,300),s:K.rnd(.6,1.4)}));dist=0;score=0;heat=false;fuel=100;spd=160;spawn=1;sp2=0.6;state='play';}
const hot=v=>{heat=v;};cv.addEventListener('pointerdown',e=>{e.preventDefault();hot(true);});window.addEventListener('pointerup',()=>hot(false));
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){hot(true);e.preventDefault();}});window.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp')hot(false);});
function over(){state='over';K.sfx('lose');K.shake(10);K.burst(260,b.y,40,['#ff595e','#ffca3a','#fff'],260,1,5);const r=K.best('globo',Math.floor(score));setTimeout(()=>K.menu({big:'🎈',title:'¡Aterrizaje forzoso!',text:'Puntos: '+Math.floor(score)+'. '+(r.record?'¡Nuevo récord!':'Récord: '+r.best),btn:'↻ Volar otra vez',onPlay:reset}),1000);}
function update(dt){spd=160+dist/60;dist+=spd*dt;score+=dt*10;const burn=heat&&fuel>0;if(burn){fuel=Math.max(0,fuel-dt*9);b.vy-=380*dt;if(Math.random()<.5)K.burst(260,b.y+48,1,['#ffca3a','#ff924c'],60,.3,4);if(Math.random()<.08)K.noise(.08,.03,900);}else b.vy+=230*dt;b.vy=K.clamp(b.vy*(1-0.9*dt),-220,220);b.y+=b.vy*dt;
  if(b.y<50){b.y=50;b.vy=0;}if(b.y>470)return over();
  spawn-=dt;if(spawn<=0){spawn=K.rnd(0.9,1.6)*200/spd*1.6;const k=K.ri(0,2);if(k===0)obs.push({k:'ave',x:1000,y:K.rnd(60,420),ph:Math.random()*6});else if(k===1)obs.push({k:'torre',x:1000,h:K.rnd(80,230)});else obs.push({k:'avion',x:1000,y:K.rnd(60,300)});}
  sp2-=dt;if(sp2<=0){sp2=K.rnd(0.8,1.6);if(Math.random()<.35)stars.push({x:1000,y:K.rnd(70,400),k:'gas'});else stars.push({x:1000,y:K.rnd(70,420),k:'star'});}
  obs.forEach(o=>{o.x-=(o.k==='avion'?spd*1.8:o.k==='ave'?spd*1.15:spd)*dt;if(o.k==='ave')o.y+=Math.sin(t*3+o.ph)*40*dt;});obs=obs.filter(o=>o.x>-120);
  stars.forEach(s=>s.x-=spd*dt);stars=stars.filter(s=>{if(Math.hypot(s.x-260,s.y-(b.y-10))<44){if(s.k==='gas'){fuel=Math.min(100,fuel+35);K.tone(500,.1,'sine',.1);}else{score+=25;K.sfx('coin');}K.burst(s.x,s.y,12,['#ffca3a','#8ac926'],160,.5,4);return false;}return s.x>-30;});
  clouds.forEach(c=>{c.x-=spd*0.3*c.s*dt;if(c.x<-160){c.x=1000;c.y=K.rnd(30,300);}});
  for(const o of obs){if(o.k==='torre'){if(Math.abs(o.x-260)<48&&b.y+50>540-50-o.h)return over();}else{const w=o.k==='avion'?50:18;if(Math.abs(o.x-260)<w+26&&Math.abs(o.y-(b.y-10))<40)return over();}}}
function draw(dt){K.base();K.applyShake(ctx,dt||0.016);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#a2d2ff');g.addColorStop(1,'#ffc8dd');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);
  if(clouds)clouds.forEach(c=>{ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(c.x,c.y,30*c.s,0,7);ctx.arc(c.x+30*c.s,c.y-12*c.s,36*c.s,0,7);ctx.arc(c.x+65*c.s,c.y,28*c.s,0,7);ctx.fill();});
  const off=(dist||0)*0.5%240;for(let i=-1;i<6;i++){ctx.fillStyle='#b5e48c';ctx.beginPath();ctx.ellipse(i*240-off+120,520,160,60,0,0,7);ctx.fill();}ctx.fillStyle='#76c893';ctx.fillRect(0,490,960,50);
  if(!b)return;obs.forEach(o=>{if(o.k==='torre'){const y=490-o.h;ctx.fillStyle='#6d6875';ctx.fillRect(o.x-14,y,28,o.h);ctx.fillStyle='#e63946';ctx.fillRect(o.x-18,y-8,36,10);ctx.fillStyle='#ffca3a';ctx.beginPath();ctx.arc(o.x,y-14,5+Math.sin(t*8)*2,0,7);ctx.fill();}
    else if(o.k==='ave'){ctx.strokeStyle='#3d3d3d';ctx.lineWidth=4;const f=Math.sin(t*12+o.ph)*10;ctx.beginPath();ctx.moveTo(o.x-18,o.y-f);ctx.quadraticCurveTo(o.x-8,o.y-6,o.x,o.y);ctx.quadraticCurveTo(o.x+8,o.y-6,o.x+18,o.y-f);ctx.stroke();}
    else{ctx.fillStyle='#fff';K.rr(ctx,o.x-50,o.y-10,100,22,11);ctx.fill();ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(o.x+30,o.y-8);ctx.lineTo(o.x+50,o.y-28);ctx.lineTo(o.x+50,o.y-6);ctx.fill();ctx.fillStyle='#118ab2';for(let k=0;k<5;k++)ctx.fillRect(o.x-34+k*12,o.y-4,6,6);}});
  stars.forEach(s=>K.text(ctx,s.k==='gas'?'⛽':'⭐',s.x,s.y+Math.sin(t*4+s.x)*4,30,'#000'));
  const x=260,y=b.y;ctx.strokeStyle='#6d4c41';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-22,y+14);ctx.lineTo(x-12,y+40);ctx.moveTo(x+22,y+14);ctx.lineTo(x+12,y+40);ctx.stroke();ctx.fillStyle='#a47148';ctx.fillRect(x-14,y+38,28,20);
  const cols=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'];for(let i=0;i<5;i++){ctx.fillStyle=cols[i];ctx.beginPath();ctx.ellipse(x,y-12,36-i*7.5,44,0,0,7);ctx.fill();}ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-12,36,44,0,0,7);ctx.stroke();
  if(heat&&fuel>0){ctx.fillStyle='#ff924c';ctx.beginPath();ctx.moveTo(x-6,y+38);ctx.lineTo(x,y+18-Math.random()*8);ctx.lineTo(x+6,y+38);ctx.fill();}
  K.text(ctx,'Puntos '+Math.floor(score),110,34,24,'#3d3d3d');ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,720,22,200,22,11);ctx.fill();ctx.fillStyle=fuel>25?'#8ac926':'#ff595e';K.rr(ctx,720,22,2*fuel,22,11);ctx.fill();K.text(ctx,'⛽ gas',680,34,18,'#3d3d3d');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🎈',title:'Globo Aerostático',text:'Mantén pulsado para encender el quemador y subir; suelta para bajar. Esquiva pájaros, aviones y torres, recoge estrellas ⭐ y bombonas ⛽ antes de quedarte sin gas.',onPlay:reset,hint:'Mantén pulsado · Espacio'});
window.__g={get state(){return state;},get b(){return b;},get score(){return score;},hot};
})();
