// Reloj de Arena — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="reloj-de-arena",NAME="Reloj de Arena",EMO="⏳",UNIT="puntos",TIP="Cuenta mentalmente al ritmo de los segundos. El reloj se esconde a los 2 segundos: ¡tienes que sentir el tiempo! 5 rondas.",INTRO="Toca cuando creas que han pasado exactamente 5 segundos. El cronómetro solo se ve al principio; después tendrás que calcularlo de cabeza. Cuanto más cerca, más puntos.",HINT="Toca a los 5 segundos";
let el,rn,res,wait;
function init(){el=0;rn=1;res=null;wait=0;}
function tap(){if(!live())return;if(wait>0)return;const err=Math.abs(el-5);const pts=Math.max(0,Math.round(100-err*100));score+=pts;res=el.toFixed(2).replace('.',',')+' s → +'+pts;K.sfx(pts>90?'win':pts>50?'coin':'click');wait=1.6;}
onTap(tap);K.on('Space',tap);
function update(dt){if(wait>0){wait-=dt;if(wait<=0){rn++;if(rn>5){over();return;}el=0;res=null;}return;}el+=dt;if(el>9){res='¡Te pasaste! +0';wait=1.6;K.sfx('hit');}}
function draw(){bd();if(el==null)return;sty(YE,5);ctx.beginPath();ctx.moveTo(200,200);ctx.lineTo(400,200);ctx.lineTo(310,420);ctx.lineTo(400,640);ctx.lineTo(200,640);ctx.lineTo(290,420);ctx.closePath();ctx.stroke();const k=Math.min(1,el/5);ctx.fillStyle='rgba(255,230,128,.55)';ctx.beginPath();ctx.moveTo(200+100*k*.9,200+200*k);ctx.lineTo(400-100*k*.9,200+200*k);ctx.lineTo(300,410);ctx.fill();ctx.beginPath();ctx.moveTo(300,640-210*k);ctx.lineTo(200+90*(1-k),640);ctx.lineTo(400-90*(1-k),640);ctx.fill();
 tx(res||(el<2?el.toFixed(1).replace('.',',')+' s':'¿…?'),300,740,48,res?GR:WH);tx('Ronda '+Math.min(rn,5)+' de 5',300,130,28,WH);hud('⏳ '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
