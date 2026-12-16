// Solitario Clásico — paciencia de 7 columnas. Cartas dibujadas por código.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,760,900);
var SU=['♠','♥','♦','♣'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],CW=96,CH=134,GX=104,X0=18,Y0=40,TY=210;
var stock,waste,found,tab,moves,time,state='menu',t=0,drag=null,hist=[],draw3=false,autoT=0;
function red(c){ return c.s===1||c.s===2; }
function reset(){ var d=[]; for(var s=0;s<4;s++) for(var r=0;r<13;r++) d.push({s:s,r:r,up:false}); for(var i=d.length-1;i>0;i--){ var j=K.ri(0,i),x=d[i]; d[i]=d[j]; d[j]=x; }
  tab=[]; for(i=0;i<7;i++){ tab.push([]); for(j=0;j<=i;j++){ var c=d.pop(); c.up=j===i; tab[i].push(c); } } stock=d; waste=[]; found=[[],[],[],[]]; moves=0; time=0; hist=[]; state='play'; }
function snap(){ return JSON.stringify([stock,waste,found,tab,moves]); }
function restore(s){ var a=JSON.parse(s); stock=a[0]; waste=a[1]; found=a[2]; tab=a[3]; moves=a[4]; }
function undo(){ if(state!=='play'||!hist.length) return; restore(hist.pop()); K.sfx('click'); }
function flipStock(){ hist.push(snap()); if(!stock.length){ if(!waste.length){ hist.pop(); return; } stock=waste.reverse().map(function(c){ c.up=false; return c; }); waste=[]; } else { var n=draw3?3:1; for(var i=0;i<n&&stock.length;i++){ var c=stock.pop(); c.up=true; waste.push(c); } } moves++; K.tone(600,0.03,'triangle',0.06); }
function canFound(c,f){ var top=found[f][found[f].length-1]; return top?(top.s===c.s&&top.r===c.r-1):(c.r===0&&(f===c.s||!found.some(function(ff,k){ return k!==f&&ff.length&&ff[0].s===c.s; }))); }
function canTab(cards,col){ var c=cards[0],top=tab[col][tab[col].length-1]; return top?(top.up&&red(top)!==red(c)&&top.r===c.r+1):c.r===12; }
function src(where){ return where.t==='w'?waste:where.t==='f'?found[where.i]:tab[where.i]; }
function moveCards(from,idx,to){ var arr=src(from),cards=arr.slice(idx); if(to.t==='f'){ if(cards.length!==1||!canFound(cards[0],to.i)) return false; } else if(!canTab(cards,to.i)) return false;
  hist.push(snap()); arr.splice(idx); (to.t==='f'?found[to.i]:tab[to.i]).push.apply(to.t==='f'?found[to.i]:tab[to.i],cards); if(from.t==='t'&&arr.length&&!arr[arr.length-1].up){ arr[arr.length-1].up=true; } moves++; K.tone(to.t==='f'?800:450,0.05,'triangle',0.1); check(); return true; }
