/* ==========================================================================
   Shalom DS — ícones e marca
   Carrega só o desenho que a página usa e o coloca no lugar.

     <script src="/ds/v3/js/shalom-ds-icons.js" defer></script>
     <i data-sh-icon="adoracao" data-sh-icon-size="40"></i>

   · Sem rótulo o ícone é decorativo (aria-hidden). Se ele for a única pista,
     data-sh-icon-label="Adoração" dá nome a ele.
   · Até 28 px entra o corte miúdo, acima disso o de detalhe.
   · O lugar já nasce do tamanho certo: nada pula quando o desenho chega.
   · Lista completa e nomes: assets/icones/icones.json e a página Ícones.

     <a class="sh-logo" href="/" aria-label="Shalom Brasília, início">
       <i data-sh-brand="pomba" class="sh-logo__mark"></i></a>

   · data-sh-brand traz o desenho oficial: "pomba" ou "completo" (com o nome).
     A cor vem de quem o recebe. Sem rótulo ele é decorativo; com
     data-sh-icon-label, ganha nome.
   · Aberto por duplo clique (file://), o navegador não deixa buscar arquivo.
     Aí entra assets/icones/icones.js, com todos os desenhos de uma vez.
   · O que entra depois (React, fetch, template) se monta sozinho, e trocar o
     nome no atributo troca o desenho. ShalomIcons.refresh(raiz) segue para
     quem quiser forçar.
   ========================================================================== */
(function (window, document) {
  'use strict';
  var base = new URL('../assets/icones/', document.currentScript.src).href, memoria = {}, pacote;
  var MARCA = { pomba: '../brand/logo-shalom-icon', completo: '../brand/logo-shalom' };

  /* Todos os desenhos num <script>, só para file://. */
  function abrePacote() {
    return pacote || (pacote = new Promise(function (ok, falha) {
      var s = document.createElement('script'); s.src = base + 'icones.js'; s.onload = function () { ok(window.SHALOM_ICONES); }; s.onerror = falha;
      document.head.appendChild(s);
    }));
  }
  function busca(arquivo) {
    if (!memoria[arquivo]) memoria[arquivo] = location.protocol === 'file:'
      ? abrePacote().then(function (p) { if (!p[arquivo]) throw new Error(arquivo); return p[arquivo]; })
      : fetch(base + arquivo + '.svg').then(function (r) { if (!r.ok) throw new Error(arquivo); return r.text(); });
    return memoria[arquivo];
  }
  function poe(el, arquivo, nome, atributo) {
    var rotulo = el.getAttribute('data-sh-icon-label');
    el.setAttribute('data-sh-icon-ready', nome);
    busca(arquivo).then(function (svg) {
      el.innerHTML = svg.slice(svg.indexOf('<svg')); var s = el.querySelector('svg'), t = s.querySelector('title');
      if (t) t.remove();
      if (rotulo) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', rotulo); } else { s.removeAttribute('role'); s.setAttribute('aria-hidden', 'true'); }
    }).catch(function () { el.removeAttribute('data-sh-icon-ready'); console.warn('Shalom DS: não achei ' + atributo + '="' + nome + '"'); });
  }
  function monta(el) {
    var marca = el.getAttribute('data-sh-brand'), nome = marca || el.getAttribute('data-sh-icon');
    if (!/^[a-z0-9-]+$/.test(nome) || el.getAttribute('data-sh-icon-ready') === nome) return;
    var px = parseFloat(el.getAttribute('data-sh-icon-size')) || 0;
    if (px) el.style.setProperty(marca ? '--sh-logo-size' : '--sh-icon-size', px / 16 + 'rem');
    if (marca) { poe(el, MARCA[marca] || marca, marca, 'data-sh-brand'); return; }
    poe(el, nome + (px > 28 ? '' : '-m'), nome, 'data-sh-icon');
  }
  function refresh(raiz) { Array.prototype.forEach.call((raiz || document).querySelectorAll('[data-sh-icon], [data-sh-brand]'), monta); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { refresh(); }); else refresh();

  var LUGAR = '[data-sh-icon], [data-sh-brand]';
  new MutationObserver(function (mudancas) {
    mudancas.forEach(function (m) {
      if (m.type === 'attributes') { if (m.target.matches(LUGAR)) monta(m.target); return; }
      m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1 || n.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
        if (n.matches(LUGAR)) monta(n);
        refresh(n);
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sh-icon', 'data-sh-brand'] });
  window.ShalomIcons = { refresh: refresh, base: base };
}(window, document));
