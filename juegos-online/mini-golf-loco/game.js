// Mini Golf Loco — 9 hoyos propios con obstáculos. Arrastra para golpear.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,800);
// cada hoyo: inicio, hoyo, muros [x,y,w,h], agua, arena, molinos [x,y,len,vel], par
var HO=[
 {s:[300,700],h:[300,140],w:[],par:2},
 {s:[150,700],h:[450,150],w:[[60,380,330,30]],par:2},
 {s:[300,720],h:[300,120],w:[[200,300,200,30],[60,500,160,30],[380,500,160,30]],par:3},
 {s:[100,700],h:[500,120],w:[[0,450,420,30],[180,250,420,30]],par:3},
 {s:[300,720],h:[300,110],w:[],water:[[120,330,360,140]],par:3},
 {s:[120,720],h:[480,120],w:[[260,200,30,500]],sand:[[300,450,240,160]],par:3},
 {s:[300,720],h:[300,120],w:[[150,360,300,24]],mill:[[300,450,110,1.6]],par:3},
 {s:[80,720],h:[520,130],w:[[150,560,450,24],[0,380,450,24],[150,200,450,24]],par:4},
 {s:[300,730],h:[300,110],w:[[100,250,24,300],[476,250,24,300]],water:[[124,420,352,60]],sand:[[230,180,140,70]],mill:[[300,330,120,-2.2]],par:4}];
