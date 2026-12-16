// Motos de Luz — no choques con las estelas. vs 3 bots o 2 jugadores. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var GW=96,GH=60,CS=10,grid,bikes,state='menu',mode=1,acc=0,t=0,wins=[0,0,0,0],round=0;
var COL=['#22e4ff','#ff3d6e','#ffd23f','#3dff8b'],NAME=['Tú','Rosa','Ámbar','Lima'];
function reset(){ wins=[0,0,0,0]; round=0; newRound(); }
function newRound(){ round++; grid=new Uint8Array(GW*GH); var st=[[10,30,1,0],[85,30,-1,0],[48,8,0,1],[48,52,0,-1]]; bikes=st.slice(0,mode===2?2:4).map(function(s,i){ return {x:s[0],y:s[1],dx:s[2],dy:s[3],q:null,alive:true,bot:mode===1?i>0:false}; }); bikes.forEach(function(b,i){ grid[b.y*GW+b.x]=i+1; }); acc=-1; state='play'; }
function turn(i,dx,dy){ var b=bikes[i]; if(!b||!b.alive) return; if(dx===-b.dx&&dy===-b.dy) return; b.q=[dx,dy]; }
[['KeyW',0,0,-1],['KeyS',0,0,1],['KeyA',0,-1,0],['KeyD',0,1,0]].forEach(function(a){ K.on(a[0],function(){ turn(a[1],a[2],a[3]); }); });
[['ArrowUp',0,-1],['ArrowDown',0,1],['ArrowLeft',-1,0],['ArrowRight',1,0]].forEach(function(a){ K.on(a[0],function(){ turn(mode===2?1:0,a[1],a[2]); }); });
K.swipe(document.getElementById('stage'),function(d){ turn(0,d==='left'?-1:d==='right'?1:0,d==='up'?-1:d==='down'?1:0); });
K.pad([{l:'◀',k:'KeyA'},{l:'▲',k:'KeyW'},{l:'▼',k:'KeyS'},{l:'▶',k:'KeyD',pos:'r'}]);
function free(x,y){ return x>=0&&y>=0&&x<GW&&y<GH&&!grid[y*GW+x]; }
function space(x,y,dx,dy){ var n=0; while(n<40&&free(x+dx*(n+1),y+dy*(n+1))) n++; return n; }
function bot(b){ var dirs=[[b.dx,b.dy],[b.dy,-b.dx],[-b.dy,b.dx]]; var sc=dirs.map(function(d,i){ var s=space(b.x,b.y,d[0],d[1]); if(s===0) return -1; var f=0,seen={},q=[[b.x+d[0],b.y+d[1]]]; while(q.length&&f<120){ var c=q.pop(),k=c[0]+c[1]*GW; if(seen[k]||!free(c[0],c[1])) continue; seen[k]=1; f++; q.push([c[0]+1,c[1]],[c[0]-1,c[1]],[c[0],c[1]+1],[c[0],c[1]-1]); } return f*3+Math.min(s,10)+(i===0?4:0)+Math.random()*3; }); var bi=0; sc.forEach(function(v,i){ if(v>sc[bi]) bi=i; }); b.dx=dirs[bi][0]; b.dy=dirs[bi][1]; }
function tick(){ bikes.forEach(function(b){ if(!b.alive) return; if(b.bot) bot(b); else if(b.q){ b.dx=b.q[0]; b.dy=b.q[1]; b.q=null; } });
  var next=bikes.map(function(b){ return b.alive?[b.x+b.dx,b.y+b.dy]:null; });
  bikes.forEach(function(b,i){ if(!b.alive) return; var n=next[i],crash=!free(n[0],n[1])||next.some(function(o,j){ return j!==i&&o&&o[0]===n[0]&&o[1]===n[1]; }); if(crash){ b.alive=false; K.burst(n[0]*CS,n[1]*CS,30,COL[i],260,0.7,5); K.sfx(i===0&&mode===1?'boom':'hit'); K.shake(6,0.3); } });
  bikes.forEach(function(b,i){ if(b.alive){ b.x+=b.dx; b.y+=b.dy; grid[b.y*GW+b.x]=i+1; } });
  var alive=bikes.filter(function(b){return b.alive;}); if(alive.length<=1||(mode===1&&!bikes[0].alive)){ state='end'; var w=alive.length===1?bikes.indexOf(alive[0]):-1; if(mode===1&&!bikes[0].alive&&alive.length>1) w=-2; if(w>=0) wins[w]++;
    setTimeout(function(){ var top=Math.max.apply(null,wins); if(top>=3){ var wi=wins.indexOf(top); state='over'; K.sfx(wi===0?'win':'lose'); if(wi===0) K.save('ml-wins',(+K.load('ml-wins')||0)+1); K.menu({big:'🏍️',title:mode===1?(wi===0?'¡Campeón de la parrilla!':'Gana '+NAME[wi]):'¡Gana '+(wi===0?'Azul':'Rosa')+'!',text:'Rondas: '+wins.slice(0,bikes.length).map(function(v,i){ return (mode===2?(i?'Rosa':'Azul'):NAME[i])+' '+v; }).join(' · '),btn:'↻ Nueva partida',extra:opts(),onPlay:reset}); } else newRound(); },1300); } }
