// Glotón del Laberinto — come puntos y huye de los fantasmas. Laberinto y personajes propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,570,690);
var M0=["###################","#........#........#","#o##.###.#.###.##o#","#.................#","#.##.#.#####.#.##.#","#....#...#...#....#","####.### # ###.####","   #.#   G   #.#   ","####.# ##-## #.####","    .  #GGG#  .    ","####.# ##### #.####","   #.#       #.#   ","####.# ##### #.####","#........#........#","#.##.###.#.###.##.#","#o.#.....P.....#.o#","##.#.#.#####.#.#.##","#....#...#...#....#","#.######.#.######.#","#.................#","###################"];
var C=30,M,P,G,dots,score,lives,level,fright,state='menu',t=0,qd=null;
var GC=['#ff3d6e','#22e4ff','#ff9ad6','#ffb35c'];
function load(){ M=M0.map(function(r){ return r.split(''); }); dots=0; G=[]; M.forEach(function(r,y){ r.forEach(function(c,x){ if(c==='.'||c==='o') dots++; if(c==='P'){ P={x:x,y:y,dx:0,dy:0,px:x,py:y,mv:0,sx:x,sy:y}; r[x]=' '; } if(c==='G'){ G.push({x:x,y:y,sx:x,sy:y,dx:0,dy:-1,mv:0,px:x,py:y,c:GC[G.length],home:G.length*2,eaten:false}); r[x]=' '; } }); }); fright=0; }
function reset(){ score=0; lives=3; level=1; load(); t=0; state='play'; }
function open(x,y,ghost){ if(x<0) x=18; if(x>18) x=0; var c=M[y]&&M[y][x]; return c&&c!=='#'&&(ghost||c!=='-'); }
[['ArrowUp',0,-1],['KeyW',0,-1],['ArrowDown',0,1],['KeyS',0,1],['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0]].forEach(function(a){ K.on(a[0],function(){ qd=[a[1],a[2]]; }); });
K.swipe(document.getElementById('stage'),function(d){ qd=d==='up'?[0,-1]:d==='down'?[0,1]:d==='left'?[-1,0]:[1,0]; });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function stepP(dt){ P.mv+=dt*(7.5+level*0.3); while(P.mv>=1){ P.mv-=1; if(qd&&open(P.x+qd[0],P.y+qd[1])){ P.dx=qd[0]; P.dy=qd[1]; } P.px=P.x; P.py=P.y; if(open(P.x+P.dx,P.y+P.dy)){ P.x+=P.dx; P.y+=P.dy; if(P.x<0){P.x=18;P.px=18;} if(P.x>18){P.x=0;P.px=0;} } else P.mv=0;
    var c=M[P.y][P.x]; if(c==='.'){ M[P.y][P.x]=' '; score+=10; dots--; if(dots%2) K.tone(520,0.04,'square',0.04); } if(c==='o'){ M[P.y][P.x]=' '; score+=50; dots--; fright=7-Math.min(4,level); G.forEach(function(g){ g.dx=-g.dx; g.dy=-g.dy; }); K.sfx('power'); }
    if(dots<=0){ level++; K.sfx('win'); var keep=[score,lives,level]; load(); score=keep[0]; lives=keep[1]; level=keep[2]; return; } } }
function stepG(g,i,dt){ if(t<g.home) return; g.mv+=dt*(g.eaten?14:fright>0?4.5:6+level*0.4); while(g.mv>=1){ g.mv-=1; g.px=g.x; g.py=g.y;
    var tx,ty; if(g.eaten){ tx=9; ty=9; if(g.x===9&&g.y===9) g.eaten=false; } else if(i===0){ tx=P.x; ty=P.y; } else if(i===1){ tx=P.x+P.dx*4; ty=P.y+P.dy*4; } else if(i===2){ tx=2*(P.x+P.dx*2)-G[0].x; ty=2*(P.y+P.dy*2)-G[0].y; } else { var d=Math.hypot(g.x-P.x,g.y-P.y); tx=d>8?P.x:0; ty=d>8?P.y:20; }
    var opts=[[0,-1],[-1,0],[0,1],[1,0]].filter(function(d){ return !(d[0]===-g.dx&&d[1]===-g.dy)&&open(g.x+d[0],g.y+d[1],true); }); if(!opts.length) opts=[[-g.dx,-g.dy]];
    var best=opts[0]; if(fright>0&&!g.eaten) best=opts[Math.floor(Math.random()*opts.length)]; else { var bd=1e9; opts.forEach(function(d){ var dd=Math.hypot(g.x+d[0]-tx,g.y+d[1]-ty); if(dd<bd){ bd=dd; best=d; } }); }
    g.dx=best[0]; g.dy=best[1]; g.x+=g.dx; g.y+=g.dy; if(g.x<0){g.x=18;g.px=18;} if(g.x>18){g.x=0;g.px=0;} } }
function collide(){ G.forEach(function(g){ if(g.x===P.x&&g.y===P.y||(g.px===P.x&&g.py===P.y&&g.x===P.px&&g.y===P.py)){ if(g.eaten) return; if(fright>0){ g.eaten=true; score+=200; K.sfx('coin'); K.burst(g.x*C+15,g.y*C+15,14,'#fff',200,0.5,5); } else die(); } }); }
function die(){ lives--; K.sfx('lose'); K.shake(10,0.4); if(lives<=0){ state='over'; var b=K.best('gl2',score); K.menu({big:'👻',title:'¡Atrapado!',text:'Puntos: <b>'+score+'</b> · Nivel '+level+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Jugar otra vez',onPlay:reset}); return; }
  P.x=P.sx; P.y=P.sy; P.px=P.x; P.py=P.y; P.dx=0; P.dy=0; G.forEach(function(g){ g.x=g.sx; g.y=g.sy; g.px=g.x; g.py=g.y; g.eaten=false; }); t=0; }
function draw(dt){ K.base(); ctx.fillStyle='#0b0626'; ctx.fillRect(0,0,570,690); if(!M) return; ctx.save(); K.applyShake(ctx,dt); ctx.translate(0,40);
  M.forEach(function(r,y){ r.forEach(function(c,x){ if(c==='#'){ ctx.fillStyle='#3a1a8a'; K.rr(ctx,x*C+2,y*C+2,C-4,C-4,7); ctx.fill(); ctx.strokeStyle='#8a5cff'; ctx.lineWidth=2; ctx.stroke(); } else if(c==='.'){ ctx.fillStyle='#ffd8a8'; ctx.fillRect(x*C+13,y*C+13,4,4); } else if(c==='o'){ ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(x*C+15,y*C+15,6+Math.sin(t*8)*2,0,7); ctx.fill(); } else if(c==='-'){ ctx.fillStyle='#ff9ad6'; ctx.fillRect(x*C,y*C+13,C,4); } }); });
  var e=P.mv; var px=(P.px+(P.x-P.px)*e)*C+15,py=(P.py+(P.y-P.py)*e)*C+15; if(Math.abs(P.x-P.px)>1) px=P.x*C+15; var mouth=Math.abs(Math.sin(t*12))*0.7,ang=Math.atan2(P.dy,P.dx||(P.dy?0:1));
  ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.moveTo(px,py); ctx.arc(px,py,13,ang+mouth/2,ang-mouth/2+Math.PI*2); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(px+Math.cos(ang-1.2)*6,py+Math.sin(ang-1.2)*6,2,0,7); ctx.fill();
  G.forEach(function(g){ var gx=(g.px+(g.x-g.px)*g.mv)*C+15,gy=(g.py+(g.y-g.py)*g.mv)*C+15; if(Math.abs(g.x-g.px)>1) gx=g.x*C+15; if(!g.eaten){ ctx.fillStyle=fright>0?(fright<2&&Math.floor(t*8)%2?'#fff':'#3a5aff'):g.c; ctx.beginPath(); ctx.arc(gx,gy-2,13,Math.PI,0); ctx.lineTo(gx+13,gy+12); for(var k=0;k<4;k++) ctx.lineTo(gx+13-(k+0.5)*6.5,gy+(k%2?12:7)+Math.sin(t*10)*1.5); ctx.lineTo(gx-13,gy+12); ctx.fill(); }
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(gx-5,gy-3,4,0,7); ctx.arc(gx+5,gy-3,4,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(gx-5+g.dx*2,gy-3+g.dy*2,2,0,7); ctx.arc(gx+5+g.dx*2,gy-3+g.dy*2,2,0,7); ctx.fill(); });
  K.drawParts(ctx); ctx.restore(); K.text(ctx,'⭐ '+(score||0),20,22,20,'#fff','left'); K.text(ctx,'Nivel '+(level||1),285,22,18,'#ffd23f'); K.text(ctx,'💛'.repeat(Math.max(0,lives||0)),550,22,16,'#fff','right','system-ui'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing){ if(fright>0) fright-=dt; stepP(dt); collide(); G.forEach(function(g,i){ stepG(g,i,dt); }); collide(); } K.stepParts(dt,0); draw(dt); });
load(); state='menu';
K.menu({big:'👻',title:'Glotón del Laberinto',text:'Cómete todos los puntos del laberinto sin que te pillen los fantasmas. Las bolas grandes los asustan: ¡entonces puedes comértelos!',onPlay:reset,hint:'Flechas/WASD o desliza el dedo'});
window.__g={get score(){return score;},get lives(){return lives;},get state(){return state;}};
})();
