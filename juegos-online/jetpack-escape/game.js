// Mochila Cohete — vuela por el laboratorio esquivando rayos. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
var P,obs,coins,dist,speed,ncoin,state='menu',t=0,spawnX,bgX=0,thrust=false,shield=0,pw=[];
function reset(){ P={y:400,vy:0,dead:false,rot:0}; obs=[]; coins=[]; pw=[]; dist=0; speed=330; ncoin=0; spawnX=900; shield=0; state='play'; }
K.on('Space',function(){}); cv.addEventListener('pointerdown',function(){ thrust=true; K.audio(); }); window.addEventListener('pointerup',function(){ thrust=false; });
function spawn(){ var x=spawnX,k=Math.random(); if(k<0.45){ var len=K.rnd(120,240),ang=[0,Math.PI/2,Math.PI/4,-Math.PI/4][K.ri(0,3)],cy=K.rnd(90,450); obs.push({t:'zap',x:x,y:cy,len:len,a:ang,rot:Math.random()<0.2?K.rnd(-1.5,1.5):0}); }
  else if(k<0.62){ obs.push({t:'rocket',x:x+400,y:0,warn:1.3,ty:P.y}); }
  else if(k<0.8){ var cy2=K.rnd(120,420),shape=K.ri(0,2); for(var i=0;i<10;i++) for(var j=0;j<3;j++){ var yy=shape===0?cy2+j*28:shape===1?cy2+Math.sin(i/2)*60+j*28:cy2+(i<5?i:10-i)*18+j*28; coins.push({x:x+i*30,y:yy}); } }
  else { obs.push({t:'laser',x:x,y:K.rnd(80,460),arm:1.6,on:0}); }
  if(Math.random()<0.08) pw.push({x:x+200,y:K.rnd(100,440)}); spawnX+=K.rnd(320,520); }
function step(dt){ var up=thrust||K.down('Space','ArrowUp','KeyW'); if(!P.dead){ P.vy+=(up?-1700:1300)*dt; P.vy=K.clamp(P.vy,-520,620); P.y+=P.vy*dt; if(P.y<60){ P.y=60; P.vy=0; } if(P.y>480){ P.y=480; P.vy=Math.min(0,P.vy); }
    if(up&&Math.random()<0.8) K.burst(160,P.y+26,1,Math.random()<0.5?'#ffd23f':'#ff7a00',120,0.3,4); speed=330+dist*0.05; dist+=speed*dt/10; } else { P.vy+=1300*dt; P.y=Math.min(480,P.y+P.vy*dt); speed*=Math.pow(0.3,dt); P.rot+=dt*6; }
  var dx=speed*dt; spawnX-=dx; while(spawnX<1300) spawn(); bgX+=dx; shield=Math.max(0,shield-dt);
  obs.forEach(function(o){ if(o.t==='rocket'){ if(o.warn>0){ o.warn-=dt; o.y+=(P.y-o.y)*Math.min(1,dt*3); o.x=1000; if(o.warn<=0) K.tone(200,0.3,'sawtooth',0.08,800); } else o.x-=(speed+500)*dt; } else o.x-=dx; if(o.t==='zap') o.a+=o.rot*dt; if(o.t==='laser'){ o.arm-=dt; if(o.arm<=0) o.on+=dt; } });
  obs=obs.filter(function(o){ return o.x>-300&&!(o.t==='laser'&&o.on>1.2); }); coins.forEach(function(c){ c.x-=dx; }); pw.forEach(function(p){ p.x-=dx; });
  if(!P.dead){ coins=coins.filter(function(c){ if(Math.abs(c.x-150)<24&&Math.abs(c.y-P.y)<34){ ncoin++; K.tone(900+(ncoin%5)*80,0.04,'sine',0.06); return false; } return c.x>-20; });
    pw=pw.filter(function(p){ if(Math.hypot(p.x-150,p.y-P.y)<36){ shield=8; K.sfx('power'); return false; } return p.x>-30; });
    obs.forEach(function(o){ var hit=false; if(o.t==='zap'){ var ca=Math.cos(o.a),sa=Math.sin(o.a),rx=150-o.x,ry=P.y-o.y,proj=K.clamp(rx*ca+ry*sa,-o.len/2,o.len/2),qx=o.x+ca*proj,qy=o.y+sa*proj; hit=Math.hypot(150-qx,P.y-qy)<30; } else if(o.t==='rocket'&&o.warn<=0) hit=Math.abs(o.x-150)<40&&Math.abs(o.y-P.y)<26; else if(o.t==='laser'&&o.arm<=0) hit=Math.abs(o.y-P.y)<26;
      if(hit&&!o.used){ o.used=true; if(shield>0){ shield=0; K.sfx('hit'); K.shake(6,0.2); } else die(); } }); } }
