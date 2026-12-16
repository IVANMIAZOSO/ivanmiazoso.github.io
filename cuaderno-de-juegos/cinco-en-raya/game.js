// Cinco en Raya — gomoku contra la máquina en un tablero de 15×15. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,780);
const N=15,S=40,X0=40,Y0=140;let G,turn,state='menu',t=0,cpuT=0,last=null,winLine=null,wins=K.load('gomo-w',0);
function reset(){G=[];for(let r=0;r<N;r++)G.push(new Array(N).fill(0));turn=1;state='play';last=null;winLine=null;}
const D=[[0,1],[1,0],[1,1],[1,-1]];
function five(r,c,p){for(const [dr,dc] of D){const line=[[r,c]];for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&G[rr][cc]===p){line.push([rr,cc]);rr+=dr*s;cc+=dc*s;}}if(line.length>=5)return line;}return null;}
function scoreAt(r,c,p){let tot=0;for(const [dr,dc] of D){let cnt=1,open=0;for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&G[rr][cc]===p){cnt++;rr+=dr*s;cc+=dc*s;}if(rr>=0&&rr<N&&cc>=0&&cc<N&&G[rr][cc]===0)open++;}
  if(cnt>=5)tot+=1e6;else if(cnt===4)tot+=open===2?1e5:open===1?1e4:0;else if(cnt===3)tot+=open===2?5000:open===1?400:0;else if(cnt===2)tot+=open===2?200:open===1?30:0;else tot+=open*2;}return tot;}
function cpuPick(){let best=null,bv=-1;for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(G[r][c])continue;let near=false;for(let a=-2;a<=2&&!near;a++)for(let b=-2;b<=2;b++){const rr=r+a,cc=c+b;if(rr>=0&&rr<N&&cc>=0&&cc<N&&G[rr][cc]){near=true;break;}}if(!near)continue;
  const v=scoreAt(r,c,2)*1.1+scoreAt(r,c,1)+Math.random()*5;if(v>bv){bv=v;best=[r,c];}}return best||[7,7];}
function put(r,c,p){if(state!=='play'||G[r][c])return false;G[r][c]=p;last=[r,c];K.tone(p===1?700:500,0.06,'triangle',0.14);K.noise(0.04,0.12,3000);const w=five(r,c,p);
  if(w){winLine=w;state='over';if(p===1){wins++;K.save('gomo-w',wins);}K.sfx(p===1?'win':'lose');setTimeout(()=>K.menu({big:p===1?'🏆':'🤖',title:p===1?'¡Cinco en raya!':'Gana la máquina',text:'Partidas ganadas: <b>'+wins+'</b>',btn:'↻ Otra partida',onPlay:reset}),1200);return true;}
  if(G.every(row=>row.every(x=>x))){state='over';setTimeout(()=>K.menu({big:'🤝',title:'Empate',text:'Tablero lleno',btn:'↻ Otra',onPlay:reset}),800);}turn=3-p;cpuT=0.5;return true;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||turn!==1)return;const p=K.pos(e);const c=Math.round((p.x-X0)/S),r=Math.round((p.y-Y0)/S);if(r>=0&&r<N&&c>=0&&c<N)put(r,c,1);});
function stone(x,y,p,sc){const g=ctx.createRadialGradient(x-5,y-5,2,x,y,17);if(p===1){g.addColorStop(0,'#ffd1dc');g.addColorStop(1,'#e0245e');}else{g.addColorStop(0,'#cfe8ff');g.addColorStop(1,'#1f5fd6');}ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,16*sc,0,7);ctx.fill();}
function draw(){K.base();ctx.fillStyle='#f6e7c8';ctx.fillRect(0,0,640,780);ctx.fillStyle='#e8c98e';K.rr(ctx,X0-30,Y0-30,S*(N-1)+60,S*(N-1)+60,16);ctx.fill();if(!G)return;
  ctx.strokeStyle='#8a6a3a';ctx.lineWidth=1.2;for(let i=0;i<N;i++){ctx.beginPath();ctx.moveTo(X0,Y0+i*S);ctx.lineTo(X0+(N-1)*S,Y0+i*S);ctx.stroke();ctx.beginPath();ctx.moveTo(X0+i*S,Y0);ctx.lineTo(X0+i*S,Y0+(N-1)*S);ctx.stroke();}
  ctx.fillStyle='#8a6a3a';[[3,3],[3,11],[7,7],[11,3],[11,11]].forEach(([r,c])=>{ctx.beginPath();ctx.arc(X0+c*S,Y0+r*S,4,0,7);ctx.fill();});
  for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(G[r][c])stone(X0+c*S,Y0+r*S,G[r][c],1);
  if(last){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X0+last[1]*S,Y0+last[0]*S,6,0,7);ctx.stroke();}
  if(winLine){ctx.strokeStyle='rgba(255,215,0,'+(0.6+0.4*Math.sin(t*8))+')';ctx.lineWidth=6;winLine.forEach(([r,c])=>{ctx.beginPath();ctx.arc(X0+c*S,Y0+r*S,19,0,7);ctx.stroke();});}
  stone(60,60,1,1.2);K.text(ctx,'Tú',90,60,26,'#e0245e','left');stone(420,60,2,1.2);K.text(ctx,'Máquina',450,60,26,'#1f5fd6','left');K.text(ctx,state==='play'?(turn===1?'Tu turno':'Pensando…'):'',320,105,20,'#6b4e24','center','Nunito,sans-serif');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn===2){cpuT-=dt;if(cpuT<=0){const m=cpuPick();put(m[0],m[1],2);}}draw();});reset();state='menu';
K.menu({big:'⭕',title:'Cinco en Raya',text:'Coloca tus fichas rosas por turnos en las intersecciones. Gana quien consiga 5 seguidas en horizontal, vertical o diagonal. Cuidado: la máquina bloquea y ataca.',onPlay:reset,hint:'Toca un cruce del tablero'});
window.__g={get state(){return state;},get turn(){return turn;},put:(r,c)=>put(r,c,1),get grid(){return G;}};
})();
