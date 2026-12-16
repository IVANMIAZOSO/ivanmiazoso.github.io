// Bateo Estrella — batea en el momento justo y busca el jonrón. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const PX=300,PY=250,HY=720;let state='menu',t=0,ball,pitchN,score,strikes,msg='',msgT=0,swing=0,wait=0,hitBall=null,combo,stars=[];
const TOTAL=12;
function reset(){pitchN=0;score=0;strikes=0;combo=0;ball=null;hitBall=null;wait=1.2;state='play';}
function pitch(){pitchN++;const lvl=Math.min(1,pitchN/TOTAL);const type=Math.random()<0.25+lvl*0.3?(Math.random()<0.5?'curva':'cambio'):'recta';
  const T=type==='recta'?K.rnd(0.95,0.75)-lvl*0.12:type==='curva'?K.rnd(1.0,0.85):K.rnd(1.25,1.1);const tx=PX+K.rnd(-60,60),cx=type==='curva'?K.rnd(-90,90):0;const inZone=Math.abs(tx-PX)<46||Math.random()<0.7;
  ball={p:0,T,type,tx:inZone?PX+K.clamp(tx-PX,-44,44):PX+(Math.random()<0.5?-1:1)*K.rnd(70,95),cx,swung:false};K.noise(0.12,0.08,1200);}
function bxy(b){const e=b.p;return{x:PX+(b.tx-PX)*e+b.cx*Math.sin(e*Math.PI),y:PY+(HY-PY)*(e*e*0.4+e*0.6),r:4+e*12};}
function doSwing(){if(state!=='play'||!K.playing||swing>0)return;swing=0.35;K.noise(0.15,0.12,600,null,'bandpass');if(!ball||ball.swung)return;ball.swung=true;const e=ball.p,pos=bxy(ball);const err=Math.abs(e-0.96),dx=Math.abs(pos.x-PX);
  if(e>0.8&&e<1.08&&dx<60){const q=K.clamp(1-err/0.12-dx/150,0,1);let kind,pts;if(q>0.82){kind='¡JONRÓN!';pts=100;}else if(q>0.6){kind='¡Triple!';pts=60;}else if(q>0.4){kind='Doble';pts=40;}else if(q>0.2){kind='Sencillo';pts=20;}else{kind='Foul';pts=5;}
    combo=pts>=20?combo+1:0;const bonus=pts>=20&&combo>1?combo*5:0;score+=pts+bonus;msg=kind+(bonus?' +combo':'');msgT=1.4;K.sfx(q>0.82?'win':'coin');K.tone(900,0.05,'square',0.2);
    hitBall={x:pos.x,y:pos.y,vx:(pos.x-PX)*3+K.rnd(-120,120)*(1-q),vy:-(400+q*700),r:pos.r,l:1.6};if(q>0.82){K.shake(8,0.3);for(let i=0;i<30;i++)stars.push({x:K.rnd(0,600),y:K.rnd(0,400),l:K.rnd(0.5,1.5)});}ball=null;wait=1.7;}
  else{strikes++;combo=0;msg='¡Strike '+strikes+'!';msgT=1;K.sfx('hit');}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();doSwing();});K.on('Space',doSwing);
