// Luciérnagas — repite la secuencia en la que se encienden las luciérnagas del bosque. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const F=[{x:170,y:300,c:'#ffd23f',f:330},{x:430,y:300,c:'#7bd389',f:415},{x:170,y:560,c:'#ff5d8f',f:494},{x:430,y:560,c:'#4cc9f0',f:554},{x:300,y:430,c:'#b388eb',f:660}];
let state='menu',t=0,seq,inp,phase,showI,timer,lit,litT,score;
function reset(){seq=[K.ri(0,4)];score=0;startShow();state='play';}
function startShow(){phase='show';showI=0;timer=.8;inp=[];}
function flash(i){lit=i;litT=.35;K.tone(F[i].f,.25,'sine',.12);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||phase!=='input'||!K.playing)return;const p=K.pos(e);const i=F.findIndex(f=>Math.hypot(f.x-p.x,f.y-p.y)<80);if(i<0)return;flash(i);inp.push(i);if(seq[inp.length-1]!==i){state='over';K.sfx('lose');const r=K.best('luciernagas',score);setTimeout(()=>K.menu({big:'✨',title:score+' rondas',text:'Cada luciérnaga tiene su color y su nota: escuchar ayuda a recordar. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);return;}if(inp.length===seq.length){score++;K.sfx('coin');seq.push(K.ri(0,4));setTimeout(startShow,600);phase='wait';}});
function update(dt){litT-=dt;if(phase==='show'){timer-=dt;if(timer<=0){if(showI<seq.length){flash(seq[showI]);showI++;timer=Math.max(.3,.65-score*.02);}else{phase='input';}}}}
function draw(){K.base();ctx.fillStyle='#10002b';ctx.fillRect(0,0,600,860);for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(.3+.3*Math.sin(t*2+i))+')';ctx.fillRect((i*137)%600,(i*91)%300,2,2);}ctx.fillStyle='#240046';for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(i*100-40,860);ctx.lineTo(i*100+10,620);ctx.lineTo(i*100+60,860);ctx.fill();}if(!seq)return;
  F.forEach((f,i)=>{const on=lit===i&&litT>0;const yy=f.y+Math.sin(t*2+i)*8;if(on){const g=ctx.createRadialGradient(f.x,yy,10,f.x,yy,110);g.addColorStop(0,f.c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,yy,110,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(f.x-22,yy-26,20,12,-.5,0,7);ctx.ellipse(f.x+22,yy-26,20,12,.5,0,7);ctx.fill();ctx.fillStyle='#3c096c';ctx.beginPath();ctx.ellipse(f.x,yy-12,20,22,0,0,7);ctx.fill();ctx.fillStyle=on?f.c:f.c+'55';ctx.beginPath();ctx.ellipse(f.x,yy+20,26,28,0,0,7);ctx.fill();});
  K.text(ctx,'Ronda '+(score+1),300,70,34,'#fff');K.text(ctx,phase==='input'?'¡Tu turno! Repite la secuencia':'Mira y escucha…',300,120,20,'#e0aaff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'✨',title:'Luciérnagas',text:'Las luciérnagas del bosque se encienden en orden, cada una con su nota. Cuando terminen, tócalas en el mismo orden. Cada ronda se añade una luz más a la secuencia.',onPlay:reset,hint:'Mira y repite'});
window.__g={get state(){return state;},get seq(){return seq;},get phase(){return phase;}};
})();
