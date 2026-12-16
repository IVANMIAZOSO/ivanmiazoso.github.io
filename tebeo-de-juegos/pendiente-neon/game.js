// Pendiente Neón — la bola baja sin frenos por una pista neón llena de huecos. Código propio (pseudo-3D).
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const SEG=2,F=430,CH=1.6,HZ=170;
let rows,b,state='menu',t=0,sp,dead=0,steer=0,best=K.load('best-pendiente',0),tch=0;
function row(i){const prev=rows[i-1];let cx=prev?prev.cx:0,w=prev?prev.w:4.2;const z=i*SEG;cx+=Math.sin(i*0.07)*0.18+Math.sin(i*0.021)*0.12;w=Math.max(2.4,4.2-z/600);let hole=null,block=null;
  if(i>25&&!(prev&&prev.hole)&&Math.random()<0.06+Math.min(0.08,z/5000))hole=Math.random()<0.5?'l':'r';if(prev&&prev.hole&&Math.random()<0.7)hole=prev.hole;
  if(i>30&&!hole&&Math.random()<0.05+Math.min(0.06,z/6000))block=cx+K.rnd(-w/2+0.5,w/2-0.5);return{cx,w,hole,block,z};}
function ensure(){while(rows.length<Math.floor(b.z/SEG)+90)rows.push(row(rows.length));}
function reset(){rows=[];b={x:0,z:0,y:0,vy:0};sp=14;dead=0;ensure();state='play';}
function proj(x,z,cx,cz){const dz=z-cz;if(dz<=0.1)return null;const s=F/dz;return{x:480+(x-cx)*s,y:HZ+CH*s,s};}
function update(dt){if(dead>0){dead-=dt;b.vy+=30*dt;b.y-=b.vy*dt;if(dead<=0){state='over';const sc=Math.floor(b.z);const r=K.best('pendiente',sc);best=Math.max(best,sc);K.menu({big:'🟣',title:'¡Fuera de la pista!',text:'Distancia: '+sc+' m'+(r.record?' · ¡Récord!':' · Mejor: '+r.best+' m'),btn:'↻ Otra vez',onPlay:reset});}return;}
  let s=0;if(K.down('ArrowLeft','KeyA'))s-=1;if(K.down('ArrowRight','KeyD'))s+=1;if(tch)s=tch;steer+=(s-steer)*Math.min(1,dt*10);b.x+=steer*7*dt;sp=Math.min(46,sp+dt*0.9);b.z+=sp*dt;ensure();
  const r=rows[Math.floor(b.z/SEG)];if(r){const rel=b.x-r.cx;let off=Math.abs(rel)>r.w/2;if(r.hole==='l'&&rel<0.05)off=true;if(r.hole==='r'&&rel>-0.05)off=true;if(off){dead=1.4;b.vy=0;K.sfx('lose');}
    if(r.block!=null&&Math.abs(b.x-r.block)<0.65){dead=1.4;K.sfx('boom');K.shake(14,0.4);K.burst(480,430,30,['#ff3df0','#00f0ff','#fff'],300,0.7,6);}}}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);tch=p.x<480?-1:1;});cv.addEventListener('pointermove',e=>{if(tch){const p=K.pos(e);tch=p.x<480?-1:1;}});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>tch=0));
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#0b0030');g.addColorStop(0.35,'#3a0a6b');g.addColorStop(1,'#ff3df0');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(480,HZ-10,70,Math.PI,0);ctx.fill();ctx.fillStyle='#3a0a6b';for(let i=0;i<5;i++)ctx.fillRect(400,HZ-60+i*12,160,4+i);
  ctx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){ctx.fillRect((i*197)%960,(i*71)%140,2,2);}
  if(!rows){ctx.restore();return;}const cz=b.z-2.6,cx=b.x*0.6;const i0=Math.floor(b.z/SEG)-1;
  for(let i=Math.min(rows.length-2,i0+80);i>=Math.max(0,i0);i--){const r=rows[i],n=rows[i+1];const a=proj(r.cx-r.w/2,r.z,cx,cz),bb=proj(r.cx+r.w/2,r.z,cx,cz),c=proj(n.cx+n.w/2,n.z,cx,cz),d=proj(n.cx-n.w/2,n.z,cx,cz);if(!a||!c)continue;
    const fog=Math.min(1,(r.z-cz)/150);const col=i%2?'rgba(0,240,255,':'rgba(255,61,240,';const mid=proj(r.cx,r.z,cx,cz),midn=proj(n.cx,n.z,cx,cz);
    const quad=(p1,p2,p3,p4,c2)=>{ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.lineTo(p3.x,p3.y);ctx.lineTo(p4.x,p4.y);ctx.closePath();ctx.fill();};
    const base='rgba(20,8,50,'+(1-fog*0.6)+')';if(r.hole!=='l')quad(a,mid,midn,d,base);if(r.hole!=='r')quad(mid,bb,c,midn,base);
    ctx.strokeStyle=col+(1-fog)+')';ctx.lineWidth=Math.max(1,3*(1-fog));ctx.beginPath();if(r.hole!=='l'){ctx.moveTo(a.x,a.y);ctx.lineTo(d.x,d.y);}if(r.hole!=='r'){ctx.moveTo(bb.x,bb.y);ctx.lineTo(c.x,c.y);}ctx.moveTo(r.hole==='l'?mid.x:a.x,a.y);ctx.lineTo(r.hole==='r'?mid.x:bb.x,bb.y);ctx.stroke();
    if(r.block!=null){const p=proj(r.block,r.z+SEG/2,cx,cz);if(p){const s=p.s*0.9;ctx.fillStyle='#ff2e63';ctx.fillRect(p.x-s/2,p.y-s,s,s);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(p.x-s/2,p.y-s,s,s);}}}
  const bp=proj(b.x,b.z,cx,cz);if(bp){const r=bp.s*0.32;const y=bp.y-r+b.y*bp.s;ctx.fillStyle='rgba(0,0,0,.4)';if(dead<=0){ctx.beginPath();ctx.ellipse(bp.x,bp.y,r,r*0.3,0,0,7);ctx.fill();}const gg=ctx.createRadialGradient(bp.x-r*0.3,y-r*0.3,r*0.1,bp.x,y,r);gg.addColorStop(0,'#fff');gg.addColorStop(0.4,'#00f0ff');gg.addColorStop(1,'#2b59c3');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(bp.x,y,r,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(bp.x,y,r*0.7,t*sp*0.5,t*sp*0.5+1.5);ctx.stroke();}
  K.drawParts(ctx);ctx.restore();K.text(ctx,Math.floor(b.z)+' m',480,36,34,'#fff');K.text(ctx,'Récord: '+best+' m',860,30,20,'#fff');K.text(ctx,Math.round(sp*3.6)+' km/h',90,30,20,'#00f0ff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw(dt);});
K.menu({big:'🟣',title:'Pendiente Neón',text:'La bola baja cada vez más rápido por una pista de neón. Gírala a izquierda y derecha para no salirte, esquiva los bloques rojos y no caigas por los huecos de media pista.',onPlay:reset,hint:'← → o A D · toca la mitad izquierda o derecha'});
window.__g={get state(){return state;},get b(){return b;},get sp(){return sp;}};
})();
