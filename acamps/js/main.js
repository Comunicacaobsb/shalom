/* Contagem regressiva do Acamp's 2026.2: antes, durante e depois do evento. */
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
      titulo.textContent = "o Acamp's 2026.2 já aconteceu. até a próxima!";
      grade.hidden = true;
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
