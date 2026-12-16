// Excavadora de Gemas — cava, esquiva rocas que caen y recoge gemas para abrir la salida. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const W=21,H=13,S=44,OX=18,OY=60;const E=0,D=1,WL=2,R=3,G=4,X=5,BR=6;
let g,fall,px,py,ex,ey,need,got,time,lvl=1,score=0,state='menu',t=0,step=0,dir=null,dead=0,open=false,lives=3,face=1;
function gen(){g=[];fall=[];for(let y=0;y<H;y++){g.push([]);fall.push([]);for(let x=0;x<W;x++){let v=D;if(x===0||y===0||x===W-1||y===H-1)v=WL;else{const r=Math.random();if(r<0.1)v=E;else if(r<0.1+0.11+lvl*0.01)v=R;else if(r<0.28+lvl*0.01)v=G;}g[y].push(v);fall[y].push(false);}}
  for(let k=0;k<2+lvl;k++){const y=K.ri(3,H-3),x0=K.ri(2,W-8),l=K.ri(4,8);for(let x=x0;x<x0+l&&x<W-1;x++)g[y][x]=BR;}
  px=2;py=2;for(let y=1;y<=3;y++)for(let x=1;x<=3;x++)g[y][x]=D;g[py][px]=E;for(let y=0;y<py;y++)if(g[y][px]===R)g[y][px]=D;
  ex=W-2;ey=H-2;g[ey][ex]=WL;let gems=0;g.forEach(r=>r.forEach(v=>{if(v===G)gems++;}));need=Math.max(5,Math.floor(gems*0.6));got=0;time=150;open=false;dead=0;}
function reset(){lvl=1;score=0;lives=3;gen();state='play';}
function inp(){if(K.down('ArrowLeft','KeyA'))return[-1,0];if(K.down('ArrowRight','KeyD'))return[1,0];if(K.down('ArrowUp','KeyW'))return[0,-1];if(K.down('ArrowDown','KeyS'))return[0,1];const d=dir;dir=null;return d;}
function movePlayer(){const d=inp();if(!d)return;if(d[0])face=d[0];const nx=px+d[0],ny=py+d[1],c=g[ny][nx];
  if(c===E||c===D||c===G){if(c===G){got++;score+=10;K.sfx('coin');K.burst(OX+nx*S+S/2,OY+ny*S+S/2,10,['#00e5ff','#fff'],150,0.4,5);if(got>=need&&!open){open=true;g[ey][ex]=X;K.sfx('power');}}else if(c===D)K.noise(0.05,0.06,600,null,'lowpass');g[py][px]=E;px=nx;py=ny;g[py][px]=E;}
  else if(c===R&&d[1]===0&&g[ny][nx+d[0]]===E&&Math.random()<0.6){g[ny][nx+d[0]]=R;g[py][px]=E;px=nx;py=ny;K.tone(120,0.08,'square',0.1);}
  else if(c===X){score+=Math.ceil(time)*2;K.sfx('win');lvl++;gen();}}
function physics(){const moved=new Set();for(let y=H-2;y>=1;y--)for(let x=1;x<W-1;x++){const v=g[y][x];if((v!==R&&v!==G)||moved.has(x+','+y))continue;const b=g[y+1][x];
    if(b===E&&!(px===x&&py===y+1)){g[y+1][x]=v;g[y][x]=E;fall[y+1][x]=true;fall[y][x]=false;moved.add(x+','+(y+1));}
    else if(px===x&&py===y+1){if(fall[y][x]){die();return;}fall[y][x]=false;}
    else if(b===R||b===G||b===BR){let done=false;for(const s of[-1,1]){if(!done&&g[y][x+s]===E&&g[y+1][x+s]===E&&!(px===x+s&&(py===y||py===y+1))){g[y][x+s]=v;g[y][x]=E;fall[y][x+s]=true;fall[y][x]=false;moved.add((x+s)+','+y);done=true;}}if(!done)fall[y][x]=false;}
    else{if(fall[y][x]&&(v===R))K.tone(90,0.06,'triangle',0.08);fall[y][x]=false;}}}
