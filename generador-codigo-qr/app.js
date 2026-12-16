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


if(window.qrcode&&qrcode.stringToBytesFuncs&&qrcode.stringToBytesFuncs['UTF-8'])qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
const F={
url:[['u','Dirección web','url','https://']],
text:[['x','Texto','area','Escribe lo que quieras']],
wifi:[['s','Nombre de la red (SSID)','text','MiCasa_WiFi'],['p','Contraseña','text',''],['e','Seguridad','sel',['WPA','WEP','nopass']],['h','Red oculta','chk']],
wa:[['n','Número con prefijo de país','tel','34600000000'],['m','Mensaje (opcional)','area','¡Hola!']],
vcard:[['fn','Nombre y apellidos','text',''],['org','Empresa (opcional)','text',''],['ph','Teléfono','tel',''],['em','Email','email',''],['web','Web (opcional)','url','']],
mail:[['to','Para (email)','email',''],['sub','Asunto','text',''],['b','Mensaje','area','']],
tel:[['n','Número de teléfono','tel','+34 600 000 000']],
sms:[['n','Número','tel',''],['m','Mensaje','area','']],
geo:[['la','Latitud','text','40.4168'],['lo','Longitud','text','-3.7038']]};
const V={url:{u:'https://ivanmiazoso.github.io/'},geo:{la:'40.4168',lo:'-3.7038'}};
let type='url';
const esc=s=>String(s||'').replace(/([\\;,:"])/g,'\\$1');
function val(k){const el=document.getElementById('f-'+k);return el?(el.type==='checkbox'?el.checked:el.value.trim()):'';}
function payload(){switch(type){
 case'url':{let u=val('u');if(u&&!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;return u;}
 case'text':return val('x');
 case'wifi':return val('s')?`WIFI:T:${val('e')};S:${esc(val('s'))};${val('e')!=='nopass'?'P:'+esc(val('p'))+';':''}${val('h')?'H:true;':''};`:'';
 case'wa':{const n=val('n').replace(/\D/g,'');return n?'https://wa.me/'+n+(val('m')?'?text='+encodeURIComponent(val('m')):''):'';}
 case'vcard':return val('fn')||val('ph')||val('em')?['BEGIN:VCARD','VERSION:3.0','FN:'+val('fn'),'N:'+(val('fn').split(/\s+/).slice(1).join(' ')+';'+val('fn').split(/\s+/)[0]),val('org')&&'ORG:'+val('org'),val('ph')&&'TEL:'+val('ph'),val('em')&&'EMAIL:'+val('em'),val('web')&&'URL:'+val('web'),'END:VCARD'].filter(Boolean).join('\n'):'';
 case'mail':{const q=[];if(val('sub'))q.push('subject='+encodeURIComponent(val('sub')));if(val('b'))q.push('body='+encodeURIComponent(val('b')));return val('to')||q.length?'mailto:'+val('to')+(q.length?'?'+q.join('&'):''):'';}
 case'tel':{const n=val('n').replace(/[^\d+]/g,'');return n?'tel:'+n:'';}
 case'sms':{const n=val('n').replace(/[^\d+]/g,'');return n?'SMSTO:'+n+':'+val('m'):'';}
 case'geo':{const a=parseFloat(val('la').replace(',','.')),b=parseFloat(val('lo').replace(',','.'));return isFinite(a)&&isFinite(b)&&Math.abs(a)<=90&&Math.abs(b)<=180?'geo:'+a+','+b:'';}}}
function renderFields(){const h=F[type].map(([k,l,t,ph])=>{const v=(V[type]||{})[k]||'';if(t==='area')return`<label>${l}<textarea id="f-${k}" placeholder="${ph||''}">${v}</textarea></label>`;if(t==='sel')return`<label>${l}<select id="f-${k}">${ph.map(o=>`<option value="${o}">${o==='nopass'?'Sin contraseña':o}</option>`).join('')}</select></label>`;if(t==='chk')return`<label class="chk"><input type="checkbox" id="f-${k}"> ${l}</label>`;return`<label>${l}<input id="f-${k}" type="${t}" placeholder="${ph||''}" value="${v}"></label>`;}).join('');$('#fields').innerHTML=h;$$('#fields input,#fields textarea,#fields select').forEach(e=>e.addEventListener('input',draw));}
function lum(hex){const c=[1,3,5].map(i=>parseInt(hex.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];}
let QR=null,anim=0,last='';
function build(){const data=payload();const emo=$('#emo').value.trim();let ecl=emo?'H':$('#ecl').value;if(!data){QR=null;return null;}for(let tn=0;tn<=40;tn++){try{const q=qrcode(tn,ecl);q.addData(data,'Byte');q.make();return q;}catch(e){if(tn===0)continue;if(/overflow|length/i.test(e+''))continue;return null;}}return null;}
function paint(ctx,size,prog){const fg=$('#fg').value,bg=$('#bg').value,shape=$('#shape').value,mar=+$('#mar').value,emo=$('#emo').value.trim();ctx.fillStyle=bg;ctx.fillRect(0,0,size,size);if(!QR)return;const n=QR.getModuleCount(),cell=size/(n+mar*2),o=mar*cell;ctx.fillStyle=fg;
 const isF=(r,c)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!QR.isDark(r,c))continue;if((r+c)/(2*n)>prog)continue;const x=o+c*cell,y=o+r*cell;if(isF(r,c)||shape==='sq'){ctx.fillRect(x,y,cell+.5,cell+.5);}else if(shape==='dot'){ctx.beginPath();ctx.arc(x+cell/2,y+cell/2,cell*.45,0,7);ctx.fill();}else{const rr=cell*.35;ctx.beginPath();ctx.moveTo(x+rr,y);ctx.arcTo(x+cell,y,x+cell,y+cell,rr);ctx.arcTo(x+cell,y+cell,x,y+cell,rr);ctx.arcTo(x,y+cell,x,y,rr);ctx.arcTo(x,y,x+cell,y,rr);ctx.fill();}}
 if(emo&&prog>=1){const s=cell*Math.max(5,Math.round(n*.2));ctx.fillStyle=bg;ctx.beginPath();ctx.arc(size/2,size/2,s*.62,0,7);ctx.fill();ctx.font=Math.round(s*.85)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(emo,size/2,size/2+s*.05);}}
function draw(){QR=build();const data=payload();const cv=$('#qr'),ctx=cv.getContext('2d');const key=data+'|'+$('#ecl').value+'|'+$('#emo').value;
 const fg=$('#fg').value,bg=$('#bg').value;const L1=lum(fg),L2=lum(bg);const ratio=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const w=$('#warn');
 if(!data){w.hidden=false;w.textContent='✏️ Rellena los datos para generar tu código QR.';}else if(!QR){w.hidden=false;w.textContent='⚠️ Hay demasiado texto para un código QR. Acórtalo.';}else if(L1>L2){w.hidden=false;w.textContent='⚠️ El dibujo es más claro que el fondo: muchos lectores no lo leerán.';}else if(ratio<4){w.hidden=false;w.textContent='⚠️ Poco contraste entre colores ('+ratio.toFixed(1)+':1). Usa un dibujo más oscuro.';}else w.hidden=true;
 $('#info').textContent=QR?`Versión ${(QR.getModuleCount()-17)/4} (${QR.getModuleCount()}×${QR.getModuleCount()} módulos) · ${data.length} caracteres · corrección ${$('#emo').value.trim()?'H':$('#ecl').value}`:'';
 if(key!==last&&QR){last=key;const t0=performance.now();cancelAnimationFrame(anim);const step=()=>{const p=Math.min(1,(performance.now()-t0)/600);paint(ctx,600,p);if(p<1)anim=requestAnimationFrame(step);else beep(880,40,'sine',.03);};step();}else paint(ctx,600,1);}
function svg(){if(!QR)return'';const fg=$('#fg').value,bg=$('#bg').value,shape=$('#shape').value,mar=+$('#mar').value,n=QR.getModuleCount(),S=n+mar*2;let p='';const isF=(r,c)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!QR.isDark(r,c))continue;const x=c+mar,y=r+mar;if(isF(r,c)||shape==='sq')p+=`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;else if(shape==='dot')p+=`<circle cx="${x+.5}" cy="${y+.5}" r=".45"/>`;else p+=`<rect x="${x}" y="${y}" width="1" height="1" rx=".35"/>`;}
 const emo=$('#emo').value.trim();let e='';if(emo){const s=Math.max(5,Math.round(n*.2));e=`<circle cx="${S/2}" cy="${S/2}" r="${s*.62}" fill="${bg}"/><text x="${S/2}" y="${S/2}" font-size="${s*.85}" text-anchor="middle" dominant-baseline="central">${emo.replace(/[<&]/g,'')}</text>`;}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="1000" height="1000" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${bg}"/><g fill="${fg}">${p}</g>${e}</svg>`;}
function dl(name,url){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}
function big(){const c=document.createElement('canvas');c.width=c.height=1200;paint(c.getContext('2d'),1200,1);return c;}
$('#png').onclick=()=>{if(!QR)return;dl('codigo-qr.png',big().toDataURL('image/png'));confetti(['#ff48b0','#0078bf','#ffe800']);window.siteTrack&&siteTrack('png');};
$('#svg').onclick=()=>{if(!QR)return;dl('codigo-qr.svg',URL.createObjectURL(new Blob([svg()],{type:'image/svg+xml'})));window.siteTrack&&siteTrack('svg');};
$('#cp').onclick=e=>{const b=e.currentTarget;if(!QR)return;big().toBlob(bl=>{if(navigator.clipboard&&window.ClipboardItem){navigator.clipboard.write([new ClipboardItem({'image/png':bl})]).then(()=>{b.textContent='✅ Copiada';setTimeout(()=>b.textContent='📋 Copiar imagen',1500);},()=>{b.textContent='No disponible';});}else b.textContent='No disponible';});};
const PAL=[['#1b1b3a','#fffaf0'],['#000000','#ffffff'],['#0078bf','#ffffff'],['#c2185b','#fff0f7'],['#1b5e20','#f1fff0'],['#4a148c','#fff8e1'],['#3e2723','#ffe800']];
$('#pal').innerHTML=PAL.map(([a,b])=>`<button type="button" title="${a} sobre ${b}" style="background:linear-gradient(135deg,${a} 50%,${b} 50%)" data-a="${a}" data-b="${b}"></button>`).join('');
$$('#pal button').forEach(b=>b.onclick=()=>{$('#fg').value=b.dataset.a;$('#bg').value=b.dataset.b;last='';draw();beep(600,40,'triangle',.03);});
['fg','bg','shape','ecl','emo','mar'].forEach(id=>$('#'+id).addEventListener('input',()=>{if(id!=='fg'&&id!=='bg')last='';draw();}));
$$('.types button').forEach(b=>b.onclick=()=>{type=b.dataset.t;$$('.types button').forEach(x=>x.classList.toggle('on',x===b));renderFields();last='';draw();beep(520,40,'square',.03);});
renderFields();draw();
