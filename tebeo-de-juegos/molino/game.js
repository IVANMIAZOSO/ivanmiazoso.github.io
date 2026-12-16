// Molino — el juego de los nueve hombres (tres en raya de 24 puntos). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,820);
const CX=320,CY=380,SZ=[260,175,90];const PO=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];
const ADJ=[],MILLS=[];for(let r=0;r<3;r++)for(let i=0;i<8;i++){const p=r*8+i,a=[r*8+(i+1)%8,r*8+(i+7)%8];if(i%2){if(r>0)a.push(p-8);if(r<2)a.push(p+8);}ADJ.push(a);}
for(let r=0;r<3;r++){[[0,1,2],[2,3,4],[4,5,6],[6,7,0]].forEach(m=>MILLS.push(m.map(i=>r*8+i)));}[1,3,5,7].forEach(i=>MILLS.push([i,8+i,16+i]));
let B,hand,turn,phase,sel,state='menu',t=0,msg='',ct=0,last=-1;
const xy=p=>{const r=Math.floor(p/8),i=p%8;return{x:CX+PO[i][0]*SZ[r],y:CY+PO[i][1]*SZ[r]};};
function reset(){B=Array(24).fill(0);hand=[9,9];turn=1;phase='move';sel=-1;state='play';msg='Coloca una ficha';last=-1;}
const cnt=s=>B.filter(v=>v===s).length;
const inMill=(p,s)=>MILLS.some(m=>m.includes(p)&&m.every(q=>B[q]===s));
function moves(s){const o=[];const fly=hand[s-1]===0&&cnt(s)===3;if(hand[s-1]>0){B.forEach((v,p)=>{if(!v)o.push([-1,p]);});return o;}
  B.forEach((v,p)=>{if(v!==s)return;if(fly)B.forEach((w,q)=>{if(!w)o.push([p,q]);});else ADJ[p].forEach(q=>{if(!B[q])o.push([p,q]);});});return o;}
function removable(s){const o=B.map((v,p)=>v===s?p:-1).filter(p=>p>=0);const nm=o.filter(p=>!inMill(p,s));return nm.length?nm:o;}
function apply(s,m){if(m[0]<0)hand[s-1]--;else B[m[0]]=0;B[m[1]]=s;last=m[1];K.tone(s===1?520:380,0.07,'triangle',0.1);return inMill(m[1],s);}
function checkEnd(){const o=3-turn;if(hand[o-1]===0&&(cnt(o)<3||!moves(o).length)){state='over';const w=turn===1;K.sfx(w?'win':'lose');const n=K.load('molino-w',0)+(w?1:0);K.save('molino-w',n);
  setTimeout(()=>K.menu({big:w?'🏆':'⚫',title:w?'¡Ganas la partida!':'Gana la máquina',text:(cnt(o)<3?'El rival se ha quedado con 2 fichas.':'El rival no puede moverse.')+'<br>Victorias: '+n,btn:'↻ Revancha',onPlay:reset}),800);return true;}return false;}
function endTurn(){if(checkEnd())return;turn=3-turn;sel=-1;ct=0.7;msg=turn===1?(hand[0]>0?'Coloca una ficha ('+hand[0]+')':(cnt(1)===3?'¡Puedes volar a cualquier punto!':'Mueve una ficha')):'Piensa la máquina…';}
function score(s,m){B[m[1]]=s;if(m[0]>=0)B[m[0]]=0;let v=inMill(m[1],s)?100:0;B[m[1]]=0;if(m[0]>=0)B[m[0]]=s;
  B[m[1]]=3-s;if(m[0]>=0)B[m[0]]=0;if(inMill(m[1],3-s))v+=60;B[m[1]]=0;if(m[0]>=0)B[m[0]]=s;
  if(m[0]>=0&&inMill(m[0],s))v+=15;v+=ADJ[m[1]].length*2+Math.random()*5;
  if(m[0]>=0){B[m[0]]=0;B[m[1]]=s;const opp=3-s;const threat=ADJ[m[0]].some(q=>B[q]===opp&&(()=>{B[q]=0;B[m[0]]=opp;const r=inMill(m[0],opp);B[m[0]]=0;B[q]=opp;return r;})());B[m[1]]=0;B[m[0]]=s;if(threat)v-=50;}return v;}
