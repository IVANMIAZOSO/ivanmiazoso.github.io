// Fusión de Frutas — suelta frutas; dos iguales se fusionan en una mayor. Física propia. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
var BX=40,BW=460,BT=170,BB=820,LINE=210,F,cur,nextK,score,state='menu',t=0,dropX=270,cd=0,overT=0,maxK;
var TY=[{r:16,c:'#d6336c',e:'🍒'},{r:22,c:'#e8590c',e:'🍓'},{r:30,c:'#7048e8',e:'🍇'},{r:36,c:'#fd7e14',e:'🍊'},{r:44,c:'#f03e3e',e:'🍎'},{r:52,c:'#ffd43b',e:'🍐'},{r:60,c:'#ff922b',e:'🍑'},{r:70,c:'#fcc419',e:'🍍'},{r:82,c:'#51cf66',e:'🍈'},{r:96,c:'#2f9e44',e:'🍉'},{r:110,c:'#ffd23f',e:'⭐'}];
function reset(){ F=[]; score=0; cur=K.ri(0,2); nextK=K.ri(0,2); cd=0; overT=0; maxK=0; state='play'; }
function drop(){ if(cd>0||state!=='play'||!K.playing) return; var r=TY[cur].r; F.push({x:K.clamp(dropX,BX+r,BX+BW-r),y:BT-10,vx:0,vy:0,k:cur,age:0,pop:0}); cur=nextK; nextK=K.ri(0,Math.min(4,1+Math.floor(maxK/2))); cd=0.5; K.tone(300,0.05,'sine',0.12); }
cv.addEventListener('pointermove',function(e){ dropX=K.pos(e).x; }); cv.addEventListener('pointerdown',function(e){ dropX=K.pos(e).x; }); cv.addEventListener('pointerup',function(e){ if(K.playing){ dropX=K.pos(e).x; drop(); } });
K.on('Space',drop);
function step(dt){ cd-=dt; if(K.down('ArrowLeft')) dropX-=360*dt; if(K.down('ArrowRight')) dropX+=360*dt; dropX=K.clamp(dropX,BX,BX+BW);
  var sub=5,h=dt/sub; for(var s=0;s<sub;s++){ F.forEach(function(f){ f.vy+=1400*h; f.x+=f.vx*h; f.y+=f.vy*h; f.vx*=0.995; var r=TY[f.k].r; if(f.x<BX+r){ f.x=BX+r; f.vx*=-0.3; } if(f.x>BX+BW-r){ f.x=BX+BW-r; f.vx*=-0.3; } if(f.y>BB-r){ f.y=BB-r; f.vy*=-0.2; f.vx*=0.9; } });
    for(var i=0;i<F.length;i++) for(var j=i+1;j<F.length;j++){ var a=F[i],b=F[j]; if(a.dead||b.dead) continue; var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||0.01,rr=TY[a.k].r+TY[b.k].r; if(d<rr){ if(a.k===b.k&&a.k<TY.length-1){ a.dead=b.dead=true; var nk=a.k+1; F.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,vx:0,vy:-60,k:nk,age:1,pop:1}); score+=(nk+1)*(nk+2)/2*5; maxK=Math.max(maxK,nk); K.tone(300+nk*70,0.12,'triangle',0.18,600+nk*80); K.burst((a.x+b.x)/2,(a.y+b.y)/2,16,TY[nk].c,200,0.5,5); if(nk===TY.length-1) K.sfx('win'); continue; }
      var nx=dx/d,ny=dy/d,ov=rr-d,ma=TY[a.k].r*TY[a.k].r,mb=TY[b.k].r*TY[b.k].r,ta=mb/(ma+mb),tb=ma/(ma+mb); a.x-=nx*ov*ta; a.y-=ny*ov*ta; b.x+=nx*ov*tb; b.y+=ny*ov*tb; var rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny; if(rv<0){ var im=-1.2*rv; a.vx-=nx*im*ta; a.vy-=ny*im*ta; b.vx+=nx*im*tb; b.vy+=ny*im*tb; } } } F=F.filter(function(f){ return !f.dead; }); }
  F.forEach(function(f){ f.age+=dt; f.pop=Math.max(0,f.pop-dt*4); }); var over=F.some(function(f){ return f.age>1.5&&f.y-TY[f.k].r<LINE&&Math.abs(f.vy)<60; }); if(over){ overT+=dt; if(overT>2) end(); } else overT=Math.max(0,overT-dt); }
function end(){ state='over'; K.sfx('lose'); var b=K.best('ff',score); K.menu({big:'🍉',title:'¡Caja llena!',text:'Puntos: <b>'+score+'</b> · Fruta mayor: '+TY[maxK].e+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); }
function fruit(x,y,k,s){ var r=TY[k].r*(s||1); ctx.fillStyle=TY[k].c; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x-r*0.35,y-r*0.35,r*0.3,0,7); ctx.fill(); ctx.font=Math.round(r*1.15)+'px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(TY[k].e,x,y+r*0.06); }
function draw(){ K.base(); var g=ctx.createLinearGradient(0,0,0,860); g.addColorStop(0,'#ffe8cc'); g.addColorStop(1,'#ffc9de'); ctx.fillStyle=g; ctx.fillRect(0,0,540,860); ctx.fillStyle='#fff4e6'; ctx.fillRect(BX,BT,BW,BB-BT); ctx.strokeStyle='#c2895a'; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(BX-5,BT); ctx.lineTo(BX-5,BB+5); ctx.lineTo(BX+BW+5,BB+5); ctx.lineTo(BX+BW+5,BT); ctx.stroke();
  ctx.strokeStyle=overT>0?'rgba(255,0,60,'+(0.5+Math.sin(t*20)*0.5)+')':'rgba(255,61,110,.4)'; ctx.lineWidth=3; ctx.setLineDash([10,8]); ctx.beginPath(); ctx.moveTo(BX,LINE); ctx.lineTo(BX+BW,LINE); ctx.stroke(); ctx.setLineDash([]); if(!F) return;
  F.forEach(function(f){ fruit(f.x,f.y,f.k,1+f.pop*0.25); }); if(state==='play'&&cd<=0){ var r=TY[cur].r,x=K.clamp(dropX,BX+r,BX+BW-r); ctx.strokeStyle='rgba(0,0,0,.15)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,BT); ctx.lineTo(x,BB); ctx.stroke(); fruit(x,BT-30,cur); }
  K.text(ctx,String(score),30,40,34,'#d6336c','left'); K.text(ctx,'Siguiente',470,30,16,'#7a4a2a','center','Nunito,sans-serif'); fruit(470,80,nextK,Math.min(1,26/TY[nextK].r));
  for(var i=0;i<TY.length;i++){ ctx.font='20px serif'; ctx.textAlign='center'; ctx.fillText(TY[i].e,60+i*42,845); } K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,300); draw(); });
reset(); state='menu';
K.menu({big:'🍉',title:'Fusión de Frutas',text:'Suelta frutas en la caja. Cuando dos iguales se tocan, se fusionan en la siguiente más grande (de 🍒 hasta ⭐). Si la caja se llena por encima de la línea, se acaba.',onPlay:reset,hint:'Mueve y toca/suelta para dejar caer · teclado ← → y Espacio'});
window.__g={get state(){return state;},get fruits(){return F;},drop:drop,get score(){return score;},setX:function(x){dropX=x;}};
})();
