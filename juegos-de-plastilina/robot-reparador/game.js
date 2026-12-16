// Robot Reparador — une cada cable de la izquierda con el enchufe de su color a la derecha. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COL=['#ef233c','#4361ee','#ffd23f','#7bd389','#ff5d8f','#b388eb'];
let state='menu',t=0,L,R,links,drag,score,time,n;
function q(){n=Math.min(6,3+Math.floor(score/2));L=[...Array(n).keys()].sort(()=>Math.random()-.5);R=[...Array(n).keys()].sort(()=>Math.random()-.5);links={};time=Math.max(6,14-score*.4);}
function reset(){score=0;q();state='play';}
const ly=i=>200+i*(480/(n-1||1));
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(let i=0;i<n;i++)if(Math.hypot(p.x-80,p.y-ly(i))<36){drag={i,x:p.x,y:p.y};delete links[i];}});
cv.addEventListener('pointermove',e=>{if(drag){const p=K.pos(e);drag.x=p.x;drag.y=p.y;}});
window.addEventListener('pointerup',()=>{if(!drag)return;for(let j=0;j<n;j++)if(Math.hypot(drag.x-520,drag.y-ly(j))<44){if(R[j]===L[drag.i]){Object.keys(links).forEach(k=>{if(links[k]===j)delete links[k];});links[drag.i]=j;K.tone(500+j*60,.06,'triangle',.1);}else{K.sfx('bad');time-=1;}}drag=null;if(Object.keys(links).length===n){score++;K.sfx('win');K.burst(300,440,24,COL,200,.6,5);setTimeout(q,600);}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('lose');const r=K.best('robot-reparador',score);setTimeout(()=>K.menu({big:'🤖',title:score+' robots',text:'Arrastra desde cada cable hasta el enchufe de su mismo color. Conectar mal resta un segundo. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otro turno',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#e9ecef';ctx.fillRect(0,0,600,860);if(!L)return;ctx.fillStyle='#adb5bd';K.rr(ctx,30,150,540,600,40);ctx.fill();ctx.fillStyle='#ced4da';K.rr(ctx,50,170,500,560,30);ctx.fill();
  ctx.lineCap='round';Object.keys(links).forEach(i=>{ctx.strokeStyle=COL[L[i]];ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(80,ly(+i));ctx.bezierCurveTo(300,ly(+i),300,ly(links[i]),520,ly(links[i]));ctx.stroke();});if(drag){ctx.strokeStyle=COL[L[drag.i]];ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(80,ly(drag.i));ctx.quadraticCurveTo(250,ly(drag.i),drag.x,drag.y);ctx.stroke();}
  for(let i=0;i<n;i++){ctx.fillStyle=COL[L[i]];ctx.beginPath();ctx.arc(80,ly(i),26,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(72,ly(i)-8,8,0,7);ctx.fill();ctx.fillStyle='#495057';K.rr(ctx,500,ly(i)-30,46,60,12);ctx.fill();ctx.fillStyle=COL[R[i]];ctx.beginPath();ctx.arc(523,ly(i),18,0,7);ctx.fill();ctx.fillStyle='#212529';ctx.fillRect(516,ly(i)-8,4,16);ctx.fillRect(527,ly(i)-8,4,16);}
  K.text(ctx,'🤖',300,90,70,'#000');ctx.fillStyle='#ffd23f';ctx.fillRect(60,770,480*Math.max(0,time)/Math.max(6,14-score*.4),12);K.text(ctx,'Robots arreglados: '+score,300,815,22,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🤖',title:'Robot Reparador',text:'Al robot se le han soltado los cables. Arrastra cada cable de la izquierda hasta el enchufe de su mismo color a la derecha antes de que se acabe la barra. Cada robot tiene más cables.',onPlay:reset,hint:'Arrastra los cables'});
window.__g={get state(){return state;},get L(){return L;},get R(){return R;},get links(){return links;}};
})();
