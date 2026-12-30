// Constelaciones — une las estrellas en orden numérico para dibujar la constelación. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,st,next,score,time,lines;
function q(){const n=Math.min(14,5+score);st=[];for(let i=0;i<n;i++){let x,y,k=0;do{x=K.ri(60,540);y=K.ri(170,740);k++;}while(k<80&&st.some(s=>Math.hypot(s.x-x,s.y-y)<80));st.push({x,y,n:i+1});}next=0;lines=[];time=Math.max(6,4+n*1.2-score*.2);}
function reset(){score=0;q();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const s=st.find(s=>Math.hypot(s.x-p.x,s.y-p.y)<40);if(!s)return;if(s.n===next+1){if(next>0)lines.push([st[next-1],s]);next++;K.tone(400+next*40,.08,'sine',.1);K.burst(s.x,s.y,6,['#ffd23f','#fff'],100,.4,4);if(next===st.length){score++;K.sfx('win');setTimeout(q,800);}}else{time-=1.5;K.sfx('bad');}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('lose');const r=K.best('estrellas-fugaces',score);setTimeout(()=>K.menu({big:'🌌',title:score+' constelaciones',text:'Toca las estrellas en orden: 1, 2, 3… Equivocarte resta un segundo y medio. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra noche',onPlay:reset}),400);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#240046');g.addColorStop(1,'#3c096c');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);for(let i=0;i<70;i++){ctx.fillStyle='rgba(255,255,255,'+(.2+.2*Math.sin(t*2+i))+')';ctx.fillRect((i*113)%600,(i*173)%860,2,2);}if(!st)return;
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.shadowColor='#ffd23f';ctx.shadowBlur=10;lines.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();});ctx.shadowBlur=0;
  st.forEach(s=>{const done=s.n<=next;ctx.fillStyle=done?'#ffd23f':'#fff';ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?9:20+(s.n===next+1?Math.sin(t*6)*3:0);ctx.lineTo(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r);}ctx.fill();K.text(ctx,s.n+'',s.x,s.y+34,18,'#e0aaff');});
  ctx.fillStyle='#e0aaff';ctx.fillRect(60,790,480*Math.max(0,time)/Math.max(6,4+st.length*1.2-score*.2),10);K.text(ctx,'Constelaciones: '+score,300,70,28,'#fff');K.text(ctx,'Toca las estrellas en orden',300,830,18,'#e0aaff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🌌',title:'Constelaciones',text:'Toca las estrellas en orden numérico (1, 2, 3…) para unirlas y dibujar la constelación antes de que se acabe la barra. Cada noche hay más estrellas.',onPlay:reset,hint:'Toca en orden'});
window.__g={get state(){return state;},get next(){return next;},get st(){return st;}};
})();