function over(){state='over';const rb=K.best('bateo',score);K.sfx('lose');K.menu({big:'⚾',title:score+' puntos',text:(strikes>=3?'¡Tres strikes, eliminado! ':'Fin de la serie. ')+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Batear otra vez',onPlay:reset});}
function update(dt){if(swing>0)swing-=dt;if(msgT>0)msgT-=dt;stars.forEach(s=>s.l-=dt);stars=stars.filter(s=>s.l>0);
  if(hitBall){hitBall.x+=hitBall.vx*dt;hitBall.y+=hitBall.vy*dt;hitBall.vy+=500*dt;hitBall.r*=1-0.9*dt;hitBall.l-=dt;if(hitBall.l<=0)hitBall=null;}
  if(ball){ball.p+=dt/ball.T;if(ball.p>1.15){const pos=bxy(ball);if(!ball.swung){if(Math.abs(pos.x-PX)<50){strikes++;combo=0;msg='¡Strike '+strikes+'! (sin batear)';K.sfx('hit');}else{msg='Bola: bien visto (+3)';score+=3;K.sfx('click');}msgT=1.2;}ball=null;wait=1.1;}}
  else if(!hitBall||wait>0){wait-=dt;if(wait<=0){if(strikes>=3||pitchN>=TOTAL){over();return;}pitch();}}}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#1a1a5e');g.addColorStop(0.35,'#3d2f8f');g.addColorStop(0.36,'#2fa84f');g.addColorStop(1,'#1f7a39');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
  for(let i=0;i<12;i++){ctx.fillStyle='rgba(255,255,200,'+(0.5+0.4*Math.sin(t*2+i))+')';ctx.beginPath();ctx.arc(30+i*50,40+(i%3)*12,5,0,7);ctx.fill();}stars.forEach(s=>K.text(ctx,'★',s.x,s.y,20,'#ffd23f'));
  ctx.fillStyle='#c98a4b';ctx.beginPath();ctx.ellipse(PX,PY+20,90,26,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(PX-60,860);ctx.lineTo(PX-10,PY+30);ctx.lineTo(PX+10,PY+30);ctx.lineTo(PX+60,860);ctx.fill();
  ctx.fillStyle='#c98a4b';ctx.beginPath();ctx.ellipse(PX,HY+40,180,60,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(PX-22,HY+20);ctx.lineTo(PX+22,HY+20);ctx.lineTo(PX+22,HY+32);ctx.lineTo(PX,HY+44);ctx.lineTo(PX-22,HY+32);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.strokeRect(PX-48,HY-110,96,120);ctx.setLineDash([]);
  const wind=ball&&ball.p<0.1?1:0;ctx.save();ctx.translate(PX,PY);ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2;K.rr(ctx,-12,-46,24,36,6);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-54,9,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ff3d3d';ctx.beginPath();ctx.arc(0,-57,9,Math.PI,0);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(10,-40);ctx.lineTo(24,wind?-70:-26);ctx.stroke();ctx.restore();
  if(ball){const p=bxy(ball);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(p.x,HY+30-(1-ball.p)*(HY-PY)*0.1,p.r,p.r*0.4,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='#ff3d3d';ctx.beginPath();ctx.arc(p.x-p.r*0.6,p.y,p.r*0.7,-0.8,0.8);ctx.stroke();}
  if(hitBall){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hitBall.x,hitBall.y,Math.max(2,hitBall.r),0,7);ctx.fill();}
  ctx.save();ctx.translate(PX+120,HY+10);const sw=swing>0?(1-swing/0.35):0;ctx.rotate(-1.9+sw*3.4);ctx.fillStyle='#d9a066';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(5,0);ctx.lineTo(9,-150);ctx.arc(0,-150,9,0,Math.PI,true);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  ctx.fillStyle='#2b59c3';ctx.beginPath();ctx.arc(PX+150,HY+70,34,Math.PI,0);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.restore();
  ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,14,80,170,92,12);ctx.fill();ctx.stroke();K.text(ctx,'Puntos '+score,99,100,22,'#111');K.text(ctx,'Lanzamiento '+Math.min(pitchN,TOTAL)+'/'+TOTAL,99,126,16,'#111');K.text(ctx,'Strikes '+'●'.repeat(strikes)+'○'.repeat(Math.max(0,3-strikes)),99,152,16,'#ff3d3d');
  if(ball&&ball.p<0.25)K.text(ctx,ball.type==='recta'?'Recta':ball.type==='curva'?'¡Curva!':'Cambio de velocidad',PX,PY-90,20,'#fff');
  if(msgT>0){ctx.fillStyle='#fff';K.rr(ctx,150,380,300,60,30);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,msg,300,410,28,'#ff3d3d');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'⚾',title:'Bateo Estrella',text:'El lanzador te tira 12 bolas: rectas, curvas y cambios de velocidad. Toca para batear justo cuando la bola llega al plato. Cuanto mejor sea el momento, más lejos va: sencillo, doble, triple o ¡jonrón! Las bolas fuera de la zona no se batean. Con 3 strikes quedas eliminado.',onPlay:reset,hint:'Toca la pantalla o pulsa Espacio para batear'});
window.__g={get state(){return state;},get ball(){return ball;},get score(){return score;},get strikes(){return strikes;},swing:doSwing};
})();
