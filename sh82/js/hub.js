/* =====================================================================
   /sh82/ · hub das Lanchonetes Shalom | SH82 (26/10/2026)
   Lista as lanchonetes dos centros de evangelização e os eventos que ainda
   não terminaram (public.lanchonete_unidades_publicas), com a situação de
   agora. Cada cartão leva ao cardápio em /sh82/<lanchonete>/.
   ===================================================================== */
(function () {
  "use strict";
  var DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ddmm(s) { s = String(s); return s.slice(8, 10) + "/" + s.slice(5, 7); }
  function hora(h) { var p = String(h).split(":"); return Number(p[0]) + "h" + (p[1] && p[1] !== "00" ? p[1] : ""); }
  function situacao(s) {
    if (!s) return "";
    if (s.aberto) return "Aberta agora" + (s.fecha_as ? "\u00a0· até " + hora(s.fecha_as) : "");
    var p = s.proxima_abertura;
    if (!p) return "Fechada agora";
    var quando = p.em_dias === 0 ? "hoje" : p.em_dias === 1 ? "amanhã" : p.em_dias < 7 ? (p.dia === 0 || p.dia === 6 ? "no " : "na ") + DIAS[p.dia] : "em " + ddmm(p.data);
    return "Abre " + quando + " às " + hora(p.abre);
  }
  function configuracao() {
    var cfg = window.SHALOM_SUPABASE || {};
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      try { var dev = JSON.parse(localStorage.getItem("sh82_supabase_dev") || "null"); if (dev && dev.url && dev.anonKey) cfg = dev; } catch (e) { /* sem armazenamento */ }
    }
    return cfg;
  }
  // Cada centro tem a cor e a cena que já tem na página dele; a lanchonete de evento usa a cor do evento.
  var CENTROS = { asasul: ["cool", "/cenas/asa-sul"], taguatinga: ["warm", "/cenas/taguatinga"], santamaria: ["blush", "/cenas/santa-maria"] }, CORES = ["cool", "blush", "warm"];
  // A luminária do balcão, em ícone: acesa quando está aberto. A palavra vem escrita ao lado.
  function luz(aberto) {
    return '<svg class="balcao__luz" viewBox="0 0 64 64" aria-hidden="true" data-balcao="' + (aberto ? "aceso" : "apagado") + '"><path d="M32 2 V14"/><path class="luzes__cupula" d="M8 40 Q10 14 32 14 Q54 14 56 40 Z"/><path class="luzes__bulbo" d="M23 41 A9 9 0 0 0 41 41 Z"/><path class="luzes__raio" d="M32 57 V62 M15 52 L11 57 M49 52 L53 57"/></svg>';
  }
  function cena(c) { return '<div class="sh-scene" data-sh-viva aria-hidden="true"><img class="sh-scene__day" src="' + c + '.webp" alt=""><img class="sh-scene__night" src="' + c + '-noite.webp" alt="" loading="lazy"></div>'; }
  function cartao(u, i) {
    var aberto = !!(u.situacao && u.situacao.aberto), texto = situacao(u.situacao), evento = u.tipo === "evento";
    var jeito = evento ? ["warm", "/cenas/lanchonete-do-evento"] : CENTROS[u.id] || [CORES[i % 3], "/ds/v3/assets/cenas/lanchonete"];
    var tema = evento ? (window.sh82Tema && window.sh82Tema(u.id, u.cor, u.cor_fundo)) || "sh82" : "";
    return '<article class="sh-tile sh-tile--' + jeito[0] + " " + (evento ? "sh-tile--hero sh-tile--full balcao--evento" : "balcao") + '"' + (tema ? ' data-sh-theme="' + esc(tema) + '"' : "") + ">" + cena(jeito[1]).replace('class="sh-scene"', evento ? 'class="sh-scene"' : 'class="sh-scene sh-scene--bottom"') +
      '<p class="sh-tile__meta">' + esc(evento ? ddmm(u.inicio) + " a " + ddmm(u.fim) + (u.local ? "\u00a0· " + u.local : "") : u.marca) + "</p>" +
      '<h3 class="sh-heading-2 balcao__nome"><a class="sh-tile__link" href="' + esc(String(u.id) + "/") + '">' + esc(evento ? u.marca : u.local || u.marca) + '</a><i data-sh-icon="seta" data-sh-icon-size="22"></i></h3>' +
      (texto ? '<p class="sh-body balcao__sit">' + luz(aberto) + "<span>" + esc(texto) + "</span></p>" : "") + "</article>";
  }
  function secao(id, titulo, lista) {
    return '<section class="sh-page__section" aria-labelledby="' + id + '"><h2 class="sh-heading-2" id="' + id + '">' + titulo + '</h2><div class="balcoes">' + lista.map(cartao).join("") + "</div></section>";
  }
  function pintar(lista) {
    var host = document.getElementById("hub");
    host.removeAttribute("aria-busy");
    var cevs = lista.filter(function (u) { return u.tipo !== "evento"; }), eventos = lista.filter(function (u) { return u.tipo === "evento"; });
    var h = secao("hCevs", "Nos centros de evangelização", cevs);
    if (eventos.length) h += secao("hEv", "Em eventos", eventos);
    host.innerHTML = h;
    // As luminárias da abertura acendem se houver um balcão aberto.
    document.getElementById("abertura").setAttribute("data-balcao", lista.some(function (u) { return u.situacao && u.situacao.aberto; }) ? "aceso" : "apagado");
  }
  function falhar() {
    var host = document.getElementById("hub");
    host.removeAttribute("aria-busy");
    host.innerHTML = '<div class="sh-alert sh-alert--danger" role="alert"><i data-sh-icon="alerta" class="sh-alert__icon"></i><div class="sh-alert__content"><p class="sh-alert__text">Não conseguimos carregar as lanchonetes agora. Confira sua internet e recarregue a página.</p></div></div>';
  }
  var cfg = configuracao();
  if (!cfg.url || !cfg.anonKey || !window.supabase) return falhar();
  window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } })
    .rpc("lanchonete_unidades_publicas").then(function (r) { if (r.error || !Array.isArray(r.data)) falhar(); else pintar(r.data); }, falhar);
})();
