/* utilidades comunes */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(cols,n){ if(RM) return; const cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
  const d=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*d; cv.height=innerHeight*d; const x=cv.getContext('2d'); x.scale(d,d);
  const P=[]; for(let i=0;i<(n||140);i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  let t=0; (function f(){ x.clearRect(0,0,innerWidth,innerHeight); P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<170) requestAnimationFrame(f); else cv.remove(); })(); }
async function shareText(t,btn){ try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(t); if(btn){ const o=btn.innerHTML; btn.innerHTML='✅ ¡Copiado!'; setTimeout(()=>btn.innerHTML=o,1800);} }catch(e){ prompt('Copia el texto:',t); } }
function waLink(t){ return 'https://wa.me/?text='+encodeURIComponent(t); }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function dayNum(){ const d=new Date(); return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5); }
let _ac=null; function beep(f=660,ms=120,type='sine',vol=.08){ try{ _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const o=_ac.createOscillator(),g=_ac.createGain(); o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(_ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,_ac.currentTime+ms/1000);o.stop(_ac.currentTime+ms/1000+.02);}catch(e){} }
function shuffle(a,r=Math.random){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }


(function(){"use strict";
var DECK={
  amigos:{v:["¿Cuál ha sido la excusa más absurda que has usado para no salir de casa?","¿Qué canción te sabes entera pero te da vergüenza admitirlo?","¿A qué persona de esta sala llamarías primero si te quedaras sin batería en otra ciudad?","¿Cuál es el mensaje más raro que has enviado por error al grupo equivocado?","¿Qué hábito raro tienes cuando crees que nadie te está mirando?","¿Qué comida que odia casi todo el mundo te encanta en secreto?","¿Cuál ha sido tu mayor metedura de pata en un examen o en el trabajo?","¿Qué película te hizo llorar y fingiste que solo se te había metido algo en el ojo?","¿Cuál fue la compra más inútil que hiciste por internet de madrugada?","¿Si pudieras borrar un recuerdo embarazoso de tu adolescencia, cuál sería?","¿Quién de los presentes sobreviviría menos días en una isla desierta y por qué?","¿Cuál es la mentira piadosa más grande que has dicho este año?","¿Qué superpoder ridículo pero práctico elegirías tener?","¿Has fingido alguna vez que te gustaba un regalo delante de quien te lo dio?","¿Qué red social te quitarías primero si te pagaran 500 € por dejarla un mes?","¿Cuál es tu talento oculto más inútil?"],r:["Habla con acento de presentador de telediario durante las próximas 2 rondas.","Imita el sonido de 3 animales distintos hasta que el grupo los adivine todos.","Haz 10 sentadillas mientras recitas los meses del año al revés.","Deja que el jugador de tu derecha elija una palabra prohibida que no podrás decir en 3 turnos.","Canta el estribillo de tu canción favorita haciendo como si llevaras un micrófono invisible.","Cuenta un chiste malo intentando no reírte ni un segundo.","Haz tu mejor pose de estatua famosa y mantenla 15 segundos sin pestañear.","Envía un emoji aleatorio al último chat familiar que tengas (sin contexto).","Describe tu día de hoy usando solo palabras que empiecen por la letra P o S.","Haz de narrador deportivo contando cómo bebe agua el jugador de tu izquierda.","Baila 15 segundos una canción imaginaria sin música.","Haz un cumplido exagerado y épico a cada persona de la sala.","Intenta tocarte la nariz con la lengua o, si no puedes, haz 5 saltos de estrella.","Inventa en 10 segundos un eslogan publicitario para un calcetín perdido.","Equilibra un objeto ligero en la cabeza durante 15 segundos.","Habla susurrando como en una película de espías hasta tu próximo turno."]},
  suave:{v:["¿Cuál es tu viaje soñado si el presupuesto no importara?","¿Qué plato podrías comer tres días seguidos sin cansarte?","¿Cuál fue tu dibujo animado favorito de pequeño?","¿Prefieres playa de verano o cabaña en la montaña con nieve?","¿Qué idioma te gustaría aprender de golpe mañana mismo?","¿Cuál es la mejor serie que has visto últimamente?","¿Madrugador convencido o persona de trasnochar?","¿Qué canción te pone de buen humor al instante?","¿Cuál ha sido el mejor concierto o evento al que has ido?","¿Si pudieras cenar con cualquier personaje histórico, a quién elegirías?","¿Qué deporte te gustaría probar aunque nunca lo hayas practicado?","¿Cuál es tu estación del año favorita y por qué?","¿Qué libro o película recomendarías a ojos cerrados?","¿Qué olor te recuerda inmediatamente a tu infancia?","¿Cuál es tu plan perfecto de domingo por la tarde?"],r:["Dibuja en el aire un objeto y deja que los demás adivinen qué es en 20 segundos.","Di el abecedario lo más rápido que puedas sin equivocarte.","Aplaude con un ritmo inventado y haz que todo el grupo lo repita.","Haz una recomendación sincera de película o canción en 15 segundos.","Choca los cinco con todos los jugadores usando la mano izquierda.","Cuenta una anécdota divertida que te haya pasado en unas vacaciones.","Imita la risa de un villano de dibujos animados.","Haz 3 cumplidos genuinos a la persona que tengas enfrente.","Di 5 países que empiecen por la letra C en menos de 10 segundos.","Mantén el equilibrio sobre un solo pie durante 20 segundos.","Tararea una canción conocida hasta que alguien la adivine.","Inventa un saludo secreto nuevo con el jugador de tu derecha.","Di tres cosas por las que estés agradecido hoy.","Haz un brindis solemne con agua por el grupo.","Cuenta hasta 20 alternando voz grave y voz aguda."]},
  pareja:{v:["¿Qué fue lo primero que te llamó la atención de mí cuando nos conocimos?","¿Cuál es tu recuerdo favorito de los dos juntos hasta hoy?","¿Qué pequeña manía mía te hace gracia en secreto?","¿Qué plan improvisado te encantaría que hiciéramos este fin de semana?","¿Cuál ha sido el mejor regalo que te he hecho?","¿En qué momento supiste que hacíamos buen equipo?","¿Qué canción te recuerda siempre a nosotros?","¿Qué destino romántico te gustaría visitar juntos algún día?","¿Cuál es la comida que mejor cocino o mejor elegimos pedir?","¿Qué cualidad mía admiras más cuando estamos pasando un día difícil?","¿Qué foto nuestra es tu favorita y por qué?","¿Si pudiéramos repetir una cita exacta desde el principio, cuál elegirías?","¿Qué costumbre de pareja te gustaría que no perdiéramos nunca?","¿Cuál es el detalle pequeño que más te alegra el día?","¿Qué aventura o reto nos queda pendiente por tachar de nuestra lista?"],r:["Dedícame un cumplido de película mirándome a los ojos sin reírte durante 10 segundos.","Prepara o sirve la próxima bebida como si fueras un camarero de cinco estrellas.","Baila conmigo un vals imaginario de 20 segundos en mitad de la habitación.","Describe nuestra primera cita como si fuera el tráiler de una comedia romántica.","Dame un masaje de hombros de 30 segundos.","Elige la próxima canción que sonará ahora mismo y cántame una estrofa.","Hazme reír en menos de 20 segundos usando solo gestos sin hablar.","Escribe una nota corta con un plan para nuestra próxima cita.","Imita cómo hablo cuando tengo mucha hambre o sueño.","Tómate una foto divertida conmigo poniendo la cara más dramática posible.","Adivina mi comida, color y película favorita: si fallas una, das un abrazo de 15 segundos.","Inventa un apodo cariñoso nuevo y úsalo durante las próximas 3 rondas.","Haz una mini poesía improvisada de 4 versos sobre nosotros.","Elige qué película veremos la próxima vez sin discutir.","Dame un abrazo de oso durante 10 segundos seguidos."]},
  familia:{v:["¿Cuál es la comida casera de la familia que más te gusta?","¿Qué travesura de pequeño todavía recuerdas con una sonrisa?","¿Cuál ha sido el viaje familiar más divertido que hemos hecho?","¿Qué juego de mesa se te da mejor y en cuál pierdes siempre?","¿Si pudieras tener cualquier mascota exótica, cuál elegirías?","¿Quién cuenta los chistes más malos en las reuniones familiares?","¿Qué tradición familiar te gustaría mantener siempre?","¿Cuál es tu postre favorito en celebraciones?","¿Qué profesión soñabas tener cuando eras niño?","¿Qué película podríamos ver todos juntos sin discutir?","¿Cuál fue el día más gracioso que recuerdas en casa?","¿Qué receta familiar te gustaría aprender a cocinar?","¿A qué época del pasado te gustaría viajar en familia?","¿Quién tarda más en prepararse antes de salir de casa?","¿Qué canción pondrías para animar una comida familiar?"],r:["Imita a un animal de la granja y haz que el más joven de la sala lo adivine.","Camina como un pingüino desde tu silla hasta la pared y vuelve.","Di un trabalenguas rápido tres veces seguidas.","Haz una cara graciosa y mantenla mientras todos cuentan hasta 5.","Nomina a dos familiares para que choquen las manos haciendo una pirueta.","Tararea la sintonía de una película infantil hasta que alguien acierte.","Cuenta 3 cosas buenas que hayan pasado esta semana.","Haz 5 saltos en el sitio diciendo el nombre de 5 frutas distintas.","Imita cómo camina un robot sin pilas durante 10 segundos.","Aplaude con los pies o haz ritmo sobre la mesa durante 10 segundos.","Inventa el nombre de un nuevo plato familiar con tres ingredientes raros.","Haz una reverencia de rey o reina a cada persona de la mesa.","Dibuja un sol en el aire con el codo.","Di 4 ciudades en 8 segundos sin repetir.","Canta Cumpleaños feliz con voz de ópera."]}
};
var COLORS=["#ff3e6c","#00b4d8","#ffd166","#9d4edd","#10b981","#f97316","#3b82f6","#ec4899"];
var players=[{name:"Alex",pts:0},{name:"Lucía",pts:0},{name:"Mateo",pts:0},{name:"Sofía",pts:0}];
var mode="amigos",angle=0,spinning=false,currentIdx=-1,soundOn=true,used={v:new Set(),r:new Set()},customCards=[];
try{customCards=JSON.parse(localStorage.getItem("vr_custom_v1")||"[]");}catch(e){}
var actx=null;
function beep(freq,dur){if(!soundOn)return;try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();var o=actx.createOscillator(),g=actx.createGain();o.type="triangle";o.frequency.value=freq;g.gain.setValueAtTime(0.12,actx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,actx.currentTime+dur);o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+dur);}catch(e){}}
var cv=document.getElementById("wheel"),ctx=cv.getContext("2d");
function drawWheel(){
  var W=cv.width,R=W/2,cx=R,cy=R;ctx.clearRect(0,0,W,W);
  var items=players.length?players.map(function(p){return p.name;}):["Verdad","Reto","Verdad","Reto","Sorpresa","Reto"];
  var n=items.length,arc=Math.PI*2/n;
  for(var i=0;i<n;i++){
    var a0=angle+i*arc-Math.PI/2,a1=a0+arc;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R-4,a0,a1);ctx.closePath();
    ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();ctx.strokeStyle="#160b2c";ctx.lineWidth=3;ctx.stroke();
    ctx.save();ctx.translate(cx,cy);ctx.rotate(a0+arc/2);ctx.fillStyle="#fff";ctx.font="800 17px Nunito,sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";ctx.shadowColor="rgba(0,0,0,.45)";ctx.shadowBlur=4;ctx.fillText(items[i].slice(0,13),R-20,0);ctx.restore();
  }
  ctx.beginPath();ctx.arc(cx,cy,26,0,Math.PI*2);ctx.fillStyle="#160b2c";ctx.fill();ctx.lineWidth=4;ctx.strokeStyle="#ffd166";ctx.stroke();
  ctx.fillStyle="#ffd166";ctx.font="700 18px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("★",cx,cy+1);
}
function renderPlayers(){
  var el=document.getElementById("plist");
  if(!players.length){el.innerHTML='<small style="color:#cbb8eb">Sin jugadores: la ruleta sorteará Verdad / Reto.</small>';drawWheel();return;}
  el.innerHTML=players.map(function(p,i){return '<span class="pchip">'+p.name+' <b>'+p.pts+'</b><button type="button" data-del="'+i+'" aria-label="Quitar">×</button></span>';}).join("");
  drawWheel();
}
function pickCard(kind){
  var k=kind==="s"?(Math.random()<0.5?"v":"r"):kind;
  var base=DECK[mode][k].concat(customCards.filter(function(c){return c.t===k;}).map(function(c){return c.txt;}));
  if(used[k].size>=base.length)used[k].clear();
  var avail=base.filter(function(_,i){return !used[k].has(i);});
  var chosen=avail[Math.floor(Math.random()*avail.length)];
  used[k].add(base.indexOf(chosen));
  var tag=document.getElementById("prompt-tag");tag.className="prompt-tag"+(k==="r"?" reto":"");
  tag.textContent=(k==="r"?"⚡ RETO · ":"💬 VERDAD · ")+mode.toUpperCase();
  document.getElementById("prompt-txt").textContent=chosen;beep(k==="r"?520:420,0.14);
}
document.getElementById("spin-btn").onclick=function(){
  if(spinning)return;spinning=true;document.getElementById("spin-btn").disabled=true;
  var start=angle,extra=Math.PI*2*(4+Math.random()*3)+Math.random()*Math.PI*2,dur=2400,t0=performance.now(),lastSeg=-1,n=players.length||6;
  function step(now){
    var p=Math.min(1,(now-t0)/dur),ease=1-Math.pow(1-p,3);angle=start+extra*ease;
    var norm=(((-angle)%(Math.PI*2))+Math.PI*2)%(Math.PI*2),seg=Math.floor(norm/(Math.PI*2/n))%n;
    if(seg!==lastSeg){lastSeg=seg;beep(260+seg*25,0.04);}drawWheel();
    if(p<1)requestAnimationFrame(step);
    else{spinning=false;document.getElementById("spin-btn").disabled=false;beep(660,0.18);
      if(players.length){currentIdx=seg;document.getElementById("turn-name").textContent="👉 "+players[seg].name;}
      else{currentIdx=-1;var lbl=["Verdad","Reto","Verdad","Reto","Sorpresa","Reto"][seg];document.getElementById("turn-name").textContent="🎯 "+lbl;pickCard(lbl==="Verdad"?"v":lbl==="Reto"?"r":"s");}
    }
  }
  requestAnimationFrame(step);
};
document.getElementById("btn-v").onclick=function(){pickCard("v");};
document.getElementById("btn-r").onclick=function(){pickCard("r");};
document.getElementById("btn-s").onclick=function(){pickCard("s");};
document.getElementById("act-ok").onclick=function(){if(currentIdx>=0&&players[currentIdx]){players[currentIdx].pts++;renderPlayers();beep(780,0.14);}pickCard("s");};
document.getElementById("act-skip").onclick=function(){pickCard(document.getElementById("prompt-tag").classList.contains("reto")?"r":"v");};
document.getElementById("act-copy").onclick=function(){var t=document.getElementById("prompt-txt").textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){var b=document.getElementById("act-copy");b.textContent="✓ Copiado";setTimeout(function(){b.textContent="📋 Copiar";},1400);});};
document.getElementById("modes").addEventListener("click",function(e){var b=e.target.closest("button[data-m]");if(!b)return;document.querySelectorAll("#modes button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");mode=b.dataset.m;used.v.clear();used.r.clear();});
document.getElementById("p-add").onclick=function(){var inp=document.getElementById("p-in"),name=inp.value.trim();if(!name)return;players.push({name:name,pts:0});inp.value="";renderPlayers();};
document.getElementById("p-in").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();document.getElementById("p-add").click();}});
document.getElementById("plist").addEventListener("click",function(e){var b=e.target.closest("button[data-del]");if(!b)return;players.splice(Number(b.dataset.del),1);currentIdx=-1;renderPlayers();});
document.getElementById("c-add").onclick=function(){var t=document.getElementById("c-type").value,txt=document.getElementById("c-txt").value.trim();if(!txt)return;customCards.push({t:t,txt:txt});try{localStorage.setItem("vr_custom_v1",JSON.stringify(customCards));}catch(e){}document.getElementById("c-txt").value="";document.getElementById("c-info").textContent="✓ Guardado ("+customCards.length+" personalizados en tu baraja).";};
document.getElementById("snd-btn").onclick=function(){soundOn=!soundOn;document.getElementById("snd-btn").textContent=soundOn?"🔊 Sonido: ON":"🔇 Sonido: OFF";};
renderPlayers();
})();
