// Trenes Locos — cambia las agujas para que cada tren llegue a su estación del mismo color. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const COL=['#ff7a6b','#2ec4b6','#ffbe0b','#9b5de5'];
// nodos: inicio(60,320) -> A(300,320) -> B(560,170)/C(560,470) -> estaciones
const SW={A:{x:300,y:320,o:[{x:560,y:170,n:'B'},{x:560,y:470,n:'C'}],s:0},B:{x:560,y:170,o:[{x:880,y:80,st:0},{x:880,y:260,st:1}],s:0},C:{x:560,y:470,o:[{x:880,y:380,st:2},{x:880,y:560,st:3}],s:0}};
let state='menu',t=0,trains,spawn,score,lives,speed;
function reset(){trains=[];spawn=1;score=0;lives=3;speed=70;state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const k in SW){const s=SW[k];if(Math.hypot(p.x-s.x,p.y-s.y)<60){s.s=1-s.s;K.tone(500,0.05,'square',0.08);return;}}});
K.on('Digit1',()=>SW.A.s^=1);K.on('Digit2',()=>SW.B.s^=1);K.on('Digit3',()=>SW.C.s^=1);
function update(dt){speed=70+score*1.5;spawn-=dt;if(spawn<=0){spawn=Math.max(1.4,4-score*0.06);trains.push({c:K.ri(0,3),seg:{ax:-30,ay:320,bx:300,by:320,next:'A'},u:0});}
  trains.forEach(tr=>{const s=tr.seg,L=Math.hypot(s.bx-s.ax,s.by-s.ay);tr.u+=speed*dt/L;if(tr.u>=1){if(s.next){const w=SW[s.next],o=w.o[w.s];tr.seg={ax:w.x,ay:w.y,bx:o.x,by:o.y,next:o.n,st:o.st};tr.u=0;}else{tr.done=1;if(s.st===tr.c){score++;K.sfx('coin');K.burst(s.bx,s.by,16,[COL[tr.c],'#fff'],180,.6,4);}else{lives--;K.sfx('bad');K.shake(8,.3);}}}});
  trains=trains.filter(t=>!t.done);
  for(let i=0;i<trains.length;i++)for(let j=i+1;j<trains.length;j++){const a=trains[i],b=trains[j];const pa=pos(a),pb=pos(b);if(Math.hypot(pa.x-pb.x,pa.y-pb.y)<30){a.done=b.done=1;lives--;K.sfx('hit');}}trains=trains.filter(t=>!t.done);
  if(lives<=0){state='over';K.sfx('lose');const r=K.best('trenes',score);setTimeout(()=>K.menu({big:'🚂',title:score+' trenes a su estación',text:(r.record?'¡Récord!':'Récord: '+r.best)+' Cambia las agujas antes de que el tren llegue al cruce.',btn:'↻ Otra jornada',onPlay:reset}),700);}}
const pos=tr=>({x:tr.seg.ax+(tr.seg.bx-tr.seg.ax)*tr.u,y:tr.seg.ay+(tr.seg.by-tr.seg.ay)*tr.u});
function rail(ax,ay,bx,by,on){ctx.strokeStyle=on?'#7f5539':'rgba(127,85,57,.35)';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.strokeStyle=on?'#e6ccb2':'rgba(230,204,178,.4)';ctx.lineWidth=4;ctx.setLineDash([6,10]);ctx.stroke();ctx.setLineDash([]);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#b8e0a0';ctx.fillRect(-20,-20,1000,680);for(let i=0;i<30;i++){K.text(ctx,i%3?'🌳':'🌼',(i*173)%960,(i*97)%640,i%3?30:18,'#000');}
  rail(0,320,300,320,true);for(const k in SW){const s=SW[k];s.o.forEach((o,i)=>rail(s.x,s.y,o.x,o.y,i===s.s));}
  [0,1,2,3].forEach(i=>{const o=i<2?SW.B.o[i]:SW.C.o[i-2];ctx.fillStyle=COL[i];K.rr(ctx,o.x-10,o.y-40,80,70,12);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(o.x-16,o.y-38);ctx.lineTo(o.x+30,o.y-66);ctx.lineTo(o.x+76,o.y-38);ctx.fill();K.text(ctx,'🏠',o.x+30,o.y-5,28,'#000');});
  for(const k in SW){const s=SW[k];ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,26,0,7);ctx.fill();ctx.strokeStyle='#5b4547';ctx.lineWidth=3;ctx.stroke();K.text(ctx,s.s?'↘':'↗',s.x,s.y,30,'#3d2c2e');}
  if(!trains)return;trains.forEach(tr=>{const p=pos(tr),a=Math.atan2(tr.seg.by-tr.seg.ay,tr.seg.bx-tr.seg.ax);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);ctx.fillStyle=COL[tr.c];K.rr(ctx,-24,-14,48,28,8);ctx.fill();ctx.fillStyle='#3d2c2e';ctx.fillRect(10,-10,10,20);ctx.fillStyle='#fff';ctx.fillRect(-16,-8,14,10);ctx.restore();if(Math.random()<0.1)K.burst(p.x,p.y-14,1,['rgba(255,255,255,.8)'],30,.6,5);});
  K.text(ctx,'🚉 '+score+'  ·  '+'❤️'.repeat(Math.max(0,lives)),150,30,24,'#1b4332');K.text(ctx,'Toca las agujas (círculos) para cambiarlas',600,620,18,'#1b4332');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,-40);draw(dt);});
K.menu({big:'🚂',title:'Trenes Locos',text:'Cada tren tiene que llegar a la estación de su color. Toca las agujas (los círculos con flecha) para elegir por qué vía sigue. Si un tren llega a otra estación o dos trenes chocan, pierdes una vida.',onPlay:reset,hint:'Toca las agujas · teclas 1 2 3'});
window.__g={get state(){return state;},get trains(){return trains;},get score(){return score;},SW};
})();
