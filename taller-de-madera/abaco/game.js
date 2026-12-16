// El Ábaco — mueve las cuentas para formar el número pedido. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COLS=4,NAMES=['millares','centenas','decenas','unidades'],COL=['#e63946','#2a9d8f','#e9c46a','#3a86ff'];
let state='menu',t=0,v,target,score,time,mode,a,b;
function q(){const mx=score<4?99:score<10?999:9999;mode=score>5&&Math.random()<.5?'suma':'num';if(mode==='suma'){a=K.ri(1,mx/2|0);b=K.ri(1,mx/2|0);target=a+b;}else target=K.ri(1,mx);v=[0,0,0,0];time=20;}
function reset(){score=0;q();state='play';}
const val=()=>v.reduce((s,x)=>s*10+x,0);
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);const c=Math.floor((p.x-60)/120);if(c<0||c>=COLS)return;if(p.y>210&&p.y<640){const up=p.y<425;const nv=K.clamp(v[c]+(up?1:-1),0,9);if(nv!==v[c]){v[c]=nv;K.tone(300+c*80+nv*20,.04,'triangle',.08);}if(val()===target){score++;K.sfx('win');K.burst(300,180,30,COL,220,.7,5);setTimeout(q,700);}}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('lose');const r=K.best('abaco',score);setTimeout(()=>K.menu({big:'🧮',title:score+' números',text:'Cada fila de cuentas subidas cuenta: unidades, decenas, centenas y millares. Era el '+target+'. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#f1e3cf';ctx.fillRect(0,0,600,860);if(!v)return;K.text(ctx,mode==='suma'?a+' + '+b+' = ?':'Forma el '+target,300,80,mode==='suma'?40:46,'#3d2314');K.text(ctx,'✔ '+score+' · ⏱ '+Math.ceil(time),300,140,22,'#5e3b1f');
  ctx.fillStyle='#7f5539';K.rr(ctx,40,190,520,470,20);ctx.fill();ctx.fillStyle='#f6e7d2';ctx.fillRect(60,210,480,430);ctx.fillStyle='rgba(127,85,57,.25)';ctx.fillRect(60,423,480,4);
  for(let c=0;c<COLS;c++){const x=120+c*120;ctx.fillStyle='#9c6644';ctx.fillRect(x-4,215,8,420);for(let i=0;i<9;i++){const up=i<v[c];const y=up?240+i*38:620-(8-i)*38;ctx.fillStyle=up?COL[c]:'#c8b6a6';ctx.beginPath();ctx.ellipse(x,y,38,16,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-10,y-5,12,5,0,0,7);ctx.fill();}
    K.text(ctx,v[c]+'',x,690,34,COL[c]);K.text(ctx,NAMES[c],x,725,15,'#5e3b1f');}
  K.text(ctx,'Tu número: '+val(),300,790,30,'#3d2314');K.text(ctx,'Toca arriba de una varilla para subir cuenta, abajo para bajarla',300,830,15,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🧮',title:'El Ábaco',text:'Forma el número que se pide subiendo cuentas en cada varilla: la de la derecha son las unidades, luego decenas, centenas y millares. Toca la mitad de arriba de una varilla para subir una cuenta y la de abajo para bajarla. Más adelante habrá sumas.',onPlay:reset,hint:'Toca las cuentas'});
window.__g={get state(){return state;},get target(){return target;},get v(){return v;}};
})();
