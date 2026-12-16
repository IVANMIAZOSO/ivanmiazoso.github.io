// Minas Neón — buscaminas. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,680);
var DIFF=[['🙂 Fácil',9,9,10],['😎 Medio',16,16,40],['🔥 Difícil',24,16,75]],di=K.load('mn-d',0);
var G,Wd,Ht,NM,CS,OX,OY,first,over,won,flags,time,running,flagMode=false,t=0,boom=null,press=null,ai=false;
var NC=['','#22e4ff','#3dff8b','#ff3d6e','#b24bff','#ff9a2e','#00e5c0','#ffd23f','#fff'];
function reset(){ var d=DIFF[di]; Wd=d[1]; Ht=d[2]; NM=d[3]; CS=Math.floor(Math.min(760/Wd,580/Ht)); OX=(800-CS*Wd)/2; OY=80+(580-CS*Ht)/2; G=[]; for(var y=0;y<Ht;y++){ G.push([]); for(var x=0;x<Wd;x++) G[y].push({m:false,o:false,f:false,n:0,a:0}); } first=true; over=false; won=false; flags=0; time=0; running=false; boom=null; }
function nb(x,y,fn){ for(var dy=-1;dy<=1;dy++) for(var dx=-1;dx<=1;dx++){ if(!dx&&!dy) continue; var nx=x+dx,ny=y+dy; if(nx>=0&&ny>=0&&nx<Wd&&ny<Ht) fn(nx,ny,G[ny][nx]); } }
function plant(sx,sy){ var n=0; while(n<NM){ var x=K.ri(0,Wd-1),y=K.ri(0,Ht-1); if(G[y][x].m||(Math.abs(x-sx)<=1&&Math.abs(y-sy)<=1)) continue; G[y][x].m=true; n++; } for(var y2=0;y2<Ht;y2++) for(var x2=0;x2<Wd;x2++){ var c=0; nb(x2,y2,function(a,b,cl){ if(cl.m) c++; }); G[y2][x2].n=c; } }
function open(x,y){ var c=G[y][x]; if(c.o||c.f) return; if(first){ plant(x,y); first=false; running=true; } c.o=true; c.a=0;
  if(c.m){ lose(x,y); return; } var st=[[x,y]],cnt=0; while(st.length){ var p=st.pop(),cc=G[p[1]][p[0]]; if(cc.n===0) nb(p[0],p[1],function(a,b,cl){ if(!cl.o&&!cl.f&&!cl.m){ cl.o=true; cl.a=-Math.hypot(a-x,b-y)*0.03; cnt++; st.push([a,b]); } }); }
  K.tone(cnt>5?500:700,0.05,'triangle',0.08); check(); }
function chord(x,y){ var c=G[y][x],f=0; if(!c.o||!c.n) return; nb(x,y,function(a,b,cl){ if(cl.f) f++; }); if(f===c.n) nb(x,y,function(a,b,cl){ if(!cl.o&&!cl.f) open(a,b); }); }
function flag(x,y){ var c=G[y][x]; if(c.o||over) return; c.f=!c.f; flags+=c.f?1:-1; K.tone(c.f?900:400,0.05,'square',0.06); }
function check(){ if(over) return; var left=0; for(var y=0;y<Ht;y++) for(var x=0;x<Wd;x++) if(!G[y][x].o&&!G[y][x].m) left++; if(left===0){ over=true; won=true; running=false; K.sfx('win'); K.burst(400,340,90,'#3dff8b',500,1.2,7);
    var tt=+time.toFixed(1),b=K.best('mn-'+di,tt,true); setTimeout(function(){ K.menu({big:'🏆',title:'¡Campo despejado!',text:'Tiempo: <b>'+tt+' s</b> en '+DIFF[di][0]+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' s'),btn:'↻ Otra partida',onPlay:reset,extra:diffBtns(),bind:bindDiff}); },900); } }
function lose(x,y){ over=true; running=false; boom={x:x,y:y}; K.sfx('boom'); K.shake(16,0.6); for(var yy=0;yy<Ht;yy++) for(var xx=0;xx<Wd;xx++) if(G[yy][xx].m){ G[yy][xx].o=true; G[yy][xx].a=-Math.hypot(xx-x,yy-y)*0.05; }
  K.burst(OX+x*CS+CS/2,OY+y*CS+CS/2,60,'#ff3d6e',400,1,7); setTimeout(function(){ K.menu({big:'💥',title:'¡Has pisado una mina!',text:'Tiempo: '+time.toFixed(1)+' s · '+DIFF[di][0],btn:'↻ Reintentar',onPlay:reset,extra:diffBtns(),bind:bindDiff}); },1300); }
