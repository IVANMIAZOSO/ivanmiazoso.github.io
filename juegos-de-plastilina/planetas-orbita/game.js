// Planetas en Órbita — toca para saltar entre la órbita interior y la exterior y esquivar asteroides. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CX=300,CY=450,RR=[110,200];
let state='menu',t=0,a,ring,rr,ast,score,sp;
function reset(){a=0;ring=1;rr=RR[1];ast=[];score=0;sp=0;state='play';}
function tap(){if(state!=='play'||!K.playing)return;ring=1-ring;K.tone(ring?440:660,.05,'sine',.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();tap();});K.on('Space',tap);
function update(dt){const w=1.5+score*.02;a+=w*dt;rr+=(RR[ring]-rr)*Math.min(1,dt*14);sp-=dt;if(sp<=0){sp=Math.max(.45,1.1-score*.01);const r=Math.random()<.5?0:1;ast.push({a:a+K.rnd(2.2,3.8),r,k:Math.random()<.25?'s':'a',life:6});}
  ast.forEach(o=>o.life-=dt);const px=CX+Math.cos(a)*rr,py=CY+Math.sin(a)*rr;ast=ast.filter(o=>{const ox=CX+Math.cos(o.a)*RR[o.r],oy=CY+Math.sin(o.a)*RR[o.r];if(Math.hypot(ox-px,oy-py)<34){if(o.k==='s'){score+=3;K.sfx('coin');K.burst(ox,oy,10,['#ffd23f'],140,.4,4);return false;}over();}return o.life>0;});score+=dt;}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(8,.3);const s=Math.floor(score);const r=K.best('planetas-orbita',s);setTimeout(()=>K.menu({big:'🪐',title:s+' puntos',text:'Un punto por segundo y tres por estrella. Mira qué órbita tiene el próximo asteroide y cambia a tiempo. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#03045e';ctx.fillRect(-20,-20,640,900);for(let i=0;i<60;i++){ctx.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(t+i))+')';ctx.fillRect((i*97)%600,(i*151)%860,2,2);}if(a==null)return;
  RR.forEach(r=>{ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=3;ctx.setLineDash([8,10]);ctx.beginPath();ctx.arc(CX,CY,r,0,7);ctx.stroke();});ctx.setLineDash([]);
  ctx.fillStyle='#ffb703';ctx.beginPath();ctx.arc(CX,CY,54,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(CX-18,CY-18,16,0,7);ctx.fill();
  ast.forEach(o=>{const x=CX+Math.cos(o.a)*RR[o.r],y=CY+Math.sin(o.a)*RR[o.r];if(o.k==='s')K.text(ctx,'⭐',x,y,30,'#000');else{ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.arc(x,y,20,0,7);ctx.fill();ctx.fillStyle='#6c757d';ctx.beginPath();ctx.arc(x-6,y-4,5,0,7);ctx.arc(x+7,y+6,4,0,7);ctx.fill();}});
  const px=CX+Math.cos(a)*rr,py=CY+Math.sin(a)*rr;ctx.fillStyle='#4cc9f0';ctx.beginPath();ctx.arc(px,py,18,0,7);ctx.fill();ctx.fillStyle='#7bd389';ctx.beginPath();ctx.arc(px-5,py-4,7,0,7);ctx.arc(px+6,py+5,5,0,7);ctx.fill();
  K.text(ctx,Math.floor(score)+'',300,80,46,'#fff');K.text(ctx,'Toca para cambiar de órbita',300,800,20,'#bde0fe');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🪐',title:'Planetas en Órbita',text:'Tu planeta azul da vueltas al sol. Toca (o pulsa espacio) para saltar de la órbita exterior a la interior y al revés. Esquiva los asteroides grises y recoge estrellas.',onPlay:reset,hint:'Toca para cambiar de órbita'});
window.__g={get state(){return state;},get ring(){return ring;},tap};
})();
