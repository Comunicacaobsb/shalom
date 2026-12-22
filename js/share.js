/* =====================================================================
   Aviso passageiro e compartilhar evento
   window.avisar(texto)              mostra um sh-toast na região da página
   window.shareEvent(slug, titulo)   usa a API nativa (celular) ou copia o link
   O link aponta para a página estática do evento (<pagina>/e/<slug>/), que tem
   a og:image do evento "assada" no HTML. Deriva a URL do endereço atual.
   ===================================================================== */
(function () {
  "use strict";

  window.avisar = function (texto) {
    var regiao = document.querySelector(".sh-toast-region");
    if (!regiao) return;
    var aviso = document.createElement("div");
    aviso.className = "sh-toast sh-toast--success";
    aviso.setAttribute("data-sh-dismissible", "");
    aviso.innerHTML = '<i data-sh-icon="pronto" class="sh-toast__icon"></i><p class="sh-toast__message"></p>' +
      '<button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso"><i data-sh-icon="fechar"></i></button>';
    aviso.querySelector(".sh-toast__message").textContent = texto;
    regiao.appendChild(aviso);
  };

  function eventUrl(slug) {
    var dir = location.origin + location.pathname.replace(/[^\/]*$/, "");
    dir = dir.replace(/e\/[^\/]+\/$/, ""); // se já estiver dentro de /e/<slug>/, sobe um nível
    return dir + "e/" + encodeURIComponent(slug) + "/";
  }

  window.shareEvent = function (slug, titulo) {
    var url = eventUrl(slug);
    var data = { title: (titulo || "Evento") + " · Comunidade Shalom", text: titulo || "", url: url };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { window.avisar("Link copiado"); }, function () { window.prompt("Copie o link:", url); });
      return;
    }
    window.prompt("Copie o link:", url);
  };
})();
