// Falta Directa — dibuja el disparo con efecto para superar la barrera y al portero. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
// vista desde detrás del balón, perspectiva simple: z=0 balón, z=1 portería
let state='menu',t=0,ball,shot,drag,goals,tries,wall,keeper,res,resT,streak;const GW=360,GH=130,GX=300,GY=250;
function setup(){wall={n:K.ri(3,5),x:K.rnd(-80,80)};keeper={x:0,tx:0,dive:0};ball={x:300,y:720,z:0};shot=null;drag=null;res='';}
function reset(){goals=0;tries=0;streak=0;setup();state='play';}
const proj=(x,z,h)=>{const s=1-z*0.62;return{x:300+(x)*s,y:720-z*470-h*s,s};};
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||shot)return;drag={p:[K.pos(e)]};});
cv.addEventListener('pointermove',e=>{if(drag)drag.p.push(K.pos(e));});
window.addEventListener('pointerup',()=>{if(!drag)return;const P=drag.p;drag=null;if(P.length<3)return;const a=P[0],b=P[P.length-1];const dy=a.y-b.y;if(dy<60)return;
  const mid=P[Math.floor(P.length/2)];const lin=(a.x+b.x)/2;const curve=K.clamp((mid.x-lin)*2.2,-260,260);
  const aim=K.clamp((b.x-a.x)*1.6,-320,320);const lift=K.clamp((dy-60)/3.2,10,190);
  shot={t:0,dur:0.95,aim,curve,lift};keeper.tx=K.clamp(aim*0.55+K.rnd(-60,60),-150,150);K.tone(180,0.1,'square',0.12);K.noise(0.08,0.06,1200);});
function bpos(s,u){// u 0..1
  const x=s.aim*u+s.curve*Math.sin(Math.PI*u)*0.9;const h=s.lift*Math.sin(Math.PI*u*0.62)/Math.sin(Math.PI*0.62)*(u<1?1:1);return{x,z:u,h};}
function finish(r){res=r;resT=1.4;tries++;if(r==='¡GOOOL!'){goals++;streak++;K.sfx('win');K.burst(300,280,50,['#ff595e','#ffca3a','#8ac926','#1982c4'],300,1,6);}else{streak=0;K.sfx('lose');}
  if(tries>=10){const rb=K.best('falta',goals);setTimeout(()=>{state='over';K.menu({big:'⚽',title:goals+' goles de 10',text:(rb.record?'¡Nuevo récord!':'Récord: '+rb.best+' goles'),btn:'↻ Otra tanda',onPlay:reset});},1400);}}
function update(dt){keeper.x+=(keeper.tx-keeper.x)*Math.min(1,dt*(shot&&shot.t>0.35?6:1.5));
  if(resT>0){resT-=dt;if(resT<=0&&tries<10)setup();return;}if(!shot)return;shot.t+=dt/shot.dur;const u=Math.min(1,shot.t);const p=bpos(shot,u);ball=p;
  if(!shot.wallDone&&u>=0.42){shot.wallDone=1;const ww=wall.n*34;if(Math.abs(p.x-wall.x)<ww/2+10&&p.h<120){shot=null;return finish('Barrera');}}
  if(u>=1){shot=null;const inGoal=Math.abs(p.x)<GW/2-8&&p.h<GH*1.25&&p.h>0;if(!inGoal)return finish(Math.abs(p.x)<GW/2+20&&p.h<GH*1.35?'¡Al palo!':'Fuera');
    const reach=p.h<GH*1.25*0.75?70:48;if(Math.abs(p.x-keeper.x)<reach)return finish('¡Parada!');finish('¡GOOOL!');}}
function draw(){K.base();ctx.fillStyle='#8ecae6';ctx.fillRect(0,0,600,860);ctx.fillStyle='#ffb4a2';for(let i=0;i<40;i++){ctx.fillStyle=['#ffb4a2','#e5989b','#b5838d','#ffcdb2'][i%4];ctx.beginPath();ctx.arc((i*37)%620,60+((i*53)%90),10,0,7);ctx.fill();}
  const gr=ctx.createLinearGradient(0,240,0,860);gr.addColorStop(0,'#95d5b2');gr.addColorStop(1,'#52b788');ctx.fillStyle=gr;ctx.fillRect(0,170,600,690);for(let i=0;i<8;i++){ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(0,250+i*80,600,40);}
  const gl=proj(-GW/2,1,0),gr2=proj(GW/2,1,0),gt=proj(0,1,GH*1.25);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(gl.x,gt.y,gr2.x-gl.x,gl.y-gt.y);ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;for(let x=gl.x;x<gr2.x;x+=10){ctx.beginPath();ctx.moveTo(x,gt.y);ctx.lineTo(x,gl.y);ctx.stroke();}ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.strokeRect(gl.x,gt.y,gr2.x-gl.x,gl.y-gt.y);
  if(!ball)return;const kp=proj(keeper.x,1,0);ctx.fillStyle='#ffca3a';K.rr(ctx,kp.x-14,kp.y-58,28,40,8);ctx.fill();ctx.fillStyle='#3d3d3d';ctx.fillRect(kp.x-12,kp.y-20,24,20);ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(kp.x,kp.y-66,10,0,7);ctx.fill();ctx.strokeStyle='#ffca3a';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(kp.x-14,kp.y-52);ctx.lineTo(kp.x-30,kp.y-76);ctx.moveTo(kp.x+14,kp.y-52);ctx.lineTo(kp.x+30,kp.y-76);ctx.stroke();
  for(let i=0;i<wall.n;i++){const wx=wall.x-wall.n*17+17+i*34;const p=proj(wx,0.42,0);ctx.fillStyle='#e63946';K.rr(ctx,p.x-14*p.s,p.y-80*p.s,28*p.s,50*p.s,6);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(p.x-13*p.s,p.y-30*p.s,26*p.s,30*p.s);ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(p.x,p.y-90*p.s,11*p.s,0,7);ctx.fill();}
  const bp=proj(ball.x,ball.z,0),bh=proj(ball.x,ball.z,ball.h||0);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(bp.x,bp.y,14*bp.s,5*bp.s,0,0,7);ctx.fill();K.text(ctx,'⚽',bh.x,bh.y-12*bh.s,30*bh.s,'#000');
  if(drag&&drag.p.length>1){ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=5;ctx.beginPath();drag.p.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();}
  K.text(ctx,'Goles '+goals+' · Tiros '+tries+'/10',300,30,24,'#1d3557');if(streak>1)K.text(ctx,'Racha x'+streak,300,800,22,'#fff');if(resT>0)K.text(ctx,res,300,470,58,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⚽',title:'Falta Directa',text:'Desliza el dedo desde el balón hacia la portería. Cuanto más largo el trazo, más alto sale; si lo dibujas curvo, el balón toma efecto. Supera la barrera y al portero: 10 tiros.',onPlay:reset,hint:'Desliza hacia arriba (con curva)'});
window.__g={get state(){return state;},get goals(){return goals;},get tries(){return tries;},kick:(aim,curve,lift)=>{shot={t:0,dur:0.95,aim,curve,lift};keeper.tx=K.clamp(aim*0.55,-150,150);}};
})();