function die(){dead=1.6;lives--;K.sfx('boom');K.shake(14,0.5);K.burst(OX+px*S+S/2,OY+py*S+S/2,40,['#ff5a5f','#ffd23f','#fff'],300,0.9,7);}
K.on('*',e=>{const m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[e.code];if(m)dir=m;});
K.swipe(cv,d=>dir={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[d]);
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function cell(x,y,v){const X0=OX+x*S,Y0=OY+y*S;
  if(v===D){ctx.fillStyle='#b5651d';ctx.fillRect(X0,Y0,S,S);ctx.fillStyle='#8a4a14';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(X0+((x*7+i*13)%S),Y0+((y*11+i*17)%S),3,0,7);ctx.fill();}}
  else if(v===WL){ctx.fillStyle='#5b6478';ctx.fillRect(X0,Y0,S,S);ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.strokeRect(X0+2,Y0+2,S-4,S-4);ctx.fillStyle='#8a93a8';ctx.fillRect(X0+6,Y0+6,6,6);ctx.fillRect(X0+S-12,Y0+S-12,6,6);}
  else if(v===BR){ctx.fillStyle='#d9483b';ctx.fillRect(X0,Y0,S,S);ctx.strokeStyle='#7a1f17';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.strokeRect(X0+(i%2?-11:0),Y0+i*S/3,S/2,S/3);ctx.strokeRect(X0+S/2+(i%2?-11:0),Y0+i*S/3,S/2,S/3);}}
  else if(v===R){ctx.fillStyle='#9aa0a6';ctx.beginPath();ctx.arc(X0+S/2,Y0+S/2,S/2-3,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#c9ced3';ctx.beginPath();ctx.arc(X0+S/2-7,Y0+S/2-7,6,0,7);ctx.fill();}
  else if(v===G){const sp=Math.sin(t*6+x+y)*3;ctx.fillStyle='#00e5ff';ctx.beginPath();ctx.moveTo(X0+S/2,Y0+5-sp/2);ctx.lineTo(X0+S-7,Y0+S/2);ctx.lineTo(X0+S/2,Y0+S-5);ctx.lineTo(X0+7,Y0+S/2);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.moveTo(X0+S/2,Y0+9);ctx.lineTo(X0+S/2+7,Y0+S/2);ctx.lineTo(X0+S/2,Y0+S/2);ctx.fill();}
  else if(v===X){ctx.fillStyle=Math.sin(t*8)>0?'#ffd23f':'#ff5a5f';ctx.fillRect(X0+4,Y0+4,S-8,S-8);ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.strokeRect(X0+4,Y0+4,S-8,S-8);K.text(ctx,'⇲',X0+S/2,Y0+S/2,24,'#fff');}}
function miner(x,y){ctx.save();ctx.translate(x,y);ctx.scale(face,1);ctx.fillStyle='#2b59c3';K.rr(ctx,-10,0,20,18,5);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-6,10,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(0,-10,11,Math.PI,0);ctx.fill();ctx.stroke();ctx.fillStyle='#fff59d';ctx.beginPath();ctx.arc(6,-15,3.5,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(4,-5,2,0,7);ctx.fill();ctx.restore();}
function draw(dt){K.base();ctx.fillStyle='#2a1a0e';ctx.fillRect(0,0,960,640);if(!g)return;ctx.save();K.applyShake(ctx,dt);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ctx.fillStyle='#1c120a';ctx.fillRect(OX+x*S,OY+y*S,S,S);cell(x,y,g[y][x]);}
  if(dead<=0)miner(OX+px*S+S/2,OY+py*S+S/2+4);K.drawParts(ctx);ctx.restore();
  K.text(ctx,'Nivel '+lvl,70,30,26,'#ffd23f');K.text(ctx,'💎 '+got+'/'+need,260,30,26,open?'#3dff8b':'#00e5ff');K.text(ctx,'⏱ '+Math.ceil(time),440,30,26,time<20?'#ff5a5f':'#fff');K.text(ctx,'Puntos '+score,640,30,26,'#fff');K.text(ctx,'❤️'.repeat(Math.max(0,lives)),860,30,24,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){if(dead>0){dead-=dt;if(dead<=0){if(lives<=0){state='over';const r=K.best('excavadora',score);K.menu({big:'⛏️',title:'¡Fin de la excavación!',text:'Nivel '+lvl+' · Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Excavar de nuevo',onPlay:reset});}else{const keep=score;gen();score=keep;}}}
  else{time-=dt;if(time<=0){time=0;die();}step+=dt;if(step>=0.13){step=0;movePlayer();physics();}}}K.stepParts(dt,300);draw(dt);});
K.menu({big:'⛏️',title:'Excavadora de Gemas',text:'Cava túneles por la tierra y recoge las gemas que se piden para abrir la salida. Ojo: las rocas y las gemas caen si les quitas la tierra de debajo, y una roca que cae te aplasta. Puedes empujar rocas hacia los lados.',onPlay:reset,hint:'Flechas/WASD · botones táctiles · desliza'});
window.__g={get state(){return state;},get p(){return[px,py];},get got(){return got;},get need(){return need;},get g(){return g;}};
})();
