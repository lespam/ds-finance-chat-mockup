// © 2026 Les (lespam). Todos los derechos reservados.
const $=s=>document.querySelector(s);
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch('data/respuesta.json').then(r=>r.json()).then(d=>{
  $('#q').value=d.pregunta;
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    const u=$('#userMsg');u.hidden=false;u.textContent=$('#q').value||d.pregunta;
    $('#answer').innerHTML=d.pasos.map(p=>`<section class="step"><img src="${esc(p.img)}" alt="${esc(p.alt)}"><h2 tabindex="-1">${esc(p.titulo)}</h2><p>${esc(p.texto)}</p></section>`).join('')+`<p class="note">${esc(d.nota)}</p>`;
    $('#answer .step h2').focus();
  });
});
