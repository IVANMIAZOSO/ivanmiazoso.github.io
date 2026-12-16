// Tiro a Canasta — lanza el balón con un gesto. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
var ball,hoop,score,streak,time,state='menu',t=0,drag=null,G=1900,msg='',msgT=0,best=0,net=0;
function reset(){ score=0; streak=0; time=45; hoop={x:270,y:260,vx:0}; newBall(); state='play'; }
function newBall(){ ball={x:K.rnd(150,390),y:740,vx:0,vy:0,fly:false,r:34,z:1,scored:false,passedTop:false,rim:0}; }
function throwBall(vx,vy){ if(ball.fly||state!=='play') return; ball.fly=true; ball.vx=vx; ball.vy=vy; K.tone(260,0.08,'triangle',0.1); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||ball.fly) return; var p=K.pos(e); drag={x:p.x,y:p.y,t:performance.now(),pts:[p]}; });
cv.addEventListener('pointermove',function(e){ if(drag){ drag.pts.push(K.pos(e)); if(drag.pts.length>6) drag.pts.shift(); } });
window.addEventListener('pointerup',function(e){ if(!drag) return; var a=drag.pts[0],b=drag.pts[drag.pts.length-1],dy=b.y-drag.y,dx=b.x-drag.x; if(dy<-40){ var h=Math.min(1,-dy/400); throwBall(dx*2.2,-(1000+h*500)); } drag=null; });
var kx=0,pow=0,ch=false;
function step(dt){ time-=dt; if(time<=0){ time=0; return over(); } if(score>=10){ hoop.vx=hoop.vx||120; hoop.x+=hoop.vx*dt*(score>=25?1.8:1); if(hoop.x<110||hoop.x>430){ hoop.vx=-hoop.vx; hoop.x=K.clamp(hoop.x,110,430); } }
  if(!ball.fly){ if(K.down('ArrowLeft','KeyA')) ball.x-=200*dt; if(K.down('ArrowRight','KeyD')) ball.x+=200*dt; ball.x=K.clamp(ball.x,60,480); if(K.down('Space','ArrowUp')){ ch=true; pow=Math.min(1,pow+dt*1.2); } else if(ch){ ch=false; throwBall((hoop.x-ball.x)*1.25,-(1000+pow*500)); pow=0; } return; }
  ball.vy+=G*dt; ball.x+=ball.vx*dt; ball.y+=ball.vy*dt; ball.z=Math.max(0.55,1-(740-ball.y)/1000*0.5); if(ball.vy<0) ball.z=Math.max(0.55,ball.z); var r=ball.r*ball.z;
  if(ball.vy>0&&ball.y<hoop.y-10) ball.passedTop=true;
  if(ball.passedTop&&ball.vy>0){ [hoop.x-56,hoop.x+56].forEach(function(rx){ var d=Math.hypot(ball.x-rx,ball.y-hoop.y); if(d<r+5){ var nx=(ball.x-rx)/d,ny=(ball.y-hoop.y)/d,vn=ball.vx*nx+ball.vy*ny; if(vn<0){ ball.vx-=1.6*vn*nx; ball.vy-=1.6*vn*ny; ball.rim++; K.tone(500,0.05,'square',0.08); } ball.x=rx+nx*(r+5); ball.y=hoop.y+ny*(r+5); } });
    if(!ball.scored&&Math.abs(ball.y-hoop.y)<14&&Math.abs(ball.x-hoop.x)<50-r*0.3){ ball.scored=true; net=0.5; streak++; var pts=ball.rim?2:3; if(streak>=3) pts+=1; score+=pts; time+=ball.rim?1:2; msg=ball.rim?'+'+pts:'¡LIMPIA! +'+pts; msgT=1; K.sfx('coin'); K.burst(hoop.x,hoop.y+20,24,'#ff9a2e',220,0.6,5); } }
  if(ball.y>900||ball.x<-60||ball.x>600){ if(!ball.scored){ streak=0; msg='Fallo'; msgT=0.7; K.tone(140,0.1,'sawtooth',0.06); } newBall(); } }
