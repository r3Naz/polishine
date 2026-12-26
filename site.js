(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var hoje=new Date();qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje.getDay())r.className="hoje"});
/* antes e depois */
qa(".ad").forEach(function(a){
 var r=q("input",a),on=false;
 function poe(v){v=Math.max(0,Math.min(100,v));r.value=v;r.setAttribute("aria-valuetext",Math.round(100-v)+"% depois");a.style.setProperty("--p",v+"%")}
 function rato(e){var b=a.getBoundingClientRect();poe((e.clientX-b.left)/b.width*100)}
 r.addEventListener("input",function(){poe(+r.value)});
 a.addEventListener("pointerdown",function(e){if(e.button)return;on=true;a.setPointerCapture(e.pointerId);if(e.pointerType==="mouse")e.preventDefault();rato(e)});
 a.addEventListener("pointermove",function(e){if(on)rato(e)});
 ["pointerup","pointercancel"].forEach(function(n){a.addEventListener(n,function(){on=false})});
 poe(50);
});
var f=q("#pedido");
if(f){
 var p2=function(n){return ("0"+n).slice(-2)};f.dia.min=hoje.getFullYear()+"-"+p2(hoje.getMonth()+1)+"-"+p2(hoje.getDate());
 var cx=qa("[name=servico]",f),quer=new URLSearchParams(location.search).get("servico");
 cx.forEach(function(c){if(c.value===quer)c.checked=true});
 var erro=function(c,id,x){q("#e-"+id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var ver={nome:function(){return erro(f.nome,"nome",f.nome.value.trim()?"":"Escreva o seu nome.")},
  carro:function(){return erro(f.carro,"carro",f.carro.value.trim()?"":"Escreva a marca e o modelo.")},
  servico:function(){var ok=cx.some(function(c){return c.checked});q("#e-servico").textContent=ok?"":"Escolha pelo menos uma opção.";return ok},
  dia:function(){var v=f.dia.value;return erro(f.dia,"dia",!v?"":v<f.dia.min?"Esse dia já passou.":new Date(v+"T12:00").getDay()===0?"Fechamos ao domingo. Escolha outro dia.":"")}};
 f.nome.addEventListener("change",ver.nome);f.carro.addEventListener("change",ver.carro);f.dia.addEventListener("change",ver.dia);cx.forEach(function(c){c.addEventListener("change",ver.servico)});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=["nome","carro","servico","dia"].filter(function(k){return !ver[k]()});
  if(mau.length){(mau[0]==="servico"?cx[0]:f[mau[0]]).focus();return}
  var l=["Olá! Chamo-me "+f.nome.value.trim()+" e queria um orçamento.","Veículo: "+f.carro.value.trim(),"Preciso de: "+cx.filter(function(c){return c.checked}).map(function(c){return c.nextElementSibling.textContent.toLowerCase()}).join("; ")];
  if(f.msg.value.trim())l.push("Estado: "+f.msg.value.trim());
  if(f.dia.value)l.push("Dia que me dava jeito: "+f.dia.value.split("-").reverse().join("/"));
  l.push("Vou juntar fotografias, se for preciso.");
  var u="https://wa.me/351911789161?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, ligue para o 911\u00a0789\u00a0161.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: PoliShine, Oldrões";i.src="https://www.google.com/maps?q=Polishine+Detalhe+Autom%C3%B3vel,+Av.+Central+de+Oldr%C3%B5es+1554,+4575-265&hl=pt-PT&z=16&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
