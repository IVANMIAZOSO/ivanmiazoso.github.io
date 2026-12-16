// Saltarín — plataformas 2D con niveles. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
var T=40;
// # suelo  = ladrillo  ? bloque sorpresa  o moneda  e enemigo  ^ pinchos  m plataforma móvil  s muelle  F bandera  P jugador
var LEVELS=[{n:'Prado Saltarín',sky:['#6fd3ff','#c9f3ff'],g:'#3dbb5a',map:[
"                                                                                                    ",
"                                                                                                    ",
"                                                                                                    ",
"                         ooo                                    ooo                                 ",
"                        =?=?=                 o o o            =====             ooo               ",
"                                             =======                            =====            F  ",
"            ?                                                          ooo                       #  ",
"                       e         ^^          o      e  e         s   =====     e                 #  ",
"  P     ooo        #######     #####     ##########################     ##########    ####   ####  ",
"################  ##########  ########  ###########################   ###########   ######################",
"################  ##########  ########  ###########################   ###########   ######################"]},
{n:'Cuevas de Cristal',sky:['#2a0b55','#6b2fa8'],g:'#8a5cff',map:[
"####################################################################################################",
"#                                                                                                  #",
"#                     ooo                       ooo                                              F #",
"#                    =====         mmm         =====            ooo                ooo          ####",
"#      ?=?                                               ^^^   =====      mmm     =====             #",
"#                 e                      o o o      #######                                  ####  #",
"#  P          #######        s         #########    #######         ^^^^                            #",
"#####   ####  #######    #######   ^^^ #########    #######   e   ############   e    e    ####     #",
"#####   ####  #######    ####### ##############^^^^#######  ###  ############  ############^^^^####",
"#####^^^####^^#######^^^^#######^##############################^^############^^####################"]},
{n:'Torre del Volcán',sky:['#3a0b0b','#ff6b2e'],g:'#ff3d3d',map:[
"                                                                                                    ",
"                                                                                     ooo         F  ",
"                                          ooo                    mmm                =====       ### ",
"                                         =====       e                     mmm                      ",
"                        ooo                        #####                                 e          ",
"                ?      =====      mmm                        ^^^             e          #####       ",
"          s                                 e   ^       #########     s    #####                    ",
"  P      ###      e          ^^         #########       #########   ####                            ",
" ####   #####   #####      ######     ###########^^^^^^^#########   ####^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
"^####^^^#####^^^#####^^^^^^######^^^^^###########################^^^####^^^^^^^^^^^^^^^^^^^^^^^^^^^^"]}];
var L,li=0,grid,P,ens,coinsArr,movers,springs,camX=0,score,coinsGot,lives,state='menu',t=0,ai=false,flag,lvlTime,checkX;
function load(i){ li=i; L=LEVELS[i]; grid=L.map.map(function(r){ return r.split(''); }); ens=[]; coinsArr=[]; movers=[]; springs=[]; flag=null;
  grid.forEach(function(row,y){ row.forEach(function(c,x){ if(c==='P'){ P={x:x*T+6,y:y*T,w:28,h:36,vx:0,vy:0,on:false,face:1,big:false,inv:0,jumpBuf:0,coy:0}; row[x]=' '; checkX=P.x; } else if(c==='e'){ ens.push({x:x*T+4,y:y*T+8,w:32,h:32,vx:-60,alive:true,sq:0}); row[x]=' '; } else if(c==='o'){ coinsArr.push({x:x*T+20,y:y*T+20,got:false}); row[x]=' '; } else if(c==='m'){ if(row[x-1]!=='m'&&!(row[x-1]===' '&&movers.some(function(m){return m.x0===(x-1)*T;}))) movers.push({x0:x*T,x:x*T,y:y*T,w:T*3,ph:Math.random()*6,dx:0}); row[x]=' '; } else if(c==='s'){ springs.push({x:x*T,y:y*T+20,c:0}); row[x]=' '; } else if(c==='F'){ flag={x:x*T,y:y*T}; row[x]=' '; } }); });
  movers=movers.filter(function(m,idx,a){ return !a.some(function(o){ return o!==m&&o.y===m.y&&o.x0<m.x0&&m.x0-o.x0<T*3; }); }); camX=0; lvlTime=0; state='play'; }
