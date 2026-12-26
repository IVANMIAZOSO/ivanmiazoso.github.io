// Come Galletas — mueve al monstruo de plastilina para comer galletas y esquivar el brócoli. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,mx,tx,items,score,lives,sp,mouth;
function reset(){mx=300;tx=300;items=[];score=0;lives=3;sp=0;mouth=0;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
function update(dt){if(K.down('ArrowLeft','KeyA'))tx=mx-60;if(K.down('ArrowRight','KeyD'))tx=mx+60;tx=K.clamp(tx,60,540);mx+=(tx-mx)*Math.min(1,dt*10);mouth=Math.max(0,mouth-dt*3);
  sp-=dt;if(sp<=0){sp=Math.max(.35,1-score*.02);const r=Math.random();items.push({x:K.ri(50,550),y:-30,v:180+score*5,k:r<.7?'🍪':r<.92?'🥦':'⭐'});}
  items.forEach(i=>i.y+=i.v*dt);items=items.filter(i=>{if(i.y>680&&i.y<760&&Math.abs(i.x-mx)<70){mouth=1;if(i.k==='🥦'){lives--;K.sfx('bad');K.shake(8,.3);if(lives<=0)over();}else{score+=i.k==='⭐'?5:1;K.sfx('coin');K.burst(i.x,i.y,10,['#c68b59','#ffd23f'],150,.4,4);}return false;}return i.y<900;});}
function over(){state='over';K.sfx('lose');const r=K.best('come-galletas',score);setTimeout(()=>K.menu({big:'🍪',title:score+' galletas',text:'El monstruo no soporta el brócoli. Las estrellas valen 5. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra merienda',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#cdb4db';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#ffafcc';ctx.fillRect(-20,770,640,120);if(!items)return;
  items.forEach(i=>K.text(ctx,i.k,i.x,i.y,46,'#000'));
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(mx,778,80,14,0,0,7);ctx.fill();ctx.fillStyle='#4361ee';ctx.beginPath();ctx.ellipse(mx,720,78,62,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(mx-30,690,22,14,0,0,7);ctx.fill();
  ctx.fillStyle='#1b1b3a';ctx.beginPath();ctx.ellipse(mx,725,44,8+mouth*22+Math.sin(t*6)*2,0,0,7);ctx.fill();[-24,24].forEach(o=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(mx+o,670,17,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(mx+o+Math.sin(t*3)*4,672,7,0,7);ctx.fill();});
  K.text(ctx,'🍪 '+score+'   '+'❤'.repeat(lives),300,60,32,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🍪',title:'Come Galletas',text:'Arrastra (o usa las flechas) para mover al monstruo azul debajo de las galletas que caen. Las estrellas dan 5 puntos. ¡Esquiva el brócoli o perderás una vida!',onPlay:reset,hint:'Arrastra a los lados'});
window.__g={get state(){return state;},get score(){return score;},get items(){return items;}};
})();
