// Puente de Plastilina — mantén pulsado para estirar el puente justo hasta la siguiente columna. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const TOP=560;
let state='menu',t=0,cols,len,phase,ang,hx,score,cam,holding;
function col(x){return{x,w:K.ri(40,100)};}
function reset(){cols=[{x:40,w:100}];cols.push(col(260));len=0;phase='wait';ang=-Math.PI/2;hx=cols[0].x+cols[0].w-20;score=0;cam=0;holding=false;state='play';}
function down(){if(state!=='play'||!K.playing||phase!=='wait')return;holding=true;phase='grow';}
function up(){if(phase!=='grow')return;holding=false;phase='fall';K.tone(300,.05,'triangle',.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();down();});window.addEventListener('pointerup',up);window.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();down();}});window.addEventListener('keyup',e=>{if(e.code==='Space')up();});
function update(dt){const c=cols[0],n=cols[1],bx=c.x+c.w;if(phase==='grow'){len+=320*dt;if(Math.floor(len/20)!==Math.floor((len-320*dt)/20))K.tone(200+len,.02,'sine',.04);}
  else if(phase==='fall'){ang+=dt*5;if(ang>=0){ang=0;phase='walk';}}
  else if(phase==='walk'){hx+=260*dt;const end=bx+len;const ok=end>=n.x&&end<=n.x+n.w;const stop=ok?n.x+n.w-20:end;if(hx>=stop){hx=stop;if(ok){const perfect=Math.abs(end-(n.x+n.w/2))<8;score+=perfect?2:1;K.sfx(perfect?'win':'coin');phase='shift';}else{phase='drop';K.sfx('lose');}}}
  else if(phase==='shift'){const d=Math.min(300*dt,n.x-40);cols.forEach(o=>o.x-=d);hx-=d;if(n.x<=40.5){cols.shift();cols.push(col(n.x+n.w+K.ri(60,330-Math.min(100,score*4))));len=0;ang=-Math.PI/2;phase='wait';}}
  else if(phase==='drop'){ang=Math.min(Math.PI/2,ang+dt*4);dropY=(dropY||0)+500*dt;if(dropY>400){state='over';dropY=0;const r=K.best('puente-de-plastilina',score);K.menu({big:'🌉',title:score+' columnas',text:'Suelta cuando el puente mida justo la distancia. Si cae en el punto rojo del centro, vale doble. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset});}}}
let dropY=0;
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffcad4');g.addColorStop(1,'#f4acb7');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!cols)return;
  cols.forEach(c=>{ctx.fillStyle='#6d597a';K.rr(ctx,c.x,TOP,c.w,400,12);ctx.fill();ctx.fillStyle='#ef233c';ctx.fillRect(c.x+c.w/2-5,TOP,10,6);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(c.x+6,TOP+10,8,380);});
  const bx=cols[0].x+cols[0].w;ctx.save();ctx.translate(bx,TOP);ctx.rotate(ang);ctx.fillStyle='#ffd23f';K.rr(ctx,0,-6,len,12,6);ctx.fill();ctx.restore();
  const py=TOP+(phase==='drop'?dropY:0);ctx.fillStyle='#4361ee';K.rr(ctx,hx-14,py-40,28,40,12);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(hx,py-52,14,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(hx+5,py-54,2.5,0,7);ctx.fill();
  K.text(ctx,score+'',300,120,70,'#fff');K.text(ctx,'Mantén pulsado para estirar el puente',300,820,18,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));draw();});
K.menu({big:'🌉',title:'Puente de Plastilina',text:'Mantén pulsado para estirar una tira de plastilina y suéltala: caerá como un puente. Tiene que llegar a la siguiente columna, ni corta ni larga. Si cae justo en el punto rojo del centro, vale doble.',onPlay:reset,hint:'Mantén y suelta'});
window.__g={get state(){return state;},get phase(){return phase;},get score(){return score;}};
})();
