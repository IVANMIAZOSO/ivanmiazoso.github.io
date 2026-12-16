// Martillo de Feria — carga el golpe y suelta en el punto justo para hacer sonar la campana. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,ph,charging,pow,puck,tries,score,best,res,sweet;
function reset(){tries=5;score=0;newTry();state='play';}
function newTry(){ph='ready';pow=0;puck={y:0,v:0};res='';sweet=K.rnd(0.7,0.92);}
function down(){if(state==='play'&&K.playing&&ph==='ready'){ph='charge';pow=0;}}function up(){if(ph!=='charge')return;ph='fly';const acc=1-Math.min(1,Math.abs(pow-sweet)*4);puck.v=acc*1250;K.tone(120,.12,'square',.2);K.shake(5,.2);}
cv.addEventListener('pointerdown',down);window.addEventListener('pointerup',up);window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();down();}});window.addEventListener('keyup',e=>{if(e.code==='Space')up();});
function update(dt){if(ph==='charge'){pow+=dt*0.9;if(pow>1.15)pow=0;}if(ph==='fly'){puck.v-=1300*dt;puck.y+=puck.v*dt;if(puck.y>=560){puck.y=560;K.tone(1046,.5,'sine',.15);K.tone(1318,.6,'sine',.1);K.burst(300,150,40,['#ffd166','#fff'],260,1,5);puck.v=-200;res='¡DING! +100';score+=100;}if(puck.y<=0&&puck.v<0){puck.y=0;ph='done';const pts=res?0:Math.round(puck.max/5.6);if(!res){score+=pts;res=pts+' puntos';}tries--;setTimeout(()=>{if(tries<=0){state='over';const r=K.best('martillo',score);K.menu({big:'🔔',title:score+' puntos',text:r.record?'¡Récord de fuerza!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset});}else newTry();},1100);}puck.max=Math.max(puck.max||0,puck.y);}if(ph==='ready')puck.max=0;}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#ffe8d6';ctx.fillRect(-20,-20,640,900);for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#e63946':'#fff';ctx.fillRect(i*60,0,60,90);}if(!puck)return;
  ctx.fillStyle='#9c6644';ctx.fillRect(270,130,60,620);for(let i=0;i<=10;i++){ctx.fillStyle='#3d2314';ctx.fillRect(330,700-i*56,20,3);K.text(ctx,i*10+'',370,700-i*56,14,'#3d2314');}ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.arc(300,120,40,Math.PI,0);ctx.fill();ctx.fillRect(255,118,90,12);
  ctx.fillStyle='#e63946';K.rr(ctx,278,700-puck.y,44,30,8);ctx.fill();ctx.fillStyle='#6c757d';ctx.fillRect(240,750,120,30);
  const a=ph==='charge'?-1.6*Math.min(1,pow):ph==='fly'?0.2:-0.3;ctx.save();ctx.translate(430,770);ctx.rotate(a);ctx.fillStyle='#7f5539';ctx.fillRect(-8,-180,16,180);ctx.fillStyle='#495057';K.rr(ctx,-110,-210,120,60,10);ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,60,200,26,400,13);ctx.fill();ctx.fillStyle='#95d5b2';ctx.fillRect(60,600-sweet*400-12,26,24);ctx.fillStyle='#e76f51';ctx.fillRect(60,600-Math.min(1,pow)*400,26,Math.min(1,pow)*400);
  K.text(ctx,score+' pts · golpes '+tries,300,40,24,'#3d2314');K.text(ctx,res||'Mantén pulsado y suelta en la zona verde',300,820,20,'#a4161a');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🔔',title:'Martillo de Feria',text:'Mantén pulsado para levantar el martillo y suelta cuando la barra de fuerza esté justo en la marca verde. Cuanto más cerca, más alto sube el disco. ¡Haz sonar la campana! Cinco golpes.',onPlay:reset,hint:'Mantén y suelta'});
window.__g={get state(){return state;},get score(){return score;},down,up};
})();
