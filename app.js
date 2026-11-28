// © 2026 Les (lespam). Todos los derechos reservados.
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion:reduce)').matches?0:ms));
let D,busy=false;
const log=()=>$('#log');
function userMsg(t){log().insertAdjacentHTML('beforeend',`<div class="msg user">${esc(t)}</div>`);scroll()}
function scroll(){const l=log().lastElementChild;if(l)l.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function botMsg(m){
  const cards=m.tarjetas?`<div class="cards">`+m.tarjetas.map(t=>`<article class="card"><img src="${esc(t.img)}" alt="${esc(t.alt)}"><h3>${esc(t.nombre)}</h3><p class="forma">${esc(t.forma)}</p><ul>`+t.filas.map(f=>`<li><span aria-hidden="true">${f[0]}</span> ${esc(f[1])}</li>`).join('')+`</ul></article>`).join('')+`</div>`:'';
  const voz=m.tarjetas?m.texto+'. '+m.tarjetas.map(t=>t.nombre+': '+t.forma+'. '+t.filas.map(f=>f[1]).join('. ')).join('. '):m.texto;
  const img=m.img?`<figure><img src="${esc(m.img)}" alt="${esc(m.alt||'')}"><figcaption>${esc(m.etiqueta||'')}</figcaption></figure>`:'';
  log().insertAdjacentHTML('beforeend',`<div class="msg bot${m.tarjetas?' wide':''}"><span class="av" aria-hidden="true">$</span><div class="bub">${img}<p>${esc(m.texto)}</p>${cards}<button type="button" class="listen" data-t="${esc(voz)}" aria-label="Escuchar este mensaje">🔊</button></div></div>`);scroll();
}
async function bot(nodo){
  busy=true;
  document.querySelectorAll('.opts').forEach(e=>e.remove());
  for(const m of nodo.mensajes){
    log().insertAdjacentHTML('beforeend','<div class="msg bot typing" aria-hidden="true"><span class="av">$</span><div class="bub"><span class="dots"><i></i><i></i><i></i></span></div></div>');scroll();
    await sleep(700);log().querySelector('.typing').remove();botMsg(m);await sleep(250);
  }
  const ops=nodo.opciones;
  if(nodo.pregunta){botMsg({texto:nodo.pregunta});}
  log().insertAdjacentHTML('beforeend',`<div class="opts" role="group" aria-label="Elige una respuesta">`+ops.map(o=>`<button type="button" class="chip" data-n="${esc(o[1])}">${esc(o[0])}</button>`).join('')+`</div>`);scroll();
  busy=false;
}
function ir(texto,nodoId){
  if(busy)return;userMsg(texto);
  const n=nodoId&&D.nodos[nodoId];
  if(n)return bot(n);
  const hit=Object.entries(D.nodos).find(([,v])=>v.opciones.some(o=>o[0]===texto));
  bot({mensajes:[{texto:D.generico}],opciones:(D.nodos.jefe.opciones.concat([["Trabajo por mi cuenta","propio"]]).slice(0,2))});
}
function start(texto){
  document.body.classList.add('chatting');log().innerHTML='';
  userMsg(texto||D.pregunta);
  bot(D.inicio);
}
fetch('data/respuesta.json').then(r=>r.json()).then(d=>{
  D=d;
  const ej=[d.pregunta,'¿Qué es un fondo de emergencia?','¿Cómo leo mi estado de cuenta?'];
  $('#chips').innerHTML=ej.map(t=>`<button type="button" class="chip ej">${esc(t)}</button>`).join('');
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();const t=$('#q').value.trim();$('#q').value='';
    if(!document.body.classList.contains('chatting'))return start(t&&t!==d.pregunta&&!/1099|W-2/i.test(t)?t:d.pregunta);
    ir(t||'…');
  });
});
document.addEventListener('click',e=>{
  const c=e.target.closest('.chip');
  if(c&&c.classList.contains('ej')){$('#q').value=c.textContent;start(c.textContent===D.pregunta?D.pregunta:c.textContent);$('#q').value='';return}
  if(c&&c.dataset.n){ir(c.textContent,c.dataset.n);return}
  const b=e.target.closest('.listen');
  if(b&&'speechSynthesis' in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.t);u.lang='es';u.rate=.85;speechSynthesis.speak(u)}
});
$('#newChat').addEventListener('click',()=>{document.body.classList.remove('chatting');log().innerHTML='';$('#q').focus()});
$('#menu').addEventListener('click',()=>{const o=$('#side').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)});
