// Fútbol de Chapas — tira de la chapa y suéltala para chutar, por turnos contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
const GT=230,GB=370,FL=40,FR=920,FT=40,FB=560;
let caps,ball,turn,state='menu',t=0,sc,aim=null,moving=false,ct=0,msg='',goalT=0,shots;
function kick(){caps=[];[[200,300],[330,200],[330,400]].forEach(([x,y])=>caps.push({x,y,vx:0,vy:0,r:24,m:1,team:0}));[[760,300],[630,200],[630,400]].forEach(([x,y])=>caps.push({x,y,vx:0,vy:0,r:24,m:1,team:1}));ball={x:480,y:300,vx:0,vy:0,r:13,m:0.5,ball:true};}
function reset(){sc=[0,0];turn=0;kick();state='play';msg='Tu turno: arrastra desde una chapa azul';shots=0;}
const all=()=>[...caps,ball];
function physics(dt){const n=4;for(let k=0;k<n;k++){const h=dt/n;all().forEach(o=>{o.x+=o.vx*h;o.y+=o.vy*h;const f=Math.pow(o.ball?0.55:0.35,h);o.vx*=f;o.vy*=f;
    if(o.y<FT+o.r){o.y=FT+o.r;o.vy=Math.abs(o.vy)*0.8;}if(o.y>FB-o.r){o.y=FB-o.r;o.vy=-Math.abs(o.vy)*0.8;}
    const inGoal=o.ball&&o.y>GT&&o.y<GB;if(!inGoal){if(o.x<FL+o.r){o.x=FL+o.r;o.vx=Math.abs(o.vx)*0.8;}if(o.x>FR-o.r){o.x=FR-o.r;o.vx=-Math.abs(o.vx)*0.8;}}else{if(o.x<FL-30)goal(1);else if(o.x>FR+30)goal(0);}});
    const A=all();for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),m=a.r+b.r;if(d<m&&d>0){const nx=dx/d,ny=dy/d,ov=m-d;a.x-=nx*ov*b.m/(a.m+b.m);a.y-=ny*ov*b.m/(a.m+b.m);b.x+=nx*ov*a.m/(a.m+b.m);b.y+=ny*ov*a.m/(a.m+b.m);
      const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const j2=-(1.9)*rv/(1/a.m+1/b.m);a.vx-=j2*nx/a.m;a.vy-=j2*ny/a.m;b.vx+=j2*nx/b.m;b.vy+=j2*ny/b.m;if(-rv>80)K.tone(a.ball||b.ball?500:300,0.04,'triangle',Math.min(0.15,-rv/3000));}}}}}
function goal(w){if(goalT>0)return;sc[w]++;goalT=2;K.sfx(w===0?'win':'lose');K.burst(w===0?FR:FL,300,50,['#ffd23f','#fff','#ff5a5f'],320,1,7);msg=w===0?'¡GOOOL!':'Gol de la máquina';ball.vx=ball.vy=0;}
function stopped(){return all().every(o=>Math.hypot(o.vx,o.vy)<6);}
function shoot(c,vx,vy){c.vx=vx;c.vy=vy;moving=true;K.tone(200,0.08,'square',0.1,500);shots++;}
function aiShot(){const mine=caps.filter(c=>c.team===1);const gx=FL-20,gy=300;let best=null,bs=-1e9;
  mine.forEach(c=>{const ax=ball.x-gx,ay=ball.y-gy,al=Math.hypot(ax,ay);const hx=ball.x+ax/al*(c.r+ball.r),hy=ball.y+ay/al*(c.r+ball.r);const dx=hx-c.x,dy=hy-c.y,d=Math.hypot(dx,dy);const s=-d+(c.x>ball.x?200:0);if(s>bs){bs=s;best={c,dx,dy,d};}});
  if(!best)return;const p=Math.min(900,280+best.d*1.6),err=K.rnd(-0.12,0.12);const a=Math.atan2(best.dy,best.dx)+err;shoot(best.c,Math.cos(a)*p,Math.sin(a)*p);}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!==0||moving||goalT>0)return;const p=K.pos(e);const c=caps.find(c=>c.team===0&&Math.hypot(c.x-p.x,c.y-p.y)<c.r+14);if(c)aim={c,x:p.x,y:p.y};});
