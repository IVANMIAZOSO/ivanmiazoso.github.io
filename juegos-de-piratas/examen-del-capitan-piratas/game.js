// Examen del capitán — juego de la página Juegos de Piratas. Código propio.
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

const CF='"Alfa Slab One","Rubik",serif',INK='#172b3a',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff3d6',PU='#7b2cbf',OR='#f08a24',MAIN='#234e70',ACC='#e9b949';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(6,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,6);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#16384e');g.addColorStop(.5,'#d77c4d');g.addColorStop(.62,'#f2c879');g.addColorStop(.63,'#176879');g.addColorStop(1,'#103e50');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(440,320,100,null,'#ffe3a1');for(let i=0;i<20;i++)cir((i*137)%600,20+(i*53)%190,1.5,null,'#fff3d6');
 ctx.fillStyle='#355e59';ell(90,535,170,55,'#315b54');ell(540,535,130,35,'#315b54');
 ln(75,525,100,405,'#294d43',13);for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4;ctx.beginPath();ctx.moveTo(100,405);ctx.quadraticCurveTo(100+Math.cos(a)*60,370,100+Math.cos(a)*95,420+Math.abs(Math.cos(a))*20);sty('#294d43',18);ctx.stroke();}
 for(let i=0;i<35;i++){const x=(i*127+t*(12+i%3*5))%660-30,y=555+(i*47)%300;ln(x,y,x+25+i%4*12,y,'rgba(255,243,214,.28)',3);}
 ctx.save();ctx.translate(455,590+Math.sin(t)*5);poly([[-85,0],[90,0],[55,40],[-55,40]],'#4c3028',INK,3);ln(0,0,0,-190,'#4c3028',9);
 poly([[8,-180],[8,-15],[80,-15]],'#fff3d6',INK,3);poly([[-8,-155],[-8,-15],[-70,-15]],'#e9b949',INK,3);poly([[0,-190],[40,-180],[0,-168]],'#b83f36');ctx.restore();
 ctx.fillStyle='#805334';ctx.fillRect(0,790,600,70);for(let y=790;y<860;y+=35){ln(0,y,600,y,'#4c3028',4);for(let x=(y%2)*50;x<600;x+=150)ln(x,y,x,y+35,'#4c3028',3);}}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#805334',INK,4,4);rct(x,gy+gap,90,880-gy-gap,'#805334',INK,4,4);
 for(let y=35;y<860;y+=90)if(y<gy-30||y>gy+gap+30){ln(x,y,x+90,y,'#d0a15d',8);cir(x+15,y,3,null,INK);cir(x+75,y,3,null,INK);}
 rct(x-6,gy-24,102,24,'#e9b949',INK,4,4);rct(x,gy+gap,90,24,'#e9b949',INK,4,4);}
const SLUG="examen-del-capitan-piratas",NAME="Examen del capitán",EMO="🧑‍✈️",UNIT="aciertos",TIP="Observa con calma antes de responder.",INTRO="Demuestra que sabes navegar y descifrar historias de piratas.",HINT="Toca la respuesta";
const QS=[["text", "Instrumento que indica el norte", "Brújula", ["Brújula", "Tenedor", "Linterna", "Martillo"]], ["text", "Pieza que mantiene fijo el barco", "Ancla", ["Ancla", "Vela", "Remo", "Timón de puerta"]], ["text", "¿Dónde suelen esconder el tesoro?", "Cofre", ["Cofre", "Nube", "Arcoíris", "Cometa"]], ["text", "Ave que acompaña a muchos piratas", "Loro", ["Loro", "Gallina", "Pingüino", "Avestruz"]], ["text", "¿Qué impulsa un barco con el viento?", "Velas", ["Velas", "Anclas", "Monedas", "Llaves"]], ["text", "Tierra rodeada de agua", "Isla", ["Isla", "Montaña", "Desierto", "Valle"]], ["text", "Dibujo para encontrar un tesoro", "Mapa", ["Mapa", "Canción", "Cubierto", "Bandera blanca"]], ["text", "Instrumento para ver barcos lejanos", "Catalejo", ["Catalejo", "Cuchara", "Escoba", "Tambor"]], ["text", "¿Qué rueda se usa para dirigir el barco?", "Timón", ["Timón", "Ancla", "Cofre", "Brújula"]], ["text", "Parte trasera de un barco", "Popa", ["Popa", "Proa", "Quilla exterior", "Mástil"]]];
let q,opts,ans,lives,tm,maxT,order;
function nr(){q=QS[order[score%QS.length]];
 if(q[0]==='odd'){ans=q[2];opts=shuf(q[1].slice());}
 else if(q[0]==='count'){ans=q[2];opts=shuf([ans,ans+1,ans-1,ans+2].filter((v,i,a)=>v>0&&a.indexOf(v)===i)).slice(0,4);if(!opts.includes(ans))opts[0]=ans;opts=shuf(opts);}
 else {ans=q[2];opts=shuf(q[3].slice());}
 maxT=Math.max(4,10-score*.15);tm=maxT;}
function init(){lives=3;order=shuf([...Array(QS.length).keys()]);nr();}
function choose(k){if(String(opts[k])===String(ans)){score++;K.sfx('coin');}else{lives--;K.sfx('hit');if(lives<=0){over();return;}}nr();}
onTap(p=>{const i=hitBtn(p,2,520,110),j=hitBtn(p,2,650,110);let k=-1;if(i>=0)k=i;if(j>=0)k=j+2;if(k<0)return;choose(k);});
let dtm=0;
function update(dt){tm-=dt;if(tm<=0){lives--;K.sfx('hit');if(lives<=0){over();return;}nr();}
 if(K.demo){dtm+=dt;if(dtm>1.2){dtm=0;choose(opts.findIndex(o=>String(o)===String(ans)));}}}
function draw(){bd();box(40,150,520,330,ACC,WH,5);
 if(q[0]==='odd'){q[1].forEach((e,i)=>emo(e,140+(i%3)*160,240+Math.floor(i/3)*140,80));}
 else if(q[0]==='count'){const n=q[2];for(let i=0;i<n;i++)emo(q[1],95+(i%6)*82,225+Math.floor(i/6)*80,62);}
 else if(q[0]==='emo'){emo(q[1],300,280,150);tx(q[4]||'',300,430,30,INK);}
 else {const s=String(q[1]);tx(s,300,310,s.length>18?38:s.length>10?48:64,INK);}
 for(let k=0;k<4;k++){const i=k%2,j=Math.floor(k/2);const w=(560-14)/2,x=20+i*(w+14),y=520+j*130;box(x,y,w,110,[RD,TL,BL,OR][k],'#fffdf6',4);const s=String(opts[k]);tx(s,x+w/2,y+66,s.length>12?26:s.length>8?32:44,INK);}
 rct(100,495,400,12,WH,null,0,6);rct(100,495,400*clamp(tm/maxT,0,1),12,tm<2?RD:YE,null,0,6);
 tx('❤'.repeat(Math.max(0,lives)),300,120,32,WH);hud("🧑‍✈️"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
