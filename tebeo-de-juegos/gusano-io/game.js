// Gusano.io — crece comiendo luces en una arena con bots. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var AR=1600,worms,food,state='menu',t=0,me,cam={x:0,y:0},aim=0,boost=false;
var CL=[['#ff3d6e','#ffd23f'],['#22e4ff','#b24bff'],['#3dff8b','#00a86b'],['#ff9a2e','#ff3d6e'],['#b24bff','#ff9ad6'],['#ffd23f','#ff9a2e'],['#00e5c0','#22e4ff']];
var NM=['Tú','Fideo','Churro','Lazo','Zigzag','Cordón','Espiral','Tirabuzón','Rulo','Ola'];
function mk(i,bot){ var a=Math.random()*7,r=Math.random()*AR*0.8,x=Math.cos(a)*r,y=Math.sin(a)*r,w={bot:bot,name:NM[i%NM.length],col:CL[i%CL.length],ang:Math.random()*7,len:30,seg:[],dead:false,think:0,score:0};
  if(bot&&me) for(var n=0;n<30&&Math.hypot(x-me.seg[0].x,y-me.seg[0].y)<600;n++){ a=Math.random()*7; r=Math.random()*AR*0.8; x=Math.cos(a)*r; y=Math.sin(a)*r; }
  for(var s=0;s<30;s++) w.seg.push({x:x,y:y}); return w; }
function addFood(x,y,v,c){ food.push({x:x,y:y,v:v||1,c:c||CL[K.ri(0,6)][0],ph:Math.random()*7}); }
function reset(){ worms=[]; food=[]; me=mk(0,false); me.seg.forEach(function(s){ s.x=0; s.y=0; }); worms.push(me); for(var i=1;i<10;i++) worms.push(mk(i,true)); for(var f=0;f<500;f++){ var a=Math.random()*7,r=Math.sqrt(Math.random())*AR; addFood(Math.cos(a)*r,Math.sin(a)*r); } state='play'; }
cv.addEventListener('pointermove',function(e){ var p=K.pos(e); aim=Math.atan2(p.y-300,p.x-480); });
cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); aim=Math.atan2(p.y-300,p.x-480); if(e.pointerType!=='touch') boost=true; });
window.addEventListener('pointerup',function(){ boost=false; });
K.pad([{l:'⚡',k:'Space',pos:'r'}]);
function rad(w){ return 9+Math.min(20,w.len/18); }
function steer(w,target,dt,speedBoost){ var d=target-w.ang; while(d>Math.PI) d-=Math.PI*2; while(d<-Math.PI) d+=Math.PI*2; w.ang+=K.clamp(d,-4*dt,4*dt); var sp=(speedBoost&&w.len>20?330:170)*dt; if(speedBoost&&w.len>20){ w.len-=dt*8; if(Math.random()<dt*10){ var tl=w.seg[w.seg.length-1]; addFood(tl.x,tl.y,1,w.col[0]); } }
  var h=w.seg[0],nh={x:h.x+Math.cos(w.ang)*sp,y:h.y+Math.sin(w.ang)*sp}; w.seg.unshift(nh); var spacing=4,need=Math.floor(w.len*1.5); while(w.seg.length>need) w.seg.pop(); }
function die(w){ if(w.dead) return; w.dead=true; for(var i=0;i<w.seg.length;i+=3) addFood(w.seg[i].x+K.rnd(-8,8),w.seg[i].y+K.rnd(-8,8),2,w.col[i%2]); if(w===me){ over(); } else setTimeout(function(){ if(state!=='play') return; var i=worms.indexOf(w); if(i>=0) worms[i]=mk(K.ri(1,9),true); },1500); }
function step(dt){ if(K.down('ArrowLeft','KeyA')) aim-=3.5*dt; if(K.down('ArrowRight','KeyD')) aim+=3.5*dt; var bst=boost||K.down('Space','ArrowUp','KeyW');
  worms.forEach(function(w){ if(w.dead) return; var h=w.seg[0]; if(w.bot){ w.think-=dt; if(w.think<=0){ w.think=K.rnd(0.2,0.6); var best=null,bd=300; food.forEach(function(f){ var d=Math.hypot(f.x-h.x,f.y-h.y); if(d<bd){ bd=d; best=f; } }); w.tgt=best?Math.atan2(best.y-h.y,best.x-h.x):w.ang+K.rnd(-1,1);
        worms.forEach(function(o){ if(o===w||o.dead) return; for(var i=0;i<o.seg.length;i+=4){ var s=o.seg[i]; if(Math.hypot(s.x-h.x-Math.cos(w.ang)*60,s.y-h.y-Math.sin(w.ang)*60)<rad(o)+30){ w.tgt=w.ang+Math.PI*0.6; break; } } });
        if(Math.hypot(h.x,h.y)>AR-150) w.tgt=Math.atan2(-h.y,-h.x); w.bz=Math.random()<0.05&&w.len>60; } steer(w,w.tgt,dt,w.bz); } else steer(w,aim,dt,bst);
    h=w.seg[0]; if(Math.hypot(h.x,h.y)>AR) die(w); });
  worms.forEach(function(w){ if(w.dead) return; var h=w.seg[0],r=rad(w); for(var i=food.length-1;i>=0;i--){ var f=food[i],d=Math.hypot(f.x-h.x,f.y-h.y); if(d<r+60){ f.x+=(h.x-f.x)*Math.min(1,dt*6); f.y+=(h.y-f.y)*Math.min(1,dt*6); } if(d<r+4){ w.len+=f.v; w.score+=f.v; food.splice(i,1); if(w===me&&Math.random()<0.5) K.tone(700+Math.random()*300,0.03,'sine',0.05); } }
    worms.forEach(function(o){ if(o===w||o.dead||w.dead) return; var ro=rad(o); for(var i=2;i<o.seg.length;i+=2){ var s=o.seg[i]; if(Math.abs(s.x-h.x)<ro+r&&Math.hypot(s.x-h.x,s.y-h.y)<ro+r*0.6){ if(o===me) me.kills=(me.kills||0)+1; die(w); if(o===me) K.sfx('coin'); return; } } }); });
  while(food.length<500){ var a=Math.random()*7,rr=Math.sqrt(Math.random())*AR; addFood(Math.cos(a)*rr,Math.sin(a)*rr); } }
