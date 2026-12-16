// Feria de Tiro — caseta de patitos de feria: apunta y dispara en 60 segundos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
let ducks,score,time,ammo,reload,state='menu',t=0,aim={x:480,y:300},holes,combo;
function reset(){ducks=[];score=0;time=60;ammo=6;reload=0;state='play';holes=[];combo=0;for(let r=0;r<3;r++)for(let i=0;i<6;i++)ducks.push(mk(r,i*180));}
function mk(r,x){const k=Math.random();return {r,x,type:k<0.12?'gold':k<0.25?'bad':'duck',down:0,flip:0};}
function rowY(r){return 200+r*120;}function rowV(r){return (r%2?-1:1)*(90+r*40+Math.min(80,(60-time)*1.5));}
function shoot(){if(state!=='play'||!K.playing)return;if(reload>0)return;if(ammo<=0){reload=1;K.tone(200,0.1,'square',0.06);return;}ammo--;K.noise(0.12,0.35,1500);K.shake(4);let hit=false;
  for(const d of ducks){if(d.down)continue;const y=rowY(d.r);if(Math.abs(aim.x-d.x)<34&&aim.y>y-70&&aim.y<y+5){d.down=1;hit=true;const pts=d.type==='gold'?50:d.type==='bad'?-20:10;combo=pts>0?combo+1:0;score+=pts+(pts>0?combo*2:0);if(pts<0)K.sfx('hit');else K.sfx('coin');K.burst(d.x,y-35,14,d.type==='gold'?['#ffd600','#fff']:['#ff9800','#fff'],200,0.5,5);if(d.type==='gold')time+=3;break;}}
  if(!hit){combo=0;holes.push({x:aim.x,y:aim.y,l:3});}if(ammo===0)reload=1;}
function step(dt){time-=dt;if(time<=0){time=0;state='over';K.sfx('win');const b=K.best('feria',score);K.menu({big:'🦆',title:'¡Tiempo!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra ronda',onPlay:reset});return;}
  if(reload>0){reload-=dt*1.6;if(reload<=0){reload=0;ammo=6;K.tone(900,0.05,'square',0.08);K.tone(1200,0.05,'square',0.08,null,(K.audio()?K.audio().currentTime:0)+0.08);}}
  if(K.down('ArrowLeft'))aim.x-=500*dt;if(K.down('ArrowRight'))aim.x+=500*dt;if(K.down('ArrowUp'))aim.y-=500*dt;if(K.down('ArrowDown'))aim.y+=500*dt;aim.x=K.clamp(aim.x,0,960);aim.y=K.clamp(aim.y,0,600);
  ducks.forEach(d=>{d.x+=rowV(d.r)*dt;if(d.x>1050){Object.assign(d,mk(d.r,d.x-1080));}if(d.x<-90){Object.assign(d,mk(d.r,d.x+1080));}if(d.down)d.down=Math.min(2,d.down+dt*3);});holes.forEach(h=>h.l-=dt);holes=holes.filter(h=>h.l>0);}
cv.addEventListener('pointermove',e=>{const p=K.pos(e);aim.x=p.x;aim.y=p.y;});cv.addEventListener('pointerdown',e=>{const p=K.pos(e);aim.x=p.x;aim.y=p.y;shoot();});K.on('Space',shoot);K.on('KeyR',()=>{if(ammo<6&&!reload)reload=1;});
function duck(x,y,type,down){ctx.save();ctx.translate(x,y);const sc=Math.max(0,1-(down>1?1:down));ctx.scale(1,down?Math.cos(Math.min(1,down)*Math.PI/2):1);
  if(type==='bad'){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-36,30,0,7);ctx.fill();ctx.strokeStyle='#d50000';ctx.lineWidth=6;ctx.stroke();ctx.beginPath();ctx.moveTo(-18,-54);ctx.lineTo(18,-18);ctx.stroke();K.text(ctx,'-20',0,-36,16,'#d50000');}
  else{const col=type==='gold'?'#ffd600':'#ffeb3b';ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,-22,32,20,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(18,-50,16,0,7);ctx.fill();ctx.fillStyle='#ff6f00';ctx.beginPath();ctx.moveTo(32,-50);ctx.lineTo(46,-46);ctx.lineTo(32,-42);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(22,-54,3,0,7);ctx.fill();ctx.fillStyle=type==='gold'?'#ffab00':'#fbc02d';ctx.beginPath();ctx.ellipse(-4,-22,16,9,0.3,0,7);ctx.fill();if(type==='gold')K.text(ctx,'★',-4,-22,14,'#fff');}
  ctx.fillStyle='#795548';ctx.fillRect(-4,0,8,20);ctx.restore();}