function over(){ if(state!=='play') return; state='over'; K.sfx('win'); var b=K.best('tc',score); K.menu({big:'🏀',title:'¡Tiempo!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,860); g.addColorStop(0,'#ff7e5f'); g.addColorStop(0.55,'#feb47b'); g.addColorStop(0.551,'#c47a3d'); g.addColorStop(1,'#8a4d22'); ctx.fillStyle=g; ctx.fillRect(0,0,540,860);
  for(var i=0;i<9;i++){ ctx.strokeStyle='rgba(0,0,0,.12)'; ctx.beginPath(); ctx.moveTo(i*70,473); ctx.lineTo(i*90-90,860); ctx.stroke(); } ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(270,700,220,60,0,0,7); ctx.stroke();
  if(!hoop) return; ctx.fillStyle='#fff'; K.rr(ctx,hoop.x-95,hoop.y-140,190,130,10); ctx.fill(); ctx.strokeStyle='#e0225a'; ctx.lineWidth=6; ctx.stroke(); ctx.strokeRect(hoop.x-38,hoop.y-80,76,58); ctx.fillStyle='#888'; ctx.fillRect(hoop.x-6,hoop.y-10,12,10);
  var r=ball.r*ball.z,behind=ball.fly&&ball.passedTop&&ball.vy>0&&ball.y<hoop.y+30;
  function drawBall(){ ctx.save(); ctx.translate(ball.x,ball.y); ctx.rotate(ball.fly?t*8:0); var bg=ctx.createRadialGradient(-r*0.3,-r*0.3,2,0,0,r); bg.addColorStop(0,'#ffb067'); bg.addColorStop(1,'#d9600f'); ctx.fillStyle=bg; ctx.beginPath(); ctx.arc(0,0,r,0,7); ctx.fill(); ctx.strokeStyle='#5a2a08'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-r,0); ctx.lineTo(r,0); ctx.moveTo(0,-r); ctx.lineTo(0,r); ctx.stroke(); ctx.beginPath(); ctx.arc(-r*1.3,0,r*0.95,-0.8,0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(r*1.3,0,r*0.95,Math.PI-0.8,Math.PI+0.8); ctx.stroke(); ctx.restore(); }
  if(behind) drawBall();
  net=Math.max(0,net-dt); ctx.strokeStyle='#fff'; ctx.lineWidth=2; for(var k=0;k<=6;k++){ var x0=hoop.x-56+k*112/6,x1=hoop.x-34+k*68/6; ctx.beginPath(); ctx.moveTo(x0,hoop.y); ctx.lineTo(x1+Math.sin(net*20+k)*net*10,hoop.y+60+net*20); ctx.stroke(); } for(k=1;k<4;k++){ ctx.beginPath(); ctx.moveTo(hoop.x-56+k*6,hoop.y+k*15); ctx.lineTo(hoop.x+56-k*6,hoop.y+k*15); ctx.stroke(); }
  ctx.strokeStyle='#ff4500'; ctx.lineWidth=7; ctx.beginPath(); ctx.ellipse(hoop.x,hoop.y,58,12,0,0,7); ctx.stroke();
  if(!behind) drawBall();
  if(!ball.fly&&state==='play'){ ctx.fillStyle='rgba(255,255,255,.75)'; K.text(ctx,K.isTouch?'⬆ desliza hacia arriba':'⬆ desliza o mantén Espacio',270,812,18,'#fff','center','Nunito,sans-serif'); if(ch){ ctx.fillStyle='#fff'; ctx.fillRect(ball.x+44,770-pow*80,10,pow*80); } }
  K.drawParts(ctx); if(msgT>0){ msgT-=dt; ctx.globalAlpha=Math.min(1,msgT*2); K.text(ctx,msg,270,420-(1-msgT)*40,40,'#fff'); ctx.globalAlpha=1; }
  ctx.fillStyle='rgba(20,5,43,.6)'; K.rr(ctx,20,20,500,56,16); ctx.fill(); K.text(ctx,'🏀 '+(score||0),90,48,28,'#fff'); K.text(ctx,'⏱ '+Math.ceil(time||0),270,48,28,time<10?'#ff3d6e':'#fff'); K.text(ctx,'🔥 x'+(streak||0),450,48,24,'#ffd23f'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,600); draw(dt); });
reset(); state='menu';
K.menu({big:'🏀',title:'Tiro a Canasta',text:'Desliza el dedo hacia arriba para lanzar. Encesta limpio para 3 puntos y tiempo extra; encadena aciertos para bonus. A partir de 10 puntos la canasta se mueve.',onPlay:reset,hint:'Desliza hacia arriba · teclado: ← → colocar, mantén Espacio y suelta'});
window.__g={get state(){return state;},throwBall:throwBall,get score(){return score;},get ball(){return ball;},get hoop(){return hoop;}};
})();
