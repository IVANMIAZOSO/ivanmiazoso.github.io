// Rascacielos — coloca edificios de alturas 1..N; las pistas dicen cuántos se ven desde cada lado. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N,sol,G,clue,sel=null,state='menu',t=0,lvl=1,win=0,t0=0,el=0;const COL=['#ffadad','#ffd6a5','#fdffb6','#caffbf','#9bf6ff','#bdb2ff'];
function latin(n){const b=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>(r+c)%n+1));for(let k=0;k<60;k++){const a=K.ri(0,n-1),c=K.ri(0,n-1);if(Math.random()<.5)[b[a],b[c]]=[b[c],b[a]];else b.forEach(row=>[row[a],row[c]]=[row[c],row[a]]);}return b;}
const vis=a=>{let m=0,v=0;for(const x of a)if(x>m){m=x;v++;}return v;};
function reset(){N=Math.min(6,3+lvl);sol=latin(N);G=Array.from({length:N},()=>Array(N).fill(0));const col=c=>sol.map(r=>r[c]);clue={t:[],b:[],l:[],r:[]};for(let i=0;i<N;i++){clue.t[i]=vis(col(i));clue.b[i]=vis(col(i).slice().reverse());clue.l[i]=vis(sol[i]);clue.r[i]=vis(sol[i].slice().reverse());}
  // muestra algunas casillas para que haya una sola pista de partida razonable
  const giv=Math.max(0,Math.floor(N*N*0.18)-1);for(let k=0;k<giv;k++){const r=K.ri(0,N-1),c=K.ri(0,N-1);G[r][c]=-sol[r][c];}sel=null;win=0;t0=performance.now();state='play';}
const S=()=>Math.floor(440/N),OX=()=>(600-S()*N)/2,OY=200;
function valOf(r,c){return Math.abs(G[r][c]);}
function check(){for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!G[r][c])return false;const rows=[...Array(N).keys()].map(r=>[...Array(N).keys()].map(c=>valOf(r,c)));const cols=[...Array(N).keys()].map(c=>rows.map(r=>r[c]));
  const okSet=a=>new Set(a).size===N;for(let i=0;i<N;i++){if(!okSet(rows[i])||!okSet(cols[i]))return false;if(vis(cols[i])!==clue.t[i]||vis(cols[i].slice().reverse())!==clue.b[i]||vis(rows[i])!==clue.l[i]||vis(rows[i].slice().reverse())!==clue.r[i])return false;}return true;}
function setV(v){if(!sel||state!=='play'||win)return;const[r,c]=sel;if(G[r][c]<0)return;G[r][c]=v;K.tone(300+v*80,0.05,'triangle',0.06);if(check()){win=1;el=(performance.now()-t0)/1000;K.sfx('win');K.burst(300,420,60,COL,320,1,6);const rb=K.best('rasca-'+N,Math.round(el),true);setTimeout(()=>K.menu({big:'🏙️',title:'¡Ciudad completa en '+el.toFixed(0)+' s!',text:(rb.record?'¡Récord en '+N+'×'+N+'!':'Récord: '+rb.best+' s'),btn:lvl<3?'▶ Más grande':'↻ Otra ciudad',onPlay:()=>{if(lvl<3)lvl++;reset();}}),1200);}}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N){sel=[r,c];K.sfx('click');return;}
  const by=OY+N*s+90;if(p.y>by-30&&p.y<by+30){const w=520/(N+1);const i=Math.floor((p.x-40)/w);if(i>=0&&i<=N)setV(i===N?0:i+1);}});
