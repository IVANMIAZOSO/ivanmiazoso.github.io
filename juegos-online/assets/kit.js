/* Kit común de los juegos (código propio). Contador, audio sintetizado, entrada teclado/táctil, menús, partículas. */
(function(){
"use strict";
var K=window.K={};
var C=window.SITE_CONFIG||{};
var Q=new URLSearchParams(location.search);
K.demo=Q.has('demo'); K.test=Q.has('test');
K.slug=document.body.getAttribute('data-game')||'';
// ---- contador de visitas (abacus, gratis y sin cuenta; no cuenta en localhost) ----
if(C.counter&&C.counter.key&&!/^(localhost|127\.)/.test(location.hostname)){
  var ck='cnt-'+C.counter.key, now=Date.now(), last=+(sessionStorage.getItem(ck)||0);
  var verb=(now-last>30*60*1000)?'hit':'get';
  fetch('https://abacus.jasoncameron.dev/'+verb+'/'+C.counter.ns+'/'+C.counter.key).then(function(r){return r.json();}).then(function(d){
    if(verb==='hit') sessionStorage.setItem(ck,String(now));
    var el=document.getElementById('visit-count');
    if(el&&d&&d.value>=100){ el.textContent='👀 '+d.value.toLocaleString('es-ES')+' partidas'; el.hidden=false; }
  }).catch(function(){});
}
// ---- jugados recientemente ----
try{ if(K.slug){ var r=JSON.parse(localStorage.getItem('jo-recent')||'[]').filter(function(s){return s!==K.slug;}); r.unshift(K.slug); localStorage.setItem('jo-recent',JSON.stringify(r.slice(0,8))); } }catch(e){}
// ---- almacenamiento ----
K.load=function(k,d){ try{ var v=localStorage.getItem('jo-'+k); return v==null?d:JSON.parse(v);}catch(e){return d;} };
K.save=function(k,v){ try{ localStorage.setItem('jo-'+k,JSON.stringify(v)); }catch(e){} };
K.best=function(k,v,lower){ var b=K.load('best-'+k,null); if(v!=null&&(b==null||(lower?v<b:v>b))){ K.save('best-'+k,v); return {best:v,record:b!=null||v>0}; } return {best:b,record:false}; };
// ---- audio sintetizado (Web Audio) ----
var actx=null, master=null;
K.muted=K.load('mute',false);
K.audio=function(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=K.muted?0:0.5; master.connect(actx.destination);}catch(e){ return null; } }
  if(actx.state==='suspended') actx.resume(); return actx; };
K.out=function(){ K.audio(); return master; };
K.tone=function(f,d,type,vol,slide,when){ var a=K.audio(); if(!a) return; var t=when||a.currentTime; var o=a.createOscillator(), g=a.createGain();
  o.type=type||'square'; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);
  g.gain.setValueAtTime(vol==null?0.15:vol,t); g.gain.exponentialRampToValueAtTime(0.0008,t+d); o.connect(g); g.connect(master); o.start(t); o.stop(t+d+0.02); };
var nbuf=null;
K.noise=function(d,vol,freq,when,type){ var a=K.audio(); if(!a) return; var t=when||a.currentTime;
  if(!nbuf){ nbuf=a.createBuffer(1,a.sampleRate,a.sampleRate); var ch=nbuf.getChannelData(0); for(var i=0;i<ch.length;i++) ch[i]=Math.random()*2-1; }
  var s=a.createBufferSource(); s.buffer=nbuf; var f=a.createBiquadFilter(); f.type=type||'highpass'; f.frequency.value=freq||3000;
  var g=a.createGain(); g.gain.setValueAtTime(vol==null?0.2:vol,t); g.gain.exponentialRampToValueAtTime(0.0008,t+d);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t+d+0.02); };
