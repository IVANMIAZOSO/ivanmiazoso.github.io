// Tejado Runner — parkour sin fin por los tejados. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
var P,roofs,obs,coins,dist,cam,speed,state='menu',t=0,coinsGot,jumps,slideT,ai=false,city=[[],[]],lastX;
for(var l=0;l<2;l++) for(var i=0;i<30;i++) city[l].push({w:40+Math.random()*80,h:80+Math.random()*(l?260:180),win:Math.random()});
function reset(){ P={x:200,y:300,vy:0,on:true,w:30,h:56,run:0,dead:false}; roofs=[{x:-100,w:900,y:380,c:0}]; obs=[]; coins=[]; dist=0; cam=0; speed=330; coinsGot=0; jumps=0; slideT=0; lastX=800; state='play'; while(lastX<cam+2200) gen(); }
function gen(){ var gap=K.rnd(70,90+Math.min(speed-330,200)*0.6),w=K.rnd(320,700),y=K.clamp(roofs[roofs.length-1].y+K.rnd(-70,70),260,440),x=lastX+gap; roofs.push({x:x,w:w,y:y,c:Math.floor(Math.random()*4)});
  var n=Math.floor(w/260); for(var i=0;i<n;i++){ var ox=x+120+i*240+K.rnd(0,60); if(ox>x+w-80) break; var r=Math.random(); if(r<0.4) obs.push({k:'box',x:ox,y:y,w:44,h:40}); else if(r<0.65) obs.push({k:'bar',x:ox,y:y-110,w:90,h:24}); else if(r<0.8&&dist>600) obs.push({k:'drone',x:ox,y:y-70,w:40,h:24,ph:Math.random()*6}); else for(var c=0;c<5;c++) coins.push({x:ox+c*34,y:y-50-Math.sin(c/4*Math.PI)*40}); }
  for(var g=0;g<4;g++) coins.push({x:x-gap+gap*(g+1)/5,y:y-90-Math.sin((g+1)/5*Math.PI)*50}); lastX=x+w; }
