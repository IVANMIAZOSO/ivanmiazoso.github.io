
const $=id=>document.getElementById(id);
const W=['luna','mesa','río','nube','pino','faro','trigo','coche','cielo','pan','tigre','lago','vela','roca','mapa','sol','nieve','barco','flor','perla','tinta','viento','campo','puente','fuego','arena','isla','bosque','piano','cobre','jardín','plata','cometa','brisa','tulipán','molino','ámbar','delfín','sendero','volcán'];
function rnd(n){ const a=new Uint32Array(1); const lim=Math.floor(4294967296/n)*n; let x; do{crypto.getRandomValues(a); x=a[0];}while(x>=lim); return x%n; }
function gen(){ const L=+$('len').value; $('lv').textContent=L; let s='', bits=0;
  if($('frase').checked){ const k=Math.max(4,Math.round(L/4)); const p=[]; for(let i=0;i<k;i++) p.push(W[rnd(W.length)]); s=p.join('-'); if($('num').checked) s+='-'+(10+rnd(90)); bits=k*Math.log2(W.length); }
  else { let ch='abcdefghijkmnopqrstuvwxyz'; if($('may').checked) ch+='ABCDEFGHJKLMNPQRSTUVWXYZ'; if($('num').checked) ch+='23456789'; if($('sim').checked) ch+='!@#$%&*?-_+='; for(let i=0;i<L;i++) s+=ch[rnd(ch.length)]; bits=L*Math.log2(ch.length); }
  $('out').textContent=s; $('fuerza').textContent='Fortaleza aproximada: '+Math.round(bits)+' bits — '+(bits<50?'débil':bits<70?'aceptable':bits<90?'fuerte':'muy fuerte'); }
['len','may','num','sim','frase'].forEach(i=>$(i).oninput=gen); $('gen').onclick=()=>{gen();window.siteTrack&&siteTrack('gen');};
$('copy').onclick=async()=>{ try{await navigator.clipboard.writeText($('out').textContent); $('copy').textContent='✅ Copiada';}catch(e){prompt('Copia:',$('out').textContent);} setTimeout(()=>$('copy').textContent='📋 Copiar',1500); };
gen();
