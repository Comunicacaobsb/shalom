/* ==========================================================================
   Shalom DS — Lote L: calendário em mosaico (sh-mosaic-calendar)
   Semana, mês e ano a partir de uma lista de eventos. O nome do evento está
   sempre à vista; o que dura vários dias é uma faixa só.

     <script src="/ds/v3/js/shalom-ds-mosaic.js" defer></script>

   CONTRATO
     <section class="sh-mosaic-calendar" data-sh-mosaic-calendar aria-label="Calendário">
       <script type="application/json">{ "events": [ … ] }</script>
     </section>

   Ou pelo código, num elemento vazio:
     ShalomMosaic.mount(elemento, opcoes)  -> { setEvents, go, state }

   OPÇÕES (no JSON ou no mount)
     events     [{ id, title, short, start, end, time, place, type, tone, href, highlight }]
                start e end em AAAA-MM-DD; end só no que dura vários dias
     types      { chave: { label, tone } }   tone: cool, warm, blush, quiet, deep, plain
     view       'month' (padrão), 'week' ou 'year'
     views      ['week','month','year']      com uma só, o alternador não aparece
     date       dia em que abre (padrão: hoje)
     today      hoje (padrão: o relógio do aparelho)
     weekStart  1, segunda (padrão), ou 0, domingo
     columns    'busy' (padrão: o dia da semana mais cheio é mais largo) ou 'equal'
     count      ['evento','eventos']

   EVENTOS que sobem do elemento
     sh:mosaic:change  { view, date }              trocou de visão, período ou dia
     sh:mosaic:event   { event, date }             tocaram num evento; preventDefault()
                                                   segura o link
   Não busca dado, não conhece fuso e não guarda estado fora da tela.
   ========================================================================== */
