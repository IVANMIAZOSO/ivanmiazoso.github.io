// Parejas de Calcetines — saca de la cesta los calcetines iguales de dos en dos antes de que se desborde. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COL=['#ff5d8f','#4cc9f0','#ffd23f','#7bd389','#b388eb','#f77f00'],PAT=['','r','p'];
let state='menu',t=0,socks,sel,score,sp,kinds;
function reset(){socks=[];sel=null;score=0;sp=0;kinds=4;for(let i=0;i<6;i++)drop();state='play';}
function drop(){socks.push({x:K.ri(70,530),y:-40,ty:0,c:K.ri(0,Math.min(5,kinds-1)),p:K.ri(0,Math.min(2,Math.floor(kinds/3))),r:K.rnd(-.6,.6)});layout();}
function layout(){socks.forEach((s,i)=>{const col=i%6,row=Math.floor(i/6);s.ty=740-row*90;s.tx=70+col*92;});}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const s=socks.find(s=>Math.hypot(s.x-p.x,s.y-p.y)<42);if(!s)return;if(!sel){sel=s;K.sfx('click');}else if(sel===s){sel=null;}else if(sel.c===s.c&&sel.p===s.p){socks=socks.filter(o=>o!==s&&o!==sel);sel=null;score++;K.sfx('coin');K.burst(p.x,p.y,12,[COL[s.c]],160,.5,5);if(score%6===0)kinds=Math.min(9,kinds+1);layout();}else{sel=s;K.sfx('bad');}});
function update(dt){sp-=dt;if(sp<=0){sp=Math.max(.5,1.3-score*.02);drop();}socks.forEach(s=>{s.x+=(s.tx-s.x)*Math.min(1,dt*6);s.y+=(s.ty-s.y)*Math.min(1,dt*6);});if(socks.length>36){state='over';K.sfx('lose');const r=K.best('parejas-de-calcetines',score);setTimeout(()=>K.menu({big:'🧦',title:score+' parejas',text:'La cesta se ha desbordado. Fíjate en el color y también en el dibujo: rayas, lunares o liso. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra colada',onPlay:reset}),400);}}
function sock(s,hl){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.r);ctx.fillStyle=COL[s.c];K.rr(ctx,-14,-36,28,50,8);ctx.fill();K.rr(ctx,-14,0,42,24,12);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';if(s.p===1)for(let i=0;i<3;i++)ctx.fillRect(-14,-30+i*12,28,5);if(s.p===2)for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-6+(i%2)*12,-26+Math.floor(i/2)*16,4,0,7);ctx.fill();}ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(-14,-36,28,8);if(hl){ctx.strokeStyle='#3a2e39';ctx.lineWidth=4;ctx.strokeRect(-20,-42,54,72);}ctx.restore();}
function draw(){K.base();ctx.fillStyle='#e0fbfc';ctx.fillRect(0,0,600,860);ctx.fillStyle='#d4a373';K.rr(ctx,20,250,560,560,40);ctx.fill();ctx.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<12;i++)ctx.fillRect(20,270+i*46,560,4);if(!socks)return;ctx.fillStyle='rgba(239,35,60,.25)';ctx.fillRect(20,250,560,6);
  socks.forEach(s=>sock(s,s===sel));K.text(ctx,'🧦 '+score+' parejas',300,60,32,'#3a2e39');K.text(ctx,'En la cesta: '+socks.length+'/36',300,110,20,socks.length>28?'#ef233c':'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🧦',title:'Parejas de Calcetines',text:'Siguen cayendo calcetines en la cesta de la colada. Toca dos calcetines iguales (mismo color y mismo dibujo) para emparejarlos y sacarlos. Si la cesta llega a 36, se desborda.',onPlay:reset,hint:'Toca dos iguales'});
window.__g={get state(){return state;},get score(){return score;},get socks(){return socks;}};
})();
