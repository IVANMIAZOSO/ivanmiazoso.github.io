// La Rana — el clásico de las tabernas: lanza fichas a la boca de la rana y a los agujeros. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
// mesa vista en perspectiva: agujeros con puntos; la rana en el centro (boca = 50 pts)
const H=[{x:150,y:330,p:5},{x:300,y:300,p:10},{x:450,y:330,p:5},{x:180,y:430,p:15},{x:420,y:430,p:15},{x:300,y:400,p:50,frog:1},{x:150,y:520,p:20},{x:300,y:520,p:25},{x:450,y:520,p:20}];
let state='menu',t=0,chips,score,cur,drag,flying,msg,msgT,round;
function reset(){chips=10;score=0;round=1;flying=null;msg='';state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||flying||chips<=0)return;drag={a:K.pos(e),b:K.pos(e)};});cv.addEventListener('pointermove',e=>{if(drag)drag.b=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.b.x-drag.a.x,dy=drag.b.y-drag.a.y;drag=null;if(dy>-30)return;chips--;const pow=Math.min(1,-dy/420);const tx=300+dx*0.9+K.rnd(-14,14),ty=700-pow*480+K.rnd(-14,14);flying={sx:300,sy:760,tx,ty,u:0};K.noise(0.08,0.04,2000);});
function land(x,y){let best=null;for(const h of H){const r=h.frog?26:24;if(Math.hypot(x-h.x,y-h.y)<r){best=h;break;}}if(best){score+=best.p;msg=best.frog?'¡¡RANA!! +50':'+'+best.p;msgT=1.2;K.sfx(best.frog?'win':'coin');K.burst(best.x,best.y,best.frog?40:12,best.frog?['#8ac926','#ffe066','#fff']:['#ffe066'],best.frog?260:140,.7,5);}else{msg=y<240?'¡Fuera de la mesa!':'Nada…';msgT=0.9;K.tone(180,.12,'triangle',.08);}
  if(chips<=0)setTimeout(()=>{state='over';const r=K.best('rana',score);K.menu({big:'🐸',title:score+' puntos',text:'Con 10 fichas. La boca de la rana vale 50. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra tirada',onPlay:reset});},900);}
function update(dt){if(msgT>0)msgT-=dt;if(flying){flying.u+=dt*1.5;if(flying.u>=1){const f=flying;flying=null;land(f.tx,f.ty);}}}
function draw(){K.base();ctx.fillStyle='#5e3b1f';ctx.fillRect(0,0,600,860);for(let i=0;i<20;i++){ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(0,i*44,600,3);}
  ctx.fillStyle='#a0522d';ctx.beginPath();ctx.moveTo(70,240);ctx.lineTo(530,240);ctx.lineTo(560,600);ctx.lineTo(40,600);ctx.fill();ctx.fillStyle='#c68642';ctx.beginPath();ctx.moveTo(85,252);ctx.lineTo(515,252);ctx.lineTo(540,588);ctx.lineTo(60,588);ctx.fill();
  ctx.fillStyle='#7f4a23';ctx.fillRect(40,600,520,40);
  H.forEach(h=>{if(h.frog){ctx.fillStyle='#6a994e';ctx.beginPath();ctx.ellipse(h.x,h.y+6,62,44,0,0,7);ctx.fill();ctx.fillStyle='#8ac926';ctx.beginPath();ctx.ellipse(h.x,h.y-8,52,36,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(h.x-26,h.y-40,13,0,7);ctx.arc(h.x+26,h.y-40,13,0,7);ctx.fill();ctx.fillStyle='#222';ctx.beginPath();ctx.arc(h.x-26,h.y-40,6,0,7);ctx.arc(h.x+26,h.y-40,6,0,7);ctx.fill();ctx.fillStyle='#3d0c02';ctx.beginPath();ctx.ellipse(h.x,h.y,24+Math.sin(t*3)*2,16+Math.sin(t*3)*3,0,0,7);ctx.fill();}
    else{ctx.fillStyle='#3d2314';ctx.beginPath();ctx.ellipse(h.x,h.y,24,16,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(h.x,h.y-3,24,10,0,Math.PI,0);ctx.fill();}K.text(ctx,h.p+'',h.x,h.y+(h.frog?40:30),18,'#fff3c4');});
  if(flying){const u=flying.u,x=flying.sx+(flying.tx-flying.sx)*u,y=flying.sy+(flying.ty-flying.sy)*u-Math.sin(u*Math.PI)*160,s=1.3-u*0.6;ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(x,y,14*s,9*s,0,0,7);ctx.fill();ctx.strokeStyle='#b8860b';ctx.lineWidth=2;ctx.stroke();}
  if(drag){const dx=drag.b.x-drag.a.x,dy=drag.b.y-drag.a.y;const pow=Math.min(1,Math.max(0,-dy/420));ctx.setLineDash([6,8]);ctx.strokeStyle='rgba(255,243,196,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,760);ctx.lineTo(300+dx*0.9,700-pow*480);ctx.stroke();ctx.setLineDash([]);}
  for(let i=0;i<chips;i++){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(60+i*26,800,11,7,0,0,7);ctx.fill();}K.text(ctx,score+' pts',300,60,42,'#fff3c4');K.text(ctx,'Desliza hacia arriba: más largo = más lejos',300,120,18,'#e6ccb2');if(msgT>0)K.text(ctx,msg,300,190,36,'#ffe066');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐸',title:'La Rana',text:'El juego de taberna de toda la vida: desliza hacia arriba para lanzar cada ficha a la mesa. Los agujeros dan de 5 a 25 puntos y la boca de la rana, 50. Tienes 10 fichas.',onPlay:reset,hint:'Desliza hacia arriba'});
window.__g={get state(){return state;},get score(){return score;},get chips(){return chips;}};
})();
