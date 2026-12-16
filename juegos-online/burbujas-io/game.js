// Burbujas.io — come y crece contra bots. Código y gráficos propios. Partida local: los rivales son bots.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var WS=3200,cells,food,viruses,me,state='menu',t=0,mouse={x:480,y:300},cam={x:1600,y:1600,z:1},ai=false,best=0,startT=0,killed=0;
var NAMES=['Pompón','Gelatina','Nube','Chispa','Mochi','Burbu','Rayo','Kiwi','Coco','Nébula','Pixel','Lima','Tofu','Menta','Brisa','Cometa'];
function R(m){ return Math.sqrt(m)*4.2; }
function newCell(name,col,bot,m){ return {x:K.rnd(200,WS-200),y:K.rnd(200,WS-200),m:m||K.rnd(12,40),name:name,col:col,bot:bot,vx:0,vy:0,tx:0,ty:0,think:0,id:Math.random(),split:0}; }
function reset(){ cells=[]; food=[]; viruses=[]; killed=0; for(var i=0;i<700;i++) food.push(newFood()); for(var v=0;v<14;v++) viruses.push({x:K.rnd(300,WS-300),y:K.rnd(300,WS-300),m:110});
  me=[newCell('Tú','hsl(330,95%,60%)',false,20)]; for(var b=0;b<15;b++){ var nc=newCell(NAMES[b],'hsl('+(b*24)+',90%,58%)',true,K.rnd(10,90)); while(Math.hypot(nc.x-me[0].x,nc.y-me[0].y)<650){ nc.x=K.rnd(200,WS-200); nc.y=K.rnd(200,WS-200); } cells.push(nc); } state='play'; best=0; startT=t; }
function newFood(){ return {x:K.rnd(20,WS-20),y:K.rnd(20,WS-20),c:'hsl('+K.ri(0,359)+',95%,62%)',r:K.rnd(4,7)}; }
cv.addEventListener('pointermove',function(e){ var p=K.pos(e); mouse.x=p.x; mouse.y=p.y; ai=false; }); cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); mouse.x=p.x; mouse.y=p.y; ai=false; });
K.on('Space',function(){ split(); }); K.on('KeyW',function(){ eject(); }); K.pad([{l:'💨',k:'KeyW'},{l:'✂️',k:'Space',pos:'r'}]);
function all(){ return me.concat(cells); }
function split(){ if(state!=='play') return; var add=[]; me.forEach(function(c){ if(c.m>=36&&me.length+add.length<8){ c.m/=2; var a=Math.atan2(c.ty-c.y,c.tx-c.x); var n=Object.assign({},c,{id:Math.random(),vx:Math.cos(a)*900,vy:Math.sin(a)*900,split:10}); c.split=10; add.push(n); } }); if(add.length){ me=me.concat(add); K.sfx('pop'); } }
function eject(){ if(state!=='play') return; me.forEach(function(c){ if(c.m>30){ c.m-=6; var a=Math.atan2(c.ty-c.y,c.tx-c.x); food.push({x:c.x+Math.cos(a)*(R(c.m)+14),y:c.y+Math.sin(a)*(R(c.m)+14),c:c.col,r:9,vx:Math.cos(a)*600,vy:Math.sin(a)*600,m:5}); } }); }
function speedOf(m){ return 260*Math.pow(m,-0.22)*2.2; }
function botThink(c){ var r=R(c.m),best=null,bs=-1e9; var threat=null,td=1e9; all().forEach(function(o){ if(o===c) return; var d=Math.hypot(o.x-c.x,o.y-c.y); if(d>600) return; if(o.m>c.m*1.15&&d<td){ td=d; threat=o; } if(c.m>o.m*1.15){ var s=o.m/d*40; if(s>bs){ bs=s; best=o; } } });
  if(threat&&td<R(threat.m)+250){ c.tx=c.x-(threat.x-c.x); c.ty=c.y-(threat.y-c.y); return; } if(best){ c.tx=best.x; c.ty=best.y; return; }
  var bf=null,bd=1e9; for(var i=0;i<food.length;i+=3){ var f=food[i],d=Math.abs(f.x-c.x)+Math.abs(f.y-c.y); if(d<bd){ bd=d; bf=f; } } if(bf){ c.tx=bf.x; c.ty=bf.y; } }
