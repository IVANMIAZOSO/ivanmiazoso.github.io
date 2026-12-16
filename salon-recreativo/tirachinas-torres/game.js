// Tirachinas y Torres — lanza piedras con el tirachinas para derribar torres y atrapar a los bichos. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
var GY=480,SX=150,SY=380,lvl,blocks,bugs,shot,shotsLeft,drag=null,state='menu',t=0,score,trail=[],msg='',msgT=0,settleT=0;
var BS=34;
function build(){ blocks=[]; bugs=[]; var n=Math.min(lvl,8),x0=560; var layouts=[[[0,3],[2,3]],[[0,4],[1,2],[3,4]],[[0,3],[1,5],[2,3],[4,4]],[[0,5],[1,5],[3,6],[4,6]],[[0,2],[1,4],[2,6],[3,4],[4,2]],[[0,6],[2,7],[4,6],[6,3]],[[0,4],[1,6],[2,8],[3,6],[4,4],[6,5]],[[0,7],[1,3],[2,8],[3,3],[4,7],[6,6],[7,4]]];
  var L=layouts[(n-1)%layouts.length]; L.forEach(function(c){ for(var k=0;k<c[1];k++) blocks.push({c:c[0],k:k,x:x0+c[0]*BS,y:GY-(k+1)*BS,vx:0,vy:0,fly:false,hp:k%3===2?2:1,mat:k%3===2?'stone':'wood'}); bugs.push({c:c[0],x:x0+c[0]*BS+BS/2,y:GY-(c[1])*BS-18,vy:0,dead:false}); });
  shotsLeft=Math.max(3,Math.ceil(L.length*0.8)+1); shot=null; }
function reset(){ lvl=1; score=0; build(); state='play'; }
function colTop(c){ var h=0; blocks.forEach(function(b){ if(!b.fly&&b.c===c) h=Math.max(h,b.k+1); }); return h; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||shot||state!=='play'||shotsLeft<=0) return; var p=K.pos(e); if(Math.hypot(p.x-SX,p.y-SY)<120) drag=p; });
cv.addEventListener('pointermove',function(e){ if(drag) drag=K.pos(e); });
window.addEventListener('pointerup',function(){ if(!drag) return; var dx=SX-drag.x,dy=SY-drag.y,d=Math.min(110,Math.hypot(dx,dy)); if(d>20){ var a=Math.atan2(dy,dx); shot={x:SX,y:SY,vx:Math.cos(a)*d*8.2,vy:Math.sin(a)*d*8.2,life:6}; shotsLeft--; trail=[]; K.tone(400,0.15,'sine',0.15,900); } drag=null; });
function step(dt){ if(shot){ shot.vy+=700*dt; shot.x+=shot.vx*dt; shot.y+=shot.vy*dt; shot.life-=dt; trail.push([shot.x,shot.y]); if(shot.y>GY-12){ shot.y=GY-12; shot.vy*=-0.3; shot.vx*=0.7; }
    blocks.forEach(function(b){ if(b.fly||!shot) return; if(shot.x>b.x-10&&shot.x<b.x+BS+10&&shot.y>b.y-10&&shot.y<b.y+BS+10){ var sp=Math.hypot(shot.vx,shot.vy); if(sp<120) return; b.hp-=sp>500?2:1; K.tone(b.mat==='stone'?160:260,0.08,'square',0.15); if(b.hp<=0){ b.fly=true; b.vx=shot.vx*0.6+K.rnd(-60,60); b.vy=shot.vy*0.4-K.rnd(100,250); score+=b.mat==='stone'?50:20; } shot.vx*=0.55; shot.vy*=0.55; } });
    bugs.forEach(function(g){ if(!g.dead&&shot&&Math.hypot(shot.x-g.x,shot.y-g.y)<26){ kill(g); } }); if(shot.life<=0||shot.x>1000||shot.x<-50||(Math.abs(shot.vx)<20&&shot.y>=GY-13)) { shot=null; settleT=1.2; } }
  blocks.forEach(function(b){ if(b.fly){ b.vy+=800*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; } }); blocks=blocks.filter(function(b){ return !b.fly||b.y<700; });
  var changed=true; while(changed){ changed=false; for(var c=0;c<12;c++){ var col=blocks.filter(function(b){ return !b.fly&&b.c===c; }).sort(function(a,b){ return a.k-b.k; }); col.forEach(function(b,i){ if(b.k!==i){ b.k=i; changed=true; } }); } }
  blocks.forEach(function(b){ if(!b.fly){ var ty=GY-(b.k+1)*BS; b.y+=(ty-b.y)*Math.min(1,dt*12); } });
  bugs.forEach(function(g){ if(g.dead) return; var ty=GY-colTop(g.c)*BS-18; if(g.y<ty-2){ g.vy+=900*dt; g.y+=g.vy*dt; if(g.y>=ty){ var fall=g.vy; g.y=ty; g.vy=0; if(fall>330) kill(g); } } else { g.y=ty; g.vy=0; } });
  if(settleT>0){ settleT-=dt; if(settleT<=0) check(); } }