function autoMove(from,idx){ var arr=src(from),cards=arr.slice(idx); if(cards.length===1) for(var f=0;f<4;f++) if(moveCards(from,idx,{t:'f',i:f})) return true; for(var c=0;c<7;c++){ if(from.t==='t'&&from.i===c) continue; if(!tab[c].length&&idx===0&&from.t==='t') continue; if(moveCards(from,idx,{t:'t',i:c})) return true; } K.tone(150,0.05,'square',0.04); return false; }
function check(){ if(found.every(function(f){ return f.length===13; })){ state='over'; K.sfx('win'); for(var i=0;i<8;i++) K.burst(K.rnd(100,660),K.rnd(100,500),30,['#ffd23f','#ff3d6e','#22e4ff'][i%3],300,1,6); var b=K.best('sol',Math.round(time),true); setTimeout(function(){ K.menu({big:'🃏',title:'¡Solitario completado!',text:'Movimientos: <b>'+moves+'</b> · Tiempo: '+fmt(time)+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+fmt(b.best)),btn:'↻ Nueva partida',extra:opts(),onPlay:reset}); },1500); } }
function fmt(s){ s=Math.round(s); return Math.floor(s/60)+':'+('0'+s%60).slice(-2); }
function opts(){ return '<div class="modes"><button class="btn2'+(!draw3?' on':'')+'" data-sd="1">Robar 1</button><button class="btn2'+(draw3?' on':'')+'" data-sd="3">Robar 3</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-sd]'); if(!b) return; draw3=b.dataset.sd==='3'; document.querySelectorAll('[data-sd]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
function tabY(col,i){ var y=TY,a=tab[col]; for(var k=0;k<i;k++) y+=a[k].up?(a.length>14?26:34):14; return y; }
function hitTest(p){ if(p.y>Y0&&p.y<Y0+CH){ if(p.x>X0&&p.x<X0+CW) return {t:'s'}; if(p.x>X0+GX&&p.x<X0+GX+CW+(draw3?40:0)&&waste.length) return {t:'w',idx:waste.length-1}; for(var f=0;f<4;f++){ var fx=X0+GX*(3+f); if(p.x>fx&&p.x<fx+CW) return {t:'f',i:f,idx:found[f].length-1}; } }
  var col=Math.floor((p.x-X0)/GX); if(col<0||col>6||p.x-X0-col*GX>CW) return null; var a=tab[col]; for(var i=a.length-1;i>=0;i--){ var y=tabY(col,i); if(p.y>=y&&p.y<=y+CH) return a[i].up?{t:'t',i:col,idx:i}:null; } if(!a.length&&p.y>TY&&p.y<TY+CH) return {t:'t',i:col,idx:0,empty:true}; return null; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||state!=='play') return; var p=K.pos(e),h=hitTest(p); if(!h) return; if(h.t==='s'){ flipStock(); return; } if(h.empty||h.idx<0) return; drag={h:h,start:p,p:p,moved:false}; });
cv.addEventListener('pointermove',function(e){ if(!drag) return; drag.p=K.pos(e); if(Math.hypot(drag.p.x-drag.start.x,drag.p.y-drag.start.y)>8) drag.moved=true; });
window.addEventListener('pointerup',function(){ if(!drag) return; var d=drag; drag=null; var from={t:d.h.t,i:d.h.i}; if(!d.moved){ autoMove(from,d.h.idx); return; }
  var tgt=hitTest(d.p)||(function(){ var col=Math.floor((d.p.x-X0)/GX); return col>=0&&col<7&&d.p.y>TY-20?{t:'t',i:col}:null; })(); if(tgt&&(tgt.t==='t'||tgt.t==='f')&&!(tgt.t===from.t&&tgt.i===from.i)) moveCards(from,d.h.idx,{t:tgt.t,i:tgt.i}); });
K.on('KeyZ',undo); K.on('Space',function(){ if(K.playing&&state==='play') flipStock(); }); K.on('KeyA',function(){ autoT=0.01; });
function autoStep(){ if(state!=='play') return false; if(waste.length&&autoMoveF({t:'w'},waste.length-1)) return true; for(var c=0;c<7;c++) if(tab[c].length&&autoMoveF({t:'t',i:c},tab[c].length-1)) return true; return false; }
function autoMoveF(from,idx){ for(var f=0;f<4;f++){ var c=src(from)[idx]; if(c&&canFound(c,f)) return moveCards(from,idx,{t:'f',i:f}); } return false; }
function card(c,x,y){ ctx.fillStyle='rgba(0,0,0,.25)'; K.rr(ctx,x+2,y+3,CW,CH,10); ctx.fill(); if(!c.up){ var g=ctx.createLinearGradient(x,y,x+CW,y+CH); g.addColorStop(0,'#7b2cbf'); g.addColorStop(1,'#ff5fa2'); ctx.fillStyle=g; K.rr(ctx,x,y,CW,CH,10); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=2; K.rr(ctx,x+6,y+6,CW-12,CH-12,7); ctx.stroke(); ctx.fillStyle='rgba(255,255,255,.25)'; for(var i=0;i<4;i++){ ctx.beginPath(); ctx.arc(x+CW/2,y+CH/2,10+i*10,0,7); ctx.stroke(); } return; }
  ctx.fillStyle='#fffdf7'; K.rr(ctx,x,y,CW,CH,10); ctx.fill(); ctx.strokeStyle='#d8d0c0'; ctx.lineWidth=1.5; ctx.stroke(); var col=red(c)?'#e0225a':'#1d1d2e'; K.text(ctx,RK[c.r],x+8,y+18,22,col,'left'); K.text(ctx,SU[c.s],x+10,y+42,20,col,'left','sans-serif'); K.text(ctx,SU[c.s],x+CW/2,y+CH/2+10,c.r>9?54:46,col,'center','sans-serif'); if(c.r>9) K.text(ctx,RK[c.r],x+CW/2,y+CH/2-30,18,col); }
