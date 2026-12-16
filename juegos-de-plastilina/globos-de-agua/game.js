// Globos de Agua — lanza globos a los muñecos de plastilina que asoman por las ventanas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const WIN=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)WIN.push({x:130+c*170,y:200+r*170,up:0,k:'',tm:0});
let state='menu',t=0,score,time,balls,sp,combo;
function reset(){score=0;time=40;balls=[];sp=0;combo=0;WIN.forEach(w=>{w.up=0;w.k='';});state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);balls.push({sx:300,sy:820,tx:p.x,ty:p.y,k:0});K.noise(.06,.04,900);});
function update(dt){time-=dt;sp-=dt;if(sp<=0){sp=K.rnd(.4,.9);const w=WIN[K.ri(0,8)];if(!w.k){w.k=Math.random()<.78?'👦':'👵';w.tm=K.rnd(1,1.8);}}
  WIN.forEach(w=>{if(w.k){w.up=Math.min(1,w.up+dt*5);w.tm-=dt;if(w.tm<=0){w.up-=dt*10;if(w.up<=0){w.k='';w.up=0;}}}});
  balls.forEach(b=>{b.k+=dt*2.6;if(b.k>=1&&!b.done){b.done=1;const w=WIN.find(w=>w.k&&w.up>.5&&Math.abs(w.x-b.tx)<60&&Math.abs(w.y-b.ty)<70);K.tone(200,.1,'sine',.1);K.burst(b.tx,b.ty,16,['#4cc9f0','#bde0fe'],200,.5,5);if(w){if(w.k==='👦'){combo++;score+=combo;K.sfx('coin');}else{score=Math.max(0,score-5);combo=0;K.sfx('bad');}w.k='';w.up=0;}else combo=0;}});balls=balls.filter(b=>!b.done);
  if(time<=0){state='over';const r=K.best('globos-de-agua',score);setTimeout(()=>K.menu({big:'🎈',title:score+' puntos',text:'Moja a los chicos (cada acierto seguido vale más) pero no a la abuela, que resta 5. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#ffd6a5';ctx.fillRect(0,0,600,860);ctx.fillStyle='#e76f51';K.rr(ctx,30,100,540,620,30);ctx.fill();ctx.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<20;i++)ctx.fillRect(30,110+i*31,540,3);if(score==null)return;
  WIN.forEach(w=>{ctx.fillStyle='#3a2e39';K.rr(ctx,w.x-60,w.y-70,120,140,20);ctx.fill();if(w.k){ctx.save();ctx.beginPath();ctx.rect(w.x-60,w.y-70,120,140);ctx.clip();K.text(ctx,w.k,w.x,w.y+70-w.up*90,70,'#000');ctx.restore();}ctx.strokeStyle='#ffd6a5';ctx.lineWidth=8;ctx.strokeRect(w.x-60,w.y-70,120,140);ctx.fillStyle='#7bd389';K.rr(ctx,w.x-70,w.y+66,140,16,8);ctx.fill();});
  balls.forEach(b=>{const x=b.sx+(b.tx-b.sx)*b.k,y=b.sy+(b.ty-b.sy)*b.k-Math.sin(b.k*Math.PI)*120,r=26-b.k*10;ctx.fillStyle='#4cc9f0';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(x-r/3,y-r/3,r/3,0,7);ctx.fill();});
  K.text(ctx,score+' pts · ⏱ '+Math.ceil(time)+(combo>1?' · x'+combo:''),300,50,28,'#3a2e39');ctx.fillStyle='#4cc9f0';ctx.beginPath();ctx.arc(300,810,26,0,7);ctx.fill();K.text(ctx,'Toca una ventana para lanzar',300,760,18,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🎈',title:'Globos de Agua',text:'Toca una ventana para lanzar un globo de agua. Moja a los chicos que se asoman (los aciertos seguidos valen más), pero ¡cuidado con la abuela, que resta 5 puntos! Tienes 40 segundos.',onPlay:reset,hint:'Toca las ventanas'});
window.__g={get state(){return state;},get score(){return score;}};
})();
