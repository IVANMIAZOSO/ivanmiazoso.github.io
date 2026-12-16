// Dardos 301 — lanza 3 dardos por turno y baja de 301 a 0 exacto antes que la máquina. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,860);
var CX=320,CY=360,R=250,ORD=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],sc,turn,darts,thrown,aim,state='menu',t=0,msg='',msgT=0,startS,flyD=null,wob=0;
function reset(){ sc=[301,301]; turn=0; newTurn(); state='play'; }
function newTurn(){ darts=[]; thrown=0; startS=sc[turn]; if(turn===1) setTimeout(cpu,900); }
function scoreAt(x,y){ var dx=x-CX,dy=y-CY,d=Math.hypot(dx,dy)/R; if(d>1) return [0,'Fuera']; if(d<0.04) return [50,'Diana 50']; if(d<0.09) return [25,'25']; var a=(Math.atan2(dy,dx)*180/Math.PI+90+360+9)%360,n=ORD[Math.floor(a/18)]; if(d>0.58&&d<0.64) return [n*3,'Triple '+n]; if(d>0.94) return [n*2,'Doble '+n]; return [n,String(n)]; }
function posOf(n,ring){ var i=ORD.indexOf(n),a=(i*18-90)*Math.PI/180,r=R*(ring==='T'?0.61:ring==='D'?0.97:0.78); return [CX+Math.cos(a)*r,CY+Math.sin(a)*r]; }
function throwAt(x,y){ if(flyD) return; var s=12+wob*0; x+=K.rnd(-1,1)*s; y+=K.rnd(-1,1)*s; flyD={x:x,y:y,t:0}; K.tone(700,0.15,'sine',0.05,300); }
function land(){ var x=flyD.x,y=flyD.y; flyD=null; var r=scoreAt(x,y); darts.push([x,y]); thrown++; K.tone(220,0.05,'square',0.15); var ns=sc[turn]-r[0]; msg=r[1]+(r[0]?' (+'+r[0]+')':''); msgT=1;
  if(ns<0||ns===1){ msg='¡Te pasas! Se anula el turno'; sc[turn]=startS; K.tone(140,0.3,'sawtooth',0.1); return setTimeout(next,1100); }
  sc[turn]=ns; if(ns===0){ state='over'; K.sfx(turn===0?'win':'lose'); if(turn===0) K.burst(CX,CY,90,['#ffd23f','#ff3d6e','#3dff8b'],320,1.1,6); setTimeout(function(){ K.menu({big:'🎯',title:turn===0?'¡Ganaste la partida!':'Gana la máquina',text:'Para cerrar hay que llegar a 0 exacto. ¡Buen pulso!',btn:'↻ Otra partida',onPlay:reset}); },1000); return; }
  if(thrown>=3) setTimeout(next,1000); else if(turn===1) setTimeout(cpu,800); }
