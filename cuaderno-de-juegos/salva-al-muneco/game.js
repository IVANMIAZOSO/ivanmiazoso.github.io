// Salva al Muñeco — adivina la palabra letra a letra antes de que el globo explote. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const W={'Animales':['ELEFANTE','JIRAFA','MURCIELAGO','TORTUGA','PINGUINO','COCODRILO','MARIPOSA','CANGURO','ARDILLA','LECHUZA','DELFIN','CAMALEON','HORMIGA','GORILA','FLAMENCO'],
'Comida':['TORTILLA','PAELLA','CROQUETA','GAZPACHO','CHURROS','ALBONDIGA','EMPANADA','MANZANA','SANDIA','MELOCOTON','BERENJENA','ACEITUNA','CALABAZA','MAGDALENA','ESPAGUETIS'],
'Lugares':['BIBLIOTECA','AEROPUERTO','HOSPITAL','MONTAÑA','PLAYA','DESIERTO','CASTILLO','MERCADO','ESTADIO','MUSEO','FARMACIA','PANADERIA','GIMNASIO','ESTACION','VOLCAN'],
'Objetos':['PARAGUAS','BICICLETA','TELESCOPIO','LINTERNA','CUCHARA','ALMOHADA','MOCHILA','TIJERAS','GUITARRA','RELOJ','CEPILLO','BOMBILLA','CALCETIN','ESCALERA','PATINETE'],
'Profesiones':['BOMBERO','ASTRONAUTA','CARPINTERO','ENFERMERA','PELUQUERO','VETERINARIO','PANADERO','FONTANERO','PERIODISTA','ARQUITECTA','COCINERO','PILOTO','DENTISTA','JARDINERO','MUSICO']};
const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');let word,cat,used,miss,state='menu',t=0,streak=0,B=[],pop=0;const MAXM=7;
function reset(keep){const cs=Object.keys(W);cat=cs[K.ri(0,cs.length-1)];word=W[cat][K.ri(0,W[cat].length-1)];used={};miss=0;state='play';pop=0;if(!keep)streak=0;}
function solved(){return word.split('').every(ch=>used[ch]);}
function guess(ch){if(state!=='play'||used[ch])return;used[ch]=1;if(word.includes(ch)){K.tone(600+Math.random()*300,0.08,'triangle',0.12);if(solved()){state='won';streak++;K.sfx('win');const b=K.best('ahorc',streak);K.burst(300,200,40,['#ffd23f','#ff4d6d','#3dd2ff','#7dffb0'],280,1,6);setTimeout(()=>K.menu({big:'🎈',title:'¡Muñeco salvado!',text:'La palabra era <b>'+word+'</b><br>Racha: '+streak+(b.record?' · 🏆 ¡récord!':' · Récord: '+b.best),btn:'▶ Siguiente palabra',onPlay:()=>reset(true)}),900);}}
  else{miss++;K.tone(200,0.15,'sawtooth',0.1);K.shake(6);if(miss>=MAXM){state='lost';pop=1;K.sfx('boom');const b=K.best('ahorc',streak);setTimeout(()=>K.menu({big:'💥',title:'¡Plof!',text:'La palabra era <b>'+word+'</b><br>Racha: '+streak+' · Récord: '+(b.best||0),btn:'↻ Otra vez',onPlay:()=>reset(false)}),1000);}}}
