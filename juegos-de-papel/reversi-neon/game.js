// Reversi Neón — voltea fichas rodeándolas. vs IA o 2 jugadores. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,760);
var N=8,S=70,X0=40,Y0=120,B,turn,state='menu',mode=1,thinking=false,flips=[],t=0,last=null,cur=[3,2];
var W=[[100,-20,10,5,5,10,-20,100],[-20,-50,-2,-2,-2,-2,-50,-20],[10,-2,1,1,1,1,-2,10],[5,-2,1,0,0,1,-2,5],[5,-2,1,0,0,1,-2,5],[10,-2,1,1,1,1,-2,10],[-20,-50,-2,-2,-2,-2,-50,-20],[100,-20,10,5,5,10,-20,100]];
function reset(){ B=[]; for(var r=0;r<N;r++) B.push(new Array(N).fill(0)); B[3][3]=B[4][4]=2; B[3][4]=B[4][3]=1; turn=1; last=null; flips=[]; state='play'; }
var D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function caps(b,r,c,p){ if(b[r][c]) return []; var out=[]; D.forEach(function(d){ var line=[],rr=r+d[0],cc=c+d[1]; while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr][cc]===3-p){ line.push([rr,cc]); rr+=d[0]; cc+=d[1]; } if(line.length&&rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr][cc]===p) out=out.concat(line); }); return out; }
function moves(b,p){ var m=[]; for(var r=0;r<N;r++) for(var c=0;c<N;c++){ var f=caps(b,r,c,p); if(f.length) m.push({r:r,c:c,f:f}); } return m; }
function count(b,p){ var n=0; b.forEach(function(row){ row.forEach(function(x){ if(x===p) n++; }); }); return n; }
function score(b){ var s=0; for(var r=0;r<N;r++) for(var c=0;c<N;c++){ if(b[r][c]===2) s+=W[r][c]; else if(b[r][c]===1) s-=W[r][c]; } return s+(moves(b,2).length-moves(b,1).length)*3; }
function apply(b,m,p){ var nb=b.map(function(r){ return r.slice(); }); nb[m.r][m.c]=p; m.f.forEach(function(q){ nb[q[0]][q[1]]=p; }); return nb; }
function search(b,d,p,a,be){ var ms=moves(b,p); if(d===0||(!ms.length&&!moves(b,3-p).length)) return score(b); if(!ms.length) return search(b,d-1,3-p,a,be);
  if(p===2){ var v=-1e9; for(var i=0;i<ms.length;i++){ v=Math.max(v,search(apply(b,ms[i],2),d-1,1,a,be)); a=Math.max(a,v); if(a>=be) break; } return v; } var v2=1e9; for(var j=0;j<ms.length;j++){ v2=Math.min(v2,search(apply(b,ms[j],1),d-1,2,a,be)); be=Math.min(be,v2); if(a>=be) break; } return v2; }
function ai(){ var ms=moves(B,2),best=-1e10,bm=ms[0]; ms.forEach(function(m){ var v=search(apply(B,m,2),3,1,-1e9,1e9)+Math.random(); if(v>best){ best=v; bm=m; } }); return bm; }
function place(r,c){ if(state!=='play'||thinking) return; var f=caps(B,r,c,turn); if(!f.length){ K.tone(150,0.05,'square',0.05); return; } B[r][c]=turn; f.forEach(function(q,i){ B[q[0]][q[1]]=turn; flips.push({r:q[0],c:q[1],t:-i*0.05,p:turn}); }); last=[r,c]; K.tone(500+f.length*40,0.08,'triangle',0.1); next(); }
function next(){ turn=3-turn; if(!moves(B,turn).length){ turn=3-turn; if(!moves(B,turn).length){ return finish(); } }
  if(mode===1&&turn===2){ thinking=true; setTimeout(function(){ var m=ai(); thinking=false; if(m&&state==='play') place(m.r,m.c); },500); } }
function finish(){ state='over'; var a=count(B,1),b=count(B,2),msg=a>b?(mode===1?'¡Has ganado!':'¡Gana Cian!'):a<b?(mode===1?'Gana la IA':'¡Gana Rosa!'):'¡Empate!'; K.sfx(a>=b?'win':'lose'); if(mode===1&&a>b) K.save('rvwins',(+K.load('rvwins')||0)+1);
  setTimeout(function(){ K.menu({big:'⚫',title:msg,text:'Fichas: <b>'+a+' – '+b+'</b>'+(mode===1?'<br>Victorias contra la IA: '+(+K.load('rvwins')||0):''),btn:'↻ Otra partida',extra:opts(),onPlay:reset}); },900); }
