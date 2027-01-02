// Tendedero de camisetas giratorias — juego de la página Juegos de Fútbol. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,CANVAS_H=860;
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

const CF='"Teko",sans-serif',INK='#10243b',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffdf5',PU='#7b2cbf',OR='#f08a24',MAIN='#174c43',ACC='#d9ff42';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(12,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,12);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

const PAPER='#fffdf2',TILE1='#fffdf2',TILE2='#eaf0df';
function bd(){ctx.fillStyle='#0c1930';ctx.fillRect(-20,-20,640,900);
for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#11314a':'#10283e';ctx.fillRect(0,180+i*58,600,29);}
poly([[0,0],[120,0],[360,860],[100,860]],'rgba(217,255,66,.055)');
poly([[480,0],[600,0],[510,860],[270,860]],'rgba(255,255,255,.05)');
for(let i=0;i<40;i++){cir((i*83)%600,185+(i*47)%30,3,null,i%2?'#386078':'#6c8150');}}
function PITCH(){ctx.save();rrp(24,195,552,535,18);ctx.clip();for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#27844f':'#2e9056';ctx.fillRect(24,195+i*54,552,54);}
rct(39,210,522,505,null,'rgba(255,255,255,.65)',3,2);ln(39,462,561,462,'rgba(255,255,255,.4)',3);cir(300,462,75,'rgba(255,255,255,.4)',null,3);ctx.restore();rct(24,195,552,535,null,'#d9ff42',3,18);}
function GOAL(x,y,w,h){rct(x,y,w,h,'rgba(8,25,40,.65)');for(let a=x;a<=x+w;a+=22)ln(a,y,a,y+h,'rgba(255,255,255,.2)',1);for(let b=y;b<=y+h;b+=22)ln(x,b,x+w,b,'rgba(255,255,255,.2)',1);ln(x,y+h,x,y,'#fff',8);ln(x,y,x+w,y,'#fff',8);ln(x+w,y,x+w,y+h,'#fff',8);}
function BALL(x,y,r){cir(x,y,r,'#142033','#fffdf2',2);const p=ar(5).map(i=>[x+Math.cos(-Math.PI/2+i*Math.PI*2/5)*r*.4,y+Math.sin(-Math.PI/2+i*Math.PI*2/5)*r*.4]);poly(p,'#142033');p.forEach((q,i)=>ln(q[0],q[1],x+(q[0]-x)*2.3,y+(q[1]-y)*2.3,'#142033',1.5));}
function PLAYER(x,y,col,label){cir(x,y,24,'#ffffff',col,3);T(label,x,y,20,col==='#f5d76e'||col==='#f2c14e'?'#142033':'#ffffff',40);}
const SLUG="tendedero-de-camisetas-giratorias-futbol",NAME="Tendedero de camisetas giratorias",EMO="👕",UNIT="niveles",TIP="Si te atascas, pulsa ↻ Nivel para volver a empezar.",INTRO="Gira las filas y columnas del tendedero hasta colocar todas las camisetas en su cajón.",HINT="Toca, arrastra o usa los botones del juego; también puedes usar el teclado";
const ICONS=["⚽", "🥅", "🏆", "👟", "🧤", "📣", "🟨", "🏟️"];
const DEF={init(L){S.c=4;S.r=3;S.a=ar(12);S.mode=0;
// Use row/column cyclic shifts; generate solvable state.
for(let k=0;k<3+Math.min(L,3);k++)this.shift(rr(0,1),rr(0,2));
if(S.a.every((v,i)=>v===i))this.shift(0,0);
S.moves=12+Math.min(L,3);S.history=[];},
shift(m,k,rev=false){const ids=m===0?ar(4).map(x=>k*4+x):ar(3).map(y=>y*4+k);const vals=ids.map(i=>S.a[i]);if(rev)vals.unshift(vals.pop());else vals.push(vals.shift());ids.forEach((id,j)=>S.a[id]=vals[j]);},
tap(i){const k=S.mode===0?Math.floor(i/4):i%4;this.shift(S.mode,k,!!S.rev);S.moves--;if(S.a.every((v,j)=>v===j))return win();if(S.moves<=0)fail('El lavadero ha cerrado');},
info(){return 'Movimientos: '+S.moves+' · Mueve '+(S.mode?'columnas':'filas');},
bot(){
const apply=(a,m,k,rev)=>{const ids=m===0?ar(4).map(x=>k*4+x):ar(3).map(y=>y*4+k);const vals=ids.map(i=>a[i]);if(rev)vals.unshift(vals.pop());else vals.push(vals.shift());const b=a.slice();ids.forEach((id,j)=>b[id]=vals[j]);return b;};
const ops=[];for(let k=0;k<3;k++)ops.push([0,k]);for(let k=0;k<4;k++)ops.push([1,k]);
const goal=ar(12).join(','),start=S.a.join(',');
const f=new Map([[start,null]]),back=new Map([[goal,null]]);
let fq=[S.a.slice()],bq=[ar(12)];
function key(a){return a.join(',');}
// Meet in the middle to find a short sequence.
for(let depth=0;depth<4;depth++){
 for(let side=0;side<2;side++){
  const queue=side?bq:fq,seen=side?back:f,other=side?f:back,next=[];
  for(const a of queue)for(const [m,k] of ops){
   const b=apply(a,m,k,false),bk=key(b);
   if(!seen.has(bk)){
    seen.set(bk,{prev:key(a),m,k});next.push(b);
    if(other.has(bk)){
      let cur=bk,steps=[];
      while(f.get(cur)){const e=f.get(cur);steps.unshift([e.m,e.k,false]);cur=e.prev;}
      cur=bk;
      while(back.get(cur)){const e=back.get(cur);steps.push([e.m,e.k,true]);cur=e.prev;}
      if(steps.length){const [mm,kk,rev]=steps[0];S.mode=mm;S.rev=rev;S.hint=mm===0?kk*4:kk;
       if(S.showHint){return;}
       this.tap(S.hint);return;}
    }
   }
  }
  if(side)bq=next;else fq=next;
 }
}
},
draw(){G(4,3,(i,x,y,z)=>{const v=S.a[i];if(v===i)tile(x,y,z,'#cce6b9');cir(x,y,z*.32,MAIN,PAL[Math.floor(v/4)],3);T(v+1,x,y,z*.3,DK);T('→'+(i+1),x,y+z*.43,12,DK);},i=>this.tap(i),{top:220,bottom:650,z:125});
T('Cada camiseta debe coincidir con el número de su cajón',300,700,21,'#fff');
A([['Filas / columnas',()=>S.mode=1-S.mode],['Invertir sentido',()=>S.rev=!S.rev,{sel:!!S.rev}]]);},
};