function kill(g){ g.dead=true; score+=100; K.sfx('pop'); K.burst(g.x,g.y,24,['#3dff8b','#fff'],240,0.7,5); }
function check(){ if(bugs.every(function(g){ return g.dead; })){ score+=shotsLeft*150; K.sfx('win'); msg='¡Nivel '+lvl+' superado! +'+shotsLeft*150; msgT=1.8; lvl++; setTimeout(function(){ if(state==='play') build(); },1600); } else if(shotsLeft<=0){ state='over'; K.sfx('lose'); var b=K.best('tt',score); K.menu({big:'🪨',title:'Sin piedras',text:'Llegaste al nivel <b>'+lvl+'</b> con '+score+' puntos.'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); } }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,540); g.addColorStop(0,'#7fd6ff'); g.addColorStop(1,'#d8f3ff'); ctx.fillStyle=g; ctx.fillRect(0,0,960,540); ctx.fillStyle='rgba(255,255,255,.9)'; [[200,80],[520,60],[800,110]].forEach(function(c,i){ var x=(c[0]+t*10*(i+1))%1100-80; ctx.beginPath(); ctx.arc(x,c[1],26,0,7); ctx.arc(x+30,c[1]-10,32,0,7); ctx.arc(x+62,c[1],24,0,7); ctx.fill(); });
  ctx.fillStyle='#6cc24a'; ctx.fillRect(0,GY,960,60); ctx.fillStyle='#4e9a32'; ctx.fillRect(0,GY,960,8); if(!blocks) return;
  blocks.forEach(function(b){ ctx.fillStyle=b.mat==='stone'?(b.hp<2?'#8a8a9a':'#a9a9b8'):'#c98a4a'; ctx.fillRect(b.x+1,b.y+1,BS-2,BS-2); ctx.strokeStyle=b.mat==='stone'?'#6a6a7a':'#8a5a2a'; ctx.lineWidth=2; ctx.strokeRect(b.x+2,b.y+2,BS-4,BS-4); if(b.mat==='wood'){ ctx.beginPath(); ctx.moveTo(b.x+6,b.y+BS/2); ctx.lineTo(b.x+BS-6,b.y+BS/2); ctx.stroke(); } });
  ctx.font='30px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; bugs.forEach(function(gg){ if(!gg.dead) ctx.fillText('👾',gg.x,gg.y+Math.sin(t*4+gg.x)*2); });
  ctx.strokeStyle='#6b3a1a'; ctx.lineWidth=12; ctx.beginPath(); ctx.moveTo(SX,GY); ctx.lineTo(SX,SY+30); ctx.lineTo(SX-22,SY-10); ctx.moveTo(SX,SY+30); ctx.lineTo(SX+22,SY-10); ctx.stroke();
  var px=SX,py=SY; if(drag){ var dx=drag.x-SX,dy=drag.y-SY,d=Math.hypot(dx,dy),m=Math.min(110,d)/(d||1); px=SX+dx*m; py=SY+dy*m; ctx.fillStyle='rgba(0,0,0,.35)'; var vx=(SX-px)*8.2,vy=(SY-py)*8.2,x=px,y=py; for(var k=0;k<24;k++){ x+=vx*0.04; y+=vy*0.04; vy+=700*0.04; ctx.beginPath(); ctx.arc(x,y,3,0,7); ctx.fill(); } }
  ctx.strokeStyle='#3a1d0e'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(SX-22,SY-10); ctx.lineTo(px,py); ctx.lineTo(SX+22,SY-10); ctx.stroke(); if(!shot&&shotsLeft>0&&state==='play'){ ctx.fillStyle='#777'; ctx.beginPath(); ctx.arc(px,py,12,0,7); ctx.fill(); }
  ctx.fillStyle='rgba(0,0,0,.25)'; trail.forEach(function(p,i){ if(i%3===0){ ctx.beginPath(); ctx.arc(p[0],p[1],2,0,7); ctx.fill(); } }); if(shot){ ctx.fillStyle='#666'; ctx.beginPath(); ctx.arc(shot.x,shot.y,12,0,7); ctx.fill(); ctx.fillStyle='#999'; ctx.beginPath(); ctx.arc(shot.x-3,shot.y-3,4,0,7); ctx.fill(); }
  K.drawParts(ctx); K.text(ctx,'Nivel '+lvl+'  ·  '+score+' pts',20,30,24,'#fff','left'); K.text(ctx,'Piedras: '+'🪨'.repeat(Math.max(0,shotsLeft)),940,30,20,'#fff','right'); if(msgT>0){ msgT-=dt; K.text(ctx,msg,480,200,34,'#ffd23f'); } }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,400); draw(dt); });
reset(); state='menu';
K.menu({big:'🪨',title:'Tirachinas y Torres',text:'Tira de la goma hacia atrás y suelta para lanzar piedras. Derriba los bloques (la piedra gris aguanta dos golpes) para que los bichos 👾 caigan o dales directamente. Las piedras que te sobren dan puntos extra.',onPlay:reset,hint:'Arrastra desde el tirachinas hacia atrás y suelta'});
window.__g={get state(){return state;},get bugs(){return bugs;},get blocks(){return blocks;},get lvl(){return lvl;}};
})();
