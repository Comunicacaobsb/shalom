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

  var COR = window.SHALOM_COR || "cool"; // o campo de cor do centro, dito pela página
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

  function cena(c) {
    return '<div class="sh-scene" data-sh-viva aria-hidden="true"><img class="sh-scene__day" src="' + c + '.webp" alt=""><img class="sh-scene__night" src="' + c + '-noite.webp" alt="" loading="lazy"></div>';
  }

  function missing() {
    document.title = "Evento não encontrado · " + NOME;
    root.innerHTML =
      '<section class="sh-tile sh-tile--' + COR + ' sh-tile--full sh-tile--hero" style="--sh-tile-hero-size: 26rem; --sh-scene-fit: contain">' + cena("/cenas/evento-nao-encontrado") +
        '<h1 class="sh-display-sm">Evento não encontrado</h1>' +
        '<p class="sh-body-lg">Este evento pode ter sido removido ou o link está incorreto.</p>' +
        '<div class="sh-tile__actions"><a class="sh-btn sh-btn--primary" href="index.html#eventos"><span class="sh-btn__label">Ver todos os eventos</span></a></div>' +
      "</section>";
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
    if (!String(descHTML).replace(/<[^>]*>|&nbsp;|\s/g, "")) descHTML = "";

    var dados = [["agenda", "Data", ev.data], ["local", "Local", ev.local]].filter(function (d) { return d[2]; });
    var texto =
      (ev.badge ? '<p class="sh-tile__meta">' + esc(ev.badge) + "</p>" : "") +
      '<h1 class="sh-display-md">' + esc(ev.titulo) + "</h1>" +
      (dados.length ? '<ul class="dados">' + dados.map(function (d) { return '<li><i data-sh-icon="' + d[0] + '" data-sh-icon-size="24"></i><span><span class="sh-visually-hidden">' + d[1] + ": </span>" + esc(d[2]) + "</span></li>"; }).join("") + "</ul>" : "") +
      '<div class="sh-tile__actions">' + externo +
        '<button type="button" class="sh-btn sh-btn--secondary" id="evShare"><i data-sh-icon="compartilhar" class="sh-btn__icon"></i><span class="sh-btn__label">Compartilhar</span></button>' +
      "</div>";
    var classes = "sh-tile sh-tile--" + COR + " sh-tile--full ";
    // Sem arte (ou se ela não carregar), entra a cena que combina com o assunto.
    var semArte = '<section class="' + classes + 'sh-tile--hero" style="--sh-tile-hero-size: 27rem">' + cena(SHALOM.cenaDoEvento(ev)) + texto + "</section>";
    var comArte = '<section class="' + classes + 'palco"><div class="palco__texto">' + texto + '</div><img class="palco__arte" data-carregando src="' + esc(ev.imagem) + '" alt="Cartaz: ' + esc(ev.titulo) + '"></section>';

    root.innerHTML = (ev.imagem ? comArte : semArte) +
      // Sem descrição, os outros eventos ocupam a linha: meia página vazia pareceria erro.
      '<div class="' + (descHTML ? "sh-page__split evento" : "evento") + '">' +
        (descHTML ? '<section class="sh-prose evento__texto" aria-label="Sobre o evento">' + descHTML + "</section>" : "") +
        '<section class="sh-page__section" aria-labelledby="outros-t" id="evOutros" hidden>' +
          '<div class="sh-page__section-head"><h2 class="sh-heading-3" id="outros-t">Outros eventos</h2><a class="sh-page__more" href="index.html#eventos" aria-label="Ver todos os eventos">Ver todos</a></div>' +
          '<ul class="sh-list"></ul>' +
        "</section>" +
      "</div>";

    var arte = root.querySelector(".palco__arte");
    if (arte) arte.onload = function () { arte.removeAttribute("data-carregando"); };
    if (arte) arte.onerror = function () { root.firstElementChild.outerHTML = semArte; ligarCompartilhar(ev); };
    ligarCompartilhar(ev);
    if (descHTML) ligarTelefones(root.querySelector(".evento__texto"));
    if (SHALOM.loadEvents) SHALOM.loadEvents().then(function (todos) { outros(todos.filter(function (o) { return o.id !== ev.id; }).slice(0, 4)); });
  }

  function ligarCompartilhar(ev) {
    root.querySelector("#evShare").onclick = function () { window.shareEvent(ev.id, ev.titulo); };
  }

  function outros(lista) {
    var bloco = root.querySelector("#evOutros");
    if (!lista.length || !bloco) return;
    bloco.querySelector(".sh-list").innerHTML = lista.map(function (o) {
      return '<li class="sh-list__row"><div class="sh-list__main"><a class="sh-list__title" href="evento.html?id=' + encodeURIComponent(o.id) + '">' + esc(o.titulo) + "</a>" +
        (o.data ? '<p class="sh-list__sub">' + esc(o.data) + "</p>" : "") + "</div></li>";
    }).join("");
    bloco.hidden = false;
  }

  if (window.SHALOM && SHALOM.loadEvent) {
    SHALOM.loadEvent(id).then(render).catch(missing);
  } else {
    missing();
  }
})();
