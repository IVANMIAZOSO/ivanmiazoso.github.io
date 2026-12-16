// Cruza la Calle — cruza carreteras y ríos sin fin. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,800);
var C=54,COLS=10,P,rows,cam,score,state='menu',t=0,idle;
function mkRow(i){ if(i<3) return {k:'grass',trees:[],items:[],sp:0,cd:0}; var r=Math.random(),k=r<0.42?'road':r<0.7?'river':r<0.82?'rail':'grass',row={k:k,items:[],trees:[],sp:K.rnd(60,150+Math.min(150,i*2))*(Math.random()<0.5?-1:1),cd:0};
  if(k==='grass') for(var x=0;x<COLS;x++) if(Math.random()<0.2) row.trees.push(x);
  if(k==='road'){ var n=K.ri(1,3),w=Math.random()<0.25?2.2:1.3; for(var j=0;j<n;j++) row.items.push({x:j*(COLS*C/n)+K.rnd(0,60),w:w*C,c:['#ff3d6e','#22e4ff','#ffd23f','#b24bff'][K.ri(0,3)]}); }
  if(k==='river'){ var m=K.ri(2,3),lw=K.rnd(2,3.2); for(var q=0;q<m;q++) row.items.push({x:q*(COLS*C/m),w:lw*C}); row.sp*=0.7; }
  if(k==='rail'){ row.sp=Math.sign(row.sp)*900; row.cd=K.rnd(2,5); } return row; }
