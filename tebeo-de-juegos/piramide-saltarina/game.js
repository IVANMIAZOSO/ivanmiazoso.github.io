// Pirámide Saltarina — salta de cubo en cubo para pintarlos todos, sin caerte ni chocar. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=7,CW=76,TH=38,SH=44,OY=170;const PAL=[['#ffd8a8','#ff5a5f','#ffd23f'],['#bde7ff','#9b30ff','#3dff8b'],['#ffe0f0','#00b3a7','#ff7f11']];
let cubes,pl,en,state='menu',t=0,lvl,score,lives,deadT=0,winT=0,spawnT=0,need;
const pos=(r,c)=>({x:300+(c-r/2)*CW,y:OY+r*(TH+SH-26)});
function reset(){lvl=1;score=0;lives=3;build();state='play';}
function build(){need=lvl>=3?2:1;cubes=[];for(let r=0;r<N;r++){cubes.push([]);for(let c=0;c<=r;c++)cubes[r].push(0);}pl={r:0,c:0,fr:null,t:1,fall:0};en=[];spawnT=2.5;deadT=0;winT=0;}
function hop(dr,dc){if(state!=='play'||!K.playing||pl.t<1||deadT>0||winT>0)return;const r=pl.r+dr,c=pl.c+dc;pl.fr={r:pl.r,c:pl.c};pl.r=r;pl.c=c;pl.t=0;K.sfx('jump');}
function land(){const{r,c}=pl;if(r<0||r>=N||c<0||c>r){pl.fall=1;die();return;}if(cubes[r][c]<need){cubes[r][c]++;score+=25;K.tone(500+cubes[r][c]*200,0.08,'square',0.1);}
  if(cubes.every(row=>row.every(v=>v>=need))){winT=2.2;score+=500+lvl*100;K.sfx('win');}}
function die(){deadT=1.8;lives--;K.sfx('lose');K.shake(10,0.4);}
function ePos(e){const k=Math.min(1,e.t),a=pos(e.fr.r,e.fr.c),b=pos(e.r,e.c);return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k-Math.sin(k*Math.PI)*40};}
function update(dt){if(deadT>0){deadT-=dt;if(deadT<=0){if(lives<=0){state='over';const r=K.best('piramide',score);K.menu({big:'🔺',title:'¡Fin de la partida!',text:'Nivel '+lvl+' · Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Jugar otra vez',onPlay:reset});}else{pl={r:0,c:0,fr:null,t:1,fall:0};en=[];spawnT=2;}}return;}
  if(winT>0){winT-=dt;if(winT<=0){lvl++;build();}return;}
  if(pl.t<1){pl.t+=dt*3.2;if(pl.t>=1){pl.t=1;land();}}
  spawnT-=dt;if(spawnT<=0){spawnT=Math.max(1.4,3.6-lvl*0.3);const snake=lvl>=2&&!en.some(e=>e.s)&&Math.random()<0.5;en.push({r:0,c:0,fr:{r:-1,c:0},t:0,s:snake,wait:0.4});}
  en.forEach(e=>{if(e.t<1){e.t+=dt*(e.s?2.2:2.6);if(e.t>=1){e.t=1;e.wait=e.s?0.35:0.25;}}else{e.wait-=dt;if(e.wait<=0){e.fr={r:e.r,c:e.c};if(e.s){const opts=[[1,0],[1,1],[-1,-1],[-1,0]].map(([a,b])=>[e.r+a,e.c+b]).filter(([r,c])=>r>=0&&r<N&&c>=0&&c<=r);opts.sort((a,b)=>Math.hypot(a[0]-pl.r,a[1]-pl.c)-Math.hypot(b[0]-pl.r,b[1]-pl.c));[e.r,e.c]=opts[0];}else{e.r++;e.c+=Math.random()<0.5?0:1;}e.t=0;}}
    if(e.t>=1&&pl.t>=1&&e.r===pl.r&&e.c===pl.c&&e.r<N)die();});
  en=en.filter(e=>e.r<N+1);}
