// Hexágono Veloz — gira alrededor del centro y esquiva los muros que se cierran. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,600);
var ang,walls,time,state='menu',t=0,rot,rotS,spawnD,hue,speed,pulse=0,beatT=0;
function reset(){ ang=0; walls=[]; time=0; rot=0; rotS=1; spawnD=0; hue=K.ri(0,360); speed=300; state='play'; spawn(); }
var PAT=[function(){ var gap=K.ri(0,5); return [0,1,2,3,4,5].filter(function(i){ return i!==gap; }).map(function(i){ return [i,0]; }); },
 function(){ var o=K.ri(0,1); return [[o,0],[o+2,0],[o+4,0]]; },
 function(){ var s=K.ri(0,5),r=[]; for(var k=0;k<4;k++){ r.push([(s+k)%6,k*110]); } return r; },
 function(){ var g=K.ri(0,5),r=[]; for(var k=0;k<3;k++){ [0,1,2,3,4,5].forEach(function(i){ if(i!==(g+k*3)%6) r.push([i,k*160]); }); } return r; },
 function(){ var s=K.ri(0,5),r=[]; for(var k=0;k<6;k++){ r.push([(s+k)%6,k*70]); r.push([(s+k+3)%6,k*70]); } return r; }];
function spawn(){ var lvl=Math.min(PAT.length,1+Math.floor(time/10)),p=PAT[K.ri(0,lvl-1)](),maxOff=0; p.forEach(function(w){ walls.push({s:w[0],d:560+w[1],th:22}); maxOff=Math.max(maxOff,w[1]); }); spawnD=maxOff+260; }
function step(dt){ time+=dt; speed=300+time*5; var dir=0; if(K.down('ArrowLeft','KeyA')||touchDir<0) dir=-1; if(K.down('ArrowRight','KeyD')||touchDir>0) dir=1; ang+=dir*dt*8.5;
  rot+=rotS*dt*(1.2+time*0.03); if(Math.random()<dt*0.25) rotS*=-1; beatT+=dt; if(beatT>0.5){ beatT=0; pulse=1; K.tone(110,0.1,'square',0.08,55); } pulse=Math.max(0,pulse-dt*4);
  walls.forEach(function(w){ w.d-=speed*dt; }); walls=walls.filter(function(w){ return w.d+w.th>40; }); spawnD-=speed*dt; if(spawnD<=0) spawn();
  var a=((ang%(Math.PI*2))+Math.PI*2)%(Math.PI*2),sec=Math.floor(a/(Math.PI/3)),PR=70; for(var i=0;i<walls.length;i++){ var w=walls[i]; if(w.s===sec&&w.d<PR+6&&w.d+w.th>PR-2){ return die(); } } }
function die(){ state='over'; K.sfx('boom'); K.shake(16,0.5); var b=K.best('hv',Math.round(time*10)/10); setTimeout(function(){ K.menu({big:'⬡',title:'¡Choque!',text:'Has aguantado <b>'+time.toFixed(1)+' s</b>'+(time>=60?' — ¡nivel Hexágono!':time>=30?' — nivel Pentágono':time>=10?' — nivel Cuadrado':'')+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' s'),btn:'↻ Otra vez',onPlay:reset}); },500); }
var touchDir=0; cv.addEventListener('pointerdown',function(e){ touchDir=K.pos(e).x<400?-1:1; }); window.addEventListener('pointerup',function(){ touchDir=0; });
function poly(r,s,col){ ctx.fillStyle=col; ctx.beginPath(); for(var i=0;i<6;i++){ var a=i*Math.PI/3; ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r); } ctx.closePath(); ctx.fill(); }
function draw(dt){ K.base(); var h=(hue+time*20)%360,c1='hsl('+h+',70%,12%)',c2='hsl('+h+',70%,18%)',c3='hsl('+h+',90%,60%)'; ctx.fillStyle=c1; ctx.fillRect(0,0,800,600); if(walls==null) return; ctx.save(); K.applyShake(ctx,dt); ctx.translate(400,300); ctx.rotate(rot); ctx.scale(1+pulse*0.04,1+pulse*0.04);
  for(var i=0;i<6;i++){ if(i%2){ ctx.fillStyle=c2; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,900,i*Math.PI/3,(i+1)*Math.PI/3); ctx.fill(); } }
  ctx.fillStyle=c3; walls.forEach(function(w){ var r1=Math.max(40,w.d),r2=w.d+w.th,a0=w.s*Math.PI/3,a1=a0+Math.PI/3; ctx.beginPath(); ctx.moveTo(Math.cos(a0)*r1,Math.sin(a0)*r1); ctx.lineTo(Math.cos(a0)*r2,Math.sin(a0)*r2); ctx.lineTo(Math.cos(a1)*r2,Math.sin(a1)*r2); ctx.lineTo(Math.cos(a1)*r1,Math.sin(a1)*r1); ctx.closePath(); ctx.fill(); });
  poly(48+pulse*4,0,c3); poly(42,0,c1); ctx.rotate(ang); ctx.fillStyle=c3; ctx.beginPath(); ctx.moveTo(78,0); ctx.lineTo(66,-7); ctx.lineTo(66,7); ctx.fill(); ctx.restore();
  K.text(ctx,time.toFixed(1)+' s',780,30,28,'#fff','right'); K.text(ctx,'Récord '+(K.load('best-hv',0)||0)+' s',20,30,18,'rgba(255,255,255,.7)','left'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
reset(); state='menu';
K.menu({big:'⬡',title:'Hexágono Veloz',text:'Gira tu flecha alrededor del hexágono y cuélate por los huecos de los muros que se cierran. Todo gira, cambia de sentido y acelera. ¿Llegarás a 60 segundos?',onPlay:reset,hint:'← → o A D · en el móvil mantén pulsada la mitad izquierda o derecha'});
window.__g={get state(){return state;},get time(){return time;},get walls(){return walls;}};
})();
