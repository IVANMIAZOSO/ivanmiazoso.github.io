// Pingüino Deslizante — sobre el hielo el pingüino no frena: llévalo hasta el iglú deslizándose de pared en pared. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=8,S=64,X0=44,Y0=200;
let state='menu',t=0,grid,p,goal,anim,level,moves,fish;
function solvable(){const seen=new Set([p.x+','+p.y]),Q=[[p.x,p.y,0]];while(Q.length){const [x,y,d]=Q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let nx=x,ny=y;while(nx+dx>=0&&nx+dx<N&&ny+dy>=0&&ny+dy<N&&!grid[(ny+dy)*N+nx+dx]){nx+=dx;ny+=dy;if(nx===goal.x&&ny===goal.y)return d+1;}const k=nx+','+ny;if(!seen.has(k)){seen.add(k);Q.push([nx,ny,d+1]);}}}return 0;}
function gen(){let best=0;for(let tr=0;tr<200;tr++){grid=Array(N*N).fill(0);const r=Math.min(18,6+level*2);for(let i=0;i<r;i++)grid[K.ri(0,N*N-1)]=1;p={x:K.ri(0,N-1),y:K.ri(0,N-1)};goal={x:K.ri(0,N-1),y:K.ri(0,N-1)};grid[p.y*N+p.x]=0;grid[goal.y*N+goal.x]=0;if(p.x===goal.x&&p.y===goal.y)continue;best=solvable();if(best>=Math.min(5,2+Math.floor(level/2)))break;}fish=best;moves=0;anim=null;}
function reset(){level=1;gen();state='play';}
function go(dx,dy){if(state!=='play'||anim||!K.playing)return;let x=p.x,y=p.y;while(x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&!grid[(y+dy)*N+x+dx]){x+=dx;y+=dy;if(x===goal.x&&y===goal.y)break;}if(x===p.x&&y===p.y)return;anim={fx:p.x,fy:p.y,tx:x,ty:y,k:0};moves++;K.noise(.15,.03,2000);}
K.on('ArrowLeft',()=>go(-1,0));K.on('ArrowRight',()=>go(1,0));K.on('ArrowUp',()=>go(0,-1));K.on('ArrowDown',()=>go(0,1));
let sw=null;cv.addEventListener('pointerdown',e=>{sw=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!sw)return;const q=K.pos(e),dx=q.x-sw.x,dy=q.y-sw.y;sw=null;if(Math.hypot(dx,dy)<15){const px=X0+p.x*S+S/2,py=Y0+p.y*S+S/2;const ax=q.x-px,ay=q.y-py;if(Math.abs(ax)>Math.abs(ay))go(Math.sign(ax),0);else go(0,Math.sign(ay));return;}if(Math.abs(dx)>Math.abs(dy))go(Math.sign(dx),0);else go(0,Math.sign(dy));});
function update(dt){if(anim){anim.k+=dt*6/Math.max(1,Math.hypot(anim.tx-anim.fx,anim.ty-anim.fy))*2;if(anim.k>=1){p={x:anim.tx,y:anim.ty};anim=null;K.tone(300,.04,'sine',.06);if(p.x===goal.x&&p.y===goal.y){K.sfx('win');K.burst(X0+p.x*S+S/2,Y0+p.y*S+S/2,24,['#bde0fe','#fff'],200,.6,5);level++;setTimeout(gen,900);}}}}
function draw(){K.base();ctx.fillStyle='#caf0f8';ctx.fillRect(0,0,600,860);if(!grid)return;K.text(ctx,'Nivel '+level,300,70,36,'#023e8a');K.text(ctx,'Movimientos: '+moves+' (mínimo '+fish+')',300,120,20,'#0077b6');
  ctx.fillStyle='#90e0ef';K.rr(ctx,X0-10,Y0-10,N*S+20,N*S+20,20);ctx.fill();for(let i=0;i<N*N;i++){const x=X0+(i%N)*S,y=Y0+Math.floor(i/N)*S;ctx.fillStyle=(i+Math.floor(i/N))%2?'#e0fbfc':'#d4f1f9';ctx.fillRect(x,y,S,S);if(grid[i]){ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.arc(x+S/2,y+S/2+4,26,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x+S/2,y+S/2-12,22,10,0,0,7);ctx.fill();}}
  const gx=X0+goal.x*S+S/2,gy=Y0+goal.y*S+S/2;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(gx,gy+12,28,Math.PI,0);ctx.fill();ctx.fillStyle='#023e8a';ctx.beginPath();ctx.arc(gx,gy+12,10,Math.PI,0);ctx.fill();
  let px=p.x,py=p.y;if(anim){px=anim.fx+(anim.tx-anim.fx)*anim.k;py=anim.fy+(anim.ty-anim.fy)*anim.k;}const X=X0+px*S+S/2,Y=Y0+py*S+S/2;ctx.fillStyle='#2b2d42';ctx.beginPath();ctx.ellipse(X,Y,20,26,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(X,Y+4,13,18,0,0,7);ctx.fill();ctx.fillStyle='#f77f00';ctx.beginPath();ctx.moveTo(X-5,Y-10);ctx.lineTo(X+5,Y-10);ctx.lineTo(X,Y-3);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(X-6,Y-15,2.5,0,7);ctx.arc(X+6,Y-15,2.5,0,7);ctx.fill();
  K.text(ctx,'Desliza o toca al lado del pingüino',300,770,18,'#023e8a');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐧',title:'Pingüino Deslizante',text:'El hielo resbala: el pingüino no se para hasta chocar con una roca o con el borde. Desliza el dedo (o usa las flechas) para elegir hacia dónde se desliza y llévalo hasta el iglú. Si pasa por encima del iglú, entra.',onPlay:reset,hint:'Desliza para moverte'});
window.__g={get state(){return state;},get level(){return level;},get p(){return p;},go};
})();
