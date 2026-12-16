// Rally desde Arriba — carreras vistas desde arriba: 3 vueltas contra 3 coches. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const WP=[[160,520],[160,200],[300,100],[520,140],[600,300],[760,180],[860,260],[840,480],[640,560],[460,440],[300,560]];const LAPS=3,TW=92;
let cars,state='menu',t=0,cd,finish,steer=0,gas=0,tp=null;
function mkCar(i,col,me){const a=Math.atan2(WP[1][1]-WP[0][1],WP[1][0]-WP[0][0]);return {x:WP[0][0]+(i%2?-22:22),y:WP[0][1]+Math.floor(i/2)*50,a,v:0,col,me,wp:1,lap:0,prog:0,done:0,skill:0.88+Math.random()*0.1};}
function reset(){cars=[mkCar(0,'#ff3d6e',true),mkCar(1,'#3dd2ff'),mkCar(2,'#ffd23f'),mkCar(3,'#7dff8b')];state='play';cd=3;finish=[];}
function distSeg(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let u=((px-a[0])*dx+(py-a[1])*dy)/l;u=K.clamp(u,0,1);return Math.hypot(px-(a[0]+u*dx),py-(a[1]+u*dy));}
function onTrack(x,y){let m=1e9;for(let i=0;i<WP.length;i++)m=Math.min(m,distSeg(x,y,WP[i],WP[(i+1)%WP.length]));return m<TW/2;}
function step(dt){if(cd>0){cd-=dt;if(Math.ceil(cd)!==Math.ceil(cd+dt))K.tone(cd<=0?880:440,0.2,'square',0.1);return;}
  cars.forEach(c=>{if(c.done)return;let st=0,acc=0;if(c.me){st=(K.down('ArrowLeft','KeyA')?-1:0)+(K.down('ArrowRight','KeyD')?1:0);acc=K.down('ArrowUp','KeyW')?1:K.down('ArrowDown','KeyS')?-0.6:0;
      if(tp){const da=Math.atan2(tp.y-c.y,tp.x-c.x);let d=da-c.a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;st=K.clamp(d*2,-1,1);acc=1;}if(K.isTouch&&!tp&&!acc)acc=gas;}
    else{const w=WP[c.wp];const da=Math.atan2(w[1]-c.y,w[0]-c.x);let d=da-c.a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;st=K.clamp(d*2.2,-1,1);acc=Math.abs(d)>0.9?0.4:c.skill;}
    const on=onTrack(c.x,c.y),maxv=on?330:140;c.v+=acc*420*dt;c.v*=on?Math.pow(0.55,dt):Math.pow(0.15,dt);c.v=K.clamp(c.v,-120,maxv);c.a+=st*2.6*dt*Math.min(1,Math.abs(c.v)/120)*Math.sign(c.v||1);c.x+=Math.cos(c.a)*c.v*dt;c.y+=Math.sin(c.a)*c.v*dt;c.x=K.clamp(c.x,10,950);c.y=K.clamp(c.y,10,630);
    const w=WP[c.wp];if(Math.hypot(w[0]-c.x,w[1]-c.y)<TW*0.75){c.wp=(c.wp+1)%WP.length;if(c.wp===1){c.lap++;if(c.me)K.sfx(c.lap>=LAPS?'win':'coin');if(c.lap>=LAPS){c.done=1;finish.push(c);}}}
    c.prog=c.lap*WP.length+((c.wp-1+WP.length)%WP.length)-Math.hypot(w[0]-c.x,w[1]-c.y)/1000;if(c.me&&!on&&Math.random()<dt*8)K.noise(0.05,0.05,600,null,'lowpass');});
  for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<26&&d>0){const ov=(26-d)/2;a.x-=dx/d*ov;a.y-=dy/d*ov;b.x+=dx/d*ov;b.y+=dy/d*ov;a.v*=0.9;b.v*=0.9;}}
  const me=cars[0];if(me.done&&state==='play'){state='over';const pos=finish.indexOf(me)+1;if(pos===1)K.save('rally-w',K.load('rally-w',0)+1);setTimeout(()=>K.menu({big:pos===1?'🏆':'🏁',title:pos===1?'¡Primera posición!':'Llegas '+pos+'º',text:'Victorias: '+K.load('rally-w',0),btn:'↻ Otra carrera',onPlay:reset}),800);}}
