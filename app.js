// © 2026 Les (lespam). Todos los derechos reservados.
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch('data/respuesta.json').then(r=>r.json()).then(d=>{
  const ejemplos=[d.pregunta,'¿Qué es un fondo de emergencia?','¿Cómo leo mi estado de cuenta?'];
  $('#chips').innerHTML=ejemplos.map(t=>`<button type="button" class="chip">${esc(t)}</button>`).join('');
  $('#chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c){$('#q').value=c.textContent;$('#q').focus();}});
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    document.body.classList.add('chatting');
    const u=$('#userMsg');u.hidden=false;u.textContent=$('#q').value||d.pregunta;
    $('#answer').innerHTML=d.pasos.map(p=>`<section class="step"><figure><img src="${esc(p.img)}" alt="${esc(p.alt)}"><figcaption>${esc(p.etiqueta||'')}</figcaption></figure><h2 tabindex="-1">${esc(p.titulo)}</h2><p>${esc(p.texto)}</p><button type="button" class="listen" data-t="${esc(p.titulo+'. '+p.texto)}">🔊 Escuchar</button></section>`).join('')+`<p class="note">${esc(d.nota)}</p>`;
    $('#answer .step h2').focus();$('#q').value='';
  });
});
$('#newChat').addEventListener('click',()=>{document.body.classList.remove('chatting');$('#userMsg').hidden=true;$('#answer').innerHTML='';$('#q').focus();});
$('#menu').addEventListener('click',()=>{const o=$('#side').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o);});
document.addEventListener('click',e=>{
  const b=e.target.closest('.listen');if(!b||!('speechSynthesis' in window))return;
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.t);u.lang='es';u.rate=.85;speechSynthesis.speak(u);
});
