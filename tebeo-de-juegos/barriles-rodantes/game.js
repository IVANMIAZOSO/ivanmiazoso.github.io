// Barriles Rodantes — sube por las vigas esquivando los barriles que lanza el gorila. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const NG=6,sl=i=>i%2===0?-0.045:0.045,span=i=>i%2===0?[70,580]:[20,530],sy=(i,x)=>800-i*125+sl(i)*(x-300);
const LAD=[[0,470],[0,190],[1,110],[1,360],[2,480],[2,250],[3,130],[3,330],[4,460]];
let pl,bar=[],state='menu',t=0,score=0,lives=3,lvl=1,throwT,ape=0,winT=0,deadT=0;
function reset(){score=0;lives=3;lvl=1;start();state='play';}
function start(){pl={g:0,x:520,jy:0,vj:0,climb:null,f:1,w:0};bar=[];throwT=1.5;winT=0;deadT=0;}
function ladderAt(g,x,up){return LAD.find(l=>(up?l[0]===g:l[0]===g-1)&&Math.abs(l[1]-x)<14);}
function update(dt){if(deadT>0){deadT-=dt;if(deadT<=0){if(lives<=0){state='over';const r=K.best('barriles',score);K.menu({big:'🛢️',title:'¡Fin del juego!',text:'Nivel '+lvl+' · Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Jugar otra vez',onPlay:reset});}else start();}return;}
  if(winT>0){winT-=dt;if(winT<=0){lvl++;start();}return;}
  const L=K.down('ArrowLeft','KeyA'),R=K.down('ArrowRight','KeyD'),U=K.down('ArrowUp','KeyW'),D=K.down('ArrowDown','KeyS');
  if(pl.climb){const l=pl.climb;const top=sy(l[0]+1,l[1]),bot=sy(l[0],l[1]);if(U)pl.cy-=110*dt;if(D)pl.cy+=110*dt;pl.w+=(U||D)?dt*10:0;if(pl.cy<=top){pl.g=l[0]+1;pl.climb=null;pl.jy=0;if(pl.g>=NG-1){winT=2;score+=1000+lvl*200;K.sfx('win');K.burst(pl.x,sy(pl.g,pl.x)-30,50,['#ff5a5f','#ffd23f','#fff'],300,1,7);}}else if(pl.cy>=bot){pl.g=l[0];pl.climb=null;}}
  else{const sp=150;if(L){pl.x-=sp*dt;pl.f=-1;pl.w+=dt*12;}if(R){pl.x+=sp*dt;pl.f=1;pl.w+=dt*12;}const s=span(pl.g);pl.x=K.clamp(pl.x,s[0]+10,s[1]-10);
    if(pl.jy===0){if(U){const l=ladderAt(pl.g,pl.x,true);if(l){pl.climb=l;pl.x=l[1];pl.cy=sy(pl.g,l[1]);}}else if(D){const l=ladderAt(pl.g,pl.x,false);if(l){pl.climb=l;pl.x=l[1];pl.cy=sy(l[0]+1,l[1])+2;}}}
    if(pl.jy>0||pl.vj>0){pl.vj-=1500*dt;pl.jy+=pl.vj*dt;if(pl.jy<=0){pl.jy=0;pl.vj=0;}}}
  throwT-=dt;if(throwT<=0){throwT=Math.max(0.9,2.6-lvl*0.25)*K.rnd(0.7,1.3);bar.push({g:NG-1,x:110,y:sy(NG-1,110)-14,vy:0,fall:false,rot:0,lad:null,jumped:false});ape=0.5;K.tone(120,0.2,'sawtooth',0.1);}
  if(ape>0)ape-=dt;
  bar.forEach(b=>{const v=150+lvl*15;if(b.lad){b.y+=v*dt;const ty=sy(b.lad[0],b.x)-14;if(b.y>=ty){b.g=b.lad[0];b.lad=null;b.y=ty;}return;}
    if(b.fall){b.vy+=1200*dt;b.y+=b.vy*dt;const ty=sy(b.g,b.x)-14;if(b.g>=0&&b.y>=ty&&b.x>=span(b.g)[0]&&b.x<=span(b.g)[1]){b.y=ty;b.fall=false;b.vy=0;K.tone(90,0.06,'triangle',0.1);}return;}
    const dir=sl(b.g)>0?1:-1;b.x+=dir*v*dt;b.rot+=dir*dt*8;b.y=sy(b.g,b.x)-14;
    const l=LAD.find(q=>q[0]===b.g-1&&Math.abs(q[1]-b.x)<3);if(l&&b.lastL!==l&&Math.random()<0.3){b.lad=l;b.lastL=l;}else if(l)b.lastL=l;
    const s=span(b.g);if(b.x<s[0]-8||b.x>s[1]+8){b.g--;b.fall=true;}});
  bar=bar.filter(b=>b.y<900&&b.x>-40&&b.x<640);
  const py=pl.climb?pl.cy:sy(pl.g,pl.x)-pl.jy;bar.forEach(b=>{const dx=Math.abs(b.x-pl.x),dy=(py-18)-b.y;if(dx<20&&Math.abs(dy)<22){deadT=1.8;lives--;K.sfx('boom');K.shake(12,0.4);K.burst(pl.x,py-20,30,['#ff5a5f','#ffd23f'],250,0.8,6);}
    else if(!b.jumped&&dx<14&&pl.jy>18&&!pl.climb&&b.g===pl.g){b.jumped=true;score+=100;K.sfx('coin');}});}