cv.addEventListener('pointermove',e=>{if(aim){const p=K.pos(e);aim.x=p.x;aim.y=p.y;}});
cv.addEventListener('pointerup',()=>{if(!aim)return;const dx=aim.c.x-aim.x,dy=aim.c.y-aim.y,d=Math.min(160,Math.hypot(dx,dy));if(d>12){const k=d*6/Math.hypot(dx,dy);shoot(aim.c,dx*k,dy*k);}aim=null;});
function cap(c){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(c.x+3,c.y+4,c.r,0,7);ctx.fill();ctx.fillStyle=c.team?'#ff3d3d':'#2b59c3';ctx.beginPath();ctx.arc(c.x,c.y,c.r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;ctx.beginPath();ctx.moveTo(c.x+Math.cos(a)*(c.r-6),c.y+Math.sin(a)*(c.r-6));ctx.lineTo(c.x+Math.cos(a)*c.r,c.y+Math.sin(a)*c.r);ctx.stroke();}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(c.x,c.y,c.r*0.45,0,7);ctx.fill();ctx.fillStyle=c.team?'#ff3d3d':'#2b59c3';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.team?'M':'T',c.x,c.y+1);}
function draw(){K.base();ctx.fillStyle='#2f9e44';ctx.fillRect(0,0,960,600);for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#36ad4c':'#2f9e44';ctx.fillRect(FL+i*(FR-FL)/12,FT,(FR-FL)/12,FB-FT);}
  ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeRect(FL,FT,FR-FL,FB-FT);ctx.beginPath();ctx.moveTo(480,FT);ctx.lineTo(480,FB);ctx.stroke();ctx.beginPath();ctx.arc(480,300,70,0,7);ctx.stroke();ctx.strokeRect(FL,190,110,220);ctx.strokeRect(FR-110,190,110,220);
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(FL-34,GT,34,GB-GT);ctx.fillRect(FR,GT,34,GB-GT);ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.strokeRect(FL-34,GT,34,GB-GT);ctx.strokeRect(FR,GT,34,GB-GT);ctx.strokeStyle='#bbb';ctx.lineWidth=1;for(let y=GT;y<GB;y+=10){ctx.beginPath();ctx.moveTo(FL-34,y);ctx.lineTo(FL,y);ctx.moveTo(FR,y);ctx.lineTo(FR+34,y);ctx.stroke();}
  if(!caps)return;caps.forEach(cap);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(ball.x,ball.y,4,0,7);ctx.fill();
  if(aim){const dx=aim.c.x-aim.x,dy=aim.c.y-aim.y,d=Math.min(160,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);ctx.strokeStyle='#ffd23f';ctx.lineWidth=6;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(aim.c.x,aim.c.y);ctx.lineTo(aim.c.x+Math.cos(a)*d*2,aim.c.y+Math.sin(a)*d*2);ctx.stroke();ctx.setLineDash([]);K.text(ctx,Math.round(d/1.6)+'%',aim.c.x,aim.c.y-40,20,'#ffd23f');}
  K.text(ctx,'TÚ '+sc[0]+' - '+sc[1]+' MÁQUINA',480,20,26,'#fff');ctx.fillStyle='rgba(0,0,0,.35)';K.rr(ctx,330,568,300,28,12);ctx.fill();K.text(ctx,msg,480,582,18,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){physics(dt);if(goalT>0){goalT-=dt;if(goalT<=0){if(sc[0]>=3||sc[1]>=3){state='over';const w=sc[0]>=3;const n=K.load('chapas-w',0)+(w?1:0);K.save('chapas-w',n);K.menu({big:w?'🏆':'⚽',title:w?'¡Ganas el partido!':'Gana la máquina',text:'Resultado: '+sc[0]+' - '+sc[1]+'<br>Partidos ganados: '+n,btn:'↻ Revancha',onPlay:reset});}else{kick();turn=sc[0]>sc[1]?1:0;moving=false;ct=1;msg=turn?'Saca la máquina':'Tu turno';}}}
  else if(moving&&stopped()){moving=false;all().forEach(o=>{o.vx=o.vy=0;});turn=1-turn;ct=0.8;msg=turn?'Turno de la máquina…':'Tu turno: arrastra desde una chapa azul';}
  else if(!moving&&turn===1){ct-=dt;if(ct<=0)aiShot();}}K.stepParts(dt,300);draw();});
K.menu({big:'⚽',title:'Fútbol de Chapas',text:'El fútbol de toda la vida con chapas. Por turnos, arrastra hacia atrás desde una de tus chapas azules y suelta para lanzarla contra la pelota. Gana el primero que marque 3 goles.',onPlay:reset,hint:'Arrastra desde una chapa azul en dirección contraria al tiro'});
window.__g={get state(){return state;},get sc(){return sc;},get turn(){return turn;},get ball(){return ball;},get caps(){return caps;},shoot};
})();
