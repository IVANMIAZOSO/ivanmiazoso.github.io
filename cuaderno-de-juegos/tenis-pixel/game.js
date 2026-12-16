// Tenis Pixel — tenis visto desde arriba contra la máquina, con efecto y botes. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,880);
const CL=70,CR=470,CT=90,CB=790,NETY=440;let P,C,b,pts,games,state='menu',t=0,server,serveT,msg,mt,tx=null,lastHit;
const NAMES=['0','15','30','40'];
function reset(){pts=[0,0];games=[0,0];server=0;newPoint();state='play';}
function newPoint(){P={x:270,y:CB+20};C={x:270,y:CT-20};b={x:server===0?P.x+20:C.x-20,y:server===0?P.y-20:C.y+20,z:30,vx:0,vy:0,vz:0,bounces:0,live:false,side:server};serveT=server===0?99:0.9;lastHit=-1;}
function hit(who){const me=who===0?P:C;const ty=who===0?K.rnd(CT+40,NETY-80):K.rnd(NETY+80,CB-40);const tx2=who===0?(tx!=null?K.clamp(270+(b.x-me.x)*4+(me.x<270?60:-60),CL+20,CR-20):K.rnd(CL+30,CR-30)):K.rnd(CL+30,CR-30);
  const dist=Math.hypot(tx2-b.x,ty-b.y),time=dist/(560+Math.min(200,(pts[0]+pts[1])*10));b.vx=(tx2-b.x)/time;b.vy=(ty-b.y)/time;b.vz=Math.max(220,350*time);b.z=Math.max(b.z,20);b.bounces=0;b.live=true;lastHit=who;K.tone(who?300:420,0.06,'square',0.12);K.noise(0.05,0.2,2500);}
function point(w,why){pts[w]++;msg=why;mt=1.3;K.sfx(w===0?'coin':'hit');b.live=false;
  if(pts[w]>=4&&pts[w]-pts[1-w]>=2){games[w]++;pts=[0,0];server=1-server;msg=(w===0?'¡Juego para ti!':'Juego para la máquina');if(games[w]>=3){state='over';K.sfx(w===0?'win':'lose');if(w===0)K.save('tenis-w',K.load('tenis-w',0)+1);setTimeout(()=>K.menu({big:w===0?'🏆':'🤖',title:w===0?'¡Set ganado!':'La máquina gana el set',text:'Juegos: '+games[0]+' – '+games[1]+'<br>Sets ganados: '+K.load('tenis-w',0),btn:'↻ Otro set',onPlay:reset}),900);return;}}
  setTimeout(()=>{if(state==='play')newPoint();},900);}
function score(){const a=pts[0],c=pts[1];if(a>=3&&c>=3){if(a===c)return 'Iguales';return (a>c?'Ventaja tú':'Ventaja máquina');}return NAMES[Math.min(3,a)]+' – '+NAMES[Math.min(3,c)];}
function step(dt){let v=0;if(K.down('ArrowLeft','KeyA'))v=-1;if(K.down('ArrowRight','KeyD'))v=1;if(v)P.x+=v*360*dt;else if(tx!=null)P.x+=K.clamp(tx-P.x,-360*dt,360*dt);P.x=K.clamp(P.x,CL-40,CR+40);
  const target=b.live&&b.vy<0?b.x+b.vx*Math.max(0,(b.y-C.y)/Math.max(1,-b.vy))*0.9:270;C.x+=K.clamp(target-C.x,-300*dt,300*dt);
  if(!b.live){if(b.side===0&&serveT===99){b.x=P.x+20;b.y=P.y-20;b.z=30+Math.abs(Math.sin(t*4))*20;return;}if(b.side===1){serveT-=dt;b.x=C.x-20;b.y=C.y+20;if(serveT<=0&&mt<=0.2)hit(1);return;}return;}
  b.vz-=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;b.vz=Math.abs(b.vz)*0.62;b.bounces++;K.tone(200,0.03,'sine',0.1);
    const inCourt=b.x>=CL&&b.x<=CR&&b.y>=CT&&b.y<=CB;const rightSide=lastHit===0?b.y<NETY:b.y>NETY;if(b.bounces===1&&(!inCourt||!rightSide)){point(1-lastHit,'¡Fuera!');return;}if(b.bounces>=2){point(lastHit,lastHit===0?'¡Punto ganador!':'¡No llegaste!');return;}}
  if(Math.abs(b.y-NETY)<6&&b.z<16){point(1-lastHit,'¡A la red!');return;}
  if(lastHit===1&&b.vy>0&&Math.abs(b.y-P.y)<26&&Math.abs(b.x-P.x)<56&&b.z<90)hit(0);if(lastHit===0&&b.vy<0&&Math.abs(b.y-C.y)<26&&Math.abs(b.x-C.x)<44&&b.z<90&&Math.random()<0.985)hit(1);
  if(b.y>CB+120||b.y<CT-120){point(b.y>CB?1:0,'¡No llegaste!');}}
