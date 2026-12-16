// Rompe Ladrillos Neón — código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,600);
var pad,balls,bricks,caps,lasers,lives,score,level,stuck,t=0,state='menu',combo=0,ai=false;
var COLS=['#ff3d6e','#ff9a2e','#ffd23f','#3dff8b','#22e4ff','#7b5cff','#f107a3'];
var LV=[["..........","1111111111","2222222222","3333333333","4444444444","5555555555"],
 ["7........7","77......77","3S3S33S3S3","..444444..","..5....5..","1111111111"],
 ["..1....1..",".121..121.","12321123211","..2....2..","SSSS..SSSS","4444444444"],
 ["6666666666","6........6","6.333333.6","6.3SSSS3.6","6.333333.6","6........6","6666666666"],
 ["1.2.3.4.5.",".1.2.3.4.5","5.4.3.2.1.",".5.4.3.2.1","SSSSSSSSSS","7777777777"]];
var CAPS={W:['↔','#22e4ff','Pala ancha'],M:['✦','#ffd23f','Multibola'],L:['⚡','#ff3d6e','Láser'],S:['🐢','#3dff8b','Bola lenta'],V:['❤','#ff6bd6','Vida extra']};
function build(){ var L=LV[(level-1)%LV.length],rows=L.length; bricks=[]; var bw=72,bh=26,ox=(800-10*bw)/2; for(var r=0;r<rows;r++) for(var c=0;c<10;c++){ var ch=L[r][c]; if(!ch||ch==='.') continue;
    var hard=ch==='S'?-1:ch==='6'?2:1; bricks.push({x:ox+c*bw,y:70+r*bh,w:bw-4,h:bh-4,c:ch==='S'?'#aab':COLS[(parseInt(ch)||1)-1],hp:hard<0?2:hard+(level>5?1:0),steel:ch==='S',hit:0}); } }
function newBall(){ return {x:pad.x,y:pad.y-14,vx:0,vy:0,r:8,sp:390+level*22,trail:[]}; }
function reset(){ lives=3; score=0; level=1; start(); }
function start(){ pad={x:400,y:560,w:110,tw:110,wide:0,laser:0,slow:0}; balls=[newBall()]; caps=[]; lasers=[]; stuck=true; build(); state='play'; combo=0; }
function launch(){ if(!stuck) return; stuck=false; var b=balls[0],a=-Math.PI/2+K.rnd(-0.4,0.4); b.vx=Math.cos(a)*b.sp; b.vy=Math.sin(a)*b.sp; K.sfx('jump'); }
var mx=null; cv.addEventListener('pointermove',function(e){ mx=K.pos(e).x; ai=false; }); cv.addEventListener('pointerdown',function(e){ mx=K.pos(e).x; ai=false; if(state==='play'){ launch(); shoot(); } });
K.on('Space',function(){ if(state==='play'){ ai=false; launch(); shoot(); } });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'🚀',k:'Space',pos:'r'}]);
function shoot(){ if(pad.laser>0&&!stuck){ lasers.push({x:pad.x-pad.w/2+8,y:pad.y-10},{x:pad.x+pad.w/2-8,y:pad.y-10}); K.sfx('shoot'); } }
function hitBrick(br,ball){ if(br.steel&&level<4){ br.hit=0.2; K.tone(900,0.05,'square',0.06); return; } br.hp--; br.hit=0.2; if(br.hp<=0){ combo++; score+=10*combo; K.burst(br.x+br.w/2,br.y+br.h/2,14,br.c,260,0.6,6); K.tone(400+Math.min(combo,12)*60,0.08,'square',0.09);
    bricks.splice(bricks.indexOf(br),1); if(Math.random()<0.16){ var ks=Object.keys(CAPS); caps.push({x:br.x+br.w/2,y:br.y,k:ks[Math.floor(Math.random()*ks.length)]}); } } else K.tone(700,0.05,'triangle',0.08); }
