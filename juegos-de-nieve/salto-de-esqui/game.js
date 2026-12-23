// Salto de Esquí — salta en el borde del trampolín, equilibra el vuelo y aterriza con estilo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const EX=300,EY=220;let s,ph,state='menu',t=0,jumpN,res,hold=false,cam=0,msg='',msgT=0,tele=false;
const hill=x=>x<EX?EY-(EX-x)*0.55:EY+60+(x-EX)*0.62-Math.max(0,x-EX-700)*0.5-Math.max(0,x-EX-1100)*0.12;
function start(){s={x:20,y:hill(20)-6,v:0,vy:0,a:-0.5,q:0};ph='ramp';cam=0;tele=false;msg='Toca en el borde para saltar';msgT=2;}
function reset(){jumpN=1;res=[];start();state='play';}
function tap(){if(state!=='play'||!K.playing)return;if(ph==='ramp'){const d=EX-s.x;s.q=d<0?0:K.clamp(1-d/120,0,1);takeoff();}else if(ph==='air'){if(hill(s.x)-s.y<70){tele=true;K.sfx('click');}}}
function takeoff(){ph='air';s.vy=-(80+s.q*200);s.v=s.v*(0.85+s.q*0.25)*0.75;s.a=0.1;K.sfx('jump');msg=s.q>0.85?'¡Salto perfecto!':s.q>0.5?'Buen salto':s.q>0?'Salto tardío':'¡Sin impulso!';msgT=1.2;}
function land(){const dist=Math.max(0,(s.x-EX)/9),bad=s.a>1.0||s.a<-0.25;const style=bad?0:tele?20:12;const crash=bad;ph='done';
  const pts=crash?Math.round(dist*0.5):Math.round(60+(dist-90)*1.8+style);res.push({d:dist.toFixed(1),p:Math.max(0,pts),crash});msg=crash?'¡Caída!':(tele?'¡Telemark! ':'')+dist.toFixed(1)+' m';msgT=2.5;K.sfx(crash?'hit':'win');if(crash)K.shake(12,0.4);else K.burst(s.x-cam,s.y,30,['#fff','#00d1ff','#ffd23f'],220,0.8,6);
  setTimeout(()=>{if(state!=='play')return;jumpN++;if(jumpN>3){state='over';const tot=res.reduce((a,r)=>a+r.p,0);const rb=K.best('esqui',tot);K.menu({big:'⛷️',title:'Total: '+tot+' puntos',text:res.map((r,i)=>'Salto '+(i+1)+': '+r.d+' m · '+r.p+' pts'+(r.crash?' (caída)':'')).join('<br>')+'<br>'+(rb.record?'¡Récord!':'Mejor total: '+rb.best),btn:'↻ Otra serie',onPlay:reset});}else start();},2600);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();hold=true;tap();});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>hold=false));K.on('Space',()=>{hold=true;tap();});window.addEventListener('keyup',e=>{if(e.code==='Space')hold=false;});
function update(dt){if(ph==='ramp'){s.v+=420*dt;s.x+=s.v*dt*0.88;s.y=hill(s.x)-6;if(s.x>=EX+4){s.q=0;takeoff();}}
  else if(ph==='air'){const up=hold||K.down('Space');s.a+=(up?1.1:-0.9)*dt+Math.sin(t*3)*0.25*dt;const lift=K.clamp(1-Math.abs(s.a-0.35)*1.6,0,1);s.vy+=(650-lift*330)*dt;s.v*=1-(0.03+(1-lift)*0.06)*dt;s.x+=s.v*dt;s.y+=s.vy*dt;if(s.y>=hill(s.x)-6){s.y=hill(s.x)-6;land();}}
  else if(ph==='done'){s.v*=1-1.5*dt;s.x+=s.v*dt;s.y=hill(s.x)-6;}cam+=(s.x-300-cam)*Math.min(1,dt*4);if(msgT>0)msgT-=dt;}
function skier(x,y,a){ctx.save();ctx.translate(x,y);const slope=ph==='air'?a*0.6:Math.atan(ph==='ramp'?0.55:0.62);ctx.rotate(slope);ctx.strokeStyle='#ff3d3d';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-26,4);ctx.lineTo(30,4);ctx.stroke();
  ctx.rotate(ph==='air'?-0.9+a*0.4:-0.4);ctx.fillStyle='#2b59c3';ctx.strokeStyle='#111';ctx.lineWidth=2.5;K.rr(ctx,-6,-30,12,30,5);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-36,7,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(0,-38,7.5,Math.PI,0);ctx.fill();ctx.restore();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#7ec8ff');g.addColorStop(1,'#e8f6ff');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);
  ctx.fillStyle='#b9d7ee';ctx.beginPath();ctx.moveTo(0,400);for(let x=0;x<=960;x+=80)ctx.lineTo(x,300+Math.sin((x+cam*0.2)*0.01)*60);ctx.lineTo(960,540);ctx.lineTo(0,540);ctx.fill();
  if(!s){ctx.restore();return;}ctx.save();ctx.translate(-cam,0);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(cam-20,600);for(let x=Math.max(0,cam-20);x<cam+1000;x+=10)ctx.lineTo(x,x<EX?hill(x)+8:hill(x));ctx.lineTo(cam+1000,700);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();for(let x=Math.max(0,cam-20);x<cam+1000;x+=10){const y=x<EX?hill(x):hill(x);x===Math.max(0,cam-20)?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
  ctx.fillStyle='#8b5a2b';ctx.fillRect(EX-6,EY,10,60);
  for(let m=60;m<=160;m+=10){const x=EX+m*9;if(x<cam-20||x>cam+1000)continue;ctx.strokeStyle=m%50===0?'#ff3d3d':'#2b59c3';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,hill(x));ctx.lineTo(x,hill(x)-14);ctx.stroke();if(m%20===0)K.text(ctx,m+'',x,hill(x)-26,16,'#2b59c3');}
  skier(s.x,s.y,s.a);ctx.restore();K.drawParts(ctx);ctx.restore();
  K.text(ctx,'Salto '+jumpN+'/3',90,30,24,'#fff');if(res.length)K.text(ctx,'Total: '+res.reduce((a,r)=>a+r.p,0)+' pts',860,30,22,'#fff');
  if(ph==='air'){const ok=Math.abs(s.a-0.35)<0.3;ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,330,500,300,20,10);ctx.fill();ctx.fillStyle='#3dff8b';ctx.fillRect(330+150-45,500,90,20);ctx.fillStyle=ok?'#fff':'#ff3d3d';ctx.fillRect(330+150+K.clamp((s.a-0.35)*250,-150,150)-4,494,8,32);K.text(ctx,'Mantén pulsado para inclinarte · toca cerca del suelo para telemark',480,476,16,'#111');}
  if(msgT>0)K.text(ctx,msg,480,110,40,'#ff5a5f');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'⛷️',title:'Salto de Esquí',text:'Toca en el borde para saltar, mantén la barra en verde y clava el telemark. 3 saltos.',onPlay:reset,hint:'Toca / mantén pulsado · Espacio'});
window.__g={get state(){return state;},get s(){return s;},get ph(){return ph;},tap};
})();
