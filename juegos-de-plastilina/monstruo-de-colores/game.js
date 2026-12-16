// Monstruo de Colores — el monstruo cambia de color: dale solo las bolas de plastilina de su color. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const C=[['#ff5d8f','rosa'],['#4cc9f0','azul'],['#ffd23f','amarillo'],['#7bd389','verde']];
let state='menu',t=0,mon,balls,score,lives,sp,chg;
function reset(){mon=0;balls=[];score=0;lives=3;sp=0;chg=5;state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const b of balls){if(!b.fly&&Math.hypot(b.x-p.x,b.y-p.y)<42){b.fly=1;b.k=0;b.sx=b.x;b.sy=b.y;K.tone(400,.05,'triangle',.08);break;}}});
function update(dt){chg-=dt;if(chg<=0){chg=K.rnd(3,6);mon=(mon+K.ri(1,3))%4;K.tone(200,.15,'sawtooth',.06);}sp-=dt;if(sp<=0){sp=Math.max(.4,1-score*.015);balls.push({x:-30,y:K.ri(520,760),c:K.ri(0,3),v:110+score*3});}
  balls.forEach(b=>{if(b.fly){b.k+=dt*2.5;b.x=b.sx+(300-b.sx)*b.k;b.y=b.sy+(260-b.sy)*b.k-Math.sin(b.k*Math.PI)*100;if(b.k>=1){b.done=1;if(b.c===mon){score++;K.sfx('coin');K.burst(300,260,10,[C[b.c][0]],150,.4,5);}else{lives--;K.sfx('bad');K.shake(8,.3);if(lives<=0)over();}}}else{b.x+=b.v*dt;if(b.x>640){b.done=1;if(b.c===mon){lives--;K.sfx('bad');if(lives<=0)over();}}}});balls=balls.filter(b=>!b.done);}
function over(){if(state!=='play')return;state='over';const r=K.best('monstruo-de-colores',score);setTimeout(()=>K.menu({big:'👾',title:score+' bolas',text:'Pierdes una vida si le das una bola de otro color o si dejas escapar una de su color. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#f8edeb';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#d6ccc2';ctx.fillRect(-20,480,640,320);if(mon==null)return;
  const c=C[mon][0];const s=1+Math.sin(t*3)*.03;ctx.save();ctx.translate(300,260);ctx.scale(s,1/s);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-110,90);for(let i=0;i<=8;i++)ctx.lineTo(-110+i*27.5,90+(i%2?16:0));ctx.lineTo(110,0);ctx.quadraticCurveTo(110,-120,0,-120);ctx.quadraticCurveTo(-110,-120,-110,0);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(-50,-70,26,14,-.4,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-36,-30,22,0,7);ctx.arc(36,-30,22,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-34,-28,9,0,7);ctx.arc(38,-28,9,0,7);ctx.fill();ctx.fillStyle='#3a2e39';ctx.beginPath();ctx.ellipse(0,30,46,20+Math.sin(t*6)*6,0,0,7);ctx.fill();ctx.restore();
  K.text(ctx,'Ahora come: '+C[mon][1],300,440,26,'#3a2e39');balls.forEach(b=>{ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.arc(b.x+3,b.y+5,30,0,7);ctx.fill();ctx.fillStyle=C[b.c][0];ctx.beginPath();ctx.arc(b.x,b.y,30,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(b.x-10,b.y-10,9,0,7);ctx.fill();});
  K.text(ctx,score+' pts   '+'❤'.repeat(lives),300,50,30,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'👾',title:'Monstruo de Colores',text:'Por la cinta pasan bolas de plastilina. Toca las que son del mismo color que el monstruo para lanzárselas. ¡Ojo, que cambia de color cada pocos segundos! Si le das otro color o dejas escapar una del suyo, pierdes una vida.',onPlay:reset,hint:'Toca las bolas de su color'});
window.__g={get state(){return state;},get mon(){return mon;},get score(){return score;}};
})();
