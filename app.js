// © 2026 Les (lespam). Todos los derechos reservados.
const $=s=>document.querySelector(s);
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch('data/respuesta.json').then(r=>r.json()).then(d=>{
  $('#q').value=d.pregunta;
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    const u=$('#userMsg');u.hidden=false;u.textContent=$('#q').value||d.pregunta;
    $('#answer').innerHTML=d.pasos.map(p=>`<section class="step"><figure><img src="${esc(p.img)}" alt="${esc(p.alt)}"><figcaption>${esc(p.etiqueta||"")}</figcaption></figure><h2 tabindex="-1">${esc(p.titulo)}</h2><p>${esc(p.texto)}</p><button type="button" class="listen" data-t="${esc(p.titulo+". "+p.texto)}">🔊 Escuchar</button></section>`).join('')+`<p class="note">${esc(d.nota)}</p>`;
    $('#answer .step h2').focus();
  });
});

document.addEventListener('click',e=>{
  const b=e.target.closest('.listen');if(!b||!('speechSynthesis' in window))return;
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.t);u.lang='es';u.rate=.85;speechSynthesis.speak(u);
});