function opts(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-rvm="1">vs IA</button><button class="btn2'+(mode===2?' on':'')+'" data-rvm="2">2 jugadores</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-rvm]'); if(!b) return; mode=+b.dataset.rvm; document.querySelectorAll('[data-rvm]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
cv.addEventListener('pointerdown',function(e){ if(!K.playing||(mode===1&&turn===2)) return; var p=K.pos(e),c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S); if(r>=0&&r<N&&c>=0&&c<N){ cur=[r,c]; place(r,c); } });
[['ArrowUp',-1,0],['ArrowDown',1,0],['ArrowLeft',0,-1],['ArrowRight',0,1]].forEach(function(a){ K.on(a[0],function(){ cur=[K.clamp(cur[0]+a[1],0,7),K.clamp(cur[1]+a[2],0,7)]; }); });
K.on('Space',function(){ if(K.playing&&!(mode===1&&turn===2)) place(cur[0],cur[1]); }); K.on('Enter',function(){ if(K.playing&&!(mode===1&&turn===2)) place(cur[0],cur[1]); });
var PC=['#22e4ff','#ff3d9a'];
function draw(dt){ K.base(); ctx.fillStyle='#0b0620'; ctx.fillRect(0,0,640,760); if(!B) return;
  ctx.fillStyle='#12093a'; K.rr(ctx,X0-10,Y0-10,N*S+20,N*S+20,18); ctx.fill(); ctx.shadowColor='#b24bff'; ctx.shadowBlur=20; ctx.strokeStyle='#b24bff'; ctx.lineWidth=3; ctx.stroke(); ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(178,75,255,.35)'; ctx.lineWidth=1.5; for(var i=0;i<=N;i++){ ctx.beginPath(); ctx.moveTo(X0+i*S,Y0); ctx.lineTo(X0+i*S,Y0+N*S); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X0,Y0+i*S); ctx.lineTo(X0+N*S,Y0+i*S); ctx.stroke(); }
  var showHints=state==='play'&&!(mode===1&&turn===2); if(showHints) moves(B,turn).forEach(function(m){ ctx.fillStyle=PC[turn-1]; ctx.globalAlpha=0.25+0.15*Math.sin(t*4); ctx.beginPath(); ctx.arc(X0+m.c*S+S/2,Y0+m.r*S+S/2,9,0,7); ctx.fill(); ctx.globalAlpha=1; });
  flips.forEach(function(f){ f.t+=dt; }); flips=flips.filter(function(f){ return f.t<0.3; });
  for(var r=0;r<N;r++) for(var c=0;c<N;c++){ var p=B[r][c]; if(!p) continue; var fl=flips.find(function(f){ return f.r===r&&f.c===c; }),sx=1,col=PC[p-1]; if(fl){ var k=K.clamp(fl.t/0.3,0,1); sx=Math.abs(Math.cos(k*Math.PI)); if(k<0.5) col=PC[2-p]; }
    var x=X0+c*S+S/2,y=Y0+r*S+S/2; ctx.save(); ctx.translate(x,y); ctx.scale(Math.max(0.08,sx),1); ctx.shadowColor=col; ctx.shadowBlur=16; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(0,0,27,0,7); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(-7,-8,10,0,7); ctx.fill(); ctx.restore(); }
  if(last){ ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.strokeRect(X0+last[1]*S+4,Y0+last[0]*S+4,S-8,S-8); }
  if(!K.isTouch&&showHints){ ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=2; ctx.setLineDash([5,5]); ctx.strokeRect(X0+cur[1]*S+2,Y0+cur[0]*S+2,S-4,S-4); ctx.setLineDash([]); }
  var a=count(B,1),b=count(B,2); [[1,a,140],[2,b,500]].forEach(function(q){ ctx.fillStyle=PC[q[0]-1]; ctx.shadowColor=PC[q[0]-1]; ctx.shadowBlur=turn===q[0]&&state==='play'?20:0; ctx.beginPath(); ctx.arc(q[2]-40,60,22,0,7); ctx.fill(); ctx.shadowBlur=0; K.text(ctx,String(q[1]),q[2]+10,62,34,'#fff'); });
  K.text(ctx,state==='play'?(thinking?'La IA piensa…':(mode===1?(turn===1?'Tu turno':'IA'):(turn===1?'Turno Cian':'Turno Rosa'))):'',320,62,20,'#ffd23f'); K.text(ctx,'Rodea fichas rivales para voltearlas',320,722,16,'rgba(255,255,255,.55)','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; draw(dt); });
reset(); state='menu';
K.menu({big:'⚫',title:'Reversi Neón',text:'Coloca fichas para encerrar las del rival entre dos tuyas y voltearlas. Las esquinas valen oro. Al llenarse el tablero gana quien tenga más fichas.',extra:opts(),onPlay:reset,hint:'Toca una casilla brillante · flechas + Espacio'});
window.__g={get state(){return state;},place:place,moves:function(){ return moves(B,turn); },get turn(){return turn;}};
})();
