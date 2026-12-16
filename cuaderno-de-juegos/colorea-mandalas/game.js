// Colorea Mandalas — mandalas generados para colorear tocando zonas. Relajante. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const PAL=['#ef5350','#ec407a','#ab47bc','#7e57c2','#5c6bc0','#42a5f5','#26c6da','#26a69a','#66bb6a','#d4e157','#ffee58','#ffca28','#ffa726','#8d6e63','#ffffff','#263238'];
const CX=300,CY=330,RR=270;let regions,fills,sel=5,hid,hctx,state='menu',t=0,seed,hist=[],count=K.load('mandala-n',0);
function build(){seed=K.ri(1,1e6);regions=[];const R=(()=>{let s=seed;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};})();const rings=6+Math.floor(R()*3);let r0=0;
  for(let k=0;k<rings;k++){const r1=k===0?RR*0.1:r0+RR*(0.9/rings)*(0.7+R()*0.6);const r2=Math.min(RR,r1);const n=k===0?1:[6,8,10,12,16][Math.floor(R()*5)];const type=k===0?'disc':['petal','arc','tri','wave'][Math.floor(R()*4)];
    if(type!=='arc'&&k>0)regions.push({k,i:-1,n,r0,r1:r2,type:'bg',off:(k%2)*Math.PI/n});
    for(let i=0;i<n;i++)regions.push({k,i,n,r0,r1:r2,type,off:(k%2)*Math.PI/n});r0=r2;}
  fills=regions.map(()=>'#fff');hist=[];hid=document.createElement('canvas');hid.width=600;hid.height=660;hctx=hid.getContext('2d');hctx.clearRect(0,0,600,660);regions.forEach((rg,idx)=>{hctx.fillStyle='rgb('+((idx+1)&255)+','+((idx+1)>>8)+',7)';path(hctx,rg);hctx.fill();});}
function path(c,rg){const a0=rg.i*Math.PI*2/rg.n+rg.off-Math.PI/2,a1=a0+Math.PI*2/rg.n,am=(a0+a1)/2;c.beginPath();
  if(rg.type==='disc'){c.arc(CX,CY,rg.r1,0,7);return;}if(rg.type==='bg'){c.arc(CX,CY,rg.r1,0,Math.PI*2);c.arc(CX,CY,rg.r0,0,Math.PI*2,true);return;}
  if(rg.type==='arc'){c.arc(CX,CY,rg.r1,a0,a1);c.arc(CX,CY,rg.r0,a1,a0,true);c.closePath();return;}
  const p=(a,r)=>[CX+Math.cos(a)*r,CY+Math.sin(a)*r];
  if(rg.type==='petal'){const [x0,y0]=p(am,rg.r0),[x1,y1]=p(am,rg.r1),[cl,cl2]=p(a0+0.1*(a1-a0),(rg.r0+rg.r1)/2),[cr,cr2]=p(a1-0.1*(a1-a0),(rg.r0+rg.r1)/2);c.moveTo(x0,y0);c.quadraticCurveTo(cl,cl2,x1,y1);c.quadraticCurveTo(cr,cr2,x0,y0);c.closePath();return;}
  if(rg.type==='tri'){const [x0,y0]=p(a0,rg.r0),[x1,y1]=p(am,rg.r1),[x2,y2]=p(a1,rg.r0);c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x2,y2);c.closePath();return;}
  if(rg.type==='wave'){const [x0,y0]=p(a0,rg.r0+(rg.r1-rg.r0)*0.2),[x2,y2]=p(a1,rg.r0+(rg.r1-rg.r0)*0.2),[x1,y1]=p(am,rg.r1);const [m1,m2]=p(am,rg.r0);c.moveTo(x0,y0);c.bezierCurveTo(...p(a0,rg.r1),...p(am-0.2*(a1-a0),rg.r1*1.0),x1,y1);c.bezierCurveTo(...p(am+0.2*(a1-a0),rg.r1),...p(a1,rg.r1),x2,y2);c.quadraticCurveTo(m1,m2,x0,y0);c.closePath();}}
