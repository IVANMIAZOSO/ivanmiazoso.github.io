// Mayor que, Menor que — cuadrícula latina con signos < y > entre casillas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N,sol,G,hs,vs,sel,state='menu',t=0,lvl=1,win,t0;
function latin(n){const b=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>(r+c)%n+1));for(let k=0;k<50;k++){const a=K.ri(0,n-1),c=K.ri(0,n-1);if(Math.random()<.5)[b[a],b[c]]=[b[c],b[a]];else b.forEach(w=>[w[a],w[c]]=[w[c],w[a]]);}return b;}
function reset(){N=Math.min(6,3+lvl);sol=latin(N);G=Array.from({length:N},()=>Array(N).fill(0));hs=[];vs=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(c<N-1&&Math.random()<.45)hs.push([r,c]);if(r<N-1&&Math.random()<.45)vs.push([r,c]);}
  for(let k=0;k<Math.max(1,N-3);k++){const r=K.ri(0,N-1),c=K.ri(0,N-1);G[r][c]=-sol[r][c];}sel=null;win=0;t0=performance.now();state='play';}
const S=()=>Math.floor(440/N),OX=()=>(600-S()*N)/2,OY=170,V=(r,c)=>Math.abs(G[r][c]);
function check(){for(let i=0;i<N;i++){const row=G[i].map(Math.abs),col=G.map(w=>Math.abs(w[i]));if(row.includes(0)||new Set(row).size<N||new Set(col).size<N)return false;}return hs.every(([r,c])=>(sol[r][c]<sol[r][c+1])===(V(r,c)<V(r,c+1)))&&vs.every(([r,c])=>(sol[r][c]<sol[r+1][c])===(V(r,c)<V(r+1,c)));}
function setV(v){if(!sel||win||G[sel[0]][sel[1]]<0)return;G[sel[0]][sel[1]]=v;K.tone(300+v*70,.05,'triangle',.06);if(check()){win=1;const el=(performance.now()-t0)/1000;K.sfx('win');K.burst(300,400,60,['#d4a373','#e9c46a'],300,1,6);const r=K.best('desig-'+N,Math.round(el),true);setTimeout(()=>K.menu({big:'⋚',title:'¡Resuelto en '+el.toFixed(0)+' s!',text:r.record?'¡Récord!':'Récord: '+r.best+' s',btn:lvl<3?'▶ Más grande':'↻ Otro',onPlay:()=>{if(lvl<3)lvl++;reset();}}),1100);}}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e),s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N){sel=[r,c];K.sfx('click');return;}const by=OY+N*s+80;if(Math.abs(p.y-by)<30){const w=520/(N+1),i=Math.floor((p.x-40)/w);if(i>=0&&i<=N)setV(i===N?0:i+1);}});
window.addEventListener('keydown',e=>{const n=+e.key;if(n>=1&&n<=N)setV(n);if(e.key==='Backspace')setV(0);});
function draw(){K.base();ctx.fillStyle='#ead7b7';ctx.fillRect(0,0,600,860);K.text(ctx,'MAYOR QUE, MENOR QUE',300,55,32,'#5e3b1f');if(!G)return;K.text(ctx,'1..'+N+' sin repetir; respeta los signos < >',300,100,17,'#7f5539');const s=S(),ox=OX(),oy=OY,g=s*0.16;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*s+g/2,y=oy+r*s+g/2,w=s-g;ctx.fillStyle='rgba(94,59,31,.25)';K.rr(ctx,x+3,y+4,w,w,10);ctx.fill();ctx.fillStyle=sel&&sel[0]===r&&sel[1]===c?'#ffe8a3':G[r][c]<0?'#d4a373':'#fff8ec';K.rr(ctx,x,y,w,w,10);ctx.fill();if(G[r][c])K.text(ctx,V(r,c)+'',x+w/2,y+w/2+3,w*.5,'#3d2314');}
  hs.forEach(([r,c])=>K.text(ctx,sol[r][c]<sol[r][c+1]?'<':'>',ox+(c+1)*s,oy+r*s+s/2,26,'#a4161a'));vs.forEach(([r,c])=>K.text(ctx,sol[r][c]<sol[r+1][c]?'∧':'∨',ox+c*s+s/2,oy+(r+1)*s,26,'#a4161a'));
  const by=oy+N*s+80,w=520/(N+1);for(let i=0;i<=N;i++){ctx.fillStyle=i===N?'#c8b6a6':'#d4a373';K.rr(ctx,40+i*w+4,by-28,w-8,56,12);ctx.fill();K.text(ctx,i===N?'⌫':i+1+'',40+i*w+w/2,by,26,'#3d2314');}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'⋚',title:'Mayor que, Menor que',text:'Coloca números del 1 a N sin repetir en filas ni columnas. Los signos entre casillas indican cuál es mayor (∧ y ∨ en vertical: la punta señala la menor).',onPlay:reset,hint:'Toca casilla y número'});
window.__g={get state(){return state;},get sol(){return sol;},get G(){return G;},sel:(r,c)=>sel=[r,c],setV,get win(){return win;}};
})();
