// Suma de Dados — elige dados de plastilina que sumen exactamente el número objetivo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,dice,target,pick,score,time;
function q(){dice=[];for(let i=0;i<9;i++)dice.push(K.ri(1,6));const n=K.ri(2,Math.min(5,2+Math.floor(score/3)));const idx=[...Array(9).keys()].sort(()=>Math.random()-.5).slice(0,n);target=idx.reduce((s,i)=>s+dice[i],0);pick=[];}
function reset(){score=0;time=60;q();state='play';}
const sum=()=>pick.reduce((s,i)=>s+dice[i],0);
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const c=Math.floor((p.x-75)/150),r=Math.floor((p.y-250)/150);if(c<0||c>2||r<0||r>2)return;const i=r*3+c;if(pick.includes(i))pick=pick.filter(x=>x!==i);else pick.push(i);K.tone(300+sum()*15,.05,'triangle',.08);if(sum()===target){score++;time+=3;K.sfx('win');K.burst(300,150,24,['#ff5d8f','#ffd23f','#4cc9f0'],200,.6,5);setTimeout(q,500);}else if(sum()>target){K.sfx('bad');pick=[];}});
function update(dt){time-=dt;if(time<=0){state='over';const r=K.best('suma-de-dados',score);setTimeout(()=>K.menu({big:'🎲',title:score+' sumas',text:'Cada suma acertada da 3 segundos. Si te pasas, se sueltan los dados elegidos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}}
function die(x,y,v,on){ctx.fillStyle='rgba(0,0,0,.18)';K.rr(ctx,x-52,y-46,110,110,26);ctx.fill();ctx.fillStyle=on?'#ffd23f':'#fff';K.rr(ctx,x-55,y-55,110,110,26);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';K.rr(ctx,x-46,y-50,60,18,9);ctx.fill();const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[v];ctx.fillStyle='#3a2e39';P.forEach(([a,b])=>{ctx.beginPath();ctx.arc(x+a*28,y+b*28,10,0,7);ctx.fill();});}
function draw(){K.base();ctx.fillStyle='#b8f2e6';ctx.fillRect(0,0,600,860);if(!dice)return;ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.arc(300,140,70,0,7);ctx.fill();K.text(ctx,target+'',300,142,64,'#fff');K.text(ctx,'Suma: '+sum(),300,230,24,'#3a2e39');
  dice.forEach((v,i)=>die(150+(i%3)*150,325+Math.floor(i/3)*150,v,pick.includes(i)));K.text(ctx,'✔ '+score+' · ⏱ '+Math.ceil(time),300,780,28,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🎲',title:'Suma de Dados',text:'Toca dados para elegirlos hasta que sumen exactamente el número del círculo rosa. Toca otra vez un dado para soltarlo. Si te pasas, se sueltan todos. Cada acierto suma 3 segundos.',onPlay:reset,hint:'Toca los dados'});
window.__g={get state(){return state;},get target(){return target;},get dice(){return dice;}};
})();
