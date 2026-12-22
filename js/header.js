// ================================
// Casca comum do site (Shalom DS 3)
// ================================
// Toda página carrega este arquivo no <head>, depois das folhas de estilo:
//   <script src="/js/header.js"></script>
// Faz o que é igual em todas:
//   1. tema: a página abre no claro; o escuro é escolha da pessoa, lembrada no aparelho
//      (o botão é [data-sh-theme-toggle], de shalom-ds-expressive.js);
//   2. Google Analytics no site publicado (nunca em localhost).
// Flag (definir ANTES de importar este arquivo):
//   window.SHALOM_SEM_GA = true   página sem Analytics (painel)
// A aparência vem toda do /ds/v3/shalom-ds.css, escrito em cada página.

(function () {
  var html = document.documentElement;
  var CHAVE = 'shalom-theme';

  try { if (localStorage.getItem(CHAVE) === 'dark') html.setAttribute('data-theme', 'dark'); } catch (e) {}

  document.addEventListener('sh:theme', function (e) {
    try { localStorage.setItem(CHAVE, e.detail.theme); } catch (err) {}
  });
  document.addEventListener('DOMContentLoaded', function () {
    var escuro = html.getAttribute('data-theme') === 'dark';
    Array.prototype.forEach.call(document.querySelectorAll('[data-sh-theme-toggle]'), function (b) {
      b.setAttribute('aria-pressed', String(escuro));
    });
  });

  var local = /^(localhost|127\.0\.0\.1|\[::1\])?$/.test(location.hostname);
  if (window.SHALOM_SEM_GA || local) return;

  var gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-YXNT4YQP1H';
  document.head.appendChild(gtagScript);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-YXNT4YQP1H');
})();
