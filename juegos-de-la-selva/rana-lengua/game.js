// Rana Lengua — toca una mosca para que la rana la atrape con su lengua elástica. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const FX=300,FY=720;
let state='menu',t=0,flies,score,time,tongue,sp;
function reset(){flies=[];score=0;time=40;tongue=null;sp=0;state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||tongue||!K.playing)return;const p=K.pos(e);const a=Math.atan2(p.y-FY,p.x-FX);tongue={a,len:0,out:1,max:Math.min(620,Math.hypot(p.x-FX,p.y-FY)+30),got:null};K.tone(250,.06,'sine',.08);});
function update(dt){time-=dt;sp-=dt;if(sp<=0){sp=K.rnd(.35,.8);const k=Math.random();flies.push({x:Math.random()<.5?-20:620,y:K.ri(120,560),vx:0,ph:K.rnd(0,6),k:k<.15?'bee':k>.9?'gold':'fly'});flies[flies.length-1].vx=(flies[flies.length-1].x<0?1:-1)*K.rnd(80,170);}
  flies.forEach(f=>{f.x+=f.vx*dt;f.y+=Math.sin(t*4+f.ph)*60*dt;});flies=flies.filter(f=>f.x>-40&&f.x<640&&!f.dead);
  if(tongue){const T=tongue;T.len+=(T.out?1400:-1400)*dt;const tx=FX+Math.cos(T.a)*T.len,ty=FY+Math.sin(T.a)*T.len;if(T.out&&!T.got){for(const f of flies)if(Math.hypot(f.x-tx,f.y-ty)<26){T.got=f;T.out=0;break;}}if(T.len>=T.max)T.out=0;if(T.got){T.got.x=tx;T.got.y=ty;}if(T.len<=0){if(T.got){T.got.dead=1;if(T.got.k==='bee'){time-=5;K.sfx('bad');}else{score+=T.got.k==='gold'?5:1;K.sfx('coin');K.burst(FX,FY-30,10,['#7bd389','#ffd23f'],150,.4,4);}}tongue=null;}}
  if(time<=0){state='over';K.sfx('win');const r=K.best('rana-lengua',score);setTimeout(()=>K.menu({big:'🐸',title:score+' moscas',text:'Las moscas doradas valen 5; las abejas pican y te quitan 5 segundos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#a2d2ff';ctx.fillRect(0,0,600,860);ctx.fillStyle='#48cae4';ctx.fillRect(0,700,600,160);ctx.fillStyle='#52b788';ctx.beginPath();ctx.ellipse(FX,FY+50,130,38,0,0,7);ctx.fill();if(!flies)return;
  flies.forEach(f=>{ctx.fillStyle='rgba(255,255,255,.7)';const w=Math.abs(Math.sin(t*30))*8+3;ctx.beginPath();ctx.ellipse(f.x-6,f.y-10,6,w,-.4,0,7);ctx.ellipse(f.x+6,f.y-10,6,w,.4,0,7);ctx.fill();ctx.fillStyle=f.k==='bee'?'#ffd23f':f.k==='gold'?'#ffb703':'#3a2e39';ctx.beginPath();ctx.ellipse(f.x,f.y,13,10,0,0,7);ctx.fill();if(f.k==='bee'){ctx.fillStyle='#222';ctx.fillRect(f.x-3,f.y-10,5,20);}});
  if(tongue){const tx=FX+Math.cos(tongue.a)*tongue.len,ty=FY+Math.sin(tongue.a)*tongue.len;ctx.strokeStyle='#ff5d8f';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(FX,FY-20);ctx.lineTo(tx,ty);ctx.stroke();ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.arc(tx,ty,12,0,7);ctx.fill();}
  ctx.fillStyle='#7bd389';ctx.beginPath();ctx.ellipse(FX,FY,80,56,0,0,7);ctx.fill();[-34,34].forEach(o=>{ctx.fillStyle='#7bd389';ctx.beginPath();ctx.arc(FX+o,FY-46,24,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(FX+o,FY-48,15,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(FX+o,FY-48,7,0,7);ctx.fill();});ctx.strokeStyle='#2d6a4f';ctx.lineWidth=4;ctx.beginPath();ctx.arc(FX,FY-5,40,.2,Math.PI-.2);ctx.stroke();
  K.text(ctx,'🪰 '+score+' · ⏱ '+Math.ceil(time),300,50,30,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐸',title:'Rana Lengua',text:'Toca una mosca y la rana lanzará su lengua en esa dirección para atraparla. Apunta un poco por delante: ¡las moscas se mueven! Las doradas valen 5 y las abejas te quitan 5 segundos.',onPlay:reset,hint:'Toca las moscas'});
window.__g={get state(){return state;},get score(){return score;}};
})();
