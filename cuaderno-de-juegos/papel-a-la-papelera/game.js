// Papel a la Papelera — lanza bolas de papel con efecto del viento del ventilador. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let ball,wind,score,streak,misses,state='menu',t=0,drag=null,binX,msg,mt;
function newRound(){wind=score<3?0:K.rnd(-1,1)*Math.min(3,0.5+score*0.15);binX=score<5?300:K.ri(200,400);ball={x:300,y:760,vx:0,vy:0,vz:0,z:0,fly:false,s:1};}
function reset(){score=0;streak=0;misses=0;state='play';msg='';mt=0;newRound();}
function throwIt(dx,dy){if(ball.fly||state!=='play')return;if(dy>-30)return;ball.fly=true;ball.vx=dx*1.4;ball.vz=Math.min(1100,-dy*2.6);ball.vy=-Math.min(900,-dy*1.6);K.noise(0.2,0.12,2000,null,'bandpass');}
function step(dt){if(!ball.fly)return;ball.vx+=wind*120*dt;ball.x+=ball.vx*dt;ball.z+=ball.vz*dt;ball.vz*=0.995;const zz=ball.z;ball.s=Math.max(0.35,1-zz/2000);const h=Math.sin(Math.min(1,zz/1200)*Math.PI)*260;ball.y=760-zz*0.32-h;
  if(zz>=1200){const bx=binX,ok=Math.abs(ball.x-bx)<44;ball.fly=false;if(ok){score++;streak++;msg=streak>=3?'¡En racha! x'+streak:'¡Canasta!';K.sfx('coin');K.burst(bx,360,20,['#ffeb3b','#fff','#4caf50'],200,0.6,5);}else{misses++;streak=0;msg='¡Fuera!';K.tone(180,0.15,'sawtooth',0.08);if(misses>=3){state='over';const b=K.best('papel',score);setTimeout(()=>K.menu({big:'🗑️',title:'¡Fin!',text:'Canastas: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),600);}}mt=1;setTimeout(()=>{if(state==='play')newRound();},650);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;drag={s:K.pos(e),tm:performance.now()};});window.addEventListener('pointerup',e=>{if(!drag||!K.playing)return;const p=K.pos(e);throwIt(p.x-drag.s.x,p.y-drag.s.y);drag=null;});
K.on('Space',()=>{if(K.playing)throwIt((binX-300)*0.7-wind*40,-330);});
function draw(){K.base();ctx.fillStyle='#ece0d1';ctx.fillRect(0,0,600,860);ctx.fillStyle='#d7c4ae';ctx.fillRect(0,420,600,440);ctx.strokeStyle='rgba(0,0,0,.08)';for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(300+(i-7)*20,420);ctx.lineTo(300+(i-7)*120,860);ctx.stroke();}
  ctx.fillStyle='#90caf9';ctx.fillRect(60,80,180,140);ctx.fillRect(360,80,180,140);ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.strokeRect(60,80,180,140);ctx.strokeRect(360,80,180,140);ctx.fillStyle='#8d6e63';ctx.fillRect(40,330,520,20);if(!ball)return;
  // ventilador
  const fx=wind<0?540:60;ctx.fillStyle='#455a64';ctx.fillRect(fx-6,270,12,60);ctx.save();ctx.translate(fx,260);ctx.rotate(t*Math.abs(wind)*8);ctx.fillStyle='#b0bec5';for(let k=0;k<3;k++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(0,-14,6,14,0,0,7);ctx.fill();}ctx.restore();
  K.text(ctx,wind?('Viento '+(wind>0?'→ ':'← ')+Math.abs(wind).toFixed(1)):'Sin viento',300,280,24,'#37474f');if(wind){ctx.strokeStyle='rgba(55,71,79,.5)';ctx.lineWidth=3;for(let i=0;i<4;i++){const x=((t*120*Math.sign(wind)+i*150)%600+600)%600;ctx.beginPath();ctx.moveTo(x,300+i*8);ctx.lineTo(x+40*Math.sign(wind),300+i*8);ctx.stroke();}}
  const bx=binX;ctx.fillStyle='#546e7a';ctx.beginPath();ctx.moveTo(bx-46,360);ctx.lineTo(bx+46,360);ctx.lineTo(bx+36,440);ctx.lineTo(bx-36,440);ctx.fill();ctx.fillStyle='#263238';ctx.beginPath();ctx.ellipse(bx,360,46,10,0,0,7);ctx.fill();
  const r=26*ball.s;ctx.fillStyle='#fafafa';ctx.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2,rr=r*(0.85+0.15*Math.sin(i*3.1));ctx.lineTo(ball.x+Math.cos(a)*rr,ball.y+Math.sin(a)*rr);}ctx.fill();ctx.strokeStyle='#bdbdbd';ctx.lineWidth=1.5;ctx.stroke();ctx.beginPath();ctx.moveTo(ball.x-r*0.5,ball.y-r*0.2);ctx.lineTo(ball.x+r*0.3,ball.y+r*0.3);ctx.stroke();
  if(drag&&!ball.fly){K.text(ctx,'↑ desliza hacia la papelera',300,820,20,'#6d4c41');}K.drawParts(ctx);K.text(ctx,String(score),40,40,40,'#4e342e','left');K.text(ctx,'✖'.repeat(misses)+'○'.repeat(Math.max(0,3-misses)),560,40,28,'#c62828','right');if(mt>0){mt-=0.016;K.text(ctx,msg,300,500,34,msg==='¡Fuera!'?'#c62828':'#2e7d32');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🗑️',title:'Papel a la Papelera',text:'Desliza el dedo (o arrastra con el ratón) hacia arriba para lanzar la bola de papel a la papelera. A partir de la tercera canasta el ventilador empieza a soplar: compensa el viento. 3 fallos y se acaba.',onPlay:reset,hint:'Desliza hacia arriba para lanzar'});
window.__g={get state(){return state;},get score(){return score;},get wind(){return wind;},throwIt,get binX(){return binX;}};
})();
