
const $=id=>document.getElementById(id);
const DB={
 divertidos:{m:['Trasto','Pecas','Chispa','Bocata','Trufa','Gofre','Churro','Pistacho','Calcetín','Moflete','Bigotes','Pelusa','Ronquido','Terremoto','Cacahuete'],h:['Trasto','Pecas','Chispa','Galleta','Trufa','Nube','Chispi','Pistacha','Croqueta','Pelusa','Moflete','Canija','Lenteja','Burbuja','Piruleta','Magdalena']},
 elegantes:{m:['Duque','Conde','Lord','Gastón','Oliver','Teo','Bruno','Apolo','Dante','Salvador','León','Marqués','Hugo','Cairo'],h:['Duquesa','Condesa','Lady','Greta','Olivia','Coco','Bella','Atenea','Dalia','Salomé','Leona','Reina','Frida','Chanel']},
 comida:{m:['Taco','Sushi','Kiwi','Mango','Churro','Turrón','Bizcocho','Fideo','Nacho','Choco','Caramelo','Queso','Melón','Pan'],h:['Canela','Vainilla','Fresa','Mora','Nuez','Miel','Galleta','Cereza','Mandarina','Trufa','Nata','Canelita','Aceituna','Menta']},
 frikis:{m:['Yoda','Thor','Link','Mario','Spock','Gizmo','Neo','Pixel','Robot','Cometa','Astro','Cosmo','Fénix','Draco'],h:['Leia','Zelda','Peach','Trinity','Gizmo','Nova','Pixel','Estrella','Luna','Galaxia','Fénix','Draca','Andrómeda','Orión']},
 naturaleza:{m:['Río','Roble','Trueno','Bosque','Coco','Musgo','Sauce','Rayo','Pino','Cierzo','Volcán','Arrecife'],h:['Luna','Brisa','Selva','Duna','Flor','Amapola','Nube','Aurora','Iris','Azahar','Perla','Coral']}
};
const EMO={perro:'🐶',gato:'🐱',conejo:'🐰',pajaro:'🐦',otro:'🐹'};
let favs=[];try{favs=JSON.parse(localStorage.getItem('nm-favs')||'[]');}catch(e){favs=[];}
function pool(){const est=$('estilo').value,sx=$('sexo').value;const estilos=est==='todos'?Object.keys(DB):[est];let out=[];
 for(const e of estilos){if(sx==='m'||sx==='x')out.push(...DB[e].m);if(sx==='h'||sx==='x')out.push(...DB[e].h);}
 out=[...new Set(out)];const l=$('letra').value.trim().toUpperCase();if(l)out=out.filter(n=>n.toUpperCase().startsWith(l));return out;}
function gen(){const p=pool();for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]];}
 const pick=p.slice(0,12);const emo=EMO[$('tipo').value];
 $('out').innerHTML=pick.length?pick.map(n=>'<div class="nm-card"><span class="nm-emo">'+emo+'</span><b>'+n+'</b><button type="button" class="nm-heart" data-n="'+n+'" aria-label="Guardar '+n+'">'+(favs.includes(n)?'❤️':'🤍')+'</button></div>').join(''):'<p class="muted">No hay nombres que empiecen por esa letra con estos filtros. Prueba con otra letra o estilo.</p>';
 window.siteTrack&&siteTrack('gen');}
function renderFavs(){$('favs').innerHTML=favs.length?favs.map(n=>'<span class="nm-pill">'+n+' <button type="button" data-n="'+n+'" aria-label="Quitar '+n+'">×</button></span>').join(''):'Todavía no has guardado favoritos. Pulsa el corazón de un nombre.';
 $('favs').classList.toggle('muted',!favs.length);try{localStorage.setItem('nm-favs',JSON.stringify(favs));}catch(e){}}
$('out').addEventListener('click',e=>{const b=e.target.closest('.nm-heart');if(!b)return;const n=b.dataset.n;if(favs.includes(n))favs=favs.filter(x=>x!==n);else favs.push(n);b.textContent=favs.includes(n)?'❤️':'🤍';renderFavs();});
$('favs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;favs=favs.filter(x=>x!==b.dataset.n);renderFavs();document.querySelectorAll('.nm-heart').forEach(h=>{if(h.dataset.n===b.dataset.n)h.textContent='🤍';});});
$('clear').onclick=()=>{favs=[];renderFavs();document.querySelectorAll('.nm-heart').forEach(h=>h.textContent='🤍');};
$('gen').onclick=gen;['tipo','sexo','estilo'].forEach(id=>$(id).onchange=gen);$('letra').addEventListener('input',gen);
$('copy').onclick=async()=>{const t=[...document.querySelectorAll('#out .nm-card b')].map(b=>b.textContent).join(', ');if(!t)return;try{await navigator.clipboard.writeText(t);$('copy').textContent='¡Copiado!';setTimeout(()=>$('copy').textContent='📋 Copiar lista',1500);}catch(e){}};
renderFavs();gen();
