// Carrera de Camellos — el clásico de feria: mete bolas en los agujeros para que tu camello corra. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const GOAL=40,HOLES=[{x:110,w:70,v:1,c:'#ffd23f'},{x:200,w:46,v:2,c:'#00b4d8'},{x:300,w:30,v:3,c:'#ff3d3d'},{x:400,w:46,v:2,c:'#00b4d8'},{x:490,w:70,v:1,c:'#ffd23f'}];
const NAMES=['Tú','Dromi','Jorobas','Sultán'],CC=['#ff8c1a','#c86bff','#2fd16b','#2b59c3'];
let cam,state='menu',t=0,mk,mkv,ball=null,cool=0,msg='',msgT=0,aiT,winner,rolls;
function reset(){cam=[0,0,0,0].map(()=>({p:0,show:0}));mk=60;mkv=260;ball=null;cool=0;aiT=[1,1.3,1.6,0];winner=-1;rolls=0;state='play';msg='¡Toca para lanzar la bola!';msgT=2;}
function roll(){if(state!=='play'||!K.playing||ball||cool>0)return;ball={x:mk,y:820,ty:650,vy:-900};rolls++;K.noise(0.3,0.07,500,null,'lowpass');}
cv.addEventListener('pointerdown',e=>{e.preventDefault();roll();});K.on('Space',roll);
function advance(i,v){cam[i].p=Math.min(GOAL,cam[i].p+v);if(cam[i].p>=GOAL&&winner<0){winner=i;setTimeout(over,1200);}}
function over(){state='over';const won=winner===0;if(won){const rb=K.best('camellos',rolls,true);K.sfx('win');K.menu({big:'🐪',title:'¡Tu camello gana!',text:'Has necesitado '+rolls+' bolas. '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best+' bolas'),btn:'↻ Otra carrera',onPlay:reset});}else{K.sfx('lose');K.menu({big:'🐪',title:'Gana '+NAMES[winner],text:'Tu camello ha llegado al '+(GOAL-cam[0].p<=0?'final':Math.round(cam[0].p/GOAL*100)+'% del recorrido')+'. ¡Apunta al agujero rojo, que vale triple!',btn:'↻ Revancha',onPlay:reset});}}
function update(dt){if(msgT>0)msgT-=dt;if(cool>0)cool-=dt;mk+=mkv*dt;if(mk<60||mk>540){mkv=-mkv;mk=K.clamp(mk,60,540);}
  if(ball){ball.y+=ball.vy*dt;if(ball.y<=ball.ty){const h=HOLES.find(h=>Math.abs(ball.x-h.x)<h.w/2);if(h){advance(0,h.v*2);msg='+'+h.v+(h.v===3?' ¡PLENO!':'');K.sfx(h.v===3?'power':'coin');K.burst(ball.x,650,14,[h.c,'#fff'],180,0.5,5);}else{msg='¡Fuera!';K.tone(160,0.15,'sawtooth',0.1);}msgT=0.8;ball=null;cool=0.6;}}
  if(winner<0)for(let i=1;i<4;i++){aiT[i]-=dt;if(aiT[i]<=0){aiT[i]=K.rnd(0.75,1.25);const r=Math.random();advance(i,r<0.15?0:r<0.55?2:r<0.85?4:6);}}
  cam.forEach(c=>c.show+=(c.p-c.show)*Math.min(1,dt*6));}
function camel(x,y,col,bob){ctx.save();ctx.translate(x,y+bob);ctx.fillStyle=col;ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,26,14,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(-6,-12,10,Math.PI,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(18,-4);ctx.lineTo(28,-26);ctx.lineTo(38,-26);ctx.lineTo(36,-18);ctx.lineTo(30,-18);ctx.lineTo(24,0);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(33,-23,1.8,0,7);ctx.fill();ctx.lineWidth=4;const l=Math.sin(bob*2)*6;ctx.beginPath();ctx.moveTo(-14,10);ctx.lineTo(-14-l,26);ctx.moveTo(14,10);ctx.lineTo(14+l,26);ctx.stroke();ctx.restore();}
function draw(){K.base();ctx.fillStyle='#ff3d3d';ctx.fillRect(0,0,600,860);for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#fff':'#ff3d3d';ctx.beginPath();ctx.moveTo(i*50,0);ctx.lineTo(i*50+50,0);ctx.lineTo(i*50+25,40);ctx.fill();}
  for(let i=0;i<16;i++){ctx.fillStyle=['#ffd23f','#00d1ff','#3dff8b'][i%3];ctx.globalAlpha=0.5+0.5*Math.sin(t*5+i);ctx.beginPath();ctx.arc(20+i*37.5,56,6,0,7);ctx.fill();}ctx.globalAlpha=1;
  K.text(ctx,'CARRERA DE CAMELLOS',300,92,38,'#ffd23f','center','Bangers, "Lilita One", sans-serif');
  ctx.fillStyle='#f4d58d';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,20,120,560,340,14);ctx.fill();ctx.stroke();
  ctx.fillStyle='#111';for(let y=0;y<8;y++){ctx.fillStyle=y%2?'#111':'#fff';ctx.fillRect(530,130+y*40,14,40);}
  if(cam)cam.forEach((c,i)=>{const y=170+i*78;ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40,y+28);ctx.lineTo(560,y+28);ctx.stroke();const x=60+(c.show/GOAL)*460;camel(x,y,CC[i],Math.abs(Math.sin(t*10+i))*(c.show<c.p-0.05?6:1));K.text(ctx,NAMES[i],x,y+44,14,'#111');});
  ctx.fillStyle='#8b5a2b';ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(40,600);ctx.lineTo(560,600);ctx.lineTo(590,850);ctx.lineTo(10,850);ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<10;i++){ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40+i*58,600);ctx.lineTo(10+i*64,850);ctx.stroke();}
  HOLES.forEach(h=>{ctx.fillStyle=h.c;ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x,650,h.w/2+6,16,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.ellipse(h.x,652,h.w/2-2,10,0,0,7);ctx.fill();K.text(ctx,'+'+h.v,h.x,620,18,'#fff');});
  ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mk,780);ctx.lineTo(mk-12,800);ctx.lineTo(mk+12,800);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.setLineDash([5,7]);ctx.beginPath();ctx.moveTo(mk,780);ctx.lineTo(mk,670);ctx.stroke();ctx.setLineDash([]);
  if(ball){const s=0.6+0.4*(ball.y-650)/170;ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ball.x,ball.y,14*s,0,7);ctx.fill();ctx.stroke();}else{ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.arc(mk,825,14,0,7);ctx.fill();ctx.stroke();}
  K.drawParts(ctx);if(msgT>0){ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,150,500,300,60,30);ctx.fill();ctx.stroke();K.text(ctx,msg,300,530,26,'#ff3d3d');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐪',title:'Carrera de Camellos',text:'El juego de feria de toda la vida. El puntero amarillo va de lado a lado: toca para lanzar la bola. Si entra en un agujero, tu camello avanza: amarillo +1, azul +2 y rojo +3. Gana el primer camello que llegue a la meta.',onPlay:reset,hint:'Toca la pantalla o pulsa Espacio para lanzar'});
window.__g={get state(){return state;},get cam(){return cam;},get mk(){return mk;},roll};
})();
