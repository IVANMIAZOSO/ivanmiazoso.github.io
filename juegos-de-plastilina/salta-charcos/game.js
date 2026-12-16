// Salta Charcos — con las botas de agua, salta de nenúfar en nenúfar para cruzar el estanque. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const ROWS=8,RH=90;
let state='menu',t=0,lanes,row,px,jump,score,cross;
function reset(){lanes=[];for(let i=0;i<ROWS;i++)lanes.push(mkLane(i));row=-1;px=300;jump=0;score=0;cross=0;state='play';}
function mkLane(i){const d=i%2?1:-1,sp=K.rnd(50,90)+cross*12,n=K.ri(2,3),pads=[];for(let k=0;k<n;k++)pads.push(k*(700/n)+K.rnd(0,60));return{d,sp,pads,w:K.ri(90,130)-Math.min(30,cross*5)};}
const yOf=r=>760-(r+1)*RH;
function hop(){if(state!=='play'||!K.playing||jump>0)return;jump=1;K.tone(520,.05,'triangle',.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();hop();});K.on('Space',hop);K.on('ArrowUp',hop);
function update(dt){lanes.forEach(l=>{l.pads=l.pads.map(x=>{x+=l.d*l.sp*dt;if(x>700)x-=760;if(x<-100)x+=760;return x;});});
  if(jump>0){jump-=dt*4;if(jump<=0){jump=0;row++;if(row>=ROWS){score+=10;cross++;K.sfx('win');lanes=lanes.map((l,i)=>mkLane(i));row=-1;px=300;return;}const l=lanes[row];const on=l.pads.find(x=>Math.abs(x-px)<l.w/2);if(!on){over();return;}score++;K.sfx('coin');}}
  if(row>=0&&jump===0){const l=lanes[row];px+=l.d*l.sp*dt;if(px<20||px>580||!l.pads.some(x=>Math.abs(x-px)<l.w/2+6))over();}}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.burst(px,yOf(row),20,['#4cc9f0','#fff'],200,.6,5);const r=K.best('salta-charcos',score);setTimeout(()=>K.menu({big:'🥾',title:score+' puntos',text:'Cada nenúfar da 1 punto y cruzar el estanque 10. Salta cuando el nenúfar de arriba pase justo por encima de ti. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(){K.base();ctx.fillStyle='#48cae4';ctx.fillRect(0,0,600,860);ctx.fillStyle='#95d5b2';ctx.fillRect(0,760,600,100);ctx.fillRect(0,0,600,760-ROWS*RH);if(!lanes)return;
  lanes.forEach((l,i)=>{const y=yOf(i);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(0,y-RH/2+4,600,2);l.pads.forEach(x=>{ctx.fillStyle='#52b788';ctx.beginPath();ctx.ellipse(x,y,l.w/2,30,0,.3,Math.PI*2-.1);ctx.lineTo(x,y);ctx.fill();ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(x-l.w/6,y-8,l.w/8,6,0,0,7);ctx.fill();});});
  const y=row<0?800:yOf(row),yy=jump>0?y-(1-jump)*RH-Math.sin((1-jump)*Math.PI)*40:y;ctx.fillStyle='#ffd23f';K.rr(ctx,px-18,yy-40,36,40,14);ctx.fill();ctx.fillStyle='#ef233c';K.rr(ctx,px-20,yy-6,18,16,6);ctx.fill();K.rr(ctx,px+2,yy-6,18,16,6);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(px,yy-54,16,0,7);ctx.fill();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(px,yy-60,18,Math.PI,0);ctx.fill();
  K.text(ctx,score+' pts · estanque '+(cross+1),300,30,24,'#1b4332');K.text(ctx,'Toca para saltar al nenúfar de arriba',300,830,18,'#1b4332');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🥾',title:'Salta Charcos',text:'Cruza el estanque saltando de nenúfar en nenúfar. Toca (o pulsa espacio) para saltar a la fila de arriba: hazlo cuando un nenúfar pase justo encima. Los nenúfares te arrastran: ¡no te salgas por los lados!',onPlay:reset,hint:'Toca para saltar'});
window.__g={get state(){return state;},get row(){return row;},hop};
})();
