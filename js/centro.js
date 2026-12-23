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
    var h1 = $("[data-capa-titulo]"), sub = $("[data-capa-frase]"), img = $("[data-capa-foto] img");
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

  /* ===================== A SEMANA (horários e serviços, do painel) =====================
     Cada linha do painel é um texto livre, como "Casais: terça às 20h". O que dá para
     entender vira nome, dia e hora; o que não dá aparece como foi escrito. */
  var CAMPOS = { funcionamento: "field-funcionamento", missa: "field-missa", adoracao: "field-adoracao", aconselhamento: "field-aconselhamento", grupos: "field-grupos", servicos: "field-servicos" };
  var HORA = "\\d{1,2}(?:h|:)\\d{0,2}";
  var COM_HORA = new RegExp("^(.*?)[,:]?\\s+(?:às\\s+)?(" + HORA + "(?:\\s+às\\s+" + HORA + ")?)$", "i");

  function partes(linha) {
    var t = String(linha).replace(/\s+[—–]\s+/g, ": ").trim(), m = t.match(COM_HORA), nome = t, valor = "", temHora = false;
    // Dois horários na mesma linha ("Domingo: 10h e 18h") ficam juntos, como foram escritos.
    if (m && !new RegExp(HORA).test(m[1]) && !/(^|\s)(d[aeo]s?|após|até|a|e|ou)$/i.test(m[1])) { nome = m[1]; valor = m[2]; temHora = true; }
    var dois = nome.indexOf(": ");
    if (temHora) return { nome: dois > 0 ? nome.slice(0, dois) : nome, dia: dois > 0 ? nome.slice(dois + 2) : "", valor: valor, temHora: true };
    return dois > 0 ? { nome: nome.slice(0, dois), dia: "", valor: nome.slice(dois + 2), temHora: false } : { nome: nome, dia: "", valor: "", temHora: false };
  }

  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var hoje = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  // Só a linha que diz o dia ("terça às 20h"). "Segunda a sábado" vale quase sempre: o selo seria ruído.
  function ehHoje(linha) {
    var t = String(linha).toLowerCase(), dia = DIAS[hoje.getDay()], d = "(?:" + DIAS.join("|") + ")(?:-feira)?";
    if (t.indexOf(dia) < 0 || new RegExp(d + " a " + d).test(t)) return false;
    var vez = t.match(new RegExp("(\\d)[ªº] " + dia));           // "4ª quinta", "2º sábado do mês"
    return !vez || +vez[1] === Math.ceil(hoje.getDate() / 7);
  }

  function linhaDaSemana(linha, grande) {
    if (/https?:\/\//.test(linha)) {
      // aspas também escapadas: a URL vira href="..." logo abaixo
      return '<li class="hora"><span>' + esc(linha).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">agendar aqui</a>') + "</span></li>";
    }
    var p = partes(linha), selo = ehHoje(linha) ? ' <span class="sh-badge sh-badge--accent sh-badge--solid sh-badge--sm hora__hoje">hoje</span>' : "";
    if (grande && !p.temHora && p.valor) p = { nome: p.valor, dia: "", valor: p.nome, temHora: false }; // "4ª quinta" em cima, a missa embaixo
    return '<li class="hora"><span class="hora__nome">' + esc(p.nome) + (p.dia ? ' <span class="hora__dia">' + esc(p.dia) + "</span>" : "") + selo + "</span>" +
      (p.valor ? '<span class="hora__valor' + (p.temHora ? "" : " hora__valor--texto") + '">' + esc(p.valor) + "</span>" : "") + "</li>";
  }

  // Com missa marcada, ela abre a semana. Sem missa, abrem os grupos de oração.
  var ARRANJO = {
    comMissa: {
      missa: "sh-tile sh-tile--warm sh-tile--wide sh-tile--md-4 sh-tile--lg-4",
      grupos: "sh-tile sh-tile--cool sh-tile--large cena-alta",
      aconselhamento: "sh-tile sh-tile--warm sh-tile--md-4 sh-tile--lg-2"
    },
    semMissa: {
      missa: "sh-tile sh-tile--cool sh-tile--md-2",
      grupos: "sh-tile sh-tile--cool sh-tile--large sh-tile--lg-4 cena-alta grupos-largo",
      aconselhamento: "sh-tile sh-tile--warm sh-tile--wide"
    }
  };
  function arrumar(temMissa) {
    var semana = $("[data-semana]"), a = ARRANJO[temMissa ? "comMissa" : "semMissa"];
    if (!semana) return;
    Object.keys(a).forEach(function (k) { var el = $('[data-bloco="' + k + '"]', semana); if (el) el.className = a[k]; });
    var missa = $('[data-bloco="missa"]', semana), horas = document.getElementById(CAMPOS.missa);
    if (horas) horas.classList.toggle("horas--grandes", temMissa);
    if (missa) semana.insertBefore(missa, temMissa ? semana.firstElementChild : null);
    $$('[data-bloco="funcionamento"]', semana).forEach(function (el) { el.classList.toggle("sh-tile--lg-2", temMissa); });
  }

  function horarios(data) {
    if (data) arrumar(!!(data.missa && data.missa.length));
    Object.keys(CAMPOS).forEach(function (k) {
      var el = document.getElementById(CAMPOS[k]); if (!el) return;
      if (data === undefined) { el.innerHTML = '<li class="sh-caption">Não foi possível carregar agora</li>'; return; }
      var linhas = (data && data[k]) || [];
      if (!linhas.length) { el.innerHTML = '<li class="sh-caption">A confirmar</li>'; return; }
      var grande = el.classList.contains("horas--grandes");
      el.innerHTML = linhas.map(function (linha) { return linhaDaSemana(linha, grande); }).join("");
    });
  }
  if (window.SHALOM && SHALOM.loadSchedules) {
    SHALOM.loadSchedules().then(horarios).catch(function () { horarios(undefined); });
  } else {
    horarios(undefined);
  }

  /* ===================== EVENTOS (carrossel do DS: só anda quando a pessoa pede) ===================== */
  function cartaoDoEvento(ev, i) {
    var href = "evento.html?id=" + encodeURIComponent(ev.id);
    var inscricao = ev.link && ev.link.inscricao && ev.link.url ? ev.link : null;
    var acoes = '<div class="sh-cluster cartaz__acoes">' +
      (inscricao
        ? '<a class="sh-btn sh-btn--primary" href="' + esc(inscricao.url) + '" target="_blank" rel="noopener" aria-label="' + esc(inscricao.texto + ": " + ev.titulo + " (abre em nova aba)") + '">' + esc(inscricao.texto) + "</a>"
        : '<a class="sh-btn sh-btn--secondary" href="' + href + '" aria-label="' + esc(ev.acao + ": " + ev.titulo) + '">' + esc(ev.acao) + "</a>") +
      '<button type="button" class="sh-btn sh-btn--ghost sh-btn--icon" data-share="' + esc(ev.id) + '" data-share-title="' + esc(ev.titulo) + '" aria-label="Compartilhar ' + esc(ev.titulo) + '"><i data-sh-icon="compartilhar" class="sh-btn__icon"></i></button></div>';
    var desenho = SHALOM.cartazDesenhado(ev, i, '<h3 class="sh-tile__title"><a class="cartaz__link" href="' + href + '">' + esc(ev.titulo) + "</a></h3>", "cartaz__desenho");
    if (!ev.imagem) return '<li class="sh-carousel__slide"><article class="cartaz">' + desenho + acoes + "</article></li>";
    return '<li class="sh-carousel__slide"><article class="cartaz" data-reserva="' + esc(desenho) + '">' +
      '<img class="cartaz__arte" src="' + esc(ev.imagem) + '" alt="" loading="' + (i ? "lazy" : "eager") + '">' +
      '<div class="cartaz__texto"><h3 class="sh-heading-4"><a class="cartaz__link" href="' + href + '">' + esc(ev.titulo) + "</a></h3>" +
        (ev.data ? '<p class="sh-body-sm">' + esc(ev.data) + "</p>" : "") + "</div>" + acoes + "</article></li>";
  }

  function carrossel(eventos) {
    var faixa = $("#carTrack");
    if (!faixa) return;
    if (!eventos.length) {
      var secao = document.getElementById("eventos"); if (secao) secao.hidden = true;
      $$('a[href="#eventos"]').forEach(function (a) { (a.closest(".sh-nav__item") || a).hidden = true; });
      return;
    }
    faixa.innerHTML = eventos.map(cartaoDoEvento).join("");
    faixa.classList.toggle("cartazes--poucos", eventos.length < 3);
    // Arte que não carregou dá lugar ao cartaz desenhado.
    faixa.addEventListener("error", function (e) {
      var c = e.target.closest && e.target.closest("[data-reserva]"); if (!c) return;
      $(".cartaz__texto", c).remove(); e.target.outerHTML = c.getAttribute("data-reserva");
    }, true);
    faixa.addEventListener("click", function (e) {
      var b = e.target.closest("[data-share]");
      if (b && window.shareEvent) window.shareEvent(b.getAttribute("data-share"), b.getAttribute("data-share-title"));
    });
    // O bloco só vira carrossel agora: antes, com um item só, as setas ficariam escondidas para sempre.
    $("#eventsCarousel").setAttribute("data-sh-carousel", "");
    if (window.ShalomDSExtras) window.ShalomDSExtras.refresh(document.getElementById("eventos"));
  }
  if (window.SHALOM && SHALOM.loadEvents) {
    SHALOM.loadEvents().then(carrossel);
  } else {
    carrossel([]);
  }

  /* ===================== CALENDÁRIO: o link do menu abre a sanfona ===================== */
  function abrirCalendario() { if (location.hash === "#calendario") { var d = $("#calendario details"); if (d) d.open = true; } }
  window.addEventListener("hashchange", abrirCalendario);
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('a[href="#calendario"]')) setTimeout(abrirCalendario, 0); });
  abrirCalendario();

  /* ===================== NOTÍCIAS (feed compartilhado da missão) ===================== */
  var lista = $("#comshalom-list");
  if (lista) {
    var API = "../asasul/data/noticias.json?cb=" + new Date().toISOString().slice(0, 13).replace(/[-T:]/g, "");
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
      return '<li class="sh-list__row">' +
        (o.img ? '<img class="sh-list__thumb" src="' + esc(o.img) + '" alt="" loading="lazy" onerror="this.remove()">' : "") +
        '<div class="sh-list__main"><a class="sh-list__title" href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.titulo) + "</a>" +
        '<p class="sh-list__sub">' + esc(o.sub) + "</p></div></li>";
    };
    var mostrar = function (html) { lista.removeAttribute("aria-busy"); lista.innerHTML = html; };
    var reserva = function () {
      mostrar(cartao({ link: "https://comshalom.org/brasilia", titulo: "Acesse as últimas notícias no portal", sub: "Abra as novidades no comshalom.org." }));
    };
    var ctrl = new AbortController();
    var prazo = setTimeout(function () { ctrl.abort(); }, 8000);
    fetch(API, { signal: ctrl.signal, cache: "no-store", headers: { "Accept": "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (itens) {
        clearTimeout(prazo);
        if (!Array.isArray(itens) || itens.length !== 3 || itens.some(function (n) { return !valida(n); })) throw new Error("feed inválido");
        mostrar(itens.map(function (n) {
          return cartao({ img: url(n.img), sub: n.date ? data(n.date) : "", link: url(n.link), titulo: n.title });
        }).join(""));
      })
      .catch(function () { clearTimeout(prazo); reserva(); });
  }
})();
