
const $=id=>document.getElementById(id);
const eur=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const num=v=>{ const n=parseFloat(String(v).replace(',','.')); return isFinite(n)&&n>0?n:0; };
let modo='iguales', prop=0;
let people=[{n:'Ana',v:'',p:true},{n:'Luis',v:'',p:false},{n:'Marta',v:'',p:false}];
function renderPeople(){ const box=$('lista'); box.innerHTML='';
  people.forEach((p,i)=>{ const r=document.createElement('div'); r.className='prow';
    r.innerHTML=`<input type="text" value="${p.n.replace(/"/g,'&quot;')}" aria-label="Nombre persona ${i+1}" data-k="n"><input type="number" inputmode="decimal" min="0" step="0.01" placeholder="€" value="${p.v}" aria-label="Consumo de ${p.n}" data-k="v"><label class="pago"><input type="radio" name="pagador" ${p.p?'checked':''} data-k="p"> pagó</label><button type="button" class="del" aria-label="Quitar a ${p.n}" data-k="d">✕</button>`;
    r.querySelectorAll('input').forEach(inp=>{ const k=inp.dataset.k; if(k==='p'){ inp.onchange=()=>{ people.forEach(x=>x.p=false); p.p=true; calc(); }; } else { inp.oninput=()=>{ p[k]=inp.value; calc(); }; } });
    r.querySelector('[data-k=d]').onclick=()=>{ if(people.length<=1) return; const was=p.p; people.splice(i,1); if(was) people[0].p=true; renderPeople(); calc(); };
    box.appendChild(r); }); }
$('add').onclick=()=>{ people.push({n:'Persona '+(people.length+1),v:'',p:false}); renderPeople(); calc(); const ins=$('lista').lastChild.querySelector('input'); ins.focus(); ins.select(); };
function settle(bal){ // bal: [{n, b}] positivo = le deben
  const d=bal.filter(x=>x.b<-0.005).map(x=>({...x})).sort((a,b)=>a.b-b.b), c=bal.filter(x=>x.b>0.005).map(x=>({...x})).sort((a,b)=>b.b-a.b), out=[];
  let i=0,j=0; while(i<d.length&&j<c.length){ const amt=Math.min(-d[i].b,c[j].b); out.push(`${d[i].n} → ${c[j].n}: <b>${eur(amt)}</b>`); d[i].b+=amt; c[j].b-=amt; if(-d[i].b<0.005) i++; if(c[j].b<0.005) j++; }
  return out; }
function calc(){ const f=1+prop/100;
  if(modo==='iguales'){ const t=num($('total').value), n=Math.max(1,parseInt($('pers').value)||1); const tp=t*prop/100, tot=t+tp;
    $('r-cada').textContent=eur(tot/n); $('r-total').textContent=eur(tot); $('r-prop').textContent=eur(tp)+(prop?` (${String(prop).replace('.',',')} %)`:''); }
  else { const base=people.reduce((s,p)=>s+num(p.v),0), tot=base*f; const payer=people.find(p=>p.p)||people[0];
    $('r-pers').innerHTML=people.map(p=>`<div>${p.n||'Persona'}${p===payer?' <span class="muted">(pagó la cuenta)</span>':''}</div><div>${eur(num(p.v)*f)}</div>`).join('');
    $('r-total2').textContent=eur(tot);
    const bal=people.map(p=>({n:p.n||'Persona', b:(p===payer?tot:0)-num(p.v)*f}));
    const out=settle(bal); $('r-deudas').innerHTML = base===0 ? '<li class="muted">Escribe lo que consumió cada persona.</li>' : (out.length? out.map(x=>'<li>'+x+'</li>').join('') : '<li>✅ Nadie debe nada a nadie.</li>'); }
}
function setModo(m){ modo=m; document.querySelectorAll('#modo button').forEach(b=>b.classList.toggle('on',b.dataset.v===m));
  $('m-iguales').classList.toggle('hidden',m!=='iguales'); $('res-iguales').classList.toggle('hidden',m!=='iguales'); $('m-suyo').classList.toggle('hidden',m!=='suyo'); $('res-suyo').classList.toggle('hidden',m!=='suyo'); calc(); }
document.querySelectorAll('#modo button').forEach(b=>b.onclick=()=>setModo(b.dataset.v));
document.querySelectorAll('#prop button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#prop button').forEach(x=>x.classList.toggle('on',x===b)); const v=b.dataset.v; $('prop-x').classList.toggle('hidden',v!=='x'); prop = v==='x' ? num($('propx').value) : +v; calc(); });
$('propx').oninput=()=>{ prop=num($('propx').value); calc(); };
$('menos').onclick=()=>{ $('pers').value=Math.max(1,(parseInt($('pers').value)||1)-1); calc(); };
$('mas').onclick=()=>{ $('pers').value=(parseInt($('pers').value)||1)+1; calc(); };
['total','pers'].forEach(id=>$(id).addEventListener('input',calc));
$('share').onclick=async()=>{ let t;
  if(modo==='iguales') t=`🧾 Cuenta: ${$('r-total').textContent} → ${$('r-cada').textContent} por persona (${Math.max(1,parseInt($('pers').value)||1)} personas).`;
  else t='🧾 La cuenta:\n'+people.map(p=>`${p.n}: ${eur(num(p.v)*(1+prop/100))}`).join('\n')+($('r-deudas').innerText.trim()?'\n'+$('r-deudas').innerText.trim():'');
  t+='\nCalculado con Divide la Cuenta:';
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
renderPeople(); calc();
