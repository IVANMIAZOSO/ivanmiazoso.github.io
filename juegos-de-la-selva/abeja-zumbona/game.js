// Abeja Zumbona — toca para aletear entre los tallos y recoger polen. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,b,stems,score,sp,pol;
function reset(){b={y:400,v:0};stems=[];pol=[];score=0;sp=0;state='play';}
function flap(){if(state!=='play'||!K.playing)return;b.v=-330;K.tone(500,.04,'triangle',.06);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();flap();});K.on('Space',flap);K.on('ArrowUp',flap);
function update(dt){b.v+=900*dt;b.y+=b.v*dt;sp-=dt;const spd=170+score*3;if(sp<=0){sp=1.7;const gap=K.ri(240,560),g=Math.max(190,260-score*3);stems.push({x:640,gap,g,p:0});pol.push({x:640+110,y:K.ri(180,700)});}
  stems.forEach(s=>s.x-=spd*dt);pol.forEach(p=>p.x-=spd*dt);stems=stems.filter(s=>s.x>-80);
  stems.forEach(s=>{if(!s.p&&s.x<150){s.p=1;score++;K.tone(700,.05,'sine',.06);}if(Math.abs(s.x-150)<48&&(b.y<s.gap-s.g/2+20||b.y>s.gap+s.g/2-20))over();});
  pol=pol.filter(p=>{if(Math.hypot(p.x-150,p.y-b.y)<36){score+=3;K.sfx('coin');K.burst(p.x,p.y,10,['#ffd23f'],140,.4,4);return false;}return p.x>-30;});if(b.y>800||b.y<20)over();}
function over(){if(state!=='play')return;state='over';K.sfx('lose');const r=K.best('abeja-zumbona',score);setTimeout(()=>K.menu({big:'🐝',title:score+' puntos',text:'Cada tallo superado da 1 punto y cada bola de polen 3. Toques cortos y seguidos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Volar otra vez',onPlay:reset}),500);}
function draw(){K.base();ctx.fillStyle='#caf0f8';ctx.fillRect(0,0,600,860);ctx.fillStyle='#95d5b2';ctx.fillRect(0,800,600,60);if(!b)return;
  stems.forEach(s=>{ctx.fillStyle='#52b788';K.rr(ctx,s.x-30,-20,60,s.gap-s.g/2+20,28);ctx.fill();K.rr(ctx,s.x-30,s.gap+s.g/2,60,900,28);ctx.fill();ctx.fillStyle='#ff5d8f';[s.gap-s.g/2,s.gap+s.g/2].forEach(y=>{for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(s.x+Math.cos(i)*26,y+Math.sin(i)*14,16,0,7);ctx.fill();}ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(s.x,y,14,0,7);ctx.fill();ctx.fillStyle='#ff5d8f';});});
  pol.forEach(p=>{ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(p.x,p.y+Math.sin(t*5)*4,13,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(p.x-4,p.y-4,4,0,7);ctx.fill();});
  ctx.save();ctx.translate(150,b.y);ctx.rotate(K.clamp(b.v/900,-.5,.6));ctx.fillStyle='rgba(255,255,255,.75)';const w=Math.sin(t*40)*8;ctx.beginPath();ctx.ellipse(-6,-22,14,9+w/3,-.4,0,7);ctx.ellipse(8,-22,14,9-w/3,.4,0,7);ctx.fill();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(0,0,30,22,0,0,7);ctx.fill();ctx.fillStyle='#2b2d42';ctx.fillRect(-12,-21,8,42);ctx.fillRect(4,-21,8,42);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(20,-5,7,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(22,-5,3,0,7);ctx.fill();ctx.restore();
  K.text(ctx,score+'',300,70,56,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'🐝',title:'Abeja Zumbona',text:'Toca (o pulsa espacio) para que la abeja aletee y suba. Pasa entre los tallos de flores sin tocarlos y recoge las bolas de polen, que valen 3 puntos.',onPlay:reset,hint:'Toca para aletear'});
window.__g={get state(){return state;},get score(){return score;},flap};
})();
