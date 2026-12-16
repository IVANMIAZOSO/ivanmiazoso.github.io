// Brisca — juego de cartas español contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,800);
const RK=[1,3,12,11,10,7,6,5,4,2],PT={1:11,3:10,12:4,11:3,10:2},SN=['Oros','Copas','Espadas','Bastos'],SC=['#e0a800','#d6283b','#2f6bd6','#2f8a3c'];
let deck,trump,you,cpu,table,turn,pts,state='menu',rt=0,ct=0,msg='',t=0,last=null,wins=K.load('brisca-w',0);
const P=c=>PT[c.n]||0,str=c=>10-RK.indexOf(c.n);
function beats(a,b){if(b.s===a.s)return str(b)>str(a);return b.s===trump.s;}
function reset(){deck=[];for(let s=0;s<4;s++)for(const n of [1,2,3,4,5,6,7,10,11,12])deck.push({s,n});for(let i=deck.length-1;i>0;i--){const j=K.ri(0,i);[deck[i],deck[j]]=[deck[j],deck[i]];}
  trump=deck[0];you=[];cpu=[];for(let i=0;i<3;i++){you.push(deck.pop());cpu.push(deck.pop());}table=[];turn='you';pts={you:0,cpu:0};state='play';msg='Te toca salir';last=null;}
function play(who,i){const h=who==='you'?you:cpu;const c=h.splice(i,1)[0];table.push({who,c});K.tone(who==='you'?520:400,0.06,'triangle',0.1);
  if(table.length===2){state='resolve';rt=1.1;}else{turn=who==='you'?'cpu':'you';ct=0.8;msg=turn==='you'?'Te toca':'Piensa la máquina…';}}
function cpuPick(){const h=cpu;const cost=c=>P(c)*2+(c.s===trump.s?14:0)+str(c)*0.2;
  if(!table.length){let b=0;h.forEach((c,i)=>{if(cost(c)<cost(h[b]))b=i;});return b;}
  const lead=table[0].c,v=P(lead);let wi=-1;h.forEach((c,i)=>{if(beats(lead,c)&&(wi<0||cost(c)<cost(h[wi])))wi=i;});
  if(wi>=0&&(v>=3||h[wi].s===lead.s&&P(h[wi])<=v))return wi;let b=0;h.forEach((c,i)=>{if(cost(c)<cost(h[b]))b=i;});return b;}
function resolve(){const a=table[0],b=table[1];const w=beats(a.c,b.c)?b.who:a.who;const g=P(a.c)+P(b.c);pts[w]+=g;last={w,g};
  if(w==='you'){K.sfx('coin');if(g)K.burst(320,560,18,['#ffd23f','#fff'],200,0.6,6);}else K.tone(220,0.15,'sawtooth',0.08);
  if(deck.length){const l=w==='you'?'cpu':'you';(w==='you'?you:cpu).push(deck.pop());(l==='you'?you:cpu).push(deck.pop());}
  table=[];turn=w;ct=0.8;state='play';msg=(w==='you'?'Te llevas la baza':'La máquina se lleva la baza')+(g?' (+'+g+')':'');
  if(!you.length&&!cpu.length){state='over';const r=pts.you>60?1:pts.you===60?0:-1;if(r>0){wins++;K.save('brisca-w',wins);}K.sfx(r>0?'win':'lose');
    setTimeout(()=>K.menu({big:r>0?'🏆':r===0?'🤝':'🃏',title:r>0?'¡Ganas la partida!':r===0?'Empate a 60':'Gana la máquina',text:'Tus puntos: '+pts.you+' · Máquina: '+pts.cpu+' (de 120)<br>Partidas ganadas: '+wins,btn:'↻ Otra partida',onPlay:reset}),900);}}
function suit(s,x,y,r){ctx.save();ctx.translate(x,y);ctx.lineWidth=3;ctx.strokeStyle='#222';
  if(s===0){ctx.fillStyle='#ffcf2e';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*0.55,0,7);ctx.stroke();}
  else if(s===1){ctx.fillStyle='#e23b4e';ctx.beginPath();ctx.moveTo(-r,-r*0.8);ctx.lineTo(r,-r*0.8);ctx.quadraticCurveTo(r,r*0.2,0,r*0.3);ctx.quadraticCurveTo(-r,r*0.2,-r,-r*0.8);ctx.fill();ctx.stroke();ctx.fillRect(-r*0.15,r*0.3,r*0.3,r*0.45);ctx.fillRect(-r*0.6,r*0.7,r*1.2,r*0.25);ctx.strokeRect(-r*0.6,r*0.7,r*1.2,r*0.25);}
  else if(s===2){ctx.rotate(-0.6);ctx.fillStyle='#bcd3ff';ctx.fillRect(-r*0.14,-r*1.1,r*0.28,r*1.5);ctx.strokeRect(-r*0.14,-r*1.1,r*0.28,r*1.5);ctx.fillStyle='#2f6bd6';ctx.fillRect(-r*0.6,r*0.38,r*1.2,r*0.2);ctx.fillRect(-r*0.12,r*0.58,r*0.24,r*0.5);}
  else{ctx.rotate(0.5);ctx.fillStyle='#8a5a2b';ctx.beginPath();ctx.moveTo(-r*0.2,r);ctx.lineTo(r*0.2,r);ctx.lineTo(r*0.38,-r);ctx.lineTo(-r*0.38,-r);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#3fae4c';ctx.beginPath();ctx.arc(-r*0.3,-r*0.3,r*0.18,0,7);ctx.arc(r*0.32,r*0.1,r*0.16,0,7);ctx.fill();}
  ctx.restore();}