var hole,ball,strokes,total,state='menu',t=0,drag=null,sunk=0,last,cards=[];
function load(n){ hole=n; var H=HO[n]; ball={x:H.s[0],y:H.s[1],vx:0,vy:0}; last={x:ball.x,y:ball.y}; strokes=0; sunk=0; state='play'; }
function reset(){ total=0; cards=[]; load(0); }
function moving(){ return Math.hypot(ball.vx,ball.vy)>4; }
function walls(){ var H=HO[hole],w=[[0,0,600,24],[0,776,600,24],[0,0,24,800],[576,0,24,800]].concat(H.w); return w; }
function inR(x,y,r){ return x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3]; }
function shoot(vx,vy){ if(state!=='play'||moving()||sunk) return; last={x:ball.x,y:ball.y}; ball.vx=vx; ball.vy=vy; strokes++; K.tone(300,0.06,'triangle',0.12); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||moving()||sunk) return; drag=K.pos(e); });
cv.addEventListener('pointermove',function(e){ if(drag) drag.cur=K.pos(e); });
window.addEventListener('pointerup',function(){ if(!drag) return; var c=drag.cur||drag,dx=drag.x-c.x,dy=drag.y-c.y,d=Math.min(220,Math.hypot(dx,dy)); if(d>12){ var a=Math.atan2(dy,dx); shoot(Math.cos(a)*d*5.2,Math.sin(a)*d*5.2); } drag=null; });
var kAim=-Math.PI/2,kPow=0,charging=false; K.on('ArrowLeft',function(){}); 
function step(dt){ var H=HO[hole]; if(K.down('ArrowLeft','KeyA')) kAim-=2*dt; if(K.down('ArrowRight','KeyD')) kAim+=2*dt; if(K.down('Space')&&!moving()&&!sunk){ charging=true; kPow=Math.min(220,kPow+200*dt); } else if(charging){ charging=false; shoot(Math.cos(kAim)*kPow*5.2,Math.sin(kAim)*kPow*5.2); kPow=0; }
  var n=6; for(var i=0;i<n;i++){ var h=dt/n; var fr=(H.sand||[]).some(function(r){ return inR(ball.x,ball.y,r); })?3.2:1.1; ball.vx*=Math.exp(-fr*h); ball.vy*=Math.exp(-fr*h); var nx=ball.x+ball.vx*h,ny=ball.y+ball.vy*h,R=9;
    walls().forEach(function(w){ if(nx+R>w[0]&&nx-R<w[0]+w[2]&&ny+R>w[1]&&ny-R<w[1]+w[3]){ var ox=Math.min(nx+R-w[0],w[0]+w[2]-(nx-R)),oy=Math.min(ny+R-w[1],w[1]+w[3]-(ny-R)); if(ox<oy){ ball.vx=-ball.vx*0.8; nx=ball.x; } else { ball.vy=-ball.vy*0.8; ny=ball.y; } K.tone(600,0.02,'square',0.03); } });
    (H.mill||[]).forEach(function(m){ var a=t*m[3]; for(var k=0;k<2;k++){ var aa=a+k*Math.PI/2,cx=Math.cos(aa),sy=Math.sin(aa),px=nx-m[0],py=ny-m[1],proj=px*cx+py*sy; if(Math.abs(proj)<m[2]){ var perp=-px*sy+py*cx; if(Math.abs(perp)<R+6){ var s=perp>0?1:-1; nx+=-sy*s*(R+6-Math.abs(perp)); ny+=cx*s*(R+6-Math.abs(perp)); var vn=ball.vx*-sy*s+ball.vy*cx*s; if(vn<0){ ball.vx-=2*vn*-sy*s; ball.vy-=2*vn*cx*s; } ball.vx+=-sy*s*m[3]*proj*0.8; ball.vy+=cx*s*m[3]*proj*0.8; } } } });
    ball.x=nx; ball.y=ny; }
  if((H.water||[]).some(function(r){ return inR(ball.x,ball.y,r); })){ K.burst(ball.x,ball.y,20,'#7fd7ff',200,0.5,5); K.noise(0.3,0.1,500,null,'lowpass'); ball.x=last.x; ball.y=last.y; ball.vx=ball.vy=0; strokes++; }
  var dh=Math.hypot(ball.x-H.h[0],ball.y-H.h[1]),sp=Math.hypot(ball.vx,ball.vy); if(dh<16&&sp<520&&!sunk){ sunk=1; ball.vx=ball.vy=0; ball.x=H.h[0]; ball.y=H.h[1]; K.sfx('coin'); K.burst(H.h[0],H.h[1],40,'#ffd23f',260,0.8,6); total+=strokes; cards.push(strokes);
    setTimeout(function(){ if(hole<HO.length-1){ load(hole+1); } else { state='over'; var par=HO.reduce(function(a,h){ return a+h.par; },0),b=K.best('mg',total,true); K.sfx('win'); K.menu({big:'⛳',title:'¡Recorrido completado!',text:'Golpes totales: <b>'+total+'</b> (par '+par+')<br>'+cards.join(' · ')+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Jugar otra vez',onPlay:reset}); } },1200); }
  else if(dh<30&&sp<520){ ball.vx+=(H.h[0]-ball.x)*dt*20; ball.vy+=(H.h[1]-ball.y)*dt*20; }
  if(sp<4){ ball.vx=ball.vy=0; } }
function draw(dt){ K.base(); ctx.fillStyle='#2e7d32'; ctx.fillRect(0,0,600,800); if(!ball) return; var H=HO[hole];
  for(var y=0;y<800;y+=40){ ctx.fillStyle=(y/40)%2?'#46b34a':'#4cbc50'; ctx.fillRect(24,y,552,40); }
  (H.sand||[]).forEach(function(r){ ctx.fillStyle='#f4d98b'; K.rr(ctx,r[0],r[1],r[2],r[3],30); ctx.fill(); ctx.fillStyle='rgba(180,140,60,.3)'; for(var i=0;i<20;i++) ctx.fillRect(r[0]+(i*37)%r[2],r[1]+(i*53)%r[3],3,3); });
  (H.water||[]).forEach(function(r){ ctx.fillStyle='#2a9df4'; K.rr(ctx,r[0],r[1],r[2],r[3],26); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=2; for(var i=0;i<4;i++){ ctx.beginPath(); var yy=r[1]+20+i*(r[3]-30)/4; for(var x=r[0]+20;x<r[0]+r[2]-20;x+=10) ctx.lineTo(x,yy+Math.sin(x/15+t*3)*3); ctx.stroke(); } });
  walls().forEach(function(w,i){ ctx.fillStyle=i<4?'#7b4b2a':'#a0522d'; ctx.fillRect(w[0],w[1],w[2],w[3]); ctx.fillStyle='rgba(255,255,255,.15)'; ctx.fillRect(w[0],w[1],w[2],Math.min(5,w[3])); });
  (H.mill||[]).forEach(function(m){ ctx.save(); ctx.translate(m[0],m[1]); ctx.rotate(t*m[3]); ctx.fillStyle='#ff3d6e'; ctx.fillRect(-m[2],-6,m[2]*2,12); ctx.fillStyle='#ffd23f'; ctx.fillRect(-6,-m[2],12,m[2]*2); ctx.restore(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(m[0],m[1],10,0,7); ctx.fill(); });
  ctx.fillStyle='#103010'; ctx.beginPath(); ctx.arc(H.h[0],H.h[1],15,0,7); ctx.fill(); ctx.strokeStyle='#ddd'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(H.h[0],H.h[1]); ctx.lineTo(H.h[0],H.h[1]-70); ctx.stroke(); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.moveTo(H.h[0],H.h[1]-70); ctx.lineTo(H.h[0]+34+Math.sin(t*5)*4,H.h[1]-60); ctx.lineTo(H.h[0],H.h[1]-50); ctx.fill();
  if(!sunk){ ctx.fillStyle='rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(ball.x+3,ball.y+4,9,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(ball.x,ball.y,9,0,7); ctx.fill(); }
  if(drag&&drag.cur){ var dx=drag.x-drag.cur.x,dy=drag.y-drag.cur.y,d=Math.min(220,Math.hypot(dx,dy)),a=Math.atan2(dy,dx); aimLine(a,d); }
  if(!moving()&&!sunk&&!K.isTouch&&state==='play'&&!drag) aimLine(kAim,charging?kPow:40,!charging);
  K.drawParts(ctx); ctx.fillStyle='rgba(0,0,0,.45)'; K.rr(ctx,30,30,540,44,14); ctx.fill(); K.text(ctx,'Hoyo '+(hole+1)+'/9   Par '+H.par+'   Golpes '+strokes+'   Total '+(total||0),300,52,20,'#fff'); }
function aimLine(a,d,faint){ ctx.globalAlpha=faint?0.35:1; ctx.strokeStyle='#fff'; ctx.setLineDash([8,8]); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(ball.x+Math.cos(a)*d*1.2,ball.y+Math.sin(a)*d*1.2); ctx.stroke(); ctx.setLineDash([]); if(!faint){ ctx.fillStyle=d>160?'#ff3d6e':d>90?'#ffd23f':'#3dff8b'; ctx.fillRect(ball.x-30,ball.y+22,60*d/220,7); ctx.strokeStyle='#fff'; ctx.lineWidth=1; ctx.strokeRect(ball.x-30,ball.y+22,60,7); } ctx.globalAlpha=1; }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'⛳',title:'Mini Golf Loco',text:'9 hoyos con muros, agua, arena y aspas giratorias. Arrastra hacia atrás desde cualquier punto para apuntar y suelta para golpear. ¡Intenta hacer el par o menos!',onPlay:reset,hint:'Arrastra y suelta · teclado: ← → apuntar, mantén Espacio para cargar'});
window.__g={get state(){return state;},shoot:shoot,get hole(){return hole;},get ball(){return ball;}};
})();
