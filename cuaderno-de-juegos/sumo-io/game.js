// Sumo.io — empuja a los bots fuera de la plataforma que se encoge. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,800);
const NAMES=['Rocoso','Bolita','Tsunami','Gominola','Trueno','Pompón','Kiwi','Mochi','Bombón','Titán','Chispa','Pelusa'];let ents,arena,state='menu',t=0,tx=null,round=K.load('sumo-r',0),kos,dashT;
function mk(name,col,x,y,me){return {name,col,x,y,vx:0,vy:0,r:30,m:1,me,alive:true,dash:0,cd:0,fall:0,ai:{t:0,tx:0,ty:0}};}
function reset(){const cols=['#ff3d6e','#3dd2ff','#ffd23f','#7dff8b','#b45cff','#ff8a3d','#ffffff','#ff6ad5'];ents=[mk('Tú','#ff3d6e',400,560,true)];const nm=NAMES.slice().sort(()=>Math.random()-0.5);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2-Math.PI/2;ents.push(mk(nm[i],cols[i+1],400+Math.cos(a)*220,400+Math.sin(a)*220,false));}arena=340;state='play';kos=0;dashT=0;}
function dash(e){if(e.cd>0||!e.alive)return;e.dash=0.18;e.cd=1.2;const sp=Math.hypot(e.vx,e.vy)||1;e.vx+=e.vx/sp*520;e.vy+=e.vy/sp*520;if(e.me)K.tone(250,0.15,'sawtooth',0.08,600);}
function step(dt){arena=Math.max(150,arena-dt*5);const me=ents[0];
  ents.forEach(e=>{if(!e.alive){e.fall+=dt;return;}let ax=0,ay=0;
    if(e.me){if(K.down('ArrowLeft','KeyA'))ax-=1;if(K.down('ArrowRight','KeyD'))ax+=1;if(K.down('ArrowUp','KeyW'))ay-=1;if(K.down('ArrowDown','KeyS'))ay+=1;if(!ax&&!ay&&tx){const dx=tx.x-e.x,dy=tx.y-e.y,d=Math.hypot(dx,dy);if(d>10){ax=dx/d;ay=dy/d;}}}
    else{e.ai.t-=dt;if(e.ai.t<=0){e.ai.t=K.rnd(0.4,1.1);const tg=ents.filter(o=>o!==e&&o.alive).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0];if(tg){e.ai.tx=tg.x;e.ai.ty=tg.y;e.ai.tg=tg;}}
      const dc=Math.hypot(e.x-400,e.y-400);if(dc>arena-70){ax=(400-e.x)/dc;ay=(400-e.y)/dc;}else{const dx=e.ai.tx-e.x,dy=e.ai.ty-e.y,d=Math.hypot(dx,dy)||1;ax=dx/d;ay=dy/d;if(d<90&&Math.random()<dt*1.5)dash(e);}}
    const n=Math.hypot(ax,ay)||1;e.vx+=ax/n*(e.me?900:760)*dt*(ax||ay?1:0);e.vy+=ay/n*(e.me?900:760)*dt*(ax||ay?1:0);e.vx*=Math.pow(0.12,dt);e.vy*=Math.pow(0.12,dt);e.x+=e.vx*dt;e.y+=e.vy*dt;e.cd=Math.max(0,e.cd-dt);e.dash=Math.max(0,e.dash-dt);
    if(Math.hypot(e.x-400,e.y-400)>arena+e.r*0.3){e.alive=false;K.tone(e.me?120:300,0.4,'triangle',0.12,60);if(!e.me){kos++;}}});
  for(let i=0;i<ents.length;i++)for(let j=i+1;j<ents.length;j++){const a=ents[i],b=ents[j];if(!a.alive||!b.alive)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<a.r+b.r&&d>0){const nx=dx/d,ny=dy/d,ov=(a.r+b.r-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const pa=a.dash>0?1.6:1,pb=b.dash>0?1.6:1;const imp=-rv*1.3;a.vx-=nx*imp*pb;a.vy-=ny*imp*pb;b.vx+=nx*imp*pa;b.vy+=ny*imp*pa;if(a.me||b.me)K.noise(0.08,0.3,700,null,'lowpass');K.burst((a.x+b.x)/2,(a.y+b.y)/2,6,['#fff'],150,0.3,4);}}}
  const alive=ents.filter(e=>e.alive);if(!me.alive||alive.length===1){state='over';const win=me.alive;if(win){round++;K.save('sumo-r',round);}K.sfx(win?'win':'lose');const pos=win?1:alive.length+1;
    setTimeout(()=>K.menu({big:win?'👑':'💨',title:win?'¡Campeón del dohyo!':'¡Fuera del círculo!',text:'Puesto: <b>'+pos+'º de 8</b> · Eliminados por todos: '+kos+'<br>Victorias totales: '+round,btn:'↻ Otra ronda',onPlay:reset}),900);}}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e);const now=performance.now();if(now-dashT<300&&ents)dash(ents[0]);dashT=now;});cv.addEventListener('pointermove',e=>{if(tx)tx=K.pos(e);});window.addEventListener('pointerup',()=>tx=null);
