// Máquina de Gancho — mueve la garra y atrapa peluches. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const TOYS=['🧸','🐰','🐶','🐱','🦄','🐸','🐼','🐙','🦊','🐧','🐷','🐵'];let cl,toys,tries,won,state='menu',t=0,phase,held,shelf;
function reset(){cl={x:300,y:120,open:1};phase='move';toys=[];for(let i=0;i<16;i++)toys.push({x:K.ri(140,560),y:K.ri(600,720),e:TOYS[K.ri(0,TOYS.length-1)],vy:0,r:K.rnd(-0.4,0.4),w:K.rnd(0.5,0.9)});tries=8;won=[];held=null;state='play';}
function go(){if(state!=='play'||!K.playing)return;if(phase==='move'){phase='down';K.tone(300,0.3,'sawtooth',0.05,200);}}
function step(dt){if(phase==='move'){let v=0;if(K.down('ArrowLeft','KeyA'))v=-1;if(K.down('ArrowRight','KeyD'))v=1;cl.x=K.clamp(cl.x+v*260*dt,130,560);}
  else if(phase==='down'){cl.y+=300*dt;cl.open=1;let hit=false;for(const ty of toys)if(Math.abs(ty.x-cl.x)<34&&cl.y+40>ty.y-20){hit=true;}if(cl.y>700||hit){phase='grab';cl.t=0.4;}}
  else if(phase==='grab'){cl.open=Math.max(0,cl.open-dt*3);cl.t-=dt;if(cl.t<=0){let best=null,bd=40;toys.forEach(ty=>{const d=Math.hypot(ty.x-cl.x,ty.y-(cl.y+50));if(d<bd){bd=d;best=ty;}});if(best&&Math.random()<1-best.w*0.45+(bd<18?0.25:0)){held=best;toys.splice(toys.indexOf(best),1);}phase='up';K.tone(200,0.3,'square',0.05,400);}}
  else if(phase==='up'){cl.y-=260*dt;if(held&&Math.random()<dt*held.w*0.35&&cl.y>200){held.vy=0;toys.push(held);held=null;K.tone(150,0.2,'triangle',0.1);}if(cl.y<=120){cl.y=120;phase='home';}}
  else if(phase==='home'){cl.x-=300*dt;if(cl.x<=70){cl.x=70;cl.open=1;if(held){won.push(held.e);K.sfx('win');K.burst(70,600,30,['#ff4081','#ffeb3b','#40c4ff'],260,0.8,6);held.vy=0;held.x=70;held.y=230;dropT=held;held=null;}tries--;phase='back';}}
  else if(phase==='back'){cl.x+=300*dt;if(cl.x>=300){cl.x=300;phase='move';if(tries<=0||toys.length===0){state='over';const b=K.best('gancho',won.length);setTimeout(()=>K.menu({big:'🧸',title:won.length?'¡Te llevas '+won.length+' peluche'+(won.length>1?'s':'')+'!':'Hoy no hubo suerte',text:(won.join(' ')||'😿')+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+(b.best||0)),btn:'↻ Otra partida',onPlay:reset}),500);}}}
  if(dropT){dropT.vy+=900*dt;dropT.y+=dropT.vy*dt;if(dropT.y>800)dropT=null;}toys.forEach(ty=>{const floor=720;if(ty.y<floor-(ty.stack||0)){ty.vy+=900*dt;ty.y=Math.min(floor,ty.y+ty.vy*dt);}else ty.vy=0;});}
let dropT=null;
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);if(phase==='move'){if(p.y>780)go();else cl.tx=p.x;}});cv.addEventListener('pointermove',e=>{if(phase==='move'&&e.buttons)cl.x=K.clamp(K.pos(e).x,130,560);});cv.addEventListener('pointerup',e=>{if(!K.playing)return;if(phase==='move'&&cl.tx!=null){cl.x=K.clamp(cl.tx,130,560);cl.tx=null;}});
K.on('Space',go);K.on('ArrowDown',go);
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ff80ab');g.addColorStop(1,'#ea80fc');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!cl)return;
  ctx.fillStyle='#fff';K.rr(ctx,20,20,560,40,20);ctx.fill();for(let i=0;i<18;i++){ctx.fillStyle=(Math.floor(t*5)+i)%3===0?'#ffeb3b':'#f48fb1';ctx.beginPath();ctx.arc(40+i*30,40,7,0,7);ctx.fill();}
  ctx.fillStyle='rgba(200,240,255,.35)';ctx.fillRect(30,80,540,670);ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.strokeRect(30,80,540,670);ctx.fillStyle='#455a64';ctx.fillRect(30,100,540,8);
  ctx.fillStyle='#37474f';ctx.fillRect(30,740,540,10);ctx.fillStyle='#263238';ctx.fillRect(30,560,90,190);ctx.fillStyle='#ffeb3b';K.text(ctx,'PREMIO',75,580,14,'#ffeb3b');
  toys.slice().sort((a,b)=>a.y-b.y).forEach(ty=>{ctx.save();ctx.translate(ty.x,ty.y);ctx.rotate(ty.r);ctx.font='58px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ty.e,0,0);ctx.restore();});
  ctx.strokeStyle='#90a4ae';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cl.x,104);ctx.lineTo(cl.x,cl.y);ctx.stroke();ctx.fillStyle='#b0bec5';K.rr(ctx,cl.x-22,cl.y-6,44,24,6);ctx.fill();
  ctx.strokeStyle='#cfd8dc';ctx.lineWidth=7;ctx.lineCap='round';const o=cl.open*22;[-1,1].forEach(d=>{ctx.beginPath();ctx.moveTo(cl.x+d*12,cl.y+16);ctx.lineTo(cl.x+d*(16+o),cl.y+40);ctx.lineTo(cl.x+d*(6+o*0.4),cl.y+60);ctx.stroke();});
  if(held){ctx.font='58px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(held.e,cl.x,cl.y+64);}if(dropT){ctx.font='58px sans-serif';ctx.fillText(dropT.e,dropT.x,dropT.y);}
  ctx.fillStyle='#4a148c';K.rr(ctx,30,770,540,76,18);ctx.fill();ctx.fillStyle=phase==='move'?'#ff1744':'#9e9e9e';ctx.beginPath();ctx.arc(480,808,30,0,7);ctx.fill();K.text(ctx,'¡YA!',480,808,18,'#fff');K.text(ctx,'Intentos: '+tries,60,795,22,'#fff','left');K.text(ctx,'Premios: '+(won.join('')||'—'),60,826,20,'#ffeb3b','left');
  if(phase==='move')K.text(ctx,'← arrastra la garra · toca ¡YA! →',300,140,18,'#4a148c','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🧸',title:'Máquina de Gancho',text:'Coloca la garra encima de un peluche y pulsa ¡YA! para bajarla. Si lo agarra bien y no se le escapa por el camino, lo deja en la caja de premios. Tienes 8 intentos. Gratis, sin monedas de verdad.',onPlay:reset,hint:'Arrastra o ← → · Espacio / botón ¡YA!'});
window.__g={get state(){return state;},get phase(){return phase;},go,get won(){return won;},get cl(){return cl;},get toys(){return toys;}};
})();
