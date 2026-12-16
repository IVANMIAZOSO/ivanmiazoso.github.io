// Regata de Remo — rema al ritmo justo para ganar la regata. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const GOAL=2000;let boats,state='menu',t=0,phase,cnt,beat,lastStroke,perfect,msg='',msgT=0,cam=0,race;
function reset(){boats=[0,1,2,3].map(i=>({x:0,v:0,me:i===0,y:150+i*95,col:['#ff7a59','#118ab2','#06d6a0','#9b5de5'][i],skill:K.rnd(0.82,0.95)+i*0.01,oar:0}));cnt=3;phase='count';beat=0;lastStroke=-9;perfect=0;state='play';race=0;}
function stroke(){if(state!=='play'||!K.playing||phase!=='race')return;const me=boats[0];const dt=race-lastStroke;lastStroke=race;let q;if(dt<0.45){q=0.25;msg='¡Muy rápido!';}else if(dt<0.75){q=1;msg='¡Perfecto!';perfect++;}else if(dt<1.1){q=0.7;msg='Bien';}else{q=0.5;msg='Más ritmo';}msgT=0.5;me.v+=95*q;me.oar=1;K.tone(q===1?620:420,0.06,'triangle',0.1);K.noise(0.12,0.05,600,null,'lowpass');}
cv.addEventListener('pointerdown',e=>{e.preventDefault();stroke();});K.on('Space',stroke);K.on('ArrowUp',stroke);
function update(dt){if(msgT>0)msgT-=dt;if(phase==='count'){cnt-=dt;if(Math.ceil(cnt)!==Math.ceil(cnt+dt))K.tone(cnt<=0?880:440,0.15,'square',0.1);if(cnt<=0){phase='race';}return;}if(phase!=='race')return;race+=dt;
  boats.forEach((b,i)=>{if(!b.me){b.tm=(b.tm||0)-dt;if(b.tm<=0){b.tm=K.rnd(0.58,0.72);b.v+=95*b.skill*(0.95+Math.random()*0.1);b.oar=1;}}b.v*=1-1.1*dt;b.x+=b.v*dt;b.oar=Math.max(0,b.oar-dt*2.5);if(b.x>=GOAL&&!b.fin){b.fin=race;}});
  cam+=(boats[0].x-200-cam)*Math.min(1,dt*3);
  if(boats[0].fin){phase='end';const pos=1+boats.filter(b=>!b.me&&b.fin&&b.fin<boats[0].fin).length;K.sfx(pos===1?'win':'lose');const rb=K.best('remo',Math.round(boats[0].fin*10),true);setTimeout(()=>{state='over';K.menu({big:'🚣',title:pos+'º puesto',text:'Tiempo: '+boats[0].fin.toFixed(1)+' s · paladas perfectas: '+perfect+'. '+(rb.record?'¡Tu mejor tiempo!':'Mejor tiempo: '+(rb.best/10).toFixed(1)+' s'),btn:'↻ Otra regata',onPlay:reset});},1200);}
  else if(boats.filter(b=>b.fin).length===3&&race>boats.find(b=>b.fin).fin+12){phase='end';state='over';K.menu({big:'🚣',title:'Último puesto',text:'¡Rema con ritmo: una palada cada medio segundo largo!',btn:'↻ Otra regata',onPlay:reset});}}
function draw(){K.base();ctx.fillStyle='#caf0f8';ctx.fillRect(0,0,960,100);ctx.fillStyle='#90be6d';ctx.fillRect(0,80,960,30);ctx.fillStyle='#48cae4';ctx.fillRect(0,110,960,430);
  for(let i=0;i<30;i++){const x=((i*90-cam*0.6)%1080+1080)%1080-60;ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,130+(i*53)%400);ctx.quadraticCurveTo(x+15,124+(i*53)%400,x+30,130+(i*53)%400);ctx.stroke();}
  if(!boats)return;for(let i=0;i<5;i++){ctx.strokeStyle='#ffd166';ctx.setLineDash([12,10]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,105+i*95);ctx.lineTo(960,105+i*95);ctx.stroke();}ctx.setLineDash([]);
  const gx=GOAL-cam+40;if(gx<1000){ctx.fillStyle='#fff';for(let k=0;k<16;k++){ctx.fillStyle=k%2?'#fff':'#3d3d3d';ctx.fillRect(gx,110+k*27,14,27);}}
  for(let m=250;m<GOAL;m+=250){const x=m-cam+40;if(x>-20&&x<980){K.text(ctx,m+' m',x,95,14,'#386641');}}
  boats.forEach(b=>{const x=b.x-cam+40,y=b.y;ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(x+4,y+8,70,10,0,0,7);ctx.fill();ctx.fillStyle=b.col;ctx.beginPath();ctx.moveTo(x-70,y);ctx.quadraticCurveTo(x,y+16,x+75,y);ctx.quadraticCurveTo(x,y-6,x-70,y);ctx.fill();
    for(let k=0;k<2;k++){const ox=x-25+k*40;const a=-0.9+b.oar*1.6;ctx.strokeStyle='#6d4c41';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ox,y-4);ctx.lineTo(ox+Math.cos(a)*-40,y+30);ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(ox,y-14,7,0,7);ctx.fill();ctx.fillStyle=b.col;ctx.fillRect(ox-5,y-8,10,8);}
    if(b.oar>0.6){ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(x-60,y+30,8,0,7);ctx.arc(x-20,y+30,8,0,7);ctx.fill();}if(b.me)K.text(ctx,'TÚ',x,y-34,16,'#3d3d3d');});
  K.text(ctx,Math.min(GOAL,Math.floor(boats[0].x))+' / '+GOAL+' m',120,40,24,'#3d3d3d');K.text(ctx,race.toFixed(1)+' s',840,40,24,'#3d3d3d');
  const ph=race-lastStroke;ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,330,24,300,22,11);ctx.fill();ctx.fillStyle='#06d6a0';ctx.fillRect(330+300*0.45/1.2,24,300*0.3/1.2,22);ctx.fillStyle='#3d3d3d';ctx.fillRect(330+Math.min(1,ph/1.2)*296,20,5,30);
  if(phase==='count')K.text(ctx,cnt>0?Math.ceil(cnt)+'':'¡YA!',480,300,90,'#fff');if(msgT>0)K.text(ctx,msg,480,520,24,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🚣',title:'Regata de Remo',text:'Toca para dar una palada. El secreto es el ritmo: cuando la marca de arriba pase por la zona verde, ¡rema! Si te aceleras, la palada vale menos. Gana la regata de 2000 m.',onPlay:reset,hint:'Toca la pantalla · Espacio o ↑'});
window.__g={get state(){return state;},get boats(){return boats;},get phase(){return phase;},stroke};
})();
