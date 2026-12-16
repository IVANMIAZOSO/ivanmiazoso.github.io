// Derriba Latas — lanza la pelota de trapo y tumba la pirámide de latas de la feria. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,cans,ball,balls,score,round,drag;
function setup(){cans=[];const rows=round<3?3:4;for(let r=0;r<rows;r++)for(let i=0;i<rows-r;i++)cans.push({x:300+(i-(rows-r-1)/2)*52,y:360-r*66,vx:0,vy:0,a:0,va:0,down:false});balls=3;ball=null;}
function reset(){score=0;round=1;setup();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||ball||!K.playing)return;drag={s:K.pos(e),c:K.pos(e)};});
cv.addEventListener('pointermove',e=>{if(drag)drag.c=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.c.x-drag.s.x,dy=drag.c.y-drag.s.y;drag=null;if(dy>-30)return;ball={x:300,y:760,z:0,vx:dx*1.6,vy:dy*1.8,r:26};balls--;K.noise(.1,.05,700);});
function update(dt){if(ball){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.r=Math.max(12,26-(760-ball.y)/30);cans.forEach(c=>{if(!c.down&&Math.abs(ball.x-c.x)<34&&Math.abs(ball.y-c.y)<40&&ball.y<420){c.down=true;c.vx=ball.vx*0.4+K.rnd(-80,80);c.vy=-K.rnd(100,260);c.va=K.rnd(-8,8);K.tone(K.rnd(500,800),.08,'square',.12);ball.vx*=.7;ball.vy*=.85;}});if(ball.y<100||ball.x<-40||ball.x>640){ball=null;afterThrow();}}
  cans.forEach(c=>{if(!c.down){/* sin apoyo cae */const below=cans.filter(o=>!o.down&&Math.abs(o.x-c.x)<50&&Math.abs(o.y-(c.y+66))<5);if(c.y<350&&below.length<2&&Math.random()<dt*6){c.down=true;c.vx=K.rnd(-60,60);c.vy=-40;c.va=K.rnd(-5,5);K.tone(600,.05,'square',.08);}}else{c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt;if(c.y>560){c.y=560;c.vy*=-.3;c.vx*=.7;c.va*=.6;}}});}
function afterThrow(){setTimeout(()=>{if(state!=='play')return;if(cans.every(c=>c.down)){const pts=10+balls*10;score+=pts;K.sfx('win');round++;setup();}else if(balls<=0){state='over';score+=cans.filter(c=>c.down).length;K.sfx('lose');const r=K.best('derriba-latas',score);setTimeout(()=>K.menu({big:'🥫',title:score+' puntos',text:'Llegaste a la pirámide '+round+'. Apunta a la base: si caen las de abajo, se viene abajo todo. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra tirada',onPlay:reset}),400);}},900);}
function draw(){K.base();ctx.fillStyle='#ffddd2';ctx.fillRect(0,0,600,860);for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#e63946':'#fff';ctx.fillRect(i*50,0,50,90);}ctx.fillStyle='#9c6644';ctx.fillRect(60,396,480,30);ctx.fillStyle='#7f5539';ctx.fillRect(0,590,600,270);for(let i=0;i<6;i++){ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(0,600+i*45,600,3);}if(!cans)return;
  cans.forEach(c=>{ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='#adb5bd';K.rr(ctx,-22,-30,44,60,6);ctx.fill();ctx.fillStyle=['#2a9d8f','#e76f51','#3a86ff'][Math.abs(Math.round(c.x))%3];ctx.fillRect(-22,-14,44,26);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-14,-28,6,56);ctx.restore();});
  if(ball){ctx.fillStyle='#f4a261';ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,7);ctx.fill();ctx.strokeStyle='#bc6c25';ctx.lineWidth=2;ctx.stroke();}else{ctx.fillStyle='#f4a261';ctx.beginPath();ctx.arc(300,760,26,0,7);ctx.fill();}
  if(drag){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(300,760);ctx.lineTo(300+(drag.c.x-drag.s.x)*1.6*.4,760+(drag.c.y-drag.s.y)*1.8*.4);ctx.stroke();ctx.setLineDash([]);}
  K.text(ctx,score+' pts · pirámide '+round+' · pelotas '+'●'.repeat(Math.max(0,balls)),300,130,22,'#3d2314');K.text(ctx,'Desliza hacia arriba para lanzar',300,830,18,'#f1e3cf');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🥫',title:'Derriba Latas',text:'Como en la feria: desliza el dedo hacia arriba para lanzar la pelota de trapo y tumbar toda la pirámide con 3 pelotas. Si las tiras todas, ganas puntos extra por cada pelota que te sobre.',onPlay:reset,hint:'Desliza hacia arriba'});
window.__g={get state(){return state;},get cans(){return cans;},get balls(){return balls;}};
})();
