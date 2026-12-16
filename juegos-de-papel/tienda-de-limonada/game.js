// Puesto de Limonada — compra, fija el precio y vende según el tiempo durante 14 días. Código propio (simulación ficticia).
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const WX=[{n:'Soleado',e:'☀️',d:1.3,tp:31},{n:'Nublado',e:'⛅',d:0.9,tp:24},{n:'Lluvia',e:'🌧️',d:0.45,tp:18},{n:'Calor',e:'🔥',d:1.7,tp:37}];
let state='menu',t=0,day,cash,stock,price,lemons,sugar,wx,phase,sold,custs,log,rep,buyL,buyS,sim;
const CL=0.2,CS=0.1;// coste por vaso: limón 0,20 €, azúcar 0,10 €
function newDay(){wx=WX[K.ri(0,9)<4?0:K.ri(1,3)];buyL=0;buyS=0;phase='plan';}
function reset(){day=1;cash=10;lemons=0;sugar=0;price=1;rep=1;log=[];newDay();state='play';}
function btns(){return phase==='plan'?[{l:'+10 🍋 ('+(10*CL).toFixed(2)+' €)',x:30,y:470,w:260,f:()=>buy('L')},{l:'+10 🍬 ('+(10*CS).toFixed(2)+' €)',x:310,y:470,w:260,f:()=>buy('S')},{l:'− precio',x:30,y:560,w:170,f:()=>price=Math.max(0.2,+(price-0.1).toFixed(2))},{l:'+ precio',x:400,y:560,w:170,f:()=>price=Math.min(4,+(price+0.1).toFixed(2))},{l:'¡Abrir el puesto! ▶',x:100,y:660,w:400,f:open}]:[];}
function buy(k){const c=10*(k==='L'?CL:CS);if(cash<c-1e-9)return K.sfx('bad');cash=+(cash-c).toFixed(2);if(k==='L')lemons+=10;else sugar+=10;K.sfx('coin');}
function open(){phase='sell';sold=0;custs=[];const pf=Math.max(0,1.6-price)/1.1;const want=Math.round(K.rnd(30,45)*wx.d*(0.25+pf)*rep);sim={want,left:want,timer:0,dur:8,miss:0};K.sfx('click');}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const b of btns())if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+64){b.f();return;}if(phase==='sell')sim.dur=Math.min(sim.dur,sim.timer+1.2);});
function update(dt){if(phase!=='sell')return;sim.timer+=dt;const rate=sim.want/sim.dur;if(sim.left>0&&Math.random()<rate*dt){sim.left--;custs.push({x:-30,y:K.rnd(330,380),st:0});}
  custs.forEach(c=>{if(c.st===0){c.x+=180*dt;if(c.x>230){c.st=1;const ok=Math.min(lemons,sugar)>0;if(ok){lemons--;sugar--;sold++;cash=+(cash+price).toFixed(2);K.tone(880,0.05,'sine',0.06);K.burst(300,300,4,['#ffd166'],120,0.4,3);c.h=1;}else{sim.miss++;c.h=0;}}}else c.x+=200*dt;});custs=custs.filter(c=>c.x<640);
  if(sim.timer>=sim.dur&&sim.left<=0&&!custs.length||sim.timer>sim.dur+4){const happy=sold/(sold+sim.miss||1);rep=K.clamp(rep*(0.85+0.3*happy)*(price<=1.2?1.05:price>2?0.9:1),0.5,1.8);log.push({d:day,s:sold,m:sim.miss,c:cash});
    if(day>=14){state='over';const r=K.best('limonada',Math.round(cash*100));K.sfx('win');setTimeout(()=>K.menu({big:'🍋',title:'Caja final: '+cash.toFixed(2)+' €',text:'Empezaste con 10 € y has vendido durante 14 días. '+(r.record?'¡Tu mejor temporada!':'Mejor caja: '+(r.best/100).toFixed(2)+' €'),btn:'↻ Nueva temporada',onPlay:reset}),600);}
    else{day++;newDay();}}}
