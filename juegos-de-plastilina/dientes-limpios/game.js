// Dientes Limpios — frota las manchas de los dientes del cocodrilo antes de que se acabe el tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const TEETH=[];for(let i=0;i<8;i++)TEETH.push({x:90+i*60,y:330,up:1});for(let i=0;i<8;i++)TEETH.push({x:90+i*60,y:560,up:0});
let state='menu',t=0,dirt,score,time,brush,bad;
function q(){dirt=TEETH.map(()=>0);const n=Math.min(10,3+score);for(let k=0;k<n;k++)dirt[K.ri(0,15)]=K.rnd(.6,1);bad=Math.random()<.3+score*.03?K.ri(0,15):-1;if(bad>=0)dirt[bad]=0;time=Math.max(4,10-score*.3);}
function reset(){score=0;q();state='play';brush=null;}
function rub(p){if(state!=='play'||!K.playing)return;brush=p;TEETH.forEach((T,i)=>{if(Math.abs(p.x-T.x)<30&&Math.abs(p.y-T.y)<55){if(i===bad){bad=-1;over('¡Has tocado el diente que duele!');return;}if(dirt[i]>0){dirt[i]=Math.max(0,dirt[i]-.06);if(Math.random()<.3)K.burst(p.x,p.y,2,['#fff','#bde0fe'],80,.3,4);if(dirt[i]===0)K.tone(800,.05,'sine',.06);}}});}
cv.addEventListener('pointerdown',e=>rub(K.pos(e)));cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')rub(K.pos(e));});
function update(dt){time-=dt;if(dirt.every(d=>d===0)){score++;K.sfx('win');K.burst(300,450,20,['#bde0fe','#fff'],200,.6,6);q();return;}if(time<=0)over('¡Se acabó el tiempo!');}
function over(m){if(state!=='play')return;state='over';K.sfx('lose');const r=K.best('dientes-limpios',score);setTimeout(()=>K.menu({big:'🐊',title:score+' bocas',text:m+' Frota las manchas marrones y no toques el diente con la tirita. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}
function draw(){K.base();ctx.fillStyle='#caffbf';ctx.fillRect(0,0,600,860);if(!dirt)return;ctx.fillStyle='#52b788';K.rr(ctx,30,180,540,500,120);ctx.fill();ctx.fillStyle='#9b2226';K.rr(ctx,60,300,480,290,60);ctx.fill();ctx.fillStyle='#e5989b';ctx.beginPath();ctx.ellipse(300,520,140,40,0,0,7);ctx.fill();
  TEETH.forEach((T,i)=>{ctx.fillStyle='#fff';ctx.beginPath();if(T.up){ctx.moveTo(T.x-26,T.y-30);ctx.lineTo(T.x+26,T.y-30);ctx.lineTo(T.x,T.y+40);}else{ctx.moveTo(T.x-26,T.y+30);ctx.lineTo(T.x+26,T.y+30);ctx.lineTo(T.x,T.y-40);}ctx.fill();if(dirt[i]>0){ctx.fillStyle='rgba(120,72,30,'+dirt[i]+')';ctx.beginPath();ctx.arc(T.x,T.y+(T.up?-5:5),14,0,7);ctx.fill();}if(i===bad){ctx.fillStyle='#ffafcc';ctx.fillRect(T.x-16,T.y-6,32,12);K.text(ctx,'😖',T.x,T.y+(T.up?-60:60),26,'#000');}});
  [[200,220],[400,220]].forEach(([x,y])=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,26,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill();});
  if(brush){ctx.fillStyle='#4cc9f0';K.rr(ctx,brush.x-8,brush.y,16,90,8);ctx.fill();ctx.fillStyle='#fff';K.rr(ctx,brush.x-16,brush.y-16,32,20,6);ctx.fill();}
  K.text(ctx,'😁 '+score+' · ⏱ '+Math.ceil(time),300,60,32,'#1b4332');K.text(ctx,'Frota las manchas',300,780,22,'#1b4332');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐊',title:'Dientes Limpios',text:'El cocodrilo viene al dentista. Arrastra el dedo (o el ratón con el botón pulsado) sobre las manchas marrones para frotarlas hasta que desaparezcan. ¡No toques el diente con la tirita, que le duele!',onPlay:reset,hint:'Frota las manchas'});
window.__g={get state(){return state;},get dirt(){return dirt;}};
})();
