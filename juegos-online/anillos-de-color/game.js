// Anillos de Color — atraviesa los anillos por el color correcto. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,480,800);
var COL=['#ff3d6e','#ffd23f','#22e4ff','#b24bff'],B,obs,cam,score,state='menu',t=0;
function reset(){ B={y:650,vy:0,c:0}; obs=[]; cam=0; score=0; for(var i=0;i<4;i++) add(380-i*420); state='ready'; }
function add(y){ var k=['ring','bar','double','cross'][Math.floor(Math.random()*Math.min(4,1+score/4))]; obs.push({y:y,k:k,a:Math.random()*6,v:(Math.random()<0.5?-1:1)*(1.4+Math.min(1.6,score*0.05)),sw:{y:y-210},passed:false,star:{y:y,got:false}}); }
function tap(){ if(state==='ready') state='play'; if(state!=='play') return; B.vy=-560; K.tone(600,0.05,'triangle',0.08,800); }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); if(K.playing) tap(); }); K.on('Space',function(){ if(K.playing) tap(); });
function colAt(o,px,py){ var dx=px-240,dy=py-o.y,a=Math.atan2(dy,dx)-o.a; a=((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2); return Math.floor(a/(Math.PI/2)); }
function die(){ if(state==='over') return; state='over'; K.sfx('boom'); K.shake(12,0.4); K.burst(240,B.y-cam,40,COL[B.c],320,0.8,6); var b=K.best('ac',score); setTimeout(function(){ K.menu({big:'🎨',title:'¡Color equivocado!',text:'Estrellas: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },700); }
function step(dt){ if(state==='play'){ B.vy+=1500*dt; B.y+=B.vy*dt; } var sy=B.y-cam; if(sy<400) cam=B.y-400; if(B.y-cam>820) return die();
  obs.forEach(function(o){ o.a+=o.v*dt; var dy=Math.abs(B.y-o.y);
    if(o.k==='ring'||o.k==='double'){ var rs=o.k==='double'?[120,150]:[130]; rs.forEach(function(r,ri){ if(Math.abs(dy-r)<12){ var c=colAt({y:o.y,a:o.a*(ri?-1:1)},240,B.y); if(c!==B.c) die(); } }); }
    else if(o.k==='bar'){ if(dy<12){ var x=((o.a*80)%480+480)%480; var seg=Math.floor(((240-x)%480+480)%480/120); if(seg!==B.c) die(); } }
    else { var rx=80,ry=B.y-o.y; for(var j=0;j<4;j++){ var th=o.a+j*Math.PI/2,al=rx*Math.cos(th)+ry*Math.sin(th),pp=Math.abs(rx*Math.sin(th)-ry*Math.cos(th)); if(al>0&&al<112&&pp<20&&j!==B.c){ die(); break; } } }
    if(!o.star.got&&Math.abs(B.y-o.star.y)<20){ o.star.got=true; score++; K.sfx('coin'); K.burst(240,o.star.y-cam,12,'#fff',200,0.4,5); }
    if(!o.sw.got&&Math.abs(B.y-o.sw.y)<20){ o.sw.got=true; var n; do{ n=K.ri(0,3); }while(n===B.c); B.c=n; K.tone(900,0.1,'sine',0.1); } });
  obs=obs.filter(function(o){ return o.y-cam<1100; }); while(obs.length<5) add(obs[obs.length-1].y-420); }
function drawObs(o){ var y=o.y-cam; ctx.lineWidth=18; ctx.lineCap='butt';
  if(o.k==='ring'||o.k==='double'){ (o.k==='double'?[120,150]:[130]).forEach(function(r,ri){ for(var i=0;i<4;i++){ ctx.strokeStyle=COL[i]; ctx.beginPath(); var a0=o.a*(ri?-1:1)+i*Math.PI/2; ctx.arc(240,y,r,a0,a0+Math.PI/2-0.02); ctx.stroke(); } }); }
  else if(o.k==='bar'){ var x=((o.a*80)%480+480)%480; for(var k=-1;k<4;k++) for(var i=0;i<4;i++){ ctx.fillStyle=COL[i]; ctx.fillRect(x+(k*4+i)*120-480,y-9,120,18); } }
  else { ctx.save(); ctx.translate(160,y); ctx.rotate(o.a); for(var j=0;j<4;j++){ ctx.fillStyle=COL[j]; ctx.save(); ctx.rotate(j*Math.PI/2); K.rr(ctx,0,-9,110,18,9); ctx.fill(); ctx.restore(); } ctx.restore(); }
  if(!o.star.got){ ctx.fillStyle='#fff'; ctx.beginPath(); for(var s=0;s<10;s++){ var aa=-Math.PI/2+s*Math.PI/5,rr=s%2?7:16; ctx.lineTo(240+Math.cos(aa)*rr,o.star.y-cam+Math.sin(aa)*rr); } ctx.fill(); }
  if(!o.sw.got){ for(var q=0;q<4;q++){ ctx.fillStyle=COL[q]; ctx.beginPath(); ctx.moveTo(240,o.sw.y-cam); ctx.arc(240,o.sw.y-cam,14,q*Math.PI/2+t*2,(q+1)*Math.PI/2+t*2); ctx.fill(); } } }
function draw(dt){ K.base(); ctx.fillStyle='#16112b'; ctx.fillRect(0,0,480,800); ctx.save(); K.applyShake(ctx,dt); if(obs) obs.forEach(drawObs);
  if(B&&state!=='over'){ ctx.fillStyle=COL[B.c]; ctx.shadowColor=COL[B.c]; ctx.shadowBlur=20; ctx.beginPath(); ctx.arc(240,B.y-cam,13,0,7); ctx.fill(); ctx.shadowBlur=0; }
  K.drawParts(ctx); ctx.restore(); K.text(ctx,String(score||0),30,40,36,'#fff','left'); if(state==='ready') K.text(ctx,'Toca para empezar',240,740,24,'#fff'); }
K.loop(function(dt){ t+=dt; if((state==='play'||state==='ready')&&K.playing) step(dt); K.stepParts(dt,200); draw(dt); });
reset(); state='menu';
K.menu({big:'🎨',title:'Anillos de Color',text:'Toca para que la bola suba. Solo puedes atravesar los obstáculos por la parte de tu mismo color. Las ruedas de colores te cambian el color.',onPlay:reset,hint:'Toca, clic o Espacio'});
window.__g={get score(){return score;},tap:tap,get state(){return state;}};
})();
