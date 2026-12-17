// Memoria de Pizarra — juego de la página Juegos de Pizarra. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Cabin Sketch",Kalam,"Lilita One",sans-serif',WH='#f4f1e8',YE='#ffe680',PK='#ffadc8',BL='#9ad8ff',GR='#b8f0a0',OR='#ffc078';
function bd(){ctx.fillStyle='#22352b';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse((i*173)%600,(i*271)%860,140,50,i,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<120;i++)ctx.fillRect((i*97)%600,(i*61)%860,2,1);}
function sty(c,w){ctx.strokeStyle=c||WH;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(a+1.5,b-1);ctx.lineTo(c+1,d+1.5);ctx.stroke();ctx.globalAlpha=1;}
function cir(x,y,r,col,fill,w){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x+1.5,y-1,r,.2,6.5);ctx.stroke();ctx.globalAlpha=1;}
function box(x,y,w,h,col,fill,lw){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.5;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}sty(col,lw);ctx.globalAlpha=.9;ctx.strokeRect(x,y,w,h);ctx.globalAlpha=.35;ctx.strokeRect(x+1.5,y-1,w,h);ctx.globalAlpha=1;}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||WH,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){tx(s,300,y||54,32,YE);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[YE,PK,BL,GR][i%4],'rgba(255,255,255,.06)',4);tx(o,x+w/2,y+(h||90)/2+12,34,WH);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="memoria-de-pizarra",NAME="Memoria de Pizarra",EMO="🧠",UNIT="rondas",TIP="Repite la secuencia de símbolos en el mismo orden. Cada ronda añade un símbolo más.",INTRO="La pizarra dibuja una secuencia de símbolos que se iluminan con su propio sonido. Cuando termine, tócalos en el mismo orden. ¡Un error y se acaba!",HINT="Mira y repite";
const SY=['△','○','□','☆'],CL=[YE,PK,BL,GR],FQ=[330,392,494,587];let seq,pos,ph,tm,lit;
function init(){seq=[K.ri(0,3)];pos=0;ph='show';tm=.8;lit=-1;}
function act(i){if(!live()||ph!=='in')return;lit=i;setTimeout(()=>lit=-1,200);K.tone(FQ[i],.2,'triangle',.2);if(i!==seq[pos]){K.sfx('hit');ph='x';setTimeout(over,600);return;}pos++;if(pos===seq.length){score++;seq.push(K.ri(0,3));pos=0;ph='show';tm=1;}}
onTap(p=>{const c=p.x<300?0:1,r=p.y<500?0:1;if(p.y<240||p.y>760)return;act(r*2+c);});['Digit1','Digit2','Digit3','Digit4'].forEach((k,i)=>K.on(k,()=>act(i)));
function update(dt){if(ph!=='show')return;tm-=dt;if(tm<=0){if(pos>=seq.length){ph='in';pos=0;lit=-1;return;}const i=seq[pos];lit=i;K.tone(FQ[i],.3,'triangle',.2);setTimeout(()=>{if(ph==='show')lit=-1;},Math.max(220,420-score*15));pos++;tm=Math.max(.35,.65-score*.02);}}
function draw(){bd();if(!seq)return;for(let i=0;i<4;i++){const x=40+(i%2)*270,y=250+Math.floor(i/2)*260;box(x,y,250,240,CL[i],lit===i?'rgba(255,255,255,.45)':'rgba(255,255,255,.05)',6);tx(SY[i],x+125,y+150,120,lit===i?'#22352b':CL[i]);}tx(ph==='show'?'Mira…':ph==='in'?'¡Tu turno!':'',300,200,32,WH);hud('🧠 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
