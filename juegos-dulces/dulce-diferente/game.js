// Dulce diferente — juego de la página Juegos Dulces. Código propio.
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

const CF='"Pacifico","Fredoka",cursive',INK='#5a2140',RD='#ef476f',YE='#ffd166',TL='#7bdff2',PK='#ff8fab',BL='#b388eb',WH='#fff8fb',PU='#c77dff',OR='#ffb703',MAIN='#ff5d8f',ACC='#9b5de5';
const SPR=[];for(let i=0;i<26;i++)SPR.push([(i*83.7)%600,(i*157.3)%860,i%4]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffd6e8');g.addColorStop(.55,'#ffe9f3');g.addColorStop(1,'#f7c6dd');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#fff';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(i*86+20,0,60,0,Math.PI);ctx.fill();}ctx.restore();
 ctx.save();ctx.globalAlpha=.5;for(const s of SPR){const y=(s[1]+t*12)%880-10;ctx.fillStyle=['#ff8fab','#ffd166','#7bdff2','#c77dff'][s[2]];ctx.save();ctx.translate(s[0],y);ctx.rotate(t+s[0]);ctx.fillRect(-6,-3,12,6);ctx.restore();}ctx.restore();
 ctx.fillStyle='#f3b6cf';ctx.fillRect(-20,830,640,40);ctx.fillStyle='#fff';for(let x=-10;x<640;x+=40){ctx.beginPath();ctx.arc(x+((t*20)%40),830,14,0,Math.PI);ctx.fill();}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(22,w/3,h/3);ctx.fillStyle='rgba(120,30,70,.18)';rrp(x+3,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,248,251,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#ff5d8f',4);ctx.stroke();tx(s,300,(y||64)+3,30,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fff8fb',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function pillar(x,gy,gap){const cane=(y0,y1)=>{ctx.save();ctx.beginPath();ctx.rect(x,y0,90,y1-y0);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(x,y0,90,y1-y0);ctx.fillStyle='#ef476f';for(let y=y0-90;y<y1+90;y+=44){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+90,y-50);ctx.lineTo(x+90,y-28);ctx.lineTo(x,y+22);ctx.fill();}ctx.restore();sty('#b5174a',4);ctx.strokeRect(x,y0,90,y1-y0);};
 cane(40,gy);cane(gy+gap,860);cir(x+45,gy,50,'#b5174a','#ff8fab',4);cir(x+45,gy+gap,50,'#b5174a','#ff8fab',4);}
const SLUG="dulce-diferente",NAME="Dulce diferente",EMO="🔍",UNIT="aciertos",TIP="Mira fila a fila.",INTRO="Hay seis dulces y uno es distinto. Encuéntralo antes de que se acabe el tiempo.",HINT="Toca el dulce distinto";
const QS=[["odd", ["🍩", "🍩", "🍩", "🍩", "🍩", "🍪"], "🍪"], ["odd", ["🍬", "🍬", "🍬", "🍬", "🍬", "🍭"], "🍭"], ["odd", ["🧁", "🧁", "🧁", "🧁", "🧁", "🍰"], "🍰"], ["odd", ["🍫", "🍫", "🍫", "🍫", "🍫", "🍬"], "🍬"], ["odd", ["🍦", "🍦", "🍦", "🍦", "🍦", "🍧"], "🍧"], ["odd", ["🍪", "🍪", "🍪", "🍪", "🍪", "🍩"], "🍩"], ["odd", ["🍰", "🍰", "🍰", "🍰", "🍰", "🧁"], "🧁"], ["odd", ["🍭", "🍭", "🍭", "🍭", "🍭", "🍬"], "🍬"]];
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
 tx('❤'.repeat(Math.max(0,lives)),300,120,32,WH);hud("🔍"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
