
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const WHO=['Mi vecino','Mi gato','Mi abuela','Mi primo','El conserje','Mi hermana','Un señor desconocido','Mi compañero de piso','El repartidor','Mi cuñado'];
const MID=['se quedó encerrado en el ascensor','confundió mis llaves con las suyas','se empeñó en enseñarme su colección de sellos','tuvo una crisis existencial en el rellano','se puso a hacer croquetas a las 7 de la mañana','organizó una reunión de comunidad sin avisar','perdió el móvil dentro de la lavadora','decidió que hoy era un buen día para mudarse','se desmayó con dignidad delante de mi puerta','me pidió ayuda urgente con el wifi'];
const S={
 tarde:[()=>`Perdona el retraso: ${pick(WHO).toLowerCase()} ${pick(MID)} y no podía irme sin ayudar.`,()=>`Salí con tiempo, pero ${pick(WHO).toLowerCase()} ${pick(MID)}. Ya voy corriendo.`,()=>`Me ha parado la guardia civil... para preguntarme si ${pick(['me sabía el camino','tenía hora','era yo el del coche rojo','quería un caramelo'])}. Casi llego.`,()=>`El GPS dijo "has llegado" en mitad de un campo de ${pick(['olivos','girasoles','coles'])}. Ya me estoy reubicando.`],
 plan:[()=>`Me encantaría ir, pero ${pick(WHO).toLowerCase()} ${pick(MID)} y se me ha complicado la tarde.`,()=>`Ya tengo el pijama puesto y mi sofá y yo hemos firmado un acuerdo de no separación.`,()=>`Mi horóscopo dice que hoy ${pick(['no cruce la ciudad','evite las multitudes','cuide mi energía','no tome decisiones'])}. Y le hago caso.`,()=>`Se me ha ${pick(['pinchado una rueda imaginaria','agotado la batería social','acabado el cupo de gente por hoy'])}. Otro día, prometido.`],
 trabajo:[()=>`Hoy no llego: ${pick(WHO).toLowerCase()} ${pick(MID)} y estoy esperando a que se resuelva.`,()=>`Me he levantado con la espalda en modo "no": prefiero no arriesgar. Recupero horas luego.`,()=>`Se me ha ${pick(['averiado el despertador','estropeado el coche','inundado el baño'])} y estoy esperando a que me llamen.`,()=>`Ayer comí algo que no era mío y hoy mi estómago exige respeto y baño.`],
 deberes:[()=>`Los hice, pero ${pick(WHO).toLowerCase()} ${pick(MID)} y se perdieron en el proceso.`,()=>`Mi impresora entró en huelga y mi perro aún no ha firmado el acuerdo de paz.`,()=>`Los tengo en la cabeza; es que no me han dado tiempo a pasarlos al papel.`,()=>`Estaban en el cuaderno de otra asignatura y me di cuenta justo ahora. Cosas que pasan.`],
 mensaje:[()=>`¡Perdona! Lo vi y pensé que ya te había contestado. Mi cerebro también tiene bugs.`,()=>`Se me quedó el móvil en modo avión... y yo en modo avestruz.`,()=>`Te iba a contestar, pero ${pick(WHO).toLowerCase()} ${pick(MID)} y se me fue el santo al cielo.`,()=>`Estaba escribiendo la respuesta perfecta y se me hizo de noche. Aquí la tienes: ¡hola!`]
};
let cur='';
function gen(){ cur=pick(S[$('sit').value])(); $('ex').textContent=cur; window.siteTrack&&siteTrack('gen'); }
$('gen').onclick=gen; $('sit').onchange=gen;
$('ex').onclick=$('copy').onclick=async()=>{ try{ await navigator.clipboard.writeText(cur); $('copy').textContent='¡Copiado! ✅'; setTimeout(()=>$('copy').textContent='📋 Copiar',1200);}catch(e){} window.siteTrack&&siteTrack('copy'); };
$('share').onclick=async()=>{ const t='🙈 '+cur+' · Más excusas:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
gen();
