
const $=id=>document.getElementById(id);
let names=[], assign={}, seen=new Set(), current=null;
const norm=s=>s.trim().toLowerCase();
function rnd(n){ const a=new Uint32Array(1); crypto.getRandomValues(a); return a[0]%n; }
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function err(m){ $('err').textContent=m; $('err').classList.toggle('hidden',!m); }
function draw(N,ex){
  for(let t=0;t<5000;t++){
    const p=shuffle(N.slice());
    let ok=true;
    for(let i=0;i<N.length;i++){ const a=N[i], b=p[i]; if(a===b||ex.has(a+'|'+b)||ex.has(b+'|'+a)){ ok=false; break; } }
    if(ok){ const m={}; N.forEach((a,i)=>m[a]=p[i]); return m; }
  }
  return null; }
$('sortear').onclick=()=>{
  err('');
  const raw=$('nombres').value.split(/\n|,/).map(s=>s.trim()).filter(Boolean);
  const seenN=new Set(); names=[];
  for(const n of raw){ if(seenN.has(norm(n))){ err('Hay nombres repetidos: «'+n+'». Añade un apellido o inicial para distinguirlos.'); return; } seenN.add(norm(n)); names.push(n); }
  if(names.length<3){ err('Escribe al menos 3 participantes, uno por línea.'); return; }
  const ex=new Set(); const map={}; names.forEach(n=>map[norm(n)]=n);
  for(const line of $('excl').value.split(/\n/)){ if(!line.trim()) continue; const parts=line.split(/\s*[-–—\/]\s*|\s+y\s+/).map(s=>s.trim()).filter(Boolean);
    if(parts.length!==2){ err('No entiendo la exclusión «'+line+'». Usa el formato: Ana - Luis'); return; }
    const a=map[norm(parts[0])], b=map[norm(parts[1])];
    if(!a||!b){ err('En la exclusión «'+line+'» hay un nombre que no está en la lista de participantes.'); return; }
    ex.add(a+'|'+b); }
  assign=draw(names,ex);
  if(!assign){ err('Con esas exclusiones no hay ningún sorteo posible. Quita alguna exclusión.'); return; }
  seen=new Set(); renderList(); $('setup').classList.add('hidden'); $('reveal').classList.add('hidden'); $('pick').classList.remove('hidden');
  window.siteTrack&&siteTrack('sorteo'); $('pick').scrollIntoView({behavior:'smooth'}); };
function renderList(){ const box=$('lista'); box.innerHTML='';
  names.forEach(n=>{ const b=document.createElement('button'); b.type='button'; b.textContent=(seen.has(n)?'✓ ':'')+n; if(seen.has(n)) b.className='done';
    b.onclick=()=>{ if(seen.has(n)){ if(!confirm(n+' ya ha visto su resultado. ¿Volver a mostrarlo?')) return; } current=n;
      $('rv-who').textContent='Hola, '+n+' 👋'; $('rv-target').textContent='🎁 '+assign[n]; $('rv-hidden').classList.remove('hidden'); $('rv-shown').classList.add('hidden');
      $('pick').classList.add('hidden'); $('reveal').classList.remove('hidden'); $('reveal').scrollIntoView({behavior:'smooth'}); };
    box.appendChild(b); });
  if(seen.size===names.length){ const p=document.createElement('p'); p.className='note'; p.style.gridColumn='1/-1'; p.textContent='✅ Todos han visto su amigo invisible. ¡Que empiece la cuenta atrás para los regalos!'; box.appendChild(p); } }
$('rv-show').onclick=()=>{ $('rv-hidden').classList.add('hidden'); $('rv-shown').classList.remove('hidden'); };
$('rv-done').onclick=()=>{ seen.add(current); renderList(); $('reveal').classList.add('hidden'); $('pick').classList.remove('hidden'); };
$('reset').onclick=()=>{ if(!confirm('¿Hacer un sorteo nuevo? El actual se perderá.')) return; $('pick').classList.add('hidden'); $('setup').classList.remove('hidden'); };
