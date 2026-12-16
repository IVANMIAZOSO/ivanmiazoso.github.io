// Torres de Hanói — mueve la torre con el mínimo de movimientos. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,600);
var T,n=4,moves,sel=-1,state='menu',t=0,startT=0,elapsed=0,COLS=['#ff3d6e','#ff9a2e','#ffd23f','#3dff8b','#22e4ff','#4b6bff','#b388ff','#ff6ad5'];
function reset(){ T=[[],[],[]]; for(var i=n;i>=1;i--) T[0].push(i); moves=0; sel=-1; startT=performance.now(); state='play'; }
function pick(i){ if(state!=='play') return; if(sel<0){ if(T[i].length){ sel=i; K.sfx('click'); } return; } if(sel===i){ sel=-1; return; } var d=T[sel][T[sel].length-1],top=T[i][T[i].length-1]; if(top&&top<d){ K.tone(150,0.15,'sawtooth',0.1); sel=-1; return; } T[i].push(T[sel].pop()); moves++; sel=-1; K.tone(300+d*60,0.08,'triangle',0.15);
  if(T[2].length===n){ state='over'; elapsed=(performance.now()-startT)/1000; var min=Math.pow(2,n)-1,b=K.best('th'+n,moves,true); K.sfx('win'); K.burst(650,300,70,COLS,320,1.1,6); setTimeout(function(){ K.menu({big:'🗼',title:moves===min?'¡Perfecto!':'¡Torre movida!',text:n+' discos en <b>'+moves+'</b> movimientos (mínimo posible: '+min+') · '+elapsed.toFixed(1)+' s'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',extra:opts(),onPlay:reset}); },900); } }
function px(i){ return 150+i*250; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e); pick(K.clamp(Math.floor(p.x/266.67),0,2)); });
K.on('Digit1',function(){ pick(0); }); K.on('Digit2',function(){ pick(1); }); K.on('Digit3',function(){ pick(2); }); K.on('ArrowLeft',function(){ pick(0); }); K.on('ArrowDown',function(){ pick(1); }); K.on('ArrowRight',function(){ pick(2); });
function opts(){ return '<div class="modes">'+[3,4,5,6,7].map(function(k){ return '<button class="btn2'+(n===k?' on':'')+'" data-thn="'+k+'">'+k+' discos</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-thn]'); if(!b) return; n=+b.dataset.thn; document.querySelectorAll('[data-thn]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
function draw(){ K.base(); var g=ctx.createLinearGradient(0,0,0,600); g.addColorStop(0,'#2a0f4a'); g.addColorStop(1,'#0d2340'); ctx.fillStyle=g; ctx.fillRect(0,0,800,600);
  ctx.fillStyle='#6b3e1f'; K.rr(ctx,40,500,720,26,10); ctx.fill(); if(!T) return;
  for(var i=0;i<3;i++){ ctx.fillStyle=sel===i?'#ffd23f':'#a0683a'; K.rr(ctx,px(i)-8,200,16,300,8); ctx.fill(); K.text(ctx,String(i+1),px(i),550,20,'rgba(255,255,255,.6)');
    T[i].forEach(function(d,k){ var w=40+d*26,h=Math.min(34,280/n),y=500-(k+1)*h; if(sel===i&&k===T[i].length-1) y=140+Math.sin(t*6)*6; ctx.fillStyle=COLS[d-1]; ctx.shadowColor=COLS[d-1]; ctx.shadowBlur=12; K.rr(ctx,px(i)-w/2,y,w,h-4,(h-4)/2); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.3)'; K.rr(ctx,px(i)-w/2+8,y+3,w-16,6,3); ctx.fill(); }); }
  var el=state==='play'?(performance.now()-startT)/1000:elapsed; K.text(ctx,'Movimientos: '+moves+'  ·  mínimo '+(Math.pow(2,n)-1)+'  ·  '+el.toFixed(0)+' s',400,40,22,'#fff'); K.text(ctx,'Nunca pongas un disco grande sobre uno pequeño',400,80,16,'rgba(255,255,255,.7)','center','Nunito,sans-serif'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(); });
reset(); state='menu';
K.menu({big:'🗼',title:'Torres de Hanói',text:'Lleva toda la torre a la tercera varilla moviendo un disco cada vez y sin poner nunca uno grande sobre uno más pequeño. ¿Lo logras con el mínimo de movimientos?',extra:opts(),onPlay:reset,hint:'Toca una varilla para coger y otra para soltar · teclas 1, 2, 3'});
window.__g={get state(){return state;},pick:pick,get towers(){return T;},get moves(){return moves;},setN:function(k){n=k;}};
})();
