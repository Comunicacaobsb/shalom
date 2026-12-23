/* =====================================================================
   Livraria Shalom · Brasília · página pública (catálogo + reserva)
   ---------------------------------------------------------------------
   Mesmo motor da Lanchonete SH82 (esquema "lanchonete", unidade "livraria").
   Toda regra mora no servidor; a página só chama três funções com a chave anon:
     lanchonete_cardapio('livraria')   -> catálogo, estoque, promoções, dias de retirada
     lanchonete_criar_pedido(p)        -> reserva (confere estoque e data de retirada)
     lanchonete_meus_pedidos(p_tokens) -> acompanha as reservas do aparelho
   Valores em centavos. Todo texto vindo do banco passa por esc().

   Desenvolvimento local (só em localhost/127.0.0.1), igual ao /sh82:
   localStorage.sh82_supabase_dev = '{"url":"http://127.0.0.1:54321","anonKey":"..."}'
   ===================================================================== */
(function () {
  "use strict";

  var UNIDADE = "livraria";
  var CHAVE = { carrinho: "livraria_carrinho", cliente: "livraria_cliente", reservas: "livraria_reservas" };
  var MAX_TOKENS = 10, MAX_LINHA = 20, MAX_TOTAL = 50;
  var ACOMPANHAR_MS = 15000, RECARREGAR_MS = 60000;
  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var DIAS_C = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  var FALHA_REDE = "Não conseguimos enviar agora. Sua reserva continua aqui; tente de novo.";

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var fmtBRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function BRL(c) { return fmtBRL.format((Number(c) || 0) / 100); }
  function dow(s) { return new Date(String(s).slice(0, 10) + "T12:00:00Z").getUTCDay(); }
  function ddmm(s) { s = String(s); return s.slice(8, 10) + "/" + s.slice(5, 7); }
  function hora(h) { if (!h) return ""; var p = String(h).split(":"); return Number(p[0]) + "h" + (p[1] && p[1] !== "00" ? p[1] : ""); }
  function ic(nome, cls) { return '<i data-sh-icon="' + nome + '"' + (cls ? ' class="' + cls + '"' : "") + "></i>"; }
  function fmtTel(v) {
    var d = String(v || "").replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d ? "(" + d : "";
    if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
  }
  function chaveAleatoria() {
    var a = new Uint8Array(18);
    window.crypto.getRandomValues(a);
    return "livr-" + Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function ler(k, padrao) { try { var v = localStorage.getItem(k); return v == null ? padrao : JSON.parse(v); } catch (e) { return padrao; } }
  function gravar(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento: segue sem lembrar */ } }
  function $(s, c) { return (c || document).querySelector(s); }
  function anunciar(t) { var a = $("#anuncio"); a.textContent = ""; setTimeout(function () { a.textContent = t; }, 60); }

  /* ---------------- conexão ---------------- */
  var sb = null;
  function cliente() {
    if (sb) return sb;
    var cfg = window.SHALOM_SUPABASE || {};
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      var dev = ler("sh82_supabase_dev", null);
      if (dev && dev.url && dev.anonKey) cfg = dev;
    }
    if (!cfg.url || !cfg.anonKey || !window.supabase || !window.supabase.createClient) return null;
    sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    return sb;
  }
  function rpc(nome, args) {
    var c = cliente();
    if (!c) return Promise.resolve({ data: null, error: { message: "SEM_CONEXAO" } });
    return c.rpc(nome, args).then(function (r) { return r; }, function (e) { return { data: null, error: { message: String((e && e.message) || e) } }; });
  }
  function erroDeRegra(err) { return !!(err && err.code === "P0001" && err.message); }

  /* ---------------- estado ---------------- */
  var S = {
    carga: "carregando", C: null, json: "",
    carrinho: (ler(CHAVE.carrinho, []) || []).filter(function (l) { return l && l.id && l.qtd > 0; }),
    form: ler(CHAVE.cliente, null) || { nome: "", tel: "" },
    ate: null,
    tokens: (ler(CHAVE.reservas, []) || []).filter(function (t) { return typeof t === "string" && t; }).slice(-MAX_TOKENS),
    pedidos: {},
    busca: "", cat: "todos",
    envio: { idem: null, enviando: false, erro: "", campos: {} },
    folha: null, abriu: null
  };
  function salvarCarrinho() { gravar(CHAVE.carrinho, S.carrinho.length ? S.carrinho : null); }
  function salvarTokens() { gravar(CHAVE.reservas, S.tokens.length ? S.tokens : null); }

  /* ---------------- catálogo ---------------- */
  var itens = {};
  function indexar() { itens = {}; ((S.C && S.C.padrao) || []).forEach(function (i) { itens[i.id] = i; }); }
  function porId(id) { return itens[id] || null; }
  function opcao(it, nome) { return (it.sabores || []).filter(function (s) { return s.nome === nome; })[0] || null; }
  /* Quanto ainda dá para reservar (Infinity quando o item não conta estoque). */
  function disp(it, sabor) {
    if (sabor) { var s = opcao(it, sabor); return !s ? 0 : s.estoque == null ? Infinity : s.estoque; }
    if (it.sabores && it.sabores.length) return it.sabores.reduce(function (t, s) { return t + (s.estoque == null ? Infinity : s.estoque); }, 0);
    return it.estoque == null ? Infinity : it.estoque;
  }
  function preco(it, sabor) {
    var s = sabor && opcao(it, sabor);
    if (s) return s.preco_efetivo != null ? s.preco_efetivo : s.preco_centavos;
    return it.preco_efetivo != null ? it.preco_efetivo : it.preco_centavos;
  }
  function precoCheio(it, sabor) { var s = sabor && opcao(it, sabor); return s ? s.preco_centavos : it.preco_centavos; }
  function noCarrinho(id, sabor) { var l = linhaDe(id, sabor); return l ? l.qtd : 0; }
  function linhaDe(id, sabor) { return S.carrinho.filter(function (l) { return l.id === id && (l.sabor || null) === (sabor || null); })[0] || null; }
  function qtdItem(id) { return S.carrinho.reduce(function (t, l) { return t + (l.id === id ? l.qtd : 0); }, 0); }
  function qtdCarrinho() { return S.carrinho.reduce(function (t, l) { return t + l.qtd; }, 0); }
  function totalCarrinho() { return S.carrinho.reduce(function (t, l) { var it = porId(l.id); return t + (it ? preco(it, l.sabor) * l.qtd : 0); }, 0); }
  function sit() { return (S.C && S.C.situacao) || {}; }
  function pode() { return !!sit().recebendo; }
  function hoje() { return (S.C && S.C.hoje) || ""; }
  function amanha() { var d = new Date(hoje() + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); }
  function quando(s) { return s === hoje() ? "hoje" : s === amanha() ? "amanhã" : DIAS[dow(s)] + ", " + ddmm(s); }
  function rotDia(s) { return s === hoje() ? "Hoje" : s === amanha() ? "Amanhã" : DIAS_C[dow(s)] + " " + ddmm(s); }

  /* O que sumiu do catálogo, esgotou ou passou do estoque sai ou diminui; a pessoa é avisada. */
  function revalidarCarrinho() {
    if (!S.C) return;
    var avisos = [];
    S.carrinho = S.carrinho.filter(function (l) {
      var it = porId(l.id);
      if (!it || (l.sabor && !opcao(it, l.sabor)) || (!l.sabor && it.sabores && it.sabores.length)) { avisos.push((it ? it.nome : l.nome || "Um item") + " saiu do catálogo"); return false; }
      var d = disp(it, l.sabor);
      if (d <= 0) { avisos.push(it.nome + " esgotou"); return false; }
      if (l.qtd > d) { l.qtd = d; avisos.push(it.nome + ": restam " + d); }
      return true;
    });
    salvarCarrinho();
    if (avisos.length) { S.envio.erro = avisos.join(". ") + ". Sua reserva foi ajustada."; anunciar(S.envio.erro); }
    var dias = S.C.dias_retirada || [];
    if (dias.indexOf(S.ate) === -1) S.ate = dias[Math.min(1, dias.length - 1)] || null;
  }

  function carregar(silencioso) {
    return rpc("lanchonete_cardapio", { p_unidade: UNIDADE }).then(function (r) {
      if (r.error || !r.data) {
        if (!S.C) { S.carga = "erro"; pintar(tudo); }
        return;
      }
      var j = JSON.stringify(r.data);
      if (j === S.json && S.carga === "ok") return;
      S.json = j; S.C = r.data; S.carga = "ok";
      indexar(); revalidarCarrinho();
      pintar(function () { renderTopo(); renderPub(); renderRodape(); renderBarra(); if (!digitando() || !silencioso) renderCamada(); });
    });
  }

  /* ---------------- reservas do aparelho ---------------- */
  function ativas() { return S.tokens.map(function (t) { return S.pedidos[t]; }).filter(function (p) { return p && (p.status === "recebido" || p.status === "confirmado"); }); }
  function guardarToken(t) {
    if (S.tokens.indexOf(t) === -1) S.tokens.push(t);
    while (S.tokens.length > MAX_TOKENS) S.tokens.shift();
    salvarTokens();
  }
  var buscando = false;
  function atualizarReservas() {
    if (buscando || !S.tokens.length) return Promise.resolve();
    buscando = true;
    var enviados = S.tokens.slice();
    return rpc("lanchonete_meus_pedidos", { p_tokens: enviados }).then(function (r) {
      buscando = false;
      if (r.error || !Array.isArray(r.data)) return;
      var vistos = {};
      r.data.forEach(function (p) {
        var antes = S.pedidos[p.token];
        vistos[p.token] = true; S.pedidos[p.token] = p;
        if (antes && antes.status !== p.status) anunciar("Reserva " + p.numero + ": " + textoEtapa(p) + ".");
      });
      // O servidor esquece reservas antigas; reservas encerradas há tempo saem do aparelho.
      S.tokens = S.tokens.filter(function (t) { if (vistos[t] || enviados.indexOf(t) === -1) return true; delete S.pedidos[t]; return false; });
      salvarTokens();
      pintar(function () { renderPub(); if (S.folha && S.folha.tipo === "status") renderCamada(); });
    });
  }
  function textoEtapa(p) {
    return p.status === "recebido" ? "recebida pela livraria" : p.status === "confirmado" ? "separada, é só buscar" : p.status === "entregue" ? "retirada" : p.status === "cancelado" ? "cancelada" : p.status;
  }

  /* ---------------- desenho ---------------- */
  // Redesenha sem perder o foco (data-k identifica o controle) nem o cursor do campo.
  function porChave(k) { return k ? document.querySelector('[data-k="' + CSS.escape(k) + '"]') : null; }
  function pintar(fn) {
    var a = document.activeElement, k = a && a.getAttribute ? a.getAttribute("data-k") : null;
    var sel = a && a.tagName === "INPUT" && a.type !== "search" && a.type !== "number" && a.type !== "radio" ? [a.selectionStart, a.selectionEnd] : a && a.type === "search" ? [a.value.length, a.value.length] : null;
    fn();
    if (!k) return;
    // Se o botão tocado sumiu (quantidade zerou), o foco vai para o mais parecido, ou para o fechar da janela.
    var el = porChave(k) || porChave(k.replace(/-m$/, "-p")) || (S.folha ? $("#camada [data-sh-close]") : null);
    if (el && el !== document.activeElement) {
      el.focus({ preventScroll: true });
      if (sel && el.setSelectionRange) { try { el.setSelectionRange(sel[0], sel[1]); } catch (e) { /* tipo sem seleção */ } }
    }
  }
  // Só focar deixa a mensagem de erro escondida atrás do rodapé da janela.
  function mostrarCampo(c) { if (c.tagName === "INPUT" && c.parentNode.scrollIntoView) c.parentNode.scrollIntoView({ block: "center" }); }
  function digitando() { var a = document.activeElement; return !!(a && a.matches && a.matches("#camada input.sh-input")); }
  function tudo() { renderTopo(); renderPub(); renderRodape(); renderBarra(); renderCamada(); }

  function selo(texto, tipo) { return '<span class="sh-badge sh-badge--sm' + (tipo ? " sh-badge--" + tipo : "") + '">' + esc(texto) + "</span>"; }
  function alerta(tipo, icone, corpo, papel) {
    return '<div class="sh-alert sh-alert--' + tipo + '"' + (papel ? ' role="' + papel + '"' : "") + ">" + ic(icone, "sh-alert__icon") + '<div class="sh-alert__content">' + corpo + "</div></div>";
  }
  function textoAlerta(t) { return '<p class="sh-alert__text">' + t + "</p>"; }
  function botaoTexto(rotulo, attrs, classes, icone) {
    return '<button type="button" class="sh-btn' + (classes ? " " + classes : "") + '" ' + attrs + ">" + (icone ? ic(icone, "sh-btn__icon") : "") + '<span class="sh-btn__label">' + rotulo + "</span></button>";
  }
  function botaoIcone(icone, attrs) { return '<button type="button" class="sh-btn sh-btn--icon sh-btn--sm" ' + attrs + ">" + ic(icone, "sh-btn__icon") + "</button>"; }
  function vazio(t, papel) { return '<p class="sh-body"' + (papel ? ' role="' + papel + '"' : "") + ">" + t + "</p>"; }
  function nota(t) { return '<p class="sh-caption">' + t + "</p>"; }
  // Campo de quantidade do DS. O script do DS avisa o toque (sh:quantity:change) e a página decide.
  function quantidade(o) {
    var dv = o.sabor ? ' data-v="' + esc(o.sabor) + '"' : "";
    return '<div class="sh-quantity" data-sh-quantity data-sh-double-tap="allow" data-id="' + esc(o.id) + '"' + dv + ">" +
      '<button type="button" class="sh-quantity__minus" data-k="' + esc(o.km) + '" aria-label="Tirar um de ' + o.nome + '">' + ic(o.lixo ? "excluir" : "menos") + "</button>" +
      '<input class="sh-quantity__value" type="number" inputmode="numeric" min="0" max="' + o.max + '" step="1" value="' + o.q + '" readonly aria-label="Quantidade de ' + o.nome + '">' +
      '<button type="button" class="sh-quantity__plus" data-k="' + esc(o.kp) + '" aria-label="Mais um de ' + o.nome + '">' + ic("mais") + "</button></div>";
  }

  // Duas partes: a palavra e o quando.
  function situacao() {
    var s = sit();
    if (s.aberto) return ["Aberta agora", s.fecha_as ? "Até " + hora(s.fecha_as) : ""];
    var p = s.proxima_abertura;
    if (!p) return ["Fechada agora", ""];
    var q = p.em_dias === 0 ? "hoje" : p.em_dias === 1 ? "amanhã" : p.em_dias < 7 ? (p.dia === 0 || p.dia === 6 ? "no " : "na ") + DIAS[p.dia] : "em " + ddmm(p.data);
    return ["Fechada agora", "Abre " + q + " às " + hora(p.abre)];
  }
  function endereco(u) { return esc(u.endereco).replace(/ · /g, "\u00a0· "); }   // o ponto nunca começa uma linha
  function temCatalogo() { return !!((S.C && S.C.padrao) || []).length; }
  var LOJA = "https://livrariashalom.org";
  function linkBotao(rotulo, href, classe, fora) { return '<a class="sh-btn ' + classe + '" href="' + href + '"' + (fora ? ' target="_blank" rel="noopener"' : "") + '><span class="sh-btn__label">' + rotulo + "</span></a>"; }
  function renderTopo() {
    if (!S.C) return;
    var u = S.C.unidade || {}, p = situacao(), w = linkWhats(u.whatsapp), aberto = !!sit().aberto;
    $("#sit").innerHTML = '<p class="abertura__linha"><span class="sh-badge ' + (aberto ? "sh-badge--success" : "sh-badge--neutral") + '">' + (aberto ? '<span class="sh-badge__dot" aria-hidden="true"></span>' : "") + p[0] + "</span>" +
      (p[1] ? '<span class="abertura__quando">' + esc(p[1]) + "</span>" : "") + "</p>" + (u.endereco ? '<p class="sh-body">' + endereco(u) + "</p>" : "");
    $("#acoes").innerHTML = temCatalogo() ? linkBotao("Ver o catálogo", "#catalogo", "sh-btn--primary") + linkBotao("Visitar a loja online", LOJA, "sh-btn--secondary", true)
      : linkBotao("Visitar a loja online", LOJA, "sh-btn--primary", true) + (w ? linkBotao("Falar no WhatsApp", w, "sh-btn--secondary", true) : "");
  }

  function botao(it) {
    var q = qtdItem(it.id), d = disp(it), nome = esc(it.nome);
    if (d <= 0 && !q) return selo("Esgotado", "danger");
    if (!pode()) return "";
    if (it.sabores && it.sabores.length) {
      var attrs = 'data-act="opcoes" data-id="' + esc(it.id) + '" data-k="a-' + esc(it.id) + '" aria-haspopup="dialog" aria-label="' + (q ? q + " na reserva. Mudar opções de " + nome : "Escolher opção de " + nome) + '"';
      return botaoTexto(q ? q + " na reserva\u00a0· mudar" : "Escolher", attrs, "sh-btn--sm");
    }
    if (q) return quantidade({ id: it.id, q: q, max: Math.max(q, Math.min(d, MAX_LINHA)), nome: nome, km: "m-" + it.id, kp: "a-" + it.id });
    return botaoIcone("mais", 'data-act="mais" data-id="' + esc(it.id) + '" data-k="a-' + esc(it.id) + '" aria-label="Reservar ' + nome + '"');
  }
  function precoHtml(it) {
    var varias = it.sabores && it.sabores.length;
    var por = varias ? Math.min.apply(null, it.sabores.map(function (s) { return preco(it, s.nome); })) : preco(it);
    var de = varias ? Math.min.apply(null, it.sabores.map(function (s) { return s.preco_centavos; })) : it.preco_centavos;
    var faixa = varias && it.sabores.some(function (s) { return preco(it, s.nome) !== por; }) ? '<span class="sh-caption preco__antes">a partir de</span> ' : "";
    return faixa + (por < de ? '<s class="sh-caption preco__antes"><span class="sh-visually-hidden">de </span>' + BRL(de) + '</s> <span><span class="sh-visually-hidden">por </span>' + BRL(por) + "</span>" : "<span>" + BRL(por) + "</span>");
  }
  /* ---- estante ---- */
  var PANOS = ["tinta", "sol", "ceu", "mel", "folha"], TAMANHOS = ["", " capa--b", " capa--c", " capa--b", ""],
    ENFEITES = ["M24 128 H58 M24 135 H44", "M13 122 H131 M13 129 H131", "M13 150 Q50 108 84 138 T131 126", "M100 116 V144 M89 126 H111", "M96 146 Q92 128 104 116 M99 130 Q86 130 82 118 Q96 116 99 130"];
  var OBJETOS = [[/ter[çc]o|ros[áa]rio|dezena/i, "terco"], [/cruz|crucifixo/i, "cruz"], [/b[íi]blia/i, "palavra"], [/vela|c[íi]rio/i, "oracao"]];
  // O que não é livro (sem autor) fica em pé na tábua: o ícone do assunto ou uma sacola.
  function objeto(it) {
    var o = OBJETOS.filter(function (x) { return x[0].test(it.nome); })[0];
    return o ? '<i data-sh-icon="' + o[1] + '" data-sh-icon-size="96"></i>'
      : '<svg class="objeto pano--mel" viewBox="0 0 104 120"><path d="M12 40 H92 L98 118 H6 Z"/><path d="M34 54 V26 Q34 6 52 6 Q70 6 70 26 V54"/></svg>';
  }
  function capa(it, i) {
    if (/^https:\/\/\S+$/.test(it.foto_url || "")) return '<img class="capa__foto" src="' + esc(it.foto_url) + '" alt="" loading="lazy">';
    if (!it.autor) return objeto(it);
    return '<div class="capa pano--' + PANOS[i % 5] + TAMANHOS[i % 5] + '"><svg class="capa__desenho" viewBox="0 0 132 188" preserveAspectRatio="none" focusable="false"><rect x="1" y="1" width="130" height="186" rx="4"/><path d="M13 1 V187"/><path class="capa__enfeite" d="' + ENFEITES[i % 5] + '"/></svg><span class="capa__titulo">' + esc(it.nome) + "</span><span>" + esc(it.autor) + "</span></div>";
  }
  function linha(it) {
    var d = disp(it), esg = d <= 0;
    var ops = it.sabores && it.sabores.length ? esc(it.sabores.filter(function (s) { return disp(it, s.nome) > 0; }).map(function (s) { return s.nome; }).join(", ") || "Sem opções disponíveis") : "";
    return '<li class="obra"' + (esg ? ' data-state="esgotado"' : "") + '><div class="obra__pe" aria-hidden="true">' + capa(it, (S.C.padrao || []).indexOf(it)) + "</div>" +
      '<div class="obra__texto"><h3 class="sh-title-sm">' + esc(it.nome) + '</h3><p class="sh-caption">' + [it.autor ? esc(it.autor) : "", ops].filter(Boolean).join("\u00a0· ") + "</p>" +
      (!esg && d <= 2 ? '<p class="sh-badge sh-badge--sm sh-badge--warning obra__resta">' + (d === 1 ? "Resta 1" : "Restam " + d) + "</p>" : "") +
      '<div class="obra__fim"><p class="preco">' + precoHtml(it) + "</p>" + botao(it) + "</div></div></li>";
  }
  function recado(icone, corpo, cor) { return '<div class="sh-tile sh-tile--' + cor + ' recado" role="note">' + ic(icone) + '<p class="sh-body">' + corpo + "</p></div>"; }

  // Enquanto não há catálogo: uma estante de lombadas. É desenho, sem nome de livro nenhum.
  // [largura, altura, pano, traço (1 faixas, 2 etiqueta, 3 ponto), inclinação, vão depois]
  var FILA = [[36, 168, "ceu", 1], [26, 190, "tinta", 2], [42, 150, "sol", 1], [30, 178, "folha", 3], [34, 162, "mel", 2], [24, 186, "ceu", 3], [30, 160, "tinta", 1, 9, 1], "pilha",
    [40, 158, "sol", 2], [28, 184, "tinta", 1], [34, 172, "folha", 1], [26, 150, "ceu", 3], [44, 190, "mel", 2], [28, 164, "sol", 1, 0, 1], [30, 176, "tinta", 3], [38, 154, "ceu", 2], [26, 188, "folha", 1], [34, 166, "sol", 1], [28, 158, "ceu", 3, 8, 1],
    [42, 182, "tinta", 2], [28, 160, "mel", 1], [32, 174, "ceu", 2], [26, 188, "sol", 1], [36, 152, "folha", 3], [30, 170, "tinta", 1]];
  function traco(d) { return '<path class="lombada__traco" d="' + d + '"/>'; }
  function tomo(larg, alt, classe, n, dentro) {
    return '<svg class="lombada ' + classe + '" style="--n: ' + n + "; inline-size: " + larg / 16 + "rem; block-size: " + alt / 16 + 'rem" viewBox="0 0 ' + larg + " " + alt + '" focusable="false">' + dentro + "</svg>";
  }
  function pilha(n) {   // três livros deitados e um vaso com flor
    var y = 190, h = "";
    [[168, 28, "ceu", 2], [140, 24, "sol", 14], [152, 26, "folha", 6]].forEach(function (p) {
      y -= p[1];
      h += '<g class="pano--' + p[2] + '"><rect x="' + p[3] + '" y="' + y + '" width="' + p[0] + '" height="' + p[1] + '" rx="4"/>' + traco("M" + (p[3] + 14) + " " + y + " v" + p[1] + " M" + (p[3] + 22) + " " + y + " v" + p[1]) + "</g>";
    });
    h += '<g class="pano--mel"><path d="M64 78 h36 l-5 34 h-26 z"/></g>' + traco("M82 78 q-3 -20 8 -36 M82 60 q-12 -2 -16 -14 q14 0 16 14") +
      '<g class="pano--sol">' + [0, 72, 144, 216, 288].map(function (g) { return '<ellipse cx="92" cy="18" rx="7" ry="9" transform="rotate(' + g + ' 92 28)"/>'; }).join("") + "</g>";
    return tomo(172, 191, "lombada--vao", n, h);
  }
  function prateleira() {
    var estado = S.estante ? "pronta" : "chegando"; S.estante = true;
    return '<div class="fileira" data-estado="' + estado + '" aria-hidden="true">' + FILA.map(function (f, n) {
      if (f === "pilha") return pilha(n);
      var w = f[0], a = f[1], sobra = f[4] ? Math.ceil(a * Math.sin(f[4] * Math.PI / 180)) + 2 : 0, x = 2 + sobra, pe = a + 2, t;
      if (f[3] === 1) t = traco("M" + x + " 22 h" + w + " M" + x + " 30 h" + w + " M" + x + " " + (pe - 22) + " h" + w);
      else if (f[3] === 2) t = '<g class="pano--folha"><rect x="' + (x + 6) + '" y="28" width="' + (w - 12) + '" height="46" rx="2"/></g>' + traco("M" + x + " " + (pe - 18) + " h" + w);
      else t = traco("M" + (x + w / 2) + " 26 V" + (pe - 54) + " M" + (x + w / 2 - 4) + " " + (pe - 30) + " h8");
      var livro = '<rect x="' + x + '" y="2" width="' + w + '" height="' + a + '" rx="3"/>' + t;
      return tomo(w + 4 + sobra + (sobra ? 4 : 0), a + 3, "pano--" + f[2] + (f[5] ? " lombada--vao" : ""), n, f[4] ? '<g class="pano--' + f[2] + '" transform="rotate(-' + f[4] + " " + x + " " + pe + ')">' + livro + "</g>" : livro);
    }).join("") + "</div>";
  }

  function renderPub() {
    var el = $("#pub");
    el.removeAttribute("aria-busy");
    $("#abertura").toggleAttribute("data-falha", S.carga === "erro");
    if (S.carga === "erro") {
      el.innerHTML = '<div class="recados">' + alerta("danger", "alerta", textoAlerta("Não conseguimos abrir o catálogo agora. Confira sua internet."), "alert") +
        '<div class="sh-cluster">' + botaoTexto("Tentar de novo", 'data-act="recarregar" data-k="recarregar"', "sh-btn--primary", "atualizar") + "</div></div>";
      return;
    }
    if (!S.C) return;
    var u = S.C.unidade || {}, r = "", h = "";
    if (!pode()) r += alerta("warning", "informacao", textoAlerta("As reservas pelo celular estão pausadas agora. Fale com a livraria pelo WhatsApp ou passe lá."), "note");
    var minhas = ativas();
    if (minhas.length) r += '<div class="sh-tile sh-tile--blush"><ul class="sh-list" aria-label="Suas reservas">' + minhas.map(function (p) {
      return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">Reserva ' + esc(p.numero) + '</p><p class="sh-list__sub">' + esc(textoEtapa(p) + (p.retirar_ate ? "\u00a0· até " + quando(p.retirar_ate) : "")) + "</p></div>" +
        '<div class="sh-list__actions">' + botaoTexto("Acompanhar", 'data-act="status" data-token="' + esc(p.token) + '" data-k="meu-' + esc(p.numero) + '" aria-haspopup="dialog" aria-label="Acompanhar a reserva ' + esc(p.numero) + '"', "sh-btn--sm") + "</div></li>";
    }).join("") + "</ul></div>";
    if (u.aviso) r += recado("avisos", esc(u.aviso), "quiet");
    var promos = S.C.promocoes || [];
    if (promos.length) r += recado("estrela", promos.slice(0, 2).map(function (p) { return "<strong>" + esc(p.nome) + "</strong> até " + ddmm(p.ate); }).join("\u00a0· ") + (promos.length > 2 ? "\u00a0· e mais " + (promos.length - 2) : "") + ". Enquanto durar o estoque.", "warm");
    if (r) h += '<div class="recados">' + r + "</div>";

    if (!temCatalogo()) {
      el.innerHTML = h + '<section class="sh-page__section" aria-labelledby="hVazio"><h2 class="sh-heading-2" id="hVazio">O catálogo está sendo preparado</h2><p class="sh-body-lg">Volte em breve.</p>' + prateleira() + "</section>";
      return;
    }

    var cats = S.C.categorias || [];
    h += '<div class="sh-page__tools" id="catalogo"><div class="sh-search sh-page__search"><label class="sh-visually-hidden" for="busca">Buscar título ou autor</label>' + ic("buscar", "sh-search__icon") +
      '<input class="sh-input sh-search__input" type="search" id="busca" data-busca data-k="busca" placeholder="Buscar título ou autor" value="' + esc(S.busca) + '" autocomplete="off"></div>';
    if (cats.length > 1) h += '<div class="sh-cluster" role="group" aria-label="Grupos">' + [{ id: "todos", nome: "Tudo" }].concat(cats).map(function (c) {
      return '<button class="sh-chip" type="button" data-act="cat" data-id="' + esc(c.id) + '" data-k="c-' + esc(c.id) + '" aria-pressed="' + (S.cat === c.id) + '">' + esc(c.nome.split(" & ")[0]) + "</button>";
    }).join("") + "</div>";
    h += "</div>";
    var t = S.busca.trim().toLocaleLowerCase("pt-BR");
    var lista = (S.C.padrao || []).filter(function (i) { return (S.cat === "todos" || i.categoria_id === S.cat) && (!t || (i.nome + " " + (i.autor || "")).toLocaleLowerCase("pt-BR").indexOf(t) !== -1); });
    var grupos = cats.map(function (c) { return { c: c, l: lista.filter(function (i) { return i.categoria_id === c.id; }) }; }).filter(function (g) { return g.l.length; });
    h += grupos.length ? grupos.map(function (g) {
      return '<section class="sh-page__section" aria-labelledby="g-' + esc(g.c.id) + '"><div class="sh-page__section-head"><h2 class="sh-heading-2" id="g-' + esc(g.c.id) + '">' + esc(g.c.nome) + '</h2><span class="sh-caption">' + g.l.length + (g.l.length === 1 ? " item" : " itens") + "</span></div>" +
        '<ul class="estante' + (g.l.some(function (i) { return i.autor || i.foto_url; }) ? "" : " estante--baixa") + '" role="list">' + g.l.map(linha).join("") + "</ul></section>";
    }).join("") : vazio(t ? "Nada com “" + esc(S.busca) + "”. Tente outra palavra ou pergunte à livraria." : "O catálogo está sendo preparado. Volte em breve.");
    el.innerHTML = h;
  }
  function linkWhats(v) { var d = String(v || "").replace(/\D/g, ""); if (d.length < 10) return ""; return "https://wa.me/" + (d.length <= 11 ? "55" + d : d); }
  // Dias seguidos com o mesmo horário viram uma linha só: "Segunda a sexta, 9h às 19h".
  function faixasDeHorario(hs) {
    var porDia = {}, fs = [];
    hs.forEach(function (x) { porDia[x.dia] = x; });
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var x = porDia[d], txt = x && x.aberto ? hora(x.abre) + " às " + hora(x.fecha) : "Fechada", u = fs[fs.length - 1];
      if (u && u.txt === txt) u.ate = d; else fs.push({ de: d, ate: d, txt: txt });
    });
    return fs.map(function (f) { var a = DIAS[f.de]; return { dias: a.charAt(0).toUpperCase() + a.slice(1) + (f.ate === f.de ? "" : (f.ate === (f.de + 1) % 7 ? " e " : " a ") + DIAS[f.ate]), txt: f.txt }; });
  }
  function renderRodape() {
    if (!S.C) return;
    var u = S.C.unidade || {}, w = linkWhats(u.whatsapp), hs = S.C.horarios || [], d = [];
    function dado(t, corpo) { d.push('<div class="sh-definition__item"><dt>' + t + "</dt><dd>" + corpo + "</dd></div>"); }
    if (u.endereco) dado("Onde fica", endereco(u));
    if (u.pagamento && u.pagamento.length) dado("Pagamento na livraria", esc(u.pagamento.join(", ").replace(/, ([^,]*)$/, " e $1")));
    if (w) dado("Dúvidas", '<a href="' + w + '" target="_blank" rel="noopener">WhatsApp ' + esc(u.whatsapp) + "</a>");
    dado("Loja online", '<a href="' + LOJA + '" target="_blank" rel="noopener">livrariashalom.org</a>');
    $("#rodape").innerHTML = '<section class="sh-page__section" aria-labelledby="hComo"><h2 class="sh-heading-2" id="hComo">Como funciona a reserva</h2><ol class="sh-bento sh-bento--steps">' +
      [["warm", "Reserve aqui", "Escolha os itens e diga seu nome e telefone."], ["blush", "Escolha o dia", "Se não der para buscar até lá, a reserva vence sozinha."], ["cool", "Pague e retire", "Na livraria, com o número da reserva."]].map(function (p, i) {
        return '<li class="sh-tile sh-tile--' + p[0] + '"><p class="sh-tile__value">' + (i + 1) + '</p><h3 class="sh-tile__title">' + p[1] + '</h3><p class="sh-tile__text">' + p[2] + "</p></li>";
      }).join("") + "</ol></section>" +
      '<section class="split" aria-label="Horário e contato">' + (hs.length ? '<div class="grupo"><h2 class="sh-heading-2" id="hHora">Horário</h2><ul class="sh-list" aria-labelledby="hHora">' + faixasDeHorario(hs).map(function (x) {
        return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + esc(x.dias) + '</p></div><p class="preco">' + esc(x.txt) + "</p></li>";
      }).join("") + "</ul></div>" : "") + '<div class="grupo"><h2 class="sh-heading-2">Visite a livraria</h2><dl class="sh-definition visita">' + d.join("") + "</dl></div></section>";
  }
  function renderBarra() {
    var b = $("#barra"), api = window.ShalomDSIntegrations, q = qtdCarrinho();
    if (!q || !pode()) { if (!b.hidden && api) api.closeCartBar(b); return; }
    $("#barraQtd").textContent = q + (q === 1 ? " item" : " itens");
    $("#barraTot").textContent = BRL(totalCarrinho());
    if ((b.hidden || b.getAttribute("data-state") !== "open") && api) api.openCartBar(b);
  }

  /* ---------------- folhas ---------------- */
  function folha(titulo, sub, corpo, pe) {
    return '<span class="sh-sheet__grip" aria-hidden="true"></span><header class="sh-sheet__head"><div><h2 class="sh-sheet__title" id="fT">' + titulo + "</h2>" +
      (sub ? '<p class="sh-sheet__lede">' + sub + "</p>" : "") + "</div>" +
      '<button type="button" class="sh-sheet__close" data-sh-close data-k="fechar" aria-label="Fechar">' + ic("fechar") + "</button></header>" +
      '<div class="sh-sheet__body"><div class="sh-stack">' + corpo + "</div></div>" + (pe ? '<footer class="sh-sheet__foot">' + pe + "</footer>" : "");
  }
  function botaoFechar(rotulo, k, classes) { return '<button type="button" class="sh-btn ' + classes + ' sh-btn--block" data-sh-close data-k="' + k + '"><span class="sh-btn__label">' + rotulo + "</span></button>"; }
  function linhaLista(titulo, sub, fim) {
    return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + titulo + "</p>" + (sub ? '<p class="sh-list__sub">' + sub + "</p>" : "") + "</div>" + (fim ? '<div class="sh-list__actions">' + fim + "</div>" : "") + "</li>";
  }
  function total(rotulo, valor) { return '<dl class="sh-definition sh-definition--inline"><div class="sh-definition__item"><dt>' + rotulo + "</dt><dd>" + BRL(valor) + "</dd></div></dl>"; }
  function passos(id, sabor, q, max, k, nome, naReserva) {
    if (!q) return botaoIcone("mais", 'data-act="mais" data-id="' + esc(id) + '"' + (sabor ? ' data-v="' + esc(sabor) + '"' : "") + ' data-k="' + k + '-p" aria-label="Adicionar um de ' + nome + '"' + (q >= max ? " disabled" : ""));
    return quantidade({ id: id, sabor: sabor, q: q, max: Math.max(q, max), nome: nome, km: k + "-m", kp: k + "-p", lixo: q === 1 && naReserva });
  }
  function folhaOpcoes(f) {
    var it = porId(f.id);
    if (!it) return "";
    var corpo = '<ul class="sh-list" aria-label="Opções">' + it.sabores.map(function (s, i) {
      var d = disp(it, s.nome), q = noCarrinho(it.id, s.nome);
      return linhaLista(esc(s.nome), BRL(preco(it, s.nome)) + "\u00a0· " + (d <= 0 ? "Esgotado" : d <= 2 ? "Restam " + d : "Disponível"), passos(it.id, s.nome, q, Math.min(d, MAX_LINHA), "o" + i, esc(s.nome), false));
    }).join("") + "</ul>";
    return folha(esc(it.nome), "Escolha quantos de cada.", corpo, botaoFechar("Pronto", "pronto", "sh-btn--primary"));
  }
  function folhaReserva() {
    var E = S.envio, dias = (S.C && S.C.dias_retirada) || [];
    var corpo = (E.erro ? alerta("danger", "alerta", textoAlerta(esc(E.erro)), "alert") : "") +
      '<ul class="sh-list" aria-label="Itens da reserva">' + S.carrinho.map(function (l, i) {
        var it = porId(l.id); if (!it) return "";
        var cheio = precoCheio(it, l.sabor), p = preco(it, l.sabor);
        return linhaLista(esc(it.nome) + (l.sabor ? "\u00a0· " + esc(l.sabor) : ""), l.qtd + " × " + (p < cheio ? "<s>" + BRL(cheio) + "</s> " : "") + BRL(p), passos(l.id, l.sabor, l.qtd, Math.min(disp(it, l.sabor), MAX_LINHA), "r" + i, esc(it.nome), true));
      }).join("") + "</ul>" +
      total("Total na livraria", totalCarrinho()) +
      (dias.length ? '<fieldset class="sh-fieldset"><legend class="sh-fieldset__legend">Vou buscar até</legend><div class="sh-fieldset__body sh-fieldset__body--options dias">' + dias.map(function (s) {
        return '<label class="sh-radio"><input class="sh-radio__input" type="radio" name="ate" value="' + s + '" data-k="d-' + s + '"' + (S.ate === s ? " checked" : "") + '><span class="sh-radio__box"></span><span class="sh-radio__label">' + rotDia(s) + "</span></label>";
      }).join("") + "</div></fieldset>" : alerta("danger", "alerta", textoAlerta("A livraria não tem dia aberto nos próximos dias. Fale com ela pelo WhatsApp."))) +
      nota("Se não der para buscar até lá, a reserva vence sozinha e o item volta para a prateleira.") +
      campo("nome", "fNome", "Seu nome", "given-name", "text", "") +
      campo("tel", "fTel", "Telefone com DDD", "tel", "tel", "(61) 99999-9999") +
      '<div class="sh-visually-hidden" aria-hidden="true"><label for="fSite">Site</label><input id="fSite" tabindex="-1" autocomplete="off"></div>' +
      nota("Usamos nome e telefone só para esta reserva.") +
      (ler(CHAVE.cliente, null) ? '<div class="sh-cluster">' + botaoTexto("Apagar deste aparelho", 'data-act="esquecer" data-k="esquecer"', "sh-btn--ghost sh-btn--sm") + "</div>" : "");
    var pe = !S.carrinho.length ? botaoFechar("Voltar ao catálogo", "ok", "sh-btn--primary")
      : botaoTexto(E.enviando ? "Enviando…" : "Reservar\u00a0· " + BRL(totalCarrinho()), 'data-act="enviar" data-k="enviar"' + (E.enviando || !dias.length ? " disabled" : ""), "sh-btn--primary sh-btn--block");
    return folha("Sua reserva", "Pague e retire na livraria até o dia que escolher.", corpo, pe);
  }
  function campo(c, id, rot, auto, tipo, ph) {
    var erro = S.envio.campos[c];
    return '<div class="sh-field sh-field--required"' + (erro ? ' data-state="error"' : "") + '><label class="sh-field__label" for="' + id + '">' + rot + '</label><input class="sh-input" type="' + tipo + '" id="' + id + '" data-campo="' + c + '" data-k="' + id + '" autocomplete="' + auto + '"' + (tipo === "tel" ? ' inputmode="tel"' : "") +
      (ph ? ' placeholder="' + ph + '"' : "") + ' value="' + esc(S.form[c] || "") + '"' + (erro ? ' aria-invalid="true" aria-describedby="' + id + '-e"' : "") + ">" +
      (erro ? '<p class="sh-field__error" id="' + id + '-e">' + esc(erro) + "</p>" : "") + "</div>";
  }
  function folhaStatus(f) {
    var p = S.pedidos[f.token];
    if (!p) return "";
    var cancelada = p.status === "cancelado", k = ["recebido", "confirmado", "entregue"].indexOf(p.status);
    var w = linkWhats(S.C && S.C.unidade && S.C.unidade.whatsapp);
    var corpo = (f.aviso ? alerta("info", "informacao", textoAlerta(esc(f.aviso)), "status") : "") +
      '<p class="codigo"><span class="sh-display-sm">' + esc(p.numero) + '</span><span class="sh-caption">Diga seu nome e este número no balcão.</span></p>' +
      (!cancelada && p.status !== "entregue" ? alerta("info", "informacao", '<p class="sh-alert__title">' + (p.pago ? "Pagamento recebido" : "Pagamento na livraria") + "</p>" + (p.pago ? textoAlerta("É só buscar.") : ""), "note") : "") +
      (cancelada ? "" : '<ol class="sh-timeline" aria-label="Situação da reserva">' + ["Recebida pela livraria", "Separada\u00a0· é só buscar", "Retirada"].map(function (t, i) {
        return '<li class="sh-timeline__item"' + (i < k ? ' data-state="done"' : i === k ? ' aria-current="step"' : "") + '><span class="sh-timeline__marker" aria-hidden="true"></span><h3 class="sh-timeline__title">' + t + (i === k ? '<span class="sh-visually-hidden"> (agora)</span>' : "") + "</h3></li>";
      }).join("") + "</ol>") +
      '<ul class="sh-list" aria-label="Itens">' + (p.itens || []).map(function (x) { return linhaLista(x.quantidade + " × " + esc(x.nome) + (x.sabor ? "\u00a0· " + esc(x.sabor) : ""), BRL(x.preco_centavos * x.quantidade)); }).join("") + "</ul>" +
      total("Total", p.total_centavos);
    var pe = (w ? '<a class="sh-btn sh-btn--block" href="' + w + '" target="_blank" rel="noopener">' + ic("mensagem", "sh-btn__icon") + '<span class="sh-btn__label">WhatsApp da livraria</span></a>' : "") +
      botaoFechar("Voltar ao catálogo", "ok", "sh-btn--primary");
    var sub = cancelada ? esc(p.motivo ? "Motivo: " + p.motivo : "A livraria cancelou esta reserva.") : p.status === "entregue" ? "Retirada. Obrigado!" : p.retirar_ate ? "Pague e retire na livraria até " + quando(p.retirar_ate) + "." : "";
    return folha(cancelada ? "Reserva cancelada" : "Reserva " + p.numero, sub, corpo, pe);
  }
  function renderCamada() {
    var D = $("#camada"), caixa = $("#folhaBox"), f = S.folha;
    if (!f) return;
    var html = f.tipo === "opcoes" ? folhaOpcoes(f) : f.tipo === "reserva" ? folhaReserva() : folhaStatus(f);
    if (!html) { fecharFolha(); return; }
    caixa.innerHTML = html;
    if (!D.open && window.ShalomSurface) window.ShalomSurface.open(D, porChave(S.abriu));
    if (!D.contains(document.activeElement)) { var x = D.querySelector("[data-sh-close]"); if (x) x.focus({ preventScroll: true }); }
  }
  function abrirFolha(f, opener) {
    S.folha = f; S.abriu = opener || null;
    renderCamada();
  }
  // Depois de fechar (por nós ou pelo DS: Esc, fundo, X), o foco volta para quem abriu, mesmo redesenhado.
  function devolverFoco() {
    var k = S.abriu;
    setTimeout(function () { if (S.folha) return; var el = porChave(k) || $("#conteudo"); el.focus({ preventScroll: true }); }, 80);
  }
  function fecharFolha() {
    var D = $("#camada");
    S.folha = null;
    if (D.open && window.ShalomSurface) window.ShalomSurface.close(D);
    renderPub(); renderBarra();
  }
  $("#camada").addEventListener("close", function () {
    if (S.folha) { S.folha = null; renderPub(); renderBarra(); }
    devolverFoco();
  });

  /* ---------------- carrinho ---------------- */
  function mudar(id, sabor, delta) {
    var it = porId(id); if (!it) return;
    var l = linhaDe(id, sabor), q = (l ? l.qtd : 0) + delta;
    if (delta > 0 && (q > disp(it, sabor) || q > MAX_LINHA || qtdCarrinho() >= MAX_TOTAL)) { anunciar(q > disp(it, sabor) ? "Não há mais no estoque." : "Limite da reserva pelo celular atingido."); return; }
    if (!l && q > 0) S.carrinho.push({ id: id, sabor: sabor || null, qtd: q, nome: it.nome });
    else if (l && q <= 0) S.carrinho.splice(S.carrinho.indexOf(l), 1);
    else if (l) l.qtd = q;
    salvarCarrinho();
    S.envio.erro = "";
    var nq = qtdCarrinho();
    anunciar(it.nome + (sabor ? " " + sabor : "") + ": " + Math.max(q, 0) + ". " + (nq ? nq + (nq === 1 ? " item" : " itens") + ", total " + BRL(totalCarrinho()) + "." : "Reserva vazia."));
    if (S.folha && S.folha.tipo === "reserva" && !nq) { fecharFolha(); return; }
    pintar(function () { renderPub(); renderBarra(); if (S.folha) renderCamada(); });
    if (q <= 0 && !S.folha) { var b = document.querySelector('[data-k="a-' + id + '"]'); if (b) b.focus(); }
  }

  /* ---------------- envio ---------------- */
  function enviar() {
    var E = S.envio;
    if (E.enviando || !S.carrinho.length) return;
    var nome = String(S.form.nome || "").trim(), tel = String(S.form.tel || "").replace(/\D/g, "");
    E.campos = {}; E.erro = "";
    if (nome.length < 2) E.campos.nome = "Escreva seu nome para a livraria achar sua reserva.";
    if (tel.length < 10 || tel.length > 11) E.campos.tel = "Confira o telefone: são 10 ou 11 números, com DDD.";
    if (!S.ate) E.erro = "Escolha até que dia vai buscar.";
    if (E.campos.nome || E.campos.tel || E.erro) { pintar(renderCamada); var c = $(E.campos.nome ? "#fNome" : E.campos.tel ? "#fTel" : "#camada [data-sh-close]"); if (c && c.focus) { c.focus(); mostrarCampo(c); } return; }
    if (!E.idem) E.idem = chaveAleatoria();     // uma chave por tentativa; reusada no "tentar de novo"
    var isca = $("#fSite");
    E.enviando = true;
    pintar(renderCamada);
    rpc("lanchonete_criar_pedido", { p: {
      unidade: UNIDADE, nome: nome, telefone: tel, retirar_ate: S.ate, idempotencia: E.idem, site: isca ? isca.value : "",
      itens: S.carrinho.map(function (l) { var x = { item_id: l.id, quantidade: l.qtd }; if (l.sabor) x.sabor = l.sabor; return x; })
    } }).then(function (r) {
      E.enviando = false;
      if (r.error || !r.data) { erroNoEnvio(r.error); return; }
      var p = r.data;
      E.idem = null; E.erro = ""; E.campos = {};
      S.form = { nome: nome, tel: fmtTel(tel) }; gravar(CHAVE.cliente, S.form);
      S.pedidos[p.token] = p; guardarToken(p.token);
      S.carrinho = []; salvarCarrinho();
      S.folha = { tipo: "status", token: p.token, aviso: p.repetido ? "Esta reserva já tinha chegado. Nada foi enviado em dobro." : "" };
      S.abriu = "meu-" + p.numero;
      tudo();
      var f = $("#camada [data-sh-close]"); if (f) f.focus();
      anunciar("Reserva feita. Número " + p.numero + ". Pague e retire até " + quando(p.retirar_ate) + ".");
      carregar(true);   // o estoque mudou
    });
  }
  function erroNoEnvio(err) {
    var E = S.envio;
    if (!erroDeRegra(err)) { E.erro = FALHA_REDE; pintar(renderCamada); return; }   // pode ter chegado: mantém a chave
    E.idem = null;                                                                    // recusada: nada gravado
    var cod = err.message, hint = err.hint || "Não foi possível fazer a reserva.";
    if (cod === "NOME_INVALIDO" || cod === "TELEFONE_INVALIDO") {
      E.campos[cod === "NOME_INVALIDO" ? "nome" : "tel"] = hint;
      pintar(renderCamada); var c = $(cod === "NOME_INVALIDO" ? "#fNome" : "#fTel"); if (c) { c.focus(); mostrarCampo(c); } return;
    }
    E.erro = hint;
    // Estoque, catálogo ou dia de retirada mudaram: recarrega e ajusta a reserva.
    carregar(true).then(function () { E.erro = E.erro || hint; pintar(renderCamada); });
    pintar(renderCamada);
  }

  /* ---------------- eventos ---------------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]");
    if (!b || b.disabled) return;
    var a = b.getAttribute("data-act"), id = b.getAttribute("data-id"), v = b.getAttribute("data-v");
    switch (a) {
      case "recarregar": S.carga = "carregando"; $("#pub").innerHTML = '<p class="sh-body" role="status">Carregando…</p>'; carregar(); break;
      case "cat": S.cat = id; pintar(renderPub); break;
      case "mais": mudar(id, v, 1); break;
      case "menos": mudar(id, v, -1); break;
      case "opcoes": abrirFolha({ tipo: "opcoes", id: id }, b.getAttribute("data-k")); break;
      case "reservar": S.envio.erro = ""; abrirFolha({ tipo: "reserva" }, "reservar"); break;
      case "enviar": enviar(); break;
      case "status": abrirFolha({ tipo: "status", token: b.getAttribute("data-token") }, b.getAttribute("data-k")); break;
      case "esquecer": gravar(CHAVE.cliente, null); S.form = { nome: "", tel: "" }; pintar(renderCamada); anunciar("Nome e telefone apagados deste aparelho."); var n = $("#fNome"); if (n) n.focus(); break;
    }
  });
  // O DS avisa o toque em menos/mais; quem guarda a quantidade é esta página.
  document.addEventListener("sh:quantity:change", function (ev) {
    var host = ev.target, id = host.getAttribute("data-id");
    if (!id) return;
    ev.preventDefault();
    mudar(id, host.getAttribute("data-v"), ev.detail.value > ev.detail.previous ? 1 : -1);
  });
  document.addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.hasAttribute && t.hasAttribute("data-busca")) { S.busca = t.value; pintar(renderPub); return; }
    var c = t.getAttribute && t.getAttribute("data-campo");
    if (!c) return;
    if (c === "tel") { var f = fmtTel(t.value); if (f !== t.value) t.value = f; }
    S.form[c] = t.value;
    if (S.envio.campos[c]) {
      delete S.envio.campos[c]; t.removeAttribute("aria-invalid");
      var caixa = t.parentNode, e = caixa.querySelector(".sh-field__error");
      caixa.removeAttribute("data-state"); if (e) e.remove();
    }
  });
  document.addEventListener("change", function (ev) {
    if (ev.target.matches && ev.target.matches('#camada input[name="ate"]')) S.ate = ev.target.value;
  });
  document.addEventListener("keydown", function (ev) {
    if (S.folha && ev.key === "Enter" && ev.target.matches && ev.target.matches("#camada input.sh-input")) { ev.preventDefault(); enviar(); }
  });

  /* ---------------- ciclo de vida ---------------- */
  setInterval(function () { if (document.visibilityState === "visible" && ativas().length) atualizarReservas(); }, ACOMPANHAR_MS);
  setInterval(function () { if (document.visibilityState === "visible" && S.carga === "ok") carregar(true); }, RECARREGAR_MS);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { atualizarReservas(); carregar(true); } });

  if (!cliente()) { S.carga = "erro"; pintar(tudo); }
  else Promise.all([carregar(), atualizarReservas()]).then(function () { if (S.tokens.length) pintar(renderPub); });
})();
