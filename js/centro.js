/* =====================================================================
   Centros de evangelização · página inicial (um modelo para os três)
   Cada página diz quem é antes de carregar:
     window.SHALOM_SITE = "asasul"; window.SHALOM_NOME = "Shalom Asa Sul";
   Capa, horários e eventos vêm do banco (painel); as notícias, do arquivo
   asasul/data/noticias.json (workflow asasul-news.yml).
   ===================================================================== */
(function () {
  "use strict";
  var SITE = (window.SHALOM && SHALOM.site) || window.SHALOM_SITE || "asasul";
  var NOME = window.SHALOM_NOME || "Shalom";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var ano = $("#year"); if (ano) ano.textContent = new Date().getFullYear();

  /* ===================== CAPA (settings.home no painel, com padrão local) ===================== */
  var HOME_KEY = "shalom:home:" + SITE;
  function resolveUrl(v) { try { return v ? new URL(v, location.href).href : ""; } catch (e) { return ""; } }

  function capaDoDom() {
    var h1 = $(".sh-hero__title"), sub = $(".sh-hero__sub"), img = $(".sh-hero__media img");
    return {
      titulo: h1 ? h1.innerHTML.replace(/<br\s*\/?>/gi, "\n") : "",
      subtitulo: sub ? sub.textContent : "",
      imagem: img ? img.src : "",
      imagem_alt: img ? img.alt : ""
    };
  }

  function aplicarCapa(row) {
    if (row === undefined) return; // erro ao carregar: mantém o que já está na página
    var base = capaDoDom();
    var home = {
      titulo: (row && row.titulo) || base.titulo || "",
      subtitulo: (row && row.subtitulo) || base.subtitulo || "",
      // texto vazio gravado pelo painel = "sem foto"; campo ausente = o que já está na página
      imagem: resolveUrl(row && typeof row.imagem === "string" ? row.imagem : (base.imagem || "")),
      imagem_alt: (row && row.imagem_alt) || base.imagem_alt || ""
    };
    window.shalomCapa(home);
    try { if (row) localStorage.setItem(HOME_KEY, JSON.stringify(home)); else localStorage.removeItem(HOME_KEY); } catch (e) {}
  }
  if (window.SHALOM && SHALOM.loadHome) { SHALOM.loadHome().then(aplicarCapa).catch(function () {}); }

  /* ===================== HORÁRIOS E SERVIÇOS (Supabase) ===================== */
  var CAMPOS = { funcionamento: "field-funcionamento", missa: "field-missa", adoracao: "field-adoracao", aconselhamento: "field-aconselhamento", grupos: "field-grupos", servicos: "field-servicos" };
  function horarios(data) {
    Object.keys(CAMPOS).forEach(function (k) {
      var el = document.getElementById(CAMPOS[k]); if (!el) return;
      if (data === undefined) { el.innerHTML = '<li class="sh-caption">Não foi possível carregar agora</li>'; return; }
      var linhas = (data && data[k]) || [];
      if (!linhas.length) { el.innerHTML = '<li class="sh-caption">A confirmar</li>'; return; }
      el.innerHTML = linhas.map(function (linha) {
        // aspas também escapadas: a URL vira href="..." logo abaixo
        var seguro = esc(linha).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">agendar aqui</a>');
        return "<li>" + seguro + "</li>";
      }).join("");
    });
  }
  if (window.SHALOM && SHALOM.loadSchedules) {
    SHALOM.loadSchedules().then(horarios).catch(function () { horarios(undefined); });
  } else {
    horarios(undefined);
  }

  /* ===================== EVENTOS (carrossel do DS: só anda quando a pessoa pede) ===================== */
  function cartaoDoEvento(ev, primeiro) {
    var href = "evento.html?id=" + encodeURIComponent(ev.id);
    var inscricao = ev.link && ev.link.inscricao && ev.link.url ? ev.link : null;
    var vazio = '<span class="cartaz-vazio"><span class="sh-title">' + esc(ev.titulo) + '</span><span class="sh-caption">' + esc(ev.badge || NOME) + "</span></span>";
    var img = ev.imagem
      ? '<img src="' + esc(ev.imagem) + '" alt="' + esc(ev.titulo) + '" loading="' + (primeiro ? "eager" : "lazy") + '" onerror="this.parentElement.innerHTML=this.dataset.vazio" data-vazio="' + esc(vazio) + '">'
      : vazio;
    return '<li class="sh-carousel__slide"><article class="sh-card sh-card--compact">' +
      '<a class="sh-card__media cartaz" href="' + href + '" aria-label="' + esc(ev.titulo) + '">' + img + "</a>" +
      '<div class="sh-card__body"><h3 class="sh-visually-hidden">' + esc(ev.titulo) + "</h3>" +
      '<div class="sh-cluster">' +
        (inscricao
          ? '<a class="sh-btn sh-btn--primary" href="' + esc(inscricao.url) + '" target="_blank" rel="noopener" aria-label="' + esc(inscricao.texto + ": " + ev.titulo + " (abre em nova aba)") + '">' + esc(inscricao.texto) + "</a>" +
            '<a class="sh-btn" href="' + href + '">' + esc(ev.acao || "Saiba mais") + "</a>"
          : '<a class="sh-btn sh-btn--primary" href="' + href + '">' + esc(ev.acao || "Saiba mais") + "</a>") +
        '<button type="button" class="sh-btn sh-btn--ghost sh-btn--icon" data-share="' + esc(ev.id) + '" data-share-title="' + esc(ev.titulo) + '" aria-label="Compartilhar ' + esc(ev.titulo) + '"><i data-sh-icon="compartilhar" class="sh-btn__icon"></i></button>' +
      "</div></div></article></li>";
  }

  function carrossel(eventos) {
    var faixa = $("#carTrack");
    if (!faixa) return;
    if (!eventos.length) {
      var secao = document.getElementById("eventos"); if (secao) secao.hidden = true;
      $$('a[href="#eventos"]').forEach(function (a) { (a.closest(".sh-nav__item") || a).hidden = true; });
      return;
    }
    faixa.innerHTML = eventos.map(function (ev, i) { return cartaoDoEvento(ev, i === 0); }).join("");
    faixa.addEventListener("click", function (e) {
      var b = e.target.closest("[data-share]");
      if (b && window.shareEvent) window.shareEvent(b.getAttribute("data-share"), b.getAttribute("data-share-title"));
    });
    if (window.ShalomDSExtras) window.ShalomDSExtras.refresh(document.getElementById("eventos"));
  }
  if (window.SHALOM && SHALOM.loadEvents) {
    SHALOM.loadEvents().then(carrossel);
  } else {
    carrossel([]);
  }

  /* ===================== NOTÍCIAS (feed compartilhado da missão) ===================== */
  var lista = $("#comshalom-list");
  if (lista) {
    var API = "../asasul/data/noticias.json?cb=" + new Date().toISOString().slice(0, 13).replace(/[-T:]/g, "");
    var RESERVA = "../images/shalom-brasilia.jpg";
    var HOST_RE = /(^|\.)comshalom\.org$/i;
    var data = function (d) { try { return new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }); } catch (e) { return ""; } };
    var url = function (v) {
      try {
        var u = new URL(String(v || ""), window.location.href);
        return u.protocol === "https:" && HOST_RE.test(u.hostname) ? u.href : "";
      } catch (e) { return ""; }
    };
    var valida = function (n) { return n && Number.isInteger(n.id) && n.id > 0 && typeof n.title === "string" && n.title && url(n.link) && url(n.img); };
    var cartao = function (o) {
      return '<li><article class="sh-card sh-card--interactive">' +
        '<div class="sh-card__media"><img src="' + esc(o.img) + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'' + RESERVA + '\'"></div>' +
        '<div class="sh-card__body">' +
          (o.data ? '<p class="sh-card__eyebrow">' + esc(o.data) + "</p>" : "") +
          '<h3 class="sh-card__title"><a class="sh-card__link" href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.titulo) + "</a></h3>" +
          (o.resumo ? '<p class="sh-card__text">' + esc(o.resumo) + "</p>" : "") +
        "</div></article></li>";
    };
    var mostrar = function (html) { lista.removeAttribute("aria-busy"); lista.innerHTML = html; };
    var reserva = function () {
      mostrar(cartao({ img: RESERVA, data: "Comshalom", link: "https://comshalom.org/brasilia", titulo: "Acesse as últimas notícias no portal", resumo: "Abra as novidades no comshalom.org." }));
    };
    var ctrl = new AbortController();
    var prazo = setTimeout(function () { ctrl.abort(); }, 8000);
    fetch(API, { signal: ctrl.signal, cache: "no-store", headers: { "Accept": "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (itens) {
        clearTimeout(prazo);
        if (!Array.isArray(itens) || itens.length !== 3 || itens.some(function (n) { return !valida(n); })) throw new Error("feed inválido");
        mostrar(itens.map(function (n) {
          return cartao({ img: url(n.img), data: n.date ? data(n.date) : "", link: url(n.link), titulo: n.title, resumo: n.excerpt });
        }).join(""));
      })
      .catch(function () { clearTimeout(prazo); reserva(); });
  }
})();