K.on('Space',()=>{if(K.playing&&ents)dash(ents[0]);});K.pad([{l:'💨',k:'Space',pos:'r'}]);
function draw(){K.base();const g=ctx.createRadialGradient(400,400,100,400,400,600);g.addColorStop(0,'#1a2a6c');g.addColorStop(1,'#0b0b2a');ctx.fillStyle=g;ctx.fillRect(0,0,800,800);if(!ents)return;
  ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(400,400,380+i*30,0,7);ctx.fill();}
  ents.forEach(e=>{if(e.alive||e.fall>1)return;const s=Math.max(0,1-e.fall);ctx.globalAlpha=s;ctx.fillStyle=e.col;ctx.beginPath();ctx.arc(e.x,e.y,e.r*s,0,7);ctx.fill();ctx.globalAlpha=1;});
  ctx.fillStyle='#e8c07a';ctx.beginPath();ctx.arc(400,400,arena,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();ctx.strokeStyle='rgba(139,69,19,.3)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(400,400,arena*0.3,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(360,400);ctx.lineTo(440,400);ctx.stroke();
  if(arena<200){ctx.strokeStyle='rgba(255,60,60,'+(0.4+0.4*Math.sin(t*8))+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(400,400,arena,0,7);ctx.stroke();}
  ents.filter(e=>e.alive).forEach(e=>{ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(e.x,e.y+e.r*0.8,e.r,e.r*0.35,0,0,7);ctx.fill();ctx.fillStyle=e.col;ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();if(e.dash>0){ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();}
    const a=Math.atan2(e.vy,e.vx);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(e.x+Math.cos(a-0.4)*12,e.y+Math.sin(a-0.4)*12,6,0,7);ctx.arc(e.x+Math.cos(a+0.4)*12,e.y+Math.sin(a+0.4)*12,6,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(e.x+Math.cos(a-0.4)*14,e.y+Math.sin(a-0.4)*14,3,0,7);ctx.arc(e.x+Math.cos(a+0.4)*14,e.y+Math.sin(a+0.4)*14,3,0,7);ctx.fill();
    K.text(ctx,e.name,e.x,e.y-e.r-14,16,e.me?'#ffd23f':'#fff','center','Nunito,sans-serif');if(e.me&&e.cd>0){ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.beginPath();ctx.arc(e.x,e.y,e.r+8,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-e.cd/1.2));ctx.stroke();}});
  K.drawParts(ctx);K.text(ctx,'Quedan '+ents.filter(e=>e.alive).length,20,30,24,'#fff','left');K.text(ctx,'💨 Espacio / doble toque = embestida',780,30,16,'rgba(255,255,255,.7)','right','Nunito,sans-serif');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(Math.min(dt,0.033));K.stepParts(dt,0);draw();});reset();state='menu';
K.menu({big:'🥋',title:'Sumo.io',text:'Ocho luchadores en un círculo que se va encogiendo. Empuja a los demás fuera y aguanta dentro. La embestida (Espacio o doble toque) da un empujón extra, pero necesita recargarse. Rivales controlados por el ordenador.',onPlay:reset,hint:'Flechas/WASD o mantén el dedo hacia donde ir · Espacio: embestida'});
window.__g={get state(){return state;},get alive(){return ents?ents.filter(e=>e.alive).length:0;},get me(){return ents&&ents[0];}};
})();
