// Tejo de Mesa — desliza los discos por la mesa de madera hasta las zonas de puntos sin caerte. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const L=90,RT=510,TOP=80;let state='menu',t=0,ds,cur,drag,sc,turn,left,moving;
function reset(){ds=[];sc=[0,0];turn=0;left=[4,4];spawn();state='play';}
function spawn(){cur={x:300,y:760,vx:0,vy:0,who:turn,r:22};moving=false;if(turn===1)setTimeout(ai,700);}
function ai(){if(state!=='play')return;const ty=K.rnd(110,220);const v=Math.sqrt(2*1.2*60*(760-ty))*K.rnd(.97,1.03);push(K.rnd(-25,25),-v);}
function push(vx,vy){cur.vx=vx;cur.vy=vy;moving=true;ds.push(cur);K.noise(.25,.05,700,null,'lowpass');}
cv.addEventListener('pointerdown',e=>{if(state==='play'&&K.playing&&!moving&&turn===0)drag={a:K.pos(e),b:K.pos(e),t:performance.now()};});cv.addEventListener('pointermove',e=>{if(drag)drag.b=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.b.x-drag.a.x,dy=drag.b.y-drag.a.y;drag=null;if(dy>-20)return;push(dx*1.0,dy*1.45);});
const zone=y=>y<TOP?-1:y<160?3:y<260?2:y<380?1:0;
function update(dt){if(!moving)return;for(let s=0;s<4;s++){const h=dt/4;ds.forEach(d=>{if(d.off)return;const sp=Math.hypot(d.vx,d.vy);if(sp>0){const f=Math.max(0,sp-72*h);d.vx*=f/sp;d.vy*=f/sp;}d.x+=d.vx*h;d.y+=d.vy*h;if(d.x<L||d.x>RT||d.y<TOP-10)d.off=1;});
  for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const a=ds[i],b=ds[j];if(a.off||b.off)continue;const dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy);if(dd<44&&dd>0){const nx=dx/dd,ny=dy/dd,p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;K.tone(500,.04,'square',.08);}const o=(44-dd)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;}}}
  if(ds.every(d=>d.off||Math.hypot(d.vx,d.vy)<3)){moving=false;left[turn]--;turn=1-turn;if(left[0]+left[1]===0)return endRound();spawn();}}
function endRound(){ds.forEach(d=>{if(!d.off)sc[d.who]+=zone(d.y)>0?zone(d.y):0;});K.sfx('coin');setTimeout(()=>{if(sc[0]>=15||sc[1]>=15){state='over';K.sfx(sc[0]>sc[1]?'win':'lose');const r=K.best('tejo',sc[0]-sc[1]);K.menu({big:'🥏',title:sc[0]>sc[1]?'¡Ganas '+sc[0]+'–'+sc[1]+'!':'Gana la máquina '+sc[1]+'–'+sc[0],text:'Se juega a 15 puntos. Puedes sacar los discos rivales de la mesa golpeándolos.',btn:'↻ Otra partida',onPlay:reset});}else{ds=[];left=[4,4];turn=0;spawn();}},1000);}
function draw(){K.base();ctx.fillStyle='#3d2314';ctx.fillRect(0,0,600,860);ctx.fillStyle='#d4a373';ctx.fillRect(L,TOP,RT-L,780);for(let i=0;i<14;i++){ctx.strokeStyle='rgba(94,59,31,.18)';ctx.beginPath();ctx.moveTo(L+i*30,TOP);ctx.lineTo(L+i*30+Math.sin(i)*10,860);ctx.stroke();}
  [[TOP,160,'3','rgba(231,111,81,.35)'],[160,260,'2','rgba(233,196,106,.35)'],[260,380,'1','rgba(42,157,143,.3)']].forEach(([a,b,l,c])=>{ctx.fillStyle=c;ctx.fillRect(L,a,RT-L,b-a);K.text(ctx,l,RT-30,(a+b)/2,30,'#5e3b1f');ctx.fillStyle='#5e3b1f';ctx.fillRect(L,b,RT-L,3);});
  if(!ds)return;[...ds,cur].forEach(d=>{if(!d||d.off)return;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(d.x+3,d.y+4,22,0,7);ctx.fill();ctx.fillStyle=d.who?'#495057':'#e63946';ctx.beginPath();ctx.arc(d.x,d.y,22,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(d.x-5,d.y-5,9,0,7);ctx.fill();});
  if(drag){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(drag.a.x,drag.a.y);ctx.lineTo(drag.b.x,drag.b.y);ctx.stroke();}
  K.text(ctx,'Tú '+sc[0]+' – '+sc[1]+' Máquina',300,30,26,'#ffe8d6');K.text(ctx,'Discos: '+left[0]+' / '+left[1],300,60,16,'#e6ccb2');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'🥏',title:'Tejo de Mesa',text:'Desliza el dedo hacia arriba para empujar el disco por la mesa. Las zonas del fondo valen 3, 2 y 1 punto, pero si el disco se sale de la mesa no puntúa. Golpea los discos rivales para echarlos. A 15 puntos.',onPlay:reset,hint:'Desliza hacia arriba'});
window.__g={get state(){return state;},get sc(){return sc;},push};
})();
