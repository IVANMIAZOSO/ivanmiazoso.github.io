// Mascota Virtual — cuida a Blopi: dale de comer, juega, báñalo y que duerma. Se guarda en tu navegador. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const COLS=['#7ee0c3','#ffb347','#ff8fab','#9b8cff','#5ad1ff','#ffd23f'];
let s=K.load('blopi',null),state='menu',t=0,mode='idle',mt=0,ball=null,hits=0,sleep=false,bubbles=[],food=null,msg='',blink=0,BT=[],say=0;
function fresh(){return{h:80,f:80,e:80,c:80,xp:0,lv:1,name:'Blopi',ts:Date.now()};}
function start(){if(!s)s=fresh();const mins=Math.min(600,(Date.now()-(s.ts||Date.now()))/60000);['h','f','c'].forEach(k=>s[k]=Math.max(5,s[k]-mins*0.15));s.e=Math.min(100,s.e+mins*0.3);state='play';mode='idle';sleep=false;msg='¡Hola! Soy '+s.name;say=2.5;}
function clamp(){['h','f','e','c'].forEach(k=>s[k]=K.clamp(s[k],0,100));}
function xp(n){s.xp+=n;const need=s.lv*40;if(s.xp>=need){s.xp-=need;s.lv++;K.sfx('win');msg='¡'+s.name+' sube a nivel '+s.lv+'!';say=3;K.burst(300,430,50,COLS,300,1,7);}}
function act(a){if(sleep&&a!=='sleep'){msg='Shhh… está durmiendo';say=1.5;return;}K.sfx('click');
  if(a==='eat'){if(s.h>95){msg='¡Estoy lleno!';say=1.5;return;}food={y:200,v:0,e:['🍎','🍌','🥕','🍪','🍕','🍓'][K.ri(0,5)]};}
  else if(a==='play'){if(s.e<15){msg='Estoy muy cansado…';say=1.5;return;}mode='ball';mt=10;hits=0;ball={x:300,y:300,vx:K.rnd(-200,200),vy:-200};}
  else if(a==='bath'){mode='bath';mt=8;msg='¡Frota con el dedo!';say=2;}
  else if(a==='sleep'){sleep=!sleep;msg=sleep?'Buenas noches…':'¡Buenos días!';say=1.5;}}
const MOOD=()=>{const m=Math.min(s.h,s.f,s.e,s.c);return m<20?'triste':m<45?'regular':'feliz';};
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);for(const b of BT)if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){act(b.a);return;}
  if(mode==='ball'&&ball&&Math.hypot(p.x-ball.x,p.y-ball.y)<60){ball.vy=-K.rnd(500,700);ball.vx=K.rnd(-250,250);hits++;s.f+=4;xp(2);K.sfx('jump');K.burst(ball.x,ball.y,10,['#fff','#ffd23f'],180,0.4,5);}
  else if(mode==='idle'&&Math.hypot(p.x-300,p.y-440)<120){msg=['¡Je, je! Cosquillas','¡Te quiero!','¿Jugamos?','Mmm… ¿tienes comida?'][K.ri(0,3)];say=1.6;K.tone(700,0.1,'sine',0.12,1000);s.f+=1;}});
