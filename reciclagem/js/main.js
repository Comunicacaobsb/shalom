/* Reciclagem 2026 · Shalom Brasília
   Menu em <dialog> e as turmas do ano formativo. */

/* ---------- Menu ---------- */
(function () {
  var menu = document.getElementById('menu');
  document.getElementById('abrir-menu').addEventListener('click', function () { menu.showModal(); });
  document.getElementById('fechar-menu').addEventListener('click', function () { menu.close(); });
  menu.addEventListener('click', function (e) {
    var r = menu.getBoundingClientRect();
    var fora = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (fora || e.target.closest('a')) menu.close();
  });
})();

/* ---------- Turmas ---------- */
(function () {
  // Para mudar uma turma, edite aqui. situacao: 'aberta', 'espera' (lista de espera, mesmo formulário) ou 'em-breve'.
  // saldo: até quando pagar o restante. Turma que já terminou sai da lista sozinha.
  var FORMULARIO = 'https://docs.google.com/forms/d/e/1FAIpQLScfYhOJvqU0cBZcgIaMuxLwosWY4UNyMBlFP-qWxTmwHyVQyw/viewform';
  var TURMAS = [
    { nome: 'Turma de janeiro', inicio: '2027-01-08', fim: '2027-01-17', situacao: 'espera', saldo: '18 de dezembro de 2026', link: FORMULARIO },
    { nome: 'Turma de março', inicio: '2027-03-14', fim: '2027-03-23', situacao: 'aberta', saldo: '22 de fevereiro de 2027', link: FORMULARIO }
  ];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  function data(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dd(d) { return String(d.getDate()).padStart(2, '0'); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  var lista = document.getElementById('turmas-lista');
  var proximaEl = document.getElementById('proxima');
  var proxima = null;

  TURMAS.forEach(function (t) {
    var ini = data(t.inicio), fim = data(t.fim);
    if (fim < hoje) return;
    var acontecendo = ini <= hoje;
    var aberta = (t.situacao === 'aberta' || t.situacao === 'espera') && !acontecendo && t.link;
    var espera = t.situacao === 'espera';
    if (!proxima) proxima = { t: t, ini: ini, acontecendo: acontecendo };

    var mes = ini.getMonth() === fim.getMonth()
      ? MESES[ini.getMonth()] + ' de ' + ini.getFullYear()
      : MESES[ini.getMonth()] + ' a ' + MESES[fim.getMonth()] + ' de ' + fim.getFullYear();
    var selo = acontecendo ? '<span class="selo">Acontecendo agora</span>'
      : aberta && espera ? '<span class="selo">Lista de espera</span>'
      : aberta ? '<span class="selo selo--aberta">Inscrições abertas</span>'
      : '<span class="selo">Inscrições em breve</span>';
    var botao = aberta
      ? '<a class="bt ' + (espera ? '' : 'bt--primario ') + 'turma__bt" href="' + esc(t.link) + '" target="_blank" rel="noopener">' + (espera ? 'Entrar na lista de espera' : 'Fazer minha inscrição') + '<span class="oculto"> na ' + esc(t.nome.toLowerCase()) + ' (abre em nova aba)</span>' +
        '<svg data-sh-nudge="up" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M7 7h10v10" /></svg></a>'
      : '<p class="turma__info">' + (acontecendo ? 'Rezem por esta turma.' : 'O link de inscrição aparece aqui assim que abrir.') + '</p>';

    var li = document.createElement('li');
    li.className = 'turma' + (aberta ? ' turma--aberta' : '');
    li.innerHTML =
      '<div class="turma__topo"><h3 class="turma__nome">' + esc(t.nome) + '</h3>' + selo + '</div>' +
      '<p class="turma__datas"><span class="turma__dias">' + dd(ini) + ' <span>a</span> ' + dd(fim) + '</span>' +
      '<span class="turma__mes">' + mes + '</span></p>' +
      '<p class="turma__info">' + (espera
        ? 'Turma cheia. Entre na lista sem pagar o sinal: se abrir vaga, a equipe chama você.'
        : 'Sinal de R$ 150 na inscrição e saldo até ' + esc(t.saldo) + '.') + '</p>' + botao;
    lista.appendChild(li);
  });

  if (!lista.children.length) {
    lista.outerHTML = '<p class="aviso aviso--centro">As turmas deste ano formativo já aconteceram. As próximas datas aparecem aqui assim que forem definidas.</p>';
  }

  // contagem até a próxima turma, no cartaz
  if (proxima) {
    var faltam = Math.round((proxima.ini - hoje) / 864e5);
    var quando = proxima.acontecendo ? 'acontecendo agora'
      : faltam === 1 ? 'começa amanhã' : 'começa em <b>' + faltam + ' dias</b>';
    proximaEl.innerHTML = esc(proxima.t.nome) + ' ' + quando;
    proximaEl.hidden = false;
  }
})();
