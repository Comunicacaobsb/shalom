/* Acamp's 2026.2. Duas coisas: a página sabe se o evento está por vir, acontecendo ou já passou;
   e as lâmpadas do varal acendem uma a uma quando aparecem. */
(function () {
  var INICIO = new Date('2026-07-22T00:00:00-03:00');
  var FIM = new Date('2026-07-27T00:00:00-03:00'); /* fim do dia 26 */
  var titulo = document.getElementById('contagem-titulo');
  var grade = document.getElementById('contagem-grade');
  var vivo = document.getElementById('contagem-vivo');
  var relogio = document.getElementById('contagem-relogio');

  function pad(n) { return String(n).padStart(2, '0'); }
  function escreve(id, n) { document.getElementById(id).textContent = pad(n); }

  function tique() {
    var agora = new Date();
    if (agora >= FIM) {
      titulo.textContent = "o Acamp's 2026.2 já aconteceu. ";
      var ate = document.createElement('span');
      ate.className = 'fatos__ate';
      ate.textContent = 'até a próxima!';
      titulo.appendChild(ate);
      grade.hidden = true;
      /* Convite que venceu: cada texto traz a versão de depois em data-depois. */
      document.querySelectorAll('[data-depois]').forEach(function (el) { el.textContent = el.getAttribute('data-depois'); });
      return;
    }
    if (agora >= INICIO) {
      titulo.textContent = 'é agora!';
      relogio.hidden = true;
      vivo.hidden = false;
    } else {
      var seg = Math.floor((INICIO - agora) / 1000);
      escreve('cd-dias', Math.floor(seg / 86400));
      escreve('cd-horas', Math.floor(seg % 86400 / 3600));
      escreve('cd-min', Math.floor(seg % 3600 / 60));
      escreve('cd-seg', seg % 60);
    }
    setTimeout(tique, 1000);
  }
  tique();
})();

(function () {
  var varais = document.querySelectorAll('[data-luzes]');
  function acende(el) { el.setAttribute('data-luzes', 'acesas'); }
  if (!('IntersectionObserver' in window)) { varais.forEach(acende); return; }
  var olho = new IntersectionObserver(function (vistos) {
    vistos.forEach(function (v) { if (v.isIntersecting) { acende(v.target); olho.unobserve(v.target); } });
  }, { threshold: 0.4 });
  varais.forEach(function (el) { olho.observe(el); });

  /* Trocou para o escuro: as luzes acendem de novo, uma a uma. */
  document.addEventListener('sh:theme', function (e) {
    if (e.detail.theme !== 'dark') return;
    varais.forEach(function (el) {
      if (el.getAttribute('data-luzes') !== 'acesas') return;
      el.setAttribute('data-luzes', 'apagadas');
      el.getBoundingClientRect();
      acende(el);
    });
  });
})();
