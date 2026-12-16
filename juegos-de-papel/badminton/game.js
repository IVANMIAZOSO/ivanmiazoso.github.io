// Volante Loco — bádminton lateral contra la máquina, a 11 puntos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const G=520,FL=470,NX=480,NH=120;let P,A,sh,state='menu',t=0,sc,serve,pause,lastHit;
function pl(x,c){return{x,y:FL,vy:0,c,sw:0};}
function reset(){P=pl(220,'#ff6b6b');A=pl(740,'#4dabf7');sc=[0,0];serve=0;state='play';newPoint();}
function newPoint(){pause=0.9;P.x=220;A.x=740;sh={x:serve===0?230:730,y:300,vx:0,vy:0,live:false};lastHit=-1;}
function hit(who,p){const toR=who===0;const dx=Math.abs(sh.x-p.x);const pow=K.rnd(0.9,1.1);let vx=(toR?1:-1)*(330+Math.random()*170)*pow,vy=-(420+Math.random()*120);
  if(sh.y<FL-150&&Math.random()<(who===0?0.6:0.35)){vx*=1.5;vy=60;} // remate si está alto
  sh.vx=vx;sh.vy=vy;sh.live=true;lastHit=who;p.sw=0.25;K.tone(who?520:700,0.05,'square',0.1);K.burst(sh.x,sh.y,6,['#fff'],120,0.3,3);}
function jump(p){if(p.y>=FL)p.vy=-560;}
function swing(){if(state!=='play'||!K.playing)return;if(pause>0&&serve===0&&!sh.live){hit(0,P);pause=0;return;}P.sw=0.25;if(Math.hypot(sh.x-P.x,sh.y-(P.y-70))<90&&lastHit!==0)hit(0,P);}
K.on('Space',swing);K.on('KeyX',swing);K.on('ArrowUp',()=>jump(P));K.on('KeyW',()=>jump(P));
let tx=null;cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.x<NX){tx=p.x;if(p.y<250)jump(P);swing();}});cv.addEventListener('pointermove',e=>{if(e.buttons&&tx!=null){const p=K.pos(e);if(p.x<NX)tx=p.x;}});window.addEventListener('pointerup',()=>tx=null);
function point(w){sc[w]++;serve=w;K.sfx(w===0?'coin':'bad');if(sc[w]>=11&&sc[w]-sc[1-w]>=2||sc[w]>=15){state='over';const r=K.best('volante',sc[0]-sc[1]);setTimeout(()=>K.menu({big:'🏸',title:w===0?'¡Has ganado '+sc[0]+'–'+sc[1]+'!':'Pierdes '+sc[0]+'–'+sc[1],text:w===0?(r.record?'¡Tu victoria más amplia!':'¡Gran partido!'):'Pulsa justo cuando el volante pase cerca de tu raqueta.',btn:'↻ Otro partido',onPlay:reset}),900);return;}newPoint();}
function phys(p,dt,lo,hi){p.vy+=1500*dt;p.y+=p.vy*dt;if(p.y>FL){p.y=FL;p.vy=0;}p.x=K.clamp(p.x,lo,hi);p.sw=Math.max(0,p.sw-dt);}
function update(dt){let mv=(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0);if(tx!=null&&!mv)mv=Math.abs(tx-P.x)>10?Math.sign(tx-P.x):0;P.x+=mv*330*dt;phys(P,dt,40,NX-30);
  // IA: predice dónde caerá
  let ax=740;if(sh.live&&sh.vx>0){let x=sh.x,y=sh.y,vx=sh.vx,vy=sh.vy;for(let i=0;i<200&&y<FL-70;i++){vy+=700/60;vx*=1-1.6/60;vy*=1-1.6/60;x+=vx/60;y+=vy/60;}ax=K.clamp(x+18,NX+40,920);}else if(sh.live)ax=700;
  A.x+=K.clamp(ax-A.x,-290*dt,290*dt);phys(A,dt,NX+30,920);if(sh.live&&sh.x>NX&&lastHit!==1&&Math.hypot(sh.x-A.x,sh.y-(A.y-70))<70&&Math.random()<0.93){if(sh.y<FL-200&&A.y>=FL&&Math.random()<.3)jump(A);hit(1,A);}
  if(pause>0){pause-=dt;if(pause<=0&&serve===1)hit(1,A);if(!sh.live){sh.x=(serve?A:P).x+(serve?-30:30);sh.y=(serve?A:P).y-90;}return;}
  if(!sh.live){sh.x=P.x+30;sh.y=P.y-90;return;}
  sh.vy+=700*dt;sh.vx*=1-1.6*dt;sh.vy*=1-1.6*dt;const ox=sh.x;sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;
  if((ox-NX)*(sh.x-NX)<=0&&sh.y>FL-NH){sh.x=ox;sh.vx*=-0.2;}
  if(sh.y>=FL){sh.live=false;const side=sh.x<NX?0:1;const out=sh.x<20||sh.x>940;point(out?(lastHit===0?1:0):(side===0?1:0));}}
