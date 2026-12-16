// Ajedrez — partida completa contra la máquina (enroque, al paso, coronación, jaque mate y tablas). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const S=70,OX=20,OY=170;const GL={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};const VAL={P:100,N:300,B:320,R:500,Q:900,K:0};
let b,st,turn,sel=null,legal=[],state='menu',t=0,last=null,msg='',think=0,lvl=2,hist,capt,halfm;
function init(){const r='RNBQKBNR';b=Array.from({length:8},()=>Array(8).fill(null));for(let c=0;c<8;c++){b[0][c]='b'+r[c];b[1][c]='bP';b[6][c]='wP';b[7][c]='w'+r[c];}st={c:{wK:1,wQ:1,bK:1,bQ:1},ep:null};turn='w';sel=null;legal=[];last=null;hist=[];capt={w:[],b:[]};halfm=0;}
const opp=s=>s==='w'?'b':'w',inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
function attacked(b,r,c,by){const pd=by==='w'?1:-1;for(const dc of[-1,1]){const rr=r+pd,cc=c+dc;if(inb(rr,cc)&&b[rr][cc]===by+'P')return true;}
  for(const[dr,dc]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const rr=r+dr,cc=c+dc;if(inb(rr,cc)&&b[rr][cc]===by+'N')return true;}
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(inb(rr,cc)&&b[rr][cc]===by+'K')return true;
    let k=1;while(true){const R=r+dr*k,C=c+dc*k;if(!inb(R,C))break;const p=b[R][C];if(p){if(p[0]===by){const tp=p[1];if(tp==='Q'||(tp==='R'&&(!dr||!dc))||(tp==='B'&&dr&&dc))return true;}break;}k++;}}return false;}
function kingPos(b,s){for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]===s+'K')return[r,c];return[-1,-1];}
function inCheck(b,s){const[r,c]=kingPos(b,s);return attacked(b,r,c,opp(s));}
function pseudo(b,s,st){const ms=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(!p||p[0]!==s)continue;const tp=p[1];
  const add=(R,C,f)=>ms.push({fr:r,fc:c,tr:R,tc:C,p,cap:b[R][C],...f});
  if(tp==='P'){const d=s==='w'?-1:1,start=s==='w'?6:1,last=s==='w'?0:7;if(inb(r+d,c)&&!b[r+d][c]){add(r+d,c,r+d===last?{pr:1}:{});if(r===start&&!b[r+2*d][c])add(r+2*d,c,{dbl:1});}
    for(const dc of[-1,1]){const R=r+d,C=c+dc;if(!inb(R,C))continue;if(b[R][C]&&b[R][C][0]!==s)add(R,C,R===last?{pr:1}:{});else if(st.ep&&st.ep[0]===R&&st.ep[1]===C)ms.push({fr:r,fc:c,tr:R,tc:C,p,cap:opp(s)+'P',ep:1});}}
  else if(tp==='N'||tp==='K'){const D=tp==='N'?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];for(const[dr,dc]of D){const R=r+dr,C=c+dc;if(inb(R,C)&&(!b[R][C]||b[R][C][0]!==s))add(R,C,{});}
    if(tp==='K'){const row=s==='w'?7:0;if(r===row&&c===4&&!attacked(b,row,4,opp(s))){if(st.c[s+'K']&&b[row][7]===s+'R'&&!b[row][5]&&!b[row][6]&&!attacked(b,row,5,opp(s)))add(row,6,{cs:'K'});if(st.c[s+'Q']&&b[row][0]===s+'R'&&!b[row][1]&&!b[row][2]&&!b[row][3]&&!attacked(b,row,3,opp(s)))add(row,2,{cs:'Q'});}}}
  else{const D=tp==='R'?[[1,0],[-1,0],[0,1],[0,-1]]:tp==='B'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];for(const[dr,dc]of D){let k=1;while(true){const R=r+dr*k,C=c+dc*k;if(!inb(R,C))break;if(b[R][C]){if(b[R][C][0]!==s)add(R,C,{});break;}add(R,C,{});k++;}}}}return ms;}
function apply(b,st,m){const nb=b.map(r=>r.slice());const s=m.p[0];nb[m.tr][m.tc]=m.pr?s+'Q':m.p;nb[m.fr][m.fc]=null;if(m.ep)nb[m.fr][m.tc]=null;if(m.cs){const row=m.fr;if(m.cs==='K'){nb[row][5]=nb[row][7];nb[row][7]=null;}else{nb[row][3]=nb[row][0];nb[row][0]=null;}}
  const c={...st.c};if(m.p[1]==='K'){c[s+'K']=0;c[s+'Q']=0;}const rk=(r,cc)=>{if(r===7&&cc===0)c.wQ=0;if(r===7&&cc===7)c.wK=0;if(r===0&&cc===0)c.bQ=0;if(r===0&&cc===7)c.bK=0;};rk(m.fr,m.fc);rk(m.tr,m.tc);
  return[nb,{c,ep:m.dbl?[(m.fr+m.tr)/2,m.fc]:null}];}
