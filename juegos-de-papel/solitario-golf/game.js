// Solitario Golf — retira cartas una más o una menos que la del montón. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const SU=['♠','♥','♦','♣'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
let cols,stock,waste,state='menu',t=0,hole=1,total=0,anim=[],hist=[];const CW=96,CH=134;
function deal(){const d=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++)d.push({s,r});for(let i=d.length-1;i>0;i--){const j=K.ri(0,i);[d[i],d[j]]=[d[j],d[i]];}cols=[];for(let c=0;c<7;c++)cols.push(d.splice(0,5));waste=[d.pop()];stock=d;hist=[];}
function reset(){hole=1;total=0;deal();state='play';}
const top=()=>waste[waste.length-1];const fits=c=>Math.abs(c.r-top().r)===1;
function left(){return cols.reduce((a,c)=>a+c.length,0);}
function stuck(){return !stock.length&&!cols.some(c=>c.length&&fits(c[c.length-1]));}
function endHole(){const sc=left()||-stock.length;total+=sc;const done=hole>=3;K.sfx(sc<=0?'win':'click');setTimeout(()=>{if(done){state='over';const rb=K.best('golf',total,true);K.menu({big:'⛳',title:'Total: '+total+' golpes',text:'Tras 3 hoyos (cuanto menos, mejor). '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otro recorrido',onPlay:reset});}else K.menu({big:'⛳',title:'Hoyo '+hole+': '+(sc>0?'+':'')+sc,text:sc<=0?'¡Has limpiado la mesa!':'Te quedaron '+sc+' cartas en la mesa.',btn:'▶ Hoyo '+(hole+1),onPlay:()=>{hole++;deal();}});},600);}
function take(ci){const c=cols[ci];if(!c.length)return;const card=c[c.length-1];if(!fits(card)){K.tone(150,0.06,'square',0.05);return;}hist.push({t:'c',ci});c.pop();waste.push(card);K.sfx('pop');K.burst(470,500,8,'#ffd166',120,.4,3);if(!left())endHole();else if(stuck())endHole();}
function draw1(){if(!stock.length)return;hist.push({t:'s'});waste.push(stock.pop());K.sfx('click');if(stuck())endHole();}
function undo(){const h=hist.pop();if(!h)return;const c=waste.pop();if(h.t==='c')cols[h.ci].push(c);else stock.push(c);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(let ci=0;ci<7;ci++){const c=cols[ci];if(!c.length)continue;const x=40+ci*128,y=40+(c.length-1)*34;if(p.x>x&&p.x<x+CW&&p.y>y&&p.y<y+CH){take(ci);return;}}if(p.x>250&&p.x<250+CW&&p.y>470&&p.y<470+CH)draw1();if(p.x>760&&p.y>560)undo();});
K.on('Space',draw1);K.on('KeyZ',undo);
function card(c,x,y,hl){ctx.fillStyle='rgba(0,0,0,.18)';K.rr(ctx,x+3,y+4,CW,CH,10);ctx.fill();ctx.fillStyle='#fffdf7';K.rr(ctx,x,y,CW,CH,10);ctx.fill();ctx.strokeStyle=hl?'#06d6a0':'#3d3d3d';ctx.lineWidth=hl?4:1.5;ctx.stroke();const red=c.s===1||c.s===2;const col=red?'#e63946':'#2b2d42';K.text(ctx,RK[c.r],x+18,y+18,22,col);K.text(ctx,SU[c.s],x+18,y+40,18,col);K.text(ctx,SU[c.s],x+CW/2,y+CH/2+10,46,col);}
function back(x,y){ctx.fillStyle='rgba(0,0,0,.18)';K.rr(ctx,x+3,y+4,CW,CH,10);ctx.fill();ctx.fillStyle='#ff7a59';K.rr(ctx,x,y,CW,CH,10);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;K.rr(ctx,x+8,y+8,CW-16,CH-16,7);ctx.stroke();K.text(ctx,'⛳',x+CW/2,y+CH/2,34,'#fff');}
function draw(){K.base();ctx.fillStyle='#84a98c';ctx.fillRect(0,0,960,640);ctx.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<40;i++){ctx.beginPath();ctx.arc((i*173)%960,(i*97)%640,40,0,7);ctx.fill();}if(!cols)return;
  cols.forEach((c,ci)=>c.forEach((cd,k)=>card(cd,40+ci*128,40+k*34,k===c.length-1&&fits(cd))));
  if(stock.length){for(let i=0;i<Math.min(4,Math.ceil(stock.length/8));i++)back(250-i*3,470-i*3);K.text(ctx,stock.length+'',250+CW/2,460,18,'#fff');}else{ctx.strokeStyle='rgba(255,255,255,.5)';ctx.setLineDash([6,6]);K.rr(ctx,250,470,CW,CH,10);ctx.stroke();ctx.setLineDash([]);}
  card(top(),420,470,false);K.text(ctx,'Hoyo '+hole+'/3 · Total '+total+' · Mesa '+left(),660,500,22,'#fff');K.text(ctx,'Toca una carta una más o una menos',660,532,17,'#f1faee');
  ctx.fillStyle='rgba(255,255,255,.85)';K.rr(ctx,780,570,150,46,14);ctx.fill();K.text(ctx,'↩ Deshacer',855,593,18,'#2b2d42');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'⛳',title:'Solitario Golf',text:'Toca cartas de abajo de cada columna que sean una más o una menos que la del montón (el As y el Rey no se enlazan). Si te atascas, roba del mazo. 3 hoyos: cuantas menos cartas dejes, mejor.',onPlay:reset,hint:'Toca cartas · Espacio roba · Z deshace'});
window.__g={get state(){return state;},get cols(){return cols;},get waste(){return waste;},take,draw1};
})();