cv.addEventListener('pointerdown',e=>{tp=K.pos(e);});cv.addEventListener('pointermove',e=>{if(tp)tp=K.pos(e);});window.addEventListener('pointerup',()=>tp=null);
function car(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,-15,-9,34,22,5);ctx.fill();ctx.fillStyle=c.col;K.rr(ctx,-17,-11,34,22,6);ctx.fill();ctx.fillStyle='#1b1b2f';ctx.fillRect(0,-8,8,16);ctx.fillStyle='#fff';ctx.fillRect(-16,-2,30,4);ctx.fillStyle='#222';ctx.fillRect(-13,-13,8,4);ctx.fillRect(7,-13,8,4);ctx.fillRect(-13,9,8,4);ctx.fillRect(7,9,8,4);ctx.restore();if(c.me)K.text(ctx,'TÚ',c.x,c.y-24,14,'#fff');}
function draw(){K.base();ctx.fillStyle='#7cb342';ctx.fillRect(0,0,960,640);for(let i=0;i<70;i++){ctx.fillStyle='#689f38';ctx.beginPath();ctx.arc((i*137)%960,(i*79)%640,6+i%5,0,7);ctx.fill();}
  ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle='#e0e0e0';ctx.lineWidth=TW+14;ctx.beginPath();WP.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();ctx.setLineDash([18,18]);ctx.strokeStyle='#e53935';ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='#555';ctx.lineWidth=TW;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=3;ctx.setLineDash([20,20]);ctx.stroke();ctx.setLineDash([]);
  ctx.save();ctx.translate(WP[0][0],WP[0][1]-30);for(let i=0;i<8;i++)for(let k=0;k<2;k++){ctx.fillStyle=(i+k)%2?'#000':'#fff';ctx.fillRect(-TW/2+i*TW/8,k*8,TW/8,8);}ctx.restore();
  [[420,300],[700,420],[80,80],[900,80],[880,600]].forEach(([x,y])=>{ctx.fillStyle='#2e7d32';ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.fill();ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(x-6,y-6,14,0,7);ctx.fill();});if(!cars)return;
  cars.forEach(car);const me=cars[0];const order=cars.slice().sort((a,b)=>(b.done?1e6-finish.indexOf(b):b.prog)-(a.done?1e6-finish.indexOf(a):a.prog));K.text(ctx,'Vuelta '+Math.min(LAPS,me.lap+1)+'/'+LAPS,20,30,26,'#fff','left');K.text(ctx,'Posición '+(order.indexOf(me)+1)+'/4',940,30,26,'#fff','right');
  if(cd>0)K.text(ctx,String(Math.ceil(cd)),480,320,120,'#ffd23f');else if(cd>-1)K.text(ctx,'¡YA!',480,320,100,'#7dff8b');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){step(Math.min(dt,0.033));if(cd<=0)cd-=0;}if(cd<=0&&cd>-1&&state==='play')cd-=dt;draw();});reset();state='menu';
K.menu({big:'🏎️',title:'Rally desde Arriba',text:'Carrera de 3 vueltas contra 3 coches. Si te sales del asfalto pierdes velocidad. En el móvil, mantén el dedo sobre la pista hacia donde quieras ir y el coche acelera solo.',onPlay:reset,hint:'↑ acelerar · ← → girar · ↓ frenar · móvil: dedo = dirección'});
window.__g={get state(){return state;},get me(){return cars&&cars[0];},onTrack};
})();
