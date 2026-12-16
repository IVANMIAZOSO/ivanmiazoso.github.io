// Recorta Figuras — sigue la línea de puntos con las tijeras sin salirte. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const SH=['estrella','corazon','circulo','casa','nube','rombo','pez','luna'];let state='menu',t=0,lvl,path,trail,cutting,err,cov,total,done;
function shape(k){const P=[],cx=300,cy=420,N=180;for(let i=0;i<N;i++){const a=i/N*Math.PI*2;let r=170,x,y;
  if(k==='estrella'){const s=Math.floor(i/(N/10)),u=(i%(N/10))/(N/10);const r1=s%2?80:180,r2=s%2?180:80;r=r1+(r2-r1)*u;x=cx+Math.cos(a-Math.PI/2)*r;y=cy+Math.sin(a-Math.PI/2)*r;}
  else if(k==='corazon'){x=cx+11*16*Math.pow(Math.sin(a),3);y=cy-11*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))-20;}
  else if(k==='circulo'){x=cx+Math.cos(a)*170;y=cy+Math.sin(a)*170;}
  else if(k==='rombo'){const q=i/N*4,s=Math.floor(q),u=q-s;const V=[[0,-190],[150,0],[0,190],[-150,0],[0,-190]];x=cx+V[s][0]+(V[s+1][0]-V[s][0])*u;y=cy+V[s][1]+(V[s+1][1]-V[s][1])*u;}
  else if(k==='casa'){const V=[[0,-190],[170,-40],[170,170],[-170,170],[-170,-40],[0,-190]];const q=i/N*5,s=Math.floor(q),u=q-s;x=cx+V[s][0]+(V[s+1][0]-V[s][0])*u;y=cy+V[s][1]+(V[s+1][1]-V[s][1])*u;}
  else if(k==='nube'){r=140+30*Math.abs(Math.sin(a*3));x=cx+Math.cos(a)*r*1.2;y=cy+Math.sin(a)*r*0.8;}
  else if(k==='pez'){x=cx+Math.cos(a)*170;y=cy+Math.sin(a)*90*(Math.cos(a)>-0.6?1:2.2*Math.abs(Math.cos(a)));}
  else{const b=Math.cos(a)>0?1:0.45;x=cx+Math.cos(a)*170*b;y=cy+Math.sin(a)*170;}P.push({x,y,hit:0});}return P;}
function newLvl(){path=shape(SH[(lvl-1)%SH.length]);trail=[];err=0;cov=0;total=0;done=false;}
function reset(){lvl=1;newLvl();state='play';}
const TOL=()=>Math.max(14,30-lvl*2);
function near(p){let bd=1e9,bi=-1;path.forEach((q,i)=>{const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;bi=i;}});return[bd,bi];}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||done)return;cutting=true;add(K.pos(e));});cv.addEventListener('pointermove',e=>{if(cutting)add(K.pos(e));});window.addEventListener('pointerup',()=>{cutting=false;});
function add(p){const[d,i]=near(p);trail.push({x:p.x,y:p.y,ok:d<TOL()});total++;if(d<TOL()){for(let k=-2;k<=2;k++)path[(i+k+path.length)%path.length].hit=1;}else{err++;if(err%4===0)K.tone(140,0.04,'square',0.05);}
  if(total%3===0)K.noise(0.02,0.02,2500);cov=path.filter(q=>q.hit).length/path.length;if(cov>=0.97&&!done)finish();}
function finish(){done=true;const acc=Math.max(0,1-err/Math.max(1,total));const stars=acc>0.92?3:acc>0.8?2:1;K.sfx('win');K.burst(300,420,50,['#ff7a6b','#ffe066','#2ec4b6'],300,1,6);setTimeout(()=>{if(stars<2){state='over';K.menu({big:'✂️',title:'Recorte torcido',text:'Precisión '+Math.round(acc*100)+'%. Necesitas al menos 80% para pasar. Has llegado a la figura '+lvl+'.',btn:'↻ Otra vez',onPlay:reset});}else{const r=K.best('recorta',lvl);K.menu({big:'✂️','title':'⭐'.repeat(stars)+' ¡Bien recortado!',text:'Precisión '+Math.round(acc*100)+'%. '+(r.record?'¡Récord de figuras!':''),btn:'▶ Siguiente figura',onPlay:()=>{lvl++;newLvl();}});}},900);}
function draw(){K.base();ctx.fillStyle='#e9d8c4';ctx.fillRect(0,0,600,860);if(!path)return;ctx.fillStyle='rgba(120,70,50,.2)';ctx.beginPath();path.forEach((q,i)=>i?ctx.lineTo(q.x+6,q.y+8):ctx.moveTo(q.x+6,q.y+8));ctx.fill();ctx.fillStyle=['#ffd9cf','#c9f0e4','#fff3c4','#e0d1ff'][lvl%4];ctx.beginPath();path.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fill();
  ctx.setLineDash([10,8]);ctx.strokeStyle='#5b4547';ctx.lineWidth=3;ctx.stroke();ctx.setLineDash([]);path.forEach(q=>{if(q.hit){ctx.fillStyle='#ff7a6b';ctx.beginPath();ctx.arc(q.x,q.y,3.5,0,7);ctx.fill();}});
  for(let i=1;i<trail.length;i++){const a=trail[i-1],c=trail[i];if(Math.hypot(a.x-c.x,a.y-c.y)>60)continue;ctx.strokeStyle=c.ok?'rgba(46,196,182,.9)':'rgba(255,89,94,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);ctx.stroke();}
  const l=trail[trail.length-1];if(l)K.text(ctx,'✂️',l.x+14,l.y-14,34,'#000');
  K.text(ctx,'Figura '+lvl+': '+SH[(lvl-1)%SH.length],300,60,30,'#3d2c2e');K.text(ctx,'Recortado '+Math.round(cov*100)+'% · precisión '+Math.round(100*Math.max(0,1-err/Math.max(1,total)))+'%',300,110,20,'#5b4547');K.text(ctx,'Arrastra por la línea de puntos',300,800,18,'#8a7072');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'✂️',title:'Recorta Figuras',text:'Arrastra el dedo o el ratón por la línea de puntos para recortar la figura entera. Si te sales, baja la precisión: necesitas un 80% para pasar a la siguiente. Cada figura deja menos margen.',onPlay:reset,hint:'Arrastra sobre la línea'});
window.__g={get state(){return state;},get path(){return path;},get cov(){return cov;},add};
})();
