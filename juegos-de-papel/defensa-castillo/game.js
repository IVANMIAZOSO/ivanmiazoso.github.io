// Defensa del Castillo — tower defense. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var T=60,GW=14,GH=10,WP=[[-1,2],[3,2],[3,7],[7,7],[7,1],[11,1],[11,5],[9,5],[9,8],[14,8]];
var TW={arq:{n:'Arquero',e:'🏹',c:'#3dff8b',cost:50,r:150,rate:0.45,dmg:9,sp:700},can:{n:'Cañón',e:'💣',c:'#ff9a2e',cost:90,r:130,rate:1.3,dmg:26,sp:420,splash:60},hie:{n:'Hielo',e:'❄️',c:'#22e4ff',cost:70,r:120,rate:0.8,dmg:4,sp:600,slow:0.5},mag:{n:'Mago',e:'🔮',c:'#b24bff',cost:140,r:190,rate:1.0,dmg:40,sp:900,chain:3}};
var EN={slime:{hp:30,sp:55,g:6,c:'#3dff8b',r:14},rapido:{hp:22,sp:105,g:7,c:'#ffd23f',r:11},tanque:{hp:120,sp:38,g:15,c:'#8a93b8',r:18,arm:4},jefe:{hp:700,sp:30,g:120,c:'#ff3d6e',r:26,arm:6}};
var path=[],cells={},towers,enemies,shots,gold,lives,wave,spawnQ,spawnT,sel='arq',pick=null,state='menu',t=0,speedX=1,waveOn,ai=false,decor=[];
(function(){ for(var i=0;i<WP.length-1;i++){ var a=WP[i],b=WP[i+1],dx=Math.sign(b[0]-a[0]),dy=Math.sign(b[1]-a[1]),x=a[0],y=a[1]; while(x!==b[0]||y!==b[1]){ cells[x+','+y]=1; x+=dx; y+=dy; } cells[b[0]+','+b[1]]=1; }
  WP.forEach(function(p){ path.push([p[0]*T+T/2,p[1]*T+T/2]); }); for(var k=0;k<40;k++){ var x=K.ri(0,GW-1),y=K.ri(0,GH-1); if(!cells[x+','+y]) decor.push({x:x*T+K.rnd(8,52),y:y*T+K.rnd(8,52),k:K.ri(0,2)}); } })();
function reset(){ towers=[]; enemies=[]; shots=[]; gold=170; lives=20; wave=0; spawnQ=[]; spawnT=0; pick=null; waveOn=false; state='play'; }
function waveList(n){ var q=[],i; var cnt=6+n*2; for(i=0;i<cnt;i++) q.push(n%3===0&&i%3===0?'rapido':n>3&&i%4===3?'tanque':'slime'); if(n>6) for(i=0;i<n-4;i++) q.push('rapido'); if(n%5===0) q.push('jefe'); return q; }
function startWave(){ if(waveOn||state!=='play') return; wave++; spawnQ=waveList(wave); spawnT=0; waveOn=true; K.sfx('power'); }
function mkEnemy(k){ var d=EN[k],sc=1+(wave-1)*0.17; return {k:k,hp:d.hp*sc,max:d.hp*sc,sp:d.sp,x:path[0][0],y:path[0][1],seg:0,slow:0,g:d.g,c:d.c,r:d.r,arm:d.arm||0,wob:Math.random()*6,dist:0}; }
function tileAt(p){ return {x:Math.floor(p.x/T),y:Math.floor(p.y/T)}; }
function towerAt(x,y){ return towers.find(function(tw){ return tw.gx===x&&tw.gy===y; }); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing&&!ai) return; ai=false; var p=K.pos(e);
  if(p.x>=840){ var keys=Object.keys(TW); for(var i=0;i<4;i++) if(p.y>90+i*92&&p.y<170+i*92){ sel=keys[i]; pick=null; K.sfx('click'); return; } if(p.y>470&&p.y<525){ startWave(); return; } if(p.y>535){ speedX=speedX===1?2:1; K.sfx('click'); } return; }
  if(pick){ var bx=pick.x*T+T/2; if(p.y>pick.y*T-50&&p.y<pick.y*T-14){ if(p.x>bx-80&&p.x<bx-4) return upgrade(pick.tw); if(p.x>bx+4&&p.x<bx+80) return sell(pick.tw); } }
  var c=tileAt(p); if(c.x<0||c.y<0||c.x>=GW||c.y>=GH) return; var tw=towerAt(c.x,c.y); if(tw){ pick={x:c.x,y:c.y,tw:tw}; K.sfx('click'); return; } pick=null; if(cells[c.x+','+c.y]) return;
  var d=TW[sel]; if(gold<d.cost){ K.tone(150,0.15,'square',0.1); msg('Necesitas '+d.cost+' 🪙'); return; } gold-=d.cost; towers.push({k:sel,gx:c.x,gy:c.y,x:c.x*T+T/2,y:c.y*T+T/2,lv:1,cd:0,a:0,spent:d.cost}); K.sfx('pop'); K.burst(c.x*T+30,c.y*T+30,14,d.c,160,0.5,5); });
