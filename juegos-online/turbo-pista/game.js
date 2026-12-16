// Turbo Pista — carreras vista cenital contra 3 rivales. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var TRACKS=[{n:'Circuito Playa',grass:'#3cb371',sand:true,pts:[[400,1500],[400,700],[700,350],[1300,400],[1600,800],[2100,500],[2600,700],[2650,1300],[2200,1650],[1500,1400],[1000,1700]]},
            {n:'Anillo Volcán',grass:'#6b3a2a',sand:false,pts:[[500,1600],[350,1000],[600,500],[1100,300],[1400,700],[1100,1000],[1500,1200],[2000,800],[2500,400],[2750,1000],[2400,1600],[1600,1750]]}];
var tr=0,S,len,path,trees,boosts,cars,me,state='menu',t=0,count,laps=3,finishOrder,raceT,ai=false;
var W=130;
function spline(p){ var out=[],n=p.length; for(var i=0;i<n;i++){ var p0=p[(i-1+n)%n],p1=p[i],p2=p[(i+1)%n],p3=p[(i+2)%n]; for(var s=0;s<1;s+=0.02){ var s2=s*s,s3=s2*s; out.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*s+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*s2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*s3),0.5*((2*p1[1])+(-p0[1]+p2[1])*s+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*s2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*s3)]); } } return out; }
function build(){ var T=TRACKS[tr]; S=spline(T.pts); len=S.length; path=new Path2D(); path.moveTo(S[0][0],S[0][1]); S.forEach(function(p){ path.lineTo(p[0],p[1]); }); path.closePath();
  trees=[]; for(var i=0;i<260;i++){ var x=K.rnd(-200,3200),y=K.rnd(0,2100); if(near(x,y,0,true).d>W) trees.push({x:x,y:y,r:K.rnd(18,38),h:K.ri(0,2)}); }
  boosts=[]; [0.18,0.45,0.72,0.9].forEach(function(f){ var i=Math.floor(f*len); boosts.push({i:i,x:S[i][0],y:S[i][1],a:ang(i)}); }); }
function ang(i){ var a=S[i],b=S[(i+3)%len]; return Math.atan2(b[1]-a[1],b[0]-a[0]); }
function near(x,y,hint,full){ var best=1e9,bi=0,from=full?0:hint-30,to=full?len:hint+30; for(var k=from;k<to;k++){ var i=(k+len)%len,dx=S[i][0]-x,dy=S[i][1]-y,d=dx*dx+dy*dy; if(d<best){best=d;bi=i;} } return {d:Math.sqrt(best),i:bi}; }
var COLS=[['#ff3d6e','Tú'],['#22e4ff','Rayo'],['#ffd23f','Chispa'],['#3dff8b','Turbo']];
function reset(){ build(); cars=[]; var a0=ang(0); for(var c=0;c<4;c++){ var bi=(len-6-Math.floor(c/2)*7)%len,px=S[bi][0],py=S[bi][1],nx=-Math.sin(a0),ny=Math.cos(a0),off=(c%2?-1:1)*30;
    cars.push({x:px+nx*off,y:py+ny*off,a:a0,v:0,i:bi,lap:0,prog:0,col:COLS[c][0],name:COLS[c][1],bot:c>0,skill:[0,0.93,0.97,0.9][c],lane:K.rnd(-30,30),done:false,ft:0,boost:0,skid:[]}); }
  me=cars[0]; count=3.5; finishOrder=[]; raceT=0; state='count'; }
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'🛑',k:'ArrowDown',pos:'r'},{l:'⚡',k:'ArrowUp'}]);
function control(c){ if(c.bot||ai&&c===me){ var look=(c.i+Math.floor(12+c.v/40))%len,tx=S[look][0]-Math.sin(ang(look))*c.lane,ty=S[look][1]+Math.cos(ang(look))*c.lane,da=Math.atan2(ty-c.y,tx-c.x)-c.a; while(da>Math.PI) da-=2*Math.PI; while(da<-Math.PI) da+=2*Math.PI;
    var curv=Math.abs(ang((c.i+25)%len)-ang(c.i)); if(curv>Math.PI) curv=2*Math.PI-curv; return {st:K.clamp(da*2.2,-1,1),gas:curv>0.7&&c.v>360?0.2:1,brake:curv>1.0&&c.v>330}; }
  var touchGas=K.isTouch&&!K.down('ArrowDown'); return {st:(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0),gas:K.down('ArrowUp','KeyW')||touchGas?1:0,brake:K.down('ArrowDown','KeyS')}; }
