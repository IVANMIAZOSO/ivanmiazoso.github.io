// Bola en Caída — gira la torre para que la bola baje por los huecos sin tocar lo rojo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
const GAP=150,SEG=12;let rings,rot,ball,cam,score,state='menu',t=0,combo,drag=null,lvl,hue;
function mkRing(i){const segs=[];const gap=K.ri(0,SEG-1),gw=i<3?3:K.ri(1,2);for(let s=0;s<SEG;s++){let k=0;let d=(s-gap+SEG)%SEG;if(d<gw)k=0;else k=(Math.random()<Math.min(0.12+i*0.012,0.35))?2:1;segs.push(k);}return {y:300+i*GAP,segs,broken:false,bt:0};}
function reset(){rings=[];for(let i=0;i<60;i++)rings.push(mkRing(i));rings[0].segs=rings[0].segs.map(k=>k===2?1:k);rot=0;ball={y:200,vy:0};cam=0;score=0;combo=0;state='play';hue=K.ri(0,360);}
function segAt(r){const a=((-rot)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);const ang=(Math.PI/2+a)%(Math.PI*2);return Math.floor(ang/(Math.PI*2)*SEG)%SEG;}
function step(dt){if(K.down('ArrowLeft','KeyA'))rot-=3.2*dt;if(K.down('ArrowRight','KeyD'))rot+=3.2*dt;ball.vy+=1500*dt;ball.y+=ball.vy*dt;
  for(const r of rings){if(r.broken){r.bt+=dt;continue;}if(ball.y+14>=r.y&&ball.y+14-ball.vy*dt<r.y+4&&ball.vy>0){const k=r.segs[segAt(r)];if(k===0){r.broken=true;combo++;score+=combo;K.tone(400+combo*60,0.06,'square',0.08);K.burst(270,r.y-cam,14,['hsl('+hue+',90%,60%)','#fff'],220,0.5,5);}
    else if(combo>=3){r.broken=true;score+=combo*2;combo=0;K.sfx('boom');K.shake(10);K.burst(270,r.y-cam,30,['#ff3d6e','#ffd23f'],300,0.7,6);}
    else if(k===2){state='over';K.sfx('lose');K.shake(12);const b=K.best('helix',score);setTimeout(()=>K.menu({big:'🟠',title:'¡Has tocado la zona roja!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),600);return;}
    else{ball.y=r.y-14;ball.vy=-560;combo=0;K.tone(220,0.06,'sine',0.15);}}}
  const last=rings[rings.length-1];if(last.y-ball.y<GAP*20)rings.push(mkRing(rings.length));while(rings.length&&rings[0].y<cam-200)rings.shift();cam+=(ball.y-260-cam)*Math.min(1,dt*8);}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;drag=K.pos(e).x;});window.addEventListener('pointermove',e=>{if(drag==null||!K.playing)return;const x=K.pos(e).x;rot+=(x-drag)*0.012;drag=x;});window.addEventListener('pointerup',()=>drag=null);
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'hsl('+hue+',60%,25%)');g.addColorStop(1,'hsl('+(hue+60)+',60%,12%)');ctx.fillStyle=g;ctx.fillRect(0,0,540,860);if(!rings)return;ctx.save();K.applyShake(ctx,0.016);
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(255,0,30,860);
  for(const r of rings){const y=r.y-cam;if(y<-60||y>920)continue;const off=r.broken?r.bt*300:0;ctx.globalAlpha=r.broken?Math.max(0,1-r.bt*2):1;
    for(let s=0;s<SEG;s++){const k=r.segs[s];if(k===0)continue;const a0=s/SEG*Math.PI*2+rot-Math.PI/2+Math.PI/2,a1=a0+Math.PI*2/SEG-0.03;const front=Math.sin((a0+a1)/2)>0;
      ctx.fillStyle=k===2?'#ff2d55':front?'hsl('+hue+',85%,62%)':'hsl('+hue+',60%,40%)';ctx.beginPath();ctx.ellipse(270,y+off,190,46,0,a0,a1);ctx.ellipse(270,y+off+12,110,26,0,a1,a0,true);ctx.closePath();ctx.fill();}
    ctx.globalAlpha=1;}
  const by=ball.y-cam+34;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(270,by+16,14,4,0,0,7);ctx.fill();const bg=ctx.createRadialGradient(265,by-5,2,270,by,16);bg.addColorStop(0,'#fff');bg.addColorStop(1,combo>=3?'#ff7a00':'#ffd23f');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(270,by,14,0,7);ctx.fill();
  if(combo>=3){K.burst(270,by,2,['#ff7a00','#ffd23f'],80,0.3,4);}K.drawParts(ctx);ctx.restore();K.text(ctx,String(score),270,60,50,'#fff');if(combo>=3)K.text(ctx,'¡FUEGO! x'+combo,270,110,26,'#ffb000');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,400);draw();});reset();state='menu';
K.menu({big:'🌀',title:'Bola en Caída',text:'Gira la torre para que la bola caiga por los huecos de cada piso. Las zonas rojas acaban la partida… salvo si caes 3 pisos seguidos: entonces la bola va en llamas y rompe lo que toque.',onPlay:reset,hint:'Arrastra a izquierda/derecha · flechas ← →'});
window.__g={get state(){return state;},get score(){return score;},get ball(){return ball;},set rot(v){rot=v;}};
})();