function next(){ turn=1-turn; newTurn(); }
function cpu(){ if(state!=='play'||turn!==1) return; var s=sc[1],n,ring; if(s===50) return throwCPU(CX,CY); if(s<=20){ n=s; ring='S'; } else if(s<=40&&s%2===0){ n=s/2; ring='D'; } else if(s<=60&&s%3===0){ n=s/3; ring='T'; } else if(s>62){ n=20; ring='T'; } else { n=Math.min(20,s-20); ring='S'; } var p=posOf(n,ring); throwCPU(p[0],p[1]); }
function throwCPU(x,y){ var e=26; flyD={x:x+K.rnd(-e,e),y:y+K.rnd(-e,e),t:0}; }
cv.addEventListener('pointermove',function(e){ aim=K.pos(e); });
cv.addEventListener('pointerdown',function(e){ if(!K.playing||state!=='play'||turn!==0||thrown>=3||flyD) return; aim=K.pos(e); });
cv.addEventListener('pointerup',function(e){ if(!K.playing||state!=='play'||turn!==0||thrown>=3||flyD) return; var p=K.pos(e); throwAt(p.x+Math.sin(t*2.3)*wob,p.y+Math.cos(t*1.7)*wob); });
function draw(dt){ K.base(); var g=ctx.createRadialGradient(320,360,50,320,360,600); g.addColorStop(0,'#3a1d0e'); g.addColorStop(1,'#120804'); ctx.fillStyle=g; ctx.fillRect(0,0,640,860); wob=14;
  ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(CX,CY,R+34,0,7); ctx.fill(); for(var i=0;i<20;i++){ var a0=(i*18-99)*Math.PI/180,a1=a0+Math.PI/10,dark=i%2===0; [[1,0.64,dark?'#1a1a1a':'#f3e3c0'],[0.64,0.58,dark?'#d42a2a':'#1e8a3c'],[0.58,0.06,dark?'#1a1a1a':'#f3e3c0'],[1,0.94,dark?'#d42a2a':'#1e8a3c']].forEach(function(r){ ctx.fillStyle=r[2]; ctx.beginPath(); ctx.arc(CX,CY,R*r[0],a0,a1); ctx.arc(CX,CY,R*r[1],a1,a0,true); ctx.fill(); });
    var am=(i*18-90)*Math.PI/180; K.text(ctx,String(ORD[i]),CX+Math.cos(am)*(R+18),CY+Math.sin(am)*(R+18),18,'#fff'); }
  ctx.fillStyle='#1e8a3c'; ctx.beginPath(); ctx.arc(CX,CY,R*0.09,0,7); ctx.fill(); ctx.fillStyle='#d42a2a'; ctx.beginPath(); ctx.arc(CX,CY,R*0.04,0,7); ctx.fill(); if(!sc) return;
  darts.forEach(function(d){ ctx.strokeStyle='#ccc'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(d[0],d[1]); ctx.lineTo(d[0]+14,d[1]+22); ctx.stroke(); ctx.fillStyle=turn===0?'#22e4ff':'#ff6ad5'; ctx.beginPath(); ctx.moveTo(d[0]+12,d[1]+20); ctx.lineTo(d[0]+24,d[1]+26); ctx.lineTo(d[0]+16,d[1]+34); ctx.fill(); });
  if(flyD){ flyD.t+=dt*4; var k=Math.min(1,flyD.t),s=1+(1-k)*2; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(flyD.x,flyD.y+(1-k)*200,4*s,0,7); ctx.fill(); if(k>=1) land(); }
  if(turn===0&&aim&&!flyD&&state==='play'&&thrown<3){ var ax=aim.x+Math.sin(t*2.3)*wob,ay=aim.y+Math.cos(t*1.7)*wob; ctx.strokeStyle='#3dff8b'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(ax,ay,12,0,7); ctx.moveTo(ax-18,ay); ctx.lineTo(ax+18,ay); ctx.moveTo(ax,ay-18); ctx.lineTo(ax,ay+18); ctx.stroke(); }
  [['Tú',0,'#22e4ff'],['Máquina',1,'#ff6ad5']].forEach(function(p,i){ var x=40+i*300; ctx.fillStyle=turn===p[1]?'rgba(255,255,255,.15)':'rgba(255,255,255,.05)'; K.rr(ctx,x,670,260,110,20); ctx.fill(); K.text(ctx,p[0],x+130,700,22,p[2]); K.text(ctx,String(sc[p[1]]),x+130,748,48,'#fff'); });
  K.text(ctx,(turn===0?'Tu turno':'Turno de la máquina')+' · dardo '+Math.min(3,thrown+1)+'/3',320,40,22,'#ffd23f'); K.text(ctx,'Cierra con 0 exacto · el triple (anillo interior) vale ×3, el doble ×2',320,820,15,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); if(msgT>0){ msgT-=dt; K.text(ctx,msg,320,90,30,'#fff'); } K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🎯',title:'Dardos 301',text:'Empiezas con 301 puntos. Lanza 3 dardos por turno y resta lo que marques. Gana quien llegue exactamente a 0; si te pasas (o te quedas en 1), se anula el turno. La mira se mueve un poco: suelta en el momento justo.',onPlay:reset,hint:'Apunta con el ratón o el dedo y suelta para lanzar'});
window.__g={get state(){return state;},get sc(){return sc;},get turn(){return turn;},scoreAt:scoreAt,throwAt:throwAt};
})();
