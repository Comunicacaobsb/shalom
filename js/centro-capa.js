/* Capa da página do centro: aplica título, frase e foto que vêm do painel.
   Com foto, ela aparece no vão da porta; sem foto, a porta sai e entra a cena do centro.
   Carrega logo depois da capa, sem defer, para mostrar de imediato a última capa salva
   no aparelho; js/centro.js confere depois com o banco. */
(function () {
  "use strict";
  var capa = document.querySelector("[data-capa]");
  if (!capa) return;
  function parte(nome) { return capa.querySelector("[data-capa-" + nome + "]"); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function mostrar(comFoto) {
    parte("porta").hidden = !comFoto;
    parte("cena").hidden = comFoto;
  }

  window.shalomCapa = function (c) {
    var h1 = parte("titulo"), frase = parte("frase"), vao = parte("foto");
    if (c.titulo && h1) h1.innerHTML = esc(c.titulo).replace(/\n/g, "<br>");
    if (c.subtitulo && frase) frase.textContent = c.subtitulo;
    if (!vao) return;
    var img = vao.querySelector("img");
    if (!c.imagem) { if (img) img.remove(); mostrar(false); return; }
    if (!img) { img = document.createElement("img"); img.setAttribute("fetchpriority", "high"); vao.appendChild(img); }
    img.alt = c.imagem_alt || "";
    img.onerror = function () { img.remove(); mostrar(false); };
    if (img.src !== c.imagem) img.src = c.imagem;
    mostrar(true);
  };

  mostrar(!!capa.querySelector("[data-capa-foto] img"));
  try {
    var salva = JSON.parse(localStorage.getItem("shalom:home:" + window.SHALOM_SITE) || "null");
    if (salva) window.shalomCapa(salva);
  } catch (e) {}
})();