function opts(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-mlm="1">vs 3 bots</button><button class="btn2'+(mode===2?' on':'')+'" data-mlm="2">2 jugadores</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-mlm]'); if(!b) return; mode=+b.dataset.mlm; document.querySelectorAll('[data-mlm]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
function draw(dt){ K.base(); ctx.fillStyle='#03020c'; ctx.fillRect(0,0,960,600); ctx.strokeStyle='rgba(34,228,255,.08)'; ctx.lineWidth=1; for(var x=0;x<=960;x+=40){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,600); ctx.stroke(); } for(var y=0;y<=600;y+=40){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(960,y); ctx.stroke(); }
  if(!grid) return; ctx.save(); K.applyShake(ctx,dt); ctx.shadowBlur=12; for(var i=0;i<GW*GH;i++){ var v=grid[i]; if(v){ ctx.fillStyle=COL[v-1]; ctx.shadowColor=COL[v-1]; ctx.fillRect((i%GW)*CS+1,Math.floor(i/GW)*CS+1,CS-2,CS-2); } } ctx.shadowBlur=0;
  bikes.forEach(function(b,i){ if(!b.alive) return; ctx.fillStyle='#fff'; ctx.shadowColor=COL[i]; ctx.shadowBlur=20; ctx.fillRect(b.x*CS-1,b.y*CS-1,CS+2,CS+2); ctx.shadowBlur=0; });
  ctx.strokeStyle='#22e4ff'; ctx.lineWidth=3; ctx.strokeRect(1,1,958,598); K.drawParts(ctx); ctx.restore();
  K.text(ctx,'Ronda '+round+' · Gana quien llegue a 3',480,20,16,'#fff'); bikes.forEach(function(b,i){ K.text(ctx,(mode===2?(i?'Rosa':'Azul'):NAME[i])+' '+wins[i],20+i*120,580,16,COL[i],'left'); });
  if(acc<0) K.text(ctx,'¡Prepárate!',480,300,44,'#fff'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing){ acc+=dt*14; while(acc>=1){ acc-=1; tick(); if(state!=='play') break; } } K.stepParts(dt,0); draw(dt); });
newRound(); state='menu';
K.menu({big:'🏍️',title:'Motos de Luz',text:'Tu moto deja una estela de luz sólida. Gira para encerrar a los rivales y no choques con nada. Gana la ronda el último en pie; la partida, el primero en ganar 3 rondas.',extra:opts(),onPlay:reset,hint:'Azul: WASD o flechas (1 jugador) · Rosa (2 jugadores): flechas · en el móvil desliza o usa los botones'});
window.__g={get state(){return state;},turn:turn,get bikes(){return bikes;}};
})();
