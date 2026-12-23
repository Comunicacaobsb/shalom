/* =====================================================================
   Lanchonete Shalom | SH82 · página pública (cardápio + pedido pelo celular)
   ---------------------------------------------------------------------
   Toda regra mora no servidor (Supabase, esquema "lanchonete"). Esta página
   só chama três funções públicas com a chave anon:
     lanchonete_cardapio(p_unidade)      -> cardápio, horários e situação
     lanchonete_criar_pedido(p)          -> cria ou junta um pedido
     lanchonete_meus_pedidos(p_tokens)   -> acompanha os pedidos do aparelho
   Contrato: shalom-brasilia-sistemas/docs/decisoes/2026-10-21-sh82-contrato-funcoes.md
   Valores em centavos. Todo texto vindo do banco passa por esc() antes de
   entrar no HTML.

   Desenvolvimento local: só quando a página roda em localhost/127.0.0.1,
   localStorage.sh82_supabase_dev = '{"url":"http://127.0.0.1:54321","anonKey":"..."}'
   aponta para o Supabase local sem mexer em js/config.js (que é de produção).
   ===================================================================== */
(function () {
  "use strict";

  // A página da unidade diz qual é (data-unidade); a página de evento recebe ?u=<id>.
  var UNIDADE = document.body.getAttribute("data-unidade") || new URLSearchParams(location.search).get("u") || "asasul";
  // Carrinho e pedidos guardados por unidade; a Asa Sul mantém as chaves de antes.
  var PREFIXO = UNIDADE === "asasul" ? "sh82" : "lanche_" + UNIDADE;
  var CHAVE = { carrinho: PREFIXO + "_carrinho", cliente: "sh82_cliente", pedidos: PREFIXO + "_pedidos" };
  var MAX_TOKENS = 10, MAX_LINHA = 20, MAX_TOTAL = 50;
  var ACOMPANHAR_MS = 8000, RECARREGAR_MS = 60000;

  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var ESTADO_TXT = { recebido: "Recebido\u00a0· confirme no balcão", confirmado: "Confirmado\u00a0· já vai sair", entregue: "Entregue", cancelado: "Cancelado", juntado: "Juntado a outro pedido" };
  var FALHA_REDE = "Não conseguimos enviar agora. Seu pedido continua aqui; tente de novo.";

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var fmtBRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function BRL(c) { return fmtBRL.format((Number(c) || 0) / 100); }
  function dt(s) { return new Date(String(s).slice(0, 10) + "T12:00:00Z"); }
  function dow(s) { return dt(s).getUTCDay(); }
  function ddmm(s) { s = String(s); return s.slice(8, 10) + "/" + s.slice(5, 7); }
  function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; }
  function hora(h) { if (!h) return ""; var p = String(h).split(":"); return Number(p[0]) + "h" + (p[1] && p[1] !== "00" ? p[1] : ""); }
  function hojeSP() { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
  function horaSP(iso) { if (!iso) return ""; var d = new Date(iso); if (!isFinite(d.getTime())) return ""; return new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" }).format(d).replace(":", "h"); }
  function ic(nome, cls) { return '<i data-sh-icon="' + nome + '"' + (cls ? ' class="' + cls + '"' : "") + "></i>"; }
  function fmtTel(v) {
    var d = String(v || "").replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d ? "(" + d : "";
    if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
  }
  function chaveAleatoria() {
    var a = new Uint8Array(18);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return "sh82-" + Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function ler(k, padrao) { try { var v = localStorage.getItem(k); return v == null ? padrao : JSON.parse(v); } catch (e) { return padrao; } }
  function gravar(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* aparelho sem armazenamento: segue sem lembrar */ } }
  function $(s, c) { return (c || document).querySelector(s); }
  /* Luminância relativa (WCAG) de #RRGGBB: acima de ~0,18 o texto escuro lê melhor que o claro. */
  function luminancia(hex) {
    var c = [1, 3, 5].map(function (i) { var v = parseInt(String(hex).slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  /* ---------------- conexão ---------------- */
  function configuracao() {
    var cfg = window.SHALOM_SUPABASE || {};
    var local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (local) {
      var dev = ler("sh82_supabase_dev", null);
      if (dev && dev.url && dev.anonKey) cfg = dev;
    }
    return cfg;
  }
  var sb = null;
  function cliente() {
    if (sb) return sb;
    var cfg = configuracao();
    if (!cfg.url || !cfg.anonKey || !window.supabase || !window.supabase.createClient) return null;
    sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    return sb;
  }
  function rpc(nome, args) {
    var c = cliente();
    if (!c) return Promise.resolve({ data: null, error: { message: "SEM_CONEXAO" } });
    return c.rpc(nome, args).then(function (r) { return r; }, function (e) { return { data: null, error: { message: String(e && e.message || e) } }; });
  }
  // Erro de regra do servidor: P0001 com mensagem = código e hint = frase pronta.
  function erroDeRegra(err) { return !!(err && err.code === "P0001" && err.message); }

  /* ---------------- estado ---------------- */
  var S = {
    carga: "carregando",      // carregando | ok | erro
    C: null, json: "",        // cardápio do servidor
    desatualizado: false,
    carrinho: [],             // [{id, sabor, qtd}]
    form: ler(CHAVE.cliente, null) || { nome: "", tel: "" },
    lembrado: !!ler(CHAVE.cliente, null),
    tokens: (ler(CHAVE.pedidos, []) || []).filter(function (t) { return typeof t === "string" && t; }).slice(-MAX_TOKENS),
    pedidos: {},              // token -> PedidoPublico
    avisos: [],               // recados que a pessoa precisa ver (carrinho revalidado, pedido juntado)
    juntar: true,
    envio: { idem: null, enviando: false, erro: "", info: "", campos: {} },
    folha: null, abriu: null, sitVista: ""
  };
  (function () {
    var c = ler(CHAVE.carrinho, null);
    if (c && Array.isArray(c.linhas)) { S.carrinho = c.linhas.filter(function (l) { return l && l.id && l.qtd > 0; }); S.carrinhoDia = c.dia || null; }
  })();
  function salvarCarrinho() { gravar(CHAVE.carrinho, S.carrinho.length ? { dia: S.C ? S.C.hoje : hojeSP(), linhas: S.carrinho } : null); }
  function salvarTokens() { gravar(CHAVE.pedidos, S.tokens.length ? S.tokens : null); }

  /* ---------------- cardápio ---------------- */
  var itensHoje = {};       // id -> item pedível hoje (padrão + especiais de hoje)
  function indexar() {
    itensHoje = {};
    if (!S.C) return;
    (S.C.padrao || []).forEach(function (i) { itensHoje[i.id] = i; });
    ((S.C.dias && S.C.dias[0] && S.C.dias[0].especiais) || []).forEach(function (i) { itensHoje[i.id] = i; });
  }
  function porId(id) { return itensHoje[id] || null; }
  function sit() { return (S.C && S.C.situacao) || {}; }
  function podePedir() { return !!sit().pode_pedir; }
  function precoLinha(l) {
    var it = porId(l.id); if (!it) return 0;
    if (l.sabor) { var s = (it.sabores || []).filter(function (x) { return x.nome === l.sabor; })[0]; return s ? s.preco_centavos : 0; }
    return it.preco_centavos;
  }
  function totalCarrinho() { return S.carrinho.reduce(function (t, l) { return t + precoLinha(l) * l.qtd; }, 0); }
  function qtdCarrinho() { return S.carrinho.reduce(function (t, l) { return t + l.qtd; }, 0); }
  function qtdDe(id) { return S.carrinho.filter(function (l) { return l.id === id; }).reduce(function (t, l) { return t + l.qtd; }, 0); }
  function temFaixa(it) { var p = {}; (it.sabores || []).forEach(function (s) { p[s.preco_centavos] = 1; }); return Object.keys(p).length > 1; }
  function precoTxt(it) { return (temFaixa(it) ? "<small>a partir de</small> " : "") + esc(BRL(it.sabores && it.sabores.length ? it.a_partir_de : it.preco_centavos)); }
  function notaDoDia(d) { var n = S.C && S.C.unidade && S.C.unidade.notas; return (n && n[d]) || ""; }

  // Tira do carrinho o que não está mais no cardápio de hoje (sumiu, acabou ou trocou de sabor).
  function revalidarCarrinho() {
    if (!S.C) return;
    if (S.carrinhoDia && S.carrinhoDia !== S.C.hoje) { S.carrinho = []; S.carrinhoDia = S.C.hoje; salvarCarrinho(); return; }
    S.carrinhoDia = S.C.hoje;
    var saiu = [];
    S.carrinho = S.carrinho.filter(function (l) {
      var it = porId(l.id);
      var ok = it && !it.esgotado && (it.sabores && it.sabores.length
        ? (l.sabor && it.sabores.some(function (s) { return s.nome === l.sabor; }))
        : !l.sabor);
      if (!ok) {
        var nome = l.nomeVisto || (it && it.nome) || "Um item";
        var motivo = it && it.esgotado ? "acabou hoje" : "não está mais no cardápio de hoje";
        var txt = "“" + nome + (l.sabor ? "\u00a0· " + l.sabor : "") + "” " + motivo + " e saiu do seu pedido.";
        if (saiu.indexOf(txt) === -1) saiu.push(txt);
      }
      return ok;
    });
    S.carrinho.forEach(function (l) { var it = porId(l.id); if (it) l.nomeVisto = it.nome; });
    if (saiu.length) {
      if (S.folha && S.folha.tipo === "pedido") { S.envio.erro = ""; S.envio.info = saiu.join(" ") + " Confira e envie de novo."; }
      else saiu.forEach(function (t) { S.avisos.push(t); });
      anunciar(saiu.join(" "));
    }
    salvarCarrinho();
    return saiu;
  }

  function carregarCardapio(silencioso) {
    if (!silencioso) { S.carga = S.C ? S.carga : "carregando"; }
    return rpc("lanchonete_cardapio", { p_unidade: UNIDADE }).then(function (r) {
      if (r.error || !r.data) {
        if (S.C) { S.desatualizado = true; pintar(renderTudo); return; }
        S.carga = "erro"; S.erroCarga = erroDeRegra(r.error) && r.error.hint ? r.error.hint : "";
        pintar(renderTudo); return;
      }
      var j = JSON.stringify(r.data);
      var mudou = j !== S.json || S.desatualizado || S.carga !== "ok";
      var sitAntes = S.C ? textoSituacao() + "|" + podePedir() : null;
      S.json = j; S.C = r.data; S.carga = "ok"; S.desatualizado = false; S.ultimaCarga = Date.now();
      indexar(); revalidarCarrinho();
      if (sitAntes && sitAntes !== textoSituacao() + "|" + podePedir()) {
        anunciar(textoSituacao() + ". " + (podePedir() ? "Pedidos pelo celular abertos." : sit().aberto ? "Pedidos pelo celular pausados agora." : "Pedidos pelo celular abrem no horário."));
      }
      if (S.folha && S.folha.tipo === "pedido" && !S.carrinho.length) fecharFolha();
      if (mudou) pintar(function () { renderTopo(); renderPub(); renderBarra(); if (!digitando()) renderCamada(); });
    });
  }

  /* ---------------- pedidos do aparelho ---------------- */
  function listaPedidos() { return S.tokens.map(function (t) { return S.pedidos[t]; }).filter(Boolean); }
  function hoje() { return (S.C && S.C.hoje) || hojeSP(); }
  function pedidosVisiveis() { return listaPedidos().filter(function (p) { return p.dia === hoje() && p.status !== "entregue" && p.status !== "juntado"; }); }
  function alvoJuntar() { return listaPedidos().filter(function (p) { return p.status === "recebido" && p.dia === hoje(); })[0] || null; }
  function acompanhando() { return listaPedidos().some(function (p) { return p.status === "recebido" || p.status === "confirmado"; }) || S.tokens.some(function (t) { return !S.pedidos[t]; }); }
  function guardarToken(t) {
    if (!t) return;
    if (S.tokens.indexOf(t) === -1) S.tokens.push(t);
    while (S.tokens.length > MAX_TOKENS) {
      var fim = S.tokens.filter(function (x) { var p = S.pedidos[x]; return p && (p.status === "entregue" || p.status === "cancelado" || p.status === "juntado"); })[0];
      S.tokens.splice(S.tokens.indexOf(fim || S.tokens[0]), 1);
    }
    salvarTokens();
  }
  function tirarToken(t) { S.tokens = S.tokens.filter(function (x) { return x !== t; }); delete S.pedidos[t]; salvarTokens(); }

  var buscandoPedidos = false;
  function atualizarPedidos() {
    if (buscandoPedidos || !S.tokens.length) return Promise.resolve();
    buscandoPedidos = true;
    var pedidos = S.tokens.slice(), alvoAntes = alvoJuntar(), alvoAntesT = alvoAntes && alvoAntes.token;
    return rpc("lanchonete_meus_pedidos", { p_tokens: pedidos }).then(function (r) {
      buscandoPedidos = false;
      if (r.error || !Array.isArray(r.data)) return;   // sem rede: tenta de novo no próximo ciclo
      var vistos = {}, trocou = false, d = hoje();
      r.data.forEach(function (p) {
        vistos[p.token] = true;
        var antes = S.pedidos[p.token];
        S.pedidos[p.token] = p;
        if (antes && antes.status !== p.status && p.status !== "juntado") anunciar("Pedido " + p.numero + ": " + ESTADO_TXT[p.status] + ".");
        if (p.status === "juntado" && p.juntado_ao && p.juntado_ao.token) {
          var novo = p.juntado_ao.token, i = S.tokens.indexOf(p.token);
          if (S.tokens.indexOf(novo) === -1) S.tokens.splice(i, 1, novo); else S.tokens.splice(i, 1);
          var msg = "O pedido " + p.numero + " foi juntado ao pedido " + p.juntado_ao.numero + " no balcão. Acompanhe pelo número " + p.juntado_ao.numero + ".";
          S.avisos.push(msg); anunciar(msg);
          if (S.folha && S.folha.tipo === "status" && S.folha.token === p.token) { S.folha.token = novo; S.folha.aviso = msg; }
          delete S.pedidos[p.token];
          trocou = true;
        }
      });
      // Tokens que o servidor não conhece mais e pedidos de outros dias saem da lista.
      S.tokens = S.tokens.filter(function (t) {
        if (pedidos.indexOf(t) === -1) return true;          // chegou agora (troca de juntado)
        if (!vistos[t]) { delete S.pedidos[t]; return false; }
        var p = S.pedidos[t];
        if (p && p.dia < d && p.status !== "recebido" && p.status !== "confirmado") { delete S.pedidos[t]; return false; }
        return true;
      });
      salvarTokens();
      if (S.folha && S.folha.tipo === "status" && !S.pedidos[S.folha.token] && !trocou) fecharFolha();
      var alvoDepois = alvoJuntar(), mudouAlvo = (alvoDepois && alvoDepois.token) !== alvoAntesT;
      pintar(function () {
        renderPub();
        if (S.folha && (S.folha.tipo === "status" || (S.folha.tipo === "pedido" && mudouAlvo && !digitando()))) renderCamada();
      });
      if (trocou) return atualizarPedidos();
    });
  }

  /* ---------------- texto da situação ---------------- */
  // Duas partes: a palavra e o quando. O alto da página mostra separado; o aviso falado, junto.
  function situacao() {
    var s = sit();
    if (s.aberto) return ["Aberto agora", s.fecha_as ? "até " + hora(s.fecha_as) : ""];
    var p = s.proxima_abertura;
    if (!p) return ["Fechado agora", ""];
    var quando = p.em_dias === 0 ? "hoje" : p.em_dias === 1 ? "amanhã" : p.em_dias < 7 ? (p.dia === 0 || p.dia === 6 ? "no " : "na ") + DIAS[p.dia] : "em " + ddmm(p.data);
    return ["Fechado agora", "abre " + quando + " às " + hora(p.abre)];
  }
  function textoSituacao() { return situacao().filter(Boolean).join("\u00a0· "); }

  /* ---------------- render ---------------- */
  // Redesenha sem perder o foco (data-k identifica o controle) nem o cursor do campo.
  function porChave(k) { return k ? document.querySelector('[data-k="' + (window.CSS && CSS.escape ? CSS.escape(k) : k) + '"]') : null; }
  function pintar(fn) {
    var a = document.activeElement, k = a && a.getAttribute ? a.getAttribute("data-k") : null;
    var sel = a && a.tagName === "INPUT" && a.type !== "number" && a.type !== "radio" ? [a.selectionStart, a.selectionEnd] : null;
    fn();
    if (k) {
      var el = porChave(k);
      if (el && el !== document.activeElement) {
        el.focus({ preventScroll: true });
        if (sel && el.setSelectionRange) { try { el.setSelectionRange(sel[0], sel[1]); } catch (e) { /* tipo sem seleção */ } }
      }
    }
  }
  function digitando() { var a = document.activeElement; return !!(a && a.matches && a.matches("#camada input.sh-input")); }
  function renderTudo() { renderTopo(); renderPub(); renderBarra(); renderCamada(); }

  function renderTopo() {
    if (!S.C) return;
    var u = S.C.unidade || {}, nome = String(u.nome || "Lanchonete Shalom").trim(), marca = u.marca || "SH82";
    var tema = window.sh82Tema ? window.sh82Tema("unidade", u.cor, u.cor_fundo) : "";
    document.documentElement.setAttribute("data-sh-theme", tema || "sh82");
    document.title = nome + " | " + marca + " · Cardápio";
    $("#marcaTopo").textContent = marca;
    $("#heroMarca").textContent = marca;
    $("#heroNome").textContent = nome;
    // Evento: datas (o local, que costuma ser longo, fica nas informações).
    $("#heroSub").textContent = u.tipo === "evento" ? ddmm(u.inicio) + " a " + ddmm(u.fim) + "\u00a0· Cardápio" : (u.local ? u.local + "\u00a0· " : "") + "Cardápio";
    // O balcão acende (luminárias) quando está aberto. A palavra está sempre escrita.
    var s = sit(), p = situacao();
    var h = '<p class="abertura__linha"><span class="sh-badge ' + (s.aberto ? "sh-badge--success" : "sh-badge--neutral") + '">' + (s.aberto ? '<span class="sh-badge__dot" aria-hidden="true"></span>' : "") + p[0] + "</span>" +
      (p[1] ? '<span class="abertura__quando">' + esc(cap(p[1])) + "</span>" : "") + "</p>" +
      '<p class="sh-body">' + (podePedir() ? "Peça pelo celular. O pagamento e a confirmação são no balcão." : s.aberto ? "Veja o cardápio e peça direto no balcão." : "Pedidos pelo celular abrem no horário. Você já pode olhar o cardápio.") + "</p>";
    if (h !== S.sitVista) { S.sitVista = h; $("#heroSit").innerHTML = h; }
    $("#abertura").setAttribute("data-balcao", s.aberto ? "aceso" : "apagado");
  }

  /* Horário do item (ex.: almoço a partir das 12h): fora dele o item aparece, mas não dá para pedir. */
  function hm(t) { var p = String(t).split(":"); return Number(p[0]) + "h" + (p[1] && p[1] !== "00" ? p[1] : ""); }
  function horarioItem(it) {
    if (it.hora_de && it.hora_ate) return "das " + hm(it.hora_de) + " às " + hm(it.hora_ate);
    if (it.hora_de) return "a partir das " + hm(it.hora_de);
    if (it.hora_ate) return "até as " + hm(it.hora_ate);
    return "";
  }
  function foraDaHora(it) {
    var a = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
    return !!((it.hora_de && a < it.hora_de) || (it.hora_ate && a >= it.hora_ate));
  }

  function selo(texto, tipo) { return '<span class="sh-badge sh-badge--sm' + (tipo ? " sh-badge--" + tipo : "") + '">' + esc(texto) + "</span>"; }
  function alerta(tipo, icone, corpo, papel) {
    return '<div class="sh-alert sh-alert--' + tipo + '"' + (papel ? ' role="' + papel + '"' : "") + ">" + ic(icone, "sh-alert__icon") + '<div class="sh-alert__content">' + corpo + "</div></div>";
  }
  function textoAlerta(t) { return '<p class="sh-alert__text">' + t + "</p>"; }
  function botao(rotulo, attrs, classes, icone) {
    return '<button type="button" class="sh-btn' + (classes ? " " + classes : "") + '" ' + attrs + ">" + (icone ? ic(icone, "sh-btn__icon") : "") + '<span class="sh-btn__label">' + rotulo + "</span></button>";
  }
  function botaoIcone(icone, attrs, classes) {
    return '<button type="button" class="sh-btn sh-btn--icon sh-btn--sm' + (classes ? " " + classes : "") + '" ' + attrs + ">" + ic(icone, "sh-btn__icon") + "</button>";
  }
  function vazio(t) { return '<p class="sh-body">' + t + "</p>"; }
  function nota(t) { return '<p class="sh-caption">' + esc(t) + "</p>"; }
  // Campo de quantidade do DS. O script do DS avisa o toque (sh:quantity:change) e a página decide.
  function quantidade(o) {
    return '<div class="sh-quantity" data-sh-quantity data-sh-double-tap="allow" data-qtd="' + o.tipo + '"' + (o.id != null ? ' data-id="' + esc(o.id) + '"' : "") + (o.i != null ? ' data-i="' + o.i + '"' : "") + ">" +
      '<button type="button" class="sh-quantity__minus" data-k="' + esc(o.km) + '" aria-label="' + o.tirar + '">' + ic(o.lixo ? "excluir" : "menos") + "</button>" +
      '<input class="sh-quantity__value" type="number" inputmode="numeric" min="0" max="' + o.max + '" step="1" value="' + o.q + '" readonly aria-label="Quantidade de ' + o.nome + '">' +
      '<button type="button" class="sh-quantity__plus" data-k="' + esc(o.kp) + '" aria-label="' + o.mais + '">' + ic("mais") + "</button></div>";
  }
  function maximo(q) { return Math.max(q, Math.min(MAX_LINHA, q + MAX_TOTAL - qtdCarrinho())); }

  function botaoItem(it, grande) {
    if (it.esgotado) return selo("Acabou hoje", "danger");
    if (foraDaHora(it)) return selo(cap(horarioItem(it)));
    var q = qtdDe(it.id), nome = esc(it.nome);
    if (!podePedir()) return "";      // fora do horário o cardápio é só leitura: nada de botão apagado em cada linha
    if (it.sabores && it.sabores.length) {
      var attrs = 'data-act="sabor" data-id="' + esc(it.id) + '" data-k="sab-' + esc(it.id) + '" aria-haspopup="dialog"' +
        ' aria-label="' + (q ? q + " " + nome + " no pedido. Mudar sabores" : "Escolher sabores de " + nome) + '"';
      return botao(q ? q + " no pedido\u00a0· mudar" : (grande ? "Escolher sabores" : "Sabores"), attrs, grande ? "sh-btn--primary" : "sh-btn--sm");
    }
    if (q) {
      return quantidade({ tipo: "item", id: it.id, q: q, max: maximo(q), nome: nome, km: "m-" + it.id, kp: "a-" + it.id, lixo: q === 1, tirar: "Tirar um " + nome, mais: "Mais um " + nome });
    }
    var soma = 'data-act="mais" data-id="' + esc(it.id) + '" data-k="a-' + esc(it.id) + '" aria-label="Adicionar ao pedido: ' + nome + '"';
    return grande ? botao("Adicionar ao pedido", soma, "sh-btn--primary", "mais") : botaoIcone("mais", soma);
  }

  function nomesSabores(it) { return (it.sabores || []).map(function (x) { return x.nome; }).join(", "); }
  // Fora do horário do item, o horário já está no lugar do botão; não repete na descrição.
  function descricao(it) { return [it.descricao || nomesSabores(it), foraDaHora(it) && !it.esgotado ? "" : cap(horarioItem(it))].filter(Boolean).join("\u00a0· "); }
  // Especial do dia: letra grande, preço grande. O botão cheio só aparece quando o prato é um só.
  function prato(it, sozinho) {
    var d = descricao(it);
    return '<article class="hoje__prato"><h3 class="' + (sozinho ? "sh-heading-1" : "sh-heading-3") + '">' + esc(it.nome) + "</h3>" +
      (d ? '<p class="sh-body">' + esc(d) + "</p>" : "") +
      '<div class="hoje__pe"><p class="item__preco ' + (sozinho ? "sh-heading-3" : "sh-title-lg") + '">' + precoTxt(it) + "</p>" + botaoItem(it, sozinho) + "</div></article>";
  }
  function recado(icone, corpo, cor) { return '<div class="sh-tile sh-tile--' + cor + ' recado" role="note">' + ic(icone) + '<p class="sh-body">' + corpo + "</p></div>"; }

  function faixaPedido(p, varios, k) {
    var nome = (varios ? "Pedido " : "Seu pedido ") + esc(p.numero);
    return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + nome + '</p><p class="sh-list__sub">' + esc(ESTADO_TXT[p.status] || p.status) + "</p></div>" +
      '<div class="sh-list__actions">' + botao("Acompanhar", 'data-act="status" data-token="' + esc(p.token) + '" data-k="' + k + esc(p.numero) + '" aria-haspopup="dialog" aria-label="Acompanhar o pedido ' + esc(p.numero) + '"', "sh-btn--sm") + "</div></li>";
  }

  function tituloSecao(id, titulo, extra) {
    return '<div class="sh-page__section-head"><h2 class="sh-heading-2" id="' + id + '">' + titulo + "</h2>" + (extra ? '<span class="sh-caption">' + esc(extra) + "</span>" : "") + "</div>";
  }
  function grupo(g) {
    return '<div class="grupo"><h3 class="sh-title-lg">' + esc(g.nome) + '</h3><ul class="sh-list" aria-label="' + esc(g.nome) + '">' + g.itens.map(linhaItem).join("") + "</ul></div>";
  }

  function renderPub() {
    var host = $("#pub");
    if (S.carga === "carregando") return;
    host.removeAttribute("aria-busy");
    var meus = pedidosVisiveis();
    var faixas = meus.length ? '<div class="sh-tile sh-tile--blush"><ul class="sh-list" aria-label="Seus pedidos de hoje">' + meus.map(function (p) { return faixaPedido(p, meus.length > 1, "meu-"); }).join("") + "</ul></div>" : "";

    $("#abertura").toggleAttribute("data-falha", S.carga === "erro");
    if (S.carga === "erro") {
      host.innerHTML = '<div class="recados">' + faixas + alerta("danger", "alerta", textoAlerta(esc(S.erroCarga || "Não conseguimos carregar o cardápio agora. Confira sua internet e tente de novo.")), "alert") +
        '<div class="sh-cluster">' + botao("Tentar de novo", 'data-act="recarregar" data-k="recarregar"', "sh-btn--primary", "atualizar") + "</div></div>";
      return;
    }

    var C = S.C, s = sit(), d = dow(C.hoje), esp = (C.dias && C.dias[0] && C.dias[0].especiais) || [];
    var u = C.unidade || {}, evento = u.tipo === "evento", prox = (C.dias || []).slice(1, 8);
    var r = "";
    if (S.desatualizado) r += alerta("warning", "alerta", textoAlerta("Sem conexão agora. Mostrando o cardápio carregado às " + esc(horaSP(new Date(S.ultimaCarga).toISOString())) + "."), "note");
    if (s.aberto && !s.recebendo) r += alerta("warning", "informacao", '<p class="sh-alert__title">Pedidos pelo celular pausados agora.</p>' + textoAlerta("Faça seu pedido direto no balcão."), "note");
    r += faixas;
    if (S.avisos.length) {
      r += alerta("info", "informacao", S.avisos.map(function (a) { return textoAlerta(esc(a)); }).join("") +
        "<p>" + botao("Entendi", 'data-act="ok-avisos" data-k="ok-avisos"', "sh-btn--sm") + "</p>", "status");
    }
    if (u.aviso) r += recado("avisos", esc(u.aviso), "quiet");
    var h = r ? '<div class="recados">' + r + "</div>" : "";

    // Itens agrupados pelas categorias, na ordem do servidor. Evento junta os de todo dia e os de hoje num bloco só.
    var todos = (C.padrao || []).concat(evento ? esp : []), ids = {};
    var grupos = (C.categorias || []).map(function (c) { ids[c.id] = 1; return { nome: c.nome, itens: todos.filter(function (i) { return i.categoria_id === c.id; }) }; });
    grupos.push({ nome: "Outros", itens: todos.filter(function (i) { return !ids[i.categoria_id]; }) });
    grupos = grupos.filter(function (g) { return g.itens.length; });

    var quandoHoje = DIAS[d] + ", " + ddmm(C.hoje), seguinte = prox.filter(function (x) { return x.especiais && x.especiais.length; })[0];
    var recadoDoDia = notaDoDia(d) ? '<p class="sh-body">' + esc(notaDoDia(d)) + "</p>" : "";
    if (evento) {
      h += '<section class="sh-page__section" aria-labelledby="hHoje">' + tituloSecao("hHoje", "Hoje", quandoHoje) +
        (grupos.length ? '<div class="grupos grupos--largos">' + grupos.map(grupo).join("") + "</div>" : vazio("O cardápio de hoje ainda não foi cadastrado.")) + recadoDoDia + "</section>";
    } else {
      h += '<div class="cardapio"><section class="cardapio__hoje" aria-labelledby="hHoje"><div class="sh-tile sh-tile--cool hoje">' +
        '<div class="hoje__topo"><h2 class="sh-title-lg" id="hHoje">Hoje</h2><p class="sh-tile__meta">' + esc(quandoHoje) + "</p></div>" +
        (esp.length ? esp.map(function (it) { return prato(it, esp.length === 1); }).join("") : '<p class="sh-heading-2">Vale o menu padrão.</p>') + recadoDoDia +
        (!esp.length && seguinte ? '<div class="dia"><p class="sh-tile__meta">' + esc(quandoDia(seguinte.data, prox)) + "</p>" + itensDoDia(seguinte.especiais) + "</div>" : "") + "</div></section>" +
        '<section class="cardapio__lista sh-page__section" aria-labelledby="hPadrao">' + tituloSecao("hPadrao", "Menu padrão", "todo dia") +
        (grupos.length ? '<div class="grupos">' + grupos.map(grupo).join("") + "</div>" : vazio("O menu padrão ainda não foi cadastrado.")) + "</section>" + infos() + "</div>";
    }

    // Próximos dias: a semana inteira à vista, um bloco por dia.
    if (prox.length) {
      var cores = ["warm", "blush", "cool"], n = 0;
      h += '<section class="sh-page__section" aria-labelledby="hProx">' + tituloSecao("hProx", "Próximos dias") + '<ul class="sh-reel sh-rail semana" data-k="semana" aria-labelledby="hProx" tabindex="0">' +
        prox.map(function (x) {
          var dd = dow(x.data), es = x.especiais || [], nt = notaDoDia(dd), cor = es.length || nt ? cores[n++ % 3] : "quiet";
          return '<li><article class="sh-tile sh-tile--' + cor + '"><h3 class="dia"><span class="sh-tile__meta">' + esc(cap(DIAS[dd])) + '</span><span class="sh-tile__value">' + esc(ddmm(x.data)) + "</span></h3>" +
            '<div class="dia sh-tile__push">' + (es.length ? itensDoDia(es) : '<p class="sh-tile__meta">' + (evento ? "Só os itens de todos os dias" : "Só o menu padrão") + "</p>") + (nt ? '<p class="sh-tile__meta">' + esc(nt) + "</p>" : "") + "</div></article></li>";
        }).join("") + "</ul></section>";
    }
    if (evento) h += infos(true);
    // O cardápio se redesenha a cada pedido: a faixa dos dias fica onde a pessoa a deixou.
    var faixa = host.querySelector(".semana"), rolagem = faixa ? faixa.scrollLeft : 0;
    host.innerHTML = h;
    if (rolagem && (faixa = host.querySelector(".semana"))) faixa.scrollLeft = rolagem;
    var ir = $('a[href="#hProx"]');
    if (ir) ir.hidden = !prox.length;
  }
  function quandoDia(data, prox) { return prox[0] && prox[0].data === data ? "Amanhã, " + ddmm(data) : cap(DIAS[dow(data)]) + ", " + ddmm(data); }
  function itensDoDia(es) { return es.map(function (it) { return '<div><p class="sh-tile__title">' + esc(it.nome) + '</p><p class="sh-tile__meta">' + precoTxt(it) + "</p></div>"; }).join(""); }

  function linhaItem(it) {
    var d = descricao(it), b = botaoItem(it, false);
    return '<li class="sh-list__row"' + (it.esgotado ? ' aria-disabled="true"' : "") + '><div class="sh-list__main item' + (b ? "" : " item--lido") + '"><div class="item__texto"><p class="sh-list__title">' + esc(it.nome) + "</p>" +
      (d ? '<p class="sh-list__sub">' + esc(d) + "</p>" : "") + '</div><p class="item__preco">' + precoTxt(it) + "</p></div>" +
      (b ? '<div class="sh-list__actions item__acao">' + b + "</div>" : "") + "</li>";
  }

  function linkInstagram(v) {
    var m = /^@?([A-Za-z0-9._]{1,30})$/.exec(String(v || "").trim());
    return m ? '<a href="https://www.instagram.com/' + esc(m[1]) + '/" rel="noopener" target="_blank">@' + esc(m[1]) + "</a>" : esc(v);
  }
  function linkWhats(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.length === 10 || d.length === 11) d = "55" + d;
    return d.length >= 12 && d.length <= 13 ? '<a href="https://wa.me/' + d + '" rel="noopener" target="_blank">' + esc(v) + "</a>" : esc(v);
  }
  // Dias seguidos com o mesmo horário viram uma linha só: "Segunda a sábado, 14h às 22h".
  function faixasDeHorario(hs) {
    var porDia = {}, fs = [];
    hs.forEach(function (x) { porDia[x.dia] = x; });
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var x = porDia[d], txt = x && x.aberto ? hora(x.abre) + " às " + hora(x.fecha) : "Fechado", u = fs[fs.length - 1];
      if (u && u.txt === txt) u.ate = d; else fs.push({ de: d, ate: d, txt: txt });
    });
    return fs.map(function (f) { return { dias: cap(DIAS[f.de]) + (f.ate === f.de ? "" : (f.ate === (f.de + 1) % 7 ? " e " : " a ") + DIAS[f.ate]), txt: f.txt }; });
  }
  function lista(nomes) { return nomes.join(", ").replace(/, ([^,]*)$/, " e $1"); }
  // Horário, pagamento, endereço e contato: texto direto na página, sem caixa.
  function infos(larga) {
    var u = S.C.unidade || {}, hs = S.C.horarios || [], h = "", d = [];
    function dado(t, corpo) { d.push('<div class="sh-definition__item"><dt>' + t + "</dt><dd>" + corpo + "</dd></div>"); }
    if (hs.length) {
      h += '<div class="grupo"><h2 class="sh-title-lg" id="hHora">Horário</h2><ul class="sh-list" aria-labelledby="hHora">' + faixasDeHorario(hs).map(function (x) {
        return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + esc(x.dias) + '</p></div><p class="item__preco">' + esc(x.txt) + "</p></li>";
      }).join("") + "</ul></div>";
    }
    if (u.pagamento && u.pagamento.length) dado("Pagamento no balcão", esc(lista(u.pagamento)));
    if (u.endereco) dado("Onde fica", esc(u.endereco));
    if (u.whatsapp) dado("WhatsApp", linkWhats(u.whatsapp));
    if (u.instagram) dado("Instagram", linkInstagram(u.instagram));
    if (d.length) h += '<dl class="sh-definition">' + d.join("") + "</dl>";
    return h ? '<section class="infos' + (larga ? " infos--larga" : "") + '" aria-label="Informações da lanchonete">' + h + "</section>" : "";
  }

  function renderBarra() {
    var b = $("#barra"), api = window.ShalomDSIntegrations;
    if (!S.C || !S.carrinho.length || S.carga !== "ok") {
      if (!b.hidden && api) api.closeCartBar(b);
      return;
    }
    var q = qtdCarrinho();
    $("#barraQtd").textContent = q + " " + (q === 1 ? "item" : "itens");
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

  function renderCamada() {
    var D = $("#camada"), caixa = $("#folhaBox"), f = S.folha;
    if (!f) return;
    if (f.tipo === "sabor") caixa.innerHTML = folhaSabor(f);
    else if (f.tipo === "pedido") caixa.innerHTML = folhaPedido();
    else if (f.tipo === "status") caixa.innerHTML = folhaStatus(f);
    if (!D.open && window.ShalomSurface) window.ShalomSurface.open(D, porChave(S.abriu));
    if (!D.contains(document.activeElement)) {
      var alvo = (f.tipo === "sabor" && D.querySelector(".sh-quantity__plus:not([disabled]), [data-act='sab-mais']:not([disabled])")) || D.querySelector("[data-sh-close]");
      if (alvo) alvo.focus({ preventScroll: true });
    }
  }

  function folhaSabor(f) {
    var it = porId(f.id);
    if (!it) return folha("Item indisponível", "", vazio("Este item não está mais no cardápio de hoje."), "");
    var tot = 0, valor = 0;
    it.sabores.forEach(function (sb) { var q = f.qtds[sb.nome] || 0; tot += q; valor += q * sb.preco_centavos; });
    var outros = qtdCarrinho() - qtdDe(it.id), tinha = qtdDe(it.id) > 0;
    var corpo = '<ul class="sh-list" aria-label="Sabores">' + it.sabores.map(function (s, i) {
      var q = f.qtds[s.nome] || 0, n = esc(s.nome);
      var podeMais = q < MAX_LINHA && outros + tot < MAX_TOTAL;
      var controle = q
        ? quantidade({ tipo: "sabor", i: i, q: q, max: podeMais ? MAX_LINHA : q, nome: n, km: "sm-" + i, kp: "sa-" + i, tirar: "Tirar um de " + n, mais: "Mais um de " + n })
        : botaoIcone("mais", 'data-act="sab-mais" data-i="' + i + '" data-k="sa-' + i + '" aria-label="Adicionar um de ' + n + '"' + (podeMais ? "" : " disabled"));
      return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + n + '</p><p class="sh-list__sub">' + esc(BRL(s.preco_centavos)) + ' cada</p></div><div class="sh-list__actions">' + controle + "</div></li>";
    }).join("") + "</ul>";
    var rot = tot ? (tinha ? "Atualizar pedido" : "Adicionar ao pedido") + "\u00a0· " + tot + "\u00a0· " + BRL(valor) : tinha ? "Tirar do pedido" : "Escolha um sabor";
    if (!podePedir()) corpo += alerta("info", "relogio", textoAlerta("Os pedidos pelo celular não estão abertos agora."));
    var pe = botao(esc(rot), 'data-act="sab-ok" data-k="sab-ok"' + ((tot || tinha) && podePedir() ? "" : " disabled"), "sh-btn--primary sh-btn--block");
    return folha(esc(it.nome), "Escolha quantos quer de cada sabor", corpo, pe);
  }

  function campo(o) {
    return '<div class="sh-field sh-field--required"' + (o.erro ? ' data-state="error"' : "") + '><label class="sh-field__label" for="' + o.id + '">' + o.rotulo + "</label>" +
      '<input class="sh-input" id="' + o.id + '" data-campo="' + o.campo + '" data-k="' + o.id + '" ' + o.attrs + ' value="' + esc(o.valor) + '"' + (o.erro ? ' aria-invalid="true" aria-describedby="e' + o.id + '"' : "") + ">" +
      (o.erro ? '<p class="sh-field__error" id="e' + o.id + '">' + esc(o.erro) + "</p>" : "") + "</div>";
  }
  function opcao(valor, marcada, titulo, texto) {
    return '<label class="sh-option-card"><input class="sh-option-card__input" type="radio" name="juntar" value="' + valor + '" data-k="pj' + valor + '"' + (marcada ? " checked" : "") + ">" +
      '<span class="sh-option-card__indicator"></span><span class="sh-option-card__body"><span class="sh-option-card__title">' + titulo + '</span><span class="sh-option-card__text">' + texto + "</span></span></label>";
  }

  function folhaPedido() {
    var E = S.envio, alvo = alvoJuntar(), junta = !!(alvo && S.juntar), tot = totalCarrinho();
    var corpo = '<ul class="sh-list" aria-label="Itens do pedido">' + S.carrinho.map(function (l, i) {
      var it = porId(l.id), nome = esc(it ? it.nome : l.nomeVisto || "Item");
      var podeMais = l.qtd < MAX_LINHA && qtdCarrinho() < MAX_TOTAL;
      var chave = l.id + (l.sabor || "");
      return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + nome + '</p><p class="sh-list__sub">' + (l.sabor ? esc(l.sabor) + "\u00a0· " : "") + esc(BRL(precoLinha(l))) + " cada</p></div>" +
        '<div class="sh-list__actions">' + quantidade({ tipo: "linha", i: i, q: l.qtd, max: podeMais ? MAX_LINHA : l.qtd, nome: nome, km: "lm-" + chave, kp: "la-" + chave, lixo: l.qtd === 1,
          tirar: l.qtd === 1 ? "Tirar " + nome + " do pedido" : "Tirar um " + nome, mais: "Mais um " + nome }) + "</div></li>";
    }).join("") + "</ul>" +
      '<dl class="sh-definition sh-definition--inline"><div class="sh-definition__item"><dt>Total</dt><dd>' + esc(BRL(tot)) + "</dd></div></dl>";
    if (!podePedir()) corpo += alerta("info", "relogio", textoAlerta(esc(sit().aberto ? "Os pedidos pelo celular estão pausados agora. Faça seu pedido no balcão." : "A lanchonete está fechada agora. Os pedidos pelo celular abrem no horário.")));
    if (E.info) corpo += alerta("info", "informacao", textoAlerta(esc(E.info)), "status");
    if (alvo) {
      corpo += '<fieldset class="sh-fieldset"><legend class="sh-fieldset__legend">Você já tem o pedido ' + esc(alvo.numero) + ' esperando confirmação no balcão.</legend><div class="sh-fieldset__body"><div class="sh-option-list">' +
        opcao("1", S.juntar, "Juntar ao pedido " + esc(alvo.numero), "Um número só no balcão. Total vai a " + esc(BRL((alvo.total_centavos || 0) + tot)) + ".") +
        opcao("0", !S.juntar, "Fazer um pedido separado", "Com outro número, acompanhado à parte.") + "</div></div></fieldset>";
    }
    if (!junta) {
      corpo += campo({ id: "fNome", campo: "nome", rotulo: "Seu nome", attrs: 'type="text" autocomplete="given-name" maxlength="60"', valor: S.form.nome, erro: E.campos.nome }) +
        campo({ id: "fTel", campo: "tel", rotulo: "Telefone com DDD", attrs: 'type="tel" inputmode="tel" autocomplete="tel-national" maxlength="16" placeholder="(61) 99999-9999"', valor: S.form.tel, erro: E.campos.tel }) +
        '<p class="sh-caption">Usamos seu nome e telefone só para este pedido. Os dois são apagados em 30 dias.' +
        (S.lembrado ? " Este aparelho lembra os dois para o próximo pedido." : " Este aparelho guarda os dois para o próximo pedido.") + "</p>" +
        (S.lembrado ? '<div class="sh-cluster">' + botao("Esquecer neste aparelho", 'data-act="esquecer" data-k="esquecer"', "sh-btn--ghost sh-btn--sm") + "</div>" : "");
    }
    corpo += '<div class="sh-visually-hidden" aria-hidden="true"><label for="fSite">Site</label><input id="fSite" name="site" type="text" tabindex="-1" autocomplete="off" value=""></div>';
    if (E.erro) corpo += alerta("danger", "alerta", textoAlerta(esc(E.erro)), "alert");
    var rot = E.enviando ? "Enviando…" : E.erro && E.idem ? "Tentar de novo" : junta ? "Juntar ao " + alvo.numero + "\u00a0· + " + BRL(tot) : "Enviar pedido\u00a0· " + BRL(tot);
    var pe = botao(esc(rot), 'data-act="enviar" data-k="enviar"' + (podePedir() ? "" : " disabled") + (E.enviando ? ' aria-disabled="true" aria-busy="true"' : ""), "sh-btn--primary sh-btn--block");
    return folha("Seu pedido", "Confira e envie. O pagamento é no balcão.", corpo, pe);
  }

  function folhaStatus(f) {
    var p = S.pedidos[f.token];
    if (!p) return folha("Pedido", "", vazio("Buscando seu pedido…"), "");
    var outros = pedidosVisiveis().filter(function (o) { return o.token !== p.token; });
    var ordem = ["recebido", "confirmado", "entregue"], at = ordem.indexOf(p.status);
    var ET = [["Recebido", "O balcão já está vendo seu pedido.", p.criado_em], ["Confirmado no balcão", "Pagamento feito. Já vai sair.", p.confirmado_em], ["Entregue", "Bom apetite!", p.entregue_em]];
    var corpo = (f.aviso ? alerta("info", "informacao", textoAlerta(esc(f.aviso)), "status") : "") +
      '<p class="codigo"><span class="sh-display-sm">' + esc(p.numero) + '</span><span class="sh-caption">número do pedido</span></p>';
    if (p.status === "recebido") corpo += alerta("warning", "informacao", '<p class="sh-alert__title">Agora vá ao balcão.</p>' + textoAlerta("Diga seu nome ou o número " + esc(p.numero) + " e confirme o pagamento. O pedido só é preparado depois disso."), "note");
    if (p.status === "cancelado") {
      corpo += alerta("danger", "alerta", '<p class="sh-alert__title">' + esc(p.motivo || "Cancelado pelo balcão.") + "</p>" + textoAlerta("Se tiver dúvida, fale com quem está no balcão."), "note");
    } else {
      corpo += '<ol class="sh-timeline" aria-label="Situação do pedido">' + ET.map(function (e, i) {
        var feita = i < at || p.status === "entregue", atual = i === at && p.status !== "entregue";
        var quando = i <= at && e[2] ? horaSP(e[2]) : "";
        return '<li class="sh-timeline__item"' + (feita ? ' data-state="done"' : atual ? ' aria-current="step"' : "") + '><span class="sh-timeline__marker" aria-hidden="true"></span>' +
          (quando ? '<time class="sh-timeline__date" datetime="' + esc(e[2]) + '">' + esc(quando) + "</time>" : "") +
          '<h3 class="sh-timeline__title">' + e[0] + '<span class="sh-visually-hidden">' + (feita ? " (feito)" : atual ? " (etapa atual)" : " (ainda não)") + "</span></h3>" +
          (i <= at ? '<p class="sh-timeline__text">' + e[1] + "</p>" : "") + "</li>";
      }).join("") + "</ol>";
    }
    if (p.itens_novos && p.status === "recebido") corpo += nota("Os itens novos já entraram neste pedido.");
    corpo += '<ul class="sh-list" aria-label="Itens">' + (p.itens || []).map(function (i) { return '<li class="sh-list__row"><div class="sh-list__main"><p class="sh-list__title">' + esc(i.quantidade) + "× " + esc(i.nome) + "</p>" + (i.sabor ? '<p class="sh-list__sub">' + esc(i.sabor) + "</p>" : "") + "</div></li>"; }).join("") + "</ul>";
    if (outros.length) corpo += '<h3 class="sh-title">Seus outros pedidos</h3><ul class="sh-list">' + outros.map(function (o) { return faixaPedido(o, true, "ou-"); }).join("") + "</ul>";
    var pe = p.status === "entregue" || p.status === "cancelado"
      ? botao("Fazer outro pedido", 'data-act="novo" data-k="novo"', "sh-btn--primary sh-btn--block")
      : '<button type="button" class="sh-btn sh-btn--ghost sh-btn--block" data-sh-close data-k="voltar"><span class="sh-btn__label">Voltar ao cardápio</span></button>';
    var titulo = p.status === "cancelado" ? "Pedido cancelado" : p.status === "entregue" ? "Pedido entregue" : "Pedido enviado";
    return folha(titulo, esc((p.nome ? p.nome + "\u00a0· " : "") + BRL(p.total_centavos)), corpo, pe);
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
  function anunciar(t) { var a = $("#anuncio"); a.textContent = ""; setTimeout(function () { a.textContent = t; }, 60); }
  function mudouCarrinho(msg) {
    salvarCarrinho();
    S.envio.erro = ""; S.envio.info = "";
    pintar(function () { renderPub(); renderBarra(); if (S.folha) renderCamada(); });
    if (msg) anunciar(msg);
  }
  function resumoCarrinho() { var q = qtdCarrinho(); return q ? q + (q === 1 ? " item" : " itens") + ", total " + BRL(totalCarrinho()) + "." : "Pedido vazio."; }
  function addItem(id) {
    var it = porId(id); if (!it || it.esgotado || !podePedir()) return;
    var l = S.carrinho.filter(function (x) { return x.id === id && !x.sabor; })[0];
    if ((l && l.qtd >= MAX_LINHA) || qtdCarrinho() >= MAX_TOTAL) { anunciar("Limite do pedido pelo celular atingido. Para mais, peça no balcão."); return; }
    if (l) l.qtd++; else S.carrinho.push({ id: id, sabor: null, qtd: 1, nomeVisto: it.nome });
    mudouCarrinho(it.nome + ": " + qtdDe(id) + " no pedido. " + resumoCarrinho());
  }
  function tirarItem(id) {
    var i = -1;
    S.carrinho.forEach(function (x, j) { if (x.id === id && !x.sabor) i = j; });
    if (i < 0) return;
    var it = porId(id);
    if (--S.carrinho[i].qtd <= 0) S.carrinho.splice(i, 1);
    mudouCarrinho((it ? it.nome : "Item") + ": " + qtdDe(id) + " no pedido. " + resumoCarrinho());
    if (!qtdDe(id)) { var b = document.querySelector('[data-k="a-' + id + '"]'); if (b) b.focus(); }
  }

  /* ---------------- envio ---------------- */
  function enviar() {
    var E = S.envio;
    if (E.enviando || !S.carrinho.length) return;
    if (!podePedir()) { E.erro = "Os pedidos pelo celular não estão abertos agora."; pintar(renderCamada); return; }
    var alvo = alvoJuntar(), junta = !!(alvo && S.juntar);
    E.campos = {}; E.erro = "";
    var nome = String(S.form.nome || "").trim(), tel = String(S.form.tel || "").replace(/\D/g, "");
    if (!junta) {
      if (nome.length < 2) E.campos.nome = "Escreva seu nome para o balcão chamar você.";
      if (tel.length < 10 || tel.length > 11) E.campos.tel = "Confira o telefone: são 10 ou 11 números, com DDD.";
      if (E.campos.nome || E.campos.tel) {
        renderCamada();
        var c = $(E.campos.nome ? "#fNome" : "#fTel"); if (c) { c.focus(); if (c.parentNode.scrollIntoView) c.parentNode.scrollIntoView({ block: "center" }); }
        return;
      }
    }
    if (!E.idem) E.idem = chaveAleatoria();     // uma chave por tentativa; reusada no "tentar de novo"
    var isca = $("#fSite");
    var corpo = {
      unidade: UNIDADE,
      itens: S.carrinho.map(function (l) { var x = { item_id: l.id, quantidade: l.qtd }; if (l.sabor) x.sabor = l.sabor; return x; }),
      idempotencia: E.idem,
      site: isca ? isca.value : ""
    };
    if (junta) corpo.juntar_token = alvo.token;
    else { corpo.nome = nome; corpo.telefone = tel; }
    E.enviando = true; E.info = "";
    pintar(renderCamada);
    rpc("lanchonete_criar_pedido", { p: corpo }).then(function (r) {
      E.enviando = false;
      if (r.error || !r.data) { tratarErroEnvio(r.error, junta); return; }
      var p = r.data;
      E.idem = null; E.erro = ""; E.info = ""; E.campos = {};
      if (!junta) { S.form = { nome: nome, tel: fmtTel(tel) }; gravar(CHAVE.cliente, S.form); S.lembrado = true; }
      S.pedidos[p.token] = p; guardarToken(p.token);
      S.carrinho = []; salvarCarrinho(); S.juntar = true;
      S.folha = { tipo: "status", token: p.token, aviso: p.repetido ? "Este pedido já tinha chegado ao balcão. Nada foi enviado em dobro." : "" };
      S.abriu = "meu-" + p.numero;
      renderTudo();
      var f = $("#camada [data-sh-close]"); if (f) f.focus();
      anunciar((p.juntado ? "Itens juntados ao pedido " : "Pedido enviado. Número ") + p.numero + ". Agora vá ao balcão para confirmar.");
    });
  }
  function tratarErroEnvio(err, junta) {
    var E = S.envio;
    if (!erroDeRegra(err)) {           // rede ou falha inesperada: pode ter chegado; mantém a chave
      E.erro = FALHA_REDE; pintar(renderCamada); focarErro(); return;
    }
    var cod = err.message, hint = err.hint || "Não foi possível enviar o pedido.";
    E.idem = null;                      // o servidor recusou: nada foi gravado com esta chave
    if (cod === "NOME_INVALIDO" || cod === "TELEFONE_INVALIDO") {
      E.campos = {}; E.campos[cod === "NOME_INVALIDO" ? "nome" : "tel"] = hint;
      pintar(renderCamada);
      var c = $(cod === "NOME_INVALIDO" ? "#fNome" : "#fTel"); if (c) { c.focus(); if (c.parentNode.scrollIntoView) c.parentNode.scrollIntoView({ block: "center" }); }
      return;
    }
    if (cod === "JUNTAR_INDISPONIVEL") {
      S.juntar = false; E.info = hint; E.erro = "";
      var alvo = alvoJuntar(); if (alvo) alvo.status = "indisponivel";
      atualizarPedidos();
      renderCamada();
      var n = $("#fNome"); if (n) n.focus();
      return;
    }
    E.erro = hint;
    if (["ITEM_ESGOTADO", "ITEM_INDISPONIVEL", "SABOR_INVALIDO", "FECHADO", "PAUSADO"].indexOf(cod) !== -1) {
      carregarCardapio(true).then(function () { if (S.folha && S.folha.tipo === "pedido") { pintar(renderCamada); focarErro(); } });
    }
    pintar(renderCamada); focarErro();
  }
  function focarErro() { var e = $("#camada [role=alert]"); if (e && e.scrollIntoView) e.scrollIntoView({ block: "nearest" }); var b = $('[data-act="enviar"]'); if (b && !b.disabled && !$("#camada").contains(document.activeElement)) b.focus(); }

  /* ---------------- eventos ---------------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]");
    if (!b || b.disabled) return;
    var a = b.getAttribute("data-act"), id = b.getAttribute("data-id");
    switch (a) {
      case "recarregar": if (!cliente()) { location.reload(); break; } S.carga = "carregando"; $("#pub").innerHTML = '<p class="sh-body" role="status">Carregando…</p>'; carregarCardapio(); break;
      case "ok-avisos": S.avisos = []; pintar(renderPub); $("#conteudo").focus({ preventScroll: true }); break;
      case "mais": addItem(id); break;
      case "menos": tirarItem(id); break;
      case "sabor": {
        var q = {}; S.carrinho.forEach(function (l) { if (l.id === id && l.sabor) q[l.sabor] = l.qtd; });
        abrirFolha({ tipo: "sabor", id: id, qtds: q }, b.getAttribute("data-k")); break;
      }
      case "sab-mais": mexerSabor(+b.getAttribute("data-i"), 1); break;
      case "sab-ok": {
        var f2 = S.folha, it2 = porId(f2.id); if (!it2) break;
        var resto = S.carrinho.filter(function (l) { return l.id !== f2.id; });
        it2.sabores.forEach(function (sb) { var qq = f2.qtds[sb.nome] || 0; if (qq) resto.push({ id: f2.id, sabor: sb.nome, qtd: qq, nomeVisto: it2.nome }); });
        S.carrinho = resto;
        salvarCarrinho(); S.envio.erro = "";
        fecharFolha();
        anunciar(it2.nome + ": " + qtdDe(it2.id) + " no pedido. " + resumoCarrinho());
        break;
      }
      case "ver": S.juntar = true; abrirFolha({ tipo: "pedido" }, "carrinho"); break;
      case "fechar": fecharFolha(); break;
      case "enviar": enviar(); break;
      case "esquecer": gravar(CHAVE.cliente, null); S.lembrado = false; S.form = { nome: "", tel: "" }; renderCamada(); anunciar("Nome e telefone apagados deste aparelho."); var fn = $("#fNome"); if (fn) fn.focus(); break;
      case "status": abrirFolha({ tipo: "status", token: b.getAttribute("data-token") }, b.getAttribute("data-k")); break;
      case "novo": { var t = S.folha && S.folha.token; S.abriu = null; if (t) tirarToken(t); fecharFolha(); break; }
    }
  });

  function mexerSabor(i, delta) {
    var f = S.folha, it = f && porId(f.id), s = it && it.sabores[i];
    if (!s) return;
    f.qtds[s.nome] = Math.max(0, (f.qtds[s.nome] || 0) + delta);
    pintar(renderCamada);
    if (delta < 0 && !f.qtds[s.nome]) { var mb = $('[data-k="sa-' + i + '"]'); if (mb) mb.focus(); }
    anunciar(s.nome + ": " + (f.qtds[s.nome] || 0));
  }
  function mexerLinha(i, delta) {
    var l = S.carrinho[i]; if (!l) return;
    var it = porId(l.id), nm = it ? it.nome : l.nomeVisto || "Item";
    if (delta > 0) { if (l.qtd < MAX_LINHA && qtdCarrinho() < MAX_TOTAL) l.qtd++; }
    else if (--l.qtd <= 0) S.carrinho.splice(i, 1);
    if (!S.carrinho.length) { salvarCarrinho(); S.envio = { idem: null, enviando: false, erro: "", info: "", campos: {} }; fecharFolha(); anunciar("Pedido vazio."); return; }
    mudouCarrinho(nm + (l.sabor ? " " + l.sabor : "") + ": " + (l.qtd > 0 ? l.qtd : 0) + ". " + resumoCarrinho());
    if (l.qtd <= 0) { var pri = $("#camada .sh-quantity__minus"); if (pri) pri.focus(); }
  }
  // O DS avisa o toque em menos/mais; quem guarda a quantidade é esta página.
  document.addEventListener("sh:quantity:change", function (ev) {
    var host = ev.target, tipo = host.getAttribute("data-qtd");
    if (!tipo) return;
    ev.preventDefault();
    var delta = ev.detail.value > ev.detail.previous ? 1 : -1;
    if (tipo === "item") { var id = host.getAttribute("data-id"); if (delta > 0) addItem(id); else tirarItem(id); }
    else if (tipo === "sabor") mexerSabor(+host.getAttribute("data-i"), delta);
    else mexerLinha(+host.getAttribute("data-i"), delta);
  });

  document.addEventListener("input", function (ev) {
    var c = ev.target.getAttribute && ev.target.getAttribute("data-campo");
    if (!c) return;
    if (c === "tel") {
      var v = fmtTel(ev.target.value);
      if (v !== ev.target.value) ev.target.value = v;
    }
    S.form[c] = ev.target.value;
    if (S.envio.campos[c]) {
      delete S.envio.campos[c]; ev.target.removeAttribute("aria-invalid");
      var caixa = ev.target.parentNode, e = caixa.querySelector(".sh-field__error");
      caixa.removeAttribute("data-state"); if (e) e.remove();
    }
  });
  document.addEventListener("change", function (ev) {
    if (!ev.target.matches || !ev.target.matches('#camada input[name="juntar"]')) return;
    S.juntar = ev.target.value === "1"; S.envio.campos = {}; pintar(renderCamada);
  });
  document.addEventListener("keydown", function (ev) {
    if (S.folha && ev.key === "Enter" && ev.target.matches && ev.target.matches("#camada input.sh-input")) { ev.preventDefault(); enviar(); }
  });

  /* ---------------- ciclo de vida ---------------- */
  setInterval(function () {
    if (document.visibilityState === "visible" && S.tokens.length && acompanhando()) atualizarPedidos();
  }, ACOMPANHAR_MS);
  setInterval(function () {
    if (document.visibilityState === "visible" && S.carga !== "carregando") carregarCardapio(true);
  }, RECARREGAR_MS);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible") return;
    if (S.tokens.length) atualizarPedidos();
    if (S.ultimaCarga && Date.now() - S.ultimaCarga > RECARREGAR_MS) carregarCardapio(true);
  });

  if (!cliente()) {
    S.carga = "erro";
    S.erroCarga = "Não conseguimos falar com o servidor do cardápio. Confira sua internet e tente de novo.";
    pintar(renderTudo);
  } else {
    Promise.all([carregarCardapio(), atualizarPedidos()]).then(function () { pintar(renderTudo); });
  }
})();