function jump(){ if(state!=='play') return; if(P.on){ P.vy=-640; P.on=false; jumps=1; slideT=0; K.sfx('jump'); } else if(jumps<2){ P.vy=-560; jumps=2; K.tone(500,0.1,'square',0.1,900); K.burst(P.x,P.y,10,'#22e4ff',160,0.4,5); } }
function slide(){ if(state!=='play') return; if(P.on){ slideT=0.7; K.noise(0.12,0.1,900,null,'lowpass'); } else P.vy=Math.max(P.vy,700); }
K.on('Space',function(){ ai=false; jump(); }); K.on('ArrowUp',function(){ ai=false; jump(); }); K.on('KeyW',function(){ ai=false; jump(); }); K.on('ArrowDown',function(){ ai=false; slide(); }); K.on('KeyS',function(){ ai=false; slide(); });
K.swipe(document.getElementById('stage'),function(d){ ai=false; if(d==='up') jump(); if(d==='down') slide(); });
K.pad([{l:'⬇',k:'ArrowDown'},{l:'⬆',k:'ArrowUp',pos:'r'}]);
function roofAt(x){ for(var i=0;i<roofs.length;i++){ var r=roofs[i]; if(x>=r.x&&x<=r.x+r.w) return r; } return null; }
function die(why){ if(state!=='play') return; state='dead'; K.sfx('boom'); K.shake(14,0.5); K.burst(P.x,P.y-20,40,'#ff3d6e',300,0.9,6); var sc=Math.floor(dist/10)+coinsGot*5,b=K.best('tr',sc);
  setTimeout(function(){ K.menu({big:'🏙️',title:why,text:'Distancia: <b>'+Math.floor(dist/10)+' m</b> · Monedas: '+coinsGot+' · Puntos: <b>'+sc+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Correr otra vez',onPlay:reset}); },900); }
function step(dt){ if(state!=='play') { if(state==='dead'){ P.vy+=1800*dt; P.y+=P.vy*dt; } return; }
  speed=Math.min(720,330+dist/45); var dx=speed*dt; dist+=dx; cam+=dx; P.x+=dx; P.run+=dt*speed/30; if(slideT>0) slideT-=dt;
  if(ai){ var ah=P.x+speed*0.32; var r0=roofAt(P.x+40),ra=roofAt(ah); var ob=obs.find(function(o){ return o.x>P.x&&o.x<P.x+speed*0.3; }); if(P.on&&(!ra||(ob&&(ob.k==='box'||ob.k==='drone'))||(ra&&ra.y<P.y-30))) jump(); if(!P.on&&jumps===1&&P.vy>0&&!roofAt(P.x+120)) jump(); if(ob&&ob.k==='bar'&&P.on&&ob.x-P.x<speed*0.2) slide(); }
  P.vy+=1800*dt; var ny=P.y+P.vy*dt, r=roofAt(P.x); if(r&&P.vy>=0&&P.y<=r.y+2&&ny>=r.y){ ny=r.y; P.vy=0; if(!P.on){ K.tone(140,0.05,'square',0.08); } P.on=true; jumps=0; } else if(!r||ny<r.y-1) P.on=false;
  if(r&&P.y>r.y+8&&P.x>r.x&&P.x<r.x+20){ die('¡Contra la pared!'); } P.y=ny;
  if(P.on){ var r2=roofAt(P.x+P.w/2); if(r2&&r2!==r&&r2.y<P.y-6) die('¡Contra la pared!'); }
  if(P.y>620) die('¡Caída al vacío!');
  var ph=slideT>0?26:P.h, top=P.y-ph; obs.forEach(function(o){ var oy=o.k==='drone'?o.y+Math.sin(t*4+o.ph)*14:o.y-(o.k==='box'?o.h:0), ox=o.x; if(P.x+12>ox&&P.x-12<ox+o.w&&P.y>oy&&top<oy+(o.k==='box'?o.h:o.h)) die(o.k==='drone'?'¡Un dron!':o.k==='bar'?'¡Agáchate a tiempo!':'¡Tropiezo!'); });
  coins.forEach(function(c){ if(!c.g&&Math.abs(c.x-P.x)<26&&Math.abs(c.y-(P.y-28))<34){ c.g=1; coinsGot++; K.tone(1320,0.06,'square',0.06); K.burst(c.x,c.y,6,'#ffd23f',140,0.4,4); } });
  roofs=roofs.filter(function(r){ return r.x+r.w>cam-300; }); obs=obs.filter(function(o){ return o.x>cam-300; }); coins=coins.filter(function(c){ return c.x>cam-300&&!c.g; }); while(lastX<cam+2200) gen(); }
var RC=[['#2a1f5c','#ff3d9a'],['#1f3a5c','#22e4ff'],['#3a1f4c','#ffd23f'],['#1f4c3a','#3dff8b']];
function runner(){ var x=P.x-cam+200-200,y=P.y; x=P.x-cam; ctx.save(); ctx.translate(x,y); var sl=slideT>0&&state==='play'; ctx.fillStyle='#ff3d6e'; ctx.shadowColor='#ff3d6e'; ctx.shadowBlur=14;
  if(sl){ K.rr(ctx,-24,-26,48,22,10); ctx.fill(); ctx.fillStyle='#ffd8b0'; ctx.beginPath(); ctx.arc(20,-20,10,0,7); ctx.fill(); }
  else { var a=Math.sin(P.run)*(P.on?0.9:0.3); ctx.strokeStyle='#14052b'; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,-22); ctx.lineTo(Math.sin(a)*16,-2); ctx.moveTo(0,-22); ctx.lineTo(-Math.sin(a)*16,-2); ctx.stroke();
    K.rr(ctx,-12,-50,24,32,9); ctx.fill(); ctx.shadowBlur=0; ctx.strokeStyle='#ffd8b0'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(0,-44); ctx.lineTo(-Math.sin(a)*18,-28); ctx.moveTo(0,-44); ctx.lineTo(Math.sin(a)*18,-28); ctx.stroke();
    ctx.fillStyle='#ffd8b0'; ctx.beginPath(); ctx.arc(2,-60,11,0,7); ctx.fill(); ctx.fillStyle='#22e4ff'; ctx.fillRect(-10,-68,24,6); ctx.fillStyle='#14052b'; ctx.fillRect(6,-62,3,3); ctx.fillStyle='#22e4ff'; ctx.beginPath(); ctx.moveTo(-10,-66); ctx.lineTo(-22-Math.sin(t*20)*3,-62); ctx.lineTo(-10,-62); ctx.fill(); }
  ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,540); g.addColorStop(0,'#0b0530'); g.addColorStop(0.55,'#4a1268'); g.addColorStop(1,'#ff5e7a'); ctx.fillStyle=g; ctx.fillRect(0,0,960,540);
  ctx.fillStyle='#ffd8a8'; ctx.beginPath(); ctx.arc(760,140,70,0,7); ctx.fill(); ctx.fillStyle='rgba(255,94,122,.4)'; for(var s=0;s<5;s++) ctx.fillRect(690,130+s*14,140,5);
  var c0=cam||t*60; [0,1].forEach(function(l){ var par=l?0.35:0.15,x=-(c0*par)%2400; ctx.fillStyle=l?'#2b0f4a':'#1c0a3a'; var xx=x; for(var i=0;xx<960;i=(i+1)%30){ var b=city[l][i]; ctx.fillRect(xx,540-b.h-(l?40:110),b.w,b.h+200); if(l){ ctx.fillStyle='rgba(255,210,63,.35)'; for(var wy=0;wy<b.h-20;wy+=22) for(var wx=6;wx<b.w-10;wx+=16) if(((wx+wy+i*7)%5)<2) ctx.fillRect(xx+wx,540-b.h-40+wy+10,7,10); ctx.fillStyle='#2b0f4a'; } xx+=b.w+6; } });
  ctx.save(); K.applyShake(ctx,dt); ctx.translate(-cam,0);
  if(roofs) roofs.forEach(function(r){ var c=RC[r.c]; var gg=ctx.createLinearGradient(0,r.y,0,560); gg.addColorStop(0,c[0]); gg.addColorStop(1,'#08031a'); ctx.fillStyle=gg; ctx.fillRect(r.x,r.y,r.w,600); ctx.fillStyle=c[1]; ctx.shadowColor=c[1]; ctx.shadowBlur=12; ctx.fillRect(r.x,r.y,r.w,5); ctx.shadowBlur=0;
    ctx.fillStyle='rgba(255,255,255,.06)'; for(var wx=r.x+20;wx<r.x+r.w-30;wx+=50) for(var wy=r.y+30;wy<540;wy+=46) ctx.fillRect(wx,wy,26,26); ctx.fillStyle=c[1]; ctx.globalAlpha=0.5; ctx.fillRect(r.x+r.w*0.3,r.y-26,4,26); ctx.beginPath(); ctx.arc(r.x+r.w*0.3+2,r.y-28,5,0,7); ctx.fill(); ctx.globalAlpha=1; });
  if(obs) obs.forEach(function(o){ if(o.k==='box'){ ctx.fillStyle='#8a93b8'; K.rr(ctx,o.x,o.y-o.h,o.w,o.h,6); ctx.fill(); ctx.fillStyle='#5b6390'; for(var i=0;i<3;i++) ctx.fillRect(o.x+6,o.y-o.h+8+i*10,o.w-12,4); }
    else if(o.k==='bar'){ ctx.fillStyle='#ffd23f'; ctx.fillRect(o.x,o.y,o.w,o.h); ctx.fillStyle='#14052b'; for(var j=0;j<6;j++) ctx.fillRect(o.x+j*16,o.y,8,o.h); ctx.fillStyle='#8a93b8'; ctx.fillRect(o.x+4,o.y+o.h,6,200); ctx.fillRect(o.x+o.w-10,o.y+o.h,6,200); }
    else { var oy=o.y+Math.sin(t*4+o.ph)*14; ctx.fillStyle='#ff3d6e'; ctx.shadowColor='#ff3d6e'; ctx.shadowBlur=14; K.rr(ctx,o.x,oy,o.w,o.h,8); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(o.x+20,oy+12,5,0,7); ctx.fill(); ctx.fillStyle='#ccd'; ctx.fillRect(o.x-6+Math.sin(t*50)*4,oy-4,20,3); ctx.fillRect(o.x+26-Math.sin(t*50)*4,oy-4,20,3); } });
  if(coins) coins.forEach(function(c){ var w=Math.abs(Math.cos(t*5+c.x))*9+2; ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.ellipse(c.x,c.y,w,11,0,0,7); ctx.fill(); });
  ctx.translate(cam,0); if(P) runner(); ctx.translate(-cam,0); K.drawParts(ctx); ctx.restore();
  if(P){ ctx.fillStyle='rgba(0,0,0,.35)'; K.rr(ctx,12,12,320,40,14); ctx.fill(); K.text(ctx,'📏 '+Math.floor(dist/10)+' m   🪙 '+coinsGot+'   ⚡ '+Math.round(speed/33)+'',172,33,20,'#fff'); } }
K.loop(function(dt){ t+=dt; if(K.playing||ai) step(dt); K.stepParts(dt,500); draw(dt); });
reset(); state='menu';
K.menu({big:'🏃',title:'Tejado Runner',text:'Corre por los tejados de la ciudad: salta los huecos (doble salto en el aire), agáchate bajo las barras y esquiva los drones. Cada vez más rápido.',onPlay:reset,hint:'Espacio/↑ saltar · ↓ deslizarse · en el móvil desliza o usa los botones'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get dist(){return dist;},get state(){return state;},jump:jump,slide:slide};
})();
