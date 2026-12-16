// El Rosco — rosco de letras con definiciones. Código propio (definiciones redactadas para este juego).
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,620,880);
const BANK={A:[['Empieza por A','Fruta roja o verde que cayó en la cabeza de Newton','MANZANA','x'],['Empieza por A','Insecto que fabrica miel','ABEJA'],['Empieza por A','Árbol muy grande; también, conjunto de familiares','ARBOL']],
B:[['Empieza por B','Vehículo de dos ruedas que se mueve pedaleando','BICICLETA'],['Empieza por B','Mamífero marino enorme que respira por un orificio','BALLENA']],
C:[['Empieza por C','Vivienda fortificada con torres y murallas','CASTILLO'],['Empieza por C','Animal de largas orejas que salta','CONEJO']],
D:[['Empieza por D','Reptil gigante extinguido hace millones de años','DINOSAURIO'],['Empieza por D','Mamífero marino muy inteligente que salta entre las olas','DELFIN']],
E:[['Empieza por E','Animal con trompa y grandes orejas','ELEFANTE'],['Empieza por E','Punto de luz que brilla en el cielo por la noche','ESTRELLA']],
F:[['Empieza por F','Combustión que da luz y calor','FUEGO'],['Empieza por F','Ave de patas largas y plumas rosas','FLAMENCO']],
G:[['Empieza por G','Felino doméstico que maúlla','GATO'],['Empieza por G','Instrumento de seis cuerdas','GUITARRA']],
H:[['Empieza por H','Agua congelada','HIELO'],['Empieza por H','Postre frío que se toma en cucurucho','HELADO']],
I:[['Empieza por I','Porción de tierra rodeada de agua','ISLA'],['Empieza por I','Estación del año más fría','INVIERNO']],
J:[['Empieza por J','Animal de cuello larguísimo','JIRAFA'],['Empieza por J','Terreno con plantas y flores alrededor de una casa','JARDIN']],
L:[['Empieza por L','Satélite natural de la Tierra','LUNA'],['Empieza por L','Fruta amarilla y ácida','LIMON']],
M:[['Empieza por M','Gran elevación natural del terreno','MONTAÑA'],['Empieza por M','Insecto de alas de colores que antes fue oruga','MARIPOSA']],
N:[['Empieza por N','Masa de vapor de agua que flota en el cielo','NUBE'],['Empieza por N','Fruta cítrica de color anaranjado','NARANJA']],
Ñ:[['Contiene la Ñ','Estación del año en la que caen las hojas','OTOÑO'],['Contiene la Ñ','Período de doce meses','AÑO']],
O:[['Empieza por O','Gran masa de agua salada que cubre la Tierra','OCEANO'],['Empieza por O','Ave nocturna de grandes ojos','OSO','x']],
P:[['Empieza por P','Ave que no vuela y vive en el hielo','PINGUINO'],['Empieza por P','Arena junto al mar','PLAYA']],
Q:[['Empieza por Q','Alimento hecho con leche cuajada','QUESO'],['Empieza por Q','Número que va después del catorce','QUINCE']],
R:[['Empieza por R','Corriente de agua que desemboca en el mar','RIO'],['Empieza por R','Pequeño roedor al que persigue el gato','RATON']],
S:[['Empieza por S','Estrella que ilumina la Tierra durante el día','SOL'],['Empieza por S','Mueble para sentarse','SILLA']],
T:[['Empieza por T','Reptil con caparazón','TORTUGA'],['Empieza por T','Vehículo que circula sobre raíles','TREN']],
U:[['Empieza por U','Fruta pequeña que crece en racimos','UVA'],['Empieza por U','Conjunto de todo lo que existe: planetas, estrellas, galaxias','UNIVERSO']],
V:[['Empieza por V','Montaña que puede expulsar lava','VOLCAN'],['Empieza por V','Abertura en la pared para que entre luz','VENTANA']],
X:[['Contiene la X','Prueba para comprobar lo que has aprendido','EXAMEN'],['Contiene la X','Vehículo con conductor que se alquila por trayecto','TAXI']],
Y:[['Contiene la Y','Parte central y amarilla del huevo','YEMA'],['Contiene la Y','Arena junto al mar donde vamos en verano','PLAYA']],
Z:[['Empieza por Z','Calzado','ZAPATO'],['Empieza por Z','Hortaliza naranja que comen los conejos','ZANAHORIA']]};
BANK.O[1]=['Empieza por O','Mamífero grande y peludo que hiberna','OSO'];
const LET=Object.keys(BANK);let Q,st,cur,input,time,state='menu',t=0,B=[],msg='',mcol='#fff';
function norm(s){return s.toUpperCase().normalize('NFD').replace(/[\u0300-\u0301\u0308]/g,'').replace(/N\u0303/g,'Ñ').trim();}
function reset(){Q=LET.map(l=>{const o=BANK[l];return o[K.ri(0,o.length-1)];});st=LET.map(()=>0);cur=0;input='';time=150;state='play';msg='';}
function nextOpen(){for(let k=1;k<=LET.length;k++){const i=(cur+k)%LET.length;if(st[i]===0||st[i]===3){cur=i;return true;}}return false;}
function finish(){state='over';const ok=st.filter(s=>s===1).length,ko=st.filter(s=>s===2).length;const b=K.best('rosco',ok);K.sfx(ok>=20?'win':'lose');setTimeout(()=>K.menu({big:'⭕',title:ok===LET.length?'¡ROSCO COMPLETO!':'Fin del rosco',text:'Aciertos: <b>'+ok+'</b> · Fallos: '+ko+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otro rosco',onPlay:reset}),800);}
function answer(){if(state!=='play')return;const q=Q[cur];if(!input){pasa();return;}if(norm(input)===norm(q[2])){st[cur]=1;msg='¡Correcto!';mcol='#3dff8b';K.sfx('coin');}else{st[cur]=2;msg='Era '+q[2];mcol='#ff6b8b';K.sfx('hit');}input='';if(!nextOpen())finish();}
function pasa(){if(state!=='play')return;st[cur]=3;msg='Pasapalabra';mcol='#ffd23f';K.tone(500,0.1,'triangle',0.1);input='';if(!nextOpen())finish();}
const KB='QWERTYUIOPASDFGHJKLÑZXCVBNM'.split('');
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
window.addEventListener('keydown',e=>{if(!K.playing||state!=='play')return;if(e.key==='Enter'){answer();e.preventDefault();return;}if(e.key==='Backspace'){input=input.slice(0,-1);e.preventDefault();return;}if(e.code==='Space'){pasa();e.preventDefault();return;}const k=e.key.toUpperCase();if(k.length===1&&/[A-ZÑÁÉÍÓÚÜ]/.test(k)&&input.length<14)input+=k;});
function draw(){K.base();B=[];const g=ctx.createRadialGradient(310,300,40,310,300,600);g.addColorStop(0,'#1e40af');g.addColorStop(1,'#0b1240');ctx.fillStyle=g;ctx.fillRect(0,0,620,880);if(!Q)return;
  const cx=310,cy=280,R=225;LET.forEach((l,i)=>{const a=-Math.PI/2+i/LET.length*Math.PI*2,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;const s=st[i];const col=s===1?'#22c55e':s===2?'#ef4444':i===cur&&state==='play'?'#f59e0b':'#3b82f6';
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,i===cur?24+Math.sin(t*6)*2:21,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();K.text(ctx,l,x,y+1,22,'#fff');});
  K.text(ctx,String(Math.ceil(time)),cx,cy-110,56,time<20?'#f87171':'#fff');K.text(ctx,'✔ '+st.filter(s=>s===1).length,cx-50,cy-60,22,'#4ade80');K.text(ctx,'✘ '+st.filter(s=>s===2).length,cx+50,cy-60,22,'#f87171');
  const q=Q[cur];K.text(ctx,q[0].toUpperCase()+' '+LET[cur],cx,cy-18,18,'#fbbf24','center','Nunito,sans-serif');
  ctx.font='19px Nunito,sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';const words=q[1].split(' ');let line='',ly=cy+14;words.forEach(w=>{if(ctx.measureText(line+w).width>300){ctx.fillText(line,cx,ly);line='';ly+=24;}line+=w+' ';});ctx.fillText(line,cx,ly);
  K.text(ctx,msg,cx,cy+R+50,22,mcol);ctx.fillStyle='#fff';K.rr(ctx,60,555,500,56,14);ctx.fill();K.text(ctx,input+(Math.floor(t*2)%2?'|':''),310,583,28,'#1e3a8a');
  KB.forEach((ch,i)=>{const row=i<10?0:i<20?1:2,c=row===0?i:row===1?i-10:i-20,n=row===2?7:10,w=56,x=310-n*w/2+c*w,y=625+row*62;B.push({x,y,w:w-4,h:56,fn:()=>{if(input.length<14)input+=ch;K.sfx('click');}});ctx.fillStyle='rgba(255,255,255,.9)';K.rr(ctx,x,y,w-4,56,10);ctx.fill();K.text(ctx,ch,x+(w-4)/2,y+28,22,'#1e3a8a');});
  const bt=(x,w,l,fn,col)=>{B.push({x,y:625+2*62,w,h:56,fn});ctx.fillStyle=col;K.rr(ctx,x,625+2*62,w,56,10);ctx.fill();K.text(ctx,l,x+w/2,625+2*62+28,18,'#fff');};bt(8,100,'⌫',()=>{input=input.slice(0,-1);},'#64748b');bt(512,100,'OK ✔',answer,'#16a34a');
  B.push({x:160,y:815,w:300,h:56,fn:pasa});ctx.fillStyle='#f59e0b';K.rr(ctx,160,815,300,56,16);ctx.fill();K.text(ctx,'PASAPALABRA',310,843,24,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){time-=dt;if(time<=0){time=0;finish();}}draw();});reset();state='menu';
K.menu({big:'⭕',title:'El Rosco',text:'Para cada letra hay una definición: escribe la palabra que empieza por (o contiene) esa letra. Si no la sabes, pasa y vuelve luego. Tienes 150 segundos para completar el rosco.',onPlay:reset,hint:'Escribe y pulsa Intro · Espacio = pasar'});
window.__g={get state(){return state;},get cur(){return cur;},get answerNow(){return Q&&Q[cur][2];},type:s=>{input=s;},answer,pasa,get st(){return st;}};
})();
