/* =====================================================================
   SHALOM — camada de dados compartilhada (Supabase, com escopo por site)
   ---------------------------------------------------------------------
   A página define window.SHALOM_SITE (ex.: "asasul", "taguatinga", ...)
   antes de carregar este script. Todo o conteúdo é filtrado por esse site.

   window.SHALOM:
     .ready            -> true se o Supabase está configurado
     .site             -> id do site atual
     .client()         -> cliente Supabase (ou null)
     .loadEvents()     -> Promise<Array>  (formato dos cards, só do site)
     .loadEvent(slug)  -> Promise<Object|null>
     .loadSchedules()  -> Promise<Object|undefined|null>
     .loadSetting(key) -> Promise<any|undefined|null>  (settings.value, por chave)
     .loadHome()       -> Promise<Object|undefined|null>  (settings key "home": capa)
   O banco é a única fonte de dados — não há mais fallback local em data.js.
   loadSchedules/loadSetting/loadHome devolvem undefined quando não dá para
   carregar (sem cliente configurado ou erro na consulta) e null quando a
   consulta funcionou mas não existe linha para esse site/chave; cada página
   trata os dois casos de forma diferente (erro honesto x "a confirmar").
   loadEvents()/loadEvent() (normalmente sobrescritos por <site>/js/events.js)
   devolvem [] / null nesses mesmos casos.
   ===================================================================== */