K.sfx=function(n){ switch(n){
  case 'jump': K.tone(330,0.14,'square',0.12,660); break;
  case 'coin': K.tone(988,0.07,'square',0.1); K.tone(1319,0.18,'square',0.1,null,(actx?actx.currentTime:0)+0.07); break;
  case 'hit': K.noise(0.18,0.3,800,null,'lowpass'); K.tone(140,0.2,'sawtooth',0.12,60); break;
  case 'boom': K.noise(0.5,0.45,600,null,'lowpass'); K.tone(90,0.45,'sine',0.3,30); break;
  case 'shoot': K.tone(880,0.09,'square',0.07,220); break;
  case 'click': K.tone(600,0.05,'triangle',0.12); break;
  case 'pop': K.tone(500,0.08,'sine',0.18,900); break;
  case 'win': [523,659,784,1047].forEach(function(f,i){ K.tone(f,0.22,'square',0.1,null,(actx?actx.currentTime:0)+i*0.1); }); break;
  case 'lose': [392,330,262,196].forEach(function(f,i){ K.tone(f,0.25,'triangle',0.14,null,(actx?actx.currentTime:0)+i*0.12); }); break;
  case 'power': K.tone(300,0.3,'square',0.1,1200); break;
} };
K.setMute=function(m){ K.muted=m; K.save('mute',m); if(master) master.gain.value=m?0:0.5; var b=document.getElementById('mute'); if(b) b.textContent=m?'🔇':'🔊'; };
document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('mute'); if(b){ b.textContent=K.muted?'🔇':'🔊'; b.onclick=function(){ K.audio(); K.setMute(!K.muted); }; }
  var fs=document.getElementById('fs'); if(fs){ fs.onclick=function(){ var st=document.getElementById('stage');
    if(document.fullscreenElement) document.exitFullscreen(); else if(st.requestFullscreen) st.requestFullscreen().catch(function(){}); else if(st.webkitRequestFullscreen) st.webkitRequestFullscreen(); }; }
});
// ---- lienzo con resolución lógica fija y escalado ----
K.fit=function(cv,W,H){ var ctx=cv.getContext('2d'); K.W=W; K.H=H; K.cv=cv; K.ctx=ctx;
  function rs(){ var st=cv.parentElement, r=st.getBoundingClientRect(); var s=Math.min(r.width/W,r.height/H)||1; var dpr=Math.min(window.devicePixelRatio||1,2);
    cv.style.width=Math.floor(W*s)+'px'; cv.style.height=Math.floor(H*s)+'px'; cv.width=Math.round(W*s*dpr); cv.height=Math.round(H*s*dpr); K.sx=cv.width/W; K.sy=cv.height/H; K.base(); }
  K.base=function(){ ctx.setTransform(K.sx,0,0,K.sy,0,0); };
  window.addEventListener('resize',rs); document.addEventListener('fullscreenchange',function(){ setTimeout(rs,60); }); rs(); return ctx; };
K.pos=function(e){ var r=K.cv.getBoundingClientRect(); var p=e.touches?e.touches[0]:e; return {x:(p.clientX-r.left)/r.width*K.W, y:(p.clientY-r.top)/r.height*K.H}; };
// ---- teclado ----
K.keys={}; var handlers={};
K.on=function(code,fn){ (handlers[code]=handlers[code]||[]).push(fn); };
var GAMEKEYS=/^(Arrow|Space|Key[WASDZXPRF]$)/;
window.addEventListener('keydown',function(e){ if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(GAMEKEYS.test(e.code)&&K.playing) e.preventDefault(); if(!K.keys[e.code]){ K.keys[e.code]=true; (handlers[e.code]||[]).forEach(function(f){f(e);}); (handlers['*']||[]).forEach(function(f){f(e);}); } });
window.addEventListener('keyup',function(e){ K.keys[e.code]=false; });
window.addEventListener('blur',function(){ K.keys={}; });
K.down=function(){ for(var i=0;i<arguments.length;i++) if(K.keys[arguments[i]]) return true; return false; };
K.press=function(code){ if(!K.keys[code]){ K.keys[code]=true; (handlers[code]||[]).forEach(function(f){f({code:code});}); (handlers['*']||[]).forEach(function(f){f({code:code});}); } };
K.release=function(code){ K.keys[code]=false; };
// ---- botones táctiles ----
K.isTouch=('ontouchstart' in window)||matchMedia('(pointer:coarse)').matches;
K.pad=function(defs){ var st=document.getElementById('stage'); var w=document.createElement('div'); w.className='tpad'+(K.isTouch?' on':'');
  defs.forEach(function(d){ var b=document.createElement('button'); b.type='button'; b.className='tb '+(d.pos||''); b.innerHTML=d.l; b.setAttribute('aria-label',d.a||d.k);
    var dn=function(e){ e.preventDefault(); K.audio(); K.press(d.k); b.classList.add('dn'); }, up=function(e){ e.preventDefault(); K.release(d.k); b.classList.remove('dn'); };
    b.addEventListener('pointerdown',dn); b.addEventListener('pointerup',up); b.addEventListener('pointercancel',up); b.addEventListener('pointerleave',up); w.appendChild(b); });
  st.appendChild(w); return w; };