function slotBox(x,y,lbl){ ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=2; ctx.setLineDash([6,6]); K.rr(ctx,x,y,CW,CH,10); ctx.stroke(); ctx.setLineDash([]); if(lbl) K.text(ctx,lbl,x+CW/2,y+CH/2,36,'rgba(255,255,255,.35)','center','sans-serif'); }
function draw(dt){ K.base(); var g=ctx.createRadialGradient(380,450,100,380,450,700); g.addColorStop(0,'#1f9e6a'); g.addColorStop(1,'#0b5a3a'); ctx.fillStyle=g; ctx.fillRect(0,0,760,900); if(!tab) return;
  if(autoT>0&&state==='play'){ autoT-=dt; if(autoT<=0){ if(autoStep()) autoT=0.12; } }
  if(stock.length) card({up:false},X0,Y0); else { slotBox(X0,Y0,'↻'); }
  var wn=draw3?Math.min(3,waste.length):Math.min(1,waste.length); for(var i=0;i<wn;i++){ var c=waste[waste.length-wn+i]; if(drag&&drag.h.t==='w'&&i===wn-1) continue; card(c,X0+GX+i*20,Y0); }
  for(var f=0;f<4;f++){ var fx=X0+GX*(3+f); slotBox(fx,Y0,'A'); var fa=found[f]; if(fa.length>1) card(fa[fa.length-2],fx,Y0); if(fa.length&&!(drag&&drag.h.t==='f'&&drag.h.i===f)) card(fa[fa.length-1],fx,Y0); }
  for(var col=0;col<7;col++){ var a=tab[col]; if(!a.length) slotBox(X0+col*GX,TY,'K'); for(i=0;i<a.length;i++){ if(drag&&drag.h.t==='t'&&drag.h.i===col&&i>=drag.h.idx&&drag.moved) continue; card(a[i],X0+col*GX,tabY(col,i)); } }
  if(drag&&drag.moved){ var cards=drag.h.t==='t'?tab[drag.h.i].slice(drag.h.idx):[src({t:drag.h.t,i:drag.h.i})[drag.h.idx]]; cards.forEach(function(c,k){ card(c,drag.p.x-CW/2,drag.p.y-30+k*34); }); }
  K.drawParts(ctx); K.text(ctx,'Movimientos '+moves+'   ⏱ '+fmt(time)+'   Z deshacer · A auto',380,20,16,'#e9ffe9','center','Nunito,sans-serif');
  ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,250,840,120,44,12); ctx.fill(); K.text(ctx,'↶ Deshacer',310,862,16,'#fff','center','Nunito,sans-serif'); K.rr(ctx,390,840,120,44,12); ctx.fill(); K.text(ctx,'⚡ Auto',450,862,16,'#fff','center','Nunito,sans-serif'); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e); if(p.y>840&&p.y<884){ if(p.x>250&&p.x<370) undo(); else if(p.x>390&&p.x<510) autoT=0.01; } });
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) time+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🃏',title:'Solitario Clásico',text:'Ordena las 52 cartas en las 4 pilas de palo, del As al Rey. En las columnas apila en orden descendente alternando rojo y negro. Toca una carta para moverla sola al mejor sitio.',extra:opts(),onPlay:reset,hint:'Arrastra o toca cartas · toca el mazo para robar · Z deshacer · A auto-subir'});
window.__g={get state(){return state;},flipStock:flipStock,autoStep:autoStep,get tab(){return tab;},get found(){return found;}};
})();