window.SHALOM = (function () {
  "use strict";

  var SITE = window.SHALOM_SITE || "asasul";
  var cfg = window.SHALOM_SUPABASE || {};
  var configured =
    cfg.url && cfg.anonKey &&
    cfg.url.indexOf("http") === 0 &&
    cfg.url.indexOf("COLE_AQUI") === -1 &&
    cfg.anonKey.indexOf("COLE_AQUI") === -1;

  var _client = null;
  function client() {
    if (!configured) return null;
    if (_client) return _client;
    if (!window.supabase || !window.supabase.createClient) return null;
    _client = window.supabase.createClient(cfg.url, cfg.anonKey);
    return _client;
  }

  /* Link de ação do evento (inscrição ou link externo), tolerante ao schema:
     funciona com as colunas de hoje (link_url/link_text) e com colunas que o
     Portal possa gravar no futuro (signup_url, signup_event_slug,
     inscricao_slug). Só aceita http(s), mailto e tel. Links da plataforma de
     inscrições são normalizados para <APP>/eventos/<slug>. */
  var APP_INSCRICOES = "https://inscricoes.comshalom.workers.dev";
  function safeUrl(v) {
    var s = String(v == null ? "" : v).trim();
    if (!s) return "";
    try {
      var u = new URL(s);
      if (/^(https?:|mailto:|tel:)$/.test(u.protocol)) return u.href;
    } catch (e) { /* URL inválida: ignora */ }
    return "";
  }

  /* Limpa o HTML da descrição do evento (vem do editor do painel) antes de ir
     para innerHTML. Só passam as tags que o editor produz; atributos fora da
     lista caem (onerror, style...) e links só com http(s), mailto e tel.
     O DOMParser monta um documento inerte: nada roda enquanto se limpa. */
  var TAGS_OK = { P:1, BR:1, STRONG:1, B:1, EM:1, I:1, U:1, S:1, A:1, OL:1, UL:1, LI:1, H2:1, H3:1, H4:1, BLOCKQUOTE:1, SPAN:1, SUB:1, SUP:1, CODE:1, PRE:1 };
  var TAGS_FORA = { SCRIPT:1, STYLE:1, IFRAME:1, OBJECT:1, EMBED:1, TEMPLATE:1, NOSCRIPT:1, SVG:1, MATH:1 };
  function sanitizeHTML(html) {
    if (!html) return "";
    var doc = new DOMParser().parseFromString("<body>" + String(html), "text/html");
    (function limpar(no) {
      Array.prototype.slice.call(no.childNodes).forEach(function (n) {
        if (n.nodeType === 3) return;                                   // texto
        if (n.nodeType !== 1) { no.removeChild(n); return; }            // comentários etc.
        if (TAGS_FORA[n.tagName]) { no.removeChild(n); return; }        // some com o conteúdo
        limpar(n);
        if (!TAGS_OK[n.tagName]) {                                      // tag desconhecida: fica só o conteúdo
          while (n.firstChild) no.insertBefore(n.firstChild, n);
          no.removeChild(n);
          return;
        }
        var href = n.tagName === "A" ? safeUrl(n.getAttribute("href")) : "";
        Array.prototype.slice.call(n.attributes).forEach(function (a) {
          var nome = a.name.toLowerCase();
          var ok = (nome === "class" && /^(ql-[\w-]+\s*)+$/.test(a.value)) ||
                   (nome === "data-list" && n.tagName === "LI");
          if (!ok) n.removeAttribute(a.name);
        });
        if (href) { n.setAttribute("href", href); n.setAttribute("target", "_blank"); n.setAttribute("rel", "noopener"); }
      });
    })(doc.body);
    return doc.body.innerHTML;
  }
  function eventLink(row) {
    if (!row) return null;
    var url = safeUrl(row.link_url) || safeUrl(row.signup_url);
    var slug = String(row.signup_event_slug || row.inscricao_slug || "").trim();
    if (!url && slug) url = APP_INSCRICOES + "/eventos/" + encodeURIComponent(slug);
    if (!url) return null;
    var plataforma = url.indexOf(APP_INSCRICOES + "/") === 0;
    if (plataforma) url = url.replace(APP_INSCRICOES + "/e/", APP_INSCRICOES + "/eventos/");
    var texto = String(row.link_text || "").trim();
    var inscricao = plataforma || !!slug || /inscri/i.test(texto) || /inscri/i.test(url);
    return { texto: texto || (inscricao ? "Fazer inscrição" : "Saiba mais"), url: url, inscricao: inscricao };
  }
  /* Visibilidade, se um dia existir em public.events: só "publico" aparece. */
  function eventPublic(row) {
    var v = row && row.visibility;
    return !v || v === "publico" || v === "public";
  }

  function mapEvent(row) {
    return {
      id: row.slug,
      titulo: row.title || "",
      badge: row.badge || "",
      data: row.date_text || "",
      local: row.location || "",
      imagem: row.image_url || "",
      resumo: row.summary || "",
      descricao: row.description || "",
      descricaoHtml: true,
      link: eventLink(row),
      acao: "Saiba mais"
    };
  }

  function fallbackEvents() { return []; }

  function loadEvents() {
    var c = client();
    if (!c) return Promise.resolve(fallbackEvents());
    var now = new Date().toISOString();
    return c.from("events").select("*").eq("site", SITE).eq("published", true)
      .or("publish_at.is.null,publish_at.lte." + now)
      .or("unpublish_at.is.null,unpublish_at.gt." + now)
      .order("position", { ascending: true })
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data.filter(eventPublic).map(mapEvent);
      })
      .catch(function () { return []; });
  }

  function loadEvent(slug) {
    var c = client();
    if (!c) return Promise.resolve(null);
    return c.from("events").select("*").eq("site", SITE).eq("slug", slug).limit(1)
      .then(function (res) {
        if (res.error || !res.data || !res.data.length || !eventPublic(res.data[0])) return null;
        return mapEvent(res.data[0]);
      })
      .catch(function () { return null; });
  }

  function loadSchedules() {
    var c = client();
    if (!c) return Promise.resolve(undefined);
    return c.from("settings").select("value").eq("site", SITE).eq("key", "schedules").limit(1)
      .then(function (res) {
        if (res.error) return undefined;
        if (!res.data || !res.data.length) return null;
        return res.data[0].value || null;
      })
      .catch(function () { return undefined; });
  }

  function loadSetting(key) {
    var c = client();
    if (!c) return Promise.resolve(undefined);
    return c.from("settings").select("value").eq("site", SITE).eq("key", key).limit(1)
      .then(function (res) {
        if (res.error) return undefined;
        if (!res.data || !res.data.length) return null;
        return res.data[0].value || null;
      })
      .catch(function () { return undefined; });
  }
  function loadHome() { return loadSetting("home"); }

  return {
    ready: configured,
    site: SITE,
    client: client,
    loadEvents: loadEvents,
    loadEvent: loadEvent,
    loadSchedules: loadSchedules,
    loadSetting: loadSetting,
    loadHome: loadHome,
    eventLink: eventLink,
    eventPublic: eventPublic,
    sanitizeHTML: sanitizeHTML,
    appInscricoes: APP_INSCRICOES
  };
})();
