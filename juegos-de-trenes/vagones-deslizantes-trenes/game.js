// Vagones deslizantes — juego de la página Juegos de Trenes. Código propio.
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

const CF='"Righteous","Rubik",sans-serif',INK='#183b32',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffaf0',PU='#7b2cbf',OR='#f08a24',MAIN='#28664f',ACC='#f4c95d';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(14,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,14);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function pine31(x,y,s,c){ctx.fillStyle='#654c38';ctx.fillRect(x-7*s,y-25*s,14*s,30*s);for(let i=0;i<3;i++)poly([[x,y-(150-i*35)*s],[x-(35+i*15)*s,y-(75-i*28)*s],[x+(35+i*15)*s,y-(75-i*28)*s]],c);}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#8fc9c2');g.addColorStop(.65,'#e5efd2');g.addColorStop(1,'#7ca66b');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(455,245,70,null,'#fff4c2');
 for(let i=0;i<4;i++){const x=((i*190+t*8)%800)-100,y=170+(i%2)*90;ell(x,y,65,20,'rgba(255,255,255,.65)');ell(x+30,y-12,40,25,'rgba(255,255,255,.65)');}
 poly([[-30,550],[100,300],[220,460],[360,260],[500,450],[630,320],[650,860],[-30,860]],'#689e91');
 poly([[100,300],[65,355],[105,343],[130,350]],'#f4f6e8');poly([[360,260],[320,317],[360,300],[397,315]],'#f4f6e8');
 poly([[-20,620],[130,470],[280,590],[440,450],[620,610],[620,860],[-20,860]],'#4d896c');
 for(let i=0;i<9;i++)pine31(i*80-10,690+(i%3)*18,.65+(i%3)*.18,i%2?'#306e55':'#285f4d');
 ctx.fillStyle='#386f4c';ctx.fillRect(0,700,600,160);
 for(let i=0;i<13;i++){const x=((i*60-t*90)%780+780)%780-60;ln(x,765,x-15,790,'#6b4c35',10);}
 ln(0,760,600,760,'#d9d2b5',6);ln(0,785,600,785,'#d9d2b5',6);
 ctx.save();ctx.translate(((t*65)%1000)-250,710);
 for(let i=0;i<3;i++){rct(i*112,0,102,55,i===2?'#c65c3d':'#e2b451',INK,3,6);for(let w=0;w<2;w++)rct(i*112+12+w*43,10,30,25,'#fffaf0',INK,2,3);cir(i*112+22,60,12,INK,INK);cir(i*112+80,60,12,INK,INK);}
 rct(300,-27,20,28,INK);for(let i=0;i<4;i++)cir(310-i*24,-40-i*18,12+i*5,null,'rgba(255,255,255,.65)');ctx.restore();
 ctx.fillStyle='#285b43';ctx.fillRect(0,800,600,60);}
function pillar(x,gy,gap){for(const top of [true,false]){const y=top?-10:gy+gap,h=top?gy+10:880-gy-gap;rct(x,y,90,h,'#a45e3e',INK,4,3);
 for(let yy=y+15;yy<y+h-10;yy+=45)ln(x,yy,x+90,yy,'#f4c95d',5);}
 rct(x-6,gy-24,102,24,'#28664f',INK,4,4);rct(x,gy+gap,90,24,'#28664f',INK,4,4);}
const SLUG="vagones-deslizantes-trenes",NAME="Vagones deslizantes",EMO="🚃",UNIT="niveles",TIP="A veces hay que rebotar contra una pared para cambiar de dirección.",INTRO="Desliza la locomotora por las vías, recoge billetes y llega a la estación.",HINT="Desliza, toca una casilla o usa las flechas";
const P29={"hero": "🚂", "gem": "🎫", "goal": "🚉", "board": "#e5efd2", "hud": "🚃"};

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
