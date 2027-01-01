// Encuentra las Diferencias — escenas generadas con 5 diferencias. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,900);
const PW=560,PH=380,AX=20,AY=70,BYY=470;let items,diffs,found,miss,time,state='menu',t=0,lvl=K.load('dif-lv',0),marks,hintT=0;
const SH=['circle','square','star','tri','heart','flower','fish','cloud'];const COL=['#ef5350','#ab47bc','#5c6bc0','#29b6f6','#26a69a','#9ccc65','#ffee58','#ffa726','#8d6e63','#ec407a'];
function gen(){items=[];for(let i=0;i<22+Math.min(12,lvl*2);i++)items.push({x:K.rnd(30,PW-30),y:K.rnd(30,PH-30),s:K.rnd(16,34),k:SH[K.ri(0,SH.length-1)],c:COL[K.ri(0,COL.length-1)],r:K.rnd(0,6.28)});
  const idx=[];while(idx.length<5){const i=K.ri(0,items.length-1);if(idx.every(j=>Math.hypot(items[j].x-items[i].x,items[j].y-items[i].y)>70))idx.push(i);}
  diffs=idx.map(i=>{const o=items[i],m=K.ri(0,3);const b={...o};if(m===0){let c;do{c=COL[K.ri(0,COL.length-1)];}while(c===o.c);b.c=c;}else if(m===1)b.hide=true;else if(m===2)b.s=o.s*1.6;else{let k;do{k=SH[K.ri(0,SH.length-1)];}while(k===o.k);b.k=k;}return {i,b,x:o.x,y:o.y};});found=diffs.map(()=>false);marks=[];}
function load(){gen();miss=0;time=Math.max(45,90-lvl*4);state='play';}
function shape(o,ox,oy){if(o.hide)return;ctx.save();ctx.translate(ox+o.x,oy+o.y);ctx.rotate(o.r);ctx.fillStyle=o.c;ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;const s=o.s;ctx.beginPath();
  switch(o.k){case 'circle':ctx.arc(0,0,s,0,7);break;case 'square':ctx.rect(-s,-s,s*2,s*2);break;case 'star':for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?s*0.45:s;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();break;case 'tri':ctx.moveTo(0,-s);ctx.lineTo(s,s*0.8);ctx.lineTo(-s,s*0.8);ctx.closePath();break;
    case 'heart':ctx.moveTo(0,s*0.8);ctx.bezierCurveTo(s*1.4,-s*0.2,s*0.5,-s*1.2,0,-s*0.4);ctx.bezierCurveTo(-s*0.5,-s*1.2,-s*1.4,-s*0.2,0,s*0.8);break;case 'flower':for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.moveTo(Math.cos(a)*s*0.55+s*0.45,Math.sin(a)*s*0.55);ctx.arc(Math.cos(a)*s*0.55,Math.sin(a)*s*0.55,s*0.45,0,7);}break;
    case 'fish':ctx.ellipse(0,0,s,s*0.55,0,0,7);ctx.moveTo(-s*0.8,0);ctx.lineTo(-s*1.5,-s*0.6);ctx.lineTo(-s*1.5,s*0.6);ctx.closePath();break;case 'cloud':ctx.arc(-s*0.5,0,s*0.5,0,7);ctx.arc(s*0.1,-s*0.3,s*0.6,0,7);ctx.arc(s*0.6,0,s*0.45,0,7);break;}
  ctx.fill();ctx.stroke();if(o.k==='fish'){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*0.5,-s*0.1,s*0.15,0,7);ctx.fill();}ctx.restore();}
function panel(oy,second){ctx.save();ctx.beginPath();K.rr(ctx,AX,oy,PW,PH,18);ctx.clip();const g=ctx.createLinearGradient(0,oy,0,oy+PH);g.addColorStop(0,'#e3f2fd');g.addColorStop(1,'#fff8e1');ctx.fillStyle=g;ctx.fillRect(AX,oy,PW,PH);
  items.forEach((o,i)=>{const d=diffs.find(d=>d.i===i);shape(second&&d?d.b:o,AX,oy);});ctx.restore();ctx.strokeStyle='#5d4037';ctx.lineWidth=4;K.rr(ctx,AX,oy,PW,PH,18);ctx.stroke();
  diffs.forEach((d,k)=>{if(found[k]){ctx.strokeStyle='#00c853';ctx.lineWidth=5;ctx.beginPath();ctx.arc(AX+d.x,oy+d.y,40,0,7);ctx.stroke();}});marks.forEach(m=>{if(m.l>0)K.text(ctx,'✗',AX+m.x,oy+m.y,40,'#d50000');});}