function die(){ P.dead=true; K.sfx('boom'); K.shake(14,0.5); K.burst(150,P.y,50,'#ff9a2e',320,0.9,6); var sc=Math.floor(dist),b=K.best('je',sc); K.save('je-coins',(+K.load('je-coins')||0)+ncoin); setTimeout(function(){ state='over'; K.menu({big:'🚀',title:'¡Zas!',text:'Distancia: <b>'+sc+' m</b> · Monedas: '+ncoin+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' m')+'<br>Monedas totales: '+(+K.load('je-coins')||0),btn:'↻ Volar otra vez',onPlay:reset}); },1300); }
function draw(dt){ K.base(); ctx.fillStyle='#1e2240'; ctx.fillRect(0,0,960,540); var o=-(bgX*0.4)%240;
  for(var x=o;x<960;x+=240){ ctx.fillStyle='#262b52'; ctx.fillRect(x+20,60,200,400); ctx.fillStyle='#2f3566'; ctx.fillRect(x+40,90,70,110); ctx.fillRect(x+130,90,70,110); ctx.fillStyle='rgba(120,220,255,.25)'; ctx.fillRect(x+44,94,62,102); ctx.fillStyle='#ff3d6e'; ctx.fillRect(x+60,300,12,12); ctx.fillStyle='#3dff8b'; ctx.fillRect(x+80,300,12,12); }
  ctx.fillStyle='#3a3f6e'; ctx.fillRect(0,0,960,40); ctx.fillRect(0,510,960,30); ctx.fillStyle='#ffd23f'; for(x=-(bgX%60);x<960;x+=60){ ctx.fillRect(x,30,30,10); ctx.fillRect(x+30,510,30,8); }
  ctx.save(); K.applyShake(ctx,dt); if(!P){ ctx.restore(); return; }
  coins.forEach(function(c){ var s=Math.abs(Math.cos(t*4+c.x/50)); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.ellipse(c.x,c.y,10*s+1,10,0,0,7); ctx.fill(); ctx.strokeStyle='#c98a00'; ctx.lineWidth=2; ctx.stroke(); });
  pw.forEach(function(p){ ctx.fillStyle='rgba(34,228,255,.3)'; ctx.beginPath(); ctx.arc(p.x,p.y,24+Math.sin(t*6)*3,0,7); ctx.fill(); K.text(ctx,'🛡️',p.x,p.y,26,'#fff'); });
  obs.forEach(function(o){ if(o.t==='zap'){ ctx.save(); ctx.translate(o.x,o.y); ctx.rotate(o.a); ctx.strokeStyle='#7ae7ff'; ctx.lineWidth=6; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=20; ctx.beginPath(); ctx.moveTo(-o.len/2,0); for(var k=1;k<10;k++) ctx.lineTo(-o.len/2+o.len*k/10,K.rnd(-6,6)); ctx.lineTo(o.len/2,0); ctx.stroke(); ctx.shadowBlur=0; ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(-o.len/2,0,14,0,7); ctx.arc(o.len/2,0,14,0,7); ctx.fill(); ctx.restore(); }
    else if(o.t==='rocket'){ if(o.warn>0){ ctx.fillStyle=Math.floor(t*8)%2?'#ff3d3d':'#ffd23f'; K.text(ctx,'⚠',920,o.y,40,ctx.fillStyle); } else { ctx.fillStyle='#ccc'; K.rr(ctx,o.x-30,o.y-10,60,20,10); ctx.fill(); ctx.fillStyle='#ff3d3d'; ctx.beginPath(); ctx.moveTo(o.x-30,o.y-10); ctx.lineTo(o.x-46,o.y); ctx.lineTo(o.x-30,o.y+10); ctx.fill(); K.burst(o.x+32,o.y,1,'#ff9a2e',80,0.3,5); } }
    else { ctx.fillStyle='#555'; ctx.fillRect(0,o.y-14,22,28); ctx.fillRect(938,o.y-14,22,28); if(o.arm>0){ ctx.strokeStyle='rgba(255,61,61,'+(0.3+0.3*Math.sin(t*20))+')'; ctx.lineWidth=2; ctx.setLineDash([10,8]); ctx.beginPath(); ctx.moveTo(22,o.y); ctx.lineTo(938,o.y); ctx.stroke(); ctx.setLineDash([]); } else { ctx.fillStyle='#ff3d3d'; ctx.shadowColor='#ff3d3d'; ctx.shadowBlur=25; ctx.fillRect(22,o.y-9,916,18); ctx.fillStyle='#fff'; ctx.fillRect(22,o.y-3,916,6); ctx.shadowBlur=0; } } });
  K.drawParts(ctx); ctx.save(); ctx.translate(150,P.y); ctx.rotate(P.dead?P.rot:K.clamp(P.vy/1600,-0.3,0.3)); ctx.fillStyle='#8a8fa8'; K.rr(ctx,-26,-14,16,34,6); ctx.fill(); ctx.fillStyle='#ff7a00'; ctx.fillRect(-24,18,12,6); ctx.fillStyle='#ff3d6e'; K.rr(ctx,-12,-18,28,38,10); ctx.fill(); ctx.fillStyle='#ffd9b0'; ctx.beginPath(); ctx.arc(2,-28,14,0,7); ctx.fill(); ctx.fillStyle='#3a1d7a'; ctx.beginPath(); ctx.arc(2,-32,14,Math.PI,0); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(6,-31,8,5); ctx.fillStyle='#222'; ctx.fillRect(10,-30,3,3); ctx.fillStyle='#2f3566'; ctx.fillRect(-8,20,8,12); ctx.fillRect(4,20,8,12);
  if(shield>0){ ctx.strokeStyle='rgba(34,228,255,'+(shield<2?0.4+0.4*Math.sin(t*20):0.8)+')'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(0,-6,46,0,7); ctx.stroke(); } ctx.restore(); ctx.restore();
  K.text(ctx,Math.floor(dist)+' m',30,70,30,'#fff','left'); K.text(ctx,'🪙 '+ncoin,930,70,26,'#ffd23f','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,200); draw(dt); });
reset(); state='menu';
K.menu({big:'🚀',title:'Mochila Cohete',text:'Escapa del laboratorio con tu mochila cohete. Mantén pulsado para subir y suelta para bajar. Esquiva rayos eléctricos, cohetes y láseres, recoge monedas y escudos.',onPlay:reset,hint:'Mantén pulsado (ratón, dedo, Espacio o ↑)'});
window.__g={get state(){return state;},get dist(){return dist;},get dead(){return P&&P.dead;}};
})();
