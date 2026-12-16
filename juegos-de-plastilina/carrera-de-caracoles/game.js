// Carrera de Caracoles — alterna izquierda y derecha para que tu caracol de plastilina gane. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COL=['#ff5d8f','#4cc9f0','#ffd23f','#7bd389'];
let state='menu',t=0,sn,last,time,place,wins=0,round=0;
function reset(){round++;sn=COL.map((c,i)=>({y:780,c,me:i===0,sp:0,v:K.rnd(34,44)+round*3}));last=null;time=0;place=0;state='play';}
function push(side){if(state!=='play'||!K.playing)return;if(side===last){sn[0].y+=4;K.tone(150,.05,'sine',.05);return;}last=side;sn[0].y-=13;K.tone(side?520:440,.04,'triangle',.08);}
K.on('ArrowLeft',()=>push(0));K.on('ArrowRight',()=>push(1));K.on('KeyA',()=>push(0));K.on('KeyD',()=>push(1));
cv.addEventListener('pointerdown',e=>{e.preventDefault();push(K.pos(e).x<300?0:1);});
function update(dt){time+=dt;sn.forEach((s,i)=>{if(!s.me)s.y-=s.v*dt*(0.85+0.3*Math.sin(t*2+i));});const fin=sn.find(s=>s.y<=150);if(fin){state='over';const win=fin.me;if(win){wins++;K.sfx('win');}else K.sfx('lose');const r=K.best('carrera-de-caracoles',wins);setTimeout(()=>K.menu({big:'🐌',title:win?'¡Ganas!':'Te han ganado',text:'Victorias seguidas: '+(win?wins:0)+'. Toca izquierda y derecha alternando; si repites lado, tu caracol resbala hacia atrás. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:win?'→ Siguiente carrera':'↻ Revancha',onPlay:()=>{if(!win){wins=0;round=0;}reset();}}),600);}}
function draw(){K.base();ctx.fillStyle='#fff3b0';ctx.fillRect(0,0,600,860);if(!sn)return;sn.forEach((s,i)=>{const x=90+i*140;ctx.fillStyle='rgba(0,0,0,.06)';K.rr(ctx,x-50,130,100,680,40);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(x-3,s.y+20,6,780-s.y);
   ctx.fillStyle='#f4a261';K.rr(ctx,x-22,s.y-10,44,50,22);ctx.fill();ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(x,s.y,28,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=4;ctx.beginPath();for(let a=0;a<12;a+=.3){const r=a*2.2;ctx.lineTo(x+Math.cos(a)*r,s.y+Math.sin(a)*r);}ctx.stroke();ctx.strokeStyle='#e76f51';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,s.y-30);ctx.lineTo(x-12,s.y-50);ctx.moveTo(x+8,s.y-30);ctx.lineTo(x+12,s.y-50);ctx.stroke();ctx.fillStyle='#222';ctx.beginPath();ctx.arc(x-12,s.y-52,4,0,7);ctx.arc(x+12,s.y-52,4,0,7);ctx.fill();if(s.me)K.text(ctx,'TÚ',x,s.y+60,18,'#3a2e39');});
  ctx.fillStyle='#3a2e39';for(let i=0;i<20;i++)if(i%2)ctx.fillRect(i*30,140,30,10);else ctx.fillRect(i*30,150,30,10);
  K.text(ctx,'Carrera '+round+' · victorias '+wins,300,60,26,'#3a2e39');ctx.fillStyle='rgba(58,46,57,.08)';ctx.fillRect(0,820,300,40);ctx.fillRect(300,820,300,40);K.text(ctx,'◀ IZQ',150,840,20,'#3a2e39');K.text(ctx,'DER ▶',450,840,20,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🐌',title:'Carrera de Caracoles',text:'Tu caracol es el rosa. Toca la mitad izquierda y la derecha de la pantalla alternando (o las flechas ← →) para que avance. ¡Si repites el mismo lado, resbala! Cada carrera ganada, los rivales van más rápido.',onPlay:reset,hint:'Alterna izquierda y derecha'});
window.__g={get state(){return state;},get sn(){return sn;},push};
})();
