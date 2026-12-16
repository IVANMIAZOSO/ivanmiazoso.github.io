// Veintiuna — cartas contra la banca: acércate a 21 sin pasarte. Fichas ficticias. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,800);
const SU=['♠','♥','♦','♣'],RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],CW=84,CH=118;
let shoe=[],you=[],cpu=[],chips=K.load('bj-chips',100),bet=10,phase='bet',msg='Elige apuesta y reparte',state='menu',B=[],t=0,hideHole=true,anim=[];
function newShoe(){shoe=[];for(let k=0;k<4;k++)for(let s=0;s<4;s++)for(let r=1;r<=13;r++)shoe.push({r,s});for(let i=shoe.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shoe[i],shoe[j]]=[shoe[j],shoe[i]];}}
function deal(){if(shoe.length<20)newShoe();K.tone(900,0.03,'triangle',0.08);return shoe.pop();}
function val(h){let v=0,a=0;h.forEach(c=>{v+=Math.min(10,c.r);if(c.r===1)a++;});while(a>0&&v+10<=21){v+=10;a--;}return v;}
function bj(h){return h.length===2&&val(h)===21;}
function start(){if(chips<bet)bet=Math.max(5,Math.floor(chips/5)*5);if(chips<5){chips=100;}chips-=bet;you=[deal(),deal()];cpu=[deal(),deal()];hideHole=true;phase='play';msg='¿Pides carta o te plantas?';
  if(bj(you)||bj(cpu))finish();K.save('bj-chips',chips);}
function hit(){if(phase!=='play')return;you.push(deal());if(val(you)>21)finish();else if(val(you)===21)stand();}
function stand(){if(phase!=='play')return;hideHole=false;while(val(cpu)<17)cpu.push(deal());finish();}
function dbl(){if(phase!=='play'||you.length!==2||chips<bet)return;chips-=bet;bet*=2;you.push(deal());if(val(you)>21)finish();else stand();bet/=2;}
function finish(){hideHole=false;phase='done';const y=val(you),c=val(cpu),stake=(you.length===3&&phase&&false)?0:0;let win=0;const b=lastBet();
  if(y>21){msg='Te pasaste: '+y+'. Gana la banca.';K.sfx('lose');}
  else if(bj(you)&&!bj(cpu)){win=b*2.5;msg='¡Veintiuna natural! Cobras 3 a 2';K.sfx('win');}
  else if(bj(cpu)&&!bj(you)){msg='La banca tiene veintiuna natural.';K.sfx('lose');}
  else if(c>21||y>c){win=b*2;msg=(c>21?'La banca se pasa ('+c+'). ':'')+'¡Ganas! '+y+' contra '+c;K.sfx('coin');K.burst(320,560,30,['#ffd23f','#fff','#3dff8b'],260,0.8,6);}
  else if(y===c){win=b;msg='Empate a '+y+': recuperas la apuesta';K.sfx('click');}
  else{msg='Gana la banca: '+c+' contra '+y;K.sfx('lose');}
  chips+=Math.floor(win);K.save('bj-chips',chips);K.best('bj',chips);}
let doubled=false;function lastBet(){return you.length===3&&doubled?bet*2:bet;}
function dblW(){if(phase!=='play'||you.length!==2||chips<bet)return;chips-=bet;doubled=true;you.push(deal());if(val(you)>21)finish();else stand();}
function startW(){doubled=false;start();}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(let i=B.length-1;i>=0;i--){const b=B[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){K.sfx('click');b.fn();return;}}});
K.on('ArrowUp',()=>{if(K.playing){if(phase==='play')hit();else bet=Math.min(Math.max(5,chips),bet+5);}});K.on('ArrowDown',()=>{if(K.playing){if(phase==='play')stand();else bet=Math.max(5,bet-5);}});
K.on('Space',()=>{if(K.playing&&phase!=='play')startW();});K.on('KeyD',()=>{if(K.playing)dblW();});
function card(x,y,c,down){ctx.save();ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=10;ctx.shadowOffsetY=4;ctx.fillStyle=down?'#b8202f':'#fffdf5';K.rr(ctx,x,y,CW,CH,10);ctx.fill();ctx.restore();
  if(down){ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;K.rr(ctx,x+6,y+6,CW-12,CH-12,7);ctx.stroke();K.text(ctx,'★',x+CW/2,y+CH/2,40,'#ffd23f');return;}
  const col=(c.s===1||c.s===2)?'#d61f45':'#1b1b2f';ctx.fillStyle=col;ctx.font='bold 24px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(RK[c.r],x+8,y+6);ctx.font='20px sans-serif';ctx.fillText(SU[c.s],x+8,y+32);ctx.font='48px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SU[c.s],x+CW/2+6,y+CH/2+12);}