function jump(){if(state==='play'&&K.playing&&!pl.climb&&pl.jy===0&&deadT<=0){pl.vj=430;pl.jy=0.1;K.sfx('jump');}}
K.on('Space',jump);K.on('KeyX',jump);
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'▲',k:'ArrowUp',pos:'r'},{l:'▼',k:'ArrowDown',pos:'r'},{l:'⤒',k:'Space',pos:'r'}]);
function girder(i){const s=span(i);ctx.fillStyle='#ff3d6e';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(s[0],sy(i,s[0]));ctx.lineTo(s[1],sy(i,s[1]));ctx.lineTo(s[1],sy(i,s[1])+16);ctx.lineTo(s[0],sy(i,s[0])+16);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#8a1030';ctx.lineWidth=2;for(let x=s[0];x<s[1]-16;x+=20){ctx.beginPath();ctx.moveTo(x,sy(i,x)+16);ctx.lineTo(x+10,sy(i,x+10));ctx.lineTo(x+20,sy(i,x+20)+16);ctx.stroke();}}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);ctx.fillStyle='#1d1b3a';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.06)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  LAD.forEach(([g,x])=>{const y1=sy(g+1,x)+16,y2=sy(g,x);ctx.strokeStyle='#00d1ff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-11,y1);ctx.lineTo(x-11,y2);ctx.moveTo(x+11,y1);ctx.lineTo(x+11,y2);for(let y=y1+8;y<y2;y+=14){ctx.moveTo(x-11,y);ctx.lineTo(x+11,y);}ctx.stroke();});
  for(let i=0;i<NG;i++)girder(i);
  const ax=80,ay=sy(NG-1,80);ctx.save();ctx.translate(ax,ay-38);const ar=ape>0?-0.5:0;ctx.fillStyle='#7a4a24';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,30,34,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#e8b98a';ctx.beginPath();ctx.ellipse(0,6,18,16,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-8,-8,3,0,7);ctx.arc(8,-8,3,0,7);ctx.fill();
  ctx.save();ctx.rotate(ar);ctx.fillStyle='#7a4a24';ctx.fillRect(22,-30,12,40);ctx.strokeRect(22,-30,12,40);ctx.restore();ctx.restore();
  const hx=60,hy=sy(NG-1,60)-120;ctx.fillStyle='#ffd23f';K.rr(ctx,20,hy+40,120,14,6);ctx.fill();ctx.stroke();ctx.font='40px sans-serif';ctx.textAlign='center';ctx.fillText('👸',hx+20,hy+28);if(Math.sin(t*4)>0)K.text(ctx,'¡Socorro!',hx+90,hy+5,18,'#fff');
  bar.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.rot);ctx.fillStyle='#c97a2b';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='#6b3a10';ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.moveTo(0,-14);ctx.lineTo(0,14);ctx.stroke();ctx.restore();});
  if(pl&&(deadT<=0||deadT%0.2<0.1)){const py=pl.climb?pl.cy:sy(pl.g,pl.x)-pl.jy;ctx.save();ctx.translate(pl.x,py);ctx.scale(pl.f,1);const lg=Math.sin(pl.w)*6;ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-4,-12);ctx.lineTo(-4-lg,0);ctx.moveTo(4,-12);ctx.lineTo(4+lg,0);ctx.stroke();
    ctx.fillStyle='#2b59c3';K.rr(ctx,-10,-30,20,20,5);ctx.fill();ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-38,9,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ff3d3d';ctx.beginPath();ctx.arc(0,-42,10,Math.PI,0);ctx.fill();ctx.fillRect(0,-44,14,4);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(4,-38,1.8,0,7);ctx.fill();ctx.restore();}
  K.drawParts(ctx);ctx.restore();K.text(ctx,'Nivel '+lvl+' · '+score+' pts · '+'❤️'.repeat(Math.max(0,lives)),300,30,24,'#fff');if(winT>0)K.text(ctx,'¡RESCATE!',300,430,64,'#ffd23f');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🛢️',title:'Barriles Rodantes',text:'Un gorila gruñón lanza barriles desde lo alto de la obra. Sube por las escaleras hasta arriba para rescatar a la princesa. Salta los barriles para ganar puntos, y ojo, que algunos bajan por las escaleras.',onPlay:reset,hint:'← → mover · ↑ ↓ escaleras · Espacio saltar'});
window.__g={get state(){return state;},get pl(){return pl;},get bar(){return bar;},jump};
})();
