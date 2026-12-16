// Pirámide de Cartas — solitario: retira parejas que sumen 13. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,800);
const SU=['♠','♥','♦','♣'],RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],CW=76,CH=106,SX=150,SY=650,WX=250;
let P,stock,waste,sel,state='menu',score,passes,t=0;
function deck(){const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({r,s});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]];}return d;}
function reset(){const d=deck();P=[];for(let r=0;r<7;r++){P.push([]);for(let c=0;c<=r;c++)P[r].push(d.pop());}stock=d;waste=[];sel=null;score=0;passes=0;state='play';}
function cpos(r,c){return {x:320-(r*(CW+6))/2+c*(CW+6)-CW/2,y:30+r*62};}
function free(r,c){if(!P[r][c])return false;if(r===6)return true;return !P[r+1][c]&&!P[r+1][c+1];}
function same(a,b){return a.w===b.w&&a.r===b.r&&a.c===b.c;}
function avail(){const a=[];for(let r=0;r<7;r++)for(let c=0;c<=r;c++)if(free(r,c))a.push({w:'p',r,c,card:P[r][c]});if(waste.length)a.push({w:'w',card:waste[waste.length-1]});return a;}
function moves(){const a=avail();for(let i=0;i<a.length;i++){if(a[i].card.r===13)return true;for(let j=i+1;j<a.length;j++)if(a[i].card.r+a[j].card.r===13)return true;}return false;}
function remove(arr){arr.forEach(o=>{let p;if(o.w==='p'){P[o.r][o.c]=null;p=cpos(o.r,o.c);}else{waste.pop();p={x:WX,y:SY};}K.burst(p.x+CW/2,p.y+CH/2,16,['#ff3d6e','#ffd23f','#3dd2ff'],220,0.6,5);});
  score+=arr.length*10;K.sfx('coin');sel=null;
  if(!P[0][0]){state='win';score+=200+stock.length*5;K.sfx('win');const b=K.best('pyr',score);setTimeout(()=>K.menu({big:'🏆',title:'¡Pirámide despejada!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra pirámide',onPlay:reset}),700);}else check();}
function check(){if(state!=='play')return;if(!stock.length&&(passes>=2||!waste.length)&&!moves()){state='over';K.sfx('lose');const b=K.best('pyr',score);setTimeout(()=>K.menu({big:'🃏',title:'Sin movimientos',text:'Puntos: <b>'+score+'</b><br>Récord: '+b.best,btn:'↻ Otra pirámide',onPlay:reset}),500);}}
function pick(o){if(o.card.r===13){remove([o]);return;}if(!sel){sel=o;K.sfx('click');return;}if(same(sel,o)){sel=null;return;}
  if(sel.card.r+o.card.r===13)remove([sel,o]);else{sel=o;K.tone(200,0.08,'triangle',0.1);}}
function draw1(){if(stock.length){waste.push(stock.pop());K.tone(700,0.04,'triangle',0.1);}else if(passes<2&&waste.length){stock=waste.reverse();waste=[];passes++;K.tone(400,0.1,'sine',0.1);}sel=sel&&sel.w==='w'?null:sel;check();}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);
  if(p.x>=SX&&p.x<=SX+CW&&p.y>=SY&&p.y<=SY+CH){draw1();return;}
  if(waste.length&&p.x>=WX&&p.x<=WX+CW&&p.y>=SY&&p.y<=SY+CH){pick({w:'w',card:waste[waste.length-1]});return;}
  for(let r=6;r>=0;r--)for(let c=0;c<=r;c++){const q=cpos(r,c);if(P[r][c]&&p.x>=q.x&&p.x<=q.x+CW&&p.y>=q.y&&p.y<=q.y+CH){if(free(r,c))pick({w:'p',r,c,card:P[r][c]});return;}}sel=null;});
K.on('Space',()=>{if(K.playing&&state==='play')draw1();});
function card(x,y,c,hi,dim){ctx.save();ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;ctx.fillStyle=dim?'#d9d4c7':'#fffdf5';K.rr(ctx,x,y,CW,CH,9);ctx.fill();ctx.restore();
  ctx.lineWidth=hi?4:1.5;ctx.strokeStyle=hi?'#ffd23f':'#bbb';K.rr(ctx,x,y,CW,CH,9);ctx.stroke();const red=c.s===1||c.s===2,col=red?'#d61f45':'#1b1b2f';
  ctx.fillStyle=col;ctx.font='bold 20px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(RK[c.r],x+7,y+6);ctx.font='18px sans-serif';ctx.fillText(SU[c.s],x+7,y+28);
  ctx.font='40px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SU[c.s],x+CW/2+6,y+CH/2+10);}
function back(x,y){ctx.fillStyle='#2a5bd7';K.rr(ctx,x,y,CW,CH,9);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;K.rr(ctx,x+5,y+5,CW-10,CH-10,6);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<5;i++)for(let j=0;j<7;j++)if((i+j)%2===0)ctx.fillRect(x+10+i*12,y+10+j*13,8,8);}
function draw(){K.base();const g=ctx.createRadialGradient(320,300,50,320,400,520);g.addColorStop(0,'#1f8a5b');g.addColorStop(1,'#0b3d2a');ctx.fillStyle=g;ctx.fillRect(0,0,640,800);if(!P)return;
  for(let r=0;r<7;r++)for(let c=0;c<=r;c++){const k=P[r][c];if(!k)continue;const q=cpos(r,c);card(q.x,q.y,k,sel&&sel.w==='p'&&sel.r===r&&sel.c===c,!free(r,c));}
  if(stock.length)back(SX,SY);else{ctx.strokeStyle='rgba(255,255,255,.4)';ctx.setLineDash([6,6]);ctx.lineWidth=2;K.rr(ctx,SX,SY,CW,CH,9);ctx.stroke();ctx.setLineDash([]);K.text(ctx,passes<2?'↻':'✕',SX+CW/2,SY+CH/2,34,'#fff');}
  if(waste.length)card(WX,SY,waste[waste.length-1],sel&&sel.w==='w',false);
  K.text(ctx,'Mazo: '+stock.length,SX+CW/2,SY+CH+22,16,'#fff','center','Nunito,sans-serif');K.text(ctx,'Vueltas: '+(2-passes),WX+CW/2,SY+CH+22,16,'#fff','center','Nunito,sans-serif');
  K.text(ctx,score+' pts',500,SY+30,32,'#ffd23f');K.text(ctx,'Parejas que sumen 13',500,SY+72,16,'rgba(255,255,255,.8)','center','Nunito,sans-serif');K.text(ctx,'J=11 · Q=12 · K=13 sola',500,SY+96,16,'rgba(255,255,255,.8)','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,200);draw();});
reset();state='menu';
K.menu({big:'🃏',title:'Pirámide de Cartas',text:'Retira parejas de cartas libres que sumen 13 (A=1, J=11, Q=12; la K sale sola). Una carta está libre cuando no tiene cartas encima. Usa el mazo si te atascas: tienes 2 vueltas.',onPlay:reset,hint:'Toca las cartas · toca el mazo (o Espacio) para sacar carta'});
window.__g={get state(){return state;},get score(){return score;},avail,moves,pick,get P(){return P;},draw1};
})();
