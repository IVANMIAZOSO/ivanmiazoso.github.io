// La Rayuela — lanza la piedra a la casilla y salta a la pata coja en orden. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
// casillas: 1,2,3 simples, 4-5 dobles, 6 simple, 7-8 dobles, 9 cielo
const CELLS=[[0],[1],[2],[3,4],[5],[6,7],[8]];const POS=[];
(function(){let y=740;CELLS.forEach(r=>{if(r.length===1){POS[r[0]]={x:300,y};}else{POS[r[0]]={x:240,y};POS[r[1]]={x:360,y};}y-=90;});})();
let state='menu',t=0,stone,target,phase,meter,dir,hop,score,lives,pl,anim;
function reset(){target=0;score=0;lives=3;newTurn();state='play';}
function newTurn(){phase='aim';meter=0;dir=1;stone=null;hop=-1;pl={x:300,y:820};}
function act(){if(state!=='play'||!K.playing)return;if(phase==='aim'){phase='fly';const landY=820-meter*720;const row=CELLS.find(r=>Math.abs(POS[r[0]].y-landY)<42);const ok=row&&row.includes(target);stone={x:300,y:820,tx:ok?POS[target].x:300,ty:landY,cell:ok?target:-1,k:0};K.noise(.06,.04,1200);}
  else if(phase==='hop'){nextHop();}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();act();});K.on('Space',act);
const route=()=>{const r=[];for(let i=0;i<9;i++)if(i!==target)r.push(i);return r;};
function nextHop(){hop++;const r=route();if(hop>=r.length){score++;K.sfx('win');target++;if(target>=9){target=0;score+=5;K.burst(300,100,40,['#ffd166','#e63946','#3a86ff'],240,.8,6);}setTimeout(newTurn,500);phase='done';return;}const c=POS[r[hop]];pl={x:c.x,y:c.y};K.tone(400+hop*40,.05,'square',.08);}
function update(dt){if(phase==='aim'){meter+=dir*dt*(0.9+target*0.08);if(meter>1){meter=1;dir=-1;}if(meter<0){meter=0;dir=1;}}
  if(phase==='fly'&&stone){stone.k=Math.min(1,stone.k+dt*2);stone.x=300+(stone.tx-300)*stone.k;stone.y=820+(stone.ty-820)*stone.k-Math.sin(stone.k*Math.PI)*120;if(stone.k>=1){if(stone.cell===target){K.sfx('coin');phase='hop';hop=-1;}else{lives--;K.sfx('bad');phase='done';if(lives<=0){state='over';const r=K.best('rayuela',score);setTimeout(()=>K.menu({big:'🪨',title:score+' rondas',text:'Llegaste a la casilla '+(target+1)+'. Para la barra de fuerza cuando la piedra vaya a caer en la casilla marcada; luego toca para saltar casilla a casilla sin pisar la de la piedra. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),600);}else setTimeout(newTurn,800);}}}}
function draw(){K.base();ctx.fillStyle='#adb5bd';ctx.fillRect(0,0,600,860);for(let i=0;i<40;i++){ctx.fillStyle='rgba(0,0,0,.05)';ctx.fillRect((i*137)%600,(i*251)%860,4,4);}
  POS.forEach((p,i)=>{const dbl=CELLS.find(r=>r.includes(i)).length>1;ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.strokeRect(p.x-(dbl?58:58),p.y-42,116,84);if(i===target&&state==='play'){ctx.fillStyle='rgba(255,209,102,.35)';ctx.fillRect(p.x-58,p.y-42,116,84);}K.text(ctx,(i+1)+'',p.x,p.y,40,'rgba(255,255,255,.9)');});
  ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(300,92,70,Math.PI,0);ctx.stroke();K.text(ctx,'CIELO',300,70,22,'#fff');if(target==null)return;
  if(phase==='aim'){ctx.fillStyle='#495057';K.rr(ctx,540,100,30,720,10);ctx.fill();ctx.fillStyle='#ffd166';ctx.fillRect(544,816-meter*712,22,meter*712);const ty=POS[target].y;ctx.fillStyle='#e63946';ctx.fillRect(530,ty-3,50,6);}
  if(stone){ctx.fillStyle='#6c584c';ctx.beginPath();ctx.ellipse(stone.x,stone.y,16,11,0,0,7);ctx.fill();}else if(phase==='aim'){ctx.fillStyle='#6c584c';ctx.beginPath();ctx.ellipse(300,810,16,11,0,0,7);ctx.fill();}
  ctx.fillStyle='#e76f51';ctx.beginPath();ctx.arc(pl.x,pl.y-20+Math.abs(Math.sin(t*10))*-6,16,0,7);ctx.fill();ctx.fillStyle='#264653';ctx.fillRect(pl.x-4,pl.y-6,8,22);
  K.text(ctx,'Casilla '+(target+1)+' · rondas '+score+' · '+'❤'.repeat(lives),260,30,20,'#212529');K.text(ctx,phase==='aim'?'Toca para lanzar la piedra':phase==='hop'?'Toca para saltar (pata coja)':'',260,846,17,'#212529');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'🪨',title:'La Rayuela',text:'Lanza la piedra a la casilla que toca (la marcada): para la barra de fuerza a la altura de la raya roja. Si cae dentro, toca para recorrer la rayuela saltando a la pata coja sin pisar su casilla. Del 1 al 9 y vuelta a empezar.',onPlay:reset,hint:'Toca en el momento justo'});
window.__g={get state(){return state;},get phase(){return phase;},get target(){return target;},act};
})();
