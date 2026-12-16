// Tres en Raya Gigante — nueve tableros dentro de uno; tu jugada decide dónde juega el rival. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let B,W,next,turn,state='menu',t=0,last=null,think=0,winLine=null,msg='';const OX=30,OY=200,S=540,C=S/9;
const winOf=a=>{for(const l of L)if(a[l[0]]&&a[l[0]]!=='D'&&a[l[0]]===a[l[1]]&&a[l[1]]===a[l[2]])return a[l[0]];return a.every(Boolean)?'D':null;};
function reset(){B=Array.from({length:9},()=>Array(9).fill(null));W=Array(9).fill(null);next=-1;turn='X';last=null;winLine=null;msg='Tu turno (✕)';state='play';}
function legal(){const m=[];const bs=next>=0&&!W[next]?[next]:[...Array(9).keys()].filter(b=>!W[b]);bs.forEach(b=>B[b].forEach((v,c)=>{if(!v)m.push([b,c]);}));return m;}
function play(b,c){B[b][c]=turn;last=[b,c];const w=winOf(B[b]);if(w){W[b]=w;if(w!=='D')K.sfx('coin');}next=W[c]?-1:c;K.tone(turn==='X'?660:440,0.06,'triangle',0.1);
  const big=winOf(W.map(v=>v==='D'?null:v).map((v,i)=>v||(W[i]==='D'?'D':null)));const gw=(()=>{for(const l of L)if(W[l[0]]&&W[l[0]]!=='D'&&W[l[0]]===W[l[1]]&&W[l[1]]===W[l[2]])return W[l[0]];return W.every(Boolean)||!legalAll()?'D':null;})();
  if(gw){state='over';msg=gw==='X'?'¡Has ganado!':gw==='O'?'Gana la máquina':'Empate';K.sfx(gw==='X'?'win':gw==='O'?'lose':'click');if(gw==='X')K.burst(300,470,60,['#ff7a59','#ffd166','#06d6a0'],320,1,6);const rb=gw==='X'?K.best('ultimate-wins',(K.load('best-ultimate-wins',0)||0)+1):null;setTimeout(()=>K.menu({big:gw==='X'?'🏆':gw==='O'?'🤖':'🤝',title:msg,text:gw==='X'?'Victorias totales: '+K.load('best-ultimate-wins',0):'¡La próxima será!',btn:'↻ Otra partida',onPlay:reset}),1300);return;}
  turn=turn==='X'?'O':'X';msg=turn==='X'?'Tu turno (✕)':'Piensa la máquina…';if(turn==='O')think=0.5;}
function legalAll(){return B.some((b,i)=>!W[i]&&b.some(v=>!v));}
function score(b,c){// heurística de la máquina
  let s=Math.random()*2;const sb=B[b].slice();sb[c]='O';if(winOf(sb)==='O'){s+=50;const w=W.slice();w[b]='O';for(const l of L)if(l.every(i=>w[i]==='O'))s+=1000;}
  const sx=B[b].slice();sx[c]='X';if(winOf(sx)==='X')s+=35;if(c===4)s+=3;if([0,2,6,8].includes(c))s+=1.5;
  if(W[c])s-=12;else{const nb=B[c];for(const l of L){const xs=l.filter(i=>nb[i]==='X').length,es=l.filter(i=>!nb[i]).length;if(xs===2&&es===1)s-=25;}}
  for(const l of L){if(!l.includes(b))continue;const os=l.filter(i=>W[i]==='O').length,xs=l.filter(i=>W[i]==='X').length;if(xs===0)s+=os*2;}return s;}
