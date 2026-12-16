// Pesca Magnética — el juguete de madera: baja la caña imantada y pesca los peces que abren la boca. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CX=300,CY=520,R=200;
let state='menu',t=0,fish,rod,score,time,caught;
function reset(){fish=[];for(let i=0;i<10;i++){const a=i*Math.PI*2/10;fish.push({a,r:i%2?120:170,ph:Math.random()*6,c:['#e63946','#ffd166','#3a86ff','#2a9d8f','#f77f00'][i%5],pts:i%2?20:10,gone:0});}rod={x:300,y:200,down:0,hook:null};score=0;time=45;caught=[];state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);rod.x=K.clamp(p.x,60,540);rod.ty=K.clamp(p.y,150,760);rod.down=1;});
cv.addEventListener('pointermove',e=>{if(!rod||!(e.buttons||e.pointerType==='mouse'))return;const p=K.pos(e);rod.x=K.clamp(p.x,60,540);rod.ty=K.clamp(p.y,150,760);});
window.addEventListener('pointerup',()=>{if(rod)rod.down=0;});
const fpos=f=>{const a=f.a+t*(f.r>150?0.35:-0.5);return{x:CX+Math.cos(a)*f.r,y:CY+Math.sin(a)*f.r*0.55};};
const open=f=>Math.sin(t*2.2+f.ph)>0.35;
function update(dt){time-=dt;const ty=rod.down?rod.ty:200;rod.y+=(ty-rod.y)*Math.min(1,dt*6);
  if(rod.hook){rod.hook.lift+=dt*2;if(rod.y<260||rod.hook.lift>1.2){score+=rod.hook.f.pts;caught.push(rod.hook.f.c);K.sfx('coin');K.burst(rod.x,rod.y,12,[rod.hook.f.c],160,.5,5);const f=rod.hook.f;rod.hook=null;f.gone=4;}}
  else if(rod.down){for(const f of fish){if(f.gone>0)continue;const p=fpos(f);if(Math.hypot(p.x-rod.x,p.y-12-rod.y)<24&&open(f)){rod.hook={f,lift:0};K.tone(880,.08,'sine',.1);rod.down=0;break;}}}
  fish.forEach(f=>{if(f.gone>0){f.gone-=dt;if(f.gone<=0){f.gone=0;f.ph=Math.random()*6;}}});
  if(time<=0){state='over';K.sfx('win');const r=K.best('pesca-magnetica',score);setTimeout(()=>K.menu({big:'🎣',title:score+' puntos',text:'Has pescado '+caught.length+' peces. Solo se enganchan cuando abren la boca; los del centro valen el doble. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Pescar otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#fefae0';ctx.fillRect(0,0,600,860);if(!fish)return;ctx.fillStyle='#9c6644';ctx.beginPath();ctx.ellipse(CX,CY+30,R+30,(R+30)*0.6,0,0,7);ctx.fill();ctx.fillStyle='#bde0fe';ctx.beginPath();ctx.ellipse(CX,CY,R+10,(R+10)*0.55,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;for(let r=40;r<R;r+=40){ctx.beginPath();ctx.ellipse(CX,CY,r+Math.sin(t*2+r)*4,(r)*0.55,0,0,7);ctx.stroke();}
  const sorted=fish.filter(f=>!f.gone&&(!rod.hook||rod.hook.f!==f)).map(f=>({f,p:fpos(f)})).sort((a,b)=>a.p.y-b.p.y);sorted.forEach(({f,p})=>fishDraw(p.x,p.y,f));
  ctx.strokeStyle='#5e3b1f';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(rod.x+150,80);ctx.lineTo(rod.x,90);ctx.stroke();ctx.strokeStyle='#333';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(rod.x,90);ctx.lineTo(rod.x,rod.y);ctx.stroke();ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.arc(rod.x,rod.y,8,0,7);ctx.fill();if(rod.hook)fishDraw(rod.x,rod.y+26,rod.hook.f,true);
  K.text(ctx,score+' pts · ⏱ '+Math.ceil(time),300,40,28,'#3d2314');K.text(ctx,'Pulsa y arrastra para bajar el imán a la boca abierta',300,820,16,'#3d2314');K.drawParts(ctx);}
function fishDraw(x,y,f,hang){ctx.save();ctx.translate(x,y);if(hang)ctx.rotate(Math.PI/2);ctx.fillStyle='#7f5539';ctx.fillRect(-6,6,12,26);ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.fill();const o=hang||open(f);ctx.fillStyle='#3d2314';if(o){ctx.beginPath();ctx.ellipse(0,-14,9,10,0,0,7);ctx.fill();ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.arc(0,-14,3,0,7);ctx.fill();}else{ctx.fillRect(-8,-16,16,3);}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-9,-2,5,0,7);ctx.arc(9,-2,5,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(-9,-2,2,0,7);ctx.arc(9,-2,2,0,7);ctx.fill();ctx.restore();}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🎣',title:'Pesca Magnética',text:'Como el juguete de madera que gira: los peces dan vueltas y abren y cierran la boca. Pulsa y arrastra para bajar la caña con imán; si tocas la boca abierta de un pez, lo pescas. Tienes 45 segundos.',onPlay:reset,hint:'Pulsa y arrastra'});
window.__g={get state(){return state;},get score(){return score;},get fish(){return fish;}};
})();
