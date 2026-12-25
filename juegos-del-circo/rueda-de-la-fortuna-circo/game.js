// Ruleta de la Carpa — juego de la página Juegos del Circo. Código propio.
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

const CF='"Boogaloo","Baloo 2","Lilita One",sans-serif',INK='#2b1b4a',RD='#e63946',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3a86ff',WH='#fffdf6',PU='#7b2cbf',OR='#ff9f1c';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#3b1d6e');g.addColorStop(1,'#6a3093');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.10;for(let i=0;i<9;i++){ctx.fillStyle=i%2?'#ffd166':'#ffffff';ctx.beginPath();ctx.moveTo(300,300);ctx.arc(300,300,900,-Math.PI/2+i*Math.PI/9,-Math.PI/2+(i+1)*Math.PI/9);ctx.fill();}ctx.restore();
 ctx.fillStyle='#c9a26b';ctx.beginPath();ctx.ellipse(300,800,360,110,0,0,7);ctx.fill();ctx.fillStyle='#b98f58';ctx.beginPath();ctx.ellipse(300,800,300,80,0,0,7);ctx.fill();
 for(let i=0;i<14;i++){const x=20+i*44,y=14+Math.sin(i*.5)*6;ln(x-22,y-8,x+22,y+8,'#ffd166',2);ctx.fillStyle=[RD,YE,TL,PK][i%4];ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x+9,y);ctx.lineTo(x,y+18);ctx.fill();}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(16,w/3,h/3);ctx.fillStyle='rgba(20,8,40,.25)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||RD,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,253,246,.92)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty(YE,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fffdf6',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function clown(x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);cir(0,0,34,'#5a3a1a','#ffe3c4',3);cir(-30,-12,12,null,PK);cir(30,-12,12,null,PK);cir(-12,-6,4,null,INK);cir(12,-6,4,null,INK);cir(0,4,8,null,RD);sty(RD,4);ctx.beginPath();ctx.arc(0,10,16,.2*Math.PI,.8*Math.PI);ctx.stroke();ctx.fillStyle=BL;ctx.beginPath();ctx.moveTo(-34,-22);ctx.quadraticCurveTo(0,-70,34,-22);ctx.fill();cir(0,-50,8,null,YE);ctx.restore();}
const SLUG="rueda-de-la-fortuna-circo",NAME="Ruleta de la Carpa",EMO="🎡",UNIT="puntos",TIP="Pulsa cuando la aguja esté a punto de entrar en el sector dorado; va más rápida cada ronda.",INTRO="La ruleta de la carpa gira sin parar. Detén la aguja en el sector dorado para ganar puntos. Si paras en el sector rojo, pierdes una vida.",HINT="Toca o Espacio para parar";
let ang,v,lv,res,rt,target;
function init(){ang=0;v=2.4;lv=3;res='';rt=0;target=0;}
function stop(){if(!live()||rt>0)return;const d0=Math.abs(((ang-target)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);
 if(d0<.28){score+=3;res='¡Dorado! +3';K.sfx('win');}else if(d0<.7){score+=1;res='Cerca +1';K.sfx('coin');}else{lv--;res='¡Fallo!';K.sfx('hit');}
 rt=1;v=Math.min(6,v+.25);target=K.rnd(0,Math.PI*2);}
onTap(stop);K.on('Space',stop);
function update(dt){if(rt>0){rt-=dt;if(rt<=0&&lv<=0)over();return;}ang+=v*dt;}
function draw(){bd();const cx=300,cy=450,R=220;
 for(let i=0;i<12;i++){ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,i*Math.PI/6,i*Math.PI/6+Math.PI/6);ctx.fillStyle=[RD,WH,TL,WH][i%4];ctx.fill();sty(INK,2);ctx.stroke();}
 ctx.save();ctx.translate(cx,cy);ctx.rotate(target);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-Math.PI/2-.28,-Math.PI/2+.28);ctx.closePath();ctx.fillStyle=YE;ctx.fill();sty(INK,3);ctx.stroke();ctx.restore();
 cir(cx,cy,30,INK,PU,4);for(let i=0;i<16;i++){const a=i*Math.PI/8+t;cir(cx+Math.cos(a)*(R+22),cy+Math.sin(a)*(R+22),7,null,Math.floor(t*4+i)%2?YE:WH);}
 ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);ln(0,0,0,-R+10,INK,8);poly([[-12,-R+30],[12,-R+30],[0,-R-6]],INK);ctx.restore();
 if(res)tx(res,300,760,36,YE);hud('🎡 '+score+'   '+'❤'.repeat(Math.max(0,lv)));}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