function step(dt){ var sp=650*dt; if(K.down('ArrowLeft','KeyA')){ pad.x-=sp; mx=null; ai=false; } if(K.down('ArrowRight','KeyD')){ pad.x+=sp; mx=null; ai=false; }
  if(ai){ var tb=balls.reduce(function(a,b){ return b.y>a.y?b:a; },balls[0]); mx=tb.x+Math.sin(t*2)*20; if(stuck&&t%2<dt*2) launch(); }
  if(mx!=null) pad.x+=(mx-pad.x)*Math.min(1,dt*18); pad.tw=pad.wide>0?170:110; pad.w+=(pad.tw-pad.w)*dt*8; pad.x=K.clamp(pad.x,pad.w/2,800-pad.w/2);
  ['wide','laser','slow'].forEach(function(k){ if(pad[k]>0) pad[k]-=dt; });
  for(var i=balls.length-1;i>=0;i--){ var b=balls[i]; if(stuck){ b.x=pad.x; b.y=pad.y-16; continue; } var sm=pad.slow>0?0.65:1,n=4;
    for(var s=0;s<n;s++){ b.x+=b.vx*dt*sm/n; b.y+=b.vy*dt*sm/n;
      if(b.x<b.r){ b.x=b.r; b.vx=Math.abs(b.vx); } if(b.x>800-b.r){ b.x=800-b.r; b.vx=-Math.abs(b.vx); } if(b.y<b.r+40){ b.y=b.r+40; b.vy=Math.abs(b.vy); }
      if(b.vy>0&&b.y+b.r>pad.y-8&&b.y<pad.y+10&&Math.abs(b.x-pad.x)<pad.w/2+b.r){ var off=(b.x-pad.x)/(pad.w/2),a=-Math.PI/2+off*1.05,v=Math.hypot(b.vx,b.vy)*1.01; b.vx=Math.cos(a)*v; b.vy=Math.sin(a)*v; b.y=pad.y-8-b.r; combo=0; K.tone(260,0.06,'square',0.1); }
      for(var j=0;j<bricks.length;j++){ var br=bricks[j]; if(b.x+b.r>br.x&&b.x-b.r<br.x+br.w&&b.y+b.r>br.y&&b.y-b.r<br.y+br.h){ var ox=Math.min(b.x+b.r-br.x,br.x+br.w-(b.x-b.r)),oy=Math.min(b.y+b.r-br.y,br.y+br.h-(b.y-b.r)); if(ox<oy) b.vx=-b.vx; else b.vy=-b.vy; hitBrick(br,b); break; } } }
    b.trail.push([b.x,b.y]); if(b.trail.length>10) b.trail.shift(); if(b.y>620){ balls.splice(i,1); } }
  if(!balls.length){ lives--; K.sfx('lose'); K.shake(12,0.4); if(lives<=0){ state='over'; var bb=K.best('rl',score); K.menu({big:'💔',title:'¡Sin vidas!',text:'Puntos: <b>'+score+'</b> · Nivel '+level+(bb.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+bb.best),btn:'↻ Jugar otra vez',onPlay:reset}); return; } balls=[newBall()]; stuck=true; pad.wide=pad.laser=pad.slow=0; }
  for(var c=caps.length-1;c>=0;c--){ var cp=caps[c]; cp.y+=160*dt; if(cp.y>pad.y-14&&cp.y<pad.y+14&&Math.abs(cp.x-pad.x)<pad.w/2+14){ K.sfx('power'); score+=50; if(cp.k==='W') pad.wide=12; if(cp.k==='L') pad.laser=10; if(cp.k==='S') pad.slow=10; if(cp.k==='V') lives++;
      if(cp.k==='M'){ var src=balls[0]; [-0.5,0.5].forEach(function(d){ var nb=newBall(); nb.x=src.x; nb.y=src.y; var a=Math.atan2(src.vy,src.vx)+d,v=Math.hypot(src.vx,src.vy)||nb.sp; nb.vx=Math.cos(a)*v; nb.vy=Math.sin(a)*v; balls.push(nb); }); }
      K.burst(cp.x,cp.y,20,CAPS[cp.k][1],200,0.5,5); caps.splice(c,1); } else if(cp.y>620) caps.splice(c,1); }
  for(var l=lasers.length-1;l>=0;l--){ var ls=lasers[l]; ls.y-=700*dt; var hit=false; for(var q=0;q<bricks.length;q++){ var br2=bricks[q]; if(ls.x>br2.x&&ls.x<br2.x+br2.w&&ls.y>br2.y&&ls.y<br2.y+br2.h){ hitBrick(br2); hit=true; break; } } if(hit||ls.y<40) lasers.splice(l,1); }
  if(!bricks.some(function(b){ return !b.steel||level>=4; })){ state='win'; K.sfx('win'); K.burst(400,300,90,'#ffd23f',500,1.2,8); score+=lives*100; var lv=level; K.menu({big:'🎉',title:'¡Nivel '+lv+' superado!',text:'Puntos: <b>'+score+'</b>. El siguiente es más rápido.',btn:'▶ Nivel '+(lv+1),onPlay:function(){ level++; start(); }}); } }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,600); g.addColorStop(0,'#160a3a'); g.addColorStop(1,'#3b0a4d'); ctx.fillStyle=g; ctx.fillRect(0,0,800,600);
  ctx.strokeStyle='rgba(255,61,110,.12)'; ctx.lineWidth=1; for(var y=0;y<12;y++){ var yy=330+y*y*2.4+(t*20%24); ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(800,yy); ctx.stroke(); } for(var x=-10;x<=10;x++){ ctx.beginPath(); ctx.moveTo(400+x*20,330); ctx.lineTo(400+x*90,600); ctx.stroke(); }
  ctx.save(); K.applyShake(ctx,dt);
  if(bricks) bricks.forEach(function(b){ var c=b.hit>0?'#fff':b.c; ctx.shadowColor=b.c; ctx.shadowBlur=12; var gg=ctx.createLinearGradient(0,b.y,0,b.y+b.h); gg.addColorStop(0,c); gg.addColorStop(1,b.steel?'#556':shade(b.c)); ctx.fillStyle=gg; K.rr(ctx,b.x,b.y,b.w,b.h,6); ctx.fill(); ctx.shadowBlur=0;
    ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect(b.x+5,b.y+3,b.w-10,4); if(b.hp>1&&!b.steel){ ctx.fillStyle='rgba(0,0,0,.35)'; ctx.fillRect(b.x+b.w/2-10,b.y+b.h/2-1,20,3); } if(b.steel){ ctx.fillStyle='#ccd'; [8,b.w-8].forEach(function(o){ ctx.beginPath(); ctx.arc(b.x+o,b.y+b.h/2,2.5,0,7); ctx.fill(); }); } if(b.hit>0) b.hit-=dt; });
  if(caps) caps.forEach(function(c){ var C=CAPS[c.k]; ctx.fillStyle=C[1]; ctx.shadowColor=C[1]; ctx.shadowBlur=16; K.rr(ctx,c.x-22,c.y-11,44,22,11); ctx.fill(); ctx.shadowBlur=0; K.text(ctx,C[0],c.x,c.y+1,16,'#14052b','center','system-ui'); });
  if(lasers){ ctx.fillStyle='#ff3d6e'; lasers.forEach(function(l){ ctx.fillRect(l.x-2,l.y-12,4,16); }); }
  if(pad){ var pg=ctx.createLinearGradient(pad.x-pad.w/2,0,pad.x+pad.w/2,0); pg.addColorStop(0,'#22e4ff'); pg.addColorStop(0.5,'#fff'); pg.addColorStop(1,'#f107a3'); ctx.fillStyle=pg; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=20; K.rr(ctx,pad.x-pad.w/2,pad.y-8,pad.w,16,8); ctx.fill(); ctx.shadowBlur=0;
    if(pad.laser>0){ ctx.fillStyle='#ff3d6e'; ctx.fillRect(pad.x-pad.w/2+4,pad.y-16,8,10); ctx.fillRect(pad.x+pad.w/2-12,pad.y-16,8,10); } }
  if(balls) balls.forEach(function(b){ b.trail.forEach(function(p,i){ ctx.fillStyle='rgba(255,210,63,'+(i/30)+')'; ctx.beginPath(); ctx.arc(p[0],p[1],b.r*i/10,0,7); ctx.fill(); }); ctx.fillStyle='#fff'; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=20; ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,7); ctx.fill(); ctx.shadowBlur=0; });
  K.drawParts(ctx); ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.35)'; ctx.fillRect(0,0,800,40); K.text(ctx,'⭐ '+(score||0),70,21,22,'#ffd23f'); K.text(ctx,'Nivel '+(level||1),400,21,22,'#22e4ff'); K.text(ctx,'❤'.repeat(Math.max(0,Math.min(lives||0,6))),730,21,20,'#ff3d6e');
  if(stuck&&state==='play') K.text(ctx,K.isTouch?'Toca para lanzar':'Clic o Espacio para lanzar',400,470,22,'#fff'); }
function shade(c){ var n=parseInt(c.slice(1),16); return 'rgb('+((n>>16)*0.5|0)+','+(((n>>8)&255)*0.5|0)+','+((n&255)*0.5|0)+')'; }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)) step(dt); K.stepParts(dt,300); draw(dt); });
level=1; lives=3; score=0; start(); state='menu';
K.menu({big:'🧱',title:'Rompe Ladrillos Neón',text:'Haz rebotar la bola con la pala y rompe todos los ladrillos. Atrapa las cápsulas: pala ancha, multibola, láser, bola lenta y vidas.',onPlay:reset,hint:'Ratón/dedo o ← → para mover · clic/Espacio para lanzar y disparar'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get score(){return score;},get bricks(){return bricks.length;},get state(){return state;}};
})();