K.on('Space',function(){ startWave(); }); ['Digit1','Digit2','Digit3','Digit4'].forEach(function(k,i){ K.on(k,function(){ sel=Object.keys(TW)[i]; }); });
function cost(tw){ return Math.round(TW[tw.k].cost*0.8*tw.lv); }
function upgrade(tw){ if(tw.lv>=4) return; var c=cost(tw); if(gold<c){ msg('Necesitas '+c+' 🪙'); return; } gold-=c; tw.spent+=c; tw.lv++; K.sfx('power'); K.burst(tw.x,tw.y,20,'#ffd23f',200,0.6,5); }
function sell(tw){ gold+=Math.round(tw.spent*0.6); towers.splice(towers.indexOf(tw),1); pick=null; K.sfx('coin'); }
var M=null; function msg(s){ M={s:s,l:1.5}; }
function stat(tw,key){ var b=TW[tw.k][key]; if(key==='dmg') return b*(1+0.6*(tw.lv-1)); if(key==='r') return b*(1+0.1*(tw.lv-1)); if(key==='rate') return b*(1-0.08*(tw.lv-1)); return b; }
function hurt(e,d){ e.hp-=Math.max(1,d-e.arm); }
function step(dt){ if(waveOn){ spawnT-=dt; if(spawnT<=0&&spawnQ.length){ enemies.push(mkEnemy(spawnQ.shift())); spawnT=wave>8?0.55:0.8; } if(!spawnQ.length&&!enemies.length){ waveOn=false; gold+=20+wave*3; K.sfx('win'); msg('¡Oleada '+wave+' superada! +'+(20+wave*3)+' 🪙');
      if(wave>=20){ state='win'; var b=K.best('dc',lives); K.menu({big:'🏰',title:'¡Castillo a salvo!',text:'Has resistido las 20 oleadas con <b>'+lives+'</b> vidas.'+(b.record?'<br>🏆 ¡Nuevo récord!':''),btn:'↻ Jugar otra vez',onPlay:reset}); } } }
  if(ai&&!waveOn) startWave(); if(ai&&gold>=TW.arq.cost&&towers.length<14){ var spots=[[2,3],[4,6],[6,6],[8,2],[10,2],[10,4],[8,6],[12,6],[4,3],[6,2],[2,1],[12,2],[10,7],[8,4]]; var s=spots[towers.length]; var kk=towers.length%3===1?'can':towers.length%4===2?'hie':'arq'; if(gold>=TW[kk].cost&&!towerAt(s[0],s[1])){ gold-=TW[kk].cost; towers.push({k:kk,gx:s[0],gy:s[1],x:s[0]*T+30,y:s[1]*T+30,lv:1,cd:0,a:0,spent:TW[kk].cost}); } }
  for(var i=enemies.length-1;i>=0;i--){ var e=enemies[i]; if(e.slow>0) e.slow-=dt; var sp=e.sp*(e.slow>0?0.5:1)*dt, tg=path[e.seg+1]; if(!tg){ lives-=e.k==='jefe'?5:1; enemies.splice(i,1); K.sfx('hit'); K.shake(8,0.3); if(lives<=0){ lives=0; over(); return; } continue; }
    var dx=tg[0]-e.x,dy=tg[1]-e.y,d=Math.hypot(dx,dy); if(d<=sp){ e.x=tg[0]; e.y=tg[1]; e.seg++; } else { e.x+=dx/d*sp; e.y+=dy/d*sp; } e.dist+=sp;
    if(e.hp<=0){ gold+=e.g; K.burst(e.x,e.y,14,e.c,200,0.5,5); K.tone(700,0.05,'triangle',0.06); enemies.splice(i,1); } }
  towers.forEach(function(tw){ tw.cd-=dt; var r=stat(tw,'r'),tgt=null,bd=-1; enemies.forEach(function(e){ if(Math.hypot(e.x-tw.x,e.y-tw.y)<r&&e.dist>bd){ bd=e.dist; tgt=e; } }); if(tgt){ tw.a=Math.atan2(tgt.y-tw.y,tgt.x-tw.x);
      if(tw.cd<=0){ tw.cd=stat(tw,'rate'); shots.push({k:tw.k,x:tw.x,y:tw.y,tg:tgt,dmg:stat(tw,'dmg'),sp:TW[tw.k].sp,lv:tw.lv}); if(tw.k==='can') K.noise(0.1,0.12,500,null,'lowpass'); else K.tone(tw.k==='mag'?1100:800,0.04,'triangle',0.03); } } });
  for(var j=shots.length-1;j>=0;j--){ var s=shots[j],e2=s.tg,dx2=e2.x-s.x,dy2=e2.y-s.y,dd=Math.hypot(dx2,dy2),mv=s.sp*dt; if(dd<=mv+e2.r||enemies.indexOf(e2)<0){ if(enemies.indexOf(e2)>=0) impact(s,e2); shots.splice(j,1); } else { s.x+=dx2/dd*mv; s.y+=dy2/dd*mv; } } }