window.addEventListener('keydown',e=>{if(!K.playing)return;const n=+e.key;if(n>=1&&n<=N)setV(n);if(e.key==='Backspace'||e.key==='0')setV(0);if(sel&&e.key.startsWith('Arrow')){const[r,c]=sel;sel=[K.clamp(r+(e.key==='ArrowDown')-(e.key==='ArrowUp'),0,N-1),K.clamp(c+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),0,N-1)];}});
function bld(x,y,s,v,fixed){const h=s*(0.2+0.13*v);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x+s*.2+3,y+s-h-s*.08+3,s*.6,h);ctx.fillStyle=COL[(v-1)%6];ctx.fillRect(x+s*.2,y+s-h-s*.08,s*.6,h);ctx.strokeStyle='#3d3d3d';ctx.lineWidth=fixed?3:1.5;ctx.strokeRect(x+s*.2,y+s-h-s*.08,s*.6,h);ctx.fillStyle='rgba(61,61,61,.5)';for(let k=0;k<v;k++)ctx.fillRect(x+s*.3,y+s-s*.08-(k+1)*h/(v+.5),s*.1,h/(v+2)),ctx.fillRect(x+s*.6,y+s-s*.08-(k+1)*h/(v+.5),s*.1,h/(v+2));K.text(ctx,v+'',x+s/2,y+s*.2,s*.26,'#3d3d3d');}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffcad4');g.addColorStop(1,'#cdb4db');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);K.text(ctx,'RASCACIELOS',300,60,42,'#3d3d3d');if(!G)return;
  K.text(ctx,N+'×'+N+' · '+(win?el:(performance.now()-t0)/1000).toFixed(0)+' s',300,105,22,'#3d3d3d');K.text(ctx,'Cada fila y columna lleva 1..'+N+'. Los números de fuera = edificios visibles',300,140,15,'#5d4e6d');
  const s=S(),ox=OX(),oy=OY;ctx.fillStyle='#fffaf0';ctx.fillRect(ox,oy,s*N,s*N);
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s,y=oy+r*s;if(sel&&(sel[0]===r||sel[1]===c)){ctx.fillStyle='rgba(255,209,102,.25)';ctx.fillRect(x,y,s,s);}if(sel&&sel[0]===r&&sel[1]===c){ctx.fillStyle='rgba(255,209,102,.6)';ctx.fillRect(x,y,s,s);}const v=valOf(r,c);if(v)bld(x,y,s,v,G[r][c]<0);ctx.strokeStyle='#cdb4db';ctx.lineWidth=1;ctx.strokeRect(x,y,s,s);}
  ctx.strokeStyle='#3d3d3d';ctx.lineWidth=3;ctx.strokeRect(ox,oy,s*N,s*N);for(let i=0;i<N;i++){K.text(ctx,clue.t[i]+'',ox+i*s+s/2,oy-18,22,'#3d3d3d');K.text(ctx,clue.b[i]+'',ox+i*s+s/2,oy+N*s+20,22,'#3d3d3d');K.text(ctx,clue.l[i]+'',ox-20,oy+i*s+s/2,22,'#3d3d3d');K.text(ctx,clue.r[i]+'',ox+N*s+20,oy+i*s+s/2,22,'#3d3d3d');}
  const by=oy+N*s+90,w=520/(N+1);for(let i=0;i<=N;i++){ctx.fillStyle=i===N?'#adb5bd':COL[i%6];K.rr(ctx,40+i*w+4,by-28,w-8,56,14);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();K.text(ctx,i===N?'⌫':(i+1)+'',40+i*w+w/2,by,26,'#3d3d3d');}
  K.text(ctx,'Toca una casilla y luego un número · teclado 1-'+N,300,by+60,16,'#5d4e6d');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🏙️',title:'Rascacielos',text:'Rellena la cuadrícula con edificios de altura 1 a N, sin repetir en filas ni columnas. Cada número de fuera dice cuántos edificios se ven desde ese lado (los altos tapan a los bajos).',onPlay:reset,hint:'Toca casilla y número · teclado'});
window.__g={get state(){return state;},get sol(){return sol;},get G(){return G;},get win(){return win;},setV,sel:(r,c)=>sel=[r,c]};
})();
