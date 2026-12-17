// Puntos y Cajas — cierra más cajas que la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,760);
const N=5,SP=96,X0=60,Y0=170;let H,V,BX,turn,state='menu',sc=[0,0],t=0,cpuT=0,last=null,level=K.load('pyc-lv',1);
function reset(){H=[];V=[];BX=[];for(let r=0;r<=N;r++){H.push(new Array(N).fill(0));}for(let r=0;r<N;r++){V.push(new Array(N+1).fill(0));BX.push(new Array(N).fill(0));}turn=1;sc=[0,0];state='play';last=null;}
function sides(r,c){return (H[r][c]?1:0)+(H[r+1][c]?1:0)+(V[r][c]?1:0)+(V[r][c+1]?1:0);}
function edges(){const e=[];for(let r=0;r<=N;r++)for(let c=0;c<N;c++)if(!H[r][c])e.push(['h',r,c]);for(let r=0;r<N;r++)for(let c=0;c<=N;c++)if(!V[r][c])e.push(['v',r,c]);return e;}
function adj(e){const [k,r,c]=e,b=[];if(k==='h'){if(r>0)b.push([r-1,c]);if(r<N)b.push([r,c]);}else{if(c>0)b.push([r,c-1]);if(c<N)b.push([r,c]);}return b;}
function play(e,who){const [k,r,c]=e;if(k==='h'){if(H[r][c])return false;H[r][c]=who;}else{if(V[r][c])return false;V[r][c]=who;}last=e;let got=0;
  adj(e).forEach(([br,bc])=>{if(sides(br,bc)===4&&!BX[br][bc]){BX[br][bc]=who;got++;sc[who-1]++;K.burst(X0+bc*SP+SP/2,Y0+br*SP+SP/2,16,who===1?['#2f9bff','#7cc4ff']:['#ff4d6d','#ffa3b5'],200,0.6,5);}});
  if(got){K.sfx('coin');}else{K.tone(who===1?660:440,0.06,'triangle',0.12);turn=3-turn;cpuT=0.55;}
  if(sc[0]+sc[1]===N*N){state='over';const win=sc[0]>sc[1];if(win){level=Math.min(3,level+1);K.save('pyc-lv',level);}K.sfx(win?'win':'lose');setTimeout(()=>K.menu({big:win?'🏆':'🤖',title:win?'¡Ganaste!':(sc[0]===sc[1]?'Empate':'Gana la máquina'),text:'Tú '+sc[0]+' · Máquina '+sc[1]+'<br>Nivel de la máquina: '+['','fácil','normal','difícil'][level],btn:'↻ Otra partida',onPlay:reset}),700);}return true;}
function gives(e){return adj(e).some(([r,c])=>sides(r,c)===2);}
function cpu(){const E=edges();const take=E.filter(e=>adj(e).some(([r,c])=>sides(r,c)===3));if(take.length&&(level>1||Math.random()<0.7)){play(take[0],2);return;}
  const safe=E.filter(e=>!gives(e));if(safe.length&&(level>1||Math.random()<0.6)){play(safe[Math.floor(Math.random()*safe.length)],2);return;}
  if(level>=3){let best=null,bv=1e9;E.forEach(e=>{const v=chainSize(e);if(v<bv){bv=v;best=e;}});play(best,2);return;}
  play(E[Math.floor(Math.random()*E.length)],2);}
function chainSize(e){// cuántas cajas regalaría (simulación simple)
  const sH=H.map(a=>a.slice()),sV=V.map(a=>a.slice());const [k,r,c]=e;if(k==='h')H[r][c]=9;else V[r][c]=9;let n=0,again=true;
  while(again){again=false;for(const f of edges()){if(adj(f).some(([a,b])=>sides(a,b)===3)){const [k2,r2,c2]=f;if(k2==='h')H[r2][c2]=9;else V[r2][c2]=9;n++;again=true;break;}}}H=sH;V=sV;return n;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!==1)return;const p=K.pos(e);let best=null,bd=30;
  for(const f of edges()){const [k,r,c]=f;const mx=k==='h'?X0+c*SP+SP/2:X0+c*SP,my=k==='h'?Y0+r*SP:Y0+r*SP+SP/2;const d=Math.hypot(p.x-mx,p.y-my)*(k==='h'?(Math.abs(p.y-my)<20?0.7:1):(Math.abs(p.x-mx)<20?0.7:1));if(d<bd&&(k==='h'?Math.abs(p.x-mx)<SP/2:Math.abs(p.y-my)<SP/2)){bd=d;best=f;}}
  if(best)play(best,1);});
function draw(){K.base();ctx.fillStyle='#fffdf3';ctx.fillRect(0,0,600,760);ctx.strokeStyle='#bfe0ff';ctx.lineWidth=1;for(let y=30;y<760;y+=28){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(600,y);ctx.stroke();}ctx.strokeStyle='#ffb3b3';ctx.beginPath();ctx.moveTo(40,0);ctx.lineTo(40,760);ctx.stroke();if(!H)return;
  K.text(ctx,'Tú '+sc[0],60,60,34,'#2f6bff','left');K.text(ctx,'Máquina '+sc[1],540,60,34,'#e2364f','right');K.text(ctx,state==='play'?(turn===1?'Tu turno ✏️':'Turno de la máquina…'):'',300,115,24,turn===1?'#2f6bff':'#e2364f');
  for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(BX[r][c]){ctx.fillStyle=BX[r][c]===1?'rgba(47,107,255,.25)':'rgba(226,54,79,.25)';ctx.fillRect(X0+c*SP+4,Y0+r*SP+4,SP-8,SP-8);K.text(ctx,BX[r][c]===1?'TÚ':'🤖',X0+c*SP+SP/2,Y0+r*SP+SP/2,BX[r][c]===1?26:30,BX[r][c]===1?'#2f6bff':'#e2364f');}
  ctx.lineCap='round';const ln=(x1,y1,x2,y2,w,isLast)=>{ctx.strokeStyle=w===1?'#2f6bff':'#e2364f';ctx.lineWidth=isLast?9:7;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
  const L=(k,r,c)=>last&&last[0]===k&&last[1]===r&&last[2]===c;
  for(let r=0;r<=N;r++)for(let c=0;c<N;c++)if(H[r][c])ln(X0+c*SP,Y0+r*SP,X0+(c+1)*SP,Y0+r*SP,H[r][c],L('h',r,c));
  for(let r=0;r<N;r++)for(let c=0;c<=N;c++)if(V[r][c])ln(X0+c*SP,Y0+r*SP,X0+c*SP,Y0+(r+1)*SP,V[r][c],L('v',r,c));
  ctx.fillStyle='#222';for(let r=0;r<=N;r++)for(let c=0;c<=N;c++){ctx.beginPath();ctx.arc(X0+c*SP,Y0+r*SP,7,0,7);ctx.fill();}
  K.text(ctx,'Une dos puntos vecinos. Si cierras una caja, vuelves a tirar.',300,Y0+N*SP+50,17,'#555','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn===2){cpuT-=dt;if(cpuT<=0){cpuT=0.45;cpu();}}K.stepParts(dt,200);draw();});reset();state='menu';
K.menu({big:'✏️',title:'Puntos y Cajas',text:'Por turnos, une dos puntos vecinos con una línea. Quien cierra el cuarto lado de una caja se la queda y vuelve a jugar. Gana quien tenga más cajas. La máquina mejora cada vez que le ganas.',onPlay:reset,hint:'Toca entre dos puntos para dibujar la línea'});
window.__g={get state(){return state;},get score(){return sc;},get turn(){return turn;},edges,play:e=>play(e,1)};
})();
