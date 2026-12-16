// Pez Globo — mantén pulsado para hincharte y subir; suelta para bajar entre corales y medusas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,f,obs,score,hold,sp,dist;
function reset(){f={y:430,v:0,s:1};obs=[];score=0;hold=false;sp=0;dist=0;state='play';}
cv.addEventListener('pointerdown',e=>{e.preventDefault();hold=true;});window.addEventListener('pointerup',()=>hold=false);window.addEventListener('keydown',e=>{if(e.code==='Space'){hold=true;e.preventDefault();}});window.addEventListener('keyup',e=>{if(e.code==='Space')hold=false;});
function update(dt){f.s+=((hold?1.8:1)-f.s)*dt*6;f.v+=(hold?-420:300)*dt;f.v*=1-1.5*dt;f.y+=f.v*dt;f.y=K.clamp(f.y,60,780);const spd=200+dist/40;dist+=spd*dt;score=Math.floor(dist/100);
  sp-=dt;if(sp<=0){sp=Math.max(.7,1.4-score*.01);const k=Math.random();obs.push(k<.5?{x:650,y:K.ri(120,300),r:34,k:'m'}:{x:650,y:K.ri(560,760),r:44,k:'c'});if(Math.random()<.4)obs.push({x:720,y:K.ri(250,600),r:14,k:'s'});}
  obs.forEach(o=>{o.x-=spd*dt;if(o.k==='m')o.y+=Math.sin(t*2+o.x/50)*40*dt;});
  obs=obs.filter(o=>{const R=24*f.s;if(Math.hypot(o.x-140,o.y-f.y)<o.r+R-8){if(o.k==='s'){dist+=300;K.sfx('coin');return false;}over();}return o.x>-60;});}
function over(){if(state!=='play')return;state='over';K.sfx('lose');const r=K.best('pez-globo',score);setTimeout(()=>K.menu({big:'🐡',title:score+' metros',text:'Hinchado subes pero ocupas más: cuidado con las medusas de arriba y los corales de abajo. Las estrellas dan 3 metros. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Nadar otra vez',onPlay:reset}),500);}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#90e0ef');g.addColorStop(1,'#0077b6');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);ctx.fillStyle='#f4d58d';ctx.fillRect(0,800,600,60);if(!f)return;
  obs.forEach(o=>{if(o.k==='m'){ctx.fillStyle='rgba(255,175,204,.9)';ctx.beginPath();ctx.arc(o.x,o.y,o.r,Math.PI,0);ctx.fill();ctx.strokeStyle='#ffafcc';ctx.lineWidth=4;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(o.x+i*12,o.y);ctx.quadraticCurveTo(o.x+i*12+Math.sin(t*5+i)*8,o.y+25,o.x+i*12,o.y+48);ctx.stroke();}}else if(o.k==='c'){ctx.fillStyle='#ff6b6b';for(let i=0;i<5;i++){K.rr(ctx,o.x-30+i*14,o.y-o.r+Math.abs(i-2)*14,12,200,6);ctx.fill();}}else K.text(ctx,'⭐',o.x,o.y,28,'#000');});
  const R=24*f.s;ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(140,f.y,R,0,7);ctx.fill();if(f.s>1.3){ctx.fillStyle='#e9a03b';for(let i=0;i<12;i++){const a=i*.52;ctx.beginPath();ctx.moveTo(140+Math.cos(a)*R,f.y+Math.sin(a)*R);ctx.lineTo(140+Math.cos(a)*(R+9),f.y+Math.sin(a)*(R+9));ctx.lineTo(140+Math.cos(a+.15)*R,f.y+Math.sin(a+.15)*R);ctx.fill();}}ctx.fillStyle='#f77f00';ctx.beginPath();ctx.moveTo(140-R,f.y);ctx.lineTo(140-R-18,f.y-14);ctx.lineTo(140-R-18,f.y+14);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(140+R*.4,f.y-R*.25,7,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(142+R*.4,f.y-R*.25,3,0,7);ctx.fill();
  K.text(ctx,score+' m',300,50,34,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));draw();});
K.menu({big:'🐡',title:'Pez Globo',text:'Mantén pulsado para que el pez globo se hinche y suba; suelta para que se deshinche y baje. Esquiva las medusas y los corales y recoge estrellas. Ojo: hinchado ocupa más sitio.',onPlay:reset,hint:'Mantén pulsado'});
window.__g={get state(){return state;},get score(){return score;}};
})();
