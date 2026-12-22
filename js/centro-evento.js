/* =====================================================================
   Detalhe do evento de um centro — carrega por slug do Supabase (única fonte)
   e monta o conteúdo. A página diz o centro em window.SHALOM_SITE/NOME.
   ===================================================================== */
(function () {
  "use strict";
  var NOME = window.SHALOM_NOME || "Shalom";
  var $ = function (s) { return document.querySelector(s); };
  var ano = $("#year"); if (ano) ano.textContent = new Date().getFullYear();

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  // Com <base href> (páginas e/<slug>/), "#conteudo" apontaria para a página do centro.
  var atalho = $(".sh-skip-link");
  if (atalho) atalho.href = location.pathname + location.search + "#conteudo";

  var id = new URLSearchParams(location.search).get("id") || window.__EVENT_ID__ || null;
  var root = $("#evRoot");

  function setMeta(name, val, attr) {
    attr = attr || "property";
    var m = document.head.querySelector("meta[" + attr + '="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, name); document.head.appendChild(m); }
    m.setAttribute("content", val);
  }
  function setOG(ev) {
    var img = ev.imagem ? new URL(ev.imagem, document.baseURI).href : "";
    var title = ev.titulo + " · " + NOME;
    var desc = String(ev.resumo || "").replace(/\s+/g, " ").trim();
    setMeta("og:title", title); setMeta("og:description", desc);
    setMeta("og:type", "website"); setMeta("og:url", location.href);
    setMeta("twitter:card", "summary_large_image", "name");
    setMeta("twitter:title", title, "name"); setMeta("twitter:description", desc, "name");
    if (img) { setMeta("og:image", img); setMeta("twitter:image", img, "name"); }
  }

  function missing() {
    document.title = "Evento não encontrado · " + NOME;
    root.innerHTML =
      '<div class="sh-empty">' +
        '<i data-sh-brand="pomba" class="sh-dove sh-dove--empty sh-empty__illustration" aria-hidden="true"></i>' +
        '<h1 class="sh-empty__title">Evento não encontrado</h1>' +
        '<p class="sh-empty__text">Este evento pode ter sido removido ou o link está incorreto.</p>' +
        '<div class="sh-empty__action"><a class="sh-btn sh-btn--primary" href="index.html#eventos"><span class="sh-btn__label">Ver todos os eventos</span></a></div>' +
      "</div>";
  }

  // Telefone escrito no texto do evento vira link de ligação.
  function ligarTelefones(el) {
    if (!el) return;
    var andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nos = [], no;
    while ((no = andar.nextNode())) if (!no.parentElement.closest("a")) nos.push(no);
    nos.forEach(function (n) {
      var partes = n.nodeValue.split(/(\(\d{2}\)\s?9?\s?\d{4}[-\s]?\d{4})/);
      if (partes.length < 2) return;
      var novo = document.createDocumentFragment();
      partes.forEach(function (p, i) {
        if (i % 2 === 0) { novo.appendChild(document.createTextNode(p)); return; }
        var a = document.createElement("a");
        a.href = "tel:+55" + p.replace(/\D/g, "");
        a.textContent = p;
        novo.appendChild(a);
      });
      n.parentNode.replaceChild(novo, n);
    });
  }

  function render(ev) {
    if (!ev) { missing(); return; }
    document.title = ev.titulo + " · " + NOME;
    setOG(ev);

    var vazio = '<span class="cartaz-vazio"><span class="sh-heading-3">' + esc(ev.titulo) + "</span></span>";
    var poster = ev.imagem
      ? '<img src="' + esc(ev.imagem) + '" alt="' + esc(ev.titulo) + '" onerror="this.parentElement.innerHTML=this.dataset.vazio" data-vazio="' + esc(vazio) + '">'
      : vazio;

    // descrição: HTML (editor rico do painel) ou texto simples
    var descHTML;
    if (ev.descricaoHtml) {
      // HTML do editor passa pela limpeza compartilhada (js/store.js); sem ela, vira texto
      descHTML = window.SHALOM && SHALOM.sanitizeHTML ? SHALOM.sanitizeHTML(ev.descricao) : "<p>" + esc(ev.descricao) + "</p>";
    } else {
      descHTML = String(ev.descricao || ev.resumo || "").split(/\n{2,}/).map(function (p) {
        var t = esc(p).replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
        return "<p>" + t + "</p>";
      }).join("");
    }

    var externo = ev.link && ev.link.url ? '<a class="sh-btn sh-btn--primary" href="' + esc(ev.link.url) + '" target="_blank" rel="noopener" aria-label="' + esc(ev.link.texto + " (abre em nova aba)") + '"><span class="sh-btn__label">' + esc(ev.link.texto) + "</span></a>" : "";
    var dados = [["Data", ev.data], ["Local", ev.local]].filter(function (d) { return d[1]; });

    root.innerHTML =
      '<div class="sh-page__split evento">' +
        '<figure class="sh-media sh-media--portrait sh-media--contain evento__cartaz"><div class="sh-media__frame">' + poster + "</div></figure>" +
        '<div class="sh-stack">' +
          (ev.badge ? '<p><span class="sh-badge sh-badge--brand">' + esc(ev.badge) + "</span></p>" : "") +
          '<h1 class="sh-heading-1">' + esc(ev.titulo) + "</h1>" +
          (dados.length ? '<dl class="sh-definition">' + dados.map(function (d) { return '<div class="sh-definition__item"><dt>' + d[0] + "</dt><dd>" + esc(d[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
          '<div class="sh-prose evento__texto">' + descHTML + "</div>" +
          '<div class="sh-cluster">' + externo +
            '<button type="button" class="sh-btn" id="evShare"><i data-sh-icon="compartilhar" class="sh-btn__icon"></i><span class="sh-btn__label">Compartilhar</span></button>' +
            '<a class="sh-btn sh-btn--ghost" href="index.html#eventos"><span class="sh-btn__label">Outros eventos</span></a>' +
          "</div>" +
        "</div>" +
      "</div>";

    ligarTelefones(root.querySelector(".evento__texto"));

    var topo = document.getElementById("evShareTop");
    [document.getElementById("evShare"), topo].forEach(function (b) {
      if (!b) return;
      b.hidden = false;
      b.onclick = function () { window.shareEvent(ev.id, ev.titulo); };
    });
  }

  if (window.SHALOM && SHALOM.loadEvent) {
    SHALOM.loadEvent(id).then(render).catch(missing);
  } else {
    missing();
  }
})();
