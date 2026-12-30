// Fábrica de Donuts — juego incremental (idle). Código propio. Progreso guardado en este navegador.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var UP=[{n:'Ayudante',e:'🧑‍🍳',c:15,p:0.1},{n:'Horno',e:'🔥',c:100,p:1},{n:'Glaseadora',e:'🍫',c:1100,p:8},{n:'Cinta',e:'🏭',c:12000,p:47},{n:'Camión',e:'🚚',c:130000,p:260},{n:'Tienda',e:'🏪',c:1.4e6,p:1400},{n:'Satélite',e:'🛰️',c:2e7,p:7800},{n:'Portal',e:'🌀',c:3.3e8,p:44000}];
var CU=[{n:'Dedo de oro',c:100,d:'Clic ×2'},{n:'Masa extra',c:500,d:'Ayudantes ×2'},{n:'Hornos turbo',c:5000,d:'Hornos ×2'},{n:'Glaseado arcoíris',c:50000,d:'Todo ×1.5'},{n:'Guante mágico',c:250000,d:'Clic +1% DPS'}];
var S={d:0,tot:0,own:[0,0,0,0,0,0,0,0],cu:[],clicks:0},t=0,fl=[],pulse=0,gold=null,goldT=20,saveT=0,state='menu',sx=0,frenzy=0;
try{ var sv=JSON.parse(K.load('fd-save')||'null'); if(sv&&sv.own) S=sv; }catch(e){}
function has(i){ return S.cu.indexOf(i)>=0; }
function mult(i){ var m=1; if(i===0&&has(1)) m*=2; if(i===1&&has(2)) m*=2; if(has(3)) m*=1.5; return m; }
function dps(){ var s=0; UP.forEach(function(u,i){ s+=u.p*S.own[i]*mult(i); }); return s*(frenzy>0?7:1); }
function clickVal(){ return (has(0)?2:1)*(has(3)?1.5:1)+(has(4)?dps()*0.01:0); }
function cost(i){ return Math.ceil(UP[i].c*Math.pow(1.15,S.own[i])); }
function fmt(n){ if(n<1000) return n<10?n.toFixed(1).replace('.0',''):Math.floor(n).toString(); var u=['mil','M','mil M','B','mil B','T']; var k=Math.floor(Math.log10(n)/3); var v=n/Math.pow(10,k*3); return v.toFixed(v<10?2:v<100?1:0)+' '+u[Math.min(k,6)-1]; }
function clickDonut(x,y){ var v=clickVal(); S.d+=v; S.tot+=v; S.clicks++; pulse=1; fl.push({x:x+K.rnd(-20,20),y:y,v:v,t:1}); K.tone(500+Math.random()*200,0.04,'sine',0.08); if(Math.random()<0.3) K.burst(x,y,4,['#ff9ad6','#ffd23f','#7ad7ff'][K.ri(0,2)],150,0.5,4); }
function buy(i){ var c=cost(i); if(S.d<c) { K.tone(150,0.05,'square',0.05); return; } S.d-=c; S.own[i]++; K.sfx('coin'); }
function buyCU(i){ if(has(i)||S.d<CU[i].c) return; S.d-=CU[i].c; S.cu.push(i); K.sfx('power'); }
var DX=230,DY=330;
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e);
  if(gold&&Math.hypot(p.x-gold.x,p.y-gold.y)<40){ var r=Math.random(); if(r<0.5){ var g=Math.max(13,Math.min(S.d*0.15,dps()*900)); S.d+=g; S.tot+=g; fl.push({x:gold.x,y:gold.y,v:g,t:1.5}); } else frenzy=20; gold=null; K.sfx('win'); return; }
  if(Math.hypot(p.x-DX,p.y-DY)<150){ clickDonut(p.x,p.y); return; }
  if(p.x>480&&p.x<940&&p.y>110){ var i=Math.floor((p.y-110)/58); if(i>=0&&i<UP.length) buy(i); }
  if(p.y>40&&p.y<100&&p.x>480){ var j=Math.floor((p.x-480)/92); if(j>=0&&j<CU.length) buyCU(j); } });
