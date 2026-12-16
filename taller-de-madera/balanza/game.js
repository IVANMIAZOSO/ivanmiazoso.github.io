// La Balanza — equilibra la balanza de madera poniendo pesas en el platillo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const W=[1,2,5,10,20];
let state='menu',t=0,left,right,ang,score,time,objE;
function q(){const mx=score<3?15:score<8?40:80;left=K.ri(3,mx);right=[];objE=['🍎','🧸','🪵','🧀','🎁','🍉','🪀'][K.ri(0,6)];time=Math.max(10,25-score);}
function reset(){score=0;q();ang=0;state='play';}
const sum=()=>right.reduce((a,b)=>a+b,0);
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y>690&&p.y<790){const i=Math.floor((p.x-30)/108);if(i>=0&&i<5){right.push(W[i]);K.tone(260+W[i]*12,.06,'triangle',.1);check();}}else if(p.y>380&&p.y<620&&p.x>330&&right.length){right.pop();K.tone(200,.05,'sine',.08);check();}});
function check(){if(sum()===left){score++;K.sfx('win');K.burst(450,420,24,['#ffd166','#2a9d8f'],200,.6,5);setTimeout(q,800);}}
function update(dt){time-=dt;const target=K.clamp((left-sum())/Math.max(left,10),-1,1)*0.35;ang+=(target-ang)*dt*4;if(time<=0){state='over';K.sfx('lose');const r=K.best('balanza',score);setTimeout(()=>K.menu({big:'⚖️',title:score+' balanzas',text:'El '+objE+' pesaba '+left+' g. Toca las pesas para ponerlas y toca el platillo para quitar la última. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#f3e5d0';ctx.fillRect(0,0,600,860);ctx.fillStyle='#b08968';ctx.fillRect(0,640,600,30);if(left==null)return;
  K.text(ctx,'Equilibra la balanza',300,50,30,'#3d2314');K.text(ctx,'✔ '+score+' · ⏱ '+Math.ceil(time),300,92,22,'#5e3b1f');
  ctx.fillStyle='#7f5539';ctx.beginPath();ctx.moveTo(250,640);ctx.lineTo(350,640);ctx.lineTo(310,260);ctx.lineTo(290,260);ctx.fill();ctx.save();ctx.translate(300,260);ctx.rotate(ang);ctx.fillStyle='#9c6644';K.rr(ctx,-220,-10,440,20,8);ctx.fill();ctx.restore();
  const lx=300-Math.cos(ang)*200,ly=260-Math.sin(ang)*200,rx=300+Math.cos(ang)*200,ry=260+Math.sin(ang)*200;
  [[lx,ly],[rx,ry]].forEach(([x,y])=>{ctx.strokeStyle='#5e3b1f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-70,y+150);ctx.moveTo(x,y);ctx.lineTo(x+70,y+150);ctx.stroke();ctx.fillStyle='#d4a373';ctx.beginPath();ctx.ellipse(x,y+155,85,16,0,0,7);ctx.fill();});
  K.text(ctx,objE,lx,ly+110,70,'#000');K.text(ctx,'? g',lx,ly+200,22,'#3d2314');
  let x0=rx-60,row=0,col=0;right.forEach(w=>{const s=14+w*1.3;ctx.fillStyle='#6c757d';K.rr(ctx,x0+col*42-s/2+20,ry+150-s-row*34,s,s,4);ctx.fill();K.text(ctx,w+'',x0+col*42+20,ry+150-s/2-row*34,13,'#fff');col++;if(col>2){col=0;row++;}});
  K.text(ctx,sum()+' g',rx,ry+200,22,'#3d2314');
  W.forEach((w,i)=>{const x=30+i*108;ctx.fillStyle='#495057';K.rr(ctx,x+8,700,92,80,14);ctx.fill();ctx.fillStyle='#adb5bd';ctx.fillRect(x+40,690,28,14);K.text(ctx,w+' g',x+54,742,24,'#fff');});
  K.text(ctx,ang>0.02?'Pesa más el objeto':ang<-0.02?'Te has pasado':'¡Casi!',300,820,20,'#5e3b1f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⚖️',title:'La Balanza',text:'¿Cuánto pesa el objeto? Pon pesas de 1, 2, 5, 10 y 20 gramos en el platillo derecho hasta que la balanza quede recta. Toca el platillo para quitar la última pesa si te pasas.',onPlay:reset,hint:'Toca las pesas'});
window.__g={get state(){return state;},get left(){return left;},get sum(){return sum();}};
})();
