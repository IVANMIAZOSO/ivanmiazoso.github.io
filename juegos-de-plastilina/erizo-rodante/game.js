// Erizo Rodante — el erizo hecho bola rueda cuesta abajo: esquiva agujeros y recoge manzanas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const LN=[150,300,450];
let state='menu',t=0,lane,x,obs,score,sp,dist;
function reset(){lane=1;x=300;obs=[];score=0;sp=0;dist=0;state='play';}
function mv(d){if(state!=='play')return;lane=K.clamp(lane+d,0,2);K.tone(400+lane*80,.04,'triangle',.06);}
K.on('ArrowLeft',()=>mv(-1));K.on('ArrowRight',()=>mv(1));K.on('KeyA',()=>mv(-1));K.on('KeyD',()=>mv(1));
cv.addEventListener('pointerdown',e=>{e.preventDefault();mv(K.pos(e).x<300?-1:1);});
function update(dt){const v=320+dist/30;dist+=v*dt;x+=(LN[lane]-x)*Math.min(1,dt*14);sp-=dt;if(sp<=0){sp=Math.max(.35,.9-dist/20000);const l=K.ri(0,2);obs.push({l,y:-60,k:Math.random()<.35?'a':Math.random()<.5?'h':'r'});if(Math.random()<.3&&dist>2000)obs.push({l:(l+K.ri(1,2))%3,y:-60,k:'h'});}
  obs.forEach(o=>o.y+=v*dt);obs=obs.filter(o=>{if(Math.abs(o.y-680)<40&&Math.abs(LN[o.l]-x)<50){if(o.k==='a'){score+=5;K.sfx('coin');return false;}over();}return o.y<900;});score+=dt*2;}
function over(){if(state!=='play')return;state='over';K.sfx('lose');const s=Math.floor(score);const r=K.best('erizo-rodante',s);setTimeout(()=>K.menu({big:'🦔',title:s+' puntos',text:'Toca a la izquierda o a la derecha para cambiar de carril. Las manzanas valen 5. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Rodar otra vez',onPlay:reset}),500);}
function draw(){K.base();ctx.fillStyle='#95d5b2';ctx.fillRect(0,0,600,860);ctx.fillStyle='#d8c3a5';ctx.fillRect(75,0,450,860);const off=((dist||0)%80);ctx.fillStyle='rgba(255,255,255,.5)';for(let y=-80+off;y<860;y+=80){ctx.fillRect(222,y,6,40);ctx.fillRect(372,y,6,40);}if(lane==null)return;
  obs.forEach(o=>{const X=LN[o.l];if(o.k==='h'){ctx.fillStyle='#3a2e39';ctx.beginPath();ctx.ellipse(X,o.y,52,26,0,0,7);ctx.fill();}else if(o.k==='r'){ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.arc(X,o.y,34,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(X-10,o.y-10,10,0,7);ctx.fill();}else K.text(ctx,'🍎',X,o.y,40,'#000');});
  ctx.save();ctx.translate(x,680);ctx.rotate(t*12);ctx.fillStyle='#7f5539';ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();ctx.fillStyle='#5e3b1f';for(let i=0;i<12;i++){const a=i*.52;ctx.beginPath();ctx.moveTo(Math.cos(a)*26,Math.sin(a)*26);ctx.lineTo(Math.cos(a+.1)*40,Math.sin(a+.1)*40);ctx.lineTo(Math.cos(a+.25)*26,Math.sin(a+.25)*26);ctx.fill();}ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(10,0,10,0,7);ctx.fill();ctx.restore();
  K.text(ctx,Math.floor(score)+' pts',300,50,32,'#1b4332');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🦔',title:'Erizo Rodante',text:'El erizo, hecho una bola, rueda camino abajo cada vez más rápido. Toca la mitad izquierda o derecha (o las flechas) para cambiar de carril, esquivar agujeros y piedras y coger manzanas.',onPlay:reset,hint:'Toca izquierda o derecha'});
window.__g={get state(){return state;},get lane(){return lane;},mv};
})();