K.on('Space',function(){ if(K.playing) clickDonut(DX,DY); }); for(var i=1;i<=8;i++)(function(i){ K.on('Digit'+i,function(){ if(K.playing) buy(i-1); }); })(i);
K.on('KeyR',function(){ if(K.playing&&confirm('¿Borrar tu progreso y empezar de cero?')){ S={d:0,tot:0,own:[0,0,0,0,0,0,0,0],cu:[],clicks:0}; K.save('fd-save',JSON.stringify(S)); } });
function step(dt){ var g=dps()*dt; S.d+=g; S.tot+=g; frenzy=Math.max(0,frenzy-dt); goldT-=dt; if(goldT<=0&&!gold){ gold={x:K.rnd(60,420),y:K.rnd(140,540),life:12}; goldT=K.rnd(40,90); } if(gold){ gold.life-=dt; if(gold.life<=0) gold=null; } saveT+=dt; if(saveT>3){ saveT=0; K.save('fd-save',JSON.stringify(S)); K.best('fd',Math.floor(S.tot)); } }
function donut(x,y,r,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.arc(6,10,r,0,7); ctx.fill(); ctx.fillStyle='#e0a15a'; ctx.beginPath(); ctx.arc(0,0,r,0,7); ctx.fill(); ctx.fillStyle='#ff7ab8'; ctx.beginPath(); for(var a=0;a<=Math.PI*2+0.01;a+=0.3){ var rr=r*0.9+Math.sin(a*5)*r*0.06; ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } ctx.fill();
  var SC=['#fff','#ffd23f','#22e4ff','#3dff8b','#b24bff']; for(var i=0;i<26;i++){ var a2=i*2.4,d=r*(0.45+(i%5)*0.09); ctx.save(); ctx.translate(Math.cos(a2)*d,Math.sin(a2)*d); ctx.rotate(i); ctx.fillStyle=SC[i%5]; ctx.fillRect(-r*0.06,-r*0.015,r*0.12,r*0.04); ctx.restore(); }
  ctx.fillStyle='#fff3e0'; ctx.globalAlpha=0.35; ctx.beginPath(); ctx.ellipse(-r*0.4,-r*0.5,r*0.25,r*0.1,-0.6,0,7); ctx.fill(); ctx.globalAlpha=1; ctx.fillStyle='#3b1f4a'; ctx.beginPath(); ctx.arc(0,0,r*0.3,0,7); ctx.fill(); ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,600); g.addColorStop(0,frenzy>0?'#ffe066':'#ffd6e8'); g.addColorStop(1,'#c9e9ff'); ctx.fillStyle=g; ctx.fillRect(0,0,960,600);
  sx+=dt*30; for(var i=0;i<12;i++) donut((i*137+sx)%1000-20,(i*97)%600,14,i+t*0.3); ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(0,0,960,600);
  pulse=Math.max(0,pulse-dt*6); ctx.save(); ctx.globalAlpha=0.5; ctx.fillStyle='#fff'; ctx.beginPath(); for(var k=0;k<12;k++){ var a=t*0.4+k*Math.PI/6; ctx.moveTo(DX,DY); ctx.arc(DX,DY,200,a,a+0.15); } ctx.fill(); ctx.restore(); donut(DX,DY,130*(1+pulse*0.06),t*0.2);
  fl.forEach(function(f){ f.t-=dt; f.y-=60*dt; ctx.globalAlpha=Math.max(0,f.t); K.text(ctx,'+'+fmt(f.v),f.x,f.y,22,'#7b2cbf'); ctx.globalAlpha=1; }); fl=fl.filter(function(f){ return f.t>0; });
  if(gold){ ctx.save(); ctx.translate(gold.x,gold.y); ctx.rotate(Math.sin(t*3)*0.3); ctx.shadowColor='#ffd23f'; ctx.shadowBlur=30; K.text(ctx,'🍩',0,0,56,'#ffd23f'); ctx.restore(); ctx.shadowBlur=0; K.text(ctx,'¡dorado!',gold.x,gold.y+40,14,'#a86f00'); }
  K.text(ctx,fmt(S.d)+' donuts',DX,60,38,'#3a1d7a'); K.text(ctx,'por segundo: '+fmt(dps())+(frenzy>0?'  ⚡×7 '+Math.ceil(frenzy)+' s':''),DX,100,18,'#7b2cbf','center','Nunito,sans-serif'); K.text(ctx,'Hechos en total: '+fmt(S.tot),DX,575,15,'#3a1d7a','center','Nunito,sans-serif');
  ctx.fillStyle='rgba(255,255,255,.75)'; K.rr(ctx,470,10,480,580,18); ctx.fill(); K.text(ctx,'Mejoras',530,26,15,'#7b2cbf','center','Nunito,sans-serif');
  CU.forEach(function(c,i){ var x=484+i*92,y=40,ok=!has(i)&&S.d>=c.c; ctx.fillStyle=has(i)?'#c8f7d4':ok?'#fff2a8':'#eee'; K.rr(ctx,x,y,86,60,10); ctx.fill(); K.text(ctx,c.d,x+43,y+18,12,'#3a1d7a','center','Nunito,sans-serif'); K.text(ctx,has(i)?'✔':fmt(c.c),x+43,y+42,15,has(i)?'#1f8a3a':'#7b2cbf','center','Nunito,sans-serif'); });
  UP.forEach(function(u,i){ var y=110+i*58,c=cost(i),ok=S.d>=c,vis=i===0||S.own[i-1]>0||S.tot>=u.c*0.5; ctx.fillStyle=ok?'#fff':'#f1eaf7'; K.rr(ctx,484,y,452,52,12); ctx.fill(); if(ok){ ctx.strokeStyle='#ff7ab8'; ctx.lineWidth=2; ctx.stroke(); }
    ctx.font='30px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(vis?u.e:'❔',516,y+27); K.text(ctx,vis?u.n:'???',548,y+18,19,'#3a1d7a','left'); K.text(ctx,'🍩 '+fmt(c)+'  ·  +'+fmt(u.p*mult(i))+'/s',548,y+38,13,ok?'#1f8a3a':'#8a7fa0','left','Nunito,sans-serif'); K.text(ctx,String(S.own[i]),915,y+27,26,'#7b2cbf','right'); });
  K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; if(K.playing) step(dt); K.stepParts(dt,300); draw(dt); });
window.addEventListener('beforeunload',function(){ K.save('fd-save',JSON.stringify(S)); });
K.menu({big:'🍩',title:'Fábrica de Donuts',text:'Pulsa el donut gigante para hornear. Contrata ayudantes, compra hornos y monta tu imperio dulce: la fábrica sigue produciendo sola. Atrapa los donuts dorados para premios. El progreso se guarda en este navegador.',btn:S.tot>0?'▶ Continuar':'▶ Empezar',onPlay:function(){ state='play'; },hint:'Clic/toque o Espacio en el donut · 1-8 comprar · R reiniciar'});
window.__g={get d(){return S.d;},clickDonut:clickDonut,buy:buy,dps:dps};
})();