function cpu(){const ms=moves(2);if(!ms.length){endTurn();return;}let b=ms[0],bv=-1e9;ms.forEach(m=>{const v=score(2,m);if(v>bv){bv=v;b=m;}});
  if(apply(2,b)){const r=removable(1);let pick=r[0],pv=-1;r.forEach(p=>{const v=ADJ[p].filter(q=>B[q]===1).length+Math.random();if(v>pv){pv=v;pick=p;}});B[pick]=0;K.sfx('hit');msg='¡Molino de la máquina!';}endTurn();}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!==1)return;const p=K.pos(e);let q=-1;for(let i=0;i<24;i++){const a=xy(i);if(Math.hypot(a.x-p.x,a.y-p.y)<34)q=i;}if(q<0)return;
  if(phase==='remove'){if(B[q]===2&&removable(2).includes(q)){B[q]=0;K.sfx('hit');K.burst(xy(q).x,xy(q).y,20,['#111','#ff5a5f'],200,0.6,6);phase='move';endTurn();}else K.tone(150,0.08,'square',0.05);return;}
  const ms=moves(1);let m=null;if(hand[0]>0)m=ms.find(x=>x[1]===q);else if(B[q]===1){sel=q;K.sfx('click');return;}else if(sel>=0)m=ms.find(x=>x[0]===sel&&x[1]===q);
  if(!m){K.tone(150,0.08,'square',0.05);return;}if(apply(1,m)){phase='remove';msg='¡Molino! Quita una ficha negra';K.sfx('coin');sel=-1;return;}endTurn();});
function draw(){K.base();ctx.fillStyle='#00b3a7';ctx.fillRect(0,0,640,820);ctx.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<820;y+=18)for(let x=(y/18)%2*9;x<640;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  ctx.fillStyle='#f6d6a0';K.rr(ctx,30,90,580,580,26);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.stroke();ctx.lineWidth=6;ctx.strokeStyle='#5a3a1a';
  SZ.forEach(s=>ctx.strokeRect(CX-s,CY-s,s*2,s*2));[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(CX+a*SZ[0],CY+b*SZ[0]);ctx.lineTo(CX+a*SZ[2],CY+b*SZ[2]);ctx.stroke();});
  if(!B)return;const ms=turn===1&&state==='play'?moves(1):[];
  for(let p=0;p<24;p++){const a=xy(p);ctx.fillStyle='#5a3a1a';ctx.beginPath();ctx.arc(a.x,a.y,8,0,7);ctx.fill();
    if(!B[p]&&ms.some(m=>m[1]===p&&(m[0]<0||m[0]===sel))){ctx.fillStyle='rgba(255,90,95,'+(0.4+Math.sin(t*6)*0.2)+')';ctx.beginPath();ctx.arc(a.x,a.y,14,0,7);ctx.fill();}
    if(B[p]){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(a.x+3,a.y+5,25,0,7);ctx.fill();ctx.fillStyle=B[p]===1?'#fff':'#222';ctx.beginPath();ctx.arc(a.x,a.y,25,0,7);ctx.fill();ctx.strokeStyle=sel===p||last===p?'#ff5a5f':'#111';ctx.lineWidth=sel===p?6:3;ctx.stroke();
      ctx.strokeStyle=B[p]===1?'#ddd':'#555';ctx.lineWidth=2;ctx.beginPath();ctx.arc(a.x,a.y,15,0,7);ctx.stroke();if(phase==='remove'&&B[p]===2&&removable(2).includes(p)){ctx.strokeStyle='#ff5a5f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(a.x-12,a.y-12);ctx.lineTo(a.x+12,a.y+12);ctx.moveTo(a.x+12,a.y-12);ctx.lineTo(a.x-12,a.y+12);ctx.stroke();}}}
  K.text(ctx,'⚪ Tú: '+hand[0]+' en mano · '+cnt(1)+' en tablero',320,720,20,'#fff');K.text(ctx,'⚫ Máquina: '+hand[1]+' en mano · '+cnt(2)+' en tablero',320,750,20,'#fff');
  ctx.fillStyle='#fff';K.rr(ctx,60,20,520,54,16);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();K.text(ctx,msg,320,47,22,'#ff5a5f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&turn===2){ct-=dt;if(ct<=0)cpu();}K.stepParts(dt,300);draw();});
K.menu({big:'⚪⚫',title:'Molino',text:'Coloca tus 9 fichas por turnos y después muévelas por las líneas. Con tres en línea haces «molino» y quitas una ficha al rival. Gana quien deja al otro con 2 fichas o sin movimientos. Con 3 fichas puedes volar.',onPlay:reset,hint:'Toca un punto para colocar · toca ficha y destino para mover'});
window.__g={get state(){return state;},get B(){return B;},get hand(){return hand;},get turn(){return turn;},moves};
})();