cv.addEventListener('pointermove',e=>{if(mode!=='bath'||!K.playing)return;const p=K.pos(e);if(Math.hypot(p.x-300,p.y-440)<150&&(e.buttons||e.pointerType==='touch')){s.c+=0.6;if(Math.random()<0.5)bubbles.push({x:p.x+K.rnd(-20,20),y:p.y,r:K.rnd(6,16),l:1.2});if(Math.random()<0.1)K.tone(K.rnd(900,1400),0.04,'sine',0.05);}});
function blob(x,y,r){const m=MOOD(),col=COLS[(s.lv-1)%COLS.length],sq=Math.sin(t*3)*0.04+(food&&food.y>380?0.08:0);ctx.save();ctx.translate(x,y);
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(0,r*0.95,r*0.9,r*0.18,0,0,7);ctx.fill();ctx.scale(1+sq,1-sq);
  ctx.fillStyle=col;ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,rr=r*(1+Math.sin(a*3+t*2)*0.03);ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*0.92);}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(-r*0.4,-r*0.5,r*0.22,r*0.12,-0.6,0,7);ctx.fill();
  if(s.c<40){ctx.fillStyle='rgba(110,70,30,.55)';[[-0.5,0.3],[0.4,0.5],[0.2,-0.2],[-0.1,0.6]].slice(0,s.c<20?4:2).forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*r,b*r,r*0.1,0,7);ctx.fill();});}
  const ey=-r*0.15;if(sleep||blink>0){ctx.strokeStyle='#111';ctx.lineWidth=5;[-1,1].forEach(d=>{ctx.beginPath();ctx.arc(d*r*0.32,ey,r*0.1,0.2,Math.PI-0.2);ctx.stroke();});}
  else[-1,1].forEach(d=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(d*r*0.32,ey,r*0.15,r*0.19,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';const lx=mode==='ball'&&ball?K.clamp((ball.x-x)/300,-1,1)*r*0.05:0,ly=mode==='ball'&&ball?K.clamp((ball.y-y)/300,-1,1)*r*0.06:0;ctx.beginPath();ctx.arc(d*r*0.32+lx,ey+ly,r*0.08,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(d*r*0.32+lx+r*0.03,ey+ly-r*0.03,r*0.025,0,7);ctx.fill();});
  ctx.fillStyle='rgba(255,90,120,.5)';[-1,1].forEach(d=>{ctx.beginPath();ctx.ellipse(d*r*0.55,r*0.12,r*0.1,r*0.06,0,0,7);ctx.fill();});
  ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();if(sleep){ctx.arc(0,r*0.25,r*0.05,0,7);}else if(m==='feliz'){ctx.arc(0,r*0.15,r*0.2,0.15,Math.PI-0.15);}else if(m==='regular'){ctx.moveTo(-r*0.15,r*0.28);ctx.lineTo(r*0.15,r*0.28);}else{ctx.arc(0,r*0.4,r*0.18,Math.PI+0.3,-0.3);}ctx.stroke();ctx.restore();}
function bar(x,y,l,v,c,ic){ctx.fillStyle='#fff';K.rr(ctx,x,y,130,54,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.font='22px sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(ic,x+8,y+27);ctx.fillStyle='#eee';K.rr(ctx,x+40,y+20,80,14,7);ctx.fill();ctx.fillStyle=v<25?'#ff3d6e':c;K.rr(ctx,x+40,y+20,80*v/100,14,7);ctx.fill();}
function draw(){K.base();const night=sleep;const g=ctx.createLinearGradient(0,0,0,880);g.addColorStop(0,night?'#1b1b4f':'#8fd3ff');g.addColorStop(1,night?'#3b2a6b':'#fff1b8');ctx.fillStyle=g;ctx.fillRect(0,0,600,880);
  ctx.fillStyle=night?'rgba(255,255,255,.12)':'rgba(255,255,255,.3)';for(let y=0;y<880;y+=20)for(let x=(y/20)%2*10;x<600;x+=20){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  ctx.fillStyle=night?'#3a2c66':'#9be15d';ctx.fillRect(0,560,600,120);ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,560);ctx.lineTo(600,560);ctx.stroke();
  if(!s||state!=='play')return;
  bar(14,90,'h',s.h,'#ff9a2e','🍎');bar(160,90,'f',s.f,'#ff5a5f','🎾');bar(306,90,'e',s.e,'#4a6bff','💤');bar(452,90,'c',s.c,'#00b3a7','🛁');
  K.text(ctx,s.name+' · Nivel '+s.lv,300,40,34,'#fff');ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,150,62,300,12,6);ctx.fill();ctx.fillStyle='#ffd23f';K.rr(ctx,150,62,300*s.xp/(s.lv*40),12,6);ctx.fill();
  const r=95+Math.min(s.lv,10)*5,by=440+(mode==='idle'&&!sleep?-Math.abs(Math.sin(t*2.5))*14:0);blob(300,by,r);
  if(sleep){for(let i=0;i<3;i++){const k=(t*0.5+i/3)%1;K.text(ctx,'Z',380+k*60,320-k*120,20+k*20,'rgba(255,255,255,'+(1-k)+')');}}
  if(food){ctx.font='64px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(food.e,300,food.y);}
  if(ball){ctx.fillStyle='#d4ff3a';ctx.beginPath();ctx.arc(ball.x,ball.y,26,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(ball.x-26,ball.y,22,-0.9,0.9);ctx.stroke();K.text(ctx,'¡Toca la pelota! '+hits+' · '+Math.ceil(mt)+' s',300,200,26,'#fff');}
  if(mode==='bath'){K.text(ctx,'🧽 Frota a '+s.name+' · '+Math.ceil(mt)+' s',300,200,26,'#fff');}
  bubbles.forEach(b=>{ctx.globalAlpha=Math.max(0,b.l);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.stroke();ctx.globalAlpha=1;});
  if(say>0){ctx.fillStyle='#fff';K.rr(ctx,120,250,360,56,20);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.moveTo(280,306);ctx.lineTo(300,330);ctx.lineTo(320,306);ctx.fillStyle='#fff';ctx.fill();K.text(ctx,msg,300,278,22,'#111');}
  BT=[];[['🍎','Comer','eat','#ff9a2e'],['🎾','Jugar','play','#ff5a5f'],['🛁','Bañar','bath','#00b3a7'],[sleep?'☀️':'💤',sleep?'Despertar':'Dormir','sleep','#4a6bff']].forEach(([ic,l,a,c],i)=>{const x=18+i*144,y=720;BT.push({x,y,w:132,h:120,a});ctx.fillStyle=c;K.rr(ctx,x,y,132,120,22);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.font='46px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ic,x+66,y+48);K.text(ctx,l,x+66,y+98,22,'#fff');});
  K.drawParts(ctx);}
let saveT=0;
K.loop(dt=>{t+=dt;blink=blink>0?blink-dt:(Math.random()<0.005?0.15:0);if(say>0)say-=dt;
  if(state==='play'&&K.playing){const k=dt/4;s.h-=k*1.2;s.f-=k*(sleep?0.2:1);s.c-=k*0.6;s.e+=sleep?dt*2.5:-k*0.8;if(sleep&&s.e>=100){sleep=false;msg='¡Qué bien he dormido!';say=2;xp(5);}
    if(food){food.v+=900*dt;food.y+=food.v*dt;if(food.y>400){food=null;s.h+=25;s.c-=5;xp(4);K.sfx('pop');K.tone(500,0.1,'sine',0.12,900);msg='¡Ñam, ñam!';say=1.4;}}
    if(mode==='ball'&&ball){mt-=dt;ball.vy+=900*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;if(ball.x<30||ball.x>570){ball.vx*=-1;ball.x=K.clamp(ball.x,30,570);}if(ball.y<240)ball.vy=Math.abs(ball.vy);s.e-=dt*1.5;
      if(ball.y>660||mt<=0){mode='idle';msg=hits?'¡'+hits+' toques! Qué divertido':'Oh, se cayó la pelota';say=2;xp(hits);ball=null;}}
    if(mode==='bath'){mt-=dt;if(mt<=0||s.c>=100){mode='idle';msg='¡Limpito!';say=1.5;xp(4);}}
    bubbles.forEach(b=>{b.y-=40*dt;b.l-=dt;});bubbles=bubbles.filter(b=>b.l>0);clamp();saveT+=dt;if(saveT>2){saveT=0;s.ts=Date.now();K.save('blopi',s);}}
  K.stepParts(dt,300);draw();});
K.menu({big:'🫧',title:'Mascota Virtual',text:'Blopi es tu mascota: dale de comer, juega a la pelota con él, báñalo y mándalo a dormir. Si lo cuidas bien sube de nivel, crece y cambia de color. Se guarda en tu navegador para que vuelvas cuando quieras.',onPlay:start,hint:'Usa los botones · toca a Blopi para hacerle cosquillas'});
window.__g={get state(){return state;},get s(){return s;},act,get mode(){return mode;}};
})();
