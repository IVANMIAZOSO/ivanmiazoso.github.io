// Torre Apilada — apila bloques al ritmo. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,800);
var st,cur,dir,sp,cam,score,combo,state='menu',t=0,falls=[];
function reset(){ st=[{x:170,w:200,h:0}]; score=0; combo=0; sp=220; cam=0; dir=1; next(); state='play'; }
function next(){ var top=st[st.length-1]; cur={x:dir>0?-top.w:540,w:top.w,lvl:st.length}; }
function hue(l){ return 'hsl('+((l*12+190)%360)+',85%,60%)'; }
function drop(){ if(state!=='play') return; var top=st[st.length-1],ov0=Math.max(cur.x,top.x),ov1=Math.min(cur.x+cur.w,top.x+top.w),ov=ov1-ov0;
  if(ov<=0){ falls.push({x:cur.x,w:cur.w,y:cur.lvl,vy:0,l:cur.lvl}); return over(); }
  if(Math.abs(cur.x-top.x)<6){ cur.x=top.x; combo++; ov=top.w; ov0=top.x; K.tone(400+combo*60,0.15,'triangle',0.15); if(combo>=3){ ov=Math.min(260,ov+8); ov0=Math.max(0,ov0-4); } K.burst(270,560,14,'#fff',200,0.4,5); }
  else { combo=0; var cut=cur.x<top.x?{x:cur.x,w:top.x-cur.x}:{x:ov1,w:cur.x+cur.w-ov1}; falls.push({x:cut.x,w:cut.w,y:cur.lvl,vy:0,l:cur.lvl}); K.tone(220,0.08,'square',0.1); }
  st.push({x:ov0,w:ov}); score++; sp=Math.min(520,220+score*9); dir=-dir; next(); }
function over(){ state='over'; K.sfx('lose'); var b=K.best('ta',score); setTimeout(function(){ K.menu({big:'🏗️',title:'¡Se cayó!',text:'Altura: <b>'+score+' pisos</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Construir otra',onPlay:reset}); },800); }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); if(K.playing) drop(); }); K.on('Space',function(){ if(K.playing) drop(); });
var BH=34,BASE=620;
function draw(dt){ K.base(); var lv=st?st.length:0,g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,'hsl('+((lv*6+230)%360)+',60%,25%)'); g.addColorStop(1,'hsl('+((lv*6+290)%360)+',70%,55%)'); ctx.fillStyle=g; ctx.fillRect(0,0,540,800);
  for(var i=0;i<30;i++){ ctx.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t+i))+')'; ctx.fillRect((i*97)%540,(i*53+cam*0.3)%800,2,2); }
  if(!st) return; cam+=(Math.max(0,(st.length-8)*BH)-cam)*Math.min(1,dt*6); ctx.save(); ctx.translate(0,cam);
  function blk(x,w,l){ var y=BASE-l*BH; ctx.fillStyle=hue(l); ctx.fillRect(x,y,w,BH); ctx.fillStyle='rgba(255,255,255,.3)'; ctx.fillRect(x,y,w,6); ctx.fillStyle='rgba(0,0,0,.15)'; ctx.fillRect(x,y+BH-5,w,5); }
  ctx.fillStyle='rgba(0,0,0,.3)'; ctx.fillRect(140,BASE+BH,260,400); st.forEach(function(b,i){ blk(b.x,b.w,i); });
  if(state==='play'){ cur.x+=dir*sp*dt; if(cur.x>540-cur.w*0.2&&dir>0) dir=-1; if(cur.x<-cur.w*0.8&&dir<0) dir=1; blk(cur.x,cur.w,cur.lvl); }
  falls.forEach(function(f){ f.vy+=1400*dt; f.y-=f.vy*dt/BH; ctx.globalAlpha=0.8; blk(f.x,f.w,f.y); ctx.globalAlpha=1; }); falls=falls.filter(function(f){ return f.y>-30; });
  K.drawParts(ctx); ctx.restore(); K.text(ctx,String(score||0),270,90,72,'#fff'); if(combo>=2) K.text(ctx,'¡Perfecto x'+combo+'!',270,150,26,'#ffd23f'); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
K.menu({big:'🏗️',title:'Torre Apilada',text:'Toca para soltar cada bloque encima del anterior. Lo que sobresale se cae. Encadena 3 encajes perfectos y el bloque vuelve a crecer.',onPlay:reset,hint:'Toca, clic o Espacio'});
window.__g={get score(){return score;},drop:drop,get state(){return state;}};
})();
