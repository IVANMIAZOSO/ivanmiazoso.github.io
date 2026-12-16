// Moto de Colinas — acelera y equilibra tu moto por colinas sin dar la vuelta. Física propia. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
var B,camX,fuel,dist,best,coins,state='menu',t=0,cans,coinL,lastX;
function H(x){ var d=Math.max(0,x-400)/2000; return 380-Math.sin(x/260)*40*(1+d)-Math.sin(x/97)*14*(1+d*0.5)-Math.sin(x/600)*60*Math.min(2,d); }
function reset(){ B={x:300,y:H(300)-40,vx:0,vy:0,a:0,va:0,ground:false}; camX=0; fuel=100; dist=0; coins=0; cans=[]; coinL=[]; for(var x=1200;x<200000;x+=K.rnd(900,1400)) cans.push({x:x,got:false}); for(x=600;x<200000;x+=K.rnd(140,260)) coinL.push({x:x,got:false}); lastX=300; state='play'; }
var gas=0,brk=0; cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(p.x>480) gas=1; else brk=1; }); window.addEventListener('pointerup',function(){ gas=0; brk=0; });
K.pad([{l:'⏪',k:'ArrowLeft'},{l:'⏩',k:'ArrowRight',pos:'r'}]);
function step(dt){ var g=K.down('ArrowRight','KeyD','ArrowUp')||gas,b=K.down('ArrowLeft','KeyA','ArrowDown')||brk; if(fuel<=0) g=false;
  var WB=36,rx=B.x-Math.cos(B.a)*WB,ry=B.y-Math.sin(B.a)*WB,fx=B.x+Math.cos(B.a)*WB,fy=B.y+Math.sin(B.a)*WB,R=16,rg=ry+R>=H(rx)-1,fg=fy+R>=H(fx)-1; B.ground=rg||fg;
  B.vy+=900*dt; if(rg){ var sl=Math.atan2(H(rx+4)-H(rx-4),8); if(g){ B.vx+=Math.cos(sl)*520*dt; B.vy+=Math.sin(sl)*520*dt; fuel-=dt*3.2; } if(b){ B.vx*=Math.pow(0.3,dt); } }
  if(!B.ground){ if(g) B.va-=6*dt; if(b) B.va+=6*dt; } else { if(g) B.va-=2.5*dt; if(b) B.va+=2*dt; }
  B.vx*=Math.pow(0.85,dt); B.x+=B.vx*dt; B.y+=B.vy*dt; B.a+=B.va*dt; B.va*=Math.pow(0.4,dt); fuel-=dt*0.6;
  rx=B.x-Math.cos(B.a)*WB; ry=B.y-Math.sin(B.a)*WB; fx=B.x+Math.cos(B.a)*WB; fy=B.y+Math.sin(B.a)*WB; var pr=ry+R-H(rx),pf=fy+R-H(fx);
  if(pr>0||pf>0){ var push=Math.max(pr,pf); B.y-=push; if(B.vy>0){ if(B.vy>700){ K.shake(8,0.3); } B.vy*=-0.15; } var ta=Math.atan2(H(fx)-H(rx),fx-rx); B.va+=(ta-B.a)*14*dt*10*0.1; B.a+=(ta-B.a)*Math.min(1,dt*8); if(pr>0&&pf<=0) B.va-=0.4*dt*60*0.05; }
  var hx=B.x+Math.sin(B.a)*30,hy=B.y-Math.cos(B.a)*30-10; if(hy>H(hx)-4||Math.abs(B.a)>2.2&&B.ground) return crash();
  if(B.x>lastX+1){ dist=Math.max(dist,Math.round((B.x-300)/10)); lastX=B.x; }
  cans.forEach(function(c){ if(!c.got&&Math.abs(c.x-B.x)<40&&Math.abs(H(c.x)-30-B.y)<60){ c.got=true; fuel=100; K.sfx('power'); } }); coinL.forEach(function(c){ if(!c.got&&Math.abs(c.x-B.x)<30&&Math.abs(H(c.x)-40-B.y)<60){ c.got=true; coins++; K.tone(1100,0.06,'square',0.06); } });
  if(fuel<=0&&Math.abs(B.vx)<8) return crash(true); camX+=(B.x-300-camX)*Math.min(1,dt*5); if(Math.random()<dt*12&&g) K.tone(80+Math.abs(B.vx)/3,0.05,'sawtooth',0.04); }
