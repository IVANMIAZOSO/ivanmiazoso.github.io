// Pinball Estelar — mesa de pinball con flippers, bumpers y dianas. Física propia. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,900);
var R=10,ball,balls,score,mult,state='menu',t=0,charge=0,charging=false,lit=[0,0,0],drop=[1,1,1],flash=[0,0,0],msg='',msgT=0;
var WALLS=[[20,690,20,90],[20,90,80,22],[80,22,460,22],[460,22,520,82],[520,82,520,890],[445,300,445,690],[445,890,520,890],[20,690,150,790],[445,690,315,790],[80,560,80,650],[80,650,140,700],[460-60,560,460-60,650],[400,650,340,700]];
var SLING=[[80,560,140,700],[400,560,340,700]];
var BUMP=[{x:150,y:240,r:28,f:0},{x:300,y:230,r:28,f:0},{x:225,y:350,r:30,f:0}];
var DROPS=[{x:130,y:140},{x:225,y:130},{x:320,y:140}];
var FL=[{px:150,py:790,len:74,rest:0.52,up:-0.45,a:0.52,w:0,s:1},{px:315,py:790,len:74,rest:Math.PI-0.52,up:Math.PI+0.45,a:Math.PI-0.52,w:0,s:-1}];
function newBall(){ ball={x:482,y:862,vx:0,vy:0,inLane:true}; charge=0; }
function reset(){ score=0; balls=3; mult=1; lit=[0,0,0]; drop=[1,1,1]; newBall(); state='play'; }
var keyL=false,keyR=false,tL=false,tR=false;
cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(ball&&ball.inLane&&p.x>400&&p.y>600){ charging=true; return; } if(p.x<270) tL=true; else tR=true; K.audio(); });
window.addEventListener('pointerup',function(){ tL=tR=false; if(charging) launch(); });
K.on('Space',function(){ if(ball&&ball.inLane) charging=true; }); window.addEventListener('keyup',function(e){ if(e.code==='Space'&&charging) launch(); });
K.pad([{l:'◀',k:'KeyZ'},{l:'🚀',k:'Space'},{l:'▶',k:'KeyM',pos:'r'}]);
function launch(){ charging=false; if(!ball.inLane) return; ball.vy=-(700+charge*700); ball.inLane=false; K.noise(0.2,0.2,800,null,'lowpass'); charge=0; }
function segHit(b,x1,y1,x2,y2,vsx,vsy,e,kick){ var dx=x2-x1,dy=y2-y1,L2=dx*dx+dy*dy,u=K.clamp(((b.x-x1)*dx+(b.y-y1)*dy)/L2,0,1),cx=x1+dx*u,cy=y1+dy*u,ex=b.x-cx,ey=b.y-cy,d=Math.hypot(ex,ey); if(d>=R||d===0) return false; var nx=ex/d,ny=ey/d; b.x=cx+nx*R; b.y=cy+ny*R; var rvx=b.vx-(vsx||0),rvy=b.vy-(vsy||0),vn=rvx*nx+rvy*ny; if(vn<0){ b.vx-=(1+e)*vn*nx; b.vy-=(1+e)*vn*ny; if(kick){ b.vx+=nx*kick; b.vy+=ny*kick; } } return vn<-60; }
function step(dt){ var L=K.down('KeyZ','ArrowLeft','ShiftLeft')||tL,Rk=K.down('KeyM','ArrowRight','ShiftRight','Slash')||tR; FL.forEach(function(f,i){ var on=i===0?L:Rk,tg=on?f.up:f.rest,old=f.a,sp=on?28:14; f.a+=K.clamp(tg-f.a,-sp*dt,sp*dt); f.w=(f.a-old)/dt; if(on&&Math.abs(f.w)>1&&!f.snd){ K.tone(160,0.05,'square',0.1); f.snd=1; } if(!on) f.snd=0; });
  if(charging) charge=Math.min(1,charge+dt*0.9); if(ball.inLane&&!charging){ ball.x=482; ball.y=862; return; } if(ball.inLane) return;
  var sub=8,h=dt/sub; for(var s=0;s<sub;s++){ ball.vy+=620*h; ball.x+=ball.vx*h; ball.y+=ball.vy*h; var sp=Math.hypot(ball.vx,ball.vy); if(sp>1700){ ball.vx*=1700/sp; ball.vy*=1700/sp; }
    WALLS.forEach(function(w){ if(segHit(ball,w[0],w[1],w[2],w[3],0,0,0.45)) {} });
    SLING.forEach(function(w,i){ if(segHit(ball,w[0],w[1],w[2],w[3],0,0,0.5,420)){ score+=10*mult; K.tone(500,0.04,'square',0.08); } });
    BUMP.forEach(function(b){ var dx=ball.x-b.x,dy=ball.y-b.y,d=Math.hypot(dx,dy); if(d<b.r+R){ var nx=dx/d,ny=dy/d; ball.x=b.x+nx*(b.r+R); ball.y=b.y+ny*(b.r+R); var vn=ball.vx*nx+ball.vy*ny; ball.vx-=2*vn*nx; ball.vy-=2*vn*ny; ball.vx+=nx*380; ball.vy+=ny*380; b.f=1; score+=100*mult; K.tone(700+Math.random()*300,0.06,'square',0.1); } });
    DROPS.forEach(function(dp,i){ if(!drop[i]) return; if(Math.hypot(ball.x-dp.x,ball.y-dp.y)<R+16){ drop[i]=0; ball.vy=Math.abs(ball.vy)*0.8+100; score+=500*mult; K.sfx('coin'); flash[i]=1; if(drop.every(function(x){ return !x; })){ mult=Math.min(5,mult+1); msg='¡MULTIPLICADOR ×'+mult+'!'; msgT=1.6; K.sfx('win'); setTimeout(function(){ drop=[1,1,1]; },1500); } } });
    FL.forEach(function(f){ var x2=f.px+Math.cos(f.a)*f.len,y2=f.py+Math.sin(f.a)*f.len,dx=ball.x-f.px,dy=ball.y-f.py,vsx=-f.w*dy,vsy=f.w*dx; segHit(ball,f.px,f.py,x2,y2,vsx,vsy,0.3); var d0=Math.hypot(dx,dy); if(d0<R+7){ ball.x=f.px+dx/d0*(R+7); ball.y=f.py+dy/d0*(R+7); } }); }
  if(ball.x>445&&ball.y>840&&Math.abs(ball.vy)<60&&Math.abs(ball.vx)<60){ ball.inLane=true; ball.vx=ball.vy=0; }
  if(ball.y>910){ balls--; K.sfx('lose'); mult=1; if(balls<=0){ state='over'; var b=K.best('pe',score); K.menu({big:'🪐',title:'Fin de la partida',text:'Puntuación: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra partida',onPlay:reset}); } else { msg='Bola perdida'; msgT=1.2; newBall(); } }
  BUMP.forEach(function(b){ b.f=Math.max(0,b.f-dt*4); }); flash.forEach(function(v,i){ flash[i]=Math.max(0,v-dt*3); }); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,900); g.addColorStop(0,'#160a3a'); g.addColorStop(1,'#08132e'); ctx.fillStyle=g; ctx.fillRect(0,0,540,900); for(var i=0;i<40;i++){ ctx.fillStyle='rgba(255,255,255,'+(0.2+0.3*Math.abs(Math.sin(t+i)))+')'; ctx.fillRect((i*97)%520+10,(i*173)%860+20,2,2); }
  ctx.fillStyle='rgba(180,92,255,.15)'; ctx.beginPath(); ctx.arc(225,520,90,0,7); ctx.fill(); K.text(ctx,'×'+mult,225,520,46,'rgba(255,255,255,.35)');
  ctx.strokeStyle='#22e4ff'; ctx.lineWidth=6; ctx.lineCap='round'; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=10; WALLS.forEach(function(w){ ctx.beginPath(); ctx.moveTo(w[0],w[1]); ctx.lineTo(w[2],w[3]); ctx.stroke(); }); ctx.strokeStyle='#ff6ad5'; ctx.shadowColor='#ff6ad5'; SLING.forEach(function(w){ ctx.beginPath(); ctx.moveTo(w[0],w[1]); ctx.lineTo(w[2],w[3]); ctx.stroke(); }); ctx.shadowBlur=0;
  BUMP.forEach(function(b){ ctx.fillStyle=b.f>0?'#fff':'#ff3d6e'; ctx.shadowColor='#ff3d6e'; ctx.shadowBlur=20; ctx.beginPath(); ctx.arc(b.x,b.y,b.r+b.f*4,0,7); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(b.x,b.y,b.r*0.5,0,7); ctx.fill(); K.text(ctx,'★',b.x,b.y+1,18,'#ff3d6e'); });
  DROPS.forEach(function(dp,i){ ctx.fillStyle=drop[i]?'#3dff8b':'rgba(61,255,139,.15)'; ctx.beginPath(); ctx.arc(dp.x,dp.y,15,0,7); ctx.fill(); if(flash[i]){ ctx.strokeStyle='rgba(255,255,255,'+flash[i]+')'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(dp.x,dp.y,15+(1-flash[i])*30,0,7); ctx.stroke(); } });
  FL.forEach(function(f){ var x2=f.px+Math.cos(f.a)*f.len,y2=f.py+Math.sin(f.a)*f.len; ctx.strokeStyle='#ffd23f'; ctx.lineWidth=16; ctx.beginPath(); ctx.moveTo(f.px,f.py); ctx.lineTo(x2,y2); ctx.stroke(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(f.px,f.py,6,0,7); ctx.fill(); });
  if(ball){ ctx.fillStyle='#e8e8ff'; ctx.shadowColor='#fff'; ctx.shadowBlur=12; ctx.beginPath(); ctx.arc(ball.x,ball.y,R,0,7); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(ball.x-3,ball.y-3,3,0,7); ctx.fill(); }
  ctx.fillStyle='#333'; ctx.fillRect(470,870-80,24,80); ctx.fillStyle='#ff8a1f'; ctx.fillRect(470,870-80*charge,24,80*charge); K.text(ctx,String(score),20,50,30,'#fff','left'); K.text(ctx,'Bolas '+'●'.repeat(Math.max(0,balls)),20,80,18,'#ffd23f','left','Nunito,sans-serif');
  if(ball&&ball.inLane) K.text(ctx,'Mantén 🚀 / Espacio y suelta',230,860,16,'#fff','center','Nunito,sans-serif'); if(msgT>0){ msgT-=dt; K.text(ctx,msg,232,440,30,'#ffd23f'); } }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.025)); draw(dt); });
reset(); state='menu';
K.menu({big:'🪐',title:'Pinball Estelar',text:'Lanza la bola manteniendo y soltando el lanzador. Usa los flippers para que no caiga por el centro. Los bumpers dan 100 puntos y las 3 dianas verdes 500; si las tumbas todas, sube el multiplicador (hasta ×5). Tienes 3 bolas.',onPlay:reset,hint:'Flippers: Z / M, flechas o Mayús · en el móvil toca la mitad izquierda o derecha · lanzar: Espacio o toca abajo a la derecha'});
window.__g={get state(){return state;},get ball(){return ball;},get score(){return score;},launch:function(){ charging=true; charge=0.8; launch(); }};
})();
