// Topo Excavador — cava hacia abajo, recoge gemas y no te quedes bajo una roca que cae. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const W=10,S=60;
let state='menu',t=0,g,px,py,score,depth,fall,air;
function row(y){const r=[];for(let x=0;x<W;x++){const v=Math.random();r.push(y<3?(y===2?1:0):v<.12?3:v<.2?2:1);}return r;}// 0 vacío,1 tierra,2 roca,3 gema
function reset(){g=[];for(let y=0;y<16;y++)g.push(row(y));px=5;py=1;g[1][5]=0;score=0;depth=0;fall=0;air=20;state='play';}
function mv(dx,dy){if(state!=='play'||!K.playing)return;const nx=px+dx,ny=py+dy;if(nx<0||nx>=W||ny<0)return;while(g.length<=ny+12)g.push(row(g.length));const c=g[ny][nx];if(c===2)return;if(c===3){score+=5;air=Math.min(20,air+3);K.sfx('coin');K.burst(nx*S+S/2,(ny-depth)*S+S/2+120,10,['#4cc9f0','#ff5d8f'],140,.4,4);}else if(c===1)K.noise(.04,.03,600);g[ny][nx]=0;px=nx;py=ny;if(py-depth>7)depth=py-7;}
K.on('ArrowLeft',()=>mv(-1,0));K.on('ArrowRight',()=>mv(1,0));K.on('ArrowDown',()=>mv(0,1));K.on('ArrowUp',()=>mv(0,-1));
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);const sx=px*S+S/2,sy=(py-depth)*S+S/2+120;const dx=p.x-sx,dy=p.y-sy;if(Math.abs(dx)>Math.abs(dy))mv(Math.sign(dx),0);else mv(0,Math.sign(dy));});
function update(dt){air-=dt;fall+=dt;if(fall>.35){fall=0;for(let y=g.length-2;y>=depth;y--)for(let x=0;x<W;x++)if(g[y][x]===2&&g[y+1][x]===0){if(x===px&&y+1===py){over('¡Te ha caído una roca encima!');return;}g[y+1][x]=2;g[y][x]=0;}}
  score=Math.max(score,0);if(air<=0)over('¡Se te acabó el aire! Las gemas dan aire.');}
function over(m){if(state!=='play')return;state='over';K.sfx('lose');K.shake(8,.3);const s=score+py;const r=K.best('topo-excavador',s);setTimeout(()=>K.menu({big:'🐹',title:s+' puntos',text:m+' Un punto por metro y 5 por gema. Las rocas caen si cavas debajo: apártate. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Cavar otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#bde0fe';ctx.fillRect(-20,-20,640,900);if(!g)return;
  for(let y=depth;y<depth+13&&y<g.length;y++)for(let x=0;x<W;x++){const c=g[y][x],X=x*S,Y=(y-depth)*S+120;if(y<2&&c===0)continue;ctx.fillStyle=c===0?'#5e3b1f':'#9c6644';ctx.fillRect(X,Y,S,S);if(c===1){ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.arc(X+15,Y+20,5,0,7);ctx.arc(X+42,Y+40,4,0,7);ctx.fill();}if(c===2){ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.arc(X+30,Y+30,26,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(X+22,Y+20,8,0,7);ctx.fill();}if(c===3)K.text(ctx,'💎',X+30,Y+30,34,'#000');}
  const X=px*S+S/2,Y=(py-depth)*S+S/2+120;ctx.fillStyle='#6d597a';ctx.beginPath();ctx.ellipse(X,Y,24,22,0,0,7);ctx.fill();ctx.fillStyle='#ffafcc';ctx.beginPath();ctx.arc(X,Y+6,7,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(X-9,Y-6,3,0,7);ctx.arc(X+9,Y-6,3,0,7);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.4)';K.rr(ctx,100,20,400,24,10);ctx.fill();ctx.fillStyle=air<6?'#ef233c':'#4cc9f0';ctx.fillRect(104,24,392*air/20,16);K.text(ctx,'aire',300,32,14,'#fff');K.text(ctx,py+' m · 💎 '+score/5,300,80,26,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🐹',title:'Topo Excavador',text:'Toca al lado del topo (o usa las flechas) para cavar en esa dirección. Baja todo lo que puedas y recoge gemas, que te dan aire. Las rocas grises no se pueden cavar y caen si quitas la tierra de debajo: ¡que no te pillen!',onPlay:reset,hint:'Toca para cavar'});
window.__g={get state(){return state;},get py(){return py;},mv};
})();
