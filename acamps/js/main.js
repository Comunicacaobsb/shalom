/* Acamp's. Duas coisas: a página sabe se o evento está por vir, acontecendo ou já passou;
   e as lâmpadas do varal acendem uma a uma quando aparecem.
   O HTML já nasce no "já aconteceu", com a inscrição escondida: [data-convite] só aparece antes do FIM,
   e [data-depois], só depois. Próxima edição: mude as duas datas aqui e preços, links e textos no index.html. */
(function () {
  var INICIO = new Date('2026-07-22T00:00:00-03:00');
  var FIM = new Date('2026-07-27T00:00:00-03:00'); /* fim do dia 26 */
  if (new Date() >= FIM) return;

  document.querySelectorAll('[data-convite]').forEach(function (el) { el.hidden = false; });
  document.querySelectorAll('[data-depois]').forEach(function (el) { el.hidden = true; });
  var titulo = document.getElementById('contagem-titulo');
  titulo.textContent = 'falta pouco!';

  function escreve(id, n) { document.getElementById(id).textContent = String(n).padStart(2, '0'); }
  function tique() {
    var agora = new Date();
    if (agora >= FIM) { location.reload(); return; }
    if (agora >= INICIO) {
      titulo.textContent = 'é agora!';
      document.getElementById('contagem-relogio').hidden = true;
      document.getElementById('contagem-vivo').hidden = false;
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
