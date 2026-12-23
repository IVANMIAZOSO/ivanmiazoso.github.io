// Guerra de Nieve — asómate del muro, lanza bolas y escóndete a tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,kids,balls,hp,score,up,cool,wave,ammo,reload;
function spawnWave(){kids=[];const n=2+wave;for(let i=0;i<n;i++)kids.push({x:420+i*(480/n)+K.rnd(0,40),y:K.rnd(250,330),st:'hide',tm:K.rnd(0.5,2.5),hp:2});}
function reset(){balls=[];hp=5;score=0;up=false;cool=0;wave=1;ammo=5;reload=0;spawnWave();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.x<200&&p.y>380){up=!up;return;}if(!up||cool>0||ammo<=0)return;cool=0.35;ammo--;balls.push({x:120,y:330,tx:p.x,ty:p.y,u:0,me:1});K.noise(0.08,0.05,1500);});
K.on('Space',()=>up=!up);
function update(dt){cool-=dt;if(!up){reload+=dt;if(reload>0.5&&ammo<5){ammo++;reload=0;}}
  kids.forEach(k=>{if(k.hp<=0)return;k.tm-=dt;if(k.tm<=0){if(k.st==='hide'){k.st='up';k.tm=K.rnd(0.9,1.6)-Math.min(0.5,wave*0.05);}else if(k.st==='up'){k.st='throw';k.tm=0.3;balls.push({x:k.x,y:k.y-40,tx:120+K.rnd(-30,30),ty:300,u:0,me:0});}else{k.st='hide';k.tm=K.rnd(0.8,2.4);}}});
  balls.forEach(b=>{b.u+=dt*(b.me?1.8:1.1+wave*0.05);});balls=balls.filter(b=>{if(b.u<1)return true;if(b.me){const k=kids.find(k=>k.hp>0&&k.st!=='hide'&&Math.abs(k.x-b.tx)<40&&Math.abs(k.y-40-b.ty)<60);if(k){k.hp--;score+=10;K.tone(700,.08,'triangle',.1);K.burst(b.tx,b.ty,14,['#fff','#caf0f8'],200,.5,4);if(k.hp<=0){score+=20;K.sfx('coin');}}else K.burst(b.tx,b.ty,6,['#fff'],100,.4,3);}else{if(up){hp--;K.sfx('hit');K.shake(8,.3);}else K.burst(150,300,8,['#fff'],120,.4,3);}return false;});
  if(kids.every(k=>k.hp<=0)){wave++;K.sfx('win');spawnWave();}
  if(hp<=0){state='over';K.sfx('lose');const r=K.best('nieve',score);setTimeout(()=>K.menu({big:'❄️',title:'¡Te han rebozado!',text:'Oleada '+wave+' · '+score+' puntos. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra guerra',onPlay:reset}),700);}}
function kid(k){if(k.hp<=0)return;const yy=k.st==='hide'?k.y+50:k.y;ctx.fillStyle=['#ff7a6b','#c77dff','#4cc9f0','#ffbe0b'][Math.floor(k.x)%4];K.rr(ctx,k.x-18,yy-60,36,50,12);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(k.x,yy-74,15,0,7);ctx.fill();ctx.fillStyle='#e63946';ctx.beginPath();ctx.arc(k.x,yy-84,15,Math.PI,0);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(k.x,yy-100,6,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.strokeStyle='#caf0f8';ctx.lineWidth=2;K.rr(ctx,k.x-46,k.y-20,92,40,14);ctx.fill();ctx.stroke();}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#a2d2ff');g.addColorStop(1,'#e0fbfc');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);ctx.fillStyle='#fff';ctx.fillRect(-20,330,1000,230);for(let i=0;i<60;i++){ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc((i*97+t*20)%960,(i*61+t*60)%540,2,0,7);ctx.fill();}if(!kids)return;
  kids.forEach(kid);balls.forEach(b=>{const x=b.x+(b.tx-b.x)*b.u,y=b.y+(b.ty-b.y)*b.u-Math.sin(b.u*Math.PI)*120;const s=b.me?1-b.u*0.5:0.5+b.u*0.9;ctx.fillStyle='#fff';ctx.strokeStyle='#90e0ef';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,10*s+2,0,7);ctx.fill();ctx.stroke();});
  const py=up?300:380;ctx.fillStyle='#2ec4b6';K.rr(ctx,90,py-60,60,70,16);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(120,py-78,20,0,7);ctx.fill();ctx.fillStyle='#ff7a6b';ctx.fillRect(98,py-100,44,12);
  ctx.fillStyle='#f1faee';ctx.strokeStyle='#bde0fe';ctx.lineWidth=3;for(let i=0;i<4;i++){K.rr(ctx,40+i*50,340,50,40,10);ctx.fill();ctx.stroke();}for(let i=0;i<3;i++){K.rr(ctx,65+i*50,380,50,40,10);ctx.fill();ctx.stroke();}
  ctx.fillStyle=up?'#ff7a6b':'#2ec4b6';K.rr(ctx,20,440,170,80,20);ctx.fill();K.text(ctx,up?'⬇ Esconderse':'⬆ Asomarse',105,480,22,'#fff');
  K.text(ctx,'❤️'.repeat(Math.max(0,hp))+'  ⚪'.repeat(0)+' Bolas: '+ammo+'  · Oleada '+wave+' · '+score+' pts',480,30,20,'#023e8a');if(!up)K.text(ctx,'Escondido: recargas bolas',480,70,18,'#023e8a');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'❄️',title:'Guerra de Nieve',text:'Asómate por encima del muro (botón o Espacio), toca a los niños que se levantan para lanzarles bolas y vuelve a esconderte antes de que te den. Escondido recargas bolas. Cada oleada trae más rivales.',onPlay:reset,hint:'Botón asomarse · toca para lanzar'});
window.__g={get state(){return state;},get kids(){return kids;},get hp(){return hp;},setUp:v=>up=v};
})();
