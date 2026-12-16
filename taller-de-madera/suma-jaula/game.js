// Sumas Enjauladas — cuadrícula latina con jaulas: los números de cada jaula suman la pista. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N,sol,G,cage,cid,sel,state='menu',t=0,lvl=1,win,t0;
function latin(n){const b=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>(r+c)%n+1));for(let k=0;k<50;k++){const a=K.ri(0,n-1),c=K.ri(0,n-1);if(Math.random()<.5)[b[a],b[c]]=[b[c],b[a]];else b.forEach(w=>[w[a],w[c]]=[w[c],w[a]]);}return b;}
function reset(){N=Math.min(6,3+lvl);sol=latin(N);G=Array.from({length:N},()=>Array(N).fill(0));cid=Array.from({length:N},()=>Array(N).fill(-1));cage=[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(cid[r][c]>=0)continue;const id=cage.length,cells=[[r,c]];cid[r][c]=id;const sz=K.ri(1,3);while(cells.length<sz){const[cr,cc]=cells[K.ri(0,cells.length-1)];const nb=[[cr+1,cc],[cr,cc+1],[cr-1,cc],[cr,cc-1]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&cid[a][b]<0);if(!nb.length)break;const p=nb[K.ri(0,nb.length-1)];cid[p[0]][p[1]]=id;cells.push(p);}cage.push({cells,sum:cells.reduce((s,[a,b])=>s+sol[a][b],0)});}
  sel=null;win=0;t0=performance.now();state='play';}
const S=()=>Math.floor(480/N),OX=()=>(600-S()*N)/2,OY=170;
function check(){for(let r=0;r<N;r++){if(new Set(G[r]).size!==N||G[r].includes(0))return false;if(new Set(G.map(w=>w[r])).size!==N)return false;}return cage.every(k=>k.cells.reduce((s,[a,b])=>s+G[a][b],0)===k.sum);}
function setV(v){if(!sel||win)return;G[sel[0]][sel[1]]=v;K.tone(300+v*70,.05,'triangle',.06);if(check()){win=1;const el=(performance.now()-t0)/1000;K.sfx('win');K.burst(300,400,60,['#d4a373','#e9c46a','#2a9d8f'],300,1,6);const r=K.best('jaula-'+N,Math.round(el),true);setTimeout(()=>K.menu({big:'🔢',title:'¡Resuelto en '+el.toFixed(0)+' s!',text:r.record?'¡Récord en '+N+'×'+N+'!':'Récord: '+r.best+' s',btn:lvl<3?'▶ Más grande':'↻ Otro',onPlay:()=>{if(lvl<3)lvl++;reset();}}),1100);}}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e),s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N){sel=[r,c];K.sfx('click');return;}const by=OY+N*s+70;if(Math.abs(p.y-by)<30){const w=520/(N+1),i=Math.floor((p.x-40)/w);if(i>=0&&i<=N)setV(i===N?0:i+1);}});
window.addEventListener('keydown',e=>{const n=+e.key;if(n>=1&&n<=N)setV(n);if(e.key==='Backspace')setV(0);});
function draw(){K.base();ctx.fillStyle='#f5e6cc';ctx.fillRect(0,0,600,860);for(let i=0;i<30;i++){ctx.strokeStyle='rgba(160,110,60,.12)';ctx.beginPath();ctx.moveTo(0,i*30+Math.sin(i)*8);ctx.bezierCurveTo(200,i*30+12,400,i*30-12,600,i*30+Math.cos(i)*8);ctx.stroke();}K.text(ctx,'SUMAS ENJAULADAS',300,55,36,'#5e3b1f');if(!G)return;
  K.text(ctx,'Sin repetir en filas ni columnas; cada jaula suma su pista',300,100,16,'#7f5539');const s=S(),ox=OX(),oy=OY;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s,y=oy+r*s;ctx.fillStyle=sel&&sel[0]===r&&sel[1]===c?'#ffe8a3':['#fff8ec','#f3e3c7','#fbeedd','#efdcbc'][cid[r][c]%4];ctx.fillRect(x,y,s,s);ctx.strokeStyle='rgba(127,85,57,.25)';ctx.lineWidth=1;ctx.strokeRect(x,y,s,s);if(G[r][c])K.text(ctx,G[r][c]+'',x+s/2,y+s/2+4,s*.45,'#3d2314');}
  ctx.strokeStyle='#5e3b1f';ctx.lineWidth=4;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s,y=oy+r*s,id=cid[r][c];if(r===0||cid[r-1][c]!==id){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s,y);ctx.stroke();}if(c===0||cid[r][c-1]!==id){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+s);ctx.stroke();}if(r===N-1){ctx.beginPath();ctx.moveTo(x,y+s);ctx.lineTo(x+s,y+s);ctx.stroke();}if(c===N-1){ctx.beginPath();ctx.moveTo(x+s,y);ctx.lineTo(x+s,y+s);ctx.stroke();}}
  cage.forEach(k=>{const[r,c]=k.cells.reduce((m,p)=>p[0]<m[0]||p[0]===m[0]&&p[1]<m[1]?p:m);ctx.font='bold 16px Rubik,sans-serif';ctx.fillStyle='#a4161a';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(k.sum,ox+c*s+6,oy+r*s+5);});
  const by=oy+N*s+70,w=520/(N+1);for(let i=0;i<=N;i++){ctx.fillStyle=i===N?'#c8b6a6':'#d4a373';K.rr(ctx,40+i*w+4,by-28,w-8,56,12);ctx.fill();K.text(ctx,i===N?'⌫':i+1+'',40+i*w+w/2,by,26,'#3d2314');}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🔢',title:'Sumas Enjauladas',text:'Rellena la cuadrícula con números del 1 a N sin repetir en ninguna fila ni columna. Las casillas de cada jaula (borde grueso) deben sumar el número pequeño de su esquina.',onPlay:reset,hint:'Toca casilla y número'});
window.__g={get state(){return state;},get sol(){return sol;},get G(){return G;},sel:(r,c)=>sel=[r,c],setV,get win(){return win;}};
})();
