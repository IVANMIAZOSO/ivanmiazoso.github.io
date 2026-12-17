// Tres en Raya — contra la IA (minimax) o 2 jugadores. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,700);
var B,turn,state='menu',mode=1,diff=2,win=null,score=[0,0,0],t=0,anim=[],X0=75,Y0=150,S=150;
var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function reset(){ B=[0,0,0,0,0,0,0,0,0]; turn=1; win=null; anim=[]; state='play'; }
function check(b){ for(var i=0;i<8;i++){ var l=LINES[i]; if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[1]]===b[l[2]]) return {p:b[l[0]],l:l}; } return b.every(function(x){return x;})?{p:0}:null; }
function mm(b,p,depth){ var w=check(b); if(w) return w.p===2?10-depth:w.p===1?depth-10:0; var best=p===2?-99:99; for(var i=0;i<9;i++) if(!b[i]){ b[i]=p; var v=mm(b,3-p,depth+1); b[i]=0; best=p===2?Math.max(best,v):Math.min(best,v); } return best; }
function aiMove(){ var free=[]; B.forEach(function(x,i){ if(!x) free.push(i); }); var mv; if(diff===0||(diff===1&&Math.random()<0.4)) mv=free[K.ri(0,free.length-1)]; else { var bv=-99; free.forEach(function(i){ B[i]=2; var v=mm(B,1,1)+Math.random()*0.1; B[i]=0; if(v>bv){ bv=v; mv=i; } }); } place(mv); }
function place(i){ if(B[i]||win) return; B[i]=turn; anim[i]=0; K.tone(turn===1?520:390,0.08,'triangle',0.15); var w=check(B); if(w){ win=w; state='end'; score[w.p===0?2:w.p-1]++; K.sfx(w.p===0?'click':(mode===1&&w.p===2)?'lose':'win'); if(w.p) K.burst(300,400,60,w.p===1?'#22e4ff':'#ff3d6e',300,1,6); setTimeout(function(){ if(state==='end') reset(); },1600); return; } turn=3-turn; if(mode===1&&turn===2) setTimeout(aiMove,380); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||state!=='play'||(mode===1&&turn===2)) return; var p=K.pos(e),c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S); if(c>=0&&c<3&&r>=0&&r<3) place(r*3+c); });
'123456789'.split('').forEach(function(d,i){ K.on('Digit'+d,function(){ if(K.playing&&state==='play'&&!(mode===1&&turn===2)) place(i); }); });
function opts(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-trm="1">vs IA</button><button class="btn2'+(mode===2?' on':'')+'" data-trm="2">2 jugadores</button></div><div class="modes">'+['Fácil','Normal','Imbatible'].map(function(n,i){ return '<button class="btn2'+(diff===i?' on':'')+'" data-trd="'+i+'">'+n+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-trm],[data-trd]'); if(!b) return; if(b.dataset.trm){ mode=+b.dataset.trm; document.querySelectorAll('[data-trm]').forEach(function(x){ x.classList.toggle('on',x===b); }); } else { diff=+b.dataset.trd; document.querySelectorAll('[data-trd]').forEach(function(x){ x.classList.toggle('on',x===b); }); } score=[0,0,0]; });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,700); g.addColorStop(0,'#1b0b3a'); g.addColorStop(1,'#09142e'); ctx.fillStyle=g; ctx.fillRect(0,0,600,700);
  K.text(ctx,(mode===1?'Tú ':'X ')+score[0]+'  ·  Empates '+score[2]+'  ·  '+(mode===1?'IA ':'O ')+score[1],300,50,22,'#fff');
  if(B&&!win) K.text(ctx,mode===1?(turn===1?'Tu turno (X)':'La IA piensa…'):'Turno de '+(turn===1?'X':'O'),300,100,26,turn===1?'#22e4ff':'#ff3d6e');
  if(win) K.text(ctx,win.p===0?'¡Empate!':mode===1?(win.p===1?'¡Ganaste!':'Gana la IA'):'¡Gana '+(win.p===1?'X':'O')+'!',300,100,30,'#ffd23f');
  ctx.strokeStyle='#b388ff'; ctx.lineWidth=8; ctx.lineCap='round'; ctx.shadowColor='#b388ff'; ctx.shadowBlur=14; for(var k=1;k<3;k++){ ctx.beginPath(); ctx.moveTo(X0+k*S,Y0+10); ctx.lineTo(X0+k*S,Y0+3*S-10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X0+10,Y0+k*S); ctx.lineTo(X0+3*S-10,Y0+k*S); ctx.stroke(); } ctx.shadowBlur=0;
  if(!B) return; B.forEach(function(v,i){ if(!v) return; anim[i]=Math.min(1,(anim[i]||0)+dt*5); var a=anim[i],cx=X0+(i%3)*S+S/2,cy=Y0+Math.floor(i/3)*S+S/2,r=48*a; ctx.lineWidth=14; if(v===1){ ctx.strokeStyle='#22e4ff'; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=18; ctx.beginPath(); ctx.moveTo(cx-r,cy-r); ctx.lineTo(cx+r,cy+r); ctx.moveTo(cx+r,cy-r); ctx.lineTo(cx-r,cy+r); ctx.stroke(); } else { ctx.strokeStyle='#ff3d6e'; ctx.shadowColor='#ff3d6e'; ctx.shadowBlur=18; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2*a); ctx.stroke(); } ctx.shadowBlur=0; });
  if(win&&win.l){ var a1=win.l[0],a2=win.l[2]; ctx.strokeStyle='#ffd23f'; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(X0+(a1%3)*S+S/2,Y0+Math.floor(a1/3)*S+S/2); ctx.lineTo(X0+(a2%3)*S+S/2,Y0+Math.floor(a2/3)*S+S/2); ctx.stroke(); }
  K.drawParts(ctx); K.text(ctx,'Teclas 1–9 o toca una casilla',300,670,16,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,200); draw(dt); });
reset(); state='menu';
K.menu({big:'❌⭕',title:'Tres en Raya',text:'Alinea tres símbolos en fila, columna o diagonal. Juega contra la IA (en «Imbatible» nunca pierde) o con un amigo.',extra:opts(),onPlay:reset,hint:'Toca o haz clic en una casilla · teclas 1–9'});
window.__g={get state(){return state;},get board(){return B;},place:place,get turn(){return turn;}};
})();