(function (window, document) {
  'use strict';

  if (window.ShalomMosaic) return;

  var VERSION = '3.1.0';
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var VISOES = { week: 'Semana', month: 'Mês', year: 'Ano' };
  var NAV = { week: ['Semana anterior', 'Próxima semana'], month: ['Mês anterior', 'Próximo mês'], year: ['Ano anterior', 'Próximo ano'] };
  var LINHAS = 3, DESTAQUES = 3;
  var montados = new WeakMap(), serie = 0;

  /* ---- datas, sempre em UTC para o fuso não mudar o dia ---- */
  function data(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); }
  function texto(d) { return d.toISOString().slice(0, 10); }
  function valido(iso) { return /^\d{4}-\d{2}-\d{2}$/.test(iso || '') && texto(data(iso)) === iso; }
  function somar(iso, n) { return texto(new Date(data(iso).getTime() + n * 864e5)); }
  function entre(a, b) { return Math.round((data(b) - data(a)) / 864e5); }
  function mesMais(iso, n) {
    var d = data(iso), alvo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
    var fim = new Date(Date.UTC(alvo.getUTCFullYear(), alvo.getUTCMonth() + 1, 0)).getUTCDate();
    alvo.setUTCDate(Math.min(d.getUTCDate(), fim));
    return texto(alvo);
  }
  function agora() { var d = new Date(); return texto(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))); }
  function maiuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function semana(iso) { return data(iso).getUTCDay(); }
  function dia(iso) { return data(iso).getUTCDate(); }
  function diaMes(iso) { return dia(iso) + ' de ' + MESES[data(iso).getUTCMonth()]; }
  function extenso(iso) { return maiuscula(DIAS[semana(iso)]) + ', ' + diaMes(iso); }
  function periodo(a, b) {
    if (a === b) return diaMes(a);
    return (a.slice(0, 7) === b.slice(0, 7) ? dia(a) : diaMes(a)) + ' a ' + diaMes(b);
  }
  function hora(t) { return String(t || '').replace(/^(\d{1,2}):(\d{2})/, function (_, h, m) { return +h + 'h' + (m === '00' ? '' : m); }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  function mount(el, opcoes) {
    if (montados.has(el)) return montados.get(el);
    var json = el.querySelector(':scope > script[type="application/json"]'), op = {};
    if (json) {
      try { op = JSON.parse(json.textContent); } catch (erro) { console.warn('ShalomMosaic: o JSON do calendário não abre.', erro); }
    }
    Object.keys(opcoes || {}).forEach(function (k) { op[k] = opcoes[k]; });

    var nome = 'sh-mosaic-' + (++serie);
    var hoje = valido(op.today) ? op.today : agora();
    var inicioSemana = op.weekStart === 0 ? 0 : 1;
    var visoes = (op.views || ['week', 'month', 'year']).filter(function (v) { return VISOES[v]; });
    var tipos = op.types || {}, palavra = op.count || ['evento', 'eventos'];
    var itens = [];
    var e = { view: visoes.indexOf(op.view) >= 0 ? op.view : visoes.indexOf('month') >= 0 ? 'month' : visoes[0], date: valido(op.date) ? op.date : hoje };

    function preparar(lista) {
      itens = (lista || []).filter(function (i) { return i && valido(i.start); }).map(function (i, n) {
        return { dado: i, n: n, start: i.start, end: valido(i.end) && i.end > i.start ? i.end : i.start };
      }).sort(function (a, b) {
        return a.start < b.start ? -1 : a.start > b.start ? 1 : entre(b.start, b.end) - entre(a.start, a.end) || String(a.dado.time || '').localeCompare(String(b.dado.time || '')) || a.n - b.n;
      });
    }
    function colunaDe(iso) { return (semana(iso) - inicioSemana + 7) % 7; }
    function abre(iso) { return somar(iso, -colunaDe(iso)); }
    function noPeriodo(a, b) { return itens.filter(function (i) { return i.start <= b && i.end >= a; }); }
    function contar(n) { return n + ' ' + palavra[n === 1 ? 0 : 1]; }
    function tipoDe(i) { return tipos[i.dado.type] || null; }
    /* A cor nunca diz o tipo sozinha: quem ouve a tela recebe a palavra. */
    function tipoDito(i) { var t = tipoDe(i); return t ? '<span class="sh-visually-hidden">. ' + esc(t.label) + '</span>' : ''; }
    function tom(i) { return i.dado.tone || (tipoDe(i) || {}).tone || 'cool'; }
    function diaSemana(n) { return DIAS[(n + inicioSemana) % 7]; }

    /* O evento é link quando tem endereço, e botão quando quem abre é o código. */
    function evento(i, extra, dentro) {
      var href = String(i.dado.href || ''), link = href && !/^\s*javascript:/i.test(href);
      return '<' + (link ? 'a href="' + esc(href) + '"' : 'button type="button"') + ' class="sh-mosaic-calendar__event" data-sh-event="' + i.n + '" data-sh-tone="' + esc(tom(i)) + '"' +
        (i.end < hoje ? ' data-sh-past' : '') + extra + '>' + dentro + '</' + (link ? 'a' : 'button') + '>';
    }
    function detalhe(i, comDia) {
      return [comDia && i.end === i.start && extenso(i.start), hora(i.dado.time), i.end > i.start && periodo(i.start, i.end), i.dado.place].filter(Boolean).join(', ');
    }
    function cartao(i, extra) {
      var d = detalhe(i, extra); /* o destaque sai da lista do dia: diz o dia ele mesmo */
      return evento(i, extra || '', '<span class="sh-mosaic-calendar__name">' + esc(i.dado.title) + '</span>' +
        (d ? '<span class="sh-mosaic-calendar__when">' + esc(d) + '</span>' : '') +
        tipoDito(i));
    }
    function faixa(i, de, ate, linha, coluna, extra, dentro) {
      return evento(i, extra + (i.start < de ? ' data-sh-before' : '') + (i.end > ate ? ' data-sh-after' : '') +
        ' style="--sh-mosaic-col:' + (coluna + 1) + ';--sh-mosaic-span:' + (entre(de, ate) + 1) + ';--sh-mosaic-row:' + linha + '"', dentro);
    }
    /* Cada evento vai para a primeira linha livre em todos os dias que dura. */
    function encaixar(ini, de, ate, lista, limite) {
      var linhas = [], sobra = [0, 0, 0, 0, 0, 0, 0], postos = [];
      lista.forEach(function (i) {
        var a = i.start < de ? de : i.start, b = i.end > ate ? ate : i.end, c = entre(ini, a), f = entre(ini, b), n = 0, k;
        function ocupada() { for (k = c; k <= f; k++) if (linhas[n] && linhas[n][k]) return true; return false; }
        while (ocupada()) n++;
        if (n >= limite) { for (k = c; k <= f; k++) sobra[k]++; return; }
        linhas[n] = linhas[n] || [];
        for (k = c; k <= f; k++) linhas[n][k] = true;
        postos.push({ i: i, de: a, ate: b, linha: n + 1, coluna: c });
      });
      return { postos: postos, sobra: sobra, linhas: linhas.length };
    }

    /* ---- mês ---- */
    function mes() {
      var m = e.date.slice(0, 7), primeiro = m + '-01', ultimo = somar(mesMais(primeiro, 1), -1), h, s, c;
      h = '<div class="sh-mosaic-calendar__month" role="grid" aria-labelledby="' + nome + '-titulo"><div class="sh-mosaic-calendar__weekdays" role="row">';
      for (c = 0; c < 7; c++) h += '<span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="' + diaSemana(c) + '">' + diaSemana(c).slice(0, 3) + '</span>';
      h += '</div>';
      for (s = abre(primeiro); s <= ultimo; s = somar(s, 7)) {
        var de = s < primeiro ? primeiro : s, ate = somar(s, 6) > ultimo ? ultimo : somar(s, 6);
        var posto = encaixar(s, de, ate, noPeriodo(de, ate), LINHAS), sobra = posto.sobra.some(Boolean);
        h += '<div class="sh-mosaic-calendar__week" role="row" style="--sh-mosaic-rows:' + Math.max(posto.linhas + (sobra ? 1 : 0), 1) + '">';
        for (c = 0; c < 7; c++) {
          var iso = somar(s, c), fora = iso.slice(0, 7) !== m, lista = fora ? [] : noPeriodo(iso, iso);
          h += '<div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:' + (c + 1) + '"' + (fora ? ' aria-disabled="true">' +
              '<span class="sh-mosaic-calendar__num" aria-hidden="true">' + dia(iso) + '</span>' :
            ' aria-selected="' + (iso === e.date) + '"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="' + iso + '" tabindex="' + (iso === e.date ? 0 : -1) + '"' +
              (iso === hoje ? ' aria-current="date"' : '') + ' aria-label="' + esc(extenso(iso) + '. ' + (lista.length ? contar(lista.length) + ': ' + lista.map(function (i) { return i.dado.title; }).join(', ') : 'Nada marcado') + '.') + '">' +
              '<span class="sh-mosaic-calendar__num">' + dia(iso) + '</span></button>') + '</div>';
        }
        posto.postos.forEach(function (p) {
          h += faixa(p.i, p.de, p.ate, p.linha, p.coluna, ' tabindex="-1" aria-hidden="true" data-a11y-isento="atalho do mouse: o mesmo evento está na lista do dia"', '<span class="sh-mosaic-calendar__name">' + esc(p.i.dado.short || p.i.dado.title) + '</span>');
        });
        posto.sobra.forEach(function (n, k) {
          if (n) h += '<span class="sh-mosaic-calendar__more" aria-hidden="true" style="--sh-mosaic-col:' + (k + 1) + ';--sh-mosaic-row:' + (posto.linhas + 1) + '">+' + n + '</span>';
        });
        h += '</div>';
      }
      return h + '</div><div class="sh-mosaic-calendar__panel">' + painel() + '</div>';
    }
    function painel() {
      var lista = noPeriodo(e.date, e.date);
      return '<h3 class="sh-mosaic-calendar__panelheading" tabindex="-1">' + extenso(e.date) + '</h3>' +
        (lista.length ? '<ul class="sh-mosaic-calendar__list">' + lista.map(function (i) { return '<li>' + cartao(i) + '</li>'; }).join('') + '</ul>'
          : '<p class="sh-mosaic-calendar__empty">Nada marcado neste dia.</p>');
    }

    /* ---- semana ---- */
    function semanal() {
      var s = abre(e.date), fim = somar(s, 6), lista = noPeriodo(s, fim), h = '', c;
      var alto = lista.filter(function (i) { return i.dado.highlight && i.end >= hoje; })[0];
      if (alto) h += cartao(alto, ' data-sh-highlight');
      var varios = lista.filter(function (i) { return i.end > i.start && i !== alto; });
      if (varios.length) {
        h += '<div class="sh-mosaic-calendar__bands">' + encaixar(s, s, fim, varios, 99).postos.map(function (p) {
          return faixa(p.i, p.de, p.ate, p.linha, p.coluna, '', '<span class="sh-mosaic-calendar__name">' + esc(p.i.dado.title) + '</span>' +
            '<span class="sh-mosaic-calendar__when">' + esc(detalhe(p.i)) + '</span>' + tipoDito(p.i));
        }).join('') + '</div>';
      }
      h += '<ol class="sh-mosaic-calendar__days">';
      for (c = 0; c < 7; c++) {
        var iso = somar(s, c), noDia = noPeriodo(iso, iso).filter(function (i) { return i !== alto; });
        h += '<li class="sh-mosaic-calendar__dayblock"' + (iso === hoje ? ' aria-current="date"' : '') + (noDia.length ? '' : ' data-sh-empty') + '>' +
          '<h3 class="sh-mosaic-calendar__dayhead"><span class="sh-mosaic-calendar__weekday" aria-hidden="true">' + diaSemana(c).slice(0, 3) + '</span> <span class="sh-mosaic-calendar__num" aria-hidden="true">' + dia(iso) + '</span>' +
          '<span class="sh-visually-hidden">' + extenso(iso) + (iso === hoje ? ', hoje' : '') + '</span></h3>' +
          (noDia.length ? '<ul class="sh-mosaic-calendar__list">' + noDia.map(function (i) { return '<li' + (i.end > i.start ? ' data-sh-multi' : '') + '>' + cartao(i) + '</li>'; }).join('') + '</ul>'
            : '<p class="sh-visually-hidden">' + (alto && noPeriodo(iso, iso).length ? 'Destaque acima.' : 'Nada marcado.') + '</p>') + '</li>';
      }
      return h + '</ol>';
    }

    /* ---- ano ---- */
    /* O que atravessa o mês diz o outro mês: "28 jan a 1", "30 a 2 jan". */
    function quando(i, k) {
      function curto(d) { return dia(d) + (d.slice(0, 7) === k ? '' : ' ' + MESES[+d.slice(5, 7) - 1].slice(0, 3)); }
      return curto(i.start) + (i.end > i.start ? ' a ' + curto(i.end) : '');
    }
    function anual() {
      var ano = e.date.slice(0, 4), h = '<ul class="sh-mosaic-calendar__year">';
      for (var m = 0; m < 12; m++) {
        var k = ano + '-' + String(m + 101).slice(1), lista = noPeriodo(k + '-01', somar(mesMais(k + '-01', 1), -1));
        var maiores = lista.slice().sort(function (a, b) {
          return !!b.dado.highlight - !!a.dado.highlight || (b.end > b.start) - (a.end > a.start) || (a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
        }).slice(0, DESTAQUES).sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; });
        h += '<li class="sh-mosaic-calendar__monthcard"' + (k === hoje.slice(0, 7) ? ' aria-current="date"' : '') + '>' +
          '<button type="button" class="sh-mosaic-calendar__monthbutton" data-sh-month="' + k + '" aria-label="' + maiuscula(MESES[m]) + ' ' + (lista.length ? contar(lista.length) : 'nada marcado') + '. Ver o mês">' +
          '<span class="sh-mosaic-calendar__monthname">' + maiuscula(MESES[m]) + '</span><span class="sh-mosaic-calendar__count">' + (lista.length ? contar(lista.length) : '') + '</span></button>';
        if (maiores.length) {
          h += '<ul class="sh-mosaic-calendar__monthlist">' + maiores.map(function (i) {
            return '<li data-sh-tone="' + esc(tom(i)) + '"><span class="sh-mosaic-calendar__when">' + quando(i, k) + '</span>' +
              '<span class="sh-mosaic-calendar__name">' + esc(i.dado.title) + '</span>' + tipoDito(i) + '</li>';
          }).join('') + '</ul>';
        } else h += '<p class="sh-mosaic-calendar__empty">Nada marcado</p>';
        if (lista.length > maiores.length) h += '<p class="sh-mosaic-calendar__more">Mais ' + (lista.length - maiores.length) + '</p>';
        h += '</li>';
      }
      return h + '</ul>';
    }

    /* ---- moldura: nasce uma vez, para o foco não se perder nas setas ---- */
    function botao(passo, icone) {
      return '<button type="button" class="sh-btn sh-btn--secondary sh-btn--sm sh-btn--icon" data-sh-step="' + passo + '"><i data-sh-icon="' + icone + '" class="sh-btn__icon"></i></button>';
    }
    var tela = document.createElement('div');
    tela.className = 'sh-mosaic-calendar__screen';
    tela.innerHTML = '<div class="sh-mosaic-calendar__toolbar"><h2 class="sh-mosaic-calendar__title" id="' + nome + '-titulo" tabindex="-1" aria-live="polite"></h2>' +
      '<div class="sh-mosaic-calendar__nav">' + botao(-1, 'voltar') +
      '<button type="button" class="sh-btn sh-btn--secondary sh-btn--sm" data-sh-step="0"><span class="sh-btn__label">Hoje</span></button>' + botao(1, 'avancar') + '</div>' +
      (visoes.length > 1 ? '<div class="sh-segmented sh-mosaic-calendar__views" role="radiogroup" aria-label="Ver por">' + visoes.map(function (v) {
        return '<label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="' + nome + '" value="' + v + '"><span class="sh-segmented__label">' + VISOES[v] + '</span></label>';
      }).join('') + '</div>' : '') +
      '</div><div class="sh-mosaic-calendar__body"></div>' +
      (Object.keys(tipos).length ? '<ul class="sh-mosaic-calendar__legend" aria-label="Cores">' + Object.keys(tipos).map(function (k) {
        return '<li class="sh-mosaic-calendar__legenditem" data-sh-tone="' + esc(tipos[k].tone || 'cool') + '">' + esc(tipos[k].label) + '</li>';
      }).join('') + '</ul>' : '');
    el.classList.add('sh-mosaic-calendar');
    el.appendChild(tela);
    var corpo = tela.querySelector('.sh-mosaic-calendar__body'), titulo = tela.querySelector('.sh-mosaic-calendar__title');

    function nomeDoPeriodo() {
      var a = data(e.date), s;
      if (e.view === 'year') return String(a.getUTCFullYear());
      if (e.view === 'month') return maiuscula(MESES[a.getUTCMonth()]) + ' de ' + a.getUTCFullYear();
      s = abre(e.date);
      return periodo(s, somar(s, 6)) + (s.slice(0, 4) === hoje.slice(0, 4) ? '' : ' de ' + somar(s, 6).slice(0, 4));
    }
    /* O dia da semana com mais coisa ganha mais largura. A conta é da lista toda: não muda de mês para mês. */
    function medirColunas() {
      var n = [0, 0, 0, 0, 0, 0, 0];
      itens.forEach(function (i) { for (var k = 0, t = Math.min(6, entre(i.start, i.end)); k <= t; k++) n[(colunaDe(i.start) + k) % 7]++; });
      var max = Math.max.apply(null, n) || 1;
      if (op.columns === 'equal') el.style.removeProperty('--sh-mosaic-columns');
      else el.style.setProperty('--sh-mosaic-columns', n.map(function (x) { return 'minmax(0, ' + (0.8 + 0.7 * x / max).toFixed(2) + 'fr)'; }).join(' '));
    }
    function desenhar() {
      el.setAttribute('data-sh-view', e.view);
      titulo.textContent = nomeDoPeriodo();
      tela.querySelector('[data-sh-step="-1"]').setAttribute('aria-label', NAV[e.view][0]);
      tela.querySelector('[data-sh-step="1"]').setAttribute('aria-label', NAV[e.view][1]);
      tela.querySelectorAll('.sh-mosaic-calendar__views input').forEach(function (r) { r.checked = r.value === e.view; });
      corpo.innerHTML = { week: semanal, month: mes, year: anual }[e.view]();
      if (window.ShalomIcons) window.ShalomIcons.refresh(el);
    }
    function avisar() { el.dispatchEvent(new CustomEvent('sh:mosaic:change', { bubbles: true, detail: { view: e.view, date: e.date } })); }
    function focarDia() { var b = corpo.querySelector('.sh-mosaic-calendar__day[tabindex="0"]'); if (b) b.focus({ preventScroll: true }); }

    /* Ao chegar num mês, abre em hoje ou no primeiro dia que tem alguma coisa. */
    function primeiroDia(mesIso) {
      if (mesIso.slice(0, 7) === hoje.slice(0, 7)) return hoje;
      var ini = mesIso.slice(0, 7) + '-01', l = noPeriodo(ini, somar(mesMais(ini, 1), -1));
      return l.length ? (l[0].start < ini ? ini : l[0].start) : ini;
    }
    /* Trocar de dia dentro do mês não redesenha a grade: ela fica parada. */
    function escolher(iso) {
      var outro = iso.slice(0, 7) !== e.date.slice(0, 7);
      e.date = iso;
      if (outro) desenhar();
      else {
        corpo.querySelectorAll('.sh-mosaic-calendar__day').forEach(function (b) {
          var este = b.getAttribute('data-sh-date') === iso;
          b.tabIndex = este ? 0 : -1;
          b.parentNode.setAttribute('aria-selected', String(este));
        });
        corpo.querySelector('.sh-mosaic-calendar__panel').innerHTML = painel();
      }
      avisar();
    }

    el.addEventListener('click', function (ev) {
      var alvo = ev.target.closest('[data-sh-step], [data-sh-month], [data-sh-event], .sh-mosaic-calendar__day');
      if (!alvo || !tela.contains(alvo)) return;
      if (alvo.hasAttribute('data-sh-step')) {
        var n = +alvo.getAttribute('data-sh-step');
        e.date = n === 0 ? hoje : e.view === 'week' ? somar(e.date, 7 * n) : e.view === 'year' ? mesMais(e.date, 12 * n) : primeiroDia(mesMais(e.date.slice(0, 7) + '-01', n));
        desenhar(); avisar();
      } else if (alvo.hasAttribute('data-sh-month')) {
        e.date = primeiroDia(alvo.getAttribute('data-sh-month') + '-01');
        e.view = 'month';
        desenhar(); avisar(); focarDia();
        if (!corpo.contains(document.activeElement)) titulo.focus({ preventScroll: true });
      } else if (alvo.hasAttribute('data-sh-event')) {
        var i = itens.filter(function (x) { return x.n === +alvo.getAttribute('data-sh-event'); })[0];
        var semana_ = alvo.closest('.sh-mosaic-calendar__week');
        if (semana_) {
          /* Bloco do mês: escolhe o dia em que ele aparece e devolve o foco a esse dia. */
          var b = semana_.querySelectorAll('.sh-mosaic-calendar__cell')[parseInt(alvo.style.getPropertyValue('--sh-mosaic-col'), 10) - 1].querySelector('.sh-mosaic-calendar__day');
          if (b) { escolher(b.getAttribute('data-sh-date')); b.focus({ preventScroll: true }); }
        }
        if (i && !el.dispatchEvent(new CustomEvent('sh:mosaic:event', { bubbles: true, cancelable: true, detail: { event: i.dado, date: e.date } }))) ev.preventDefault();
      } else escolher(alvo.getAttribute('data-sh-date'));
    });
    el.addEventListener('change', function (ev) {
      if (ev.target.name !== nome) return;
      e.view = ev.target.value;
      desenhar(); avisar();
    });
    el.addEventListener('keydown', function (ev) {
      var b = ev.target.closest('.sh-mosaic-calendar__day');
      if (!b) {
        if (ev.key === 'Escape' && ev.target.closest('.sh-mosaic-calendar__panel')) { ev.preventDefault(); focarDia(); }
        return;
      }
      var d = b.getAttribute('data-sh-date');
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        escolher(d);
        var alvo = corpo.querySelector('.sh-mosaic-calendar__panel .sh-mosaic-calendar__event') || corpo.querySelector('.sh-mosaic-calendar__panelheading');
        alvo.focus();
        return;
      }
      var vai = { ArrowLeft: somar(d, -1), ArrowRight: somar(d, 1), ArrowUp: somar(d, -7), ArrowDown: somar(d, 7), Home: abre(d), End: somar(abre(d), 6), PageUp: mesMais(d, ev.shiftKey ? -12 : -1), PageDown: mesMais(d, ev.shiftKey ? 12 : 1) }[ev.key];
      if (!vai) return;
      ev.preventDefault();
      escolher(vai);
      focarDia();
    });

    var api = {
      setEvents: function (lista) { preparar(lista); medirColunas(); desenhar(); },
      go: function (quando, visao) { if (valido(quando)) e.date = quando; if (visoes.indexOf(visao) >= 0) e.view = visao; desenhar(); },
      get state() { return { view: e.view, date: e.date }; }
    };
    montados.set(el, api);
    preparar(op.events);
    medirColunas();
    desenhar();
    return api;
  }

  function refresh(raiz) {
    var escopo = raiz || document;
    if (escopo.matches && escopo.matches('[data-sh-mosaic-calendar]')) mount(escopo);
    escopo.querySelectorAll('[data-sh-mosaic-calendar]').forEach(function (el) { mount(el); });
  }

  window.ShalomMosaic = { version: VERSION, mount: mount, get: function (el) { return montados.get(el) || null; }, refresh: refresh };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { refresh(); });
  else refresh();
}(window, document));
