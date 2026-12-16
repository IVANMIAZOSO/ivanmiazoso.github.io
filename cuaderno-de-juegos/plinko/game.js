// Plinko de Feria — suelta fichas entre los clavos y cae en las casillas de premio (puntos ficticios). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const ROWS=11,SLOTS=[50,10,3,1,0,1,3,10,50].map(x=>x);const PRZ=[100,20,5,2,0,2,5,20,100];let pegs,balls,chips,score,state='menu',t=0,aimX=300,lit=[];
function reset(){pegs=[];for(let r=0;r<ROWS;r++){const n=r%2?8:9;for(let c=0;c<n;c++)pegs.push({x:60+c*60+(r%2?30:0),y:170+r*52,h:0});}balls=[];chips=10;score=0;state='play';lit=PRZ.map(()=>0);}
function drop(){if(state!=='play'||chips<=0||!K.playing)return;chips--;balls.push({x:K.clamp(aimX,40,560)+K.rnd(-2,2),y:110,vx:0,vy:0});K.tone(700,0.05,'triangle',0.1);}
function step(dt){const sub=3;for(let s=0;s<sub;s++){const h=dt/sub;balls.forEach(b=>{b.vy+=900*h;b.x+=b.vx*h;b.y+=b.vy*h;if(b.x<20){b.x=20;b.vx=Math.abs(b.vx)*0.6;}if(b.x>580){b.x=580;b.vx=-Math.abs(b.vx)*0.6;}
  for(const p of pegs){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);if(d<17&&d>0){const nx=dx/d,ny=dy/d;b.x=p.x+nx*17;b.y=p.y+ny*17;const vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=1.5*vn*nx;b.vy-=1.5*vn*ny;b.vx+=K.rnd(-25,25);}p.h=1;if(Math.random()<0.4)K.tone(900+Math.random()*600,0.03,'sine',0.04);}}});}
  for(let i=balls.length-1;i>=0;i--){const b=balls[i];if(b.y>770){const k=K.clamp(Math.floor((b.x-30)/60),0,8);score+=PRZ[k];lit[k]=1;balls.splice(i,1);if(PRZ[k]>=20){K.sfx('win');K.burst(60+k*60,790,30,['#ffd600','#ff4081','#fff'],260,0.8,6);}else if(PRZ[k])K.sfx('coin');else K.tone(160,0.15,'triangle',0.1);}}
  pegs.forEach(p=>p.h=Math.max(0,p.h-dt*3));lit=lit.map(v=>Math.max(0,v-dt*1.5));if(chips===0&&balls.length===0&&state==='play'){state='over';const b=K.best('plinko',score);setTimeout(()=>K.menu({big:'🎯',title:'¡Sin fichas!',text:'Premio total: <b>'+score+' puntos</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ 10 fichas más',onPlay:reset}),500);}}
cv.addEventListener('pointermove',e=>{aimX=K.pos(e).x;});cv.addEventListener('pointerdown',e=>{aimX=K.pos(e).x;drop();});K.on('Space',drop);K.on('ArrowLeft',()=>aimX=Math.max(40,aimX-30));K.on('ArrowRight',()=>aimX=Math.min(560,aimX+30));
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#4a148c');g.addColorStop(1,'#880e4f');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!pegs)return;
  for(let i=0;i<24;i++){ctx.fillStyle=(Math.floor(t*4)+i)%2?'#ffeb3b':'#ff7043';ctx.beginPath();ctx.arc(12+i*25,14,6,0,7);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.08)';K.rr(ctx,15,95,570,690,20);ctx.fill();ctx.globalAlpha=0.6;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(aimX,100);ctx.lineTo(aimX-10,80);ctx.lineTo(aimX+10,80);ctx.fill();ctx.globalAlpha=1;
  if(chips>0&&state==='play'){ctx.fillStyle='#ffd600';ctx.beginPath();ctx.arc(aimX,60,13,0,7);ctx.fill();}
  pegs.forEach(p=>{ctx.fillStyle=p.h>0?'#fff':'#ce93d8';ctx.beginPath();ctx.arc(p.x,p.y,6+p.h*3,0,7);ctx.fill();});
  PRZ.forEach((v,k)=>{const x=30+k*60;const col=v>=100?'#ff1744':v>=20?'#ff9100':v>=5?'#ffd600':v>0?'#76ff03':'#607d8b';ctx.fillStyle=col;ctx.globalAlpha=0.55+lit[k]*0.45;K.rr(ctx,x+3,775,54,70,10);ctx.fill();ctx.globalAlpha=1;if(k)ctx.fillStyle='#fff',ctx.fillRect(x-1,730,3,45);K.text(ctx,String(v),x+30,810,v>=100?22:26,'#fff');});
  balls.forEach(b=>{const bg=ctx.createRadialGradient(b.x-4,b.y-4,2,b.x,b.y,11);bg.addColorStop(0,'#fff59d');bg.addColorStop(1,'#ffab00');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(b.x,b.y,11,0,7);ctx.fill();});
  K.drawParts(ctx);K.text(ctx,'Puntos: '+score,24,55,26,'#fff','left');K.text(ctx,'Fichas: '+chips,576,55,26,'#ffd600','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);else if(balls)K.stepParts(dt,0);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🎯',title:'Plinko de Feria',text:'Elige dónde soltar cada ficha y mira cómo rebota entre los clavos hasta caer en una casilla. Las de los extremos dan 100 puntos, ¡pero son difíciles! Tienes 10 fichas. Solo puntos, sin dinero.',onPlay:reset,hint:'Toca arriba para soltar · ← → y Espacio'});
window.__g={get state(){return state;},get score(){return score;},get chips(){return chips;},drop,set aimX(v){aimX=v;},get balls(){return balls;}};
})();