function draw(){K.base();ctx.fillStyle='#fefae0';ctx.fillRect(0,0,600,860);const g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,wx&&wx.n==='Lluvia'?'#adb5bd':'#bde0fe');g.addColorStop(1,'#fefae0');ctx.fillStyle=g;ctx.fillRect(0,0,600,300);if(!wx)return;
  K.text(ctx,'Día '+day+' / 14',110,40,26,'#3d3d3d');K.text(ctx,'💶 '+cash.toFixed(2)+' €',470,40,26,'#2d6a4f');K.text(ctx,wx.e+' '+wx.n+' · '+wx.tp+'°C',300,90,28,'#3d3d3d');K.text(ctx,'Fama '+'⭐'.repeat(Math.round(rep*2.5)),300,128,20,'#e76f51');
  if(wx.n==='Lluvia'&&phase==='sell'){ctx.strokeStyle='rgba(72,149,239,.6)';for(let i=0;i<40;i++){const x=(i*47+t*60)%600,y=(i*91+t*400)%420;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+12);ctx.stroke();}}
  ctx.fillStyle='#ffb703';ctx.fillRect(210,250,180,110);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#fff':'#e63946';ctx.beginPath();ctx.moveTo(200+i*33,190);ctx.lineTo(233+i*33,190);ctx.lineTo(233+i*33,230);ctx.arc(216+i*33,230,16.5,0,Math.PI);ctx.fill();}ctx.fillStyle='#6d4c41';ctx.fillRect(214,190,6,170);ctx.fillRect(380,190,6,170);K.text(ctx,'LIMONADA',300,290,26,'#fff');K.text(ctx,price.toFixed(2)+' €',300,330,26,'#3d3d3d');
  ctx.fillStyle='#95d5b2';ctx.fillRect(0,360,600,40);
  if(phase==='sell'){custs.forEach(c=>{K.text(ctx,c.st&&c.h?'😋':c.st?'😞':'🙂',c.x,c.y,40,'#000');});K.text(ctx,'Vendidos: '+sold+(sim.miss?' · sin género: '+sim.miss:''),300,440,24,'#3d3d3d');K.text(ctx,'Toca para acelerar el día',300,480,18,'#6d6875');}
  K.text(ctx,'Vasos que puedes preparar: '+Math.min(lemons,sugar)+'  (🍋 '+lemons+' · 🍬 '+sugar+')',300,phase==='plan'?430:530,19,'#3d3d3d');
  btns().forEach(b=>{ctx.fillStyle=b.y===660?'#2a9d8f':'#ffd166';K.rr(ctx,b.x,b.y,b.w,64,18);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();K.text(ctx,b.l,b.x+b.w/2,b.y+32,b.y===660?26:20,b.y===660?'#fff':'#3d3d3d');});
  if(phase==='plan'){K.text(ctx,'Precio: '+price.toFixed(2)+' €',300,592,26,'#3d3d3d');K.text(ctx,'Cada vaso gasta 1 🍋 y 1 🍬. Lo que sobra se guarda.',300,760,17,'#6d6875');}
  if(log.length){const l=log[log.length-1];K.text(ctx,'Ayer: '+l.s+' vendidos'+(l.m?', '+l.m+' se fueron sin limonada':''),300,800,17,'#6d6875');}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'🍋',title:'Puesto de Limonada',text:'Tienes 10 € y 14 días. Mira el tiempo, compra limones y azúcar, pon un precio y abre el puesto. Con calor vendes más; si cobras demasiado, la gente pasa de largo. ¿Cuánto dinero juntarás?',onPlay:reset,hint:'Toca los botones'});
window.__g={get state(){return state;},get cash(){return cash;},get day(){return day;},get phase(){return phase;},buy,open};
})();
