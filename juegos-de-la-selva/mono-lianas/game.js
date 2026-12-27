// Mono Lianas — suéltate de la liana en el momento justo para agarrar la siguiente. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,vines,cur,m,cam,score;
function mk(x){return{x,y:120,L:K.ri(200,300),a:K.rnd(-.6,.6),av:0};}
function reset(){vines=[mk(150)];for(let i=1;i<6;i++)vines.push(mk(vines[i-1].x+K.ri(200,280)));cur=0;vines[0].a=-.8;m=null;cam=0;score=0;state='play';}
function rel(){if(state!=='play'||!K.playing||m)return;const v=vines[cur];const px=v.x+Math.sin(v.a)*v.L,py=v.y+Math.cos(v.a)*v.L;const sp=v.av*v.L;m={x:px,y:py,vx:Math.cos(v.a)*sp,vy:-Math.sin(v.a)*sp};K.tone(500,.05,'triangle',.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();rel();});K.on('Space',rel);
function update(dt){vines.forEach(v=>{v.av+=-9.8/(v.L/100)*Math.sin(v.a)*dt*0.9;v.a+=v.av*dt;});const v=vines[cur];if(!m){if(Math.abs(v.a)<1.1)v.av+=Math.sign(v.av||1)*0.25*dt;}
  else{m.vy+=700*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;for(let i=cur+1;i<vines.length;i++){const w=vines[i];const px=w.x+Math.sin(w.a)*w.L,py=w.y+Math.cos(w.a)*w.L;const d=Math.hypot(px-m.x,py-m.y);if(d<55||(Math.abs(m.x-w.x)<40&&m.y>w.y&&m.y<w.y+w.L)){const ll=Math.max(80,Math.hypot(m.x-w.x,m.y-w.y));w.L=ll;w.a=Math.atan2(m.x-w.x,m.y-w.y);w.av=(m.vx*Math.cos(w.a)-m.vy*Math.sin(w.a))/ll;score+=i-cur;cur=i;m=null;K.sfx('coin');while(vines.length<cur+5)vines.push(mk(vines[vines.length-1].x+K.ri(210,290+Math.min(60,score*3))));break;}}
   if(m&&m.y>900){over();}}
  const tx=(m?m.x:vines[cur].x)-200;cam+=(tx-cam)*Math.min(1,dt*3);}
function over(){state='over';K.sfx('lose');const r=K.best('mono-lianas',score);setTimeout(()=>K.menu({big:'🐒',title:score+' lianas',text:'Suéltate cuando la liana va hacia delante y hacia arriba: así sales disparado más lejos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function monkey(x,y){ctx.fillStyle='#9c6644';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.ellipse(x,y+4,14,11,0,0,7);ctx.fill();ctx.fillStyle='#9c6644';ctx.beginPath();ctx.arc(x-22,y-4,8,0,7);ctx.arc(x+22,y-4,8,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(x-6,y,3,0,7);ctx.arc(x+6,y,3,0,7);ctx.fill();}
function draw(){K.base();ctx.fillStyle='#b7e4c7';ctx.fillRect(0,0,600,860);ctx.fillStyle='#2d6a4f';ctx.fillRect(0,0,600,120);for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(((i*90-cam*.5)%700+700)%700-50,120,50,0,Math.PI);ctx.fill();}ctx.fillStyle='#74c69d';ctx.fillRect(0,820,600,40);if(!vines)return;
  ctx.save();ctx.translate(-cam,0);vines.forEach((v,i)=>{const px=v.x+Math.sin(v.a)*v.L,py=v.y+Math.cos(v.a)*v.L;ctx.strokeStyle='#40916c';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(v.x,v.y);ctx.quadraticCurveTo((v.x+px)/2+8,(v.y+py)/2,px,py);ctx.stroke();ctx.fillStyle='#52b788';ctx.beginPath();ctx.ellipse(px,py,10,6,0,0,7);ctx.fill();if(i===cur&&!m)monkey(px,py+20);});if(m)monkey(m.x,m.y);ctx.restore();
  K.text(ctx,score+' lianas',300,170,32,'#1b4332');K.text(ctx,'Toca para soltarte',300,800,20,'#1b4332');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));draw();});
K.menu({big:'🐒',title:'Mono Lianas',text:'El mono se balancea en la liana. Toca para soltarse y vuela hasta la siguiente: se agarra solo si pasa cerca. Suéltate cuando la liana va hacia delante y hacia arriba. Si cae al suelo, se acaba.',onPlay:reset,hint:'Toca para soltarte'});
window.__g={get state(){return state;},get score(){return score;},rel};
})();
