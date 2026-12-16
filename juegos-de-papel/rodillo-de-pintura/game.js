// Rodillo de Pintura — desliza la bola hasta chocar y pinta todo el suelo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const D=[[0,-1],[1,0],[0,1],[-1,0]];const PAL=['#ff7a59','#06d6a0','#118ab2','#ef476f','#ffd166','#9b5de5'];
let W,H,g,paint,b,mv=null,state='menu',t=0,lvl=1,moves,col,trail=[];
function slide(G,x,y,d){let k=0;while(true){const nx=x+D[d][0],ny=y+D[d][1];if(nx<0||ny<0||nx>=W||ny>=H||!G[ny][nx])break;x=nx;y=ny;k++;}return[x,y,k];}
function gen(){for(let tr=0;tr<400;tr++){W=Math.min(11,6+Math.floor(lvl/2));H=Math.min(13,7+Math.floor(lvl/2));const G=Array.from({length:H},()=>Array(W).fill(0));let x=K.ri(1,W-2),y=K.ri(1,H-2);const sx=x,sy=y;G[y][x]=1;const steps=10+lvl*3;
  for(let s=0;s<steps;s++){const d=K.ri(0,3);const L=K.ri(2,6);let k=0;while(k<L){const nx=x+D[d][0],ny=y+D[d][1];if(nx<1||ny<1||nx>=W-1||ny>=H-1)break;x=nx;y=ny;G[y][x]=1;k++;}}
  // BFS de estados por deslizamiento: qué casillas se pintan
  const seen=new Set([sx+','+sy]),q=[[sx,sy]],pt=new Set([sx+','+sy]);while(q.length){const[a,c]=q.shift();for(let d=0;d<4;d++){let xx=a,yy=c;while(true){const nx=xx+D[d][0],ny=yy+D[d][1];if(nx<0||ny<0||nx>=W||ny>=H||!G[ny][nx])break;xx=nx;yy=ny;pt.add(xx+','+yy);}const k=xx+','+yy;if(!seen.has(k)){seen.add(k);q.push([xx,yy]);}}}
  let fl=0;for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)if(G[yy][xx])fl++;if(fl>=8+lvl*2&&pt.size===fl)return{G,sx,sy};}return null;}
function reset(){const r=gen();g=r.G;paint=Array.from({length:H},()=>Array(W).fill(false));b={x:r.sx,y:r.sy,px:r.sx,py:r.sy};paint[b.y][b.x]=true;moves=0;col=PAL[(lvl-1)%PAL.length];mv=null;state='play';}
const S=()=>Math.floor(Math.min(560/W,600/H)),OX=()=>(600-S()*W)/2,OY=()=>170+(620-S()*H)/2;
function go(d){if(state!=='play'||!K.playing||mv)return;const[x,y,k]=slide(g,b.x,b.y,d);if(!k){K.tone(150,0.05,'square',0.05);return;}moves++;mv={d,fx:b.x,fy:b.y,tx:x,ty:y,k,p:0};K.tone(500,0.05,'sine',0.06,1.5);}
K.on('ArrowUp',()=>go(0));K.on('ArrowRight',()=>go(1));K.on('ArrowDown',()=>go(2));K.on('ArrowLeft',()=>go(3));K.on('KeyW',()=>go(0));K.on('KeyD',()=>go(1));K.on('KeyS',()=>go(2));K.on('KeyA',()=>go(3));
K.swipe(cv,d=>go({up:0,right:1,down:2,left:3}[d]));let ps=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')ps=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!ps)return;const p=K.pos(e),dx=p.x-ps.x,dy=p.y-ps.y;ps=null;if(Math.hypot(dx,dy)<20)return;go(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));});
function update(dt){if(!mv)return;mv.p+=dt*22/Math.max(1,mv.k)*Math.max(1,mv.k)/1;const cells=Math.min(mv.k,Math.floor(mv.p));for(let i=1;i<=cells;i++)paint[mv.fy+D[mv.d][1]*i][mv.fx+D[mv.d][0]*i]=true;b.px=mv.fx+(mv.tx-mv.fx)*Math.min(1,mv.p/mv.k);b.py=mv.fy+(mv.ty-mv.fy)*Math.min(1,mv.p/mv.k);
  if(mv.p>=mv.k){b.x=mv.tx;b.y=mv.ty;b.px=b.x;b.py=b.y;mv=null;K.sfx('pop');let left=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]&&!paint[y][x])left++;if(!left){state='done';K.sfx('win');K.burst(300,430,60,PAL,320,1,6);setTimeout(()=>K.menu({big:'🖌️',title:'¡Nivel '+lvl+' pintado!',text:'En '+moves+' movimientos.',btn:'▶ Siguiente nivel',onPlay:()=>{lvl++;reset();}}),900);}}}
function draw(){K.base();ctx.fillStyle='#f1e9da';ctx.fillRect(0,0,600,860);K.text(ctx,'RODILLO DE PINTURA',300,70,36,'#3d3d3d');K.text(ctx,'Nivel '+lvl+(moves!=null?' · '+moves+' movimientos':''),300,115,22,'#7a6a5f');if(!g)return;
  const s=S(),ox=OX(),oy=OY();ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(ox+6,oy+8,s*W,s*H);ctx.fillStyle='#6d6875';ctx.fillRect(ox,oy,s*W,s*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!g[y][x]){ctx.fillStyle='#8d8a99';K.rr(ctx,ox+x*s+2,oy+y*s+2,s-4,s-4,6);ctx.fill();continue;}ctx.fillStyle=paint[y][x]?col:'#fffaf0';ctx.fillRect(ox+x*s,oy+y*s,s,s);}
  const bx=ox+b.px*s+s/2,by=oy+b.py*s+s/2;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.arc(bx+3,by+4,s*.36,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by,s*.36,0,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=s*.12;ctx.stroke();
  K.text(ctx,'Desliza o usa las flechas',300,820,18,'#7a6a5f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🖌️',title:'Rodillo de Pintura',text:'La bola rueda hasta chocar con una pared y pinta todo lo que pisa. Pinta todo el suelo del laberinto para pasar de nivel.',onPlay:reset,hint:'Desliza el dedo · flechas / WASD'});
window.__g={get state(){return state;},get b(){return b;},go,left:()=>{let l=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]&&!paint[y][x])l++;return l;}};
})();
