// Memoria Emoji — encuentra las parejas. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,800);
var SETS=[['🦊','🐼','🐸','🐙','🦄','🐝','🐢','🦋','🐳','🦁','🐧','🦖','🐨','🦉','🐞'],['🍓','🍕','🍩','🍉','🌮','🍦','🥑','🍔','🧁','🍇','🥨','🍒','🍍','🥕','🍪']];
var cards,open,moves,found,lvl=1,state='menu',t=0,time,lock=0,cur=0,COLS,ROWS;
var LV=[[4,3],[4,4],[5,4],[6,5]];
function reset(){ var d=LV[Math.min(lvl-1,3)]; COLS=d[0]; ROWS=d[1]; var n=COLS*ROWS/2,set=SETS[K.ri(0,1)].slice().sort(function(){ return Math.random()-0.5; }).slice(0,n),arr=set.concat(set).sort(function(){ return Math.random()-0.5; });
  cards=arr.map(function(e){ return {e:e,up:false,done:false,flip:0}; }); open=[]; moves=0; found=0; time=0; lock=0; state='play'; }
function geo(){ var cw=Math.min(560/COLS,600/ROWS),w=cw-12; return {cw:cw,w:w,x0:320-COLS*cw/2,y0:150}; }
function pick(i){ if(state!=='play'||lock>0) return; var c=cards[i]; if(!c||c.up||c.done) return; c.up=true; open.push(i); K.tone(500,0.05,'triangle',0.08);
  if(open.length===2){ moves++; var a=cards[open[0]],b=cards[open[1]]; if(a.e===b.e){ a.done=b.done=true; found++; open=[]; K.sfx('coin'); var g=geo(); K.burst(g.x0+(i%COLS)*g.cw+g.cw/2,g.y0+Math.floor(i/COLS)*g.cw+g.cw/2,16,'#ffd23f',200,0.5,5);
      if(found===cards.length/2){ state='over'; K.sfx('win'); var key='me'+lvl,b2=K.best(key,moves,true); setTimeout(function(){ K.menu({big:'🧠',title:'¡Nivel '+lvl+' completado!',text:'Movimientos: <b>'+moves+'</b> · Tiempo: '+time.toFixed(1)+' s'+(b2.record?'<br>🏆 ¡Nuevo récord del nivel!':'<br>Récord: '+b2.best+' movimientos'),btn:lvl<4?'Siguiente nivel ▶':'↻ Jugar otra vez',onPlay:function(){ if(lvl<4) lvl++; reset(); }}); },900); } }
    else { lock=0.8; } } }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),g=geo(),c=Math.floor((p.x-g.x0)/g.cw),r=Math.floor((p.y-g.y0)/g.cw); if(c>=0&&c<COLS&&r>=0&&r<ROWS){ cur=r*COLS+c; pick(cur); } });
K.on('ArrowLeft',function(){ cur=Math.max(0,cur-1); }); K.on('ArrowRight',function(){ cur=Math.min(cards.length-1,cur+1); }); K.on('ArrowUp',function(){ if(cur-COLS>=0) cur-=COLS; }); K.on('ArrowDown',function(){ if(cur+COLS<cards.length) cur+=COLS; }); K.on('Space',function(){ if(K.playing) pick(cur); }); K.on('Enter',function(){ if(K.playing) pick(cur); });
function draw(dt){ K.base(); var g0=ctx.createLinearGradient(0,0,640,800); g0.addColorStop(0,'#ffe3f1'); g0.addColorStop(1,'#d9f3ff'); ctx.fillStyle=g0; ctx.fillRect(0,0,640,800);
  for(var i=0;i<14;i++){ ctx.fillStyle=['rgba(255,61,110,.12)','rgba(34,228,255,.14)','rgba(255,210,63,.18)'][i%3]; ctx.beginPath(); ctx.arc((i*173)%640,(i*251+t*20)%800,20+i%4*12,0,7); ctx.fill(); }
  if(!cards) return; if(lock>0){ lock-=dt; if(lock<=0){ open.forEach(function(j){ cards[j].up=false; }); open=[]; K.tone(220,0.06,'square',0.05); } }
  var g=geo(); cards.forEach(function(c,i){ c.flip+=((c.up||c.done?1:0)-c.flip)*Math.min(1,dt*12); var x=g.x0+(i%COLS)*g.cw+6,y=g.y0+Math.floor(i/COLS)*g.cw+6,sx=Math.abs(Math.cos(c.flip*Math.PI));
    ctx.save(); ctx.translate(x+g.w/2,y+g.w/2); ctx.scale(Math.max(0.05,sx),1); ctx.fillStyle='rgba(0,0,0,.12)'; K.rr(ctx,-g.w/2+3,-g.w/2+5,g.w,g.w,14); ctx.fill();
    if(c.flip<0.5){ var gg=ctx.createLinearGradient(-g.w/2,-g.w/2,g.w/2,g.w/2); gg.addColorStop(0,'#ff5fa2'); gg.addColorStop(1,'#7b5cff'); ctx.fillStyle=gg; K.rr(ctx,-g.w/2,-g.w/2,g.w,g.w,14); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.25)'; for(var k=0;k<3;k++){ ctx.beginPath(); ctx.arc(-g.w/4+k*g.w/4,0,g.w*0.08,0,7); ctx.fill(); } K.text(ctx,'?',0,2,g.w*0.35,'rgba(255,255,255,.85)'); }
    else { ctx.fillStyle=c.done?'#fff8d6':'#fff'; K.rr(ctx,-g.w/2,-g.w/2,g.w,g.w,14); ctx.fill(); if(c.done){ ctx.strokeStyle='#ffd23f'; ctx.lineWidth=4; ctx.stroke(); } ctx.font=Math.floor(g.w*0.55)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(c.e,0,4); }
    ctx.restore(); if(!K.isTouch&&i===cur&&state==='play'){ ctx.strokeStyle='#14052b'; ctx.lineWidth=3; ctx.setLineDash([6,5]); ctx.strokeRect(x-3,y-3,g.w+6,g.w+6); ctx.setLineDash([]); } });
  K.drawParts(ctx); K.text(ctx,'Nivel '+lvl,320,50,32,'#7b2cbf'); K.text(ctx,'Movimientos: '+moves+'   ⏱ '+time.toFixed(0)+' s   Parejas: '+found+'/'+cards.length/2,320,100,18,'#3a1d7a','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) time+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🧠',title:'Memoria Emoji',text:'Da la vuelta a dos cartas a la vez y encuentra todas las parejas con el menor número de movimientos. 4 niveles: de 12 a 30 cartas.',onPlay:function(){ lvl=1; reset(); },hint:'Toca las cartas · flechas + Espacio'});
window.__g={get state(){return state;},pick:pick,get cards(){return cards;}};
})();
