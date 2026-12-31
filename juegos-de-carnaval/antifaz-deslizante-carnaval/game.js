// Antifaz deslizante — juego de la página Juegos de Carnaval. Código propio.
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
const SLUG="antifaz-deslizante-carnaval",NAME="Antifaz deslizante",EMO="🎭",UNIT="niveles",TIP="A veces hay que rebotar contra una pared para cambiar de dirección.",INTRO="Desliza el antifaz por el salón, recoge las plumas y llega a la carpa del Carnaval.",HINT="Desliza, toca una casilla o usa las flechas";
const P29={"hero": "🎭", "gem": "🪶", "goal": "🎪", "board": "#fff0cb", "hud": "🎭"};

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

const N31=6,S31=86,X31=42,Y31=240;
let walls31,pos31,goal31,gems31,disp31,moves31,plan31,limit31;
const DIRS31=[[0,-1],[1,0],[0,1],[-1,0]];
function slide31(p,d,g){let [x,y]=[p%6,Math.floor(p/6)],mask=g;const [dx,dy]=DIRS31[d];
 while(true){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=6||ny>=6||walls31[ny*6+nx])break;x=nx;y=ny;
  const i=y*6+x;gems31.forEach((q,k)=>{if(q===i)mask|=1<<k;});
  if(i===goal31&&mask===(1<<gems31.length)-1)return {p:i,g:mask,win:true};}
 return {p:y*6+x,g:mask,win:false};}
function solve31(p,g){const q=[{p,g,path:[]}],seen=new Set([p*4+g]);
 for(let h=0;h<q.length;h++){const a=q[h];for(let d=0;d<4;d++){const b=slide31(a.p,d,a.g);if(b.p===a.p&&b.g===a.g)continue;const key=b.p*4+b.g;
 if(b.win)return a.path.concat(d);if(!seen.has(key)){seen.add(key);q.push({p:b.p,g:b.g,path:a.path.concat(d)});}}}
 return null;}
function nr31(){for(let tries=0;tries<500;tries++){
 walls31=Array.from({length:36},()=>Math.random()<.2);const free=shuf(Array.from({length:36},(_,i)=>i).filter(i=>!walls31[i]));
 pos31=free[0];goal31=free[1];gems31=score>=2?[free[2],free[3]]:[free[2]];
 plan31=solve31(pos31,0);
 if(plan31&&plan31.length>=Math.min(5,3+score)&&plan31.length<=9)break;
 if(tries===499){walls31=Array(36).fill(false);pos31=30;goal31=5;gems31=[0];plan31=solve31(pos31,0);}
 }
 cur31=0;disp31={x:X31+(pos31%6+.5)*S31,y:Y31+(Math.floor(pos31/6)+.5)*S31};moves31=0;limit31=plan31.length+5;
 history31=[];}
let cur31,history31,start31=null,initPos31;
function init(){lives=3;dtm=0;nr31();}
function move31(d){if(state!=='play')return;const b=slide31(pos31,d,cur31);if(b.p===pos31&&b.g===cur31)return;
 pos31=b.p;cur31=b.g;moves31++;K.sfx('click');
 if(b.win){win29(1,X31+(pos31%6+.5)*S31,Y31+(Math.floor(pos31/6)+.5)*S31);nr31();return;}
 if(moves31>=limit31){lose29();if(state==='play')nr31();}}
onTap(p=>{start31={x:p.x,y:p.y};const i=hitBtn(p,4,680,78);if(i>=0){move31([3,0,2,1][i]);start31=null;}});
onUp(p=>{if(!start31||!live()||!p){start31=null;return;}const dx=p.x-start31.x,dy=p.y-start31.y;start31=null;
 if(Math.max(Math.abs(dx),Math.abs(dy))>25){move31(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));return;}
 const i=cell30(p,X31,Y31,6,S31);if(i>=0){const a=i%6-pos31%6,b=Math.floor(i/6)-Math.floor(pos31/6);
 if(a&&b)return;if(a)move31(a>0?1:3);else if(b)move31(b>0?2:0);}});
keys30((dx,dy)=>move31(dy<0?0:dx>0?1:dy>0?2:3));
function update(dt){const x=X31+(pos31%6+.5)*S31,y=Y31+(Math.floor(pos31/6)+.5)*S31;disp31.x+=(x-disp31.x)*Math.min(1,dt*14);disp31.y+=(y-disp31.y)*Math.min(1,dt*14);
 if(K.demo){dtm+=dt;if(dtm>.8){dtm=0;const s=solve31(pos31,cur31);if(s&&s.length)move31(s[0]);}}}
function draw(){bd();panel30('Recoge las piezas antes de llegar · '+(limit31-moves31)+' mov.');
 rct(32,230,536,536,P29.board,MAIN,4,16);
 for(let i=0;i<36;i++){const x=X31+(i%6)*S31,y=Y31+Math.floor(i/6)*S31;
 if(walls31[i]){rct(x+3,y+3,S31-6,S31-6,MAIN,INK,3,10);ln(x+18,y+30,x+S31-18,y+30,ACC,4);ln(x+18,y+55,x+S31-18,y+55,ACC,4);}
 else rct(x+3,y+3,S31-6,S31-6,(i+Math.floor(i/6))%2?P29.board:WH,null,0,10);}
 emo(P29.goal,X31+(goal31%6+.5)*S31,Y31+(Math.floor(goal31/6)+.5)*S31,58);
 gems31.forEach((q,k)=>{if(!(cur31&(1<<k))){const x=X31+(q%6+.5)*S31,y=Y31+(Math.floor(q/6)+.5)*S31;cir(x,y,29,MAIN,ACC,3);emo(P29.gem,x,y,37);}});
 cir(disp31.x,disp31.y,31,INK,WH,3);emo(P29.hero,disp31.x,disp31.y,47);
 B30(['←','↑','↓','→'],680,78);foot29('Desliza hasta chocar con un obstáculo');hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
