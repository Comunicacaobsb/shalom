/* Cores que vêm do painel (lanchonete ou evento) viram um tema do Shalom DS, com o contraste
   garantido pelo motor de temas (ds/v3/js/shalom-ds-theme.js). As cores padrão do SH82 já têm
   tema pronto em /temas/sh82.css: nesse caso devolve "". */
(function () {
  "use strict";
  var HEX = /^#[0-9a-f]{6}$/i, feitos = {};
  function luminancia(hex) {
    var c = [1, 3, 5].map(function (i) { var v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  window.sh82Tema = function (nome, cor, fundo) {
    if (!window.ShalomTheme || !HEX.test(cor || "")) return "";
    fundo = HEX.test(fundo || "") ? fundo : "#1F1F1F";
    if (cor.toUpperCase() === "#FDD720" && fundo.toUpperCase() === "#1F1F1F") return "";
    var slug = String(nome).replace(/[^a-z0-9-]/gi, "-") + "-" + (cor + fundo).replace(/#/g, "").toLowerCase();
    if (!feitos[slug]) {
      var escuro = luminancia(fundo) <= 0.18;
      try {
        var tema = window.ShalomTheme.build({
          acao: cor, luz: cor, acaoNoite: cor,
          profundo: escuro ? fundo : "#1F1F1F", noite: escuro ? fundo : "#1F1F1F",
          pagina: escuro ? "#FFFFFF" : fundo
        });
        var estilo = document.createElement("style");
        estilo.textContent = window.ShalomTheme.css(slug, tema);
        document.head.appendChild(estilo);
        feitos[slug] = true;
      } catch (e) { return ""; }
    }
    return slug;
  };
})();
