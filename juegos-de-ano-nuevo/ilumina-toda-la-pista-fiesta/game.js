// Ilumina toda la pista — juego de la página Juegos de Año Nuevo. Código propio.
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

const CF='"Fredoka","Nunito",sans-serif',INK='#2b1040',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff8ef',PU='#7b2cbf',OR='#f08a24',MAIN='#b3126f',ACC='#ffe14d';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,18);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function burst30(x,y,r,col,ph){const k=(t*.55+ph)%1,rr=r*(.25+.75*Math.sin(Math.min(1,k*1.4)*Math.PI/2));ctx.save();ctx.globalAlpha=Math.max(0,1-k)*.85;
 for(let i=0;i<16;i++){const a=i*Math.PI/8;const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr+k*k*30;ln(x+Math.cos(a)*rr*.65,y+Math.sin(a)*rr*.65+k*k*30,xx,yy,col,4);cir(xx,yy,3,null,col);}ctx.restore();}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#260b4d');g.addColorStop(.55,'#74146f');g.addColorStop(1,'#c22c70');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 burst30(105,245,95,'#ffe14d',0);burst30(490,330,110,'#62f0df',.35);burst30(290,155,75,'#ff9bd2',.7);burst30(430,600,80,'#ffac57',.15);
 const cols=['#ffe14d','#62f0df','#ff8fc8','#fff8ef','#ffac57'];
 for(let i=0;i<42;i++){ctx.save();ctx.translate((i*137+Math.sin(t+i)*18)%600,(i*83+t*(25+i%5*9))%860);ctx.rotate(t*(i%2?1:-1)+i);ctx.fillStyle=cols[i%5];ctx.globalAlpha=.65;ctx.fillRect(-4,-7,8,14);ctx.restore();}
 ctx.fillStyle='#3b0c50';for(let i=0;i<10;i++){const h=80+(i*47)%110;ctx.fillRect(i*64-10,790-h,56,h+80);}
 for(let r=0;r<2;r++)for(let i=0;i<10;i++){ctx.fillStyle=(i+r)%2?'#4d105e':'#ff4f9a';ctx.globalAlpha=(i+r+Math.floor(t*2))%2?.9:.45;ctx.fillRect(i*60,790+r*35,58,33);}ctx.globalAlpha=1;}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#62d9ce','#2b1040',4,8);rct(x,gy+gap,90,880-gy-gap,'#62d9ce','#2b1040',4,8);
 for(let y=30;y<gy-20;y+=58)star(x+45,y,17,'#fff8ef');for(let y=gy+gap+45;y<860;y+=58)star(x+45,y,17,'#fff8ef');
 rct(x-6,gy-24,102,24,'#ffe14d','#2b1040',4,5);rct(x-6,gy+gap,102,24,'#ffe14d','#2b1040',4,5);}
const SLUG="ilumina-toda-la-pista-fiesta",NAME="Ilumina toda la pista",EMO="🟪",UNIT="niveles",TIP="Avanza por casillas vecinas en zigzag para no volver atrás.",INTRO="Baila por la pista y pisa todas las baldosas para iluminarlas antes de que termine el tiempo.",HINT="Toca o desliza · flechas";
const P29={"hero": "🥳", "color": "#ff78ba", "board": "#fff8ef", "hud": "🟪"};

let lives=3, dtm=0;
function pickOne(a){return a[K.ri(0,a.length-1)];}
function win29(n,x,y){score+=n||1;K.sfx('coin');if(x!=null)K.burst(x,y,10,YE,200,.5,7);}
function lose29(){if(state!=='play')return;lives--;K.sfx('hit');K.shake(6,.25);if(lives<=0)over();}
function foot29(s){box(30,775,540,64,MAIN,WH,3);tx(s,300,808,26,INK);}
function hud29(){hud(P29.hud+' '+score);rct(190,100,220,42,MAIN,null,0,20);tx('❤'.repeat(Math.max(0,lives))||'—',300,121,28,'#ffffff');}