function diffBtns(){ return '<div class="modes">'+DIFF.map(function(d,i){ return '<button type="button" class="btn2 df'+(i===di?' on':'')+'" data-i="'+i+'">'+d[0]+'</button>'; }).join('')+'</div>'; }
function bindDiff(ov){ ov.querySelectorAll('.df').forEach(function(b){ b.onclick=function(){ di=+b.dataset.i; K.save('mn-d',di); reset(); ov.querySelectorAll('.df').forEach(function(x){ x.classList.toggle('on',x===b); }); K.sfx('click'); }; }); }
function cellAt(p){ var x=Math.floor((p.x-OX)/CS),y=Math.floor((p.y-OY)/CS); return (x>=0&&y>=0&&x<Wd&&y<Ht)?{x:x,y:y}:null; }
cv.addEventListener('contextmenu',function(e){ e.preventDefault(); });
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; ai=false; var p=K.pos(e); if(p.y<70){ if(p.x>620){ flagMode=!flagMode; K.sfx('click'); } else if(p.x>330&&p.x<470){ reset(); K.sfx('click'); } return; } var c=cellAt(p); if(!c||over) return;
  if(e.button===2){ flag(c.x,c.y); return; } press={c:c,t:performance.now(),done:false}; press.tm=setTimeout(function(){ if(press&&!press.done){ press.done=true; flag(c.x,c.y); if(navigator.vibrate) navigator.vibrate(30); } },380); });
cv.addEventListener('pointerup',function(e){ if(!press) return; clearTimeout(press.tm); if(!press.done&&e.button!==2){ var c=press.c,cl=G[c.y][c.x]; if(cl.o) chord(c.x,c.y); else if(flagMode) flag(c.x,c.y); else open(c.x,c.y); } press=null; });
cv.addEventListener('pointerleave',function(){ if(press){ clearTimeout(press.tm); press=null; } });
K.on('KeyF',function(){ flagMode=!flagMode; });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,800,680); g.addColorStop(0,'#0a1640'); g.addColorStop(1,'#2a0b4a'); ctx.fillStyle=g; ctx.fillRect(0,0,800,680);
  ctx.fillStyle='rgba(0,0,0,.35)'; K.rr(ctx,20,12,760,56,16); ctx.fill(); K.text(ctx,'💣 '+(NM-flags),90,40,26,'#ff3d6e'); K.text(ctx,'⏱ '+Math.floor(time),230,40,26,'#22e4ff');
  ctx.fillStyle='rgba(255,255,255,.1)'; K.rr(ctx,345,18,110,44,12); ctx.fill(); K.text(ctx,over?(won?'😎':'😵'):press?'😮':'🙂',400,40,28,'#fff','center','system-ui');
  ctx.fillStyle=flagMode?'#ffd23f':'rgba(255,255,255,.1)'; K.rr(ctx,630,18,140,44,12); ctx.fill(); K.text(ctx,'🚩 '+(flagMode?'Bandera ON':'Bandera'),700,40,16,flagMode?'#14052b':'#fff','center','Nunito,sans-serif');
  ctx.save(); K.applyShake(ctx,dt);
  for(var y=0;y<Ht;y++) for(var x=0;x<Wd;x++){ var c=G[y][x],px=OX+x*CS,py=OY+y*CS; if(c.o&&c.a<1) c.a+=dt*5; var a=c.o?K.clamp(c.a,0,1):0;
    if(a<1){ var hue=(x*7+y*11+t*20)%360; var gg=ctx.createLinearGradient(px,py,px+CS,py+CS); gg.addColorStop(0,'hsl('+(220+((x+y)%2)*20)+',70%,'+(press&&press.c.x===x&&press.c.y===y?48:38)+'%)'); gg.addColorStop(1,'hsl('+(260+((x+y)%2)*20)+',70%,24%)'); ctx.fillStyle=gg;
      ctx.save(); ctx.translate(px+CS/2,py+CS/2); ctx.scale(1-a,1-a); K.rr(ctx,-CS/2+1.5,-CS/2+1.5,CS-3,CS-3,CS*0.18); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(-CS/2+5,-CS/2+4,CS-10,3); if(c.f) K.text(ctx,'🚩',0,1,CS*0.55,'#fff','center','system-ui'); ctx.restore(); }
    if(a>0){ ctx.globalAlpha=a; ctx.fillStyle=c.m?(boom&&boom.x===x&&boom.y===y?'#ff3d6e':'rgba(255,61,110,.25)'):'rgba(255,255,255,.05)'; ctx.fillRect(px+1,py+1,CS-2,CS-2);
      if(c.m) K.text(ctx,'💣',px+CS/2,py+CS/2+1,CS*0.6,'#fff','center','system-ui'); else if(c.n){ ctx.shadowColor=NC[c.n]; ctx.shadowBlur=10; K.text(ctx,String(c.n),px+CS/2,py+CS/2+2,CS*0.62,NC[c.n]); ctx.shadowBlur=0; } ctx.globalAlpha=1; } }
  K.drawParts(ctx); ctx.restore(); }
K.loop(function(dt){ t+=dt; if(running&&K.playing) time+=dt; K.stepParts(dt,300); draw(dt); });
reset();
K.menu({big:'💣',title:'Minas Neón',text:'Descubre todas las casillas sin minas. Cada número dice cuántas minas tiene alrededor. El primer toque nunca es una mina.',extra:diffBtns(),bind:bindDiff,onPlay:reset,hint:'Clic: descubrir · clic derecho o mantener pulsado: bandera · clic en un número: abrir alrededor'});
if(K.demo) setTimeout(function(){ open(Math.floor(Wd/2),Math.floor(Ht/2)); },200);
window.__g={open:function(x,y){open(x,y);},get over(){return over;},get grid(){return G;},flag:flag};
})();
