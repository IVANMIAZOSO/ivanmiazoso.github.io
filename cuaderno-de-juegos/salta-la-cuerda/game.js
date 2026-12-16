// Salta la Comba — salta en el momento justo; la cuerda gira cada vez más rápido. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,600);
let ang,spd,jy,jv,score,state='menu',t=0,lastAng,perfect,msg,mt;
function reset(){ang=Math.PI*0.9;spd=2.6;jy=0;jv=0;score=0;state='play';perfect=0;msg='';mt=0;}
function jump(){if(state!=='play'||!K.playing||jy>0)return;jv=520;jy=0.01;K.sfx('jump');}
function ropeY(){return 300+Math.sin(ang)*220;}
function step(dt){const prev=ang;ang+=spd*dt;if(jy>0){jy+=jv*dt;jv-=1500*dt;if(jy<=0){jy=0;jv=0;K.tone(120,0.05,'sine',0.15);}}
  const crossed=Math.floor((prev-Math.PI/2)/(Math.PI*2))!==Math.floor((ang-Math.PI/2)/(Math.PI*2));if(crossed){if(jy<34){state='over';K.sfx('hit');K.shake(10);const b=K.best('comba',score);setTimeout(()=>K.menu({big:'🪢',title:'¡Te has enredado!',text:'Saltos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),600);}
    else{score++;const good=jy>60&&jy<140;if(good){perfect++;msg='¡Perfecto!';}else{perfect=0;msg='';}mt=0.6;K.tone(500+score*8,0.06,'triangle',0.1);spd=Math.min(9,spd+0.12+(score%10===0?0.4:0));if(score%10===0){K.sfx('coin');K.burst(400,200,24,['#ff4081','#ffeb3b','#40c4ff'],240,0.7,6);}}}if(mt>0)mt-=dt;}
cv.addEventListener('pointerdown',jump);K.on('Space',jump);K.on('ArrowUp',jump);
function kid(x,y,col,arm,face){ctx.strokeStyle='#5d4037';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-8,y-50);ctx.lineTo(x-12,y);ctx.moveTo(x+8,y-50);ctx.lineTo(x+12,y);ctx.stroke();ctx.fillStyle=col;K.rr(ctx,x-22,y-110,44,64,14);ctx.fill();ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.arc(x,y-130,22,0,7);ctx.fill();ctx.fillStyle='#4e342e';ctx.beginPath();ctx.arc(x,y-140,22,Math.PI,0);ctx.fill();ctx.fillStyle='#333';ctx.beginPath();ctx.arc(x-7*face,y-130,3,0,7);ctx.arc(x+7*face,y-130,3,0,7);ctx.fill();
  ctx.strokeStyle='#ffcc80';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x-20,y-95);ctx.lineTo(arm[0],arm[1]);ctx.moveTo(x+20,y-95);ctx.lineTo(arm[2],arm[3]);ctx.stroke();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,600);g.addColorStop(0,'#ffe0f0');g.addColorStop(1,'#e0f7fa');ctx.fillStyle=g;ctx.fillRect(0,0,800,600);ctx.fillStyle='#c5e1a5';ctx.fillRect(0,470,800,130);
  for(let i=0;i<12;i++){ctx.fillStyle=['#ff8a80','#ffd180','#80d8ff','#b9f6ca'][i%4];ctx.beginPath();ctx.moveTo(i*70,0);ctx.lineTo(i*70+35,40);ctx.lineTo(i*70+70,0);ctx.fill();}if(ang==null)return;ctx.save();K.applyShake(ctx,0.016);
  const ry=ropeY(),front=Math.cos(ang)<0;const hx1=150,hx2=650,hy=340;const drawRope=()=>{ctx.strokeStyle='#e91e63';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(hx1,hy);ctx.quadraticCurveTo(400,ry*2-hy,hx2,hy);ctx.stroke();};
  if(!front)drawRope();kid(100,470,'#42a5f5',[hx1,hy,hx1-40,380],1);kid(700,470,'#ab47bc',[hx2+40,380,hx2,hy],-1);
  const y=470-jy;ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(400,472,40-jy/8,8,0,0,7);ctx.fill();kid(400,y,'#ff7043',[350,y-60-(jy>0?30:0),450,y-60-(jy>0?30:0)],1);if(front)drawRope();
  K.drawParts(ctx);ctx.restore();K.text(ctx,String(score),400,70,60,'#e91e63');if(mt>0&&msg)K.text(ctx,msg+(perfect>1?' x'+perfect:''),400,130,30,'#00897b');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🪢',title:'Salta la Comba',text:'Dos amigas giran la comba y tú saltas en el centro. Salta justo cuando la cuerda pase por tus pies. Cada 10 saltos la cuerda gira más rápido.',onPlay:reset,hint:'Toca, clic o Espacio para saltar'});
window.__g={get state(){return state;},get score(){return score;},jump,get ang(){return ang;}};
})();