function physics(c,dt){ var ctl=state==='race'&&!c.done?control(c):{st:0,gas:0,brake:c.done}; var nr=near(c.x,c.y,c.i); var off=nr.d>W/2+6, max=(c.bot?560*c.skill:560)*(off?0.45:1)+(c.boost>0?220:0);
  if(nr.i<len*0.1&&c.i>len*0.9) { c.lap++; if(c===me&&c.lap>1&&c.lap<=laps) { K.sfx('coin'); msg('Vuelta '+c.lap+'/'+laps); } } if(nr.i>len*0.9&&c.i<len*0.1) c.lap--; c.i=nr.i; c.prog=c.lap*len+c.i;
  if(c.lap>laps&&!c.done){ c.done=true; finishOrder.push(c); c.ft=raceT; if(c===me) finish(); }
  c.v+=ctl.gas*520*dt; if(ctl.brake) c.v-=900*dt; c.v-=c.v*(off?2.2:0.55)*dt; c.v=K.clamp(c.v,-120,max); if(c.boost>0) c.boost-=dt;
  var turn=ctl.st*2.6*Math.min(1,Math.abs(c.v)/220)*(c.v<0?-1:1); c.a+=turn*dt; c.x+=Math.cos(c.a)*c.v*dt; c.y+=Math.sin(c.a)*c.v*dt;
  if(Math.abs(ctl.st)>0.6&&c.v>380&&!off){ c.skid.push([c.x,c.y]); if(c.skid.length>40) c.skid.shift(); } else if(c.skid.length&&Math.random()<0.3) c.skid.shift();
  boosts.forEach(function(b){ if(Math.hypot(b.x-c.x,b.y-c.y)<34&&c.boost<=0){ c.boost=1.2; if(c===me) K.sfx('power'); } });
  if(off&&c===me&&Math.random()<0.4) K.parts.push({x:c.x,y:c.y,vx:K.rnd(-40,40),vy:K.rnd(-40,40),l:0.4,m:0.4,c:TRACKS[tr].sand?'#e8c77a':'#a0522d',s:5}); }
function collide(){ for(var i=0;i<4;i++) for(var j=i+1;j<4;j++){ var a=cars[i],b=cars[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy); if(d<34&&d>0){ var p=(34-d)/2,nx=dx/d,ny=dy/d; a.x-=nx*p; a.y-=ny*p; b.x+=nx*p; b.y+=ny*p; a.v*=0.97; b.v*=0.97; if((a===me||b===me)&&Math.random()<0.2) K.tone(120,0.05,'square',0.08); } } }
var M=null; function msg(s){ M={s:s,l:1.6}; }
function place(c){ var arr=cars.slice().sort(function(a,b){ if(a.done&&b.done) return a.ft-b.ft; if(a.done) return -1; if(b.done) return 1; return b.prog-a.prog; }); return arr.indexOf(c)+1; }
function finish(){ var p=place(me); K.sfx(p===1?'win':'click'); var tt=raceT.toFixed(2),b=K.best('tp-'+tr,+tt,true); if(p===1) K.burst(480,300,80,'#ffd23f',500,1.2,8);
  setTimeout(function(){ state='end'; K.menu({big:['🏆','🥈','🥉','🏁'][p-1],title:p===1?'¡Victoria!':'Has llegado '+p+'º',text:'Tiempo: <b>'+tt+' s</b>'+(b.record?' · 🏆 ¡Récord del circuito!':' · Récord: '+(b.best||'-')+' s'),btn:'↻ Revancha',onPlay:reset,extra:trackBtns(),bind:bindTracks}); },1200); }
