// Apaga las Luces — cada toque cambia la casilla y sus vecinas. Niveles siempre resolubles. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,720);
var N=5,L,lvl,moves,state='menu',t=0,X0=50,Y0=170,S=100,glow=[];
function tog(i,j){ if(i>=0&&j>=0&&i<N&&j<N){ L[j*N+i]^=1; glow[j*N+i]=1; } }
function press(i,j){ tog(i,j); tog(i+1,j); tog(i-1,j); tog(i,j+1); tog(i,j-1); }
function gen(){ L=new Array(N*N).fill(0); glow=new Array(N*N).fill(0); var k=Math.min(3+lvl*2,18),done={}; while(Object.keys(done).length<k){ var c=K.ri(0,N*N-1); if(done[c]) continue; done[c]=1; press(c%N,Math.floor(c/N)); } if(L.every(function(x){return !x;})) gen(); moves=0; state='play'; }
function reset(){ lvl=K.load('al-lvl',1); gen(); }
function click(i,j){ if(state!=='play') return; press(i,j); moves++; K.tone(400+(L[j*N+i]?200:0),0.06,'sine',0.15); if(L.every(function(x){return !x;})){ state='win'; K.sfx('win'); K.burst(300,420,80,['#ffd23f','#ff6ad5','#22e4ff'],320,1,6); lvl++; K.save('al-lvl',lvl); var b=K.best('al-l',lvl-1); setTimeout(function(){ K.menu({big:'💡',title:'¡Todo apagado!',text:'Nivel '+(lvl-1)+' resuelto en '+moves+' toques.',btn:'▶ Nivel '+lvl,onPlay:gen}); },900); } }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),i=Math.floor((p.x-X0)/S),j=Math.floor((p.y-Y0)/S); if(i>=0&&j>=0&&i<N&&j<N) click(i,j); });
var cx=2,cy=2; K.on('ArrowLeft',function(){cx=Math.max(0,cx-1);}); K.on('ArrowRight',function(){cx=Math.min(N-1,cx+1);}); K.on('ArrowUp',function(){cy=Math.max(0,cy-1);}); K.on('ArrowDown',function(){cy=Math.min(N-1,cy+1);}); K.on('Space',function(){ if(K.playing) click(cx,cy); }); K.on('KeyR',function(){ if(K.playing&&state==='play') gen(); });
function draw(dt){ K.base(); ctx.fillStyle='#07051a'; ctx.fillRect(0,0,600,720); if(!L) return; var on=L.filter(function(x){return x;}).length;
  K.text(ctx,'Nivel '+lvl,300,50,34,'#ffd23f'); K.text(ctx,'Luces encendidas: '+on+'  ·  Toques: '+moves,300,105,20,'#fff','center','Nunito,sans-serif');
  for(var j=0;j<N;j++) for(var i=0;i<N;i++){ var k=j*N+i,x=X0+i*S+6,y=Y0+j*S+6; glow[k]=Math.max(0,glow[k]-dt*3); var s=1+glow[k]*0.08; ctx.save(); ctx.translate(x+44,y+44); ctx.scale(s,s);
    if(L[k]){ var g=ctx.createRadialGradient(0,0,4,0,0,50); g.addColorStop(0,'#fff8c0'); g.addColorStop(0.5,'#ffd23f'); g.addColorStop(1,'#ff9a2e'); ctx.fillStyle=g; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=28+Math.sin(t*4+k)*6; } else { ctx.fillStyle='#1c1840'; ctx.shadowBlur=0; }
    K.rr(ctx,-44,-44,88,88,18); ctx.fill(); ctx.restore(); ctx.shadowBlur=0; if(K.keys&&!K.isTouch&&i===cx&&j===cy){ ctx.strokeStyle='#22e4ff'; ctx.lineWidth=3; K.rr(ctx,x-3,y-3,94,94,20); ctx.stroke(); } }
  K.text(ctx,'Cada toque cambia la casilla y sus 4 vecinas · R reinicia',300,690,15,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,250); draw(dt); });
lvl=K.load('al-lvl',1); gen(); state='menu';
K.menu({big:'💡',title:'Apaga las Luces',text:'Toca una casilla para cambiarla a ella y a sus cuatro vecinas. Apaga todas las luces para pasar de nivel. Cada nivel se genera al revés desde el tablero apagado, así que siempre tiene solución.',onPlay:function(){ state='play'; },hint:'Toca/clic · teclado: flechas + Espacio, R reinicia'});
window.__g={get state(){return state;},get lights(){return L;},click:click,press:press};
})();