function legalMoves(b,s,st){return pseudo(b,s,st).filter(m=>{const[nb]=apply(b,st,m);return!inCheck(nb,s);});}
const CENTER=[0,1,2,3,3,2,1,0];
function evalB(b){let v=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(!p)continue;let x=VAL[p[1]];if(p[1]==='N'||p[1]==='B')x+=(CENTER[r]+CENTER[c])*6;if(p[1]==='P'){x+=(p[0]==='w'?6-r:r-1)*8+(c>=2&&c<=5?CENTER[r]*3:0);}if(p[1]==='Q')x+=(CENTER[r]+CENTER[c])*2;if(p[1]==='K')x+=(p[0]==='w'?(r===7?10:-10):(r===0?10:-10));v+=p[0]==='b'?x:-x;}return v;}
let nodes=0;
function search(b,st,s,d,al,be){nodes++;const ms=legalMoves(b,s,st);if(!ms.length)return inCheck(b,s)?(s==='b'?-99999-d:99999+d):0;if(d===0)return evalB(b);
  ms.sort((x,y)=>(y.cap?VAL[y.cap[1]]*10-VAL[y.p[1]]:0)-(x.cap?VAL[x.cap[1]]*10-VAL[x.p[1]]:0)+(y.pr?800:0)-(x.pr?800:0));
  if(s==='b'){let best=-Infinity;for(const m of ms){const[nb,ns]=apply(b,st,m);const v=search(nb,ns,'w',d-1,al,be);if(v>best)best=v;if(best>al)al=best;if(al>=be)break;}return best;}
  else{let best=Infinity;for(const m of ms){const[nb,ns]=apply(b,st,m);const v=search(nb,ns,'b',d-1,al,be);if(v<best)best=v;if(best<be)be=best;if(al>=be)break;}return best;}}
function aiMove(){const ms=legalMoves(b,'b',st);if(!ms.length)return;let best=-Infinity,bm=[];nodes=0;const depth=lvl;for(const m of ms){const[nb,ns]=apply(b,st,m);const v=search(nb,ns,'w',depth-1,-Infinity,Infinity)+Math.random()*(lvl===1?60:8);if(v>best){best=v;bm=[m];}}doMove(bm[0]);}
function doMove(m){if(m.cap)capt[m.p[0]].push(m.cap);halfm=(m.cap||m.p[1]==='P')?0:halfm+1;[b,st]=apply(b,st,m);last=m;hist.push(m);turn=opp(turn);sel=null;legal=[];
  m.cap?K.sfx('hit'):K.tone(m.p[0]==='w'?440:330,0.06,'triangle',0.12);if(m.pr)K.sfx('power');const ms=legalMoves(b,turn,st);const chk=inCheck(b,turn);
  if(!ms.length){end(chk?(turn==='b'?'w':'b'):'d',chk?'¡Jaque mate!':'Tablas por rey ahogado');return;}if(halfm>=100){end('d','Tablas por la regla de los 50 movimientos');return;}
  const pieces=b.flat().filter(Boolean);if(pieces.length===2||(pieces.length===3&&pieces.some(p=>p[1]==='B'||p[1]==='N'))){end('d','Tablas por material insuficiente');return;}
  msg=chk?(turn==='w'?'¡Estás en jaque!':'¡Jaque!'):(turn==='w'?'Tu turno (blancas)':'La máquina piensa…');if(chk)K.sfx('click');if(turn==='b')think=0.45;}
function end(w,why){state='over';msg=why;setTimeout(()=>{if(w==='w'){const rb=K.best('ajedrez-'+lvl,hist.length,true);K.sfx('win');K.menu({big:'♔',title:'¡Has ganado!',text:why+' en '+Math.ceil(hist.length/2)+' jugadas. '+(rb.record?'¡Tu victoria más rápida en este nivel!':''),btn:'↻ Otra partida',extra:lvlBtns(),bind:bindLvl,onPlay:start});}else{K.sfx(w==='b'?'lose':'click');K.menu({big:w==='b'?'♚':'🤝',title:w==='b'?'Gana la máquina':'Tablas',text:why+'.',btn:'↻ Otra partida',extra:lvlBtns(),bind:bindLvl,onPlay:start});}},1400);}
function lvlBtns(){return'<div class="lvls" style="display:flex;gap:8px;justify-content:center;margin:8px 0">'+['Fácil','Normal','Difícil'].map((n,i)=>'<button type="button" data-l="'+(i+1)+'" style="padding:6px 12px;border-radius:10px;border:3px solid #111;font-weight:700;background:'+(lvl===i+1?'#ffd23f':'#fff')+'">'+n+'</button>').join('')+'</div>';}
function bindLvl(ov){ov.querySelectorAll('[data-l]').forEach(bt=>bt.addEventListener('click',e=>{e.stopPropagation();lvl=+bt.dataset.l;ov.querySelectorAll('[data-l]').forEach(x=>x.style.background=+x.dataset.l===lvl?'#ffd23f':'#fff');K.sfx('click');}));}
function start(){init();state='play';msg='Tu turno (blancas)';}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!=='w')return;const p=K.pos(e);const c=Math.floor((p.x-OX)/S),r=Math.floor((p.y-OY)/S);if(!inb(r,c))return;
  const m=legal.find(m=>m.tr===r&&m.tc===c);if(m){doMove(m);return;}if(b[r][c]&&b[r][c][0]==='w'){sel=[r,c];legal=legalMoves(b,'w',st).filter(m=>m.fr===r&&m.fc===c);K.sfx('click');}else{sel=null;legal=[];}});