function pick(x,y){const d=hctx.getImageData(Math.round(x),Math.round(y),1,1).data;if(d[3]<200||d[2]!==7)return -1;return d[0]+(d[1]<<8)-1;}
function paint(idx){if(idx<0)return;if(fills[idx]===PAL[sel])return;hist.push([idx,fills[idx]]);fills[idx]=PAL[sel];K.tone(500+sel*40,0.08,'sine',0.1);K.burst(0,0,0,'#fff');
  const rg=regions[idx];if(rg.type!=='bg'&&!rg.done){const same=regions.filter(r=>r.k===rg.k&&r.type!=='bg');}if(fills.every(f=>f!=='#fff')&&!window.__mdone){window.__mdone=1;count++;K.save('mandala-n',count);K.sfx('win');K.burst(CX,CY,50,PAL,300,1,6);}}
function fillRing(idx){const rg=regions[idx];regions.forEach((r,i)=>{if(r.k===rg.k&&r.type===rg.type&&fills[i]!==PAL[sel]){hist.push([i,fills[i]]);fills[i]=PAL[sel];}});K.tone(700,0.12,'triangle',0.1);}
let mode='one',lastTap=0;
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);if(p.y<660){const idx=pick(p.x,p.y);if(idx<0)return;if(mode==='ring')fillRing(idx);else paint(idx);return;}
  for(let i=0;i<PAL.length;i++){const x=30+(i%8)*70,y=680+Math.floor(i/8)*62;if(p.x>=x&&p.x<=x+56&&p.y>=y&&p.y<=y+52){sel=i;K.sfx('click');return;}}
  if(p.y>=810){if(p.x<150){const h=hist.pop();if(h)fills[h[0]]=h[1];}else if(p.x<300){mode=mode==='one'?'ring':'one';K.sfx('click');}else if(p.x<450){window.__mdone=0;build();}else{save();}}});
function save(){try{const c=document.createElement('canvas');c.width=600;c.height=660;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,600,660);regions.forEach((rg,i)=>{g.fillStyle=fills[i];path(g,rg);g.fill();g.strokeStyle='#333';g.lineWidth=1.5;g.stroke();});const a=document.createElement('a');a.download='mandala.png';a.href=c.toDataURL('image/png');a.click();K.sfx('coin');}catch(e){}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#fdf6e3');g.addColorStop(1,'#f3e5f5');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!regions)return;
  ctx.save();ctx.translate(CX,CY);ctx.rotate(Math.sin(t*0.2)*0.0);ctx.translate(-CX,-CY);regions.forEach((rg,i)=>{ctx.fillStyle=fills[i];path(ctx,rg);ctx.fill();});regions.forEach(rg=>{ctx.strokeStyle='#37474f';ctx.lineWidth=1.6;path(ctx,rg);ctx.stroke();});ctx.restore();
  K.text(ctx,'Mandalas completados: '+count,300,30,18,'#6a1b9a','center','Nunito,sans-serif');
  PAL.forEach((c,i)=>{const x=30+(i%8)*70,y=680+Math.floor(i/8)*62;ctx.fillStyle=c;K.rr(ctx,x,y,56,52,12);ctx.fill();ctx.strokeStyle=i===sel?'#000':'rgba(0,0,0,.2)';ctx.lineWidth=i===sel?4:1.5;K.rr(ctx,x,y,56,52,12);ctx.stroke();});
  [['↶ Deshacer','#78909c'],[mode==='ring'?'◎ Anillo':'● Zona','#7e57c2'],['✨ Nuevo','#26a69a'],['⬇ Guardar','#ef6c00']].forEach(([l,c],i)=>{ctx.fillStyle=c;K.rr(ctx,8+i*148,812,140,40,12);ctx.fill();K.text(ctx,l,78+i*148,832,18,'#fff');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,200);draw();});build();
K.menu({big:'🌸',title:'Colorea Mandalas',text:'Elige un color de la paleta y toca las zonas del mandala para pintarlas. Con el modo «Anillo» pintas de golpe todas las piezas iguales del mismo círculo. Cada mandala se genera al azar y puedes guardarlo como imagen.',onPlay:()=>{state='play';},hint:'Toca zonas · Deshacer · Nuevo · Guardar PNG'});
window.__g={get regions(){return regions;},get fills(){return fills;},pick,paint,set sel(v){sel=v;}};
})();