function trackBtns(){ return '<div class="modes">'+TRACKS.map(function(T,i){ return '<button type="button" class="btn2 tk'+(i===tr?' on':'')+'" data-t="'+i+'">'+(i?'🌋 ':'🏖️ ')+T.n+'</button>'; }).join('')+'</div>'; }
function bindTracks(ov){ ov.querySelectorAll('.tk').forEach(function(b){ b.onclick=function(){ tr=+b.dataset.t; build(); ov.querySelectorAll('.tk').forEach(function(x){ x.classList.toggle('on',x===b); }); K.sfx('click'); }; }); }
function car(c){ ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.a); ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,-20,-11,44,26,8); ctx.fill();
  ctx.fillStyle='#14052b'; [[-14,-14],[10,-14],[-14,10],[10,10]].forEach(function(w){ ctx.fillRect(w[0],w[1],10,5); });
  var g=ctx.createLinearGradient(0,-12,0,12); g.addColorStop(0,'#fff'); g.addColorStop(0.3,c.col); g.addColorStop(1,c.col); ctx.fillStyle=g; K.rr(ctx,-22,-11,44,22,9); ctx.fill();
  ctx.fillStyle='rgba(20,5,43,.75)'; K.rr(ctx,-4,-8,12,16,4); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(-20,-2,40,4); ctx.fillStyle='#ffd23f'; ctx.fillRect(18,-9,4,5); ctx.fillRect(18,4,4,5);
  if(c.boost>0){ ctx.fillStyle='#22e4ff'; ctx.beginPath(); ctx.moveTo(-22,-6); ctx.lineTo(-40-Math.random()*14,0); ctx.lineTo(-22,6); ctx.fill(); } ctx.restore(); }