function draw(){K.base();ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(255,61,61,.22)';for(let y=0;y<860;y+=18)for(let x=(y/18%2)*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(300,62,250,44,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(260,100);ctx.lineTo(240,130);ctx.lineTo(290,104);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();K.text(ctx,msg||'Ajedrez',300,62,26,'#111','center','Bangers, "Lilita One", sans-serif');
  if(!b)return;ctx.fillStyle='#111';ctx.fillRect(OX-8,OY-8,8*S+16,8*S+16);const chk=inCheck(b,turn)?kingPos(b,turn):null;
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){ctx.fillStyle=(r+c)%2?'#ff7b54':'#fff3d6';ctx.fillRect(OX+c*S,OY+r*S,S,S);if(last&&((last.fr===r&&last.fc===c)||(last.tr===r&&last.tc===c))){ctx.fillStyle='rgba(0,180,216,.4)';ctx.fillRect(OX+c*S,OY+r*S,S,S);}
    if(chk&&chk[0]===r&&chk[1]===c){ctx.fillStyle='rgba(255,0,0,'+(0.4+0.3*Math.sin(t*8))+')';ctx.fillRect(OX+c*S,OY+r*S,S,S);}if(sel&&sel[0]===r&&sel[1]===c){ctx.strokeStyle='#2b59c3';ctx.lineWidth=5;ctx.strokeRect(OX+c*S+3,OY+r*S+3,S-6,S-6);}
    const p=b[r][c];if(p){ctx.font='54px "Segoe UI Symbol","Noto Sans Symbols 2","DejaVu Sans",serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=p[0]==='w'?3:2;ctx.strokeStyle=p[0]==='w'?'#111':'#fff';ctx.fillStyle=p[0]==='w'?'#fff':'#111';ctx.strokeText(GL[p[1]],OX+c*S+S/2,OY+r*S+S/2+3);ctx.fillText(GL[p[1]],OX+c*S+S/2,OY+r*S+S/2+3);}}
  legal.forEach(m=>{ctx.fillStyle=m.cap?'rgba(255,61,61,.7)':'rgba(43,89,195,.55)';ctx.beginPath();ctx.arc(OX+m.tc*S+S/2,OY+m.tr*S+S/2,m.cap?30:11,0,7);m.cap?(ctx.lineWidth=5,ctx.strokeStyle=ctx.fillStyle,ctx.stroke()):ctx.fill();});
  for(let i=0;i<8;i++){K.text(ctx,'abcdefgh'[i],OX+i*S+S/2,OY+8*S+22,16,'#111');}
  ctx.font='26px "Segoe UI Symbol","DejaVu Sans",serif';ctx.textAlign='left';ctx.fillStyle='#111';ctx.fillText('Capturas: '+capt.w.map(p=>GL[p[1]]).join(''),20,OY+8*S+56);ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=1;ctx.fillText('Máquina: '+capt.b.map(p=>GL[p[1]]).join(''),20,OY+8*S+88);ctx.strokeText('Máquina: '+capt.b.map(p=>GL[p[1]]).join(''),20,OY+8*S+88);
  K.text(ctx,'Nivel: '+['Fácil','Normal','Difícil'][lvl-1]+' · Jugada '+(Math.floor(hist.length/2)+1),300,140,18,'#111');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn==='b'&&think>0){think-=dt;if(think<=0)aiMove();}draw();});
init();
K.menu({big:'♞',title:'Ajedrez',text:'Juegas con blancas contra la máquina. Toca una pieza para ver sus movimientos y toca la casilla de destino. Incluye enroque, captura al paso y coronación automática en dama. Elige el nivel:',extra:lvlBtns(),bind:bindLvl,onPlay:start,hint:'Toca o haz clic: pieza y luego destino'});
window.__g={get state(){return state;},get b(){return b;},get turn(){return turn;},legalMoves:()=>legalMoves(b,turn,st),doMove,perft:(d)=>{const f=(bb,ss,s,dd)=>{if(!dd)return 1;let n=0;for(const m of legalMoves(bb,s,ss)){const[nb,ns]=apply(bb,ss,m);n+=f(nb,ns,opp(s),dd-1);}return n;};return f(b,st,turn,d);}};
})();