window.addEventListener('keydown',e=>{if(!K.playing)return;let k=e.key.toUpperCase();if(k.length===1&&AB.includes(k))guess(k);});
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
function scene(){const balloons=MAXM-miss;const cx=300,cy=330;ctx.strokeStyle='#555';ctx.lineWidth=1.5;const cols=['#ff4d6d','#ffd23f','#3dd2ff','#7dffb0','#b45cff','#ff8a3d','#ff6ad5'];
  for(let i=0;i<MAXM;i++){const a=-Math.PI/2+(i-(MAXM-1)/2)*0.28,bx=cx+Math.cos(a)*170,by=cy-60+Math.sin(a)*170+Math.sin(t*2+i)*5;if(i>=balloons)continue;ctx.beginPath();ctx.moveTo(cx,cy);ctx.quadraticCurveTo((cx+bx)/2+10,(cy+by)/2,bx,by+30);ctx.stroke();
    ctx.fillStyle=cols[i];ctx.beginPath();ctx.ellipse(bx,by,24,30,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(bx-8,by-10,6,9,-0.4,0,7);ctx.fill();}
  const fall=state==='lost'?Math.min(300,(pop+=4)):(balloons<=2?Math.sin(t*3)*6:0);const y=cy+fall;
  ctx.fillStyle='#ffd8b0';ctx.beginPath();ctx.arc(cx,y+20,22,0,7);ctx.fill();ctx.fillStyle='#333';ctx.beginPath();ctx.arc(cx-8,y+16,3,0,7);ctx.arc(cx+8,y+16,3,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=2;ctx.beginPath();if(miss>4)ctx.arc(cx,y+34,7,Math.PI+0.3,-0.3);else ctx.arc(cx,y+24,8,0.3,Math.PI-0.3);ctx.stroke();
  ctx.fillStyle='#2f6bff';K.rr(ctx,cx-18,y+42,36,50,10);ctx.fill();ctx.strokeStyle='#ffd8b0';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-16,y+50);ctx.lineTo(cx-30,y+20+Math.sin(t*4)*4);ctx.moveTo(cx+16,y+50);ctx.lineTo(cx+30,y+20-Math.sin(t*4)*4);ctx.stroke();ctx.strokeStyle='#333';ctx.beginPath();ctx.moveTo(cx-8,y+92);ctx.lineTo(cx-12,y+120);ctx.moveTo(cx+8,y+92);ctx.lineTo(cx+12,y+120);ctx.stroke();
  ctx.fillStyle='#4f9d3a';ctx.fillRect(0,495,600,20);for(let i=0;i<8;i++){ctx.fillStyle='#e4572e';ctx.beginPath();ctx.moveTo(40+i*75,495);ctx.lineTo(52+i*75,465);ctx.lineTo(64+i*75,495);ctx.fill();}}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#a1e3ff');g.addColorStop(1,'#fef6d8');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);
  ctx.fillStyle='rgba(255,255,255,.8)';[[90,90],[470,60],[380,150]].forEach(([x,y],i)=>{const xx=(x+t*10*(i+1))%700-50;ctx.beginPath();ctx.arc(xx,y,24,0,7);ctx.arc(xx+26,y-10,30,0,7);ctx.arc(xx+56,y,22,0,7);ctx.fill();});if(!word)return;
  K.applyShake(ctx,0.016);K.text(ctx,'Pista: '+cat,300,36,26,'#2f3a8f');K.text(ctx,'Racha '+streak,570,36,20,'#e05a00','right');scene();
  const n=word.length,w=Math.min(44,540/n);for(let i=0;i<n;i++){const x=300-n*w/2+i*w+w/2;ctx.fillStyle='#2f3a8f';ctx.fillRect(x-w/2+4,570,w-8,4);const ch=word[i];if(used[ch]||state==='lost')K.text(ctx,ch,x,548,w*0.8,used[ch]?'#2f3a8f':'#e0244d');}
  AB.forEach((ch,i)=>{const r=Math.floor(i/9),c=i%9,x=24+c*62,y=610+r*76;const u=used[ch];B.push({x,y,w:56,h:66,fn:()=>guess(ch)});ctx.fillStyle=u?(word.includes(ch)?'#7dd87d':'#d9d9d9'):'#fff';K.rr(ctx,x,y,56,66,12);ctx.fill();ctx.strokeStyle='#2f3a8f';ctx.lineWidth=2;K.rr(ctx,x,y,56,66,12);ctx.stroke();K.text(ctx,ch,x+28,y+34,28,u?'#666':'#2f3a8f');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,200);draw();});reset(false);state='menu';
K.menu({big:'🎈',title:'Salva al Muñeco',text:'Adivina la palabra secreta letra a letra. Cada fallo explota un globo: si se acaban los 7 globos, el muñeco cae. ¿Cuántas palabras seguidas aciertas?',onPlay:()=>reset(false),hint:'Toca las letras o escríbelas con el teclado'});
window.__g={get state(){return state;},get word(){return word;},guess,get miss(){return miss;}};
})();
