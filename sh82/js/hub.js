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
  // Lanchonete de centro é um cartão; a de evento é um bloco na cor do evento.
  function cartao(u) {
    var aberto = !!(u.situacao && u.situacao.aberto), texto = situacao(u.situacao);
    var sit = aberto ? '<p><span class="sh-badge sh-badge--success sh-badge--sm"><span class="sh-badge__dot" aria-hidden="true"></span>' + esc(texto) + "</span></p>"
      : '<p class="sh-caption">' + esc(texto) + "</p>";
    var href = esc(String(u.id) + "/");
    if (u.tipo !== "evento")
      return '<li><article class="sh-card sh-card--interactive"><div class="sh-card__body"><h3 class="sh-card__title"><a class="sh-card__link" href="' + href + '">' + esc(u.marca) + "\u00a0· " + esc(u.local) + "</a></h3>" + sit + "</div></article></li>";
    var tema = (window.sh82Tema && window.sh82Tema(u.id, u.cor, u.cor_fundo)) || "sh82";
    return '<li data-sh-theme="' + esc(tema) + '"><article class="sh-tile sh-tile--deep"><h3 class="sh-tile__title"><a class="sh-tile__link" href="' + href + '">' + esc(u.marca) + "</a></h3>" +
      '<p class="sh-tile__meta">' + esc(ddmm(u.inicio) + " a " + ddmm(u.fim) + (u.local ? "\u00a0· " + u.local : "")) + "</p>" + sit + "</article></li>";
  }
  function secao(id, titulo, lista) {
    return '<section class="sh-page__section" aria-labelledby="' + id + '"><h2 class="sh-heading-3" id="' + id + '">' + titulo + '</h2><ul class="sh-stack cartoes" role="list">' + lista.map(cartao).join("") + "</ul></section>";
  }
  function pintar(lista) {
    var host = document.getElementById("hub");
    host.removeAttribute("aria-busy");
    var cevs = lista.filter(function (u) { return u.tipo !== "evento"; }), eventos = lista.filter(function (u) { return u.tipo === "evento"; });
    var h = secao("hCevs", "Nos centros de evangelização", cevs);
    if (eventos.length) h += secao("hEv", "Em eventos", eventos);
    host.innerHTML = h;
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