function cube(r,c){const p=pos(r,c),v=cubes[r][c],pal=PAL[(lvl-1)%3];ctx.strokeStyle='#111';ctx.lineWidth=3;
  ctx.fillStyle=v>=need?pal[2]:v>0?pal[1]:pal[0];ctx.beginPath();ctx.moveTo(p.x,p.y-TH/2);ctx.lineTo(p.x+CW/2,p.y);ctx.lineTo(p.x,p.y+TH/2);ctx.lineTo(p.x-CW/2,p.y);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#4a6bff';ctx.beginPath();ctx.moveTo(p.x-CW/2,p.y);ctx.lineTo(p.x,p.y+TH/2);ctx.lineTo(p.x,p.y+TH/2+SH);ctx.lineTo(p.x-CW/2,p.y+SH);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b3a9b';ctx.beginPath();ctx.moveTo(p.x+CW/2,p.y);ctx.lineTo(p.x,p.y+TH/2);ctx.lineTo(p.x,p.y+TH/2+SH);ctx.lineTo(p.x+CW/2,p.y+SH);ctx.closePath();ctx.fill();ctx.stroke();}
function hero(x,y){ctx.save();ctx.translate(x,y);ctx.fillStyle='#ff9a2e';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-14,16,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(8,-12);ctx.quadraticCurveTo(26,-10,26,0);ctx.lineTo(20,0);ctx.quadraticCurveTo(18,-6,6,-4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-4,-20,6,0,7);ctx.arc(6,-20,6,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-2,-20,2.5,0,7);ctx.arc(8,-20,2.5,0,7);ctx.fill();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-8,8);ctx.moveTo(6,0);ctx.lineTo(8,8);ctx.stroke();ctx.restore();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#1d1b3a');g.addColorStop(1,'#5b2a86');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!cubes){ctx.restore();return;}for(let r=0;r<N;r++)for(let c=0;c<=r;c++)cube(r,c);
  en.forEach(e=>{if(e.r>=N&&e.t>=1)return;const p=ePos(e);if(e.s){ctx.fillStyle='#9b30ff';ctx.strokeStyle='#111';ctx.lineWidth=3;for(let i=2;i>=0;i--){ctx.beginPath();ctx.arc(p.x+i*4,p.y-10+i*6,12-i*2,0,7);ctx.fill();ctx.stroke();}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x-4,p.y-14,3,0,7);ctx.arc(p.x+4,p.y-14,3,0,7);ctx.fill();}
    else{ctx.fillStyle='#ff3d3d';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y-12,12,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(p.x-4,p.y-16,4,0,7);ctx.fill();}});
  if(pl){const a=pl.fr?pos(pl.fr.r,pl.fr.c):pos(pl.r,pl.c),b=pos(pl.r,pl.c),k=pl.t;let x=a.x+(b.x-a.x)*k,y=a.y+(b.y-a.y)*k-Math.sin(k*Math.PI)*46;if(pl.fall>0){y+=(1.8-deadT)*500;}if(!(deadT>0&&!pl.fall&&Math.sin(t*30)>0))hero(x,y);}
  K.drawParts(ctx);ctx.restore();K.text(ctx,'Nivel '+lvl+' · '+score+' pts · '+'❤️'.repeat(Math.max(0,lives||0)),300,36,24,'#fff');
  const pal=PAL[(lvl-1)%3];K.text(ctx,'Objetivo:',220,80,20,'#fff');ctx.fillStyle=pal[2];ctx.fillRect(280,68,30,24);ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.strokeRect(280,68,30,24);if(need>1)K.text(ctx,'(2 saltos)',370,80,18,'#fff');
  if(winT>0)K.text(ctx,'¡PIRÁMIDE PINTADA!',300,760,40,'#ffd23f');}
K.on('ArrowUp',()=>hop(-1,0));K.on('KeyW',()=>hop(-1,0));K.on('ArrowLeft',()=>hop(-1,-1));K.on('KeyA',()=>hop(-1,-1));K.on('ArrowDown',()=>hop(1,0));K.on('KeyS',()=>hop(1,0));K.on('ArrowRight',()=>hop(1,1));K.on('KeyD',()=>hop(1,1));
cv.addEventListener('pointerdown',e=>{if(!K.playing||!pl)return;const p=K.pos(e),q=pos(pl.r,pl.c);const right=p.x>q.x,down=p.y>q.y;if(down)hop(1,right?1:0);else hop(-1,right?0:-1);});
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🔺',title:'Pirámide Saltarina',text:'Salta en diagonal de cubo en cubo para cambiar su color. Cuando todos tengan el color del objetivo, pasas de nivel. No saltes fuera de la pirámide y esquiva las bolas rojas. Desde el nivel 2 aparece una serpiente que te persigue.',onPlay:reset,hint:'Toca hacia donde quieres saltar · ↑ ← ↓ → en diagonal'});
window.__g={get state(){return state;},get pl(){return pl;},get cubes(){return cubes;},hop};
})();