let S={},HS=[],lives=3,wait=0,after=null,notice='',noticeT=0,focusXY=null,botT=0,pointerHeld=false,startP=null,actionsCount=0;
const DK='#252033',PAL=['#e76f61','#3d8fd1','#f2c14e','#52a675','#9b6bc4','#f08e3c'];
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rf=(a,b)=>a+Math.random()*(b-a);
const ar=n=>Array.from({length:n},(_,i)=>i);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>shuf(Array.from(a));
const sum=a=>a.reduce((x,y)=>x+y,0);
const cp=a=>JSON.parse(JSON.stringify(a));
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const D4=[[0,-1],[1,0],[0,1],[-1,0]],D8=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
const ARW=['↑','→','↓','←'];
function go(i,d,c=5,r=5){const [dx,dy]=(Array.isArray(d)?d:D4[d]);const x=i%c+dx,y=Math.floor(i/c)+dy;return x<0||y<0||x>=c||y>=r?-1:y*c+x;}
function near(i,c=5,r=5,eight=false){return (eight?D8:D4).map(d=>go(i,d,c,r)).filter(x=>x>=0);}
const md=(a,b,c=5)=>Math.abs(a%c-b%c)+Math.abs(Math.floor(a/c)-Math.floor(b/c));
function route(a,b,ns){const q=[[a]],seen=new Set([a]);for(let h=0;h<q.length;h++){const p=q[h],v=p[p.length-1];if(v===b)return p;for(const n of ns(v))if(n>=0&&!seen.has(n)){seen.add(n);q.push(p.concat(n));}}return null;}
function T(s,x,y,size=25,col=DK,max=540){s=String(s);ctx.font='700 '+size+'px Nunito, Rubik, sans-serif';const w=ctx.measureText(s).width;if(w>max){size=Math.max(12,size*max/w);ctx.font='700 '+size+'px Nunito, Rubik, sans-serif';}ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';}
function wrap(s,width,size){ctx.font='700 '+size+'px Nunito, Rubik, sans-serif';const out=[];let l='';for(const w of String(s).split(' ')){const z=l?l+' '+w:w;if(l&&ctx.measureText(z).width>width){out.push(l);l=w;}else l=z;}if(l)out.push(l);return out;}
function H(x,y,w,h,fn){if(fn)HS.push({x,y,w,h,fn});}
function E(s,x,y,size=40){emo(String(s),x,y+1,size);}
function B(label,x,y,w,h,fn,o={}){if(typeof o==='boolean')o={sel:o};const dis=!!o.dis;ctx.save();if(dis)ctx.globalAlpha=.42;ctx.fillStyle='rgba(20,15,30,.2)';rrp(x,y+4,w,h,13);ctx.fill();rct(x,y,w,h,o.fill||(o.sel?MAIN:'#fffdf5'),o.sel?DK:MAIN,o.sel?3:2.5,13);
 const col=o.color||(o.sel&&!o.fill?'#ffffff':DK);
 if(typeof label==='string'&&label.includes('\n')){const ls=label.split('\n');ls.forEach((l,i)=>T(l,x+w/2,y+h*(i+.5)/ls.length,o.fs||22,col,w-12));}
 else T(label,x+w/2,y+h/2+1,o.fs||24,col,w-12);
 ctx.restore();if(!dis)H(x,y,w,h,fn);}
function A(list){if(!list||!list.length)return;const rows=list.length>4?2:1;const per=Math.ceil(list.length/rows);
 for(let r=0;r<rows;r++){const row=list.slice(r*per,(r+1)*per),n=row.length,gap=10,w=(552-(n-1)*gap)/n;const h=rows===1?72:48;const y=rows===1?768:748+r*55;
 row.forEach((it,i)=>{if(!it)return;const o=it[2]||{};B(it[0],24+i*(w+gap),y,w,h,it[1],typeof o==='boolean'?{sel:o,fs:rows===2?21:24}:{fs:rows===2?21:24,...o});});}}
function DIRS(fn,list=[]){A([['←',()=>fn(3)],['↑',()=>fn(0)],['↓',()=>fn(2)],['→',()=>fn(1)]]);}
let GL={};
function G(c,r,cell,click,o={}){const top=o.top??195,bottom=o.bottom??735,left=o.left??24,right=o.right??576;
 const z=Math.floor(Math.min(o.z||112,(right-left)/c,(bottom-top)/r)),zw=o.zw||z,zh=o.zh||z;
 const x0=o.x??(left+(right-left-zw*c)/2),y0=o.y??(top+(bottom-top-zh*r)/2);
 GL={c,r,z,zw,zh,x0,y0};
 if(o.bg!==false)rct(x0-9,y0-9,zw*c+18,zh*r+18,PAPER,MAIN,3,18);
 for(let i=0;i<c*r;i++){const x=x0+(i%c)*zw,y=y0+Math.floor(i/c)*zh;
 if(o.tiles!==false)rct(x+3,y+3,zw-6,zh-6,(i%c+Math.floor(i/c))%2?TILE2:TILE1,null,0,Math.min(12,z/6));
 }
 for(let i=0;i<c*r;i++){const x=x0+(i%c+.5)*zw,y=y0+(Math.floor(i/c)+.5)*zh;if(cell)cell(i,x,y,z);}
 if(click)for(let i=0;i<c*r;i++)H(x0+(i%c)*zw,y0+Math.floor(i/c)*zh,zw,zh,()=>click(i));
 return GL;}
function gp(p){const q=GL;if(!q||!q.zw)return -1;const x=Math.floor((p.x-q.x0)/q.zw),y=Math.floor((p.y-q.y0)/q.zh);return x>=0&&y>=0&&x<q.c&&y<q.r?y*q.c+x:-1;}
function xy(i,q=GL){return [q.x0+(i%q.c+.5)*q.zw,q.y0+(Math.floor(i/q.c)+.5)*q.zh];}
function tile(x,y,z,col,stroke){rct(x-z/2+4,y-z/2+4,z-8,z-8,col,stroke||null,4,Math.min(13,z/5));}
function mark(x,y,z,col='#ffcf33'){rct(x-z/2+5,y-z/2+5,z-10,z-10,null,col,5,12);}
function bar(x,y,w,v,max=1,col=MAIN,h=22){rct(x,y,w,h,'#fffdf5',DK,2,h/2);const f=clamp(v/max,0,1);if(f>0)rct(x+3,y+3,(w-6)*f,h-6,col,null,0,(h-6)/2);}
function arrow(x1,y1,x2,y2,col=DK,w=4){ln(x1,y1,x2,y2,col,w);const a=Math.atan2(y2-y1,x2-x1),l=Math.max(10,w*3);poly([[x2,y2],[x2-l*Math.cos(a-.5),y2-l*Math.sin(a-.5)],[x2-l*Math.cos(a+.5),y2-l*Math.sin(a+.5)]],col);}
function note(s){notice=s;noticeT=1.8;}
function level(){S={time:0};HS=[];pointerHeld=false;startP=null;DEF.init(Math.min(score,6));}
function win(){if(wait>0||state!=='play')return;score++;K.sfx('coin');K.burst(300,450,24,[ACC,...PAL],300,.8,7);note('¡Muy bien!');wait=.85;after=level;}
function fail(m='Inténtalo de nuevo'){if(wait>0||state!=='play')return;lives--;K.sfx('hit');K.shake(5,.25);note(m);if(lives<=0){over();return;}wait=1;after=level;}
function hurt(m='¡Cuidado!'){if(wait>0||state!=='play')return;lives--;K.sfx('hit');note(m);if(lives<=0)over();}
function init(){lives=3;wait=0;after=null;notice='';noticeT=0;focusXY=null;botT=0;level();}
function update(dt){S.time=(S.time||0)+dt;noticeT=Math.max(0,noticeT-dt);
 if(wait>0){wait-=dt;if(wait<=0){wait=0;const f=after;after=null;if(f)f();}return;}
 if(DEF.tick)DEF.tick(dt);
 if(K.demo&&wait<=0&&state==='play'){botT-=dt;if(botT<=0){botT=DEF.botDelay||.65;if(DEF.bot)DEF.bot();}}}
function draw(){bd();HS=[];
 rct(18,14,175,52,'#fffdf5',MAIN,3,16);T('★ '+score,105,41,28);
 rct(407,14,175,52,'#fffdf5',MAIN,3,16);T(lives>0?'♥'.repeat(lives):'—',494,41,28,'#c8334d');
 B('↻ Nivel',207,14,186,52,()=>{wait=0;after=null;level();},{fs:22});
 // Keep restart out of sequential keyboard focus where possible.
 if(HS.length)HS[HS.length-1].system=true;
 rct(18,77,564,101,'#fffdf5',MAIN,3,16);
 const text=noticeT>0?notice:INTRO;let size=24,ls=wrap(text,532,size);while(ls.length>3&&size>16){size--;ls=wrap(text,532,size);}
 const info=DEF.info?DEF.info():'';
 if(info){size=Math.min(size,22);ls=wrap(text,532,size);while(ls.length>2&&size>15){size--;ls=wrap(text,532,size);}
 const yy=77+(ls.length===1?30:22);ls.slice(0,2).forEach((l,i)=>T(l,300,yy+i*(size+3),size,noticeT>0?MAIN:DK,534));
 T(info,300,157,22,MAIN,534);
 }else{ls.forEach((l,i)=>T(l,300,127+(i-(ls.length-1)/2)*(size+5),size,noticeT>0?MAIN:DK,534));}
 DEF.draw();
 if(focusXY){const h=findHit(focusXY.x,focusXY.y);if(h){ctx.save();ctx.setLineDash([8,5]);rct(h.x+1,h.y+1,h.w-2,h.h-2,null,'#111111',4,8);ctx.setLineDash([]);rct(h.x+4,h.y+4,h.w-8,h.h-8,null,'#ffffff',2,6);ctx.restore();}}
 if(wait>0){ctx.save();ctx.globalAlpha=.9;rct(115,415,370,82,'#fffdf5',MAIN,4,22);T(notice||'…',300,457,30,MAIN,340);ctx.restore();}
}
function findHit(x,y){for(let i=HS.length-1;i>=0;i--){const h=HS[i];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h;}return null;}
function active(){return live()&&wait<=0;}
cv.addEventListener('pointerdown',e=>{if(!live())return;e.preventDefault();const p=K.pos(e);focusXY=null;
 if(wait>0)return;
 const h=findHit(p.x,p.y);pointerHeld=true;startP=p;
 if(h&&h.system){h.fn();pointerHeld=false;return;}
 if(DEF.down)DEF.down(p);
 if(h&&active()){K.sfx('click');h.fn();}
});
cv.addEventListener('pointermove',e=>{if(active()&&DEF.move&&pointerHeld){e.preventDefault();DEF.move(K.pos(e));}});
addEventListener('pointerup',e=>{if(!pointerHeld)return;pointerHeld=false;if(active()&&DEF.up)DEF.up(K.pos(e),startP);});
addEventListener('pointercancel',()=>{pointerHeld=false;});
K.on('*',e=>{if(!active())return;const c=e.code;const dirs={ArrowUp:0,KeyW:0,ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3};
 if(DEF.key&&DEF.key(c,e))return;
 if(c in dirs){const d=dirs[c];if(DEF.dir){DEF.dir(d);return;}
 const hs=HS.filter(h=>!h.system);if(!hs.length)return;
 if(!focusXY){focusXY={x:hs[0].x+hs[0].w/2,y:hs[0].y+hs[0].h/2};return;}
 const [dx,dy]=D4[d];let best=null,bv=1e9;
 for(const h of hs){const x=h.x+h.w/2,y=h.y+h.h/2,ax=x-focusXY.x,ay=y-focusXY.y;const f=ax*dx+ay*dy,s=Math.abs(ax*dy-ay*dx);if(f>5){const v=f+s*2.2;if(v<bv){bv=v;best={x,y};}}}
 if(best)focusXY=best;return;}
 if(c==='Space'||c==='Enter'){e.preventDefault&&e.preventDefault();if(DEF.act){DEF.act();return;}const h=focusXY&&findHit(focusXY.x,focusXY.y);if(h)h.fn();}
 if(/^Digit[1-9]$/.test(c)){const i=+c.slice(5)-1;if(DEF.num)DEF.num(i);else{const bs=HS.filter(h=>!h.system&&h.y>=744);if(bs[i])bs[i].fn();}}
});

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
