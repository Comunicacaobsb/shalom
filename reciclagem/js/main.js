/* Reciclagem 2026 · Shalom Brasília
   Menu em <dialog> e as próximas reciclagens do ano formativo. */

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
  var SETA = '<svg data-sh-nudge="up" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M7 7h10v10" /></svg>';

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

    var selo = acontecendo ? '<span class="selo">Acontecendo agora</span>'
      : aberta && espera ? '<span class="selo">Lista de espera</span>'
      : aberta ? '<span class="selo selo--aberta">Inscrições abertas</span>'
      : '<span class="selo">Inscrições em breve</span>';
    var info = acontecendo ? 'Rezem por quem está lá.'
      : espera ? 'Vagas esgotadas. Entre na lista sem pagar o sinal: se abrir vaga, a equipe chama você.'
      : aberta ? 'Sinal de R$ 150 na inscrição. Saldo até ' + esc(t.saldo) + '.'
      : 'O link de inscrição aparece aqui assim que abrir.';
    var botao = aberta
      ? '<a class="bt ' + (espera ? '' : 'bt--primario ') + 'turma__bt" href="' + esc(t.link) + '" target="_blank" rel="noopener">' +
        (espera ? 'Entrar na lista de espera' : 'Quero me inscrever') +
        '<span class="oculto"> em ' + mes + ' (abre o formulário em nova aba)</span>' + SETA + '</a>'
      : '';

    var li = document.createElement('li');
    li.className = 'turma' + (aberta && !espera ? ' turma--aberta' : '');
    li.innerHTML =
      '<div class="turma__topo"><h3 class="turma__nome">' + mes + ' de ' + ini.getFullYear() + '</h3>' + selo + '</div>' +
      '<p class="turma__datas"><span class="turma__dias">' + String(ini.getDate()).padStart(2, '0') + ' <span>a</span> ' + String(fim.getDate()).padStart(2, '0') + '</span>' +
      '<span class="turma__mes">de ' + mes + '</span></p>' +
      '<p class="turma__info">' + info + '</p>' + botao;
    lista.appendChild(li);
  });

  if (!lista.children.length) {
    lista.outerHTML = '<p class="aviso aviso--centro">As Reciclagens deste ano formativo já aconteceram. As próximas datas aparecem aqui assim que forem definidas.</p>';
  }

  if (proxima) {
    var faltam = Math.round((proxima.ini - hoje) / 864e5);
    var quando = proxima.acontecendo ? 'está acontecendo'
      : faltam === 1 ? 'começa amanhã' : 'começa em <b>' + faltam + ' dias</b>';
    proximaEl.innerHTML = 'A Reciclagem de ' + proxima.mes + ' ' + quando;
    proximaEl.hidden = false;
  }
})();

/* ---------- Copiar a chave Pix ---------- */
(function () {
  var bt = document.getElementById('pix-copiar');
  var aviso = document.getElementById('pix-aviso');
  var rotulo = bt.querySelector('span');
  var chave = document.getElementById(bt.dataset.copiar).textContent.trim();
  var volta;
  function feito(ok) {
    rotulo.textContent = ok ? 'Chave copiada' : 'Selecione e copie';
    aviso.textContent = ok ? 'Chave Pix copiada.' : 'Não deu para copiar. Selecione a chave e copie.';
    bt.toggleAttribute('data-copiado', ok);
    clearTimeout(volta);
    volta = setTimeout(function () { rotulo.textContent = 'Copiar chave'; bt.removeAttribute('data-copiado'); }, 2500);
  }
  bt.addEventListener('click', function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(chave).then(function () { feito(true); }, function () { feito(false); });
    } else {
      // http ou navegador antigo: seleciona a chave para a pessoa copiar
      var r = document.createRange(); r.selectNodeContents(document.getElementById(bt.dataset.copiar));
      var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      feito(document.execCommand && document.execCommand('copy'));
    }
  });
})();
