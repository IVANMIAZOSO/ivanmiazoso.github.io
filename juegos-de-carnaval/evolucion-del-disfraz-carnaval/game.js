// Evolución del disfraz — juego de la página Juegos de Carnaval. Código propio.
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

const CF='"Shrikhand","Baloo 2",sans-serif',INK='#27204d',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff8e8',PU='#7b2cbf',OR='#f08a24',MAIN='#c74316',ACC='#ffcf33';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(20,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,20);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function mask31(x,y,s,c,r){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);
 for(let i=-1;i<=1;i++){ell(i*25,-65,15,48,['#ffcf33','#27b7a6','#f05b8d'][i+1],INK,3,i*.45);}
 ctx.beginPath();ctx.moveTo(-95,-15);ctx.bezierCurveTo(-90,-65,-30,-50,0,-25);ctx.bezierCurveTo(30,-50,90,-65,95,-15);ctx.bezierCurveTo(95,55,40,55,0,20);ctx.bezierCurveTo(-40,55,-95,55,-95,-15);ctx.closePath();ctx.fillStyle=c;ctx.fill();sty(INK,5);ctx.stroke();
 ell(-45,-8,25,15,WH,INK,3,-.12);ell(45,-8,25,15,WH,INK,3,.12);cir(-42,-8,7,null,INK);cir(42,-8,7,null,INK);
 for(let i=0;i<5;i++)cir(-70+i*35,25-Math.abs(i-2)*3,3,null,WH);ctx.restore();}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#087e80');g.addColorStop(1,'#15566c');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.16;for(let i=0;i<18;i++){const a=i*Math.PI/9+t*.03;poly([[300,450],[300+Math.cos(a)*800,450+Math.sin(a)*800],[300+Math.cos(a+.17)*800,450+Math.sin(a+.17)*800]],'#fff8e8');}ctx.restore();
 const cols=['#ffcf33','#ff7b45','#f36b9a','#fff8e8'];
 for(let i=0;i<10;i++){const x=i*65-10,y=145+Math.sin(i/9*Math.PI)*25;poly([[x,y],[x+60,y+3],[x+30,y+43]],cols[i%4],INK,2);}
 for(let i=0;i<30;i++){ctx.save();ctx.globalAlpha=.55;ctx.translate((i*113+Math.sin(t+i)*15)%600,(i*79+t*(18+i%4*8))%860);ctx.rotate(t+i);ctx.fillStyle=cols[i%4];ctx.fillRect(-4,-6,8,12);ctx.restore();}
 mask31(70,550,.65,'#f36b9a',-.3+Math.sin(t)*.05);mask31(540,420,.65,'#ff8b45',.3-Math.sin(t)*.05);
 const vc=['#f5b85a','#e97858','#f3d8a2','#e59a73','#d9c18d'];
 for(let i=0;i<6;i++){const x=i*110-15,h=100+(i*43)%90;ctx.fillStyle=vc[i%5];ctx.globalAlpha=.65;ctx.fillRect(x,780-h,100,h+20);
 ctx.fillStyle='#20566a';for(let w=0;w<2;w++)for(let z=0;z<2;z++)ctx.fillRect(x+20+w*40,795-h+z*43,20,27);ctx.globalAlpha=1;}
 ctx.fillStyle='#0c6575';ctx.fillRect(0,780,600,80);for(let i=0;i<12;i++)ln((i*97+t*15)%600,795+(i%4)*17,(i*97+t*15)%600+35,795+(i%4)*17,'#65c4bb',3);}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#f36b9a',INK,4,8);rct(x,gy+gap,90,880-gy-gap,'#f36b9a',INK,4,8);
 for(let y=20;y<860;y+=60)if(y<gy-20||y>gy+gap+20)ln(x+5,y,x+85,y+15,'#ffcf33',10);
 rct(x-6,gy-24,102,24,'#ffcf33',INK,4,6);rct(x,gy+gap,90,24,'#ffcf33',INK,4,6);}
const SLUG="evolucion-del-disfraz-carnaval",NAME="Evolución del disfraz",EMO="🦋",UNIT="puntos",TIP="Guarda objetos iguales en la misma columna para combinarlos.",INTRO="Une decoraciones iguales en una columna para crear el gran disfraz de mariposa.",HINT="Toca una columna · flechas y 1–5";
const P29={"levels": ["🎀", "🪶", "🎭", "👑", "🦋"], "hud": "🦋"};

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

const LV30=P29.levels;
let cols30,next30,timer30,cursor30;
function init(){lives=3;cols30=[[],[],[],[],[]];cur30=0;next30=0;timer30=6;cursor30=2;dtm=0;
 // Una pieza inicial ayuda a empezar
 cols30[2].push(0);cols30[0].push(0);}
function drop30(i){if(state!=='play'||i<0||i>4)return;const c=cols30[i];cursor30=i;
 if(c.length&&c[c.length-1]===cur30){let v=cur30+1;c.pop();while(c.length&&c[c.length-1]===v&&v<LV30.length-1){c.pop();v++;}
   if(v>=LV30.length-1)win29(v*2,90+i*105,680-c.length*80);
   else{c.push(v);win29(v,90+i*105,680-(c.length-1)*80);}}
 else if(c.length>=6){lose29();}
 else{c.push(cur30);K.sfx('click');}
 if(state!=='play')return;
 cur30=next30;next30=Math.random()<Math.min(.45,.1+score*.008)?K.ri(0,Math.min(2,1+Math.floor(score/15))):K.ri(0,1);
 timer30=Math.max(3,6-score*.03);
}
onTap(p=>{if(p.y>=700&&p.y<=775){const i=hitBtn(p,5,700,75);if(i>=0)drop30(i);return;}if(p.y>=300&&p.y<=695){const i=Math.floor((p.x-38)/105);if(i>=0&&i<5)drop30(i);}});
keys30((x,y)=>{if(x)cursor30=clamp(cursor30+x,0,4);else if(y>0)drop30(cursor30);});
for(let i=0;i<5;i++)K.on('Digit'+(i+1),()=>{if(live())drop30(i);});
function update(dt){timer30-=dt;if(K.demo){dtm+=dt;if(dtm>.8){dtm=0;let i=cols30.findIndex(c=>c.length&&c[c.length-1]===cur30);if(i<0)i=cols30.reduce((a,c,j)=>c.length<cols30[a].length?j:a,0);drop30(i);return;}}
 if(timer30<=0){lose29();timer30=4;}}
function draw(){bd();panel30('Junta dos objetos iguales en cada columna');
 box(30,225,540,65,MAIN,WH,3);T30('Actual:',100,258,24,INK);emo(LV30[cur30],175,258,42);T30('Después:',300,258,24,INK);emo(LV30[next30],390,258,42);T30(Math.ceil(Math.max(0,timer30))+' s',510,258,24,INK);
 for(let i=0;i<5;i++){const x=90+i*105;rct(x-47,305,94,382,'rgba(255,255,255,.16)',i===cursor30?ACC:'rgba(255,255,255,.45)',i===cursor30?4:2,14);
 cols30[i].forEach((v,j)=>{const y=650-j*62;cir(x,y,29,MAIN,WH,3);emo(LV30[v],x,y,34);});}
 B30(['1','2','3','4','5'],700,75);
 box(30,790,540,56,MAIN,WH,3);T30('Evolución:',105,818,22,INK,125);
 LV30.forEach((e,i)=>emo(e,200+i*(335/Math.max(1,LV30.length-1)),818,32));
 hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