function impact(s,e){ var d=TW[s.k]; if(d.splash){ K.burst(e.x,e.y,16,'#ff9a2e',220,0.4,6); enemies.forEach(function(o){ if(Math.hypot(o.x-e.x,o.y-e.y)<d.splash) hurt(o,s.dmg); }); }
  else if(d.chain){ var hit=[e],cur=e; hurt(e,s.dmg); for(var c=0;c<d.chain+s.lv-1;c++){ var nx=null,bd=90; enemies.forEach(function(o){ var dd=Math.hypot(o.x-cur.x,o.y-cur.y); if(hit.indexOf(o)<0&&dd<bd){ bd=dd; nx=o; } }); if(!nx) break; hurt(nx,s.dmg*0.6); bolts.push({a:[cur.x,cur.y],b:[nx.x,nx.y],l:0.15}); hit.push(nx); cur=nx; } }
  else { hurt(e,s.dmg); if(d.slow) e.slow=1.5+s.lv*0.3; } }
var bolts=[];
function over(){ state='over'; K.sfx('lose'); var b=K.best('dc-w',wave); K.menu({big:'💥',title:'¡Han tomado el castillo!',text:'Has resistido hasta la oleada <b>'+wave+'</b>.'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: oleada '+b.best),btn:'↻ Defender otra vez',onPlay:reset}); }
function draw(dt){ K.base(); ctx.fillStyle='#2f8f4e'; ctx.fillRect(0,0,840,600); for(var x=0;x<GW;x++) for(var y=0;y<GH;y++){ if(cells[x+','+y]){ ctx.fillStyle=(x+y)%2?'#d9b27a':'#cfa66c'; ctx.fillRect(x*T,y*T,T,T); } else if((x+y)%2){ ctx.fillStyle='rgba(255,255,255,.04)'; ctx.fillRect(x*T,y*T,T,T); } }
  ctx.fillStyle='rgba(120,80,40,.25)'; for(var k in cells){ var p=k.split(','); for(var q=0;q<3;q++) { ctx.beginPath(); ctx.arc(p[0]*T+12+q*17,p[1]*T+18+(q*13)%30,3,0,7); ctx.fill(); } }
  decor.forEach(function(d){ if(d.k===0){ ctx.fillStyle='#1e6b3a'; ctx.beginPath(); ctx.arc(d.x,d.y,10,0,7); ctx.fill(); } else if(d.k===1){ ctx.fillStyle='#ff6bd6'; ctx.beginPath(); ctx.arc(d.x,d.y,3,0,7); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(d.x+6,d.y+3,3,0,7); ctx.fill(); } else { ctx.fillStyle='#8a93b8'; ctx.beginPath(); ctx.ellipse(d.x,d.y,8,5,0,0,7); ctx.fill(); } });
  // castillo
  ctx.save(); ctx.translate(800,8*T+30); ctx.fillStyle='#b8b0d8'; ctx.fillRect(-30,-50,60,70); ctx.fillStyle='#8a80b8'; for(var b=0;b<4;b++) ctx.fillRect(-30+b*17,-62,10,14); ctx.fillStyle='#5a2a8a'; K.rr(ctx,-10,-12,20,32,8); ctx.fill(); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.moveTo(0,-62); ctx.lineTo(0,-90); ctx.lineTo(22,-82+Math.sin(t*5)*3); ctx.lineTo(0,-74); ctx.fill(); ctx.restore();
  ctx.save(); K.applyShake(ctx,dt);
  if(towers) towers.forEach(function(tw){ var d=TW[tw.k]; ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(tw.x,tw.y+18,24,9,0,0,7); ctx.fill(); ctx.fillStyle='#9b8fc4'; K.rr(ctx,tw.x-22,tw.y-14,44,34,8); ctx.fill(); ctx.fillStyle=d.c; K.rr(ctx,tw.x-18,tw.y-20,36,14,6); ctx.fill();
    ctx.save(); ctx.translate(tw.x,tw.y-8); ctx.rotate(tw.a); ctx.fillStyle='#14052b'; ctx.fillRect(0,-4,24,8); ctx.restore(); K.text(ctx,d.e,tw.x,tw.y+6,20,'#fff','center','system-ui'); for(var l=0;l<tw.lv;l++){ ctx.fillStyle='#ffd23f'; ctx.fillRect(tw.x-18+l*10,tw.y+22,7,4); } });
  if(enemies) enemies.forEach(function(e){ var bob=Math.sin(t*8+e.wob)*3; ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(e.x,e.y+e.r*0.8,e.r,e.r*0.35,0,0,7); ctx.fill(); ctx.fillStyle=e.slow>0?'#9fefff':e.c; ctx.beginPath(); ctx.ellipse(e.x,e.y+bob*0.3,e.r,e.r-bob*0.3,0,0,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(e.x-e.r*0.35,e.y-e.r*0.2,e.r*0.28,0,7); ctx.arc(e.x+e.r*0.35,e.y-e.r*0.2,e.r*0.28,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(e.x-e.r*0.3,e.y-e.r*0.15,e.r*0.13,0,7); ctx.arc(e.x+e.r*0.4,e.y-e.r*0.15,e.r*0.13,0,7); ctx.fill();
    if(e.k==='jefe'){ ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.moveTo(e.x-14,e.y-e.r+2); ctx.lineTo(e.x-10,e.y-e.r-12); ctx.lineTo(e.x-3,e.y-e.r-2); ctx.lineTo(e.x+3,e.y-e.r-14); ctx.lineTo(e.x+8,e.y-e.r-2); ctx.lineTo(e.x+14,e.y-e.r-12); ctx.lineTo(e.x+16,e.y-e.r+2); ctx.fill(); }
    ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(e.x-16,e.y-e.r-10,32,5); ctx.fillStyle=e.hp/e.max>0.5?'#3dff8b':'#ff3d6e'; ctx.fillRect(e.x-16,e.y-e.r-10,32*Math.max(0,e.hp/e.max),5); });
  if(shots) shots.forEach(function(s){ ctx.fillStyle=TW[s.k].c; ctx.beginPath(); ctx.arc(s.x,s.y,s.k==='can'?7:4,0,7); ctx.fill(); });
  for(var bi=bolts.length-1;bi>=0;bi--){ var bo=bolts[bi]; ctx.strokeStyle='#e0b0ff'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(bo.a[0],bo.a[1]); ctx.lineTo((bo.a[0]+bo.b[0])/2+K.rnd(-8,8),(bo.a[1]+bo.b[1])/2+K.rnd(-8,8)); ctx.lineTo(bo.b[0],bo.b[1]); ctx.stroke(); bo.l-=dt; if(bo.l<=0) bolts.splice(bi,1); }
  K.drawParts(ctx);
  if(pick){ var tw=pick.tw,rr=stat(tw,'r'); ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.fillStyle='rgba(255,255,255,.08)'; ctx.beginPath(); ctx.arc(tw.x,tw.y,rr,0,7); ctx.fill(); ctx.stroke(); var bx=tw.x,by=pick.y*T-50;
    ctx.fillStyle=tw.lv<4?'#3dff8b':'#666'; K.rr(ctx,bx-80,by,76,36,10); ctx.fill(); K.text(ctx,tw.lv<4?'⬆ '+cost(tw):'MAX',bx-42,by+18,16,'#14052b','center','Nunito,sans-serif'); ctx.fillStyle='#ff3d6e'; K.rr(ctx,bx+4,by,76,36,10); ctx.fill(); K.text(ctx,'💰 '+Math.round(tw.spent*0.6),bx+42,by+18,16,'#fff','center','Nunito,sans-serif'); }
  ctx.restore();
  // panel lateral
  var g=ctx.createLinearGradient(840,0,960,600); g.addColorStop(0,'#2a0b55'); g.addColorStop(1,'#14052b'); ctx.fillStyle=g; ctx.fillRect(840,0,120,600);
  K.text(ctx,'🪙 '+(gold||0),900,24,22,'#ffd23f'); K.text(ctx,'❤ '+(lives==null?20:lives),900,54,20,'#ff3d6e'); K.text(ctx,'Oleada '+(wave||0)+'/20',900,78,15,'#fff','center','Nunito,sans-serif');
  Object.keys(TW).forEach(function(k,i){ var d=TW[k],y=90+i*92; ctx.fillStyle=sel===k?d.c:'rgba(255,255,255,.08)'; K.rr(ctx,848,y,104,82,12); ctx.fill(); K.text(ctx,d.e,900,y+24,28,'#fff','center','system-ui'); K.text(ctx,d.n,900,y+52,15,sel===k?'#14052b':'#fff','center','Nunito,sans-serif'); K.text(ctx,d.cost+' 🪙',900,y+70,14,sel===k?'#14052b':(gold>=d.cost?'#ffd23f':'#888'),'center','Nunito,sans-serif'); });
  ctx.fillStyle=waveOn?'#555':'#3dff8b'; K.rr(ctx,848,470,104,55,12); ctx.fill(); K.text(ctx,waveOn?'En curso…':'▶ Oleada',900,498,18,'#14052b');
  ctx.fillStyle='rgba(255,255,255,.12)'; K.rr(ctx,848,535,104,50,12); ctx.fill(); K.text(ctx,'⏩ x'+speedX,900,560,18,'#fff');
  if(M&&M.l>0){ ctx.globalAlpha=Math.min(1,M.l); K.text(ctx,M.s,420,40,26,'#fff'); ctx.globalAlpha=1; M.l-=dt; } }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)){ for(var i=0;i<speedX;i++) step(dt); } K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🏰',title:'Defensa del Castillo',text:'Coloca torres junto al camino para frenar a los monstruos. Mejora las torres con oro y resiste 20 oleadas. ¡Cada 5 llega un jefe!',onPlay:reset,hint:'Elige torre en el panel y toca una casilla de hierba · toca una torre para mejorarla o venderla · Espacio: siguiente oleada'});
if(K.demo) setTimeout(function(){ ai=true; speedX=2; },80);
window.__g={get state(){return state;},get wave(){return wave;},get gold(){return gold;},startWave:startWave,get towers(){return towers.length;}};
})();
