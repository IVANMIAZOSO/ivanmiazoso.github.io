// Espejos de Luz — gira los espejos de madera para llevar el rayo de luz a las bombillas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=6,S=80,X0=60,Y0=200;
let state='menu',t=0,grid,src,lamps,level,moves,path,lit;
function gen(){grid=[];for(let i=0;i<N*N;i++)grid.push(0);src={x:-1,y:K.ri(0,N-1),d:0};
  // construir un camino de solución y colocar espejos
  let x=0,y=src.y,d=0;const sol=[];let steps=0,turns=0;const need=2+Math.min(4,level);lamps=[];
  const vis=new Set();while(steps<40){if(x<0||x>=N||y<0||y>=N)break;if(vis.has(y*N+x)&&!grid[y*N+x]&&steps>0){}const fresh=!vis.has(y*N+x);vis.add(y*N+x);if(fresh&&Math.random()<.35&&turns<need+2&&!grid[y*N+x]){const m=Math.random()<.5?1:2;grid[y*N+x]=m;sol.push(y*N+x);d=refl(d,m);turns++;}
    const dx=[1,0,-1,0][d],dy=[0,1,0,-1][d];const nx=x+dx,ny=y+dy;if(nx<0||nx>=N||ny<0||ny>=N){break;}if(vis.has(ny*N+nx))break;x=nx;y=ny;steps++;if(steps%4===0&&lamps.length<2&&!grid[y*N+x])lamps.push(y*N+x);}
  if(!lamps.length||!lamps.includes(y*N+x)&&!grid[y*N+x])lamps.push(y*N+x);lamps=[...new Set(lamps)].filter(i=>!grid[i]).slice(0,3);if(!lamps.length){gen();return;}
  for(let k=0;k<2+level;k++){const i=K.ri(0,N*N-1);if(!grid[i]&&!lamps.includes(i)&&!vis.has(i))grid[i]=K.ri(1,2);}
  // desordenar espejos
  grid=grid.map(v=>v?(Math.random()<.6?3-v:v):0);trace();if(lit===lamps.length)gen();}
function refl(d,m){// m=1 '/' , m=2 '\'
  if(m===1)return[3,2,1,0][d];return[1,0,3,2][d];}
function trace(){path=[];let x=src.x,y=src.y,d=0;const seen=new Set();const hit=new Set();for(let s=0;s<80;s++){x+=[1,0,-1,0][d];y+=[0,1,0,-1][d];if(x<0||x>=N||y<0||y>=N){path.push([x,y]);break;}path.push([x,y]);const i=y*N+x;if(lamps.includes(i))hit.add(i);if(grid[i])d=refl(d,grid[i]);const key=i+'_'+d;if(seen.has(key))break;seen.add(key);}lit=hit.size;return hit;}
function reset(){level=1;moves=0;gen();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const cx=Math.floor((p.x-X0)/S),cy=Math.floor((p.y-Y0)/S);if(cx<0||cy<0||cx>=N||cy>=N)return;const i=cy*N+cx;if(!grid[i])return;grid[i]=3-grid[i];moves++;K.tone(400+cx*30,.05,'triangle',.08);trace();if(lit===lamps.length){K.sfx('win');K.burst(300,440,30,['#ffd166','#fff3b0'],220,.7,6);level++;setTimeout(gen,1000);}});
function draw(){K.base();ctx.fillStyle='#3d2314';ctx.fillRect(0,0,600,860);if(!grid)return;K.text(ctx,'Espejos de Luz',300,60,34,'#ffd166');K.text(ctx,'Nivel '+level+' · bombillas '+lit+'/'+lamps.length+' · giros '+moves,300,110,18,'#f1e3cf');
  ctx.fillStyle='#7f5539';K.rr(ctx,X0-14,Y0-14,N*S+28,N*S+28,18);ctx.fill();for(let i=0;i<N*N;i++){const x=X0+(i%N)*S,y=Y0+Math.floor(i/N)*S;ctx.fillStyle=(i+Math.floor(i/N))%2?'#b08968':'#c39b77';ctx.fillRect(x,y,S,S);}
  const hit=new Set();ctx.strokeStyle='rgba(255,230,120,.9)';ctx.lineWidth=6;ctx.shadowColor='#ffd166';ctx.shadowBlur=16;ctx.beginPath();ctx.moveTo(X0-14,Y0+src.y*S+S/2);path.forEach(([x,y])=>{ctx.lineTo(X0+x*S+S/2,Y0+y*S+S/2);});ctx.stroke();ctx.shadowBlur=0;path.forEach(([x,y])=>hit.add(y*N+x));
  for(let i=0;i<N*N;i++){const x=X0+(i%N)*S+S/2,y=Y0+Math.floor(i/N)*S+S/2;if(grid[i]){ctx.save();ctx.translate(x,y);ctx.rotate(grid[i]===1?-Math.PI/4:Math.PI/4);ctx.fillStyle='#5e3b1f';K.rr(ctx,-34,-8,68,16,5);ctx.fill();ctx.fillStyle='#caf0f8';ctx.fillRect(-30,-4,60,5);ctx.restore();}
    if(lamps.includes(i)){const on=hit.has(i);ctx.fillStyle=on?'#ffd166':'#6c584c';ctx.beginPath();ctx.arc(x,y-6,20,0,7);ctx.fill();if(on){ctx.fillStyle='rgba(255,209,102,.3)';ctx.beginPath();ctx.arc(x,y-6,34+Math.sin(t*6)*3,0,7);ctx.fill();}ctx.fillStyle='#adb5bd';ctx.fillRect(x-9,y+12,18,12);}}
  ctx.fillStyle='#e63946';K.rr(ctx,X0-50,Y0+src.y*S+S/2-18,40,36,8);ctx.fill();K.text(ctx,'🔦',X0-30,Y0+src.y*S+S/2,22,'#000');
  K.text(ctx,'Toca un espejo para girarlo',300,760,20,'#f1e3cf');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🔦',title:'Espejos de Luz',text:'La linterna lanza un rayo de luz. Toca los espejos de madera para girarlos (/ o \\) y desviar el rayo hasta encender todas las bombillas del nivel.',onPlay:reset,hint:'Toca los espejos'});
window.__g={get state(){return state;},get lit(){return lit;},get lamps(){return lamps;}};
})();