function solid(c){ return c==='#'||c==='='||c==='?'||c==='!'; }
function cell(x,y){ var gx=Math.floor(x/T),gy=Math.floor(y/T); if(gy<0) return ' '; if(gy>=grid.length) return ' '; var r=grid[gy]; return r[gx]||' '; }
function hitBlock(gx,gy){ var c=grid[gy][gx]; if(c==='?'){ grid[gy][gx]='!'; bumps.push({x:gx,y:gy,t:0.2}); if(!P.big){ powers.push({x:gx*T+20,y:gy*T-10,vy:-200,vx:80}); K.sfx('power'); } else { coinsGot++; score+=100; K.sfx('coin'); K.burst(gx*T+20,gy*T,10,'#ffd23f',200,0.5,5); } } else if(c==='='&&P.big){ grid[gy][gx]=' '; K.burst(gx*T+20,gy*T+20,14,L.g,260,0.6,7); K.noise(0.12,0.2,900,null,'lowpass'); score+=20; } else if(c==='='){ bumps.push({x:gx,y:gy,t:0.15}); K.tone(200,0.05,'square',0.08); } }
var bumps=[],powers=[];
function reset(){ score=0; coinsGot=0; lives=3; load(0); }
function jump(){ P.jumpBuf=0.12; }
K.on('Space',jump); K.on('ArrowUp',jump); K.on('KeyW',jump);
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'⤒',k:'Space',pos:'r'}]);
function rectHitsSolid(x,y,w,h){ for(var yy=y;yy<y+h;yy+=Math.min(h-0.01,T/2)) for(var xx=x;xx<x+w;xx+=Math.min(w-0.01,T/2)){ if(solid(cell(xx,yy))) return true; } return solid(cell(x+w-0.01,y+h-0.01))||solid(cell(x+w-0.01,y))||solid(cell(x,y+h-0.01)); }
function hurt(){ if(P.inv>0) return; if(P.big){ P.big=false; P.h=36; P.y+=12; P.inv=1.5; K.sfx('hit'); return; } die(); }
function die(){ if(state!=='play') return; state='dying'; lives--; K.sfx('lose'); K.shake(10,0.4); P.vy=-500; setTimeout(function(){ if(lives<=0){ state='over'; var b=K.best('sa',score); K.menu({big:'🍄',title:'¡Fin del juego!',text:'Puntos: <b>'+score+'</b> · Monedas: '+coinsGot+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Empezar de nuevo',onPlay:reset}); } else { var keep=[score,coinsGot,lives]; load(li); score=keep[0]; coinsGot=keep[1]; lives=keep[2]; if(checkX>P.x){ P.x=checkX; } } },1300); }
function step(dt){ if(state==='dying'){ P.vy+=1500*dt; P.y+=P.vy*dt; return; } if(state!=='play') return; lvlTime+=dt;
  var l=K.down('ArrowLeft','KeyA'),r=K.down('ArrowRight','KeyD'),run=K.down('ShiftLeft','KeyX');
  if(ai){ r=true; var ahead=P.x+50; var gap=!solid(cell(ahead,P.y+P.h+10))&&!solid(cell(ahead+40,P.y+P.h+10)); var wall=solid(cell(ahead,P.y+P.h-10)); var en=ens.find(function(e){ return e.alive&&e.x>P.x&&e.x-P.x<110&&Math.abs(e.y-P.y)<60; }); var sp=cell(ahead+20,P.y+P.h+10)==='^'||cell(ahead+40,P.y+P.h-5)==='^'; if(P.on&&(gap||wall||en||sp)) jump(); if(P.vy<0) K.keys.Space=true; else K.keys.Space=false; }
  var acc=P.on?1800:1100,max=run?300:210; if(l){ P.vx-=acc*dt; P.face=-1; } if(r){ P.vx+=acc*dt; P.face=1; } if(!l&&!r) P.vx*=Math.pow(P.on?0.0005:0.2,dt); P.vx=K.clamp(P.vx,-max,max);
  if(P.on) P.coy=0.1; else P.coy-=dt; if(P.jumpBuf>0){ P.jumpBuf-=dt; if(P.coy>0){ P.vy=-640; P.on=false; P.coy=0; P.jumpBuf=0; K.sfx('jump'); } }
  if(!K.down('Space','ArrowUp','KeyW')&&P.vy<-250) P.vy=-250; P.vy=Math.min(900,P.vy+1700*dt);
  P.x+=P.vx*dt; if(P.x<0) P.x=0; if(rectHitsSolid(P.x,P.y,P.w,P.h)){ if(P.vx>0) P.x=Math.floor((P.x+P.w)/T)*T-P.w-0.01; else P.x=Math.floor(P.x/T+1)*T+0.01; P.vx=0; }
  var mv=null; movers.forEach(function(m){ var nx=m.x0+Math.sin(t*1.2+m.ph)*80; m.dx=nx-m.x; m.x=nx; if(P.vy>=0&&P.x+P.w>m.x&&P.x<m.x+m.w&&P.y+P.h<=m.y+8&&P.y+P.h+P.vy*dt>=m.y-1) mv=m; });
  P.y+=P.vy*dt; P.on=false; if(rectHitsSolid(P.x,P.y,P.w,P.h)){ if(P.vy>0){ P.y=Math.floor((P.y+P.h)/T)*T-P.h-0.01; P.on=true; } else { var gy=Math.floor(P.y/T); hitBlock(Math.floor((P.x+P.w/2)/T),gy); P.y=(gy+1)*T+0.01; } P.vy=0; }
  if(mv){ P.y=mv.y-P.h; P.vy=0; P.on=true; P.x+=mv.dx; }
  springs.forEach(function(s){ if(P.vy>=0&&P.x+P.w>s.x+4&&P.x<s.x+T-4&&P.y+P.h>=s.y&&P.y+P.h<=s.y+24){ P.vy=-1050; s.c=0.25; K.tone(300,0.2,'sine',0.15,900); } if(s.c>0) s.c-=dt; });
  var feet=cell(P.x+P.w/2,P.y+P.h+2); if(feet==='^'||cell(P.x+P.w/2,P.y+P.h-4)==='^') hurt(); if(P.y>grid.length*T+80) die();
  if(P.inv>0) P.inv-=dt;
  ens.forEach(function(e){ if(!e.alive){ e.sq-=dt; return; } e.x+=e.vx*dt; var front=e.vx<0?e.x-1:e.x+e.w+1; if(solid(cell(front,e.y+e.h/2))||!solid(cell(front,e.y+e.h+4))) e.vx=-e.vx;
    if(P.x+P.w>e.x&&P.x<e.x+e.w&&P.y+P.h>e.y&&P.y<e.y+e.h){ if(P.vy>0&&P.y+P.h-e.y<20){ e.alive=false; e.sq=0.5; P.vy=-420; score+=200; K.sfx('pop'); K.burst(e.x+16,e.y+16,12,'#b24bff',200,0.5,5); } else hurt(); } });
  coinsArr.forEach(function(c){ if(!c.got&&Math.abs(c.x-(P.x+P.w/2))<24&&Math.abs(c.y-(P.y+P.h/2))<28){ c.got=true; coinsGot++; score+=50; K.sfx('coin'); } });
  powers.forEach(function(p){ p.vy+=1200*dt; p.y+=p.vy*dt; p.x+=p.vx*dt; if(solid(cell(p.x,p.y+12))){ p.y=Math.floor((p.y+12)/T)*T-12; p.vy=0; } if(solid(cell(p.x+(p.vx>0?12:-12),p.y))) p.vx=-p.vx; if(!p.got&&Math.abs(p.x-(P.x+P.w/2))<28&&Math.abs(p.y-(P.y+P.h/2))<32){ p.got=true; if(!P.big){ P.big=true; P.y-=12; P.h=48; } score+=500; K.sfx('power'); } }); powers=powers.filter(function(p){ return !p.got&&p.y<1000; });
  if(P.x>checkX+T*30) checkX=P.x;
  if(flag&&P.x+P.w>flag.x+10){ state='win'; var bonus=Math.max(0,Math.round(300-lvlTime)*10); score+=bonus; K.sfx('win'); K.burst(flag.x,flag.y,80,'#ffd23f',400,1.2,7);
    setTimeout(function(){ if(li<LEVELS.length-1) K.menu({big:'🚩',title:'¡'+L.n+' superado!',text:'Tiempo: '+lvlTime.toFixed(1)+' s · Bonus +'+bonus+' · Puntos: <b>'+score+'</b>',btn:'▶ Siguiente: '+LEVELS[li+1].n,onPlay:function(){ var k=[score,coinsGot,lives]; load(li+1); score=k[0]; coinsGot=k[1]; lives=k[2]; }});
      else { var b=K.best('sa',score); K.menu({big:'👑',title:'¡Has completado Saltarín!',text:'Puntos finales: <b>'+score+'</b> · Monedas: '+coinsGot+(b.record?'<br>🏆 ¡Nuevo récord!':''),btn:'↻ Jugar otra vez',onPlay:reset}); } },1000); }
  camX+=(K.clamp(P.x-400,0,grid[0].length*T-960)-camX)*Math.min(1,dt*8); }
function tile(c,x,y,gx,gy){ if(c==='#'){ var top=!solid(cell(x+20,y-20)); ctx.fillStyle='#7a4a2a'; ctx.fillRect(x,y,T,T); ctx.fillStyle='rgba(0,0,0,.15)'; ctx.fillRect(x+((gx*7+gy*3)%4)*8,y+12+((gx+gy)%3)*7,8,6); if(top){ ctx.fillStyle=L.g; ctx.fillRect(x,y,T,12); ctx.fillStyle='rgba(255,255,255,.25)'; ctx.fillRect(x,y,T,3); } }
  else if(c==='='){ ctx.fillStyle='#d9663a'; ctx.fillRect(x,y,T,T); ctx.strokeStyle='#7a2a12'; ctx.lineWidth=2; ctx.strokeRect(x+1,y+1,T-2,T/2-1); ctx.strokeRect(x+1,y+T/2,T/2-1,T/2-1); ctx.strokeRect(x+T/2,y+T/2,T/2-1,T/2-1); }
  else if(c==='?'||c==='!'){ ctx.fillStyle=c==='?'?'#ffd23f':'#a07a4a'; K.rr(ctx,x+1,y+1,T-2,T-2,6); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.3)'; ctx.stroke(); if(c==='?') K.text(ctx,'?',x+20,y+21+Math.sin(t*4)*1.5,26,'#fff'); }
  else if(c==='^'){ ctx.fillStyle='#e0e4ff'; for(var i=0;i<2;i++){ ctx.beginPath(); ctx.moveTo(x+i*20,y+T); ctx.lineTo(x+i*20+10,y+T-22); ctx.lineTo(x+i*20+20,y+T); ctx.fill(); } } }
function hero(){ ctx.save(); ctx.translate(P.x+P.w/2-camX,P.y+P.h); ctx.scale(P.face,1); if(P.inv>0&&Math.floor(t*14)%2) ctx.globalAlpha=0.4; var h=P.h,sq=P.on?1+Math.abs(Math.sin(t*14))*0.05*(Math.abs(P.vx)>20?1:0):0.95;
  ctx.fillStyle='#22e4ff'; K.rr(ctx,-14,-h*sq,28,h*sq,12); ctx.fill(); ctx.fillStyle='#ff3d6e'; K.rr(ctx,-15,-h*sq,30,12,6); ctx.fill(); ctx.fillRect(4,-h*sq+4,14,5);
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(5,-h*sq+20,6,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(7,-h*sq+20,3,0,7); ctx.fill();
  ctx.fillStyle='#14052b'; var ph=Math.sin(t*16)*(Math.abs(P.vx)>20&&P.on?6:0); ctx.fillRect(-10+ph,-4,9,5); ctx.fillRect(2-ph,-4,9,5); ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,540); g.addColorStop(0,L.sky[0]); g.addColorStop(1,L.sky[1]); ctx.fillStyle=g; ctx.fillRect(0,0,960,540);
  for(var i=0;i<8;i++){ var hx=((i*260-camX*0.3)%2080+2080)%2080-200; ctx.fillStyle='rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(hx,420,160,Math.PI,0); ctx.fill(); }
  for(var c2=0;c2<6;c2++){ var cx=((c2*340-camX*0.15-t*10)%2040+2040)%2040-200; ctx.fillStyle='rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(cx,80+c2%3*40,26,0,7); ctx.arc(cx+30,70+c2%3*40,32,0,7); ctx.arc(cx+62,82+c2%3*40,24,0,7); ctx.fill(); }
  ctx.save(); K.applyShake(ctx,dt); var x0=Math.floor(camX/T),off=(540-grid.length*T);
  ctx.translate(0,off); for(var y=0;y<grid.length;y++) for(var x=x0;x<x0+26;x++){ var c=grid[y][x]; if(!c||c===' ') continue; var by=0; bumps.forEach(function(b){ if(b.x===x&&b.y===y) by=-Math.sin(b.t/0.2*Math.PI)*8; }); tile(c,x*T-camX,y*T+by,x,y); }
  bumps.forEach(function(b){ b.t-=dt; }); bumps=bumps.filter(function(b){ return b.t>0; });
  movers.forEach(function(m){ ctx.fillStyle='#ffd23f'; K.rr(ctx,m.x-camX,m.y,m.w,16,8); ctx.fill(); ctx.fillStyle='#ff9a2e'; for(var k=0;k<3;k++) ctx.fillRect(m.x-camX+10+k*40,m.y+4,20,4); });
  springs.forEach(function(s){ ctx.fillStyle='#ff3d6e'; var sq=s.c>0?8:0; ctx.fillRect(s.x-camX+6,s.y+sq,28,8); ctx.strokeStyle='#ccc'; ctx.lineWidth=3; ctx.beginPath(); for(var k=0;k<4;k++){ ctx.lineTo(s.x-camX+(k%2?10:30),s.y+8+sq+k*(12-sq)/4); } ctx.stroke(); });
  coinsArr.forEach(function(c){ if(c.got) return; var w=Math.abs(Math.cos(t*4+c.x))*10+2; ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.ellipse(c.x-camX,c.y,w,13,0,0,7); ctx.fill(); ctx.strokeStyle='#c98a00'; ctx.lineWidth=2; ctx.stroke(); });
  powers.forEach(function(p){ ctx.fillStyle='#3dff8b'; ctx.beginPath(); ctx.arc(p.x-camX,p.y,13,0,7); ctx.fill(); K.text(ctx,'★',p.x-camX,p.y+1,16,'#fff'); });
  ens.forEach(function(e){ if(!e.alive&&e.sq<=0) return; var ex=e.x-camX; if(!e.alive){ ctx.fillStyle='#b24bff'; ctx.fillRect(ex,e.y+24,32,8); return; } ctx.fillStyle='#b24bff'; ctx.beginPath(); ctx.arc(ex+16,e.y+18,16,Math.PI,0); ctx.lineTo(ex+32,e.y+32); ctx.lineTo(ex,e.y+32); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(ex+10,e.y+14,5,0,7); ctx.arc(ex+22,e.y+14,5,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(ex+(e.vx<0?8:12),e.y+15,2.5,0,7); ctx.arc(ex+(e.vx<0?20:24),e.y+15,2.5,0,7); ctx.fill(); ctx.fillStyle='#14052b'; var fp=Math.sin(t*12)*3; ctx.fillRect(ex+3+fp,e.y+30,10,4); ctx.fillRect(ex+19-fp,e.y+30,10,4); });
  if(flag){ var fx=flag.x-camX; ctx.fillStyle='#eee'; ctx.fillRect(fx+18,flag.y-T*4,5,T*5); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.moveTo(fx+23,flag.y-T*4); ctx.lineTo(fx+70+Math.sin(t*5)*4,flag.y-T*4+18); ctx.lineTo(fx+23,flag.y-T*4+36); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(fx+20,flag.y-T*4,7,0,7); ctx.fill(); }
  if(P) hero(); ctx.translate(-camX,0); K.drawParts(ctx); ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,10,10,520,40,14); ctx.fill(); K.text(ctx,'⭐ '+(score||0)+'   🪙 '+(coinsGot||0)+'   ❤ '+(lives||0)+'   🗺 '+L.n,270,31,19,'#fff'); }
K.loop(function(dt){ t+=dt; if(K.playing||ai) step(dt); K.stepParts(dt,600); draw(dt); });
score=0; coinsGot=0; lives=3; load(0); state='menu';
K.menu({big:'🦘',title:'Saltarín',text:'Corre y salta por 3 mundos: prado, cuevas de cristal y volcán. Pisa a los bichos morados, abre los bloques ? para crecer y llega a la bandera.',onPlay:reset,hint:'← → mover · Espacio/↑ saltar (mantén para saltar más) · Shift/X correr'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get P(){return P;},get state(){return state;},get score(){return score;},load:load};
})();
