// Cuadrado Mágico — coloca las fichas para que filas, columnas y diagonales sumen lo mismo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N,G,pool,sel,state='menu',t=0,lvl=1,win,moves,target,fixed;
function magic3(){let m=[[2,7,6],[9,5,1],[4,3,8]];const f=[m=>m,m=>m.map(r=>r.slice().reverse()),m=>m.slice().reverse(),m=>m[0].map((_,c)=>m.map(r=>r[c]))];for(let i=0;i<4;i++)if(Math.random()<.5)m=f[i](m);return m;}
function magic4(){let m=[[16,3,2,13],[5,10,11,8],[9,6,7,12],[4,15,14,1]];if(Math.random()<.5)m=m.map(r=>r.slice().reverse());if(Math.random()<.5)m=m.slice().reverse();return m;}
function reset(){N=lvl<3?3:4;const sol=N===3?magic3():magic4();target=N*(N*N+1)/2;G=Array.from({length:N},()=>Array(N).fill(0));fixed=new Set();const giv=lvl===1?3:lvl===2?1:6;const cells=[...Array(N*N).keys()].sort(()=>Math.random()-.5).slice(0,giv);cells.forEach(k=>{G[k/N|0][k%N]=sol[k/N|0][k%N];fixed.add(k);});
  const used=new Set(G.flat());pool=[];for(let v=1;v<=N*N;v++)if(!used.has(v))pool.push(v);sel=null;win=0;moves=0;state='play';}
const sums=()=>{const r=G.map(w=>w.reduce((a,b)=>a+b,0)),c=G[0].map((_,i)=>G.reduce((a,w)=>a+w[i],0)),d1=G.reduce((a,w,i)=>a+w[i],0),d2=G.reduce((a,w,i)=>a+w[N-1-i],0);return{r,c,d1,d2};};
const S=()=>N===3?140:110,OX=()=>(600-S()*N)/2,OY=180;
function tap(p){const s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N){const k=r*N+c;if(fixed.has(k))return;if(G[r][c]){pool.push(G[r][c]);pool.sort((a,b)=>a-b);G[r][c]=0;K.sfx('click');}else if(sel!=null){G[r][c]=pool.splice(sel,1)[0];sel=null;moves++;K.tone(400,.05,'triangle',.08);chk();}return;}
  const py=OY+N*s+80;pool.forEach((v,i)=>{const x=60+(i%6)*82,y=py+Math.floor(i/6)*80;if(p.x>x&&p.x<x+70&&p.y>y&&p.y<y+70){sel=i;K.sfx('click');}});}
function chk(){if(pool.length)return;const s=sums();if([...s.r,...s.c,s.d1,s.d2].every(v=>v===target)){win=1;K.sfx('win');K.burst(300,400,60,['#e9c46a','#d4a373','#2a9d8f'],300,1,6);setTimeout(()=>K.menu({big:'✨',title:'¡Cuadrado mágico!',text:'Todo suma '+target+'.',btn:lvl<4?'▶ Siguiente':'↻ Otra vez',onPlay:()=>{if(lvl<4)lvl++;reset();}}),1100);}else K.sfx('bad');}
cv.addEventListener('pointerdown',e=>{if(state==='play'&&K.playing&&!win)tap(K.pos(e));});
function draw(){K.base();ctx.fillStyle='#e6ccb2';ctx.fillRect(0,0,600,860);K.text(ctx,'CUADRADO MÁGICO',300,55,38,'#5e3b1f');if(!G)return;K.text(ctx,'Filas, columnas y diagonales deben sumar '+target,300,100,18,'#7f5539');const s=S(),ox=OX(),oy=OY,su=sums();
  ctx.fillStyle='#9c6644';K.rr(ctx,ox-14,oy-14,s*N+28,s*N+28,18);ctx.fill();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s+5,y=oy+r*s+5,k=r*N+c;ctx.fillStyle=fixed.has(k)?'#ddb892':G[r][c]?'#fff3e0':'#b08968';K.rr(ctx,x,y,s-10,s-10,12);ctx.fill();if(G[r][c])K.text(ctx,G[r][c]+'',x+(s-10)/2,y+(s-10)/2+3,s*.38,'#3d2314');}
  const col=v=>v===target?'#2a9d8f':v>target?'#a4161a':'#7f5539';su.r.forEach((v,i)=>K.text(ctx,v+'',ox+N*s+36,oy+i*s+s/2,20,col(v)));su.c.forEach((v,i)=>K.text(ctx,v+'',ox+i*s+s/2,oy+N*s+30,20,col(v)));K.text(ctx,su.d1+'',ox+N*s+36,oy+N*s+30,18,col(su.d1));K.text(ctx,su.d2+'',ox-36,oy+N*s+30,18,col(su.d2));
  const py=oy+N*s+80;pool.forEach((v,i)=>{const x=60+(i%6)*82,y=py+Math.floor(i/6)*80;ctx.fillStyle='rgba(94,59,31,.3)';K.rr(ctx,x+3,y+5,70,70,12);ctx.fill();ctx.fillStyle=i===sel?'#ffe8a3':'#fff3e0';K.rr(ctx,x,y,70,70,12);ctx.fill();K.text(ctx,v+'',x+35,y+38,30,'#3d2314');});K.text(ctx,'Toca una ficha y luego una casilla · toca una casilla para devolverla',300,830,15,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'✨',title:'Cuadrado Mágico',text:'Coloca las fichas que faltan para que todas las filas, columnas y las dos diagonales sumen lo mismo. Empieza con 3×3 y llega al 4×4.',onPlay:reset,hint:'Ficha → casilla'});
window.__g={get state(){return state;},get G(){return G;},get pool(){return pool;},tap};
})();