function over(){ state='over'; K.sfx('boom'); K.shake(12,0.4); var sc=Math.floor(me.len),b=K.best('gi',sc); setTimeout(function(){ K.menu({big:'🪱',title:'¡Chocaste!',text:'Longitud final: <b>'+sc+'</b> · Rivales eliminados: '+(me.kills||0)+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Jugar otra vez',onPlay:reset}); },800); }
function draw(dt){ K.base(); if(!me) return; var h=me.seg[0]; cam.x+=(h.x-cam.x)*Math.min(1,dt*6); cam.y+=(h.y-cam.y)*Math.min(1,dt*6);
  ctx.fillStyle='#0c0a1e'; ctx.fillRect(0,0,960,600); ctx.save(); K.applyShake(ctx,dt); ctx.translate(480-cam.x,300-cam.y);
  ctx.strokeStyle='rgba(120,90,255,.12)'; ctx.lineWidth=1; var gs=60,sx=Math.floor((cam.x-480)/gs)*gs,sy=Math.floor((cam.y-300)/gs)*gs; for(var x=sx;x<cam.x+480;x+=gs){ for(var y=sy;y<cam.y+300;y+=gs){ ctx.beginPath(); ctx.arc(x+(Math.floor(y/gs)%2?gs/2:0),y,26,0,7); ctx.stroke(); } }
  ctx.strokeStyle='#ff3d6e'; ctx.lineWidth=10; ctx.beginPath(); ctx.arc(0,0,AR,0,7); ctx.stroke();
  food.forEach(function(f){ if(Math.abs(f.x-cam.x)>500||Math.abs(f.y-cam.y)>320) return; var s=3+f.v*2+Math.sin(t*4+f.ph); ctx.fillStyle=f.c; ctx.shadowColor=f.c; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(f.x,f.y,s,0,7); ctx.fill(); }); ctx.shadowBlur=0;
  worms.forEach(function(w){ if(w.dead) return; var r=rad(w); for(var i=w.seg.length-1;i>=0;i-=3){ var s=w.seg[i]; ctx.fillStyle=Math.floor(i/9)%2?w.col[0]:w.col[1]; ctx.beginPath(); ctx.arc(s.x,s.y,r,0,7); ctx.fill(); }
    var hh=w.seg[0],ex=Math.cos(w.ang),ey=Math.sin(w.ang); [-1,1].forEach(function(sd){ var px=hh.x+ex*r*0.4-ey*sd*r*0.5,py=hh.y+ey*r*0.4+ex*sd*r*0.5; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(px,py,r*0.38,0,7); ctx.fill(); ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(px+ex*r*0.15,py+ey*r*0.15,r*0.2,0,7); ctx.fill(); });
    K.text(ctx,w.name,hh.x,hh.y-r-12,13,'rgba(255,255,255,.8)','center','Nunito,sans-serif'); });
  K.drawParts(ctx); ctx.restore();
  var rk=worms.filter(function(w){return !w.dead;}).sort(function(a,b){ return b.len-a.len; }).slice(0,6); ctx.fillStyle='rgba(0,0,0,.45)'; K.rr(ctx,780,10,170,26+rk.length*20,10); ctx.fill(); K.text(ctx,'🏆 Top',865,26,15,'#ffd23f'); rk.forEach(function(w,i){ K.text(ctx,(i+1)+'. '+w.name+' '+Math.floor(w.len),792,48+i*20,14,w===me?'#ffd23f':'#fff','left','Nunito,sans-serif'); });
  K.text(ctx,'Longitud: '+Math.floor(me.len),20,28,20,'#fff','left');
  ctx.fillStyle='rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(890,530,55,0,7); ctx.fill(); worms.forEach(function(w){ if(w.dead) return; ctx.fillStyle=w===me?'#fff':w.col[0]; ctx.fillRect(890+w.seg[0].x/AR*52-2,530+w.seg[0].y/AR*52-2,w===me?5:3,w===me?5:3); }); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.04)); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🪱',title:'Gusano.io',text:'Come luces para crecer. Si tu cabeza choca con otro gusano, pierdes; si otro choca contra ti, deja un festín de luces. Usa el turbo para cerrarles el paso. Los rivales son bots.',onPlay:reset,hint:'Ratón o dedo para dirigir · clic/Espacio/⚡ turbo · ← → también giran'});
window.__g={get state(){return state;},get len(){return me?me.len:0;},get head(){return me?[Math.round(me.seg[0].x),Math.round(me.seg[0].y),me.dead]:null;}};
})();
