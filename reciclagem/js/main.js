/* Reciclagem 2026 · Shalom Brasília
   As próximas reciclagens do ano formativo. Menu, cópia do Pix e tema são do Shalom DS. */

/* ---------- Datas abertas ---------- */
(function () {
  // Para mudar uma data, edite aqui. situacao: 'aberta', 'espera' (lista de espera, mesmo formulário) ou 'em-breve'.
  // saldo: até quando pagar o restante. A que já terminou sai da lista sozinha.
  var FORMULARIO = 'https://docs.google.com/forms/d/e/1FAIpQLScfYhOJvqU0cBZcgIaMuxLwosWY4UNyMBlFP-qWxTmwHyVQyw/viewform';
  var RECICLAGENS = [
    { inicio: '2027-01-08', fim: '2027-01-17', situacao: 'espera', saldo: '18/12/2026', link: FORMULARIO },
    { inicio: '2027-03-14', fim: '2027-03-23', situacao: 'aberta', saldo: '22/02/2027', link: FORMULARIO }
  ];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  function data(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  var lista = document.getElementById('turmas-lista');
  var proximaEl = document.getElementById('proxima');
  var proxima = null;

  RECICLAGENS.forEach(function (t) {
    var ini = data(t.inicio), fim = data(t.fim);
    if (fim < hoje) return;
    var mes = MESES[ini.getMonth()];
    var acontecendo = ini <= hoje;
    var espera = t.situacao === 'espera';
    var aberta = (t.situacao === 'aberta' || espera) && !acontecendo && t.link;
    if (!proxima) proxima = { mes: mes, ini: ini, acontecendo: acontecendo };

    var selo = acontecendo ? ['info', 'Acontecendo agora']
      : aberta && espera ? ['warning', 'Lista de espera']
      : aberta ? ['success', 'Inscrições abertas']
      : ['neutral', 'Inscrições em breve'];
    var info = acontecendo ? 'Rezem por quem está lá.'
      : espera ? 'Vagas esgotadas. Entre na lista sem pagar o sinal: se abrir vaga, a equipe chama você.'
      : aberta ? 'Sinal de R$ 150 na inscrição. Saldo até ' + esc(t.saldo) + '.'
      : 'O link de inscrição aparece aqui assim que abrir.';
    // o ícone entra por data-sh-icon: shalom-ds-icons.js já observa o que é criado depois
    var botao = aberta
      ? '<div class="sh-card__footer"><a class="sh-btn sh-btn--' + (espera ? 'secondary' : 'primary') + '" href="' + esc(t.link) + '" target="_blank" rel="noopener"><span class="sh-btn__label">' +
        (espera ? 'Entrar na lista de espera' : 'Quero me inscrever') +
        '<span class="sh-visually-hidden"> em ' + mes + ' (abre o formulário em nova aba)</span></span><i data-sh-icon="externo" class="sh-btn__icon"></i></a></div>'
      : '';

    var li = document.createElement('li');
    li.innerHTML =
      '<article class="sh-card' + (aberta && !espera ? ' sh-card--featured' : '') + '"><div class="sh-card__body">' +
      '<span class="sh-badge selo-turma sh-badge--' + selo[0] + '">' + selo[1] + '</span>' +
      '<h3 class="sh-card__title">' + mes.charAt(0).toUpperCase() + mes.slice(1) + ' de ' + ini.getFullYear() + '</h3>' +
      '<p class="sh-heading-1">' + String(ini.getDate()).padStart(2, '0') + ' a ' + String(fim.getDate()).padStart(2, '0') + '</p>' +
      '<p class="sh-card__meta">de ' + mes + '</p>' +
      '<p class="sh-card__text">' + info + '</p></div>' + botao + '</article>';
    lista.appendChild(li);
  });

  if (!lista.children.length) {
    lista.outerHTML = '<p class="sh-body">As Reciclagens deste ano formativo já aconteceram. As próximas datas aparecem aqui assim que forem definidas.</p>';
  }

  if (proxima) {
    var faltam = Math.round((proxima.ini - hoje) / 864e5);
    var quando = proxima.acontecendo ? 'está acontecendo'
      : faltam === 1 ? 'começa amanhã' : 'começa em <strong>' + faltam + ' dias</strong>';
    proximaEl.innerHTML = 'A Reciclagem de ' + proxima.mes + ' ' + quando;
    proximaEl.hidden = false;
  }
})();
