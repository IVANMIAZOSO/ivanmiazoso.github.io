
const $=id=>document.getElementById(id);
const TEXTS=[
 {title:"Los secretos del océano profundo", body:"Más del setenta por ciento de la superficie de nuestro planeta está cubierta por agua salada, pero apenas hemos cartografiado con precisión una pequeña fracción de las fosas abisales. A partir de los doscientos metros de profundidad la luz solar desaparece casi por completo y comienza una zona de penumbra donde la presión supera veinte veces la de la superficie. Sin embargo, lejos de ser un desierto vacío, el océano profundo alberga un ecosistema asombroso. Numerosas especies de peces, calamares y medusas producen su propia luz mediante reacciones químicas conocidas como bioluminiscencia, que emplean para atraer presas, comunicarse o confundir a los depredadores. En el fondo marino también existen chimeneas hidrotermales que expulsan agua a más de trescientos grados cargada de minerales; alrededor de ellas prosperan bacterias capaces de crear energía sin necesidad de sol, demostrando que la vida encuentra caminos inesperados incluso en los entornos más extremos de la Tierra.",
  q:[["¿A partir de qué profundidad desaparece casi por completo la luz solar?",["20 metros","200 metros","2.000 metros"],1],
     ["¿Cómo se llama la luz propia que producen algunas especies marinas?",["Fotosíntesis","Bioluminiscencia","Fosforescencia solar"],1],
     ["¿Qué expulsan las chimeneas hidrotermales del fondo marino?",["Agua helada y oxígeno","Agua muy caliente cargada de minerales","Lava sólida sin minerales"],1]]},
 {title:"Cómo consolida recuerdos la memoria", body:"Cada noche, mientras dormimos, nuestro cerebro realiza una tarea silenciosa pero decisiva: ordenar y archivar lo que hemos vivido durante el día. Durante las horas de vigilia, las experiencias recientes se almacenan de manera provisional en el hipocampo, una pequeña estructura situada en el interior del lóbulo temporal. Al entrar en las fases de sueño profundo, las neuronas reactivan esos patrones a gran velocidad y transfieren la información relevante hacia la corteza cerebral, donde queda integrada con conocimientos anteriores. Este proceso explica por qué repasar un temario y descansar bien suele dar mejores resultados que pasar la madrugada entera estudiando sin dormir. Además, el cerebro no guarda una copia literal como una cámara de vídeo, sino que reconstruye cada recuerdo a partir de fragmentos clave, emociones y contexto, lo que nos permite aprender reglas generales y aplicarlas a situaciones nuevas.",
  q:[["¿Dónde se almacenan de forma provisional las experiencias recientes?",["En el hipocampo","En el cerebelo","En la médula espinal"],0],
     ["¿Cuándo transfiere el cerebro la información relevante a la corteza?",["Al hacer ejercicio intenso","Durante el sueño profundo","Al despertar de golpe"],1],
     ["Según el texto, ¿cómo guarda el cerebro los recuerdos?",["Como un vídeo exacto sin cambios","Reconstruyéndolos con fragmentos clave y contexto","Solo mediante imágenes visuales"],1]]},
 {title:"El viaje del café por el mundo", body:"La historia del café comienza en las tierras altas de Etiopía, donde las plantas de cafeto crecían de forma silvestre mucho antes de convertirse en una bebida cotidiana. Según los relatos más antiguos, los primeros cultivos organizados y el hábito de tostar los granos se consolidaron en Yemen hacia el siglo quince, desde donde la infusión se extendió rápidamente por las ciudades del mundo árabe y las famosas casas de café de Estambul. En el siglo diecisiete los comerciantes europeos llevaron los granos a puertos como Venecia, Ámsterdam y Londres, donde las cafeterías se transformaron en lugares de debate sobre ciencia, literatura y negocios. Poco después, el cultivo viajó al continente americano y encontró climas ideales en las montañas de Colombia, Brasil y Centroamérica. Hoy es uno de los productos agrícolas más intercambiados del planeta y acompaña el comienzo de la jornada de millones de personas.",
  q:[["¿Dónde se sitúa el origen silvestre de las plantas de cafeto?",["En Brasil","En las tierras altas de Etiopía","En las islas de Grecia"],1],
     ["¿En qué siglo llegó el café a puertos europeos como Venecia o Londres?",["Siglo doce","Siglo diecisiete","Siglo veinte"],1],
     ["¿En qué se convirtieron las cafeterías europeas según el texto?",["En bibliotecas silenciosas","En lugares de debate sobre ciencia, literatura y negocios","En mercados exclusivos de especias"],1]]},
 {title:"Ingeniería para explorar otros mundos", body:"Enviar una sonda espacial a millones de kilómetros exige planificar cada detalle con años de antelación. Como las señales de radio viajan a la velocidad de la luz, una orden enviada desde la Tierra puede tardar desde varios minutos hasta horas en llegar a un planeta lejano, por lo que las naves modernas deben tomar decisiones autónomas durante maniobras críticas como el aterrizaje. Para ahorrar combustible, los ingenieros aprovechan la gravedad de otros planetas mediante maniobras de asistencia gravitatoria que aceleran la sonda y ajustan su trayectoria sin encender los motores. Los paneles solares funcionan bien en el sistema solar interior, pero más allá de Júpiter la luz del Sol es tan débil que las misiones suelen recurrir a generadores termoeléctricos. Gracias a estas soluciones, hemos obtenido imágenes detalladas de cráteres, anillos helados y lunas con océanos subterráneos.",
  q:[["¿Por qué las sondas modernas deben tomar decisiones autónomas al aterrizar?",["Porque no tienen antenas de radio","Porque la señal desde la Tierra tarda minutos u horas en llegar","Porque solo funcionan de noche"],1],
     ["¿Para qué sirve la asistencia gravitatoria de otros planetas?",["Para acelerar y ajustar la trayectoria ahorrando combustible","Para frenar la nave hasta detenerla","Para recargar los paneles solares"],0],
     ["¿Qué usan muchas misiones más allá de Júpiter cuando la luz solar es muy débil?",["Velas de viento","Generadores termoeléctricos","Baterías de agua salada"],1]]}
];
let idx=0, t0=0, elapsed=0, timerId=null, lastPpm=0, lastAcc=0;
const wCount=s=>s.trim().split(/s+/).length;
function showStage(id){ ['stage-intro','stage-read','stage-quiz','stage-res'].forEach(x=>$(x).classList.toggle('hidden',x!==id)); }
function pick(i){
  idx=i; if(timerId){ clearInterval(timerId); timerId=null; }
  document.querySelectorAll('#txt-pick button').forEach((b,k)=>b.classList.toggle('on',k===i));
  const w=wCount(TEXTS[i].body);
  $('meta-txt').textContent='Texto seleccionado: «'+TEXTS[i].title+'» ('+w+' palabras). Pulsa el botón y lee a tu ritmo habitual.';
  showStage('stage-intro');
}
document.querySelectorAll('#txt-pick button').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
$('btn-start').onclick=()=>{
  const t=TEXTS[idx], w=wCount(t.body);
  $('passage').textContent=t.body;
  $('live-words').textContent=w+' palabras';
  t0=performance.now();
  $('live-timer').textContent='00:00';
  timerId=setInterval(()=>{ const s=Math.floor((performance.now()-t0)/1000); $('live-timer').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); },250);
  showStage('stage-read');
  window.siteTrack&&siteTrack('start');
};
$('btn-done').onclick=()=>{
  if(timerId){ clearInterval(timerId); timerId=null; }
  elapsed=Math.max(1,(performance.now()-t0)/1000);
  const qs=TEXTS[idx].q;
  $('quiz-box').innerHTML=qs.map((q,qi)=>'<fieldset class="vl-q"><legend>'+(qi+1)+'. '+q[0]+'</legend>'+q[1].map((opt,oi)=>'<label class="vl-opt"><input type="radio" name="q'+qi+'" value="'+oi+'"> '+opt+'</label>').join('')+'</fieldset>').join('');
  showStage('stage-quiz');
};
$('btn-grade').onclick=()=>{
  const qs=TEXTS[idx].q; let ok=0;
  qs.forEach((q,qi)=>{ const sel=document.querySelector('input[name="q'+qi+'"]:checked'); if(sel && +sel.value===q[2]) ok++; });
  const w=wCount(TEXTS[idx].body);
  const ppm=Math.round(w/(elapsed/60));
  const acc=Math.round(ok/qs.length*100);
  const eff=Math.round(ppm*(ok/qs.length));
  lastPpm=ppm; lastAcc=acc;
  let lvl='Lectura pausada';
  if(ppm>=400) lvl='Lectura muy rápida 🚀';
  else if(ppm>=300) lvl='Lectura rápida ⚡';
  else if(ppm>=200) lvl='Ritmo medio adulto 👍';
  $('res-ppm').textContent=ppm+' PPM';
  $('res-desc').textContent=lvl+' · Tiempo: '+elapsed.toFixed(1)+' s · Comprensión: '+ok+'/'+qs.length+' ('+acc+' %) · Velocidad efectiva: '+eff+' PPM.';
  $('vl-fill').style.width=Math.min(100,Math.round(ppm/500*100))+'%';
  const minsBook=Math.round(75000/Math.max(60,ppm));
  const h=Math.floor(minsBook/60), m=minsBook%60;
  $('res-book').textContent='A este ritmo leerías un libro de 300 páginas (~75.000 palabras) en unas '+h+' h '+m+' min.';
  showStage('stage-res');
  window.siteTrack&&siteTrack('finish');
};
$('btn-retry').onclick=()=>pick((idx+1)%TEXTS.length);
$('share').onclick=async()=>{ const t='📖 He sacado '+lastPpm+' palabras por minuto ('+lastAcc+' % de comprensión) en el Test de Velocidad de Lectura:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} };
pick(0);
