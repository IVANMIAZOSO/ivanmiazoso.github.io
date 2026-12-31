// Caza Mariposas — atrapa mariposas con la red tocándolas; evita las avispas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,bugs,score,time,sp,net;
function reset(){bugs=[];score=0;time=40;sp=0;net=null;state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);net={x:p.x,y:p.y,k:0};let got=0;bugs.forEach(b=>{if(!b.got&&Math.hypot(b.x-p.x,b.y-p.y)<55){b.got=1;if(b.w){score=Math.max(0,score-3);time-=3;K.sfx('bad');}else{got++;score+=b.gold?5:1;}}});if(got){K.sfx('coin');K.burst(p.x,p.y,12,['#ff5d8f','#ffd23f','#4cc9f0'],160,.5,5);if(got>1)score+=got;}else K.noise(.05,.03,1500);});
function update(dt){time-=dt;sp-=dt;if(sp<=0){sp=K.rnd(.3,.7);const r=Math.random();bugs.push({x:Math.random()<.5?-30:630,y:K.ri(150,720),a:K.rnd(0,6),s:K.rnd(60,140),w:r<.2,gold:r>.92,c:['#ff5d8f','#4cc9f0','#b388eb','#ffd23f'][K.ri(0,3)],life:K.rnd(5,8)});}
  bugs.forEach(b=>{b.a+=K.rnd(-2,2)*dt;const dir=b.x<300&&b.life>4?0:b.a;b.x+=Math.cos(b.a)*b.s*dt*(b.x<0?-1:1)+(b.x<0?60*dt:b.x>600?-60*dt:0);b.y+=Math.sin(b.a)*b.s*dt;b.y=K.clamp(b.y,130,740);b.life-=dt;});bugs=bugs.filter(b=>!b.got&&b.life>0&&b.x>-60&&b.x<660);if(net){net.k+=dt*4;if(net.k>1)net=null;}
  if(time<=0){state='over';K.sfx('win');const r=K.best('caza-mariposas',score);setTimeout(()=>K.menu({big:'🦋',title:score+' puntos',text:'Atrapar varias de un golpe da puntos extra. Las doradas valen 5; las avispas quitan 3 puntos y 3 segundos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#d8f3dc';ctx.fillRect(0,0,600,860);for(let i=0;i<14;i++){ctx.fillStyle=['#ffafcc','#fff3b0','#cdb4db'][i%3];ctx.beginPath();ctx.arc((i*173)%600,780+(i*37)%60,18,0,7);ctx.fill();}if(!bugs)return;
  bugs.forEach(b=>{const f=Math.abs(Math.sin(t*14+b.a*3));ctx.save();ctx.translate(b.x,b.y);if(b.w){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(0,0,18,11,0,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(-6,-11,5,22);ctx.fillRect(4,-11,5,22);ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(0,-14,8,12*f+3,0,0,7);ctx.fill();}else{ctx.fillStyle=b.gold?'#ffb703':b.c;ctx.beginPath();ctx.ellipse(-12,-6,14*f+3,16,0,0,7);ctx.ellipse(12,-6,14*f+3,16,0,0,7);ctx.ellipse(-9,10,9*f+2,10,0,0,7);ctx.ellipse(9,10,9*f+2,10,0,0,7);ctx.fill();ctx.fillStyle='#3a2e39';ctx.fillRect(-2,-14,4,28);}ctx.restore();});
  if(net){ctx.strokeStyle='rgba(58,46,57,'+(1-net.k)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(net.x,net.y,55,0,7);ctx.stroke();}
  K.text(ctx,score+' pts · ⏱ '+Math.ceil(time),300,50,30,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🦋',title:'Caza Mariposas',text:'Toca donde esté una mariposa para atraparla con la red. Si atrapas varias de golpe, ganas puntos extra. Las doradas valen 5. ¡Ni se te ocurra atrapar una avispa!',onPlay:reset,hint:'Toca las mariposas'});
window.__g={get state(){return state;},get score(){return score;},get bugs(){return bugs;}};
})();
