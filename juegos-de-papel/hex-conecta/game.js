// Hex Conecta — une tus dos lados del rombo antes que la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const N=9;let B,turn,state='menu',t=0,think=0,msg='',last=null,path=null;const R=27,OX=150,OY=95;
const cx=(r,c)=>OX+c*R*1.732+r*R*0.866,cy=(r,c)=>OY+r*R*1.5;
const NB=[[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0]];
function reset(){B=Array.from({length:N},()=>Array(N).fill(0));turn=1;msg='Tú (naranja) unes arriba con abajo';last=null;path=null;state='play';}
// distancia (casillas vacías necesarias) para el jugador p: 1 = arriba-abajo, 2 = izquierda-derecha
function dist(p,G){const D=Array.from({length:N},()=>Array(N).fill(1e9));const dq=[];for(let i=0;i<N;i++){const[r,c]=p===1?[0,i]:[i,0];if(G[r][c]===3-p)continue;const w=G[r][c]===p?0:1;if(w<D[r][c]){D[r][c]=w;w?dq.push([r,c]):dq.unshift([r,c]);}}
  while(dq.length){const[r,c]=dq.shift();for(const[a,b]of NB){const nr=r+a,nc=c+b;if(nr<0||nc<0||nr>=N||nc>=N||G[nr][nc]===3-p)continue;const w=G[nr][nc]===p?0:1;if(D[r][c]+w<D[nr][nc]){D[nr][nc]=D[r][c]+w;w?dq.push([nr,nc]):dq.unshift([nr,nc]);}}}
  let m=1e9;for(let i=0;i<N;i++){const[r,c]=p===1?[N-1,i]:[i,N-1];m=Math.min(m,D[r][c]);}return m;}
function won(p){const seen=new Set(),st=[];for(let i=0;i<N;i++){const[r,c]=p===1?[0,i]:[i,0];if(B[r][c]===p){st.push([r,c,null]);seen.add(r*N+c);}}const par={};while(st.length){const[r,c]=st.pop();if(p===1?r===N-1:c===N-1){const pth=[];let k=r*N+c;while(k!=null){pth.push(k);k=par[k];}return pth;}for(const[a,b]of NB){const nr=r+a,nc=c+b;if(nr<0||nc<0||nr>=N||nc>=N||B[nr][nc]!==p||seen.has(nr*N+nc))continue;seen.add(nr*N+nc);par[nr*N+nc]=r*N+c;st.push([nr,nc]);}}return null;}
function place(r,c){B[r][c]=turn;last=[r,c];K.tone(turn===1?620:420,0.06,'triangle',0.1);const w=won(turn);if(w){path=w;state='over';msg=turn===1?'¡Has conectado!':'La máquina conecta';K.sfx(turn===1?'win':'lose');if(turn===1)K.burst(480,320,60,['#ff7a59','#ffd166'],320,1,6);const tw=turn;setTimeout(()=>K.menu({big:'⬡',title:tw===1?'¡Has ganado!':'Gana la máquina',text:'En Hex nunca hay empate: siempre alguien acaba conectando.',btn:'↻ Otra partida',onPlay:reset}),1500);return;}turn=3-turn;msg=turn===1?'Tu turno':'Piensa la máquina…';if(turn===2)think=0.45;}
function ai(){let best=-1e9,bm=null;const e=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!B[r][c])e.push([r,c]);if(e.length===N*N-1&&B[4][4]===0){place(4,4);return;}
  for(const[r,c]of e){B[r][c]=2;const v=dist(1,B)*1.1-dist(2,B)+Math.random()*0.3-(Math.abs(r-4)+Math.abs(c-4))*0.02;B[r][c]=0;if(v>best){best=v;bm=[r,c];}}place(bm[0],bm[1]);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||turn!==1)return;const p=K.pos(e);let bd=1e9,bc=null;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const d=Math.hypot(p.x-cx(r,c),p.y-cy(r,c));if(d<bd){bd=d;bc=[r,c];}}if(bd<R&&!B[bc[0]][bc[1]])place(bc[0],bc[1]);});
function hexp(x,y,r){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}ctx.closePath();}
function draw(){K.base();ctx.fillStyle='#f8edeb';ctx.fillRect(0,0,960,640);K.text(ctx,'HEX CONECTA',120,40,30,'#3d3d3d');K.text(ctx,msg,700,40,22,turn===1?'#e76f51':'#2a9d8f');if(!B)return;
  ctx.lineWidth=10;ctx.lineCap='round';ctx.strokeStyle='#e76f51';ctx.beginPath();ctx.moveTo(cx(0,0)-R,cy(0,0)-R*1.2);ctx.lineTo(cx(0,N-1)+R,cy(0,N-1)-R*1.2);ctx.moveTo(cx(N-1,0)-R,cy(N-1,0)+R*1.2);ctx.lineTo(cx(N-1,N-1)+R,cy(N-1,N-1)+R*1.2);ctx.stroke();
  ctx.strokeStyle='#2a9d8f';ctx.beginPath();ctx.moveTo(cx(0,0)-R*1.4,cy(0,0)-R*0.6);ctx.lineTo(cx(N-1,0)-R*1.4,cy(N-1,0)+R*0.6);ctx.moveTo(cx(0,N-1)+R*1.4,cy(0,N-1)-R*0.6);ctx.lineTo(cx(N-1,N-1)+R*1.4,cy(N-1,N-1)+R*0.6);ctx.stroke();
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=cx(r,c),y=cy(r,c);hexp(x+2,y+3,R-1);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fill();hexp(x,y,R-1);const v=B[r][c];const inP=path&&path.includes(r*N+c);ctx.fillStyle=v===1?(inP?'#ffb703':'#e76f51'):v===2?(inP?'#90e0ef':'#2a9d8f'):'#fffaf0';ctx.fill();ctx.strokeStyle='#6d6875';ctx.lineWidth=1.5;ctx.stroke();if(last&&last[0]===r&&last[1]===c){ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();}}
  K.text(ctx,'Naranja: arriba ↔ abajo',830,560,18,'#e76f51');K.text(ctx,'Verde: izquierda ↔ derecha',830,590,18,'#2a9d8f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn===2){think-=dt;if(think<=0)ai();}K.stepParts(dt,300);draw();});
K.menu({big:'⬡',title:'Hex Conecta',text:'Por turnos, colorea casillas hexagonales. Tú (naranja) tienes que unir el borde de arriba con el de abajo; la máquina (verde), la izquierda con la derecha. Nunca hay empate.',onPlay:reset,hint:'Toca una casilla libre'});
window.__g={get state(){return state;},get B(){return B;},get turn(){return turn;},place,dist};
})();