function serve(){if(K.playing&&state==='play'&&!b.live&&b.side===0)hit(0);}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;serve();});cv.addEventListener('pointermove',e=>{if(tx!=null)tx=K.pos(e).x;});window.addEventListener('pointerup',()=>tx=null);K.on('Space',serve);K.on('ArrowUp',serve);
function player(x,y,col,top){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+10,22,8,0,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill();ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.arc(x,y+(top?6:-6),9,0,7);ctx.fill();ctx.strokeStyle='#5d4037';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+16,y);ctx.lineTo(x+34,y+(top?14:-14));ctx.stroke();ctx.strokeStyle='#fdd835';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x+40,y+(top?20:-20),9,11,0,0,7);ctx.stroke();}
function draw(){K.base();ctx.fillStyle='#2e7d32';ctx.fillRect(0,0,540,880);ctx.fillStyle='#1565c0';ctx.fillRect(CL,CT,CR-CL,CB-CT);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeRect(CL,CT,CR-CL,CB-CT);ctx.beginPath();ctx.moveTo(270,CT+150);ctx.lineTo(270,CB-150);ctx.moveTo(CL,CT+150);ctx.lineTo(CR,CT+150);ctx.moveTo(CL,CB-150);ctx.lineTo(CR,CB-150);ctx.stroke();if(!P)return;
  ctx.fillStyle='#eee';ctx.fillRect(CL-20,NETY-3,CR-CL+40,6);ctx.fillStyle='rgba(255,255,255,.4)';for(let x=CL-20;x<CR+20;x+=10)ctx.fillRect(x,NETY-8,2,10);
  player(C.x,C.y,'#e53935',true);player(P.x,P.y,'#ffeb3b',false);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(b.x,b.y,8,4,0,0,7);ctx.fill();ctx.fillStyle='#d4e157';ctx.beginPath();ctx.arc(b.x,b.y-b.z*0.6,8+b.z*0.03,0,7);ctx.fill();
  K.text(ctx,score(),270,40,26,'#fff');K.text(ctx,'Juegos '+games[0]+' – '+games[1],270,70,18,'#c8e6c9','center','Nunito,sans-serif');if(!b.live&&b.side===0&&state==='play')K.text(ctx,'Toca para sacar',270,CB+70,22,'#ffeb3b');if(mt>0){mt-=0.016;K.text(ctx,msg,270,NETY-40,32,'#fff');}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(Math.min(dt,0.033));K.stepParts(dt,0);draw();});reset();state='menu';
K.menu({big:'🎾',title:'Tenis Pixel',text:'Mueve a tu tenista (amarillo) de lado a lado: cuando la pelota llega a tu raqueta la devuelves solo. Según la parte de la raqueta con la que golpees, la bola va a un lado u otro. Set a 3 juegos.',onPlay:reset,hint:'← → o arrastra · Espacio/toque para sacar'});
window.__g={get state(){return state;},get pts(){return pts;},get games(){return games;},get b(){return b;},serve};
})();
