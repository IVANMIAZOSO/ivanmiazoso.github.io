// Tesoro Mayor o Menor — juego de la página Juegos del Océano Profundo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
function sty(c,w){ctx.strokeStyle=c||INK;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
function cir(x,y,r,col,fill,w){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function ell(x,y,rx,ry,fill,col,w,rot){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function poly(pts,fill,col,w){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function rrp(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function rct(x,y,w,h,fill,col,lw,r){rrp(x,y,w,h,r==null?10:r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,lw||3);ctx.stroke();}}
function star(x,y,r,fill,col,n,rot){n=n||5;ctx.beginPath();for(let i=0;i<n*2;i++){const a=(rot||-.5*Math.PI)+i*Math.PI/n,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,3);ctx.stroke();}}
function emo(s,x,y,size){ctx.font=size+'px "Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||INK,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null,down=false,rel=null;
cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);down=true;});
cv.addEventListener('pointermove',e=>{if(down||e.pointerType==='mouse')ptr=K.pos(e);});
addEventListener('pointerup',e=>{if(down&&rel)rel(ptr);down=false;});
function onUp(fn){rel=fn;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function shuf(a){for(let i=a.length-1;i>0;i--){const j=K.ri(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}

const CF='"Fredoka",Nunito,sans-serif',INK='#08324a',RD='#ef476f',YE='#ffd166',TL='#06d6a0',PK='#ff9ebb',BL='#118ab2',WH='#f4fdff',PU='#8338ec',OR='#ff9f1c',AQ='#7fe3f0',SB='#f2d9a6';
const BB=[];for(let i=0;i<34;i++)BB.push([(i*97.3)%600,(i*211.7)%860,3+(i%5)*2,(i%3)*.4+.4]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#8fe6f5');g.addColorStop(.5,'#2aa7d6');g.addColorStop(1,'#07507e');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.12;ctx.fillStyle='#fff';for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(40+i*130,-20);ctx.lineTo(90+i*130,-20);ctx.lineTo(200+i*130+Math.sin(t*.3+i)*30,880);ctx.lineTo(120+i*130+Math.sin(t*.3+i)*30,880);ctx.fill();}ctx.restore();
 ctx.fillStyle='#f0d9a3';ctx.beginPath();ctx.moveTo(-20,790);for(let x=-20;x<=640;x+=40)ctx.lineTo(x,790+Math.sin(x*.02+t*.5)*6);ctx.lineTo(640,900);ctx.lineTo(-20,900);ctx.fill();
 for(const b of BB){const y=((b[1]-t*40*b[3])%900+900)%900-20,x=b[0]+Math.sin(t+b[1])*10;ctx.globalAlpha=.55;cir(x,y,b[2],'#ffffff','rgba(255,255,255,.15)',2);ctx.globalAlpha=1;}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(4,30,50,.25)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||BL,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(244,253,255,.92)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#0b6f9c',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#f4fdff',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function fish(x,y,s,col,dir){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale((dir||1)*s,s);ell(0,0,30,18,col||OR);poly([[-26,0],[-46,-16],[-46,16]],col||OR);cir(14,-5,4,null,'#fff');cir(15,-5,2,null,INK);ctx.restore();}
const SLUG="tesoro-mayor-menor",NAME="Tesoro Mayor o Menor",EMO="💰",UNIT="rachas",TIP="Si el número es muy alto o muy bajo, es fácil decidir; en el centro, arriésgate menos... pero tienes que elegir.",INTRO="Aparece un número de monedas del tesoro. Adivina si el siguiente cofre tendrá más o menos monedas. Cada acierto suma a tu racha; tres fallos y se acaba.",HINT="Toca Más o Menos · ↑ ↓";
let cur,nx,lv,msg,show;
function init(){cur=K.ri(1,20);nx=null;lv=3;msg='';show=0;}
function guess(g){if(!live()||show)return;do{nx=K.ri(1,20);}while(nx===cur);const ok=g?(nx>cur):(nx<cur);show=1;
 if(ok){score++;msg='¡Bien!';K.sfx('coin');}else{lv--;msg='¡Fallaste!';K.sfx('hit');}
 setTimeout(()=>{if(!live())return;cur=nx;show=0;msg='';if(lv<=0)over();},800);}
onTap(p=>{const i=hitBtn(p,2,700,100);if(i===0)guess(0);if(i===1)guess(1);});K.on('ArrowDown',()=>guess(0));K.on('ArrowUp',()=>guess(1));
function update(dt){}
function chest(x,n,col){box(x-90,330,180,150,YE,'#a86f3c',5);rct(x-90,380,180,18,YE,null,0,0);tx(String(n),x,440,70,col||WH);}
function draw(){bd();chest(170,cur);if(show)chest(430,nx,YE);else{box(340,330,180,150,YE,'#7a4a24',5);tx('?',430,440,80,YE);}
 tx(msg||'¿El siguiente cofre tiene más o menos monedas?',300,250,28,WH);
 btns(['⬇ Menos','⬆ Más'],700,100);hud('💰 '+score+'   '+'❤'.repeat(Math.max(0,lv)));}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
