// Anagramas — ordena las letras para formar la palabra antes de que acabe el tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,820);
const WORDS=['GATO','PERRO','CASA','MESA','LIBRO','FLOR','QUESO','NUBE','PLAYA','RATON','TIGRE','LIMON','HUEVO','SILLA','PIANO','CIELO','FUEGO','LLAVE','BARCO','TREN','MUNDO','JARDIN','CAMINO','PLANETA','COMETA','PALOMA','ESCUELA','VENTANA','PIZARRA','TOMATE','NARANJA','CEREZA','GALLETA','CUADERNO','ESTRELLA','MARTILLO','DINOSAURIO','ZAPATO','CAMISA','HELADO','CHOCOLATE','MONTAÑA','RELAMPAGO','PAJARO','TORTUGA','CABALLO','PANTERA','BALLENA','ABUELA','DOMINGO','VERANO','INVIERNO','OTOÑO','LUNES','AMIGO','SONRISA','VIAJE','MALETA','MAPA','BRUJULA','ROBOT','COHETE','PIRATA','TESORO','CASTILLO','DRAGON','PRINCESA','GIGANTE','MAGIA','VARITA'];
let word,tiles,ans,time,score,state='menu',t=0,B=[],flash=0,lvl,skips;
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickWord(){const pool=WORDS.filter(w=>w.length<=4+Math.floor(lvl/2)&&w.length>=Math.min(4+Math.floor(lvl/3),8));const pl=pool.length?pool:WORDS;word=pl[K.ri(0,pl.length-1)];let s;do{s=shuffle(word.split(''));}while(s.join('')===word&&word.length>1);tiles=s.map((c,i)=>({c,i,used:false}));ans=[];}
function reset(){score=0;time=60;lvl=0;skips=3;state='play';pickWord();}
function tap(i){const tl=tiles[i];if(!tl||tl.used||state!=='play')return;tl.used=true;ans.push(i);K.tone(400+ans.length*60,0.05,'triangle',0.12);if(ans.length===word.length)check();}
function undo(){if(!ans.length)return;tiles[ans.pop()].used=false;K.tone(300,0.04,'sine',0.1);}
function check(){const g=ans.map(i=>tiles[i].c).join('');if(g===word){score+=word.length*10;time+=Math.min(8,word.length);lvl++;K.sfx('coin');K.burst(300,330,30,['#ffd23f','#ff4d6d','#3dd2ff'],240,0.7,6);flash=0.4;pickWord();}else{K.tone(150,0.2,'sawtooth',0.1);K.shake(8);setTimeout(()=>{ans.forEach(i=>tiles[i].used=false);ans=[];},300);}}
function skip(){if(skips<=0||state!=='play')return;skips--;K.tone(250,0.1,'square',0.08);pickWord();}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
window.addEventListener('keydown',e=>{if(!K.playing||state!=='play')return;if(e.key==='Backspace'){undo();e.preventDefault();return;}const k=e.key.toUpperCase();const i=tiles.findIndex(x=>!x.used&&x.c===k);if(i>=0)tap(i);});
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,820);g.addColorStop(0,'#fde68a');g.addColorStop(1,'#f59e0b');ctx.fillStyle=g;ctx.fillRect(0,0,600,820);
  ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<20;i++){ctx.font='40px "Lilita One"';ctx.fillText('ABCDEFG'[i%7],(i*83+t*12)%650-30,(i*131+40)%820);}if(!word)return;K.applyShake(ctx,0.016);
  K.text(ctx,score+' pts',30,40,32,'#7c2d12','left');K.text(ctx,'⏱ '+Math.ceil(time),570,40,32,time<10?'#dc2626':'#7c2d12','right');ctx.fillStyle='rgba(124,45,18,.2)';ctx.fillRect(30,75,540,10);ctx.fillStyle=time<10?'#dc2626':'#16a34a';ctx.fillRect(30,75,540*Math.min(1,time/60),10);
  K.text(ctx,'Ordena las letras',300,130,24,'#7c2d12');const n=word.length,w=Math.min(64,540/n);
  for(let k=0;k<n;k++){const x=300-n*w/2+k*w;ctx.fillStyle=flash>0?'#86efac':'rgba(255,255,255,.6)';K.rr(ctx,x+3,190,w-6,w+10,12);ctx.fill();if(ans[k]!=null)K.text(ctx,tiles[ans[k]].c,x+w/2,190+(w+10)/2,w*0.6,'#7c2d12');}
  tiles.forEach((tl,i)=>{const cols=Math.min(n,6),r=Math.floor(i/cols),c=i%cols,cnt=Math.min(cols,n-r*cols),x=300-cnt*86/2+c*86+4,y=380+r*100+Math.sin(t*3+i)*3;if(tl.used)return;B.push({x,y,w:78,h:84,fn:()=>tap(i)});ctx.fillStyle='#fff';ctx.shadowColor='rgba(124,45,18,.4)';ctx.shadowBlur=0;ctx.shadowOffsetY=6;K.rr(ctx,x,y,78,84,16);ctx.fill();ctx.shadowOffsetY=0;K.text(ctx,tl.c,x+39,y+42,44,'#ea580c');});
  const btn=(x,l,fn,col)=>{B.push({x,y:690,w:170,h:70,fn});ctx.fillStyle=col;K.rr(ctx,x,690,170,70,20);ctx.fill();K.text(ctx,l,x+85,725,22,'#fff');};btn(30,'⌫ Borrar',undo,'#b45309');btn(215,'🔀 Mezclar',()=>{tiles=shuffle(tiles.filter(x=>!x.used)).concat(tiles.filter(x=>x.used));const m=new Map();tiles.forEach((x,i)=>m.set(x,i));ans=ans.map(i=>i);ans=[];tiles.forEach(x=>x.used=false);},'#2563eb');btn(400,'⏭ Saltar ('+skips+')',skip,skips?'#dc2626':'#999');
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;flash=Math.max(0,flash-dt);if(state==='play'&&K.playing){time-=dt;if(time<=0){time=0;state='over';K.sfx('lose');const b=K.best('anag',score);K.menu({big:'🔤',title:'¡Tiempo!',text:'La última era <b>'+word+'</b><br>Puntos: '+score+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset});}}K.stepParts(dt,200);draw();});
reset();state='menu';K.menu({big:'🔤',title:'Anagramas',text:'Forma la palabra correcta con las letras desordenadas. Cada acierto suma puntos y segundos extra; las palabras se van alargando. Tienes 3 saltos.',onPlay:reset,hint:'Toca las letras en orden o escríbelas · Retroceso borra'});
window.__g={get state(){return state;},get word(){return word;},get score(){return score;},tap,get tiles(){return tiles;}};
})();
