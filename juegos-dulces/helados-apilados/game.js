// Helados Apilados — recoge bolas de helado en el cucurucho y haz la torre más alta sin que se caiga. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const FL=['#ffafcc','#fff3b0','#b9fbc0','#a0c4ff','#c68b59','#ffd6a5'];
let state='menu',t=0,cx,tx,stack,falling,score,miss,sp;
function reset(){cx=300;tx=300;stack=[];falling=[];score=0;miss=0;sp=0;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
const topY=()=>700-stack.length*34;
function update(dt){if(K.down('ArrowLeft','KeyA'))tx=cx-50;if(K.down('ArrowRight','KeyD'))tx=cx+50;tx=K.clamp(tx,60,540);const old=cx;cx+=(tx-cx)*Math.min(1,dt*9);const vel=(cx-old)/dt;
  stack.forEach((s,i)=>{s.off+=(-vel*0.0006*(i+1)-s.off*0.8)*dt*6;});const lean=stack.reduce((a,s)=>a+s.off,0);if(Math.abs(lean)>60+stack.length*2&&stack.length>3){K.sfx('lose');const lost=stack.splice(Math.floor(stack.length/2));lost.forEach(s=>falling.push({x:cx+s.off,y:topY(),v:0,c:s.c,lost:1}));miss++;K.shake(8,.3);if(miss>=3)over();}
  sp-=dt;if(sp<=0){sp=Math.max(.6,1.4-score*.03);falling.push({x:K.ri(60,540),y:-30,v:160+score*4,c:FL[K.ri(0,FL.length-1)]});}
  falling.forEach(f=>{f.v+=f.lost?600*dt:0;f.y+=f.v*dt;});falling=falling.filter(f=>{if(!f.lost&&f.y>topY()-30&&f.y<topY()+10&&Math.abs(f.x-(cx+(stack.length?stack[stack.length-1].off:0)))<40){stack.push({c:f.c,off:(f.x-cx)*0.3});score++;K.tone(400+stack.length*30,.06,'triangle',.1);return false;}if(!f.lost&&f.y>880){miss++;K.sfx('bad');if(miss>=3)over();return false;}return f.y<900;});}
function over(){if(state!=='play')return;state='over';const r=K.best('helados-apilados',score);setTimeout(()=>K.menu({big:'🍦',title:score+' bolas',text:'Tres bolas perdidas y se acabó. Muévete con suavidad: si das tirones, la torre se inclina y se cae. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otro cucurucho',onPlay:reset}),500);}
function scoop(x,y,c){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.arc(x+2,y+4,30,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,30,0,7);ctx.fill();for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(x-25+i*10,y+22,7,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(x-10,y-12,8,0,7);ctx.fill();}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#bde0fe';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#ffc8dd';ctx.fillRect(-20,800,640,100);if(!stack)return;
  falling.forEach(f=>scoop(f.x,f.y,f.c));let y=700,x=cx;stack.forEach(s=>{x=cx+s.off;y-=34;scoop(x,y+10,s.c);});
  ctx.fillStyle='#e9a03b';ctx.beginPath();ctx.moveTo(cx-34,710);ctx.lineTo(cx+34,710);ctx.lineTo(cx,800);ctx.fill();ctx.strokeStyle='rgba(120,60,0,.35)';ctx.lineWidth=2;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(cx+i*10-10,712);ctx.lineTo(cx+i*4,790);ctx.stroke();}
  K.text(ctx,'🍦 '+score+'   fallos '+miss+'/3',300,50,30,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));draw(dt);});
K.menu({big:'🍦',title:'Helados Apilados',text:'Mueve el cucurucho (arrastra o flechas) para recoger las bolas de helado y apilarlas. Si te mueves a tirones, la torre se tambalea y puede caerse. Tres fallos y se acaba.',onPlay:reset,hint:'Arrastra con cuidado'});
window.__g={get state(){return state;},get score(){return score;},get stack(){return stack;}};
})();
