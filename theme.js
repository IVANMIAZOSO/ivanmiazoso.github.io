window.THEME={"fx": ["entrance", "float", "tilt"], "confetti": ["#ff006e", "#ffbe0b", "#8338ec", "#2ec4b6"], "game": false, "sound": false, "deco": ["🎮", "🚗", "🎁", "✨", "🧠", "🧮", "🎉"], "seasonal": null};

(function(){
  var C=window.THEME||{}; var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fx=C.fx||[];
  function ready(f){ if(document.readyState!=='loading') f(); else document.addEventListener('DOMContentLoaded',f); }
  ready(function(){
    // Entrada escalonada
    if(!RM && fx.indexOf('entrance')>=0){
      var els=[].slice.call(document.querySelectorAll('main .hero, main > .card, main > section, main > .pcfg, main > .cfg, main > .grid, main > h2'));
      els.forEach(function(el,i){ if(i>7) return; el.style.animationDelay=(i*0.07)+'s'; el.classList.add('tin'); });
    }
    // Confeti
    function confetti(n){
      if(RM) return;
      var cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
      var dpr=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*dpr; cv.height=innerHeight*dpr; cv.style.width=innerWidth+'px'; cv.style.height=innerHeight+'px';
      var x=cv.getContext('2d'); x.scale(dpr,dpr); var cols=C.confetti; var P=[];
      for(var i=0;i<(n||120);i++){ P.push({x:innerWidth/2+(Math.random()-.5)*innerWidth*.5,y:innerHeight*.35,vx:(Math.random()-.5)*11,vy:-Math.random()*11-4,r:Math.random()*6+4,c:cols[i%cols.length],a:Math.random()*6,va:(Math.random()-.5)*.3,s:Math.random()<.3}); }
      var t0=performance.now();
      (function step(t){ var e=(t-t0)/1000; x.clearRect(0,0,innerWidth,innerHeight);
        P.forEach(function(p){ p.vy+=.32; p.x+=p.vx; p.y+=p.vy; p.a+=p.va; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle=p.c; if(p.s){x.beginPath();x.arc(0,0,p.r/2,0,7);x.fill();} else x.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66); x.restore(); });
        if(e<2.6) requestAnimationFrame(step); else cv.remove(); })(t0);
    }
    window.themeConfetti=confetti;
    // Resultados que aparecen (pierden la clase hidden) → confeti
    var seen=new WeakSet();
    var targets=[].slice.call(document.querySelectorAll('.result,[id^="end"],[id^="res"],#result,#resultado'));
    targets=targets.filter(function(t){ return !targets.some(function(o){ return o!==t && o.contains(t); }); });
    function check(el){
      if(!el || el.classList.contains('hidden')) return;
      if(seen.has(el)) return; seen.add(el);
      if((el.textContent||'').trim().length<2) return;
      el.classList.remove('tpop'); void el.offsetWidth; if(!RM) el.classList.add('tpop');
      confetti(C.game?150:90);
    }
    if(targets.length && 'MutationObserver' in window){
      var mo=new MutationObserver(function(ms){ ms.forEach(function(m){ var el=m.target; if(el.nodeType===1){ targets.forEach(function(tg){ if(tg===el||tg.contains(el)) check(tg); }); } }); });
      targets.forEach(function(tg){ mo.observe(tg,{attributes:true,attributeFilter:['class'],childList:true,subtree:true,characterData:true}); });
    }
    // Resultados visibles desde el principio (calculadoras en vivo): confeti suave al pulsar calcular/generar
    if(targets.some(function(t){ return !t.classList.contains('hidden') && !t.closest('.hidden'); })){
      var fired=false;
      document.addEventListener('click',function(ev){ var b=ev.target.closest('button'); if(!b || fired) return;
        if(!/calcul|genera|sortea|crear|girar/i.test(b.textContent)) return; fired=true;
        setTimeout(function(){ confetti(70); },250); setTimeout(function(){ fired=false; },3000); });
    }
    // Contadores animados en resultados numéricos
    if(fx.indexOf('counters')>=0 && !RM){
      document.addEventListener('click',function(ev){
        var b=ev.target.closest('button'); if(!b) return;
        setTimeout(function(){
          document.querySelectorAll('.result .big, .result .kv div:nth-child(even)').forEach(function(el){
            if(el.closest('.hidden')) return;
            var txt=el.textContent, m=txt.match(/-?\d[\d.]*(,\d+)?/); if(!m || el.dataset.anim===txt) return;
            var num=parseFloat(m[0].replace(/\./g,'').replace(',','.')); if(!isFinite(num) || Math.abs(num)<1) return;
            var dec=(m[1]?m[1].length-1:0); el.dataset.anim=txt; var t0=performance.now(), dur=800;
            (function st(t){ var k=Math.min(1,(t-t0)/dur); k=1-Math.pow(1-k,3); var v=(num*k).toLocaleString('es-ES',{minimumFractionDigits:dec,maximumFractionDigits:dec});
              el.textContent=txt.replace(m[0],v); if(k<1) requestAnimationFrame(st); else { el.textContent=txt; } })(t0);
          });
        },60);
      });
    }
    // Clicker: número flotante + rebote
    if(fx.indexOf('clicker')>=0){
      var ch=document.getElementById('churro');
      if(ch){
        ch.style.transition='transform .08s';
        ch.addEventListener('pointerdown',function(e){
          if(!RM){ ch.animate([{transform:'scale(1)'},{transform:'scale(.86) rotate(-6deg)'},{transform:'scale(1.08) rotate(4deg)'},{transform:'scale(1)'}],{duration:260}); }
          var per=(document.getElementById('per')||{}).textContent||'1';
          var n=document.createElement('span'); n.className='tfloat-num'; n.textContent='+'+per+' 🥖';
          n.style.left=(e.clientX||innerWidth/2)+'px'; n.style.top=((e.clientY||innerHeight/2)-20)+'px'; document.body.appendChild(n); setTimeout(function(){n.remove();},950);
          if(SND.on) beep(520+Math.random()*120,.06,'triangle');
        });
      }
    }
    // Sonido opcional (desactivado por defecto) con botón de silencio
    var SND={on:false, ctx:null};
    function beep(f,d,type){ try{ SND.ctx=SND.ctx||new (window.AudioContext||window.webkitAudioContext)(); var o=SND.ctx.createOscillator(), g=SND.ctx.createGain(); o.type=type||'sine'; o.frequency.value=f; g.gain.value=.06; o.connect(g); g.connect(SND.ctx.destination); o.start(); g.gain.exponentialRampToValueAtTime(.0001,SND.ctx.currentTime+(d||.1)); o.stop(SND.ctx.currentTime+(d||.1)+.02);}catch(e){} }
    if(C.sound){
      var sb=document.createElement('button'); sb.type='button'; sb.className='t-sound secondary'; sb.setAttribute('aria-label','Activar o silenciar sonidos'); sb.textContent='🔇';
      sb.addEventListener('click',function(){ SND.on=!SND.on; sb.textContent=SND.on?'🔊':'🔇'; if(SND.on) beep(660,.1); });
      document.body.appendChild(sb);
    }
    // Decoración: partículas que caen (nieve) o emojis flotando en los bordes
    if(!RM){
      var layer=document.createElement('div'); layer.className='tfx'; layer.setAttribute('aria-hidden','true');
      var mobile=innerWidth<700;
      if(fx.indexOf('snow')>=0){
        var N=mobile?18:34;
        for(var i=0;i<N;i++){ var s=document.createElement('i'); s.textContent=Math.random()<.7?'❄':'•'; s.style.left=(Math.random()*100)+'vw'; s.style.fontSize=(Math.random()*10+8)+'px'; s.style.color='#fff'; s.style.animationDuration=(Math.random()*8+7)+'s'; s.style.animationDelay=(-Math.random()*12)+'s'; layer.appendChild(s); }
        document.body.appendChild(layer);
      }
    }
  });
})();
