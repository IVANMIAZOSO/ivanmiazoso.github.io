// Granja Feliz — planta, riega, cosecha y amplía tu huerto. Código propio (economía ficticia).
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CROPS=[{n:'Rábano',e:'🥕',c:2,s:5,v:5},{n:'Lechuga',e:'🥬',c:5,s:9,v:12},{n:'Tomate',e:'🍅',c:12,s:15,v:30},{n:'Maíz',e:'🌽',c:25,s:22,v:65},{n:'Calabaza',e:'🎃',c:60,s:35,v:160},{n:'Fresa',e:'🍓',c:120,s:45,v:330}];
let state='menu',t=0,coins,plots,cur,unl,pops,goal,start;
function reset(){coins=10;plots=Array.from({length:12},(_,i)=>({open:i<4,c:-1,g:0,w:0}));cur=0;unl=1;pops=[];goal=2000;start=0;load();state='play';}
function load(){const s=K.load('granja-save',null);if(s&&s.plots){coins=s.coins;plots=s.plots;unl=s.unl;start=s.start||0;const off=Math.min(3600,(Date.now()-(s.ts||Date.now()))/1000);plots.forEach(p=>{if(p.c>=0)p.g+=off*(p.w?1.5:1)/CROPS[p.c].s*0.25;});}}
function save(){K.save('granja-save',{coins,plots,unl,start:start+t,ts:Date.now()});}
const PX=i=>40+(i%3)*180,PY=i=>230+Math.floor(i/3)*130;
const plotCost=()=>20*Math.pow(2.2,plots.filter(p=>p.open).length-4);
function tap(p){for(let i=0;i<12;i++){const q=plots[i];if(p.x>PX(i)&&p.x<PX(i)+160&&p.y>PY(i)&&p.y<PY(i)+110){if(!q.open){const c=Math.round(plotCost());if(coins>=c){coins-=c;q.open=true;K.sfx('coin');}else K.sfx('bad');}
  else if(q.c<0){const cr=CROPS[cur];if(coins>=cr.c){coins-=cr.c;q.c=cur;q.g=0;q.w=0;K.tone(400,.06,'triangle',.08);}else K.sfx('bad');}
  else if(q.g>=1){const v=CROPS[q.c].v;coins+=v;pops.push({x:PX(i)+80,y:PY(i)+20,s:'+'+v,t:1});K.sfx('coin');K.burst(PX(i)+80,PY(i)+50,10,['#ffe066','#8ac926'],160,.5,4);q.c=-1;if(coins>=goal&&!q.won){}}
  else if(!q.w){q.w=1;K.tone(700,.08,'sine',.06);K.burst(PX(i)+80,PY(i)+40,8,['#4cc9f0'],100,.4,3);}save();return;}}
  for(let i=0;i<CROPS.length;i++){const x=20+i*95,y=760;if(p.x>x&&p.x<x+90&&p.y>y&&p.y<y+80){if(i<unl){cur=i;K.sfx('click');}else{const c=CROPS[i].c*10;if(coins>=c){coins-=c;unl=i+1;cur=i;K.sfx('win');save();}else K.sfx('bad');}return;}}}
cv.addEventListener('pointerdown',e=>{if(state==='play'&&K.playing)tap(K.pos(e));});
function update(dt){plots.forEach(p=>{if(p.c>=0&&p.g<1)p.g=Math.min(1,p.g+dt*(p.w?1.6:1)/CROPS[p.c].s);});pops.forEach(p=>{p.t-=dt;p.y-=30*dt;});pops=pops.filter(p=>p.t>0);if(Math.floor(t)%5===0&&Math.floor(t-dt)%5!==0)save();
  if(coins>=goal&&state==='play'){state='over';K.sfx('win');const sec=Math.round(start+t);const r=K.best('granja',sec,true);K.save('granja-save',null);setTimeout(()=>K.menu({big:'🚜',title:'¡Granja de 2000 monedas!',text:'Lo has conseguido en '+Math.floor(sec/60)+' min '+(sec%60)+' s de juego. '+(r.record?'¡Récord!':''),btn:'↻ Empezar otra granja',onPlay:reset}),600);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#bde0fe');g.addColorStop(0.2,'#fdf0e6');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!plots){return;}
  K.text(ctx,'🪙 '+Math.floor(coins),150,50,34,'#3d2c2e');K.text(ctx,'Meta: '+goal,460,50,22,'#5b4547');ctx.fillStyle='rgba(0,0,0,.1)';K.rr(ctx,40,90,520,16,8);ctx.fill();ctx.fillStyle='#8ac926';K.rr(ctx,40,90,520*Math.min(1,coins/goal),16,8);ctx.fill();
  K.text(ctx,'Planta: toca huerto vacío · Riega: toca brote · Cosecha: toca lo maduro',300,150,15,'#5b4547');K.text(ctx,'Semilla elegida: '+CROPS[cur].e+' '+CROPS[cur].n+' ('+CROPS[cur].c+' 🪙 → '+CROPS[cur].v+' 🪙)',300,185,18,'#3d2c2e');
  plots.forEach((q,i)=>{const x=PX(i),y=PY(i);ctx.fillStyle='rgba(120,70,50,.2)';K.rr(ctx,x+4,y+8,160,110,16);ctx.fill();ctx.fillStyle=q.open?(q.w?'#7f5539':'#b08968'):'#e6ccb2';K.rr(ctx,x,y,160,110,16);ctx.fill();
    if(!q.open){K.text(ctx,'🔒 '+Math.round(plotCost())+' 🪙',x+80,y+55,20,'#7f5539');return;}for(let k=0;k<3;k++){ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x+15,y+25+k*30,130,6);}
    if(q.c>=0){const s=q.g;if(s<1){K.text(ctx,s<0.4?'🌱':'🌿',x+80,y+55,24+s*24,'#000');ctx.fillStyle='rgba(255,255,255,.6)';K.rr(ctx,x+20,y+92,120,10,5);ctx.fill();ctx.fillStyle='#8ac926';K.rr(ctx,x+20,y+92,120*s,10,5);ctx.fill();if(!q.w)K.text(ctx,'💧?',x+140,y+20,16,'#023e8a');}else K.text(ctx,CROPS[q.c].e,x+80,y+52+Math.sin(t*5+i)*4,52,'#000');}});
  CROPS.forEach((c,i)=>{const x=20+i*95,y=760;ctx.fillStyle=i===cur?'#ffe066':i<unl?'#fff':'#e6ccb2';K.rr(ctx,x,y,90,80,14);ctx.fill();K.text(ctx,i<unl?c.e:'🔒',x+45,y+30,30,'#000');K.text(ctx,i<unl?c.c+'🪙':c.c*10+'🪙',x+45,y+64,15,'#3d2c2e');});
  pops.forEach(p=>K.text(ctx,p.s,p.x,p.y,24,'#2d6a4f'));K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🚜',title:'Granja Feliz',text:'Planta semillas, riégalas para que crezcan más rápido y cosecha para ganar monedas. Compra más huertos y semillas mejores hasta juntar 2000 monedas. La partida se guarda en tu navegador.',onPlay:reset,hint:'Toca huertos y semillas'});
window.__g={get state(){return state;},get coins(){return coins;},get plots(){return plots;},tap};
})();
