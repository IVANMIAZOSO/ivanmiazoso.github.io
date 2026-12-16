// Mazmorra de Cartón — aventura por turnos: baja pisos, lucha y encuentra pociones. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=9,S=60,OX=30,OY=170;let state='menu',t=0,map,P,mons,items,stair,floor,log,shake=0;
function gen(){map=Array.from({length:N},()=>Array(N).fill(0));for(let i=0;i<N;i++){map[0][i]=map[N-1][i]=map[i][0]=map[i][N-1]=1;}const walls=6+floor;for(let k=0;k<walls;k++){map[K.ri(1,N-2)][K.ri(1,N-2)]=1;}
  const free=()=>{for(let k=0;k<200;k++){const x=K.ri(1,N-2),y=K.ri(1,N-2);if(!map[y][x]&&!(P&&P.x===x&&P.y===y)&&!mons.some(m=>m.x===x&&m.y===y)&&!items.some(i=>i.x===x&&i.y===y)&&!(stair&&stair.x===x&&stair.y===y))return{x,y};}return{x:1,y:1};};
  mons=[];items=[];stair=null;map[1][1]=0;P.x=1;P.y=1;stair=free();// asegurar que hay camino
  if(!reach(stair)){floor--;return gen2();}
  const nm=2+Math.floor(floor/2);for(let i=0;i<nm;i++){const f=free();const k=Math.random()<Math.min(.5,floor*0.08)?'ogro':Math.random()<.5?'murcielago':'slime';mons.push({...f,k,hp:k==='ogro'?6+floor:k==='slime'?3+floor:2+floor,atk:k==='ogro'?3:1+Math.floor(floor/3),e:k==='ogro'?'👹':k==='slime'?'🟢':'🦇'});}
  for(let i=0;i<1+(floor%2);i++){const f=free();items.push({...f,k:Math.random()<.6?'pocion':'espada'});}}
function gen2(){floor++;gen();}
function reach(g){const seen=new Set(['1,1']),q=[[1,1]];while(q.length){const[x,y]=q.shift();if(x===g.x&&y===g.y)return true;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(!map[ny][nx]&&!seen.has(nx+','+ny)){seen.add(nx+','+ny);q.push([nx,ny]);}}}return false;}
function reset(){P={x:1,y:1,hp:10,max:10,atk:2,gold:0};floor=1;log='Encuentra la escalera 🪜';mons=[];items=[];stair=null;gen();state='play';}
function move(dx,dy){if(state!=='play'||!K.playing)return;const nx=P.x+dx,ny=P.y+dy;if(map[ny][nx])return;const m=mons.find(m=>m.x===nx&&m.y===ny);
  if(m){m.hp-=P.atk;K.tone(220,.06,'square',.1);K.burst(OX+nx*S+30,OY+ny*S+30,8,['#ff7a6b','#fff'],120,.4,4);if(m.hp<=0){mons=mons.filter(x=>x!==m);P.gold+=5*floor;log='¡Derrotas al '+m.k+'!';K.sfx('coin');}else log='Golpeas al '+m.k+' ('+m.hp+' ❤)';}
  else{P.x=nx;P.y=ny;K.tone(330,.03,'triangle',.04);const it=items.find(i=>i.x===nx&&i.y===ny);if(it){items=items.filter(i=>i!==it);if(it.k==='pocion'){P.hp=Math.min(P.max,P.hp+5);log='Poción: +5 ❤';}else{P.atk++;log='¡Espada mejor! Ataque '+P.atk;}K.sfx('coin');}
    if(stair.x===nx&&stair.y===ny){floor++;P.max++;P.hp=Math.min(P.max,P.hp+2);log='Piso '+floor+'…';K.sfx('win');gen();return;}}
  mons.forEach(m=>{if(m.k==='murcielago'&&Math.random()<.4){const d=[[1,0],[-1,0],[0,1],[0,-1]][K.ri(0,3)];step(m,d[0],d[1]);return;}if(m.k==='ogro'&&(t*10|0)%2&&Math.random()<.5)return;const ddx=Math.sign(P.x-m.x),ddy=Math.sign(P.y-m.y);if(Math.abs(P.x-m.x)+Math.abs(P.y-m.y)===1){P.hp-=m.atk;shake=0.2;K.sfx('hit');log='¡El '+m.k+' te golpea! −'+m.atk;}else if(!step(m,ddx,0))step(m,0,ddy);});
  if(P.hp<=0){state='over';K.sfx('lose');const r=K.best('mazmorra',floor);setTimeout(()=>K.menu({big:'🗝️',title:'Caíste en el piso '+floor,text:'Oro: '+P.gold+'. '+(r.record?'¡Récord de profundidad!':'Récord: piso '+r.best),btn:'↻ Nueva aventura',onPlay:reset}),700);}}
