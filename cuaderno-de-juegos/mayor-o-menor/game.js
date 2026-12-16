// Mayor o Menor — adivina si la siguiente carta es mayor o menor. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,820);
const SU=['♠','♥','♦','♣'],RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
let deck,cur,prev,streak=0,lives=3,state='menu',B=[],t=0,flip=0,msg='',mcol='#fff',hist=[];
function shuffle(){deck=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({r,s});for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}}
function reset(){shuffle();cur=deck.pop();prev=null;streak=0;lives=3;state='play';msg='¿La siguiente será mayor o menor?';mcol='#fff';hist=[];}
function guess(hi){if(state!=='play'||!K.playing)return;if(!deck.length)shuffle();prev=cur;cur=deck.pop();flip=1;hist.push(prev);if(hist.length>8)hist.shift();
  if(cur.r===prev.r){msg='¡Igual! Ni ganas ni pierdes';mcol='#ffd23f';K.tone(500,0.1,'sine',0.12);return;}
  const ok=hi?cur.r>prev.r:cur.r<prev.r;if(ok){streak++;msg=['¡Bien!','¡Acertaste!','¡Racha!','¡Imparable!'][Math.min(3,Math.floor(streak/3))]+' ('+streak+')';mcol='#3dff8b';K.tone(500+streak*30,0.12,'square',0.08);K.burst(300,330,18,['#3dff8b','#ffd23f'],220,0.6,5);}
  else{lives--;msg='¡Fallaste!';mcol='#ff5b7a';K.sfx('hit');K.shake(10);if(lives<=0){state='over';const b=K.best('hilo',streak);setTimeout(()=>K.menu({big:'🎴',title:'Fin de la partida',text:'Racha final: <b>'+streak+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),600);}}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
K.on('ArrowUp',()=>guess(true));K.on('ArrowDown',()=>guess(false));
function card(x,y,w,h,c,sc){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(sc,1);ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=18;ctx.shadowOffsetY=6;ctx.fillStyle='#fffaf0';K.rr(ctx,-w/2,-h/2,w,h,18);ctx.fill();ctx.shadowBlur=0;
  const col=(c.s===1||c.s===2)?'#e0244d':'#232347';ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='top';ctx.font='bold '+(w*0.2)+'px Nunito,sans-serif';ctx.fillText(RK[c.r],-w/2+12,-h/2+10);ctx.font=(w*0.17)+'px sans-serif';ctx.fillText(SU[c.s],-w/2+12,-h/2+10+w*0.22);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(w*0.55)+'px sans-serif';ctx.fillText(SU[c.s],0,10);ctx.restore();}
function button(x,y,w,h,l,fn,col){B.push({x,y,w,h,fn});ctx.fillStyle=col;K.rr(ctx,x,y,w,h,24);ctx.fill();ctx.fillStyle='rgba(255,255,255,.22)';K.rr(ctx,x,y,w,h/2,24);ctx.fill();K.text(ctx,l,x+w/2,y+h/2,30,'#fff');}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,820);g.addColorStop(0,'#3b1c6b');g.addColorStop(1,'#c2366e');ctx.fillStyle=g;ctx.fillRect(0,0,600,820);
  for(let i=0;i<14;i++){ctx.fillStyle='rgba(255,255,255,.05)';ctx.font='60px sans-serif';ctx.fillText(SU[i%4],(i*97+t*20)%700-50,(i*131)%820);}
  K.text(ctx,'Racha: '+streak,30,40,30,'#ffd23f','left');K.text(ctx,'❤️'.repeat(Math.max(0,lives)),570,40,28,'#fff','right');
  if(!cur)return;flip=Math.max(0,flip-0.06);const sc=Math.abs(Math.cos(flip*Math.PI/2));card(170,130,260,370,cur,Math.max(0.05,sc));
  hist.forEach((c,i)=>{card(30+i*68,540,60,84,c,1);});K.text(ctx,msg,300,670,28,mcol);
  button(40,710,250,90,'▲ Mayor',()=>guess(true),'#22b35a');button(310,710,250,90,'▼ Menor',()=>guess(false),'#e2493b');K.applyShake(ctx,0.016);K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🎴',title:'Mayor o Menor',text:'¿La siguiente carta será mayor o menor que la que ves? El As es la más baja y la K la más alta. Tienes 3 vidas: consigue la racha más larga.',onPlay:reset,hint:'Botones o flechas ▲ ▼'});
window.__g={get state(){return state;},get streak(){return streak;},get lives(){return lives;},guess,get cur(){return cur;}};
})();
