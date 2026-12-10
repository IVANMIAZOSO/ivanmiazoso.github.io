
const $=id=>document.getElementById(id);
const W={
epico:{a:['Sombra','Furia','Eterno','Letal','Tormenta','Infernal','Oscuro','Titan','Salvaje','Implacable','Fantasma','Glacial','Supremo','Cosmico','Rabioso'],n:['Dragon','Lobo','Halcon','Fenix','Espectro','Cazador','Guerrero','Trueno','Vikingo','Samurai','Centinela','Kraken','Titan','Rayo','Asesino']},
gracioso:{a:['Cuñado','Paquete','Sudoroso','Pelmazo','Fiambre','Torpe','Dormilon','Cansino','Pringao','Tostado','Crujiente','Lento','Manco','Patoso','Barato'],n:['Croqueta','Tortilla','Chorizo','Mondongo','Pepino','Churro','Calamar','Bocata','Gazpacho','Patata','Fartón','Lechuga','Tostada','Pijama','Chancla']},
tryhard:{a:['Alpha','Zero','Prime','Hyper','Apex','Nitro','Ultra','Elite','Rogue','Vortex','Toxic','Cyber','Strike','Hard','Quantum'],n:['Sniper','Reaper','Ghost','Viper','Hunter','Striker','Phantom','Raider','Blade','Wraith','Ninja','Crusher','Warden','Falcon','Storm']},
cute:{a:['Mini','Dulce','Suave','Pixel','Luna','Estrella','Pastel','Mochi','Nube','Brillante','Tierno','Choco','Fresa','Pompon','Neko'],n:['Gatito','Conejito','Panda','Osito','Pollito','Cupcake','Mariposa','Unicornio','Zorrito','Bunny','Galleta','Burbuja','Koala','Nutria','Patito']}};
let favs=JSON.parse(localStorage.getItem('nicks-fav')||'[]');
const pick=a=>a[Math.floor(Math.random()*a.length)];
function fmt(a,n,f,num){ let s; const x=a, y=n;
 if(f==='Pascal') s=x+y; else if(f==='snake') s=x.toLowerCase()+'_'+y.toLowerCase(); else if(f==='lower') s=(x+y).toLowerCase(); else s='xX_'+x+y+'_Xx';
 if(num&&f!=='xx') s+=Math.floor(Math.random()*99)+1; return s; }
function row(t,fav){ const li=document.createElement('li'); li.innerHTML='<span></span><button type="button"></button>'; li.firstChild.textContent=t;
 li.firstChild.onclick=async()=>{ try{await navigator.clipboard.writeText(t); li.firstChild.textContent=t+' ✅ copiado'; setTimeout(()=>li.firstChild.textContent=t,1200);}catch(e){} window.siteTrack&&siteTrack('copy'); };
 const b=li.lastChild; b.textContent=fav?'✕':(favs.includes(t)?'★':'☆'); b.setAttribute('aria-label',fav?'Quitar favorito':'Guardar favorito');
 b.onclick=()=>{ if(fav||favs.includes(t)) favs=favs.filter(z=>z!==t); else favs.push(t); localStorage.setItem('nicks-fav',JSON.stringify(favs)); renderFavs(); b.textContent=favs.includes(t)?'★':'☆'; if(fav) b.parentNode.remove(); };
 return li; }
function renderFavs(){ const u=$('favs'); u.innerHTML=''; favs.forEach(t=>u.appendChild(row(t,true))); $('nofav').style.display=favs.length?'none':''; }
function gen(){ const w=W[$('est').value], u=$('lista'); u.innerHTML=''; const seen=new Set();
 while(seen.size<8){ seen.add(fmt(pick(w.a),pick(w.n),$('fmt').value,$('num').checked)); } seen.forEach(t=>u.appendChild(row(t,false))); window.siteTrack&&siteTrack('gen'); }
$('gen').onclick=gen; ['est','fmt','num'].forEach(i=>$(i).addEventListener('change',gen)); renderFavs(); gen();