function step(m,dx,dy){if(!dx&&!dy)return false;const nx=m.x+dx,ny=m.y+dy;if(map[ny][nx]||(P.x===nx&&P.y===ny)||mons.some(o=>o.x===nx&&o.y===ny)||(stair.x===nx&&stair.y===ny))return false;m.x=nx;m.y=ny;return true;}
K.on('ArrowLeft',()=>move(-1,0));K.on('ArrowRight',()=>move(1,0));K.on('ArrowUp',()=>move(0,-1));K.on('ArrowDown',()=>move(0,1));K.on('KeyA',()=>move(-1,0));K.on('KeyD',()=>move(1,0));K.on('KeyW',()=>move(0,-1));K.on('KeyS',()=>move(0,1));
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);const gx=Math.floor((p.x-OX)/S),gy=Math.floor((p.y-OY)/S);if(gx>=0&&gy>=0&&gx<N&&gy<N){const dx=gx-P.x,dy=gy-P.y;if(Math.abs(dx)>=Math.abs(dy)&&dx)move(Math.sign(dx),0);else if(dy)move(0,Math.sign(dy));return;}
  if(p.y>740){const cx=300;if(p.x<cx-60)move(-1,0);else if(p.x>cx+60)move(1,0);else if(p.y<795)move(0,-1);else move(0,1);}});
function draw(dt){K.base();if(shake>0){shake-=dt||.016;ctx.translate((Math.random()-.5)*8,(Math.random()-.5)*8);}ctx.fillStyle='#3d2c2e';ctx.fillRect(-20,-20,640,900);if(!map)return;
  K.text(ctx,'Piso '+floor+' · ⚔️ '+P.atk+' · 🪙 '+P.gold,300,40,24,'#fff3c4');for(let i=0;i<P.max;i++)K.text(ctx,i<P.hp?'❤️':'🖤',300-(P.max-1)*13+i*26,85,20,'#000');K.text(ctx,log,300,130,19,'#ffd9cf');
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=OX+x*S,Y=OY+y*S;if(map[y][x]){ctx.fillStyle='#b08968';K.rr(ctx,X+2,Y+2,S-4,S-4,8);ctx.fill();ctx.fillStyle='#ddb892';K.rr(ctx,X+2,Y+2,S-4,S-14,8);ctx.fill();}else{ctx.fillStyle=(x+y)%2?'#e9d8c4':'#f3e5d2';ctx.fillRect(X,Y,S,S);}}
  K.text(ctx,'🪜',OX+stair.x*S+30,OY+stair.y*S+30,36,'#000');items.forEach(i=>K.text(ctx,i.k==='pocion'?'🧪':'🗡️',OX+i.x*S+30,OY+i.y*S+30,32,'#000'));mons.forEach(m=>K.text(ctx,m.e,OX+m.x*S+30,OY+m.y*S+30+Math.sin(t*4+m.x)*2,36,'#000'));
  K.text(ctx,'🧝',OX+P.x*S+30,OY+P.y*S+28,40,'#000');
  [[300,770,'▲'],[300,820,'▼'],[200,795,'◀'],[400,795,'▶']].forEach(([x,y,l])=>{ctx.fillStyle='rgba(255,243,196,.85)';K.rr(ctx,x-50,y-22,100,44,12);ctx.fill();K.text(ctx,l,x,y,24,'#3d2c2e');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,200);draw(dt);});
K.menu({big:'🗝️',title:'Mazmorra de Cartón',text:'Cada vez que te mueves, los monstruos también se mueven. Choca contra ellos para atacar, recoge pociones 🧪 y espadas 🗡️ y baja por la escalera 🪜. ¿Hasta qué piso llegarás?',onPlay:reset,hint:'Flechas, deslizar o tocar casilla'});
window.__g={get state(){return state;},get P(){return P;},get floor(){return floor;},move};
})();
