/* Capa da página do centro: aplica título, subtítulo e foto (sem foto, a abertura
   muda para a versão sem imagem). Carrega logo depois da capa, sem defer, para
   mostrar de imediato a última capa salva no aparelho; js/centro.js confere depois
   com o banco. */
(function () {
  "use strict";
  var capa = document.querySelector(".sh-hero");
  if (!capa) return;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function semFoto() {
    var m = capa.querySelector(".sh-hero__media"), v = capa.querySelector(".sh-hero__scrim");
    if (m) m.hidden = true;
    if (v) v.hidden = true;
    capa.classList.remove("sh-hero--cover");
    capa.classList.add("sh-hero--event", "capa-sem-foto");
    capa.removeAttribute("data-sh-surface");
    Array.prototype.forEach.call(capa.querySelectorAll(".sh-hero__actions .sh-btn--glass"), function (b) { b.classList.remove("sh-btn--glass"); });
  }
  function comFoto() {
    var m = capa.querySelector(".sh-hero__media"), v = capa.querySelector(".sh-hero__scrim");
    if (m) m.hidden = false;
    if (v) v.hidden = false;
    capa.classList.add("sh-hero--cover");
    capa.classList.remove("sh-hero--event", "capa-sem-foto");
    capa.setAttribute("data-sh-surface", "inverse");
  }

  window.shalomCapa = function (c) {
    var h1 = capa.querySelector(".sh-hero__title"), sub = capa.querySelector(".sh-hero__sub"), m = capa.querySelector(".sh-hero__media");
    if (c.titulo && h1) h1.innerHTML = esc(c.titulo).replace(/\n/g, "<br>");
    if (c.subtitulo && sub) sub.textContent = c.subtitulo;
    if (!m) return;
    var img = m.querySelector("img");
    if (!c.imagem) { if (img) img.remove(); semFoto(); return; }
    if (!img) { img = document.createElement("img"); img.setAttribute("fetchpriority", "high"); m.appendChild(img); }
    img.alt = c.imagem_alt || "";
    img.onerror = function () { img.remove(); semFoto(); };
    if (img.src !== c.imagem) img.src = c.imagem;
    comFoto();
  };

  if (!capa.querySelector(".sh-hero__media img")) semFoto();
  try {
    var salva = JSON.parse(localStorage.getItem("shalom:home:" + window.SHALOM_SITE) || "null");
    if (salva) window.shalomCapa(salva);
  } catch (e) {}
})();
