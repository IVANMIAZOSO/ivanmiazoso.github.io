// Mancala — siembra semillas y llena tu almacén (variante Kalah). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,560);
let B,turn,state='menu',t=0,cpuT=0,msg='',anim=null,seedsPos=[];
// índices 0-5 tus hoyos (abajo, izq→der), 6 tu almacén, 7-12 máquina (arriba, der→izq), 13 almacén máquina
function reset(){B=[4,4,4,4,4,4,0,4,4,4,4,4,4,0];turn=0;state='play';msg='Tu turno: elige un hoyo de abajo';seedsPos=B.map(n=>seedXY(n));}
function seedXY(n){const a=[];for(let i=0;i<n;i++)a.push([Math.random()*2-1,Math.random()*2-1]);return a;}
function sim(b,i,p){b=b.slice();let n=b[i];b[i]=0;let k=i;while(n>0){k=(k+1)%14;if(k===(p===0?13:6))continue;b[k]++;n--;}let again=k===(p===0?6:13);
  const own=p===0?k>=0&&k<=5:k>=7&&k<=12;if(own&&b[k]===1&&b[12-k]>0){const st=p===0?6:13;b[st]+=b[12-k]+1;b[k]=0;b[12-k]=0;}
  const s0=b.slice(0,6).reduce((a,x)=>a+x,0),s1=b.slice(7,13).reduce((a,x)=>a+x,0);let end=false;if(s0===0||s1===0){b[6]+=s0;b[13]+=s1;for(let j=0;j<6;j++){b[j]=0;b[j+7]=0;}end=true;}return {b,again,end};}
function move(i){const p=turn;if(state!=='play'||B[i]===0)return;if(p===0&&(i<0||i>5))return;const r=sim(B,i,p);const gained=r.b[p===0?6:13]-B[p===0?6:13];B=r.b;seedsPos=B.map(n=>seedXY(n));
  K.tone(p===0?520:390,0.08,'sine',0.15);for(let j=0;j<4;j++)K.tone(700+j*90,0.05,'triangle',0.06,null,(K.audio()?K.audio().currentTime:0)+0.06*j);if(gained>1)K.burst(stX(p===0?6:13),280,gained*3,['#ffd23f','#ff8a3d','#7dffb0'],200,0.6,5);
  if(r.end){state='over';const w=B[6]>B[13];K.sfx(w?'win':'lose');const bb=w?K.best('mancala',B[6]):{best:K.load('best-mancala',null)};setTimeout(()=>K.menu({big:w?'🏆':'🌰',title:w?'¡Has ganado!':(B[6]===B[13]?'Empate':'Gana la máquina'),text:'Tú '+B[6]+' · Máquina '+B[13]+(bb.best?'<br>Mejor victoria: '+bb.best:''),btn:'↻ Otra partida',onPlay:reset}),800);return;}
  if(r.again){msg=p===0?'¡Última semilla en tu almacén: repites!':'La máquina repite';}else{turn=1-p;msg=turn===0?'Tu turno':'Piensa la máquina…';}cpuT=0.9;}
function evalB(b){return b[13]-b[6];}
function cpuPick(){let best=-1,bv=-1e9;for(let i=7;i<=12;i++){if(!B[i])continue;const r=sim(B,i,1);let v=evalB(r.b)+(r.again?3:0);if(!r.again&&!r.end){let worst=1e9;for(let j=0;j<6;j++){if(!r.b[j])continue;const q=sim(r.b,j,0);worst=Math.min(worst,evalB(q.b)-(q.again?2:0));}if(worst<1e9)v=worst*0.8+v*0.2;}if(v>bv){bv=v;best=i;}}return best;}
function pitXY(i){if(i<=5)return [210+i*108,400];return [210+(12-i)*108,160];}function stX(i){return i===6?880:80;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||turn!==0||state!=='play')return;const p=K.pos(e);for(let i=0;i<6;i++){const [x,y]=pitXY(i);if(Math.hypot(p.x-x,p.y-y)<52){move(i);return;}}});
for(let i=1;i<=6;i++)K.on('Digit'+i,()=>{if(K.playing&&turn===0)move(i-1);});
const SC=['#ff4d6d','#ffd23f','#3dd2ff','#7dffb0','#b45cff','#ff8a3d','#fff'];
function seeds(x,y,n,rad,pos){for(let k=0;k<n;k++){const q=pos[k]||[0,0];const sx=x+q[0]*rad*0.6,sy=y+q[1]*rad*0.6;ctx.fillStyle=SC[k%7];ctx.beginPath();ctx.ellipse(sx,sy,8,6,k,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(sx-2,sy-2,2,0,7);ctx.fill();}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,560);g.addColorStop(0,'#2b1a4a');g.addColorStop(1,'#13304a');ctx.fillStyle=g;ctx.fillRect(0,0,960,560);if(!B)return;
  const w=ctx.createLinearGradient(0,90,0,470);w.addColorStop(0,'#c98a4b');w.addColorStop(1,'#8a5426');ctx.fillStyle=w;K.rr(ctx,20,90,920,380,80);ctx.fill();ctx.strokeStyle='#5a3414';ctx.lineWidth=4;K.rr(ctx,20,90,920,380,80);ctx.stroke();
  ctx.strokeStyle='rgba(90,52,20,.25)';for(let i=0;i<12;i++){ctx.beginPath();ctx.moveTo(40,110+i*30);ctx.bezierCurveTo(300,100+i*30+Math.sin(i)*10,600,120+i*30,920,110+i*30);ctx.stroke();}
  [[6,880],[13,80]].forEach(([i,x])=>{ctx.fillStyle='#4a2a0e';K.rr(ctx,x-48,130,96,300,48);ctx.fill();seeds(x,280,B[i],70,seedsPos[i]||[]);K.text(ctx,String(B[i]),x,i===6?455:105,30,'#fff');});
  for(let i=0;i<14;i++){if(i===6||i===13)continue;const [x,y]=pitXY(i);const hov=turn===0&&i<6&&B[i]>0&&state==='play';ctx.fillStyle=hov?'#5b3412':'#4a2a0e';ctx.beginPath();ctx.arc(x,y,50,0,7);ctx.fill();if(hov){ctx.strokeStyle='rgba(255,210,63,'+(0.5+0.4*Math.sin(t*5))+')';ctx.lineWidth=4;ctx.stroke();}
    seeds(x,y,B[i],50,seedsPos[i]||[]);K.text(ctx,String(B[i]),x,i<6?y+72:y-72,24,'#fff');}
  K.text(ctx,'🤖 Máquina',480,40,26,'#ff8fa3');K.text(ctx,msg,480,520,24,turn===0?'#7dffb0':'#ffd23f');K.text(ctx,'Tu almacén →',880,505,16,'rgba(255,255,255,.6)','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn===1){cpuT-=dt;if(cpuT<=0){const i=cpuPick();if(i>=0)move(i);}}K.stepParts(dt,200);draw();});reset();state='menu';
K.menu({big:'🌰',title:'Mancala',text:'Coge todas las semillas de uno de tus hoyos (abajo) y siémbralas una a una hacia la derecha, pasando por tu almacén. Si la última cae en tu almacén, repites; si cae en un hoyo tuyo vacío, capturas las del rival de enfrente. Gana quien acabe con más semillas.',onPlay:reset,hint:'Toca un hoyo de abajo · teclas 1–6'});
window.__g={get state(){return state;},get board(){return B;},get turn(){return turn;},move};
})();