function move(c,dt){ var dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy),sp=speedOf(c.m); if(d>5){ c.x+=dx/d*Math.min(sp,d*3)*dt; c.y+=dy/d*Math.min(sp,d*3)*dt; } c.x+=c.vx*dt; c.y+=c.vy*dt; c.vx*=Math.pow(0.02,dt); c.vy*=Math.pow(0.02,dt); var r=R(c.m); c.x=K.clamp(c.x,r,WS-r); c.y=K.clamp(c.y,r,WS-r); if(c.m>40) c.m-=c.m*0.002*dt; if(c.split>0) c.split-=dt; }
function step(dt){ var mm=me.reduce(function(a,c){return a+c.m;},0),cx=me.reduce(function(a,c){return a+c.x*c.m;},0)/mm,cy=me.reduce(function(a,c){return a+c.y*c.m;},0)/mm;
  if(ai){ var fake={x:cx,y:cy,m:Math.max.apply(null,me.map(function(c){return c.m;}))}; botThink(fake); me.forEach(function(c){ c.tx=fake.tx; c.ty=fake.ty; }); }
  else me.forEach(function(c){ c.tx=cx+(mouse.x-480)/cam.z; c.ty=cy+(mouse.y-300)/cam.z; });
  cells.forEach(function(c){ c.think-=dt; if(c.think<=0){ c.think=K.rnd(0.2,0.5); botThink(c); } }); all().forEach(function(c){ move(c,dt); });
  for(var i=0;i<me.length;i++) for(var j=i+1;j<me.length;j++){ var a=me[i],b=me[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,rs=R(a.m)+R(b.m); if(d<rs){ if(a.split<=0&&b.split<=0){ if(d<Math.max(R(a.m),R(b.m))*0.6){ a.m+=b.m; me.splice(j,1); j--; } } else { var p=(rs-d)/2; a.x-=dx/d*p; a.y-=dy/d*p; b.x+=dx/d*p; b.y+=dy/d*p; } } }
  food.forEach(function(f){ if(f.vx){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vx*=Math.pow(0.01,dt); f.vy*=Math.pow(0.01,dt); if(Math.abs(f.vx)<5) f.vx=0; } });
  var A=all(); A.forEach(function(c){ var r=R(c.m); for(var k=food.length-1;k>=0;k--){ var f=food[k]; if(Math.abs(f.x-c.x)<r&&Math.abs(f.y-c.y)<r&&(f.x-c.x)*(f.x-c.x)+(f.y-c.y)*(f.y-c.y)<r*r){ c.m+=f.m||1; food.splice(k,1); if(!c.bot&&Math.random()<0.3) K.tone(900+Math.random()*400,0.03,'sine',0.04); } } });
  while(food.length<700) food.push(newFood());
  viruses.forEach(function(v){ A.forEach(function(c){ if(c.m>v.m*1.1&&Math.hypot(c.x-v.x,c.y-v.y)<R(c.m)){ if(!c.bot&&me.length<8){ var pieces=Math.min(8-me.length+1,5),pm=c.m/pieces; c.m=pm; c.split=8; for(var q=1;q<pieces;q++){ var an=q/pieces*Math.PI*2; me.push(Object.assign({},c,{id:Math.random(),vx:Math.cos(an)*700,vy:Math.sin(an)*700,split:8})); } K.sfx('boom'); } else if(c.bot){ c.m*=0.55; } v.x=K.rnd(300,WS-300); v.y=K.rnd(300,WS-300); } }); });
  A=all(); for(var x=0;x<A.length;x++) for(var y=0;y<A.length;y++){ var p1=A[x],p2=A[y]; if(p1===p2||p1.dead||p2.dead) continue; if(!p1.bot&&!p2.bot) continue; if(p1.m>p2.m*1.15){ var dd=Math.hypot(p1.x-p2.x,p1.y-p2.y); if(dd<R(p1.m)-R(p2.m)*0.4){ p1.m+=p2.m; p2.dead=true; if(!p1.bot){ killed++; K.sfx('coin'); K.burst((p2.x-cam.x)*cam.z+480,(p2.y-cam.y)*cam.z+300,20,p2.col,200,0.6,6); } } } }
  cells=cells.filter(function(c){ return !c.dead; }); me=me.filter(function(c){ return !c.dead; });
  while(cells.length<15){ var nc=newCell(NAMES[Math.floor(Math.random()*NAMES.length)],'hsl('+K.ri(0,359)+',90%,58%)',true,K.rnd(10,30)); if(me.every(function(c){ return Math.hypot(c.x-nc.x,c.y-nc.y)>600; })) cells.push(nc); }
  if(!me.length){ state='over'; K.sfx('lose'); var b=K.best('bi',Math.round(best)); K.menu({big:'🫧',title:'¡Te han comido!',text:'Masa máxima: <b>'+Math.round(best)+'</b> · Rivales comidos: '+killed+' · Tiempo: '+Math.round(t-startT)+' s'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Volver a jugar',onPlay:reset}); return; }
  mm=me.reduce(function(a,c){return a+c.m;},0); best=Math.max(best,mm); cx=me.reduce(function(a,c){return a+c.x*c.m;},0)/mm; cy=me.reduce(function(a,c){return a+c.y*c.m;},0)/mm; cam.x+=(cx-cam.x)*Math.min(1,dt*6); cam.y+=(cy-cam.y)*Math.min(1,dt*6); var tz=Math.max(0.35,Math.min(1.2,1.6/Math.pow(mm,0.17))); cam.z+=(tz-cam.z)*dt*2; }
function blob(c){ var r=R(c.m); ctx.fillStyle=c.col; ctx.beginPath(); var n=24; for(var i=0;i<=n;i++){ var a=i/n*Math.PI*2,w=1+Math.sin(a*5+t*4+c.id*20)*0.025; ctx.lineTo(c.x+Math.cos(a)*r*w,c.y+Math.sin(a)*r*w); } ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.2)'; ctx.lineWidth=Math.max(3,r*0.08); ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(c.x-r*0.35,c.y-r*0.4,r*0.3,r*0.18,-0.6,0,7); ctx.fill();
  if(r>22){ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(c.x-r*0.25,c.y-r*0.05,r*0.16,0,7); ctx.arc(c.x+r*0.25,c.y-r*0.05,r*0.16,0,7); ctx.fill(); ctx.fillStyle='#14052b'; var lx=(c.tx-c.x),ly=(c.ty-c.y),ll=Math.hypot(lx,ly)||1; ctx.beginPath(); ctx.arc(c.x-r*0.25+lx/ll*r*0.06,c.y-r*0.05+ly/ll*r*0.06,r*0.08,0,7); ctx.arc(c.x+r*0.25+lx/ll*r*0.06,c.y-r*0.05+ly/ll*r*0.06,r*0.08,0,7); ctx.fill(); }
  K.text(ctx,c.name,c.x,c.y+r*0.35,Math.max(12,r*0.3),'#fff'); }
function draw(dt){ K.base(); ctx.fillStyle='#f4f0ff'; ctx.fillRect(0,0,960,600); ctx.save(); ctx.translate(480,300); ctx.scale(cam.z,cam.z); ctx.translate(-cam.x,-cam.y);
  ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,WS,WS); ctx.strokeStyle='rgba(123,47,247,.09)'; ctx.lineWidth=2; var x0=Math.max(0,Math.floor((cam.x-480/cam.z)/50)*50),x1=Math.min(WS,cam.x+480/cam.z),y0=Math.max(0,Math.floor((cam.y-300/cam.z)/50)*50),y1=Math.min(WS,cam.y+300/cam.z);
  for(var x=x0;x<=x1;x+=50){ ctx.beginPath(); ctx.moveTo(x,y0); ctx.lineTo(x,y1); ctx.stroke(); } for(var y=y0;y<=y1;y+=50){ ctx.beginPath(); ctx.moveTo(x0,y); ctx.lineTo(x1,y); ctx.stroke(); }
  ctx.strokeStyle='#ff3d6e'; ctx.lineWidth=12; ctx.strokeRect(0,0,WS,WS);
  if(food) food.forEach(function(f){ if(Math.abs(f.x-cam.x)>500/cam.z||Math.abs(f.y-cam.y)>320/cam.z) return; ctx.fillStyle=f.c; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,7); ctx.fill(); });
  if(cells){ all().sort(function(a,b){ return a.m-b.m; }).forEach(blob); }
  if(viruses) viruses.forEach(function(v){ var r=R(v.m); ctx.fillStyle='#3dff8b'; ctx.strokeStyle='#1fa85a'; ctx.lineWidth=4; ctx.beginPath(); for(var i=0;i<=40;i++){ var a=i/40*Math.PI*2+t*0.3,rr=r*(i%2?0.9:1.05); ctx.lineTo(v.x+Math.cos(a)*rr,v.y+Math.sin(a)*rr); } ctx.fill(); ctx.stroke(); });
  ctx.restore(); K.drawParts(ctx);
  if(cells&&me.length){ var lb=all().map(function(c){ return c; }); var groups={}; lb.forEach(function(c){ var k=c.bot?c.id:'me'; if(!groups[k]) groups[k]={n:c.name,m:0,me:!c.bot}; groups[k].m+=c.m; }); var arr=Object.keys(groups).map(function(k){ return groups[k]; }).sort(function(a,b){ return b.m-a.m; });
    ctx.fillStyle='rgba(20,5,43,.65)'; K.rr(ctx,770,12,178,222,14); ctx.fill(); K.text(ctx,'🏆 Clasificación',859,32,17,'#ffd23f'); var mine=arr.findIndex(function(a){return a.me;});
    arr.slice(0,8).forEach(function(a,i){ K.text(ctx,(i+1)+'. '+a.n+'  '+Math.round(a.m),782,58+i*21,15,a.me?'#ff6bd6':'#fff','left','Nunito,sans-serif'); }); if(mine>=8) K.text(ctx,(mine+1)+'. Tú  '+Math.round(arr[mine].m),782,58+8*21,15,'#ff6bd6','left','Nunito,sans-serif');
    var mm=me.reduce(function(a,c){return a+c.m;},0); ctx.fillStyle='rgba(20,5,43,.65)'; K.rr(ctx,12,12,220,44,14); ctx.fill(); K.text(ctx,'Masa '+Math.round(mm)+' · 🍽 '+killed,122,34,20,'#fff');
    ctx.fillStyle='rgba(20,5,43,.55)'; ctx.fillRect(12,476,112,112); ctx.fillStyle='#ff6bd6'; me.forEach(function(c){ ctx.beginPath(); ctx.arc(12+c.x/WS*112,476+c.y/WS*112,3,0,7); ctx.fill(); }); } }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)) step(dt); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🫧',title:'Burbujas.io',text:'Eres una burbuja hambrienta. Come puntos de colores y burbujas más pequeñas, y huye de las grandes. Los pinchos verdes te dividen. Partida contra 15 bots.',onPlay:reset,hint:'Ratón/dedo para moverte · Espacio dividirte · W soltar masa'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get state(){return state;},mass:function(){ return me.reduce(function(a,c){return a+c.m;},0); }};
})();
