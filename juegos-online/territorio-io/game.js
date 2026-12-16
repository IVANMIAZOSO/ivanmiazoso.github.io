// Territorio.io — conquista terreno contra bots. Código y gráficos propios. Rivales: bots.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var N=80,CS=24,own,trail,pl,state='menu',t=0,acc=0,qd=null;
var NM=['Tú','Lima','Coral','Cielo','Uva','Mango','Menta'],CL=['#ff3d6e','#3dff8b','#ff9a2e','#22e4ff','#b24bff','#ffd23f','#00e5c0'];
function idx(x,y){ return y*N+x; }
function spawn(p){ var x,y,n=0; do{ x=K.ri(4,N-5); y=K.ri(4,N-5); n++; } while(n<200&&own[idx(x,y)]!==-1); p.x=x; p.y=y; p.trail=[]; p.dead=false; for(var dy=-2;dy<=2;dy++) for(var dx=-2;dx<=2;dx++) own[idx(x+dx,y+dy)]=p.id; }
function reset(){ own=new Int8Array(N*N).fill(-1); trail=new Int8Array(N*N).fill(-1); pl=[]; for(var i=0;i<7;i++){ var p={id:i,dx:1,dy:0,bot:i>0,col:CL[i],name:NM[i],think:0,out:0,kills:0}; spawn(p); pl.push(p); } state='play'; }
[['ArrowUp',0,-1],['KeyW',0,-1],['ArrowDown',0,1],['KeyS',0,1],['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0]].forEach(function(a){ K.on(a[0],function(){ qd=[a[1],a[2]]; }); });
K.swipe(document.getElementById('stage'),function(d){ qd=d==='up'?[0,-1]:d==='down'?[0,1]:d==='left'?[-1,0]:[1,0]; });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function fill(p){ p.trail.forEach(function(i){ own[i]=p.id; trail[i]=-1; }); p.trail=[]; var out=new Uint8Array(N*N),st=[];
  for(var i=0;i<N;i++){ st.push(idx(i,0),idx(i,N-1),idx(0,i),idx(N-1,i)); } while(st.length){ var k=st.pop(); if(out[k]||own[k]===p.id) continue; out[k]=1; var x=k%N,y=(k/N)|0; if(x>0) st.push(k-1); if(x<N-1) st.push(k+1); if(y>0) st.push(k-N); if(y<N-1) st.push(k+N); }
  var gained=0; for(var j=0;j<N*N;j++) if(!out[j]&&own[j]!==p.id){ own[j]=p.id; gained++; if(trail[j]>=0) kill(pl[trail[j]],p); } if(p===pl[0]&&gained>0) K.tone(500+Math.min(gained,200),0.12,'triangle',0.12); }
function kill(v,by){ if(v.dead) return; v.dead=true; v.trail.forEach(function(i){ trail[i]=-1; }); v.trail=[]; for(var j=0;j<N*N;j++) if(own[j]===v.id) own[j]=-1; if(by) by.kills++; if(v===pl[0]) over(); else { K.burst((v.x-cx)*CS+480,(v.y-cy)*CS+300,20,v.col,250,0.6,6); setTimeout(function(){ if(state==='play') spawn(v); },2000); } }
function botTurn(p){ p.think--; var home=own[idx(p.x,p.y)]===p.id; if(home) p.out=0; else p.out++;
  var opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){ if(d[0]===-p.dx&&d[1]===-p.dy) return false; var nx=p.x+d[0],ny=p.y+d[1]; return nx>=0&&ny>=0&&nx<N&&ny<N&&trail[idx(nx,ny)]!==p.id; });
  if(!opts.length) return; var pick=null; if(p.out>K.ri(8,16)){ var bd=1e9; opts.forEach(function(d){ for(var r=1;r<30;r++){ var xx=p.x+d[0]*r,yy=p.y+d[1]*r; if(xx<0||yy<0||xx>=N||yy>=N) break; if(own[idx(xx,yy)]===p.id){ if(r<bd){ bd=r; pick=d; } break; } } }); }
  if(!pick&&(p.think<=0||!opts.some(function(d){ return d[0]===p.dx&&d[1]===p.dy; }))){ pick=opts[Math.floor(Math.random()*opts.length)]; p.think=K.ri(3,9); } if(pick){ p.dx=pick[0]; p.dy=pick[1]; } }
function tick(){ pl.forEach(function(p){ if(p.dead) return; if(p.bot) botTurn(p); else if(qd&&!(qd[0]===-p.dx&&qd[1]===-p.dy&&p.trail.length)){ p.dx=qd[0]; p.dy=qd[1]; }
    var nx=p.x+p.dx,ny=p.y+p.dy; if(nx<0||ny<0||nx>=N||ny>=N){ if(p.bot){ p.dx=-p.dx; p.dy=-p.dy; return; } return kill(p); } p.x=nx; p.y=ny; var k=idx(nx,ny);
    if(trail[k]>=0){ var v=pl[trail[k]]; if(v===p) return kill(p); kill(v,p); }
    if(own[k]===p.id){ if(p.trail.length) fill(p); } else { trail[k]=p.id; p.trail.push(k); } });
  pl.forEach(function(a){ pl.forEach(function(b){ if(a!==b&&!a.dead&&!b.dead&&a.x===b.x&&a.y===b.y){ if(a.trail.length>b.trail.length) kill(a,b); } }); }); }