function ai(){const m=legal();let best=-1e9,bm=m[0];for(const[b,c]of m){const v=score(b,c);if(v>best){best=v;bm=[b,c];}}play(bm[0],bm[1]);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||turn!=='X')return;const p=K.pos(e);const gx=Math.floor((p.x-OX)/C),gy=Math.floor((p.y-OY)/C);if(gx<0||gy<0||gx>8||gy>8)return;const b=Math.floor(gy/3)*3+Math.floor(gx/3),c=(gy%3)*3+gx%3;if(legal().some(([x,y])=>x===b&&y===c))play(b,c);else K.tone(150,0.06,'square',0.05);});
function mark(v,x,y,s,a){ctx.globalAlpha=a==null?1:a;ctx.lineWidth=s*.14;ctx.lineCap='round';if(v==='X'){ctx.strokeStyle='#ff7a59';ctx.beginPath();ctx.moveTo(x-s*.3,y-s*.3);ctx.lineTo(x+s*.3,y+s*.3);ctx.moveTo(x+s*.3,y-s*.3);ctx.lineTo(x-s*.3,y+s*.3);ctx.stroke();}else if(v==='O'){ctx.strokeStyle='#118ab2';ctx.beginPath();ctx.arc(x,y,s*.3,0,7);ctx.stroke();}ctx.globalAlpha=1;}
function draw(){K.base();ctx.fillStyle='#fef9ef';ctx.fillRect(0,0,600,860);K.text(ctx,'TRES EN RAYA GIGANTE',300,70,34,'#3d3d3d');K.text(ctx,msg,300,120,24,turn==='X'?'#ff7a59':'#118ab2');K.text(ctx,'Gana 3 tableros en línea. Juegas en el tablero que marca la casilla del rival.',300,160,15,'#7a6a5f');if(!B)return;
  ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(OX+6,OY+8,S,S);ctx.fillStyle='#fff';ctx.fillRect(OX,OY,S,S);const lg=state==='play'&&turn==='X'?legal():[];
  for(let b=0;b<9;b++){const bx=OX+(b%3)*C*3,by=OY+Math.floor(b/3)*C*3;if(lg.some(m=>m[0]===b)){ctx.fillStyle='rgba(255,209,102,'+(0.35+0.15*Math.sin(t*5))+')';ctx.fillRect(bx,by,C*3,C*3);}
    for(let c=0;c<9;c++){const x=bx+(c%3)*C+C/2,y=by+Math.floor(c/3)*C+C/2;if(B[b][c])mark(B[b][c],x,y,C,W[b]?0.35:1);if(last&&last[0]===b&&last[1]===c){ctx.strokeStyle='rgba(61,61,61,.4)';ctx.lineWidth=2;ctx.strokeRect(x-C/2+3,y-C/2+3,C-6,C-6);}}
    ctx.strokeStyle='#c9bfae';ctx.lineWidth=2;for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(bx+i*C,by+8);ctx.lineTo(bx+i*C,by+C*3-8);ctx.moveTo(bx+8,by+i*C);ctx.lineTo(bx+C*3-8,by+i*C);ctx.stroke();}
    if(W[b]&&W[b]!=='D')mark(W[b],bx+C*1.5,by+C*1.5,C*3);if(W[b]==='D'){ctx.fillStyle='rgba(150,150,150,.25)';ctx.fillRect(bx,by,C*3,C*3);}}
  ctx.strokeStyle='#3d3d3d';ctx.lineWidth=5;for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(OX+i*C*3,OY);ctx.lineTo(OX+i*C*3,OY+S);ctx.moveTo(OX,OY+i*C*3);ctx.lineTo(OX+S,OY+i*C*3);ctx.stroke();}ctx.strokeRect(OX,OY,S,S);K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn==='O'){think-=dt;if(think<=0)ai();}K.stepParts(dt,300);draw();});
K.menu({big:'⭕',title:'Tres en Raya Gigante',text:'Nueve tres en raya dentro de uno grande. Gana un tablero pequeño para quedártelo y consigue 3 en línea en el grande. Ojo: la casilla que eliges manda al rival a ese tablero.',onPlay:reset,hint:'Toca una casilla del tablero resaltado'});
window.__g={get state(){return state;},get B(){return B;},get W(){return W;},get turn(){return turn;},legal,play};
})();