function click(x,y){if(state!=='play')return;let k=-1;diffs.forEach((d,i)=>{if(!found[i]&&Math.hypot(d.x-x,d.y-y)<42)k=i;});if(k>=0){found[k]=true;K.sfx('coin');K.burst(AX+x,AY+y,14,['#00e676','#fff'],180,0.5,5);K.burst(AX+x,BYY+y,14,['#00e676','#fff'],180,0.5,5);
  if(found.every(f=>f)){state='won';lvl++;K.save('dif-lv',lvl);K.sfx('win');const sc=Math.round(time)*10-miss*20;const b=K.best('dif',sc);setTimeout(()=>K.menu({big:'🔍',title:'¡Las 5 encontradas!',text:'Tiempo sobrante: '+Math.round(time)+' s · fallos: '+miss+'<br>Puntos: <b>'+sc+'</b>'+(b.record?' · 🏆 ¡récord!':''),btn:'▶ Siguiente escena',onPlay:load}),900);}}
  else{miss++;time=Math.max(0,time-5);marks.push({x,y,l:0.8});K.tone(160,0.15,'sawtooth',0.1);K.shake(6);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);if(p.x<AX||p.x>AX+PW)return;if(p.y>=AY&&p.y<=AY+PH)click(p.x-AX,p.y-AY);else if(p.y>=BYY&&p.y<=BYY+PH)click(p.x-AX,p.y-BYY);else if(p.y>860&&p.x>420)hint();});
function hint(){if(state!=='play'||hintT>0)return;const k=found.findIndex(f=>!f);if(k<0)return;time=Math.max(0,time-10);hintT=1.5;window.__hint=k;K.tone(880,0.1,'sine',0.1);}
function draw(){K.base();ctx.fillStyle='#ffe0b2';ctx.fillRect(0,0,600,900);if(!items)return;ctx.save();K.applyShake(ctx,0.016);panel(AY,false);panel(BYY,true);
  if(hintT>0){const d=diffs[window.__hint];ctx.strokeStyle='rgba(255,193,7,'+hintT/1.5+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(AX+d.x,BYY+d.y,60,0,7);ctx.stroke();}ctx.restore();
  K.text(ctx,'Diferencias: '+found.filter(f=>f).length+'/5',24,35,26,'#bf360c','left');K.text(ctx,'⏱ '+Math.ceil(time),576,35,26,time<10?'#d50000':'#5d4037','right');K.text(ctx,'Escena '+(lvl+1),300,35,18,'#8d6e63','center','Nunito,sans-serif');
  ctx.fillStyle='#ffb300';K.rr(ctx,430,862,150,32,12);ctx.fill();K.text(ctx,'💡 Pista (-10 s)',505,878,15,'#fff','center','Nunito,sans-serif');K.text(ctx,'Toca las diferencias en cualquiera de las dos imágenes',220,878,14,'#6d4c41','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(hintT>0)hintT-=dt;marks.forEach&&marks.forEach(m=>m.l-=dt);if(state==='play'&&K.playing){time-=dt;if(time<=0){time=0;state='over';K.sfx('lose');K.menu({big:'⏰',title:'¡Se acabó el tiempo!',text:'Encontradas: '+found.filter(f=>f).length+'/5',btn:'↻ Otra escena',onPlay:load});}}K.stepParts(dt,200);draw();});marks=[];load();state='menu';
K.menu({big:'🔍',title:'Encuentra las Diferencias',text:'Las dos imágenes parecen iguales, pero hay 5 diferencias: colores, formas, tamaños o cosas que faltan. Tócalas antes de que acabe el tiempo. Cada fallo resta 5 segundos. Las escenas se generan al azar: nunca se repiten.',onPlay:load,hint:'Toca la diferencia en cualquiera de las dos imágenes'});
window.__g={get state(){return state;},get diffs(){return diffs;},click,get found(){return found;}};
})();