K.swipe=function(el,fn){ var sx,sy; el.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; sy=e.touches[0].clientY; },{passive:true});
  el.addEventListener('touchend',function(e){ var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; if(Math.max(Math.abs(dx),Math.abs(dy))<24) return;
    fn(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')); },{passive:true}); };
// ---- menú superpuesto ----
K.menu=function(o){ var ov=document.getElementById('ov'); K.playing=false;
  ov.innerHTML='<div class="ov-box">'+(o.big?'<div class="ov-big">'+o.big+'</div>':'')+'<h2>'+o.title+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+
    '<div class="ov-btns"><button type="button" class="play" id="ovplay">'+(o.btn||'▶ Jugar')+'</button>'+(o.extra||'')+'</div>'+(o.hint?'<p class="hint">'+o.hint+'</p>':'')+'</div>';
  ov.hidden=false; var b=document.getElementById('ovplay');
  b.onclick=function(){ K.audio(); ov.hidden=true; K.playing=true; if(o.onPlay) o.onPlay(); };
  if(o.bind) o.bind(ov);
  if(K.demo&&o.auto!==false){ setTimeout(function(){ if(!ov.hidden) b.click(); },50); }
};
K.hideMenu=function(){ document.getElementById('ov').hidden=true; K.playing=true; };
// ---- bucle ----
K.loop=function(fn){ var last=performance.now(); function f(t){ var dt=Math.min(0.05,(t-last)/1000); last=t; if(!document.hidden) fn(dt,t/1000); requestAnimationFrame(f); } requestAnimationFrame(f); };
// ---- partículas y temblor ----
K.parts=[];
K.burst=function(x,y,n,col,sp,life,size){ for(var i=0;i<n;i++){ var a=Math.random()*Math.PI*2, v=(sp||200)*(0.3+Math.random()*0.7);
  K.parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:(life||0.6)*(0.5+Math.random()*0.5),m:life||0.6,c:Array.isArray(col)?col[i%col.length]:col,s:size||4}); } };
K.stepParts=function(dt,g){ for(var i=K.parts.length-1;i>=0;i--){ var p=K.parts[i]; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=(g||0)*dt; p.vx*=0.98; p.l-=dt; if(p.l<=0) K.parts.splice(i,1); } };
K.drawParts=function(ctx){ for(var i=0;i<K.parts.length;i++){ var p=K.parts[i]; ctx.globalAlpha=Math.max(0,p.l/p.m); ctx.fillStyle=p.c; ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s); } ctx.globalAlpha=1; };
K.shakeT=0; K.shakeA=0;
K.shake=function(a,t){ K.shakeA=a; K.shakeT=t||0.3; };
K.applyShake=function(ctx,dt){ if(K.shakeT>0){ K.shakeT-=dt; var a=K.shakeA*Math.max(0,K.shakeT)/0.3; ctx.translate((Math.random()-0.5)*a,(Math.random()-0.5)*a); } };
// ---- utilidades ----
K.rnd=function(a,b){ return a+Math.random()*(b-a); };
K.ri=function(a,b){ return Math.floor(a+Math.random()*(b-a+1)); };
K.clamp=function(v,a,b){ return v<a?a:v>b?b:v; };
K.rr=function(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); };
K.text=function(ctx,t,x,y,size,col,align,font){ ctx.font=(size||24)+'px '+(font||'"Lilita One",system-ui,sans-serif'); ctx.textAlign=align||'center'; ctx.textBaseline='middle';
  ctx.lineWidth=Math.max(3,size/6); ctx.strokeStyle='rgba(0,0,0,.55)'; ctx.strokeText(t,x,y); ctx.fillStyle=col||'#fff'; ctx.fillText(t,x,y); };
K.hud=function(html){ var h=document.getElementById('hud'); if(h) h.innerHTML=html; };
K.share=function(text){ var url=location.origin+location.pathname; try{ if(navigator.share) navigator.share({text:text,url:url}); else { navigator.clipboard.writeText(text+' '+url); } }catch(e){} };
})();
