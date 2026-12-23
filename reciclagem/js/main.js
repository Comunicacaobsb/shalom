/* Reciclagem 2026 · Shalom Brasília
   As próximas reciclagens do ano formativo. Menu, cópia do Pix e tema são do Shalom DS. */

/* ---------- Datas abertas ---------- */
(function () {
  // Datas, situação e saldo moram em /js/reciclagens.js, que a página dos 25 anos também lê.
  var turmas = window.SHALOM_RECICLAGENS || [];
  var lista = document.getElementById('turmas-lista');
  var proximaEl = document.getElementById('proxima');
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  turmas.forEach(function (t) {
    var info = t.acontecendo ? 'Rezem por quem está lá.'
      : t.espera ? 'Vagas esgotadas. Entre na lista sem pagar o sinal: se abrir vaga, a equipe chama você.'
      : t.aberta ? 'Sinal de R$ 150 na inscrição.' + (t.saldo ? ' Saldo até ' + esc(t.saldo) + '.' : '')
      : 'O link de inscrição aparece aqui assim que abrir.';
    // o ícone entra por data-sh-icon: shalom-ds-icons.js já observa o que é criado depois
    var botao = t.aberta || t.espera
      ? '<div class="sh-tile__actions sh-tile__push"><a class="sh-btn sh-btn--' + (t.espera ? 'secondary' : 'primary') + '" href="' + esc(t.link) + '" target="_blank" rel="noopener"><span class="sh-btn__label">' +
        (t.espera ? 'Entrar na lista de espera' : 'Quero me inscrever') +
        '<span class="sh-visually-hidden"> em ' + t.mes + ' (abre o formulário em nova aba)</span></span><i data-sh-icon="externo" class="sh-btn__icon"></i></a></div>'
      : '';

    var li = document.createElement('li');
    li.className = 'turma' + (t.aberta ? ' turma--aberta' : '');
    li.innerHTML =
      '<article class="sh-tile turma__convite sh-tile--' + (t.aberta ? 'warm' : 'quiet') + '">' +
      '<div class="turma__topo"><h3 class="sh-heading-3">' + t.mes.charAt(0).toUpperCase() + t.mes.slice(1) + ' de ' + t.ano + '</h3>' +
      '<span class="sh-badge selo-turma sh-badge--' + t.selo[0] + '">' + t.selo[1] + '</span></div>' +
      '<p class="sh-display-xl turma__dias">' + t.ini.getDate() + ' <small>a</small> ' + t.fim.getDate() + '</p>' +
      '<p class="sh-body turma__info">' + info + '</p>' + botao + '</article>';
    lista.appendChild(li);
  });

  if (!lista.children.length) {
    lista.outerHTML = '<p class="sh-body">As Reciclagens deste ano formativo já aconteceram. As próximas datas aparecem aqui assim que forem definidas.</p>';
  }

  // A contagem fala da turma em que ainda dá para entrar; sem nenhuma aberta, da primeira da lista.
  var proxima = turmas.filter(function (t) { return t.aberta; })[0] || turmas[0];
  if (proxima) {
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var faltam = Math.round((proxima.ini - hoje) / 864e5);
    var quando = proxima.acontecendo ? 'está acontecendo'
      : faltam === 1 ? 'começa amanhã' : 'começa em <strong>' + faltam + ' dias</strong>';
    proximaEl.innerHTML = 'A Reciclagem de ' + proxima.mes + ' ' + quando;
    proximaEl.hidden = false;
  }
})();

/* ---------- A mala ---------- */
(function () {
  // O desenho responde às caixas pelo CSS. Aqui ficam só a conta e a memória, que não sai deste aparelho.
  var CHAVE = 'reciclagem:mala';
  var caixas = [].slice.call(document.querySelectorAll('#mala input[type="checkbox"]'));
  var conta = document.getElementById('mala-conta');
  var guardadas = [];
  try { guardadas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { /* sem memória no navegador */ }

  function contar() {
    var n = caixas.filter(function (c) { return c.checked; }).length;
    conta.textContent = !n ? 'Marque o que já está na mala.'
      : n === caixas.length ? 'Tudo na mala.'
      : n + ' de ' + caixas.length + ' na mala';
  }
  caixas.forEach(function (c) {
    if (guardadas.indexOf(c.id) >= 0) c.checked = true;
    c.addEventListener('change', function () {
      contar();
      try { localStorage.setItem(CHAVE, JSON.stringify(caixas.filter(function (x) { return x.checked; }).map(function (x) { return x.id; }))); } catch (e) { /* segue sem guardar */ }
    });
  });
  contar();
})();
