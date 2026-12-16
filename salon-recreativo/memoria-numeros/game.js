// Memoria de Números — memoriza dónde estaban los números y tócalos en orden. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,800);
var C=5,R=6,S=110,X0=25,Y0=120,cells,n,next,state='menu',t=0,show=0,lives,lvl;
function round(){ cells=[]; var used={}; for(var i=1;i<=n;i++){ var k; do k=K.ri(0,C*R-1); while(used[k]); used[k]=1; cells.push({k:k,v:i,done:false}); } next=1; show=Math.max(1.2,0.5+n*0.35); state='show'; }
function reset(){ n=3; lives=3; lvl=1; round(); }
function tap(k){ if(state!=='show'&&state!=='play') return; if(state==='show'){ state='play'; show=0; } var c=cells.find(function(x){ return x.k===k&&!x.done; }); if(!c) return; if(c.v===next){ c.done=true; next++; K.tone(400+next*50,0.08,'triangle',0.15); if(next>n){ state='ok'; K.sfx('coin'); K.burst(300,450,40,'#3dff8b',250,0.7,5); lvl++; n=Math.min(12,n+1); setTimeout(round,800); } }
  else { lives--; K.sfx('hit'); K.shake(10,0.3); state='bad'; if(lives<=0){ setTimeout(function(){ state='over'; var b=K.best('mn',lvl-1); K.menu({big:'🔢',title:'Fin de la partida',text:'Has llegado a <b>'+(lvl-1)+'</b> rondas superadas (hasta '+(n)+' números).'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },1000); } else setTimeout(round,1100); } }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S); if(c>=0&&c<C&&r>=0&&r<R) tap(r*C+c); });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,'#002b36'); g.addColorStop(1,'#1d0b3a'); ctx.fillStyle=g; ctx.fillRect(0,0,600,800); if(!cells) return; ctx.save(); K.applyShake(ctx,dt);
  K.text(ctx,'Ronda '+lvl+' · '+n+' números',30,45,26,'#ffd23f','left'); K.text(ctx,'❤'.repeat(Math.max(0,lives)),570,45,26,'#ff3d6e','right');
  K.text(ctx,state==='show'?'Memoriza… ('+Math.ceil(show)+')':state==='play'?'Toca del 1 al '+n+' en orden':state==='bad'?'¡Uy! Ese no era':'¡Bien!',300,92,20,'#fff','center','Nunito,sans-serif');
  for(var k=0;k<C*R;k++){ var x=X0+(k%C)*S,y=Y0+Math.floor(k/C)*S,c=cells.find(function(q){return q.k===k;}); ctx.fillStyle='rgba(255,255,255,.05)'; K.rr(ctx,x+6,y+6,S-12,S-12,16); ctx.fill(); if(!c) continue;
    var vis=state==='show'||state==='bad'||c.done||state==='ok'; ctx.fillStyle=c.done?'#2aa84a':vis?'#22a6ff':'#ff6ad5'; if(state==='bad'&&!c.done) ctx.fillStyle='#ff9a2e'; K.rr(ctx,x+8,y+8,S-16,S-16,16); ctx.fill(); if(vis) K.text(ctx,String(c.v),x+S/2,y+S/2,46,'#fff'); else K.text(ctx,'?',x+S/2,y+S/2,40,'rgba(255,255,255,.5)'); }
  K.drawParts(ctx); ctx.restore(); }
K.loop(function(dt){ t+=dt; if(state==='show'&&K.playing){ show-=dt; if(show<=0) state='play'; } K.stepParts(dt,250); draw(dt); });
n=3; lives=3; lvl=1; round(); state='menu';
K.menu({big:'🔢',title:'Memoria de Números',text:'Aparecen números en el tablero durante unos segundos. Cuando se oculten, tócalos en orden del 1 en adelante. Cada ronda hay uno más. Tienes 3 vidas.',onPlay:reset,hint:'Toca o haz clic · puedes empezar antes de que se oculten tocando el 1'});
window.__g={get state(){return state;},get cells(){return cells;},tap:tap,get lvl(){return lvl;}};
})();