function draw(dt){ K.base(); var T=TRACKS[tr]; ctx.fillStyle=T.grass; ctx.fillRect(0,0,960,600); var cx=me?me.x:S[0][0],cy=me?me.y:S[0][1],zoom=0.9;
  ctx.save(); K.applyShake(ctx,dt); ctx.translate(480,320); ctx.scale(zoom,zoom); ctx.translate(-cx-(me?Math.cos(me.a)*me.v*0.25:0),-cy-(me?Math.sin(me.a)*me.v*0.25:0));
  ctx.fillStyle='rgba(255,255,255,.05)'; for(var gx=Math.floor((cx-700)/80)*80;gx<cx+700;gx+=80) for(var gy=Math.floor((cy-500)/80)*80;gy<cy+500;gy+=80) if(((gx+gy)/80)%2===0) ctx.fillRect(gx,gy,80,80);
  ctx.lineJoin='round'; ctx.lineCap='round'; if(T.sand){ ctx.strokeStyle='#e8c77a'; ctx.lineWidth=W+70; ctx.stroke(path); }
  ctx.strokeStyle='#fff'; ctx.lineWidth=W+16; ctx.stroke(path); ctx.strokeStyle='#ff3d3d'; ctx.setLineDash([30,30]); ctx.stroke(path); ctx.setLineDash([]);
  ctx.strokeStyle='#4a4a5e'; ctx.lineWidth=W; ctx.stroke(path); ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=3; ctx.setLineDash([26,30]); ctx.stroke(path); ctx.setLineDash([]);
  var a0=ang(0); ctx.save(); ctx.translate(S[0][0],S[0][1]); ctx.rotate(a0+Math.PI/2); for(var q=0;q<10;q++) for(var r=0;r<2;r++){ ctx.fillStyle=(q+r)%2?'#fff':'#14052b'; ctx.fillRect(-W/2+q*W/10,-10+r*10,W/10,10); } ctx.restore();
  boosts.forEach(function(b){ ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.a); ctx.fillStyle='rgba(34,228,255,'+(0.5+0.3*Math.sin(t*10))+')'; for(var k=0;k<3;k++){ ctx.beginPath(); ctx.moveTo(-20+k*14,-18); ctx.lineTo(-8+k*14,0); ctx.lineTo(-20+k*14,18); ctx.lineTo(-26+k*14,18); ctx.lineTo(-14+k*14,0); ctx.lineTo(-26+k*14,-18); ctx.fill(); } ctx.restore(); });
  if(cars){ cars.forEach(function(c){ ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=5; ctx.beginPath(); c.skid.forEach(function(p,i){ if(i) ctx.lineTo(p[0],p[1]); else ctx.moveTo(p[0],p[1]); }); ctx.stroke(); }); cars.slice().reverse().forEach(car); }
  trees.forEach(function(tr2){ if(Math.abs(tr2.x-cx)>800||Math.abs(tr2.y-cy)>560) return; ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(tr2.x+8,tr2.y+8,tr2.r,0,7); ctx.fill(); ctx.fillStyle=T.sand?['#1e8f4e','#2fbf62','#14a37a'][tr2.h]:['#3a2a20','#5a3a2a','#ff6b2e'][tr2.h]; ctx.beginPath(); ctx.arc(tr2.x,tr2.y,tr2.r,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(tr2.x-tr2.r*0.3,tr2.y-tr2.r*0.3,tr2.r*0.4,0,7); ctx.fill(); });
  K.drawParts(ctx); ctx.restore();
  ctx.save(); ctx.translate(800,430); ctx.scale(0.048,0.048); ctx.fillStyle='rgba(0,0,0,.45)'; ctx.fillRect(-300,-100,3500,2300); ctx.strokeStyle='#fff'; ctx.lineWidth=90; ctx.stroke(path); if(cars) cars.forEach(function(c){ ctx.fillStyle=c.col; ctx.beginPath(); ctx.arc(c.x,c.y,c===me?110:80,0,7); ctx.fill(); }); ctx.restore();
  if(me){ ctx.fillStyle='rgba(0,0,0,.4)'; K.rr(ctx,12,12,250,92,16); ctx.fill(); K.text(ctx,'Pos '+place(me)+'/4',90,38,28,'#ffd23f'); K.text(ctx,'Vuelta '+Math.max(1,Math.min(laps,me.lap))+'/'+laps,200,38,18,'#fff'); K.text(ctx,Math.round(Math.max(0,me.v)/3.2)+' km/h',90,78,22,'#22e4ff'); K.text(ctx,raceT.toFixed(1)+' s',200,78,18,'#fff'); }
  if(state==='count'){ var n=Math.ceil(count-0.5); K.text(ctx,n>0?String(n):'¡YA!',480,240,110,n>0?'#ffd23f':'#3dff8b'); }
  if(M&&M.l>0){ ctx.globalAlpha=Math.min(1,M.l); K.text(ctx,M.s,480,170,48,'#fff'); ctx.globalAlpha=1; M.l-=dt; } }
var lastN=4;
K.loop(function(dt){ t+=dt; if(cars&&(K.playing||ai)){ if(state==='count'){ count-=dt; var n=Math.ceil(count-0.5); if(n!==lastN){ lastN=n; K.tone(n>0?440:880,0.2,'square',0.12); } if(count<=0.5){ state='race'; } }
    if(state==='race'||state==='end'){ raceT+=state==='race'&&!me.done?dt:0; cars.forEach(function(c){ physics(c,dt); }); collide(); } }
  K.stepParts(dt,0); draw(dt); });
build(); reset(); state='menu';
K.menu({big:'🏎️',title:'Turbo Pista',text:'Carrera a 3 vueltas contra Rayo, Chispa y Turbo. Pisa las flechas azules para un turbo y no te salgas a la arena.',extra:trackBtns(),bind:bindTracks,onPlay:reset,hint:'↑ acelerar · ← → girar · ↓ frenar · en el móvil acelera solo'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get state(){return state;},get me(){return me;},place:function(){return place(me);}};
})();