function hand(h,y,hide){const n=h.length,sp=Math.min(CW+10,(560-CW)/Math.max(1,n-1)),x0=320-((n-1)*sp+CW)/2;h.forEach((c,i)=>card(x0+i*sp,y,c,hide&&i===1));}
function button(x,y,w,h,l,fn,col,on){B.push({x,y,w,h,fn:on===false?()=>{}:fn});ctx.globalAlpha=on===false?0.35:1;ctx.fillStyle=col;K.rr(ctx,x,y,w,h,16);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';K.rr(ctx,x,y,w,h/2,16);ctx.fill();K.text(ctx,l,x+w/2,y+h/2,22,'#fff');ctx.globalAlpha=1;}
function draw(){K.base();B=[];const g=ctx.createRadialGradient(320,380,60,320,400,560);g.addColorStop(0,'#2a7f4f');g.addColorStop(1,'#0c3320');ctx.fillStyle=g;ctx.fillRect(0,0,640,800);
  ctx.strokeStyle='rgba(255,215,90,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(320,-200,620,0.25*Math.PI,0.75*Math.PI);ctx.stroke();
  K.text(ctx,'BANCA',320,34,22,'#ffd23f');K.text(ctx,'La banca se planta en 17 · veintiuna natural paga 3 a 2',320,390,14,'rgba(255,255,255,.7)','center','Nunito,sans-serif');
  hand(cpu,60,hideHole&&phase==='play');if(cpu.length)K.text(ctx,hideHole&&phase==='play'?'?':String(val(cpu)),320,200,30,'#fff');
  hand(you,430,false);if(you.length)K.text(ctx,'Tú: '+val(you),320,575,30,val(you)>21?'#ff6b6b':'#fff');
  K.text(ctx,msg,320,330,24,'#fff');
  ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,20,610,600,170,20);ctx.fill();K.text(ctx,'🪙 '+chips+' fichas',40,640,24,'#ffd23f','left');K.text(ctx,'Apuesta: '+lastBet(),600,640,24,'#fff','right');
  if(phase==='play'){button(40,680,170,70,'Pedir ▲',hit,'#2f9bff');button(235,680,170,70,'Plantarse ▼',stand,'#ff7a3d');button(430,680,170,70,'Doblar',dblW,'#b45cff',you.length===2&&chips>=bet);}
  else{button(40,680,80,70,'−',()=>{bet=Math.max(5,bet-5);},'#555');button(140,680,80,70,'+',()=>{bet=Math.min(Math.max(5,chips),bet+5);},'#555');button(250,680,350,70,'🂠 Repartir (Espacio)',startW,'#22b35a');}
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});newShoe();
K.menu({big:'🂡',title:'Veintiuna',text:'Pide cartas para acercarte a 21 sin pasarte y gana a la banca. Las figuras valen 10 y el As vale 1 u 11. Juegas con fichas de mentira: no hay dinero real.',onPlay:()=>{state='play';},hint:'▲ pedir · ▼ plantarse · D doblar · Espacio repartir'});
window.__g={get phase(){return phase;},get chips(){return chips;},get you(){return val(you);},get cpu(){return val(cpu);},start:startW,hit,stand,val};
})();