function racket(p,dir){const x=p.x,y=p.y;ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(x,FL+6,26,6,0,0,7);ctx.fill();ctx.fillStyle=p.c;K.rr(ctx,x-16,y-70,32,46,10);ctx.fill();ctx.fillStyle='#3d3d3d';ctx.fillRect(x-12,y-26,8,26);ctx.fillRect(x+4,y-26,8,26);ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(x,y-84,15,0,7);ctx.fill();
  const a=p.sw>0?(-1.6+(0.25-p.sw)*10)*dir:-0.6*dir;const hx=x+dir*14,hy=y-60;ctx.save();ctx.translate(hx,hy);ctx.rotate(a);ctx.strokeStyle='#6d6875';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-40);ctx.stroke();ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,-56,13,18,0,0,7);ctx.stroke();ctx.restore();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ffd6e0');g.addColorStop(1,'#c1fba4');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);ctx.fillStyle='#74c69d';ctx.fillRect(0,FL,960,70);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(20,FL+2);ctx.lineTo(940,FL+2);ctx.stroke();
  ctx.fillStyle='#6d6875';ctx.fillRect(NX-3,FL-NH-10,6,NH+10);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(NX-2,FL-NH-10,4,50);ctx.strokeStyle='rgba(61,61,61,.4)';for(let y=FL-NH-10;y<FL-NH+40;y+=8){ctx.beginPath();ctx.moveTo(NX-2,y);ctx.lineTo(NX+2,y);ctx.stroke();}
  if(!P)return;racket(P,1);racket(A,-1);const ang=Math.atan2(sh.vy,sh.vx||0.01);ctx.save();ctx.translate(sh.x,sh.y);ctx.rotate(sh.live?ang:Math.PI/2);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-16,-9);ctx.lineTo(0,-4);ctx.lineTo(0,4);ctx.lineTo(-16,9);ctx.fill();ctx.strokeStyle='#adb5bd';ctx.stroke();ctx.fillStyle='#e63946';ctx.beginPath();ctx.arc(3,0,5,0,7);ctx.fill();ctx.restore();
  K.text(ctx,sc[0]+'',380,60,56,'#ff6b6b');K.text(ctx,sc[1]+'',580,60,56,'#4dabf7');K.text(ctx,'–',480,60,40,'#3d3d3d');if(pause>0&&serve===0&&!sh.live)K.text(ctx,'Toca / Espacio para sacar',480,130,22,'#3d3d3d');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'🏸',title:'Volante Loco',text:'Muévete por tu lado de la pista y pulsa para golpear cuando el volante pase cerca de la raqueta. Si el volante está alto, ¡rematas! Gana quien llegue a 11 con dos de ventaja.',onPlay:reset,hint:'←→ mover · ↑ saltar · Espacio golpear · en móvil toca tu lado'});
window.__g={get state(){return state;},get sc(){return sc;},get sh(){return sh;},get P(){return P;},swing};
})();