var cx=40,cy=40;
function over(){ if(state!=='play') return; state='over'; K.sfx('lose'); var pct=bestPct,b=K.best('ti',pct); setTimeout(function(){ K.menu({big:'🟥',title:'¡Te han cortado!',text:'Máximo territorio: <b>'+pct+' %</b> · Rivales eliminados: '+pl[0].kills+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' %'),btn:'↻ Jugar otra vez',onPlay:function(){ bestPct=0; reset(); }}); },600); }
var bestPct=0;
function draw(dt){ K.base(); ctx.fillStyle='#f2eefc'; ctx.fillRect(0,0,960,600); if(!own) return; var me=pl[0]; cx+=((me.dead?cx:me.x+me.dx*acc)-cx)*Math.min(1,dt*8); cy+=((me.dead?cy:me.y+me.dy*acc)-cy)*Math.min(1,dt*8);
  ctx.save(); ctx.translate(480-cx*CS,300-cy*CS); ctx.fillStyle='#fff'; ctx.fillRect(0,0,N*CS,N*CS); ctx.strokeStyle='#ff3d6e'; ctx.lineWidth=6; ctx.strokeRect(0,0,N*CS,N*CS);
  var x0=Math.max(0,Math.floor(cx-22)),x1=Math.min(N,Math.ceil(cx+22)),y0=Math.max(0,Math.floor(cy-14)),y1=Math.min(N,Math.ceil(cy+14));
  for(var y=y0;y<y1;y++) for(var x=x0;x<x1;x++){ var k=idx(x,y); if(own[k]>=0){ ctx.fillStyle=pl[own[k]].col; ctx.fillRect(x*CS,y*CS,CS+0.5,CS+0.5); ctx.fillStyle='rgba(0,0,0,.08)'; ctx.fillRect(x*CS,y*CS+CS-4,CS,4); } if(trail[k]>=0){ ctx.fillStyle=pl[trail[k]].col; ctx.globalAlpha=0.5; ctx.fillRect(x*CS+3,y*CS+3,CS-6,CS-6); ctx.globalAlpha=1; } }
  pl.forEach(function(p){ if(p.dead) return; var px=(p.x+p.dx*(acc-1))*CS+CS/2,py=(p.y+p.dy*(acc-1))*CS+CS/2; ctx.fillStyle='rgba(0,0,0,.25)'; K.rr(ctx,px-13,py-9,28,28,7); ctx.fill(); ctx.fillStyle=p.col; K.rr(ctx,px-14,py-14,28,28,7); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke(); K.text(ctx,p.name,px,py-24,14,'#14052b','center','Nunito,sans-serif'); });
  ctx.restore(); var cnt=new Array(7).fill(0); for(var j=0;j<N*N;j++) if(own[j]>=0) cnt[own[j]]++; var arr=pl.map(function(p){ return {n:p.name,c:p.col,v:cnt[p.id]/(N*N)*100,me:!p.bot}; }).sort(function(a,b){ return b.v-a.v; }); var myPct=+(cnt[0]/(N*N)*100).toFixed(1); bestPct=Math.max(bestPct,myPct);
  ctx.fillStyle='rgba(20,5,43,.7)'; K.rr(ctx,770,12,178,24+arr.length*22,12); ctx.fill(); arr.forEach(function(a,i){ ctx.fillStyle=a.c; ctx.fillRect(782,28+i*22,12,12); K.text(ctx,a.n+' '+a.v.toFixed(1)+'%',800,34+i*22,15,a.me?'#ffd23f':'#fff','left','Nunito,sans-serif'); });
  ctx.fillStyle='rgba(20,5,43,.7)'; K.rr(ctx,12,12,170,40,12); ctx.fill(); K.text(ctx,'Tu terreno: '+myPct+'%',97,32,17,'#fff'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing){ acc+=dt*9; while(acc>=1){ acc-=1; tick(); } } draw(dt); });
reset(); state='menu';
K.menu({big:'🟥',title:'Territorio.io',text:'Sal de tu zona dibujando una línea y vuelve para quedarte con todo lo que rodees. Si alguien toca tu línea mientras estás fuera, ¡pierdes! Corta las líneas de los rivales (bots) para eliminarlos.',onPlay:function(){ bestPct=0; reset(); },hint:'Flechas/WASD o desliza el dedo'});
window.__g={get state(){return state;},pct:function(){ return bestPct; }};
})();
