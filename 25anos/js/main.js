/* 25 Anos Shalom Brasília
   A agenda do jubileu, na Linha do tempo do Shalom DS. */

/* ---------- Agenda do jubileu ---------- */
(function () {
  // Eventos fixos no site (antes vinham de uma planilha publicada; desligada em 07/11/2026).
  // Para mudar a agenda, edite as linhas abaixo: Evento,Descricao,Dias,Mes,Tag,Link
  var EVENTOS_CSV = [
    'Evento,Descricao,Dias,Mes,Tag,Link',
    'Kyrios Festival,Celebração dos 25 anos,25,ABR,Evento principal,https://comshalom.org/kyriosfestival/',
    'Congresso Mariano,,25-26,MAI,,',
    "Acamp's 25 anos,,22-26,JUL,,",
    'Jornada Missionária,Samambaia,12-18,AGO,,',
    'Dia Mundial dos Pobres,,15-16,NOV,,',
    'Tríduo de Cristo Rei,Missa da Festa,18-20,NOV,,',
    'Concerto 25 anos,,12,DEZ,Encerramento,'
  ].join('\n');
  // A agenda traz dia e mês, sem o ano: todos os eventos são do ano do jubileu.
  var ANO = 2026;
  var MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

  var agenda = document.getElementById('agenda');
  var lista = document.getElementById('eventos-lista');
  var carregando = document.getElementById('eventos-carregando');
  var erro = document.getElementById('eventos-erro');

  // CSV do Google: campos com vírgula vêm entre aspas, aspas internas dobradas
  function lerCSV(texto) {
    var linhas = [], campo = '', linha = [], aspas = false;
    for (var i = 0; i < texto.length; i++) {
      var c = texto[i];
      if (aspas) {
        if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') aspas = false;
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ',') { linha.push(campo); campo = ''; }
      else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
      else if (c !== '\r') campo += c;
    }
    linha.push(campo); linhas.push(linha);
    var cab = linhas.shift().map(function (h) { return h.trim(); });
    return linhas.map(function (l) {
      var o = {};
      cab.forEach(function (h, j) { o[h] = (l[j] || '').trim(); });
      return o;
    }).filter(function (o) { return o.Evento; });
  }

  // último dia do evento ("22-26" termina no 26); sem data legível, conta como futuro
  function fim(ev) {
    var m = MESES.indexOf(ev.Mes.toUpperCase());
    var d = parseInt(ev.Dias.split('-').pop(), 10);
    return m < 0 || !d ? Infinity : new Date(ANO, m, d, 23, 59).getTime();
  }

  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto) n.textContent = texto;
    return n;
  }

  function selo(tom, texto) {
    return el('span', 'sh-badge sh-badge--sm sh-badge--' + tom, texto);
  }

  function mostrar(eventos) {
    var agora = Date.now();
    var proximoMarcado = false;

    eventos.forEach(function (ev) {
      var passou = fim(ev) < agora;
      var proximo = !passou && !proximoMarcado;
      if (proximo) proximoMarcado = true;

      var li = el('li', 'sh-timeline__item');
      if (passou) li.setAttribute('data-state', 'done');
      if (proximo) li.setAttribute('aria-current', 'step');
      var marca = el('span', 'sh-timeline__marker');
      marca.setAttribute('aria-hidden', 'true');

      var data = el('time', 'sh-timeline__date', ev.Dias + ' ' + ev.Mes);
      var mes = MESES.indexOf(ev.Mes.toUpperCase()) + 1;
      if (mes) data.setAttribute('datetime', ANO + '-' + ('0' + mes).slice(-2) + '-' + ('0' + parseInt(ev.Dias, 10)).slice(-2));

      var titulo = el('h3', 'sh-timeline__title');
      var link = /^https?:\/\//.test(ev.Link) ? ev.Link : '';
      if (link) {
        var a = el('a', 'evento-link', ev.Evento + ' ');
        a.href = link; a.target = '_blank'; a.rel = 'noopener';
        var icone = el('i');
        icone.setAttribute('data-sh-icon', 'externo');
        icone.setAttribute('data-sh-icon-size', '18');
        a.append(icone, el('span', 'sh-visually-hidden', ' (abre em nova aba)'));
        titulo.append(a);
      } else titulo.textContent = ev.Evento;

      li.append(marca, data, titulo);
      if (ev.Descricao) li.append(el('p', 'sh-timeline__text', ev.Descricao));

      var selos = el('span', 'sh-cluster sh-timeline__state');
      if (ev.Tag) selos.append(selo('brand', ev.Tag));
      if (proximo) selos.append(selo('accent', 'Próximo'));
      if (passou) selos.append(selo('neutral', 'Realizado'));
      if (selos.childNodes.length) li.append(selos);

      lista.append(li);
    });

    carregando.hidden = true;
    lista.hidden = false;
    agenda.removeAttribute('aria-busy');
  }

  function falhou() {
    carregando.hidden = true;
    erro.hidden = false;
    agenda.removeAttribute('aria-busy');
  }

  var eventos = lerCSV(EVENTOS_CSV);
  if (eventos.length) mostrar(eventos); else falhou();
})();
