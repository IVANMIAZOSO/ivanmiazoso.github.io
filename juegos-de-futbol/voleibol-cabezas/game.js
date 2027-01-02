// Voleibol de Cabezas — dos gotas saltarinas y una pelota: no dejes que caiga en tu campo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const G=1400,FL=470,NET=480,NH=130,R=44,BR=20;let P,C,b,sc,state='menu',t=0,serve,pause,touches,keysT={l:0,r:0,j:0};
function reset(){sc=[0,0];serve=0;newPoint();state='play';}
function newPoint(){P={x:240,y:FL,vx:0,vy:0};C={x:720,y:FL,vx:0,vy:0};b={x:serve===0?240:720,y:200,vx:0,vy:0};pause=0.8;touches=[0,0];}
function phys(o,dt,minx,maxx){o.vy+=G*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.y>FL){o.y=FL;o.vy=0;}o.x=K.clamp(o.x,minx+R,maxx-R);}
function collide(o,side){const dx=b.x-o.x,dy=b.y-o.y,d=Math.hypot(dx,dy);if(d<R+BR&&dy<10){const nx=dx/d,ny=dy/d;b.x=o.x+nx*(R+BR);b.y=o.y+ny*(R+BR);const rvx=b.vx-o.vx,rvy=b.vy-o.vy,vn=rvx*nx+rvy*ny;if(vn<0){b.vx-=1.9*vn*nx;b.vy-=1.9*vn*ny;}const sp=Math.hypot(b.vx,b.vy);if(sp>900){b.vx*=900/sp;b.vy*=900/sp;}K.tone(side?380:520,0.05,'square',0.08);}}
function step(dt){if(pause>0){pause-=dt;return;}let ax=0;if(K.down('ArrowLeft','KeyA')||keysT.l)ax=-1;if(K.down('ArrowRight','KeyD')||keysT.r)ax=1;P.vx=ax*380;if((K.down('ArrowUp','KeyW','Space')||keysT.j)&&P.y>=FL)P.vy=-640;
  // IA: va hacia donde caerá la pelota
  let tx=720;if(b.x>NET-20||b.vx>0){let px=b.x,py=b.y,vx=b.vx,vy=b.vy;for(let i=0;i<120&&py<FL-30;i++){vy+=G/60;px+=vx/60;py+=vy/60;if(px>960-BR){px=960-BR;vx=-vx;}if(px<NET+BR&&px>NET-BR&&py>FL-NH)vx=-vx;}tx=px+18;}const dx=tx-C.x;C.vx=Math.abs(dx)>8?Math.sign(dx)*340:0;if(Math.abs(b.x-C.x)<90&&b.y>C.y-260&&b.y<C.y-60&&C.y>=FL&&b.vy>0)C.vy=-600;
  phys(P,dt,0,NET-6);phys(C,dt,NET+6,960);b.vy+=G*0.55*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx);}if(b.x>960-BR){b.x=960-BR;b.vx=-Math.abs(b.vx);}if(b.y<BR){b.y=BR;b.vy=Math.abs(b.vy);}
  if(b.y>FL-NH-BR&&Math.abs(b.x-NET)<6+BR){if(b.y<FL-NH){b.vy=-Math.abs(b.vy)*0.8;b.y=FL-NH-BR;}else{b.vx=b.x<NET?-Math.abs(b.vx):Math.abs(b.vx);b.x=b.x<NET?NET-6-BR:NET+6+BR;}}
  collide(P,0);collide(C,1);if(b.y>FL+R-BR){const win=b.x>NET?0:1;sc[win]++;serve=win;K.sfx(win===0?'coin':'hit');K.burst(b.x,FL+20,24,['#fff','#ffeb3b'],220,0.6,5);
    if(sc[0]>=7||sc[1]>=7){state='over';const w=sc[0]>=7;if(w)K.save('voley-w',K.load('voley-w',0)+1);K.sfx(w?'win':'lose');setTimeout(()=>K.menu({big:w?'🏆':'🤖',title:w?'¡Has ganado el partido!':'Gana la máquina',text:'Tú '+sc[0]+' · Máquina '+sc[1]+'<br>Partidos ganados: '+K.load('voley-w',0),btn:'↻ Revancha',onPlay:reset}),700);}else newPoint();}}
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'⤒',k:'ArrowUp',pos:'r'}]);
function blob(o,col,face){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(o.x,FL+4,R*0.9,8,0,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(o.x,o.y,R,Math.PI,0);ctx.closePath();ctx.fill();const ex=o.x+face*16,ey=o.y-22,dx=b.x-ex,dy=b.y-ey,d=Math.hypot(dx,dy)||1;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,10,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(ex+dx/d*4,ey+dy/d*4,5,0,7);ctx.fill();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ffb347');g.addColorStop(1,'#ffcc33');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);ctx.fillStyle='#fff8';ctx.beginPath();ctx.arc(780,110,60,0,7);ctx.fill();
  ctx.fillStyle='#4dd0e1';ctx.fillRect(0,380,960,60);ctx.fillStyle='#f4d58d';ctx.fillRect(0,FL,960,70);ctx.fillStyle='#e6c17a';for(let i=0;i<40;i++)ctx.fillRect((i*53)%960,FL+10+(i*17)%50,4,3);if(!P)return;
  ctx.fillStyle='#eee';ctx.fillRect(NET-6,FL-NH,12,NH);ctx.fillStyle='#d32f2f';ctx.fillRect(NET-8,FL-NH-6,16,10);
  blob(P,'#e91e63',1);blob(C,'#3949ab',-1);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(b.x,FL+4,BR*Math.max(0.3,1-(FL-b.y)/500),5,0,0,7);ctx.fill();
  const bg=ctx.createRadialGradient(b.x-6,b.y-6,3,b.x,b.y,BR);bg.addColorStop(0,'#fff');bg.addColorStop(1,'#ffd54f');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(b.x,b.y,BR,0,7);ctx.fill();ctx.strokeStyle='#e65100';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,BR,t*3,t*3+2);ctx.stroke();
  if(b.y<0){ctx.fillStyle='#e65100';ctx.beginPath();ctx.moveTo(b.x,6);ctx.lineTo(b.x-8,20);ctx.lineTo(b.x+8,20);ctx.fill();}K.drawParts(ctx);K.text(ctx,String(sc[0]),360,60,64,'#e91e63');K.text(ctx,String(sc[1]),600,60,64,'#3949ab');K.text(ctx,'a 7',480,60,22,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(Math.min(dt,0.033));K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🏐',title:'Voleibol de Cabezas',text:'Eres la gota rosa. Muévete y salta para golpear la pelota con la cabeza y pasarla al otro lado de la red. Si cae en el campo rival, punto para ti. Partido a 7.',onPlay:reset,hint:'← → mover · ↑ / Espacio saltar · móvil: botones'});
window.__g={get state(){return state;},get score(){return sc;},get b(){return b;},get P(){return P;}};
})();
