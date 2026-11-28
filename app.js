// © 2026 Les (lespam). Todos los derechos reservados.
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch('data/respuesta.json').then(r=>r.json()).then(d=>{
  const ejemplos=[d.pregunta,'¿Qué es un fondo de emergencia?','¿Cómo leo mi estado de cuenta?'];
  $('#chips').innerHTML=ejemplos.map(t=>`<button type="button" class="chip">${esc(t)}</button>`).join('');
  document.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c){$('#q').value=c.textContent;$('#q').focus();}});
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    document.body.classList.add('chatting');
    const u=$('#userMsg');u.hidden=false;u.textContent=$('#q').value||d.pregunta;
    const paso=p=>`<section class="step"><figure><img src="${esc(p.img)}" alt="${esc(p.alt)}"><figcaption>${esc(p.etiqueta||'')}</figcaption></figure><h2 tabindex="-1">${esc(p.titulo)}</h2><p>${esc(p.texto)}</p><button type="button" class="listen" data-t="${esc(p.titulo+'. '+p.texto)}">🔊 Escuchar</button></section>`;
    const c=d.comparacion;
    const comp=`<section class="step"><h2 tabindex="-1">${esc(c.titulo)}</h2><div class="cards">`+c.tarjetas.map(t=>`<article class="card"><img src="${esc(t.img)}" alt="${esc(t.alt)}"><h3>${esc(t.nombre)}</h3><p class="forma">${esc(t.forma)}</p><ul>`+t.filas.map(f=>`<li><span aria-hidden="true">${f[0]}</span> ${esc(f[1])}</li>`).join('')+`</ul></article>`).join('')+`</div><button type="button" class="listen" data-t="${esc(c.titulo+'. '+c.tarjetas.map(t=>t.nombre+': '+t.forma+'. '+t.filas.map(f=>f[1]).join('. ')).join('. '))}">🔊 Escuchar</button></section>`;
    const bot=`<section class="botq"><p><strong>${esc(d.pregunta_bot)}</strong></p><div class="chips left">`+d.respuestas_rapidas.map(t=>`<button type="button" class="chip">${esc(t)}</button>`).join('')+`</div><p class="more">Otras preguntas:</p><div class="chips left">`+d.sugerencias.map(t=>`<button type="button" class="chip alt">${esc(t)}</button>`).join('')+`</div></section>`;
    $('#answer').innerHTML=paso(d.pasos[0])+comp+paso(d.pasos[1])+`<p class="note">${esc(d.nota)}</p>`+bot;
    $('#answer .step h2').focus();$('#q').value='';
  });
});
$('#newChat').addEventListener('click',()=>{document.body.classList.remove('chatting');$('#userMsg').hidden=true;$('#answer').innerHTML='';$('#q').focus();});
$('#menu').addEventListener('click',()=>{const o=$('#side').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o);});
document.addEventListener('click',e=>{
  const b=e.target.closest('.listen');if(!b||!('speechSynthesis' in window))return;
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.t);u.lang='es';u.rate=.85;speechSynthesis.speak(u);
});