function reset(){ P={x:4,y:0,dx:4,dy:0,hop:0,dead:false}; rows=[]; for(var i=0;i<30;i++) rows.push(mkRow(i)); cam=0; score=0; idle=0; state='play'; }
function row(y){ while(rows.length<=y+20) rows.push(mkRow(rows.length)); return rows[y]; }
function move(dx,dy){ if(state!=='play'||P.hop>0) return; var nx=P.x+dx,ny=Math.max(0,P.y+dy); if(nx<0||nx>=COLS) return; var r=row(ny); if(r.trees.indexOf(Math.round(nx))>=0) return; P.dx=P.x; P.dy=P.y; P.x=nx; P.y=ny; P.hop=1; idle=0; K.tone(500+dy*80,0.04,'square',0.06); if(P.y>score) score=P.y; }
[['ArrowUp',0,1],['KeyW',0,1],['ArrowDown',0,-1],['KeyS',0,-1],['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0]].forEach(function(a){ K.on(a[0],function(){ move(a[1],a[2]); }); });
K.swipe(document.getElementById('stage'),function(d){ if(d==='up') move(0,1); if(d==='down') move(0,-1); if(d==='left') move(-1,0); if(d==='right') move(1,0); });
cv.addEventListener('click',function(e){ if(!K.isTouch) return; }); cv.addEventListener('pointerup',function(e){ if(e.pointerType==='touch') return; });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function sy(y){ return 800-120-(y*C-cam); }
function die(why){ if(state!=='play') return; state='over'; K.sfx(why==='agua'?'pop':'hit'); K.shake(10,0.3); var b=K.best('cc',score); setTimeout(function(){ K.menu({big:why==='agua'?'💦':why==='águila'?'🦅':'🚗',title:why==='agua'?'¡Al agua!':why==='águila'?'¡Te ha llevado el águila!':'¡Atropellado!',text:'Pasos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Cruzar otra vez',onPlay:reset}); },600); }
function step(dt){ var W=COLS*C; if(P.hop>0) P.hop=Math.max(0,P.hop-dt*9); idle+=dt; if(idle>8) die('águila');
  for(var y=Math.max(0,P.y-6);y<P.y+16;y++){ var r=row(y); r.items.forEach(function(it){ it.x+=r.sp*dt; if(r.sp>0&&it.x>W+40) it.x-=W+it.w+80; if(r.sp<0&&it.x<-it.w-40) it.x+=W+it.w+80; });
    if(r.k==='rail'){ r.cd-=dt; if(r.cd<=0&&!r.items.length){ r.items.push({x:r.sp>0?-900:W+100,w:800}); } if(r.items.length&&(r.items[0].x>W+300||r.items[0].x<-1200)){ r.items=[]; r.cd=K.rnd(3,6); } } }
  if(P.hop===0){ var cr=row(P.y),px=P.x*C+C/2; if(cr.k==='road'||cr.k==='rail') cr.items.forEach(function(it){ if(px>it.x+4&&px<it.x+it.w-4) die('coche'); });
    if(cr.k==='river'){ var on=cr.items.find(function(it){ return px>it.x&&px<it.x+it.w; }); if(!on) die('agua'); else { P.x+=cr.sp*dt/C; if(P.x<-0.4||P.x>COLS-0.6) die('agua'); } } }
  var target=P.y*C-200; cam+=(Math.max(cam,target)-cam)*Math.min(1,dt*3)+dt*8; if(sy(P.y)>820) die('águila'); }
function draw(dt){ K.base(); ctx.fillStyle='#6fd36a'; ctx.fillRect(0,0,540,800); if(!rows) return; ctx.save(); K.applyShake(ctx,dt);
  var y0=Math.max(0,Math.floor((cam-200)/C)); for(var y=y0;y<y0+20;y++){ var r=row(y),Y=sy(y)-C;
    ctx.fillStyle=r.k==='road'?'#4a4a5e':r.k==='river'?'#3aa8ff':r.k==='rail'?'#8a7a6a':(y%2?'#7be074':'#6fd36a'); ctx.fillRect(0,Y,540,C);
    if(r.k==='road'){ ctx.fillStyle='rgba(255,255,255,.5)'; for(var x=0;x<540;x+=60) ctx.fillRect(x+10,Y+C/2-2,30,4); }
    if(r.k==='rail'){ ctx.fillStyle='#5a3a2a'; for(var x2=0;x2<540;x2+=24) ctx.fillRect(x2,Y+8,10,C-16); ctx.fillStyle='#ccc'; ctx.fillRect(0,Y+14,540,4); ctx.fillRect(0,Y+C-18,540,4); if(r.cd<1&&!r.items.length&&Math.floor(t*8)%2){ ctx.fillStyle='#ff3d3d'; ctx.beginPath(); ctx.arc(20,Y+C/2,8,0,7); ctx.fill(); } }
    if(r.k==='river'){ ctx.fillStyle='rgba(255,255,255,.25)'; for(var w=0;w<6;w++) ctx.fillRect((w*97+t*30*Math.sign(r.sp))%540,Y+12+(w%3)*12,18,3); }
    r.trees.forEach(function(tx){ ctx.fillStyle='#7a4a2a'; ctx.fillRect(tx*C+22,Y+30,10,20); ctx.fillStyle='#1f8a3a'; ctx.beginPath(); ctx.arc(tx*C+27,Y+24,20,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(tx*C+20,Y+18,7,0,7); ctx.fill(); });
    r.items.forEach(function(it){ if(r.k==='river'){ ctx.fillStyle='#a0642f'; K.rr(ctx,it.x,Y+8,it.w,C-16,12); ctx.fill(); ctx.fillStyle='#c98a4a'; ctx.fillRect(it.x+8,Y+16,it.w-16,4); }
      else if(r.k==='rail'){ ctx.fillStyle='#ff3d6e'; K.rr(ctx,it.x,Y+4,it.w,C-8,8); ctx.fill(); ctx.fillStyle='#fff'; for(var wq=it.x+20;wq<it.x+it.w-20;wq+=50) ctx.fillRect(wq,Y+12,30,14); }
      else { ctx.fillStyle=it.c; K.rr(ctx,it.x,Y+8,it.w,C-16,10); ctx.fill(); ctx.fillStyle='rgba(20,5,43,.6)'; var fx=r.sp>0?it.x+it.w-24:it.x+8; ctx.fillRect(fx,Y+14,16,C-28); ctx.fillStyle='#14052b'; ctx.fillRect(it.x+10,Y+4,14,6); ctx.fillRect(it.x+it.w-24,Y+4,14,6); ctx.fillRect(it.x+10,Y+C-10,14,6); ctx.fillRect(it.x+it.w-24,Y+C-10,14,6); } }); }
  if(P){ var e=1-P.hop,px=(P.dx+(P.x-P.dx)*e)*C+C/2,py=sy(P.dy+(P.y-P.dy)*e)-C/2-Math.sin(P.hop*Math.PI)*18; ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(px,sy(P.y)-C/2+16,16,6,0,0,7); ctx.fill(); ctx.fillStyle='#fff'; K.rr(ctx,px-16,py-18,32,32,8); ctx.fill(); ctx.fillStyle='#ff3d3d'; ctx.fillRect(px-4,py-26,8,8); ctx.fillStyle='#ff9a2e'; ctx.fillRect(px-4,py-2,8,6); ctx.fillStyle='#14052b'; ctx.fillRect(px-10,py-10,4,4); ctx.fillRect(px+6,py-10,4,4); }
  ctx.restore(); K.text(ctx,String(score||0),30,40,40,'#fff','left'); K.text(ctx,'Récord '+(K.load('best-cc',0)||0),30,76,16,'#fff','left'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
reset(); state='menu';
K.menu({big:'🐔',title:'Cruza la Calle',text:'Ayuda a la gallina a avanzar: esquiva coches y trenes, salta sobre los troncos del río y no te quedes quieta o vendrá el águila.',onPlay:reset,hint:'Flechas/WASD o desliza el dedo'});
window.__g={get score(){return score;},move:move,get state(){return state;}};
})();
