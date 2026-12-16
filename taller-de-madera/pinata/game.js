// La Piñata — con los ojos vendados, golpea la piñata que se balancea. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,px,pv,hp,swings,score,dark,stick,candy,lvl;
function reset(){lvl=1;score=0;newP();state='play';}
function newP(){px=0;pv=0;hp=3+lvl;swings=6+lvl;dark=0;candy=[];}
function swing(){if(state!=='play'||!K.playing||stick>0)return;stick=0.25;swings--;const x=300+Math.sin(px)*200;const d=Math.abs(x-300);if(d<45){hp--;score+=10;K.tone(140,.1,'square',.2);K.shake(6,.2);K.burst(x,300,10,['#ff595e','#ffca3a','#8ac926','#1982c4'],200,.5,5);if(hp<=0){score+=swings*15;for(let i=0;i<30;i++)candy.push({x,y:300,vx:K.rnd(-220,220),vy:K.rnd(-400,-100),e:['🍬','🍭','🍫','⭐'][i%4]});K.sfx('win');setTimeout(()=>{lvl++;newP();},1800);}}else{K.noise(.1,.05,900);}
  if(swings<=0&&hp>0){state='over';K.sfx('lose');const r=K.best('pinata',score);setTimeout(()=>K.menu({big:'🪅',title:score+' puntos',text:'Piñatas rotas: '+(lvl-1)+'. Escucha el cascabel: suena más fuerte cuando la piñata pasa por el centro. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra fiesta',onPlay:reset}),700);}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();swing();});K.on('Space',swing);
function update(dt){const sp=1.6+lvl*0.25;px+=dt*sp*(1+0.3*Math.sin(t*0.7));stick=Math.max(0,(stick||0)-dt);dark=Math.min(1,dark+dt*0.5);const x=Math.sin(px);if(Math.abs(x)<0.15&&Math.floor(t*20)%3===0)K.tone(1200,.02,'sine',.03*(1-Math.abs(x)*5));candy.forEach(c=>{c.vy+=700*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>780){c.y=780;c.vy*=-.3;c.vx*=.6;}});}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#ffe8d6';ctx.fillRect(-20,-20,640,900);for(let i=0;i<14;i++){ctx.fillStyle=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'][i%5];ctx.beginPath();ctx.moveTo(i*46,40);ctx.lineTo(i*46+46,40);ctx.lineTo(i*46+23,80);ctx.fill();}ctx.fillStyle='#b5835a';ctx.fillRect(0,790,600,70);if(hp==null)return;
  const x=300+Math.sin(px)*200;if(hp>0){ctx.strokeStyle='#5e3b1f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,90);ctx.lineTo(x,250);ctx.stroke();ctx.save();ctx.translate(x,300);ctx.rotate(Math.cos(px)*0.3);for(let i=0;i<5;i++){ctx.fillStyle=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'][i];ctx.fillRect(-50,-50+i*20,100,20);}ctx.fillStyle='#ff595e';for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-10,-50);ctx.lineTo(Math.cos(i*1.3-2.6)*80,-50+Math.sin(i*1.3-2.6)*80);ctx.lineTo(10,-50);ctx.fill();}ctx.restore();}
  candy.forEach(c=>K.text(ctx,c.e,c.x,c.y,26,'#000'));ctx.fillStyle='rgba(20,10,5,'+(0.92*dark)+')';ctx.fillRect(-20,90,640,620);
  ctx.save();ctx.translate(300,650);ctx.rotate(stick>0?-0.2:-1.2);ctx.fillStyle='#9c6644';ctx.fillRect(-6,-260,12,260);ctx.restore();ctx.fillStyle='#e63946';K.rr(ctx,265,660,70,110,16);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(300,640,26,0,7);ctx.fill();ctx.fillStyle='#3d2314';ctx.fillRect(272,630,56,12);
  K.text(ctx,score+' pts · golpes '+swings+' · piñata '+lvl,300,20,20,'#3d2314');K.text(ctx,'¡Toca cuando creas que está delante!',300,820,18,'#ffe8d6');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🪅',title:'La Piñata',text:'Te vendan los ojos: la piñata se ve unos segundos y luego todo se oscurece. Sigue el ritmo del balanceo y escucha el cascabel, que suena cuando pasa por el centro. ¡Toca para golpear cuando la tengas delante!',onPlay:reset,hint:'Toca para golpear'});
window.__g={get state(){return state;},get hp(){return hp;},swing};
})();