function T30(s,x,y,size,col,maxw){s=String(s);size=size||28;ctx.font='700 '+size+'px '+CF;const w=ctx.measureText(s).width;if(maxw&&w>maxw){size=Math.max(14,Math.floor(size*maxw/w));ctx.font='700 '+size+'px '+CF;}ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col||INK;ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';}
function panel30(s,y){box(30,y||155,540,58,MAIN,WH,3);T30(s,300,(y||155)+30,27,INK,510);}
function keys30(fn){const map={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};for(const k in map)K.on(k,()=>{if(live())fn(map[k][0],map[k][1]);});}
function cell30(p,x,y,n,s,rows){const c=Math.floor((p.x-x)/s),r=Math.floor((p.y-y)/s);return c>=0&&c<n&&r>=0&&r<(rows||n)?r*n+c:-1;}
function B30(opts,y,h){h=h||80;const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h,MAIN,WH,3);T30(o,x+w/2,y+h/2+1,29,INK,w-16);});}
let cur30;

let grid30,pp30,tm30,size30;
const PS30=500;
function nr30(){size30=score<2?4:5;grid30=Array(size30*size30).fill(0);pp30=0;grid30[0]=1;tm30=size30===4?20:28;}
function init(){lives=3;dtm=0;nr30();}
function move30(dx,dy){if(state!=='play')return;const r=Math.floor(pp30/size30)+dy,c=pp30%size30+dx;if(r<0||c<0||r>=size30||c>=size30)return;
 pp30=r*size30+c;grid30[pp30]=1;K.sfx('click');
 if(grid30.every(Boolean)){win29(1,50+(c+.5)*PS30/size30,240+(r+.5)*PS30/size30);nr30();}}
function stepTo30(p){const s=PS30/size30,i=cell30(p,50,240,size30,s);if(i<0)return;
 const r=Math.floor(pp30/size30),c=pp30%size30,rr=Math.floor(i/size30),cc=i%size30;
 if(Math.abs(rr-r)+Math.abs(cc-c)===1)move30(cc-c,rr-r);}
onTap(p=>{const b=hitBtn(p,4,765,75);if(b>=0){move30(...[[-1,0],[0,-1],[0,1],[1,0]][b]);return;}stepTo30(p);});
cv.addEventListener('pointermove',e=>{if(live()&&down)stepTo30(K.pos(e));});
keys30(move30);
function update(dt){tm30-=dt;if(tm30<=0){lose29();if(state==='play')nr30();return;}
 if(K.demo){dtm+=dt;if(dtm>.16){dtm=0;
 // Buscar el camino más corto hasta una casilla sin pintar
 const q=[[pp30,[]]],seen=new Set([pp30]);let path=null;
 while(q.length){const [i,pa]=q.shift();if(!grid30[i]){path=pa;break;}const r=Math.floor(i/size30),c=i%size30;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dy,cc=c+dx,j=rr*size30+cc;if(rr>=0&&cc>=0&&rr<size30&&cc<size30&&!seen.has(j)){seen.add(j);q.push([j,pa.concat([[dx,dy]]) ]);}}}
 if(path&&path.length)move30(...path[0]);}}}
function draw(){bd();panel30('Recorre todas las casillas · '+Math.ceil(Math.max(0,tm30))+' s');
 const s=PS30/size30;rct(42,232,516,516,WH,MAIN,4,16);
 grid30.forEach((v,i)=>{const x=50+(i%size30)*s,y=240+Math.floor(i/size30)*s;rct(x+4,y+4,s-8,s-8,v?P29.color:P29.board,null,0,10);
 const adjacent=Math.abs(i%size30-pp30%size30)+Math.abs(Math.floor(i/size30)-Math.floor(pp30/size30))===1;
 if(adjacent)rct(x+4,y+4,s-8,s-8,null,MAIN,3,10);});
 emo(P29.hero,50+(pp30%size30+.5)*s,240+(Math.floor(pp30/size30)+.5)*s,s*.58);
 B30(['←','↑','↓','→'],765,75);hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