function draw(){K.base();ctx.fillStyle='#1a237e';ctx.fillRect(0,0,960,600);for(let i=0;i<16;i++){ctx.fillStyle=i%2?'#e53935':'#fff';ctx.beginPath();ctx.moveTo(i*60,0);ctx.lineTo(i*60+60,0);ctx.lineTo(i*60+30,70);ctx.fill();}
  for(let i=0;i<30;i++){ctx.fillStyle=(Math.floor(t*4)+i)%2?'#ffeb3b':'#ff8a65';ctx.beginPath();ctx.arc(16+i*32,86,6,0,7);ctx.fill();}if(!ducks)return;ctx.save();K.applyShake(ctx,0.016);
  for(let r=0;r<3;r++){const y=rowY(r);ducks.filter(d=>d.r===r).forEach(d=>{if(d.down<2)duck(d.x,y,d.type,d.down);});ctx.fillStyle=['#43a047','#1e88e5','#8e24aa'][r];ctx.fillRect(0,y+10,960,26);ctx.fillStyle='rgba(255,255,255,.3)';for(let k=0;k<20;k++){ctx.beginPath();ctx.arc(((k*60+t*rowV(r)*0.5)%1020+1020)%1020-30,y+23,8,0,7);ctx.fill();}}
  holes.forEach(h=>{ctx.globalAlpha=Math.min(1,h.l);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(h.x,h.y,4,0,7);ctx.fill();});ctx.globalAlpha=1;K.drawParts(ctx);ctx.restore();
  ctx.strokeStyle='#ff1744';ctx.lineWidth=3;ctx.beginPath();ctx.arc(aim.x,aim.y,22,0,7);ctx.moveTo(aim.x-32,aim.y);ctx.lineTo(aim.x-10,aim.y);ctx.moveTo(aim.x+10,aim.y);ctx.lineTo(aim.x+32,aim.y);ctx.moveTo(aim.x,aim.y-32);ctx.lineTo(aim.x,aim.y-10);ctx.moveTo(aim.x,aim.y+10);ctx.lineTo(aim.x,aim.y+32);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,560,960,40);K.text(ctx,'Puntos: '+score,20,580,24,'#ffeb3b','left');K.text(ctx,'⏱ '+Math.ceil(time),480,580,24,'#fff');for(let i=0;i<6;i++){ctx.fillStyle=i<ammo?'#ffc107':'#555';K.rr(ctx,800+i*24,568,14,26,4);ctx.fill();}if(reload>0)K.text(ctx,'Recargando…',700,580,18,'#ff8a80','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🦆',title:'Feria de Tiro',text:'Dispara a los patitos que pasan por la caseta: los amarillos valen 10, los dorados 50 y +3 segundos. ¡No dispares a las dianas tachadas (-20)! Tienes 6 balines por carga y 60 segundos.',onPlay:reset,hint:'Apunta con el ratón o el dedo y toca para disparar · flechas + Espacio · R recarga'});
window.__g={get state(){return state;},get score(){return score;},get ducks(){return ducks;},set aim(v){aim=v;},shoot,rowY};
})();