function crash(nofuel){ state='over'; if(!nofuel){ K.sfx('boom'); K.burst(B.x-camX,B.y,40,['#ff9a2e','#ffd23f'],260,0.8,6); } else K.sfx('lose'); var b=K.best('mc',dist); setTimeout(function(){ K.menu({big:'🏍️',title:nofuel?'¡Sin gasolina!':'¡Te has caído!',text:'Distancia: <b>'+dist+' m</b> · Monedas: '+coins+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' m'),btn:'↻ Otra vez',onPlay:reset}); },700); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,540); g.addColorStop(0,'#5ab8ff'); g.addColorStop(1,'#c9ecff'); ctx.fillStyle=g; ctx.fillRect(0,0,960,540); if(!B) return;
  ctx.fillStyle='#8fc5a0'; ctx.beginPath(); ctx.moveTo(0,540); for(var x=0;x<=960;x+=20) ctx.lineTo(x,300-Math.sin((x+camX*0.3)/180)*50); ctx.lineTo(960,540); ctx.fill(); ctx.save(); K.applyShake(ctx,dt); ctx.translate(-camX,0);
  ctx.beginPath(); ctx.moveTo(camX,540); for(x=camX;x<=camX+980;x+=8) ctx.lineTo(x,H(x)); ctx.lineTo(camX+980,540); ctx.fillStyle='#8a5a2b'; ctx.fill(); ctx.strokeStyle='#4caf50'; ctx.lineWidth=10; ctx.beginPath(); for(x=camX;x<=camX+980;x+=8) ctx.lineTo(x,H(x)+3); ctx.stroke();
  ctx.font='26px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; cans.forEach(function(c){ if(!c.got&&c.x>camX-40&&c.x<camX+1000) ctx.fillText('⛽',c.x,H(c.x)-30); }); coinL.forEach(function(c){ if(!c.got&&c.x>camX-40&&c.x<camX+1000){ ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.ellipse(c.x,H(c.x)-40,9*Math.abs(Math.cos(t*4+c.x)),10,0,0,7); ctx.fill(); } });
  if(state!=='over'||true){ ctx.save(); ctx.translate(B.x,B.y); ctx.rotate(B.a); [-36,36].forEach(function(wx){ ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(wx,0,16,0,7); ctx.fill(); ctx.fillStyle='#bbb'; ctx.beginPath(); ctx.arc(wx,0,7,0,7); ctx.fill(); ctx.strokeStyle='#888'; ctx.lineWidth=2; ctx.beginPath(); var sp=B.x/16; ctx.moveTo(wx+Math.cos(sp)*14,Math.sin(sp)*14); ctx.lineTo(wx-Math.cos(sp)*14,-Math.sin(sp)*14); ctx.stroke(); });
    ctx.fillStyle='#ff3d3d'; ctx.beginPath(); ctx.moveTo(-36,-4); ctx.lineTo(-10,-22); ctx.lineTo(24,-22); ctx.lineTo(36,-4); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#333'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(36,0); ctx.lineTo(26,-30); ctx.stroke();
    ctx.fillStyle='#2a6bff'; ctx.fillRect(-8,-50,16,28); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(2,-58,11,0,7); ctx.fill(); ctx.fillStyle='#222'; ctx.fillRect(4,-62,10,6); ctx.restore(); }
  K.drawParts(ctx); ctx.restore(); K.text(ctx,dist+' m',20,30,28,'#fff','left'); K.text(ctx,'🪙 '+coins,20,64,22,'#ffd23f','left'); ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,700,18,240,22,11); ctx.fill(); ctx.fillStyle=fuel>25?'#3dff8b':'#ff3d3d'; K.rr(ctx,700,18,240*Math.max(0,fuel)/100,22,11); ctx.fill(); K.text(ctx,'⛽',690,30,20,'#fff','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.025)); K.stepParts(dt,400); draw(dt); });
reset(); state='menu';
K.menu({big:'🏍️',title:'Moto de Colinas',text:'Acelera para subir colinas y frena para no volcar. En el aire, acelerar inclina la moto hacia atrás y frenar hacia delante. Recoge ⛽ antes de quedarte sin gasolina y monedas por el camino. Si el piloto toca el suelo… ¡a empezar!',onPlay:reset,hint:'→ acelerar, ← frenar · en el móvil mantén pulsada la derecha (gas) o la izquierda (freno)'});
window.__g={get state(){return state;},get B(){return B;},get dist(){return dist;}};
})();
