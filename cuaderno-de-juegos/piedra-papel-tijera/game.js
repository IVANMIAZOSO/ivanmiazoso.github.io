// Piedra, Papel o Tijera — contra una máquina que aprende tus patrones. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,800);
const E=['✊','✋','✌️'],NM=['Piedra','Papel','Tijera'];let you=-1,cpu=-1,sc=[0,0],hist=[],state='menu',t=0,shake=0,msg='',mcol='#fff',B=[],M={},rounds=0,bestStreak=0,streak=0;
function reset(){sc=[0,0];hist=[];state='play';msg='¡Elige!';mcol='#fff';you=-1;cpu=-1;M={};rounds=0;streak=0;}
function predict(){if(hist.length<2)return K.ri(0,2);const key=hist.slice(-2).join('');const m=M[key];if(!m||Math.random()<0.2)return K.ri(0,2);let b=0;for(let i=1;i<3;i++)if(m[i]>m[b])b=i;return (b+1)%3;}
function play(c){if(state!=='play'||shake>0)return;you=c;cpu=predict();shake=0.9;K.tone(200,0.1,'square',0.06);}
function resolve(){const key=hist.slice(-2).join('');if(hist.length>=2){M[key]=M[key]||[0,0,0];M[key][you]++;}hist.push(you);rounds++;
  const r=(you-cpu+3)%3;if(r===0){msg='Empate';mcol='#ffd23f';K.tone(440,0.15,'triangle',0.12);streak=0;}else if(r===1){sc[0]++;streak++;bestStreak=Math.max(bestStreak,streak);msg='¡Ganas! '+NM[you]+' gana a '+NM[cpu].toLowerCase();mcol='#3dff8b';K.sfx('coin');K.burst(150,380,24,['#3dff8b','#ffd23f'],220,0.7,6);}
  else{sc[1]++;streak=0;msg='Pierdes: '+NM[cpu]+' gana a '+NM[you].toLowerCase();mcol='#ff6b8b';K.sfx('hit');}
  if(sc[0]>=10||sc[1]>=10){state='over';const w=sc[0]>=10;if(w)K.save('ppt-w',K.load('ppt-w',0)+1);K.sfx(w?'win':'lose');setTimeout(()=>K.menu({big:w?'🏆':'🤖',title:w?'¡Ganaste a la máquina!':'La máquina te ha leído la mente',text:'Tú '+sc[0]+' · Máquina '+sc[1]+'<br>Mejor racha: '+bestStreak+' · Victorias totales: '+K.load('ppt-w',0),btn:'↻ Revancha',onPlay:reset}),900);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
K.on('ArrowLeft',()=>play(0));K.on('ArrowUp',()=>play(1));K.on('ArrowRight',()=>play(2));K.on('KeyA',()=>play(0));K.on('KeyS',()=>play(1));K.on('KeyD',()=>play(2));
function hand(x,y,c,flip,sh){ctx.save();ctx.translate(x,y+sh);if(flip)ctx.scale(-1,1);ctx.font='120px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c,0,0);ctx.restore();}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,600,800);g.addColorStop(0,'#ff9a8b');g.addColorStop(0.5,'#ff6a88');g.addColorStop(1,'#ff99ac');ctx.fillStyle=g;ctx.fillRect(0,0,600,800);
  for(let i=0;i<10;i++){ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.arc((i*173+t*15)%700-50,(i*97)%800,20+i%4*10,0,7);ctx.fill();}
  K.text(ctx,'Tú '+sc[0],40,50,40,'#fff','left');K.text(ctx,sc[1]+' 🤖',560,50,40,'#fff','right');K.text(ctx,'a 10 puntos',300,50,18,'rgba(255,255,255,.85)','center','Nunito,sans-serif');
  ctx.fillStyle='rgba(255,255,255,.25)';K.rr(ctx,30,140,250,300,30);ctx.fill();K.rr(ctx,320,140,250,300,30);ctx.fill();
  const sh=shake>0?Math.abs(Math.sin(shake*14))*-40:0;hand(155,290,shake>0?E[0]:(you>=0?E[you]:'❔'),false,sh);hand(445,290,shake>0?E[0]:(cpu>=0?E[cpu]:'❔'),true,sh);
  if(shake>0){const n=Math.min(3,Math.floor((0.9-shake)/0.3)+1);K.text(ctx,['Piedra…','Papel…','¡Tijera!'][n-1],300,480,34,'#fff');}else K.text(ctx,msg,300,480,26,mcol);
  for(let i=0;i<3;i++){const x=30+i*190,y=560;B.push({x,y,w:160,h:170,fn:()=>play(i)});ctx.fillStyle='#fff';K.rr(ctx,x,y,160,170,28);ctx.fill();ctx.font='80px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(E[i],x+80,y+72);K.text(ctx,NM[i],x+80,y+140,22,'#ff4d6d');}
  K.text(ctx,'La máquina busca patrones en tus jugadas: ¡sé impredecible!',300,770,16,'#fff','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(shake>0){shake-=dt;if(shake<=0){shake=0;resolve();}}K.stepParts(dt,200);draw();});
K.menu({big:'✊✋✌️',title:'Piedra, Papel o Tijera',text:'La piedra gana a la tijera, la tijera al papel y el papel a la piedra. Primero en llegar a 10 puntos. La máquina aprende de tus jugadas: si repites patrones, te pillará.',onPlay:reset,hint:'Toca una mano · flechas ← ↑ → o A S D'});
window.__g={get state(){return state;},get score(){return sc;},play};
})();