const NM={10:'S',11:'C',12:'R'};
function card(x,y,c,w,h,hi){ctx.fillStyle='rgba(0,0,0,.35)';K.rr(ctx,x+4,y+6,w,h,10);ctx.fill();ctx.fillStyle='#fffaf0';K.rr(ctx,x,y,w,h,10);ctx.fill();ctx.lineWidth=hi?5:3;ctx.strokeStyle=hi?'#ffd23f':'#222';ctx.stroke();
  ctx.strokeStyle=SC[c.s];ctx.lineWidth=2;K.rr(ctx,x+6,y+6,w-12,h-12,6);ctx.stroke();const lb=String(c.n)+(NM[c.n]?'':'');
  ctx.fillStyle=SC[c.s];ctx.font='bold '+(w*0.26)+'px Bangers,"Lilita One",sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(lb,x+10,y+8);ctx.textAlign='right';ctx.textBaseline='bottom';ctx.fillText(lb,x+w-10,y+h-8);
  suit(c.s,x+w/2,y+h/2,w*0.24);if(NM[c.n]){ctx.font='bold '+(w*0.16)+'px sans-serif';ctx.fillStyle='#222';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText({10:'SOTA',11:'CABALLO',12:'REY'}[c.n],x+w/2,y+h*0.83);}}
function back(x,y,w,h){ctx.fillStyle='#b8202f';K.rr(ctx,x,y,w,h,10);ctx.fill();ctx.strokeStyle='#222';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;for(let i=-h;i<w;i+=14){ctx.beginPath();ctx.moveTo(x+Math.max(0,i),y+Math.max(0,-i));ctx.lineTo(x+Math.min(w,i+h),y+Math.min(h,h-(i+h-w>0?i+h-w:0)));ctx.stroke();}}
const HB=[];
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!=='you')return;const p=K.pos(e);for(const b of HB)if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){play('you',b.i);return;}});
['Digit1','Digit2','Digit3'].forEach((k,i)=>K.on(k,()=>{if(K.playing&&state==='play'&&turn==='you'&&you[i])play('you',i);}));
function draw(){K.base();const g=ctx.createRadialGradient(320,400,60,320,400,560);g.addColorStop(0,'#2fa35a');g.addColorStop(1,'#0e5a2c');ctx.fillStyle=g;ctx.fillRect(0,0,640,800);
  ctx.fillStyle='rgba(255,255,255,.06)';for(let y=0;y<800;y+=16)for(let x=(y/16)%2*8;x<640;x+=16){ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill();}
  if(!deck)return;
  cpu.forEach((c,i)=>back(200+i*85,20,90,136));
  K.text(ctx,'Máquina: '+pts.cpu,90,60,24,'#fff');K.text(ctx,'Tú: '+pts.you,90,740,28,'#ffd23f');
  if(deck.length){card(30,300,trump,90,136);ctx.save();ctx.translate(0,0);back(60,320,90,136);ctx.restore();K.text(ctx,deck.length+'',105,388,30,'#fff');}
  K.text(ctx,'Triunfo: '+SN[trump.s],100,470,20,'#ffd23f');
  table.forEach((o,i)=>{card(270+i*110,o.who==='you'?340:290,o.c,100,150);});
  K.text(ctx,msg,400,250,22,'#fff');
  HB.length=0;you.forEach((c,i)=>{const x=170+i*110,y=570-(turn==='you'&&state==='play'?Math.sin(t*4+i)*4:0);HB.push({x,y,w:100,h:150,i});card(x,y,c,100,150,turn==='you'&&state==='play');});
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='resolve'){rt-=dt;if(rt<=0)resolve();}else if(state==='play'&&turn==='cpu'){ct-=dt;if(ct<=0)play('cpu',cpuPick());}K.stepParts(dt,300);draw();});
K.menu({big:'🃏',title:'Brisca',text:'El clásico de la baraja española a dos. Gana quien sume más de 60 de los 120 puntos. As 11, Tres 10, Rey 4, Caballo 3 y Sota 2. El palo de la carta vista es el triunfo.',onPlay:reset,hint:'Toca una carta para jugarla · teclas 1 2 3'});
window.__g={get state(){return state;},get pts(){return pts;},get turn(){return turn;},get you(){return you;},play:i=>play('you',i)};
})();
